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

module.exports = { getMulyank, getBhagyank };
