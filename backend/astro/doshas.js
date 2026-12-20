const C = require('./constants');
const { saturnStays } = require('./transits');

const { mod } = C;
const MANGLIK_HOUSES = [1, 2, 4, 7, 8, 12];
const KAAL_SARP_TYPES = ['Anant', 'Kulik', 'Vasuki', 'Shankhpal', 'Padma', 'Mahapadma', 'Takshak', 'Karkotak', 'Shankhachur', 'Ghatak', 'Vishdhar', 'Sheshnag'];
const YEAR_MS = 365.25 * 86400000;

const planet = (chart, name) => chart.planets.find((p) => p.name === name);
const houseFrom = (fromSign, sign) => mod(sign - fromSign, 12) + 1;

/** Mars in the 1st, 2nd, 4th, 7th, 8th or 12th, counted from the Lagna, Moon and Venus. */
function manglik(chart) {
  const mars = planet(chart, 'Mars');
  const from = {
    lagna: houseFrom(chart.ascendant.signIndex, mars.signIndex),
    moon: houseFrom(planet(chart, 'Moon').signIndex, mars.signIndex),
    venus: houseFrom(planet(chart, 'Venus').signIndex, mars.signIndex),
  };
  const sources = Object.entries(from).filter(([, h]) => MANGLIK_HOUSES.includes(h)).map(([k]) => k);
  const cancellations = [];
  if (sources.length) {
    if (mars.dignity === 'own') cancellations.push('mars_own_sign');
    if (mars.dignity === 'exalted') cancellations.push('mars_exalted');
  }
  let level = 'none';
  if (sources.includes('lagna')) level = 'high';
  else if (sources.length) level = 'mild';
  if (level !== 'none' && cancellations.length) level = 'cancelled';
  return { id: 'manglik', present: sources.length > 0, level, marsHouse: from, sources, cancellations };
}

/** All seven planets on one side of the Rahu-Ketu axis. */
function kaalSarp(chart) {
  const rahu = planet(chart, 'Rahu');
  const sides = C.SEVEN.map((name) => mod(planet(chart, name).longitude - rahu.longitude, 360) < 180);
  const allOneSide = sides.every(Boolean) || sides.every((s) => !s);
  return {
    id: 'kaal_sarp',
    present: allOneSide,
    type: allOneSide ? KAAL_SARP_TYPES[rahu.house - 1] : null,
    direction: allOneSide ? (sides[0] ? 'rahu_to_ketu' : 'ketu_to_rahu') : null,
    rahuHouse: rahu.house,
  };
}

/** Sun with Rahu or Ketu, or a node in the 9th house: the combinations most often read as Pitra Dosha. */
function pitra(chart) {
  const sun = planet(chart, 'Sun');
  const reasons = [];
  for (const node of ['Rahu', 'Ketu']) {
    const p = planet(chart, node);
    if (p.signIndex === sun.signIndex) reasons.push(`sun_with_${node.toLowerCase()}`);
    if (p.house === 9) reasons.push(`${node.toLowerCase()}_in_9th`);
  }
  return { id: 'pitra', present: reasons.length > 0, reasons };
}

/**
 * Sade Sati: Saturn in the 12th, 1st or 2nd sign from the natal Moon (7½ years).
 * Also Dhaiya: Saturn in the 4th or 8th from the Moon (2½ years).
 * Lists the periods in a lifetime and the one running at `now`.
 */
function sadeSati(chart, birthDate, now = new Date()) {
  const moonSign = planet(chart, 'Moon').signIndex;
  const phaseOf = (sign) => ({ [mod(moonSign - 1, 12)]: 'rising', [moonSign]: 'peak', [mod(moonSign + 1, 12)]: 'setting' })[sign];
  const dhaiyaOf = (sign) => ({ [mod(moonSign + 3, 12)]: 'kantaka', [mod(moonSign + 7, 12)]: 'ashtama' })[sign];

  const from = birthDate.getTime();
  const to = from + 100 * YEAR_MS;
  const stays = saturnStays().filter((s) => s.end > from && s.start < to);

  // Merge consecutive stays in the three Sade Sati signs; brief retrograde exits stay inside one period.
  const periods = [];
  for (const s of stays) {
    if (!phaseOf(s.sign)) continue;
    const last = periods[periods.length - 1];
    if (last && s.start - last.endMs < 1.5 * YEAR_MS) last.endMs = Math.max(last.endMs, s.end);
    else periods.push({ startMs: Math.max(s.start, from), endMs: s.end });
  }

  const nowMs = now.getTime();
  const nowStay = saturnStays().find((s) => s.start <= nowMs && nowMs < s.end);
  const current = nowStay ? phaseOf(nowStay.sign) || null : null;
  const dhaiya = nowStay ? dhaiyaOf(nowStay.sign) || null : null;
  const iso = (ms) => new Date(ms).toISOString().slice(0, 10);

  return {
    id: 'sade_sati',
    present: Boolean(current),
    phase: current,
    dhaiya,
    saturnSign: nowStay ? C.SIGNS[nowStay.sign] : null,
    moonSign: C.SIGNS[moonSign],
    periods: periods.map((p) => ({ start: iso(p.startMs), end: iso(p.endMs), current: p.startMs <= nowMs && nowMs < p.endMs })),
  };
}

function allDoshas(chart, birthDate, now) {
  return {
    manglik: manglik(chart),
    kaalSarp: kaalSarp(chart),
    sadeSati: sadeSati(chart, birthDate, now),
    pitra: pitra(chart),
  };
}

module.exports = { allDoshas, manglik, kaalSarp, sadeSati, pitra };
