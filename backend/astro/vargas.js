const C = require('./constants');

const { mod, signOf } = C;
const isOddSign = (s) => s % 2 === 0; // Aries (0) is the first, odd, sign

/** Sign index of a sidereal longitude in a divisional chart, by Parashara's rules. */
const VARGA_RULES = {
  D1: (s) => s,
  // Hora: odd signs Sun (Leo) then Moon (Cancer); even signs the reverse.
  D2: (s, d) => (isOddSign(s) === (d < 15) ? 4 : 3),
  // Drekkana: the sign itself, then the 5th, then the 9th.
  D3: (s, d) => mod(s + 4 * Math.floor(d / 10), 12),
  // Saptamsa: odd signs count from the sign, even signs from the 7th.
  D7: (s, d) => mod(s + (isOddSign(s) ? 0 : 6) + Math.floor(d / (30 / 7)), 12),
  // Navamsa: 3°20' parts counted continuously from Aries.
  D9: (s, d) => mod(s * 9 + Math.floor(d / (30 / 9)), 12),
  // Dasamsa: odd signs count from the sign, even signs from the 9th.
  D10: (s, d) => mod(s + (isOddSign(s) ? 0 : 8) + Math.floor(d / 3), 12),
  // Dwadasamsa: 2°30' parts from the sign.
  D12: (s, d) => mod(s + Math.floor(d / 2.5), 12),
};

const VARGA_INFO = {
  D1: 'Rashi', D2: 'Hora', D3: 'Drekkana', D7: 'Saptamsa', D9: 'Navamsa', D10: 'Dasamsa', D12: 'Dwadasamsa',
};

function vargaSign(varga, longitude) {
  const lon = mod(longitude, 360);
  const s = signOf(lon);
  // Guard against floating point putting 30.0000 into the last part.
  const d = Math.min(lon - s * 30, 29.999999);
  return VARGA_RULES[varga](s, d);
}

/** One divisional chart: ascendant sign, planet signs and whole-sign houses. */
function vargaChart(varga, chart) {
  const asc = vargaSign(varga, chart.ascendant.longitude);
  const planets = chart.planets.map((p) => {
    const sign = vargaSign(varga, p.longitude);
    return { name: p.name, sign: C.SIGNS[sign], signIndex: sign, house: mod(sign - asc, 12) + 1, is_retrograde: p.is_retrograde };
  });
  return {
    id: varga,
    name: VARGA_INFO[varga],
    ascendant: { sign: C.SIGNS[asc], signIndex: asc },
    planets,
    houses: Array.from({ length: 12 }, (_, i) => ({
      house: i + 1,
      sign: C.SIGNS[(asc + i) % 12],
      occupants: planets.filter((p) => p.house === i + 1).map((p) => p.name),
    })),
  };
}

const allVargas = (chart) => Object.keys(VARGA_RULES).map((v) => vargaChart(v, chart));

module.exports = { vargaSign, vargaChart, allVargas, VARGA_INFO };
