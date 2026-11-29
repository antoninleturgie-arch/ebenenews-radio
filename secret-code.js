(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.EbeneSecretCode = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const CODE_LENGTH = 3;

  function generateSecret(random = Math.random) {
    const digits = ["0","1","2","3","4","5","6","7","8","9"];
    for (let i = digits.length - 1; i > 0; i -= 1) {
      const value = Number(random());
      const j = Math.min(i, Math.max(0, Math.floor((Number.isFinite(value) ? value : 0) * (i + 1))));
      [digits[i], digits[j]] = [digits[j], digits[i]];
    }
    return digits.slice(0, CODE_LENGTH).join("");
  }

  function isValidGuess(value) {
    return /^\d{3}$/.test(String(value ?? "").trim());
  }

  function scoreGuess(secret, value) {
    const code = String(secret ?? "");
    const guess = String(value ?? "").trim();
    if (!isValidGuess(code) || !isValidGuess(guess)) return null;

    let exact = 0;
    const remainingCode = [];
    const remainingGuess = [];

    for (let i = 0; i < CODE_LENGTH; i += 1) {
      if (code[i] === guess[i]) exact += 1;
      else {
        remainingCode.push(code[i]);
        remainingGuess.push(guess[i]);
      }
    }

    const available = new Map();
    remainingCode.forEach((digit) => available.set(digit, (available.get(digit) || 0) + 1));

    let misplaced = 0;
    remainingGuess.forEach((digit) => {
      const count = available.get(digit) || 0;
      if (count > 0) {
        misplaced += 1;
        available.set(digit, count - 1);
      }
    });

    return { exact, misplaced, solved: exact === CODE_LENGTH };
  }

  return { CODE_LENGTH, generateSecret, isValidGuess, scoreGuess };
});
