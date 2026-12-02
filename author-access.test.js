const test = require("node:test");
const assert = require("node:assert/strict");
const { hasAuthorAccess } = require("./author-access.js");

test("refuse les comptes absents ou sans rôle", () => {
  assert.equal(hasAuthorAccess(null), false);
  assert.equal(hasAuthorAccess(undefined), false);
  assert.equal(hasAuthorAccess({}), false);
  assert.equal(hasAuthorAccess({ role: "user" }), false);
  assert.equal(hasAuthorAccess({ role: "listener" }), false);
});

test("l'adresse e-mail seule ne donne pas accès au studio", () => {
  assert.equal(
    hasAuthorAccess({ role: "user", email: "owner@example.test" }),
    false
  );
});

test("autorise uniquement les auteurs validés et les administrateurs", () => {
  assert.equal(hasAuthorAccess({ role: "author" }), true);
  assert.equal(hasAuthorAccess({ role: "admin" }), true);
});

test("normalise les espaces et la casse du rôle", () => {
  assert.equal(hasAuthorAccess({ role: " AUTHOR " }), true);
  assert.equal(hasAuthorAccess({ role: "Admin" }), true);
});
