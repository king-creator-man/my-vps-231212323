// src/calculator.js
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}
function sumArray(arr) {
  return arr.reduce((s, x) => s + x, 0);
}
function pow(a, b) { return Math.pow(a, b); }

module.exports = { add, subtract, multiply, divide, sumArray, pow };
