const isArrayOf = require('./index');

// Test counter
let passed = 0;
let failed = 0;

function test(description, fn) {
  try {
    fn();
    console.log(`✓ ${description}`);
    passed++;
  } catch (error) {
    console.error(`✗ ${description}`);
    console.error(`  ${error.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
}

// Primitive type tests
test('validates array of numbers', () => {
  assert(isArrayOf([1, 2, 3], 'number') === true);
  assert(isArrayOf([1, '2', 3], 'number') === false);
});

test('validates array of strings', () => {
  assert(isArrayOf(['a', 'b', 'c'], 'string') === true);
  assert(isArrayOf(['a', 1, 'c'], 'string') === false);
});

test('validates array of booleans', () => {
  assert(isArrayOf([true, false, true], 'boolean') === true);
  assert(isArrayOf([true, 1, false], 'boolean') === false);
});

test('validates array of objects', () => {
  assert(isArrayOf([{}, {a: 1}], 'object') === true);
  assert(isArrayOf([{}, 'string'], 'object') === false);
  assert(isArrayOf([null, {}], 'object') === false); // null is not an object
});

test('validates array of arrays', () => {
  assert(isArrayOf([[1], [2], [3]], 'array') === true);
  assert(isArrayOf([[1], 2, [3]], 'array') === false);
});

test('validates array of null values', () => {
  assert(isArrayOf([null, null], 'null') === true);
  assert(isArrayOf([null, undefined], 'null') === false);
});

test('validates array of undefined values', () => {
  assert(isArrayOf([undefined, undefined], 'undefined') === true);
  assert(isArrayOf([undefined, null], 'undefined') === false);
});

// Constructor function tests
test('validates array with Date constructor', () => {
  assert(isArrayOf([new Date(), new Date()], Date) === true);
  assert(isArrayOf([new Date(), 'not a date'], Date) === false);
});

test('validates array with RegExp constructor', () => {
  assert(isArrayOf([/test/, /regex/], RegExp) === true);
  assert(isArrayOf([/test/, 'string'], RegExp) === false);
});

test('validates array with custom class', () => {
  class Person {
    constructor(name) {
      this.name = name;
    }
  }
  
  const people = [new Person('John'), new Person('Jane')];
  assert(isArrayOf(people, Person) === true);
  assert(isArrayOf([new Person('John'), {}], Person) === false);
});

// Edge cases
test('returns true for empty arrays', () => {
  assert(isArrayOf([], 'string') === true);
  assert(isArrayOf([], 'number') === true);
  assert(isArrayOf([], Date) === true);
});

test('returns false for non-arrays', () => {
  assert(isArrayOf('not an array', 'string') === false);
  assert(isArrayOf(null, 'string') === false);
  assert(isArrayOf(undefined, 'string') === false);
  assert(isArrayOf({}, 'string') === false);
  assert(isArrayOf(123, 'number') === false);
});

test('handles NaN correctly', () => {
  assert(isArrayOf([NaN], 'number') === false);
  assert(isArrayOf([1, 2, NaN], 'number') === false);
});

test('case insensitive type strings', () => {
  assert(isArrayOf([1, 2, 3], 'NUMBER') === true);
  assert(isArrayOf(['a', 'b'], 'STRING') === true);
  assert(isArrayOf([true, false], 'Boolean') === true);
});

// Summary
console.log('\n' + '='.repeat(50));
console.log(`Tests passed: ${passed}`);
console.log(`Tests failed: ${failed}`);
console.log('='.repeat(50));

process.exit(failed > 0 ? 1 : 0);
