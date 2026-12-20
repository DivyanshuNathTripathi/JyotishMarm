const C = require('./constants');

const { mod } = C;
const KENDRAS = [1, 4, 7, 10];
const TRIKONAS = [1, 5, 9];
const MAHAPURUSHA = { Mars: 'Ruchaka', Mercury: 'Bhadra', Jupiter: 'Hamsa', Venus: 'Malavya', Saturn: 'Sasa' };

/** Lord of a house (1-12), counting whole signs from the ascendant. */
const lordOf = (chart, house) => C.SIGN_LORDS[(chart.ascendant.signIndex + house - 1) % 12];

/**
 * Common classical yogas. Each entry: { id, planets, detail }.
 * Only yogas that are present are returned.
 */
function findYogas(chart) {
  const p = Object.fromEntries(chart.planets.map((x) => [x.name, x]));
  const fromMoon = (name) => mod(p[name].signIndex - p.Moon.signIndex, 12) + 1;
  const yogas = [];

  if (KENDRAS.includes(fromMoon('Jupiter'))) {
    yogas.push({ id: 'gajakesari', planets: ['Jupiter', 'Moon'], detail: { houseFromMoon: fromMoon('Jupiter') } });
  }
  if (p.Sun.signIndex === p.Mercury.signIndex) {
    yogas.push({ id: 'budhaditya', planets: ['Sun', 'Mercury'], detail: { sign: p.Sun.sign } });
  }
  if (p.Moon.signIndex === p.Mars.signIndex) {
    yogas.push({ id: 'chandra_mangala', planets: ['Moon', 'Mars'], detail: { sign: p.Moon.sign } });
  }
  for (const [planet, name] of Object.entries(MAHAPURUSHA)) {
    const x = p[planet];
    if (KENDRAS.includes(x.house) && (x.dignity === 'own' || x.dignity === 'exalted')) {
      yogas.push({ id: `mahapurusha_${name.toLowerCase()}`, planets: [planet], detail: { house: x.house, sign: x.sign, dignity: x.dignity } });
    }
  }

  // Raja yoga: a kendra lord and a trikona lord together in one sign. A planet that rules both is a yogakaraka.
  const kendraLords = new Set(KENDRAS.slice(1).map((h) => lordOf(chart, h)));
  const trikonaLords = new Set(TRIKONAS.slice(1).map((h) => lordOf(chart, h)));
  for (const planet of C.SEVEN) {
    if (kendraLords.has(planet) && trikonaLords.has(planet)) {
      yogas.push({ id: 'yogakaraka', planets: [planet], detail: { sign: p[planet].sign } });
    }
  }
  const seen = new Set();
  for (const k of kendraLords) {
    for (const t of trikonaLords) {
      const key = [k, t].sort().join('+');
      if (k === t || seen.has(key)) continue;
      if (p[k].signIndex === p[t].signIndex) {
        seen.add(key);
        yogas.push({ id: 'raja', planets: [k, t], detail: { sign: p[k].sign, house: p[k].house } });
      }
    }
  }

  // Dhana yoga: a lord of the 2nd or 11th with a lord of the 5th or 9th.
  const wealthLords = new Set([lordOf(chart, 2), lordOf(chart, 11)]);
  const luckLords = new Set([lordOf(chart, 5), lordOf(chart, 9)]);
  const dhanaSeen = new Set();
  for (const w of wealthLords) {
    for (const l of luckLords) {
      const key = [w, l].sort().join('+');
      if (w === l || dhanaSeen.has(key)) continue;
      if (p[w].signIndex === p[l].signIndex) {
        dhanaSeen.add(key);
        yogas.push({ id: 'dhana', planets: [w, l], detail: { sign: p[w].sign } });
      }
    }
  }

  // Kemadruma: no planet (other than the Sun and the nodes) in the 2nd or 12th from the Moon, nor with it.
  const neighbours = ['Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'].filter((n) => [1, 2, 12].includes(fromMoon(n)));
  if (!neighbours.length) {
    const cancelled = ['Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'].some((n) => KENDRAS.includes(p[n].house));
    yogas.push({ id: 'kemadruma', planets: ['Moon'], detail: { cancelled } });
  }

  return yogas;
}

module.exports = { findYogas };
