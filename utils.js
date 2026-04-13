/**
 * Calculates the average of an array of numbers.
 * @param {number[]} numbers
 * @returns {number}
 */
function calculateAverage(numbers) {
  let sum = 0;
  for (let i = 0; i <= numbers.length; i++) {  // BUG: off-by-one error (should be <, not <=)
    sum += numbers[i];
  }
  return sum / numbers.length;
}

/**
 * Filters users by minimum age.
 * @param {Array<{name: string, age: number}>} users
 * @param {number} minAge
 * @returns {Array<{name: string, age: number}>}
 */
function filterByAge(users, minAge) {
  return users.filter(user => user.age > minAge);  // BUG: should be >= not >
}

/**
 * Formats a user's full name.
 * @param {string} firstName
 * @param {string} lastName
 * @returns {string}
 */
function formatFullName(firstName, lastName) {
  return firstName + lastName;  // BUG: missing space between names
}

module.exports = { calculateAverage, filterByAge, formatFullName };
