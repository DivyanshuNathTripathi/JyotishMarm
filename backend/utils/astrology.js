const { resolveBirthPlace, localDatetime } = require('../services/geo');
const { computeChart, fullKundli } = require('../astro');

const DEFAULT_TIME = '12:00';

/**
 * Compute a Vedic chart for birth details. Resolves the place and time zone, then runs the
 * local engine (sidereal, Lahiri ayanamsa, whole-sign houses).
 * With `full`, adds divisional charts, dasha, doshas, yogas and Ashtakavarga.
 */
async function getFullKundliData({ dob, tob, pob, lat, lng }, { full = false, now } = {}) {
  const location = await resolveBirthPlace({ pob, lat, lng });
  const datetime = localDatetime(dob, tob || DEFAULT_TIME, location.timezone);
  const date = new Date(datetime);
  const chart = full ? fullKundli(date, location.lat, location.lng, now) : computeChart(date, location.lat, location.lng);
  return {
    ...chart,
    birth: {
      place: location.place,
      lat: location.lat,
      lng: location.lng,
      timezone: location.timezone,
      datetime,
      timeKnown: Boolean(tob),
    },
  };
}

module.exports = { getFullKundliData };
