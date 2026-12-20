const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('astronomy-engine');
const { computeChart, fullKundli, gunaMilan } = require('../astro');
const { siderealPositions, lahiriAyanamsa } = require('../astro/ephemeris');
const { vargaSign } = require('../astro/vargas');
const { vimshottari } = require('../astro/dasha');
const { ashtakavarga, BENEFIC } = require('../astro/ashtakavarga');
const { YONI_SCORE, GANA, NADI } = require('../astro/matching');
const { kaalSarp, manglik } = require('../astro/doshas');

const VARANASI = [25.3176, 82.9739];
const BIRTH = new Date('1990-08-21T06:45:00+05:30');
const NOW = new Date('2026-12-20T00:00:00Z');
const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
const angle = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

test('Lahiri ayanamsa matches its reference values', () => {
  close(lahiriAyanamsa(A.MakeTime(new Date('2000-01-01T12:00:00Z'))), 23.857, 0.002, 'J2000');
  close(lahiriAyanamsa(A.MakeTime(new Date('1956-03-21T00:00:00Z'))), 23.2455, 0.002, '1956 epoch');
});

test('the ascendant equals the Sun at sunrise and is opposite it at sunset', () => {
  const observer = new A.Observer(...VARANASI, 0);
  for (const [direction, offset] of [[+1, 0], [-1, 180]]) {
    const event = A.SearchRiseSet('Sun', observer, direction, A.MakeTime(new Date('1990-08-20T12:00:00Z')), 2);
    const p = siderealPositions(event.date, ...VARANASI);
    // Within 1.5°: sunrise is defined by the Sun's upper limb with refraction.
    assert.ok(angle(p.ascendant, p.planets.Sun.longitude + offset) < 1.5);
  }
});

test('the ascendant moves through all twelve signs in a day', () => {
  const seen = new Set();
  for (let h = 0; h < 24; h += 1) {
    seen.add(computeChart(new Date(Date.UTC(1990, 7, 21, h)), ...VARANASI).ascendant.sign);
  }
  assert.equal(seen.size, 12);
});

test('sample chart: known 1990 placements and panchang', () => {
  const c = computeChart(BIRTH, ...VARANASI);
  const at = (name) => c.planets.find((p) => p.name === name);
  assert.equal(at('Sun').sign, 'Leo');
  assert.equal(at('Saturn').sign, 'Sagittarius');
  assert.equal(at('Saturn').is_retrograde, true);
  assert.equal(at('Jupiter').dignity, 'exalted');
  assert.equal(at('Rahu').sign, 'Capricorn');
  close(angle(at('Rahu').longitude, at('Ketu').longitude), 180, 1e-9, 'nodes opposite');
  // New moon was on 20 August 1990, a Monday; the 21st was a Tuesday.
  assert.equal(c.panchang.paksha, 'Shukla');
  assert.equal(c.panchang.tithi, 'Pratipada');
  assert.equal(c.panchang.vara, 'Tuesday');
  assert.equal(c.houses.length, 12);
  assert.equal(c.houses.reduce((n, h) => n + h.occupants.length, 0), 9);
});

test('the weekday follows sunrise, not midnight', () => {
  // 4:00 local on a Wednesday in Varanasi is before sunrise, so it is still Tuesday's Vedic day.
  assert.equal(computeChart(new Date('1990-08-22T04:00:00+05:30'), ...VARANASI).panchang.vara, 'Tuesday');
  assert.equal(computeChart(new Date('1990-08-22T07:00:00+05:30'), ...VARANASI).panchang.vara, 'Wednesday');
});

test('divisional chart rules', () => {
  // Navamsa: movable signs start from themselves, fixed from the 9th, dual from the 5th.
  assert.equal(vargaSign('D9', 0.5), 0); // Aries -> Aries
  assert.equal(vargaSign('D9', 30.5), 9); // Taurus -> Capricorn
  assert.equal(vargaSign('D9', 60.5), 6); // Gemini -> Libra
  assert.equal(vargaSign('D9', 29.99), 8); // last navamsa of Aries -> Sagittarius
  // Dasamsa: odd signs from themselves, even signs from the 9th.
  assert.equal(vargaSign('D10', 1), 0);
  assert.equal(vargaSign('D10', 31), 9);
  // Hora: odd sign first half Leo, even sign first half Cancer.
  assert.equal(vargaSign('D2', 5), 4);
  assert.equal(vargaSign('D2', 20), 3);
  assert.equal(vargaSign('D2', 35), 3);
  // Drekkana: 1st, 5th, 9th.
  assert.equal(vargaSign('D3', 25), 8);
});

test('Vimshottari dasha', () => {
  // Moon at the very start of Ashwini: the full 7 years of Ketu remain.
  const d = vimshottari(0.0001, new Date('2000-01-01T00:00:00Z'), new Date('2003-01-01T00:00:00Z'));
  assert.equal(d.balanceAtBirth.lord, 'Ketu');
  close(d.balanceAtBirth.years, 7, 0.01, 'balance');
  assert.deepEqual(d.mahadashas.map((m) => m.lord), ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury']);
  assert.equal(d.current.maha, 'Ketu');
  // Antars of Ketu: Ketu 0.41y, Venus 1.17y, Sun 0.35y, Moon 0.58y, Mars 0.41y, then Rahu from 2.92y to 3.97y.
  assert.equal(d.current.antar, 'Rahu');
  // Sub-periods tile their parent exactly.
  for (const m of d.mahadashas) {
    assert.equal(m.periods[0].start, m.start);
    assert.equal(m.periods.at(-1).end, m.end);
    assert.equal(m.periods[0].lord, m.lord);
  }
  // Mid-Rohini (Moon's nakshatra): half of Moon's 10 years remain.
  close(vimshottari(3 * (360 / 27) + 360 / 54, new Date()).balanceAtBirth.years, 5, 0.01, 'half');
});

test('Ashtakavarga totals are fixed by the tables', () => {
  const expected = { Sun: 48, Moon: 49, Mars: 39, Mercury: 54, Jupiter: 56, Venus: 52, Saturn: 39 };
  for (const [planet, total] of Object.entries(expected)) {
    assert.equal(Object.values(BENEFIC[planet]).flat().length, total, planet);
  }
  const av = ashtakavarga(computeChart(BIRTH, ...VARANASI));
  assert.equal(av.total, 337);
  assert.equal(av.bhinna.Jupiter.reduce((a, b) => a + b, 0), 56);
});

test('Sade Sati periods and current Dhaiya for a Leo Moon', () => {
  const k = fullKundli(BIRTH, ...VARANASI, NOW);
  const s = k.doshas.sadeSati;
  assert.equal(s.moonSign, 'Leo');
  // Saturn entered sidereal Cancer in Sept 2004 and left Virgo in Aug 2012.
  assert.match(s.periods[0].start, /^2004-0[89]/);
  assert.match(s.periods[0].end, /^2012-0[78]/);
  assert.match(s.periods[1].start, /^2034/);
  assert.equal(s.present, false);
  assert.equal(s.saturnSign, 'Pisces');
  assert.equal(s.dhaiya, 'ashtama');
});

test('Kaal Sarp and Manglik detection', () => {
  const chart = (signs, asc = 0) => ({
    ascendant: { signIndex: asc },
    planets: Object.entries(signs).map(([name, sign]) => ({
      name, signIndex: sign, longitude: sign * 30 + 15, house: ((sign - asc + 12) % 12) + 1, dignity: name === 'Mars' && [0, 7].includes(sign) ? 'own' : 'neutral',
    })),
  });
  const hemmed = chart({ Sun: 1, Moon: 2, Mars: 3, Mercury: 4, Jupiter: 5, Venus: 1, Saturn: 2, Rahu: 0, Ketu: 6 });
  assert.equal(kaalSarp(hemmed).present, true);
  assert.equal(kaalSarp(hemmed).type, 'Anant');
  const free = chart({ Sun: 1, Moon: 8, Mars: 3, Mercury: 4, Jupiter: 5, Venus: 1, Saturn: 2, Rahu: 0, Ketu: 6 });
  assert.equal(kaalSarp(free).present, false);

  const m = manglik(chart({ Sun: 1, Moon: 5, Mars: 6, Mercury: 4, Jupiter: 5, Venus: 1, Saturn: 2, Rahu: 0, Ketu: 6 }));
  assert.equal(m.level, 'high'); // Mars in the 7th from Lagna
  const own = manglik(chart({ Sun: 1, Moon: 5, Mars: 0, Mercury: 4, Jupiter: 5, Venus: 1, Saturn: 2, Rahu: 0, Ketu: 6 }));
  assert.equal(own.level, 'cancelled'); // Mars in Aries, its own sign
});

test('Guna Milan tables and scores', () => {
  for (let i = 0; i < 14; i += 1) for (let j = 0; j < 14; j += 1) assert.equal(YONI_SCORE[i][j], YONI_SCORE[j][i]);
  assert.equal(GANA.filter((g) => g === 'Deva').length, 9);
  assert.equal(NADI.filter((n) => n === 'Adi').length, 9);
  // Same nakshatra and sign: all kootas full except Nadi -> 28.
  const same = gunaMilan(130.5, 131);
  assert.equal(same.total, 28);
  assert.equal(same.nadiDosha, true);
  // Every result is within 0..36 and equals the sum of its kootas.
  for (let b = 0; b < 360; b += 7.3) {
    for (let g = 0; g < 360; g += 11.1) {
      const r = gunaMilan(b, g);
      assert.ok(r.total >= 0 && r.total <= 36);
      assert.equal(r.total, r.kootas.reduce((s, k) => s + k.points, 0));
    }
  }
});
