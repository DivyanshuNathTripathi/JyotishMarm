const C = require('./constants');

const { mod } = C;

// Per nakshatra (Ashwini first).
const GANA = 'DMRMDMDDRRMMDRDRDRRMMDRRMMD'.split('').map((g) => ({ D: 'Deva', M: 'Manushya', R: 'Rakshasa' })[g]);
const NADI = Array.from({ length: 27 }, (_, i) => ['Adi', 'Madhya', 'Antya', 'Antya', 'Madhya', 'Adi'][i % 6]);
const YONI_NAMES = ['Horse', 'Elephant', 'Sheep', 'Serpent', 'Dog', 'Cat', 'Rat', 'Cow', 'Buffalo', 'Tiger', 'Deer', 'Monkey', 'Mongoose', 'Lion'];
const YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
const YONI_SCORE = [
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1],
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0],
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1],
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2],
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1],
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2],
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1],
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1],
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1],
  [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1],
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2],
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4],
];

// Per sign (Aries first). Varna rank: Brahmin 4 > Kshatriya 3 > Vaishya 2 > Shudra 1.
const VARNA = ['Kshatriya', 'Vaishya', 'Shudra', 'Brahmin'];
const VARNA_OF_SIGN = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3].map((i) => VARNA[i]);
const VARNA_RANK = { Brahmin: 4, Kshatriya: 3, Vaishya: 2, Shudra: 1 };

const VASHYA_GROUPS = ['Chatushpada', 'Manava', 'Jalachara', 'Vanachara', 'Keeta'];
/** Vashya group from the Moon's sidereal longitude (Sagittarius and Capricorn change mid-sign). */
function vashyaOf(lon) {
  const sign = Math.floor(mod(lon, 360) / 30);
  const firstHalf = mod(lon, 30) < 15;
  if (sign === 8) return firstHalf ? 'Manava' : 'Chatushpada';
  if (sign === 9) return firstHalf ? 'Chatushpada' : 'Jalachara';
  return ['Chatushpada', 'Chatushpada', 'Manava', 'Jalachara', 'Vanachara', 'Manava', 'Manava', 'Keeta', null, null, 'Manava', 'Jalachara'][sign];
}
// Rows: boy's group, columns: girl's group.
const VASHYA_SCORE = [
  [2, 1, 1, 0.5, 1],
  [0.5, 2, 0.5, 0, 1],
  [1, 0.5, 2, 1, 1],
  [0, 0, 0, 2, 0],
  [1, 1, 1, 0, 2],
];

// Rows: boy's gana, columns: girl's gana (Deva, Manushya, Rakshasa).
const GANA_SCORE = { Deva: [6, 6, 1], Manushya: [5, 6, 0], Rakshasa: [1, 0, 6] };
const GANA_INDEX = { Deva: 0, Manushya: 1, Rakshasa: 2 };

function maitriScore(a, b) {
  if (a === b) return 5;
  const r = [C.relation(a, b), C.relation(b, a)].sort().join('-');
  return { 'friend-friend': 5, 'friend-neutral': 4, 'neutral-neutral': 3, 'enemy-friend': 1, 'enemy-neutral': 0.5, 'enemy-enemy': 0 }[r];
}

const taraOk = (from, to) => ![3, 5, 7].includes(((mod(to - from, 27)) % 9) + 1);

/**
 * Ashtakoot Guna Milan between a boy and a girl, from each Moon's sidereal longitude.
 * Returns the eight kootas with points and the total out of 36.
 */
function gunaMilan(boyMoon, girlMoon) {
  const bNak = Math.floor(mod(boyMoon, 360) / C.NAKSHATRA_SPAN);
  const gNak = Math.floor(mod(girlMoon, 360) / C.NAKSHATRA_SPAN);
  const bSign = Math.floor(mod(boyMoon, 360) / 30);
  const gSign = Math.floor(mod(girlMoon, 360) / 30);

  const bVarna = VARNA_OF_SIGN[bSign];
  const gVarna = VARNA_OF_SIGN[gSign];
  const bVashya = vashyaOf(boyMoon);
  const gVashya = vashyaOf(girlMoon);
  const bLord = C.SIGN_LORDS[bSign];
  const gLord = C.SIGN_LORDS[gSign];
  const signDistance = mod(gSign - bSign, 12) + 1; // girl's sign counted from boy's

  const kootas = [
    { id: 'varna', max: 1, points: VARNA_RANK[bVarna] >= VARNA_RANK[gVarna] ? 1 : 0, boy: bVarna, girl: gVarna },
    { id: 'vashya', max: 2, points: VASHYA_SCORE[VASHYA_GROUPS.indexOf(bVashya)][VASHYA_GROUPS.indexOf(gVashya)], boy: bVashya, girl: gVashya },
    { id: 'tara', max: 3, points: (taraOk(gNak, bNak) ? 1.5 : 0) + (taraOk(bNak, gNak) ? 1.5 : 0), boy: C.NAKSHATRAS[bNak], girl: C.NAKSHATRAS[gNak] },
    { id: 'yoni', max: 4, points: YONI_SCORE[YONI[bNak]][YONI[gNak]], boy: YONI_NAMES[YONI[bNak]], girl: YONI_NAMES[YONI[gNak]] },
    { id: 'graha_maitri', max: 5, points: maitriScore(bLord, gLord), boy: bLord, girl: gLord },
    { id: 'gana', max: 6, points: GANA_SCORE[GANA[bNak]][GANA_INDEX[GANA[gNak]]], boy: GANA[bNak], girl: GANA[gNak] },
    { id: 'bhakoot', max: 7, points: [2, 12, 5, 9, 6, 8].includes(signDistance) ? 0 : 7, boy: C.SIGNS[bSign], girl: C.SIGNS[gSign] },
    { id: 'nadi', max: 8, points: NADI[bNak] === NADI[gNak] ? 0 : 8, boy: NADI[bNak], girl: NADI[gNak] },
  ];
  const total = kootas.reduce((s, k) => s + k.points, 0);
  let verdict = 'not_recommended';
  if (total >= 33) verdict = 'excellent';
  else if (total >= 25) verdict = 'very_good';
  else if (total >= 18) verdict = 'good';
  return {
    kootas,
    total,
    max: 36,
    verdict,
    nadiDosha: kootas[7].points === 0,
    bhakootDosha: kootas[6].points === 0,
  };
}

module.exports = { gunaMilan, GANA, NADI, YONI, YONI_SCORE, vashyaOf };
