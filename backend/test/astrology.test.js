const test = require('node:test');
const assert = require('node:assert/strict');
const { buildChart } = require('../utils/astrology');
const { AppError } = require('../lib/errors');

const NAMES = ['Ascendant', 'Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
const SIGNS = ['Leo', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Aries', 'Libra'];
const birthDetails = {
  nakshatra: { name: 'Rohini' }, tithi: { name: 'Purnima' }, yoga: { name: 'Siddha' },
  karana: { name: 'Bava' }, moon_sign: { name: 'Vrishabha' },
};

test('reads planets in the `details` shape', () => {
  const positions = NAMES.map((name, i) => ({
    name, details: { sign: SIGNS[i], degree: '10.123', house: (i % 12) + 1, is_retrograde: name === 'Saturn' },
  }));
  const chart = buildChart(birthDetails, positions);
  assert.equal(chart.ascendant.sign, 'Leo');
  assert.equal(chart.planets.length, 9);
  assert.equal(chart.planets.find((p) => p.name === 'Saturn').is_retrograde, true);
  assert.equal(chart.houses[0].sign, 'Leo');
  assert.equal(chart.houses[1].sign, 'Virgo');
  assert.deepEqual(chart.houses[1].occupants, ['Sun']);
  assert.equal(chart.panchang.rashi, 'Vrishabha');
});

test('reads planets in the `rasi`/`position` shape', () => {
  const positions = {
    planet_position: NAMES.map((name, i) => ({ name, rasi: { name: SIGNS[i] }, degree: 5, position: (i % 12) + 1, is_retrograde: false })),
  };
  const chart = buildChart({ ...birthDetails, moon_sign: undefined, chandra_rasi: { name: 'Vrishabha' } }, positions);
  assert.equal(chart.planets.find((p) => p.name === 'Moon').sign, 'Gemini');
  assert.equal(chart.panchang.rashi, 'Vrishabha');
});

test('refuses incomplete data instead of returning a made-up chart', () => {
  assert.throws(() => buildChart(birthDetails, [{ name: 'Sun', details: { sign: 'Leo', degree: 1, house: 1 } }]), AppError);
});
