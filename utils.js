/**
 * Calculates the average of an array of numbers.
 * @param {number[]} numbers
 * @returns {number}
 */
function calculateAverage(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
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
  return users.filter(user => user.age >= minAge);
}

/**
 * Formats a user's full name.
 * @param {string} firstName
 * @param {string} lastName
 * @returns {string}
 */
function formatFullName(firstName, lastName) {
  return firstName + " " + lastName;
}

/**
 * Converts degrees to radians.
 * @param {number} degrees
 * @returns {number}
 */
function degreesToRadians(degrees) {
  return degrees * (Math.PI / 180);
}

/**
 * Converts radians to degrees.
 * @param {number} radians
 * @returns {number}
 */
function radiansToDegrees(radians) {
  return radians * (180 / Math.PI);
}

/**
 * Calculates the sine of an angle in degrees.
 * @param {number} degrees
 * @returns {number}
 */
function sinDeg(degrees) {
  return Math.sin(degreesToRadians(degrees));
}

/**
 * Calculates the cosine of an angle in degrees.
 * @param {number} degrees
 * @returns {number}
 */
function cosDeg(degrees) {
  return Math.cos(degreesToRadians(degrees));
}

/**
 * Calculates the tangent of an angle in degrees.
 * @param {number} degrees
 * @returns {number}
 */
function tanDeg(degrees) {
  return Math.tan(degreesToRadians(degrees));
}

/**
 * Calculates the arcsine and returns the result in degrees.
 * @param {number} value - A number between -1 and 1
 * @returns {number}
 */
function asinDeg(value) {
  return radiansToDegrees(Math.asin(value));
}

/**
 * Calculates the arccosine and returns the result in degrees.
 * @param {number} value - A number between -1 and 1
 * @returns {number}
 */
function acosDeg(value) {
  return radiansToDegrees(Math.acos(value));
}

/**
 * Calculates the arctangent and returns the result in degrees.
 * @param {number} value
 * @returns {number}
 */
function atanDeg(value) {
  return radiansToDegrees(Math.atan(value));
}

module.exports = {
  calculateAverage,
  filterByAge,
  formatFullName,
  degreesToRadians,
  radiansToDegrees,
  sinDeg,
  cosDeg,
  tanDeg,
  asinDeg,
  acosDeg,
  atanDeg,
};
