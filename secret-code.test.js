const test = require("node:test");
const assert = require("node:assert/strict");
const { generateSecret, isValidGuess, scoreGuess } = require("./secret-code.js");

test("génère un code de trois chiffres distincts", () => {
  const code = generateSecret(() => 0);
  assert.match(code, /^\d{3}$/);
  assert.equal(new Set(code).size, 3);
});

test("accepte les codes avec zéro initial et refuse les formats invalides", () => {
  assert.equal(isValidGuess("007"), true);
  assert.equal(isValidGuess("000"), true);
  assert.equal(isValidGuess("12"), false);
  assert.equal(isValidGuess("1234"), false);
  assert.equal(isValidGuess("1a3"), false);
  assert.equal(isValidGuess(""), false);
});

test("compte les chiffres bien placés et ceux présents ailleurs", () => {
  assert.deepEqual(scoreGuess("123", "132"), { exact: 1, misplaced: 2, solved: false });
  assert.deepEqual(scoreGuess("123", "123"), { exact: 3, misplaced: 0, solved: true });
});

test("ne compte pas deux fois un chiffre répété dans une proposition", () => {
  assert.deepEqual(scoreGuess("123", "111"), { exact: 1, misplaced: 0, solved: false });
  assert.deepEqual(scoreGuess("123", "112"), { exact: 1, misplaced: 1, solved: false });
});

test("refuse de calculer un score pour un code ou une proposition invalide", () => {
  assert.equal(scoreGuess("12", "123"), null);
  assert.equal(scoreGuess("123", "12"), null);
});
