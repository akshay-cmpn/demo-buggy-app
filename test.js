const { calculateAverage, filterByAge, formatFullName } = require('./utils');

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

console.log(`\n--- Results: ${passed} passed, ${failed} failed ---`);

if (failed > 0) {
  process.exit(1);
}
