/**
 * Reduces a number to a single digit (Vedic Numerology style).
 */
const reduceToSingleDigit = (num) => {
  let sum = num;
  while (sum > 9) {
    sum = sum.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
  }
  return sum;
};

/**
 * Calculates Mulyank (Birth Number) - Sum of the day of birth.
 */
const getMulyank = (dob) => {
  const parts = dob.split(/[-/]/);
  const day = parseInt(parts[2]) || parseInt(parts[0]);
  return reduceToSingleDigit(day);
};

/**
 * Calculates Bhagyank (Life Path Number) - Sum of full DOB.
 */
const getBhagyank = (dob) => {
  const parts = dob.split(/[-/]/);
  const sum = parts.reduce((acc, part) => {
    const val = parseInt(part);
    return acc + (isNaN(val) ? 0 : val);
  }, 0);
  return reduceToSingleDigit(sum);
};

/**
 * Advanced Relationship Matrix
 * 1.0 (Best), 0.8 (Friend), 0.6 (Neutral), 0.4 (Enemy)
 */
const RELATIONSHIP_MATRIX = {
  1: { 1:1.0, 2:0.9, 3:0.9, 4:0.6, 5:0.8, 6:0.4, 7:0.7, 8:0.5, 9:0.9 },
  2: { 1:0.9, 2:1.0, 3:0.8, 4:0.4, 5:0.5, 6:0.7, 7:0.9, 8:0.4, 9:0.6 },
  3: { 1:0.9, 2:0.8, 3:1.0, 4:0.7, 5:0.9, 6:0.4, 7:0.8, 8:0.6, 9:1.0 },
  4: { 1:0.6, 2:0.4, 3:0.7, 4:1.0, 5:0.8, 6:0.9, 7:0.8, 8:0.9, 9:0.5 },
  5: { 1:0.8, 2:0.5, 3:0.9, 4:0.8, 5:1.0, 6:0.9, 7:0.7, 8:0.8, 9:0.7 },
  6: { 1:0.4, 2:0.7, 3:0.4, 4:0.9, 5:0.9, 6:1.0, 7:0.8, 8:0.7, 9:0.6 },
  7: { 1:0.7, 2:0.9, 3:0.8, 4:0.8, 5:0.7, 6:0.8, 7:1.0, 8:0.6, 9:0.9 },
  8: { 1:0.5, 2:0.4, 3:0.6, 4:0.9, 5:0.8, 6:0.7, 7:0.6, 8:1.0, 9:0.5 },
  9: { 1:0.9, 2:0.6, 3:1.0, 4:0.5, 5:0.7, 6:0.6, 7:0.9, 8:0.5, 9:1.0 }
};

/**
 * Nuanced Compatibility Scoring (1-100).
 * Takes both Mulyank and Bhagyank of both people.
 */
const getAdvancedScore = (p1, p2) => {
  // 1. Mulyank Compatibility (50%)
  const m1 = p1.mulyank;
  const m2 = p2.mulyank;
  const mulyankScore = (RELATIONSHIP_MATRIX[m1]?.[m2] || 0.6) * 50;

  // 2. Bhagyank Compatibility (40%)
  const b1 = p1.bhagyank;
  const b2 = p2.bhagyank;
  const bhagyankScore = (RELATIONSHIP_MATRIX[b1]?.[b2] || 0.6) * 40;

  // 3. Deterministic Variance (10%)
  // Slight shift based on name lengths and dates to avoid repetition
  const variance = ((p1.mulyank + p2.bhagyank) % 10);

  let finalScore = Math.round(mulyankScore + bhagyankScore + variance);
  
  // Cap between 30 and 98
  return Math.min(Math.max(finalScore, 33), 98);
};

module.exports = { getMulyank, getBhagyank, getAdvancedScore };
