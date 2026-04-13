const {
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
} = require('./utils');

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  PASS: ${testName}`);
    passed++;
  } else {
    console.log(`  FAIL: ${testName}`);
    failed++;
  }
}

console.log("Running tests...\n");

// Test calculateAverage
console.log("calculateAverage:");
assert(calculateAverage([1, 2, 3]) === 2, "average of [1,2,3] should be 2");
assert(calculateAverage([10, 20]) === 15, "average of [10,20] should be 15");
assert(calculateAverage([5]) === 5, "average of [5] should be 5");

// Test filterByAge
console.log("\nfilterByAge:");
const users = [
  { name: "Alice", age: 18 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 17 },
];
const adults = filterByAge(users, 18);
assert(adults.length === 2, "should include users aged 18 and above (Alice and Bob)");
assert(adults.some(u => u.name === "Alice"), "should include Alice (age 18)");
assert(adults.some(u => u.name === "Bob"), "should include Bob (age 25)");

// Test formatFullName
console.log("\nformatFullName:");
assert(formatFullName("John", "Doe") === "John Doe", 'formatFullName("John", "Doe") should be "John Doe"');
assert(formatFullName("Jane", "Smith") === "Jane Smith", 'formatFullName("Jane", "Smith") should be "Jane Smith"');

// Helper for floating point comparison
function approxEqual(a, b, epsilon = 1e-9) {
  return Math.abs(a - b) < epsilon;
}

// Test degreesToRadians
console.log("\ndegreesToRadians:");
assert(approxEqual(degreesToRadians(0), 0), "0 degrees should be 0 radians");
assert(approxEqual(degreesToRadians(90), Math.PI / 2), "90 degrees should be PI/2 radians");
assert(approxEqual(degreesToRadians(180), Math.PI), "180 degrees should be PI radians");
assert(approxEqual(degreesToRadians(360), 2 * Math.PI), "360 degrees should be 2*PI radians");

// Test radiansToDegrees
console.log("\nradiansToDegrees:");
assert(approxEqual(radiansToDegrees(0), 0), "0 radians should be 0 degrees");
assert(approxEqual(radiansToDegrees(Math.PI / 2), 90), "PI/2 radians should be 90 degrees");
assert(approxEqual(radiansToDegrees(Math.PI), 180), "PI radians should be 180 degrees");

// Test sinDeg
console.log("\nsinDeg:");
assert(approxEqual(sinDeg(0), 0), "sin(0°) should be 0");
assert(approxEqual(sinDeg(30), 0.5), "sin(30°) should be 0.5");
assert(approxEqual(sinDeg(90), 1), "sin(90°) should be 1");

// Test cosDeg
console.log("\ncosDeg:");
assert(approxEqual(cosDeg(0), 1), "cos(0°) should be 1");
assert(approxEqual(cosDeg(60), 0.5), "cos(60°) should be 0.5");
assert(approxEqual(cosDeg(90), 0), "cos(90°) should be 0");

// Test tanDeg
console.log("\ntanDeg:");
assert(approxEqual(tanDeg(0), 0), "tan(0°) should be 0");
assert(approxEqual(tanDeg(45), 1), "tan(45°) should be 1");

// Test asinDeg
console.log("\nasinDeg:");
assert(approxEqual(asinDeg(0), 0), "asin(0) should be 0°");
assert(approxEqual(asinDeg(0.5), 30), "asin(0.5) should be 30°");
assert(approxEqual(asinDeg(1), 90), "asin(1) should be 90°");

// Test acosDeg
console.log("\nacosDeg:");
assert(approxEqual(acosDeg(1), 0), "acos(1) should be 0°");
assert(approxEqual(acosDeg(0.5), 60), "acos(0.5) should be 60°");
assert(approxEqual(acosDeg(0), 90), "acos(0) should be 90°");

// Test atanDeg
console.log("\natanDeg:");
assert(approxEqual(atanDeg(0), 0), "atan(0) should be 0°");
assert(approxEqual(atanDeg(1), 45), "atan(1) should be 45°");

console.log(`\n--- Results: ${passed} passed, ${failed} failed ---`);

if (failed > 0) {
  process.exit(1);
}
