const C = require('./constants');
const { siderealPositions, previousSunrise } = require('./ephemeris');

const { mod, signOf } = C;
const round2 = (x) => Math.round(x * 100) / 100;

/** Nakshatra, pada and lord for a sidereal longitude. */
function nakshatraOf(lon) {
  const index = Math.floor(mod(lon, 360) / C.NAKSHATRA_SPAN);
  const within = mod(lon, 360) - index * C.NAKSHATRA_SPAN;
  return {
    index,
    name: C.NAKSHATRAS[index],
    pada: Math.floor(within / (C.NAKSHATRA_SPAN / 4)) + 1,
    lord: C.DASHA_LORDS[index % 9],
  };
}

/** Exalted, debilitated, own sign, or friendly/neutral/enemy sign by its lord. Nodes: null. */
function dignity(planet, sign) {
  if (!(planet in C.EXALTATION)) return null;
  if (C.EXALTATION[planet] === sign) return 'exalted';
  if (C.DEBILITATION[planet] === sign) return 'debilitated';
  if (C.OWN_SIGNS[planet].includes(sign)) return 'own';
  return C.relation(planet, C.SIGN_LORDS[sign]); // friend | neutral | enemy
}

function panchangAt(date, sun, moon, lat, lng) {
  const elongation = mod(moon - sun, 360);
  const tithiNumber = Math.floor(elongation / 12) + 1; // 1..30
  const paksha = tithiNumber <= 15 ? 'Shukla' : 'Krishna';
  const inPaksha = ((tithiNumber - 1) % 15) + 1;
  let tithi;
  if (inPaksha === 15) tithi = paksha === 'Shukla' ? 'Purnima' : 'Amavasya';
  else tithi = C.TITHIS[inPaksha - 1];

  const karanaIndex = Math.floor(elongation / 6); // 0..59
  let karana;
  if (karanaIndex === 0) karana = 'Kimstughna';
  else if (karanaIndex >= 57) karana = ['Shakuni', 'Chatushpada', 'Naga'][karanaIndex - 57];
  else karana = C.MOVABLE_KARANAS[(karanaIndex - 1) % 7];

  const yoga = C.YOGAS[Math.floor(mod(sun + moon, 360) / C.NAKSHATRA_SPAN)];

  // The Vedic weekday runs from sunrise to sunrise. Weekday of the local date at the sunrise.
  const sunrise = previousSunrise(date, lat, lng);
  const weekdayDate = sunrise || date;
  const vara = C.WEEKDAYS[new Date(weekdayDate.getTime() + (lng / 15) * 3600000).getUTCDay()];

  const moonNak = nakshatraOf(moon);
  return {
    tithi, tithiNumber, paksha, karana, yoga, vara,
    nakshatra: moonNak.name, nakshatraPada: moonNak.pada,
    rashi: C.SIGNS[signOf(moon)],
    sunSign: C.SIGNS[signOf(sun)],
    sunrise: sunrise ? sunrise.toISOString() : null,
  };
}

/**
 * Full D1 chart from a birth instant and place.
 * `date` is a JS Date (UTC instant). Houses are whole-sign from the ascendant.
 */
function computeChart(date, lat, lng) {
  const pos = siderealPositions(date, lat, lng);
  const ascSign = signOf(pos.ascendant);

  const planets = C.GRAHAS.map((name) => {
    const { longitude, retrograde, speed } = pos.planets[name];
    const sign = signOf(longitude);
    return {
      name,
      longitude: round2(longitude),
      sign: C.SIGNS[sign],
      signIndex: sign,
      degree: (longitude - sign * 30).toFixed(2),
      house: mod(sign - ascSign, 12) + 1,
      is_retrograde: retrograde,
      speed: round2(speed),
      nakshatra: nakshatraOf(longitude),
      dignity: dignity(name, sign),
      signLord: C.SIGN_LORDS[sign],
    };
  });

  const ascendant = {
    name: 'Ascendant',
    longitude: round2(pos.ascendant),
    sign: C.SIGNS[ascSign],
    signIndex: ascSign,
    degree: (pos.ascendant - ascSign * 30).toFixed(2),
    nakshatra: nakshatraOf(pos.ascendant),
    signLord: C.SIGN_LORDS[ascSign],
  };

  const houses = Array.from({ length: 12 }, (_, i) => ({
    house: i + 1,
    sign: C.SIGNS[(ascSign + i) % 12],
    lord: C.SIGN_LORDS[(ascSign + i) % 12],
    occupants: planets.filter((p) => p.house === i + 1).map((p) => p.name),
  }));

  return {
    ayanamsa: { name: 'Lahiri', value: round2(pos.ayanamsa) },
    panchang: panchangAt(date, pos.planets.Sun.longitude, pos.planets.Moon.longitude, lat, lng),
    ascendant,
    planets,
    houses,
  };
}

module.exports = { computeChart, nakshatraOf, dignity };
