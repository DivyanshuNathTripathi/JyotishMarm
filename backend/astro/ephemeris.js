const A = require('astronomy-engine');
const { mod } = require('./constants');

const DEG = Math.PI / 180;
const J2000_JD = 2451545.0;
const LAHIRI_EPOCH_JD = 2435553.5; // 1956-03-21, Indian Ephemeris reference
const LAHIRI_AT_EPOCH = 23.245524743; // degrees, as used by the Swiss Ephemeris Lahiri mode

/** Julian centuries (TT) since J2000 for an astronomy-engine time. */
const centuries = (time) => time.tt / 36525;

/** General precession in longitude, arcseconds (IAU 2006, enough for ayanamsa). */
const precessionArcsec = (T) => 5028.796195 * T + 1.1054348 * T * T;

/** Lahiri (Chitrapaksha) ayanamsa in degrees. */
function lahiriAyanamsa(time) {
  const T = centuries(time);
  const T0 = (LAHIRI_EPOCH_JD - J2000_JD) / 36525;
  return LAHIRI_AT_EPOCH + (precessionArcsec(T) - precessionArcsec(T0)) / 3600;
}

/** Tropical apparent longitude of a body on the true ecliptic of date, in degrees. */
function tropicalLongitude(body, time) {
  const vec = body === 'Moon' ? A.GeoMoon(time) : A.GeoVector(body, time, true);
  const ect = A.RotateVector(A.Rotation_EQJ_ECT(time), vec);
  return mod(Math.atan2(ect.y, ect.x) / DEG, 360);
}

/** Mean lunar node (Rahu), tropical, in degrees (Meeus). */
function meanNode(time) {
  const T = centuries(time);
  return mod(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441 - (T ** 4) / 60616000, 360);
}

const meanObliquity = (time) => {
  const T = centuries(time);
  return 23.439291111 - 0.0130041667 * T - 1.6667e-7 * T * T + 5.0278e-7 * T * T * T;
};

/** Tropical ascendant for a place, in degrees. */
function tropicalAscendant(time, lat, lng) {
  const lst = mod(A.SiderealTime(time) * 15 + lng, 360) * DEG;
  const eps = meanObliquity(time) * DEG;
  const phi = lat * DEG;
  return mod(Math.atan2(Math.cos(lst), -(Math.sin(eps) * Math.tan(phi) + Math.cos(eps) * Math.sin(lst))) / DEG, 360);
}

const BODIES = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];

/** Signed difference b - a in degrees, in (-180, 180]. */
const angleDiff = (a, b) => mod(b - a + 180, 360) - 180;

/**
 * Sidereal (Lahiri) positions of the nine grahas and the ascendant at `date` (a JS Date in UTC).
 * Returns { ayanamsa, ascendant, planets: { Sun: { longitude, speed, retrograde }, ... } }.
 */
function siderealPositions(date, lat, lng) {
  const time = A.MakeTime(date);
  const ayanamsa = lahiriAyanamsa(time);
  const before = time.AddDays(-0.5);
  const after = time.AddDays(0.5);
  const planets = {};
  for (const body of BODIES) {
    const lon = tropicalLongitude(body, time);
    const speed = angleDiff(tropicalLongitude(body, before), tropicalLongitude(body, after)); // degrees per day
    planets[body] = { longitude: mod(lon - ayanamsa, 360), speed, retrograde: body !== 'Sun' && body !== 'Moon' && speed < 0 };
  }
  const rahu = mod(meanNode(time) - ayanamsa, 360);
  planets.Rahu = { longitude: rahu, speed: -0.053, retrograde: true };
  planets.Ketu = { longitude: mod(rahu + 180, 360), speed: -0.053, retrograde: true };
  return { ayanamsa, ascendant: mod(tropicalAscendant(time, lat, lng) - ayanamsa, 360), planets };
}

/** Sidereal longitude of one body at `date`. */
function siderealLongitude(body, date) {
  const time = A.MakeTime(date);
  return mod(tropicalLongitude(body, time) - lahiriAyanamsa(time), 360);
}

/** The sunrise at or before `date` at the place (Vedic days begin at sunrise). Null near the poles. */
function previousSunrise(date, lat, lng) {
  const observer = new A.Observer(lat, lng, 0);
  const rise = A.SearchRiseSet('Sun', observer, +1, A.MakeTime(new Date(date.getTime() - 86400000)), 1.01);
  if (!rise) return null;
  if (rise.date <= date) {
    const next = A.SearchRiseSet('Sun', observer, +1, rise.AddDays(0.01), 1);
    return next && next.date <= date ? next.date : rise.date;
  }
  return null;
}

module.exports = { siderealPositions, siderealLongitude, lahiriAyanamsa, previousSunrise, tropicalAscendant, angleDiff };
