const crypto = require('crypto');
const { fetchProkeralaData } = require('../services/prokerala');
const { resolveBirthPlace, localDatetime } = require('../services/geo');
const { AppError } = require('../lib/errors');

const ZODIAC_SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
const DEFAULT_TIME = '12:00';
const AYANAMSA_LAHIRI = 1;

const nameOf = (v) => (v && typeof v === 'object' ? v.name : v) ?? null;

/** Read a planet entry in either Prokerala shape: `details.{sign,house,degree}` or `rasi`/`position`. */
function readPlanet(p) {
  const d = p.details || {};
  return {
    name: p.name,
    sign: nameOf(d.sign ?? p.rasi ?? p.sign),
    degree: Number(d.degree ?? p.degree),
    house: Number(d.house ?? p.position ?? p.house),
    is_retrograde: Boolean(d.is_retrograde ?? p.is_retrograde),
  };
}

/** Shape Prokerala's birth-details and planet-position responses into our chart. */
function buildChart(birthDetails, planetPositions) {
  const list = Array.isArray(planetPositions) ? planetPositions : planetPositions?.planet_position;
  const all = (list || []).map(readPlanet);
  const asc = all.find((p) => p.name === 'Ascendant');
  const planets = all
    .filter((p) => PLANETS.includes(p.name))
    .map((p) => ({ ...p, degree: p.degree.toFixed(2) }));

  if (!asc || !ZODIAC_SIGNS.includes(asc.sign) || planets.length !== PLANETS.length
      || planets.some((p) => !ZODIAC_SIGNS.includes(p.sign) || !(p.house >= 1 && p.house <= 12))) {
    throw new AppError(502, 'The chart service returned incomplete data. Please try again shortly.', 'chart_incomplete');
  }

  const panchang = {
    nakshatra: nameOf(birthDetails?.nakshatra),
    tithi: nameOf(birthDetails?.tithi),
    yoga: nameOf(birthDetails?.yoga),
    karana: nameOf(birthDetails?.karana),
    rashi: nameOf(birthDetails?.moon_sign ?? birthDetails?.chandra_rasi),
  };

  const ascendant = { name: 'Ascendant', sign: asc.sign, degree: asc.degree.toFixed(2) };

  // Whole Sign houses (Vedic standard).
  const ascIndex = ZODIAC_SIGNS.indexOf(ascendant.sign);
  const houses = Array.from({ length: 12 }, (_, i) => ({
    house: i + 1,
    sign: ZODIAC_SIGNS[(ascIndex + i) % 12],
    occupants: planets.filter((p) => p.house === i + 1).map((p) => p.name),
  }));

  return { panchang, ascendant, planets, houses };
}

/**
 * Compute a Vedic chart for the given birth details.
 * `cache` is optional; when given, results are reused for the same moment and place.
 * Throws AppError when the place or the chart service fails; never returns placeholder data.
 */
async function getFullKundliData({ dob, tob, pob, lat, lng }, { cache } = {}) {
  const location = await resolveBirthPlace({ pob, lat, lng });
  const time = tob || DEFAULT_TIME;
  const datetime = localDatetime(dob, time, location.timezone);
  const coordinates = `${location.lat.toFixed(4)},${location.lng.toFixed(4)}`;
  const params = { datetime, coordinates, ayanamsa: AYANAMSA_LAHIRI, la: 'en' };

  const birth = {
    place: location.place,
    lat: location.lat,
    lng: location.lng,
    timezone: location.timezone,
    datetime,
    timeKnown: Boolean(tob),
  };

  const key = crypto.createHash('sha256').update(`v1|${datetime}|${coordinates}|${AYANAMSA_LAHIRI}`).digest('hex');
  const cached = cache ? await cache.get(key) : null;
  if (cached) return { ...cached, birth };

  const [birthDetails, planetPositions] = await Promise.all([
    fetchProkeralaData('birth-details', params),
    fetchProkeralaData('planet-position', params),
  ]);
  const chart = buildChart(birthDetails, planetPositions);
  if (cache) await cache.set(key, chart);
  return { ...chart, birth };
}

module.exports = { getFullKundliData, buildChart };
