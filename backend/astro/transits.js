const { siderealLongitude } = require('./ephemeris');
const { signOf } = require('./constants');

const STEP_DAYS = 5;
const DAY_MS = 86400000;

let saturnCache = null;

/**
 * Saturn's sidereal sign over 1900-2100 as a list of { sign, start, end } stays, found by
 * stepping every few days and refining each sign change to the day. Same for everyone,
 * so it is computed once per process.
 */
function saturnStays() {
  if (saturnCache) return saturnCache;
  const start = Date.UTC(1900, 0, 1);
  const end = Date.UTC(2100, 0, 1);
  const stays = [];
  let current = signOf(siderealLongitude('Saturn', new Date(start)));
  let stayStart = start;
  for (let t = start + STEP_DAYS * DAY_MS; t <= end; t += STEP_DAYS * DAY_MS) {
    const sign = signOf(siderealLongitude('Saturn', new Date(t)));
    if (sign !== current) {
      // Refine the change to within a day by bisection.
      let lo = t - STEP_DAYS * DAY_MS;
      let hi = t;
      while (hi - lo > DAY_MS) {
        const mid = (lo + hi) / 2;
        if (signOf(siderealLongitude('Saturn', new Date(mid))) === current) lo = mid;
        else hi = mid;
      }
      stays.push({ sign: current, start: stayStart, end: hi });
      current = sign;
      stayStart = hi;
    }
  }
  stays.push({ sign: current, start: stayStart, end });
  saturnCache = stays;
  return stays;
}

module.exports = { saturnStays };
