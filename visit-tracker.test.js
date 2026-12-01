const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizePath, createPayload, track } = require("./visit-tracker.js");

test("n'autorise que les pages publiques du projet", () => {
  assert.equal(normalizePath("/ebenenews-radio/radio.html"), "/ebenenews-radio/radio.html");
  assert.equal(normalizePath("/ebenenews-radio/jeux.html?mode=1"), "/ebenenews-radio/jeux.html");
  assert.equal(normalizePath("/admin"), "");
  assert.equal(normalizePath("https://example.com/ebenenews-radio/"), "");
});

test("envoie uniquement le chemin de page, sans identifiant", () => {
  assert.deepEqual(JSON.parse(createPayload("/ebenenews-radio/author-studio.html")), {
    page: "/ebenenews-radio/author-studio.html"
  });
  assert.equal(createPayload("/unknown"), null);
});

test("envoie un POST sans cookie ni referer", () => {
  const calls = [];
  const root = {
    document: {},
    location: { pathname: "/ebenenews-radio/jeux.html" },
    fetch: (url, options) => {
      calls.push({ url, options });
      return Promise.resolve({ ok: true });
    }
  };
  assert.equal(track(root), true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].options.credentials, "omit");
  assert.equal(calls[0].options.referrerPolicy, "no-referrer");
  assert.deepEqual(JSON.parse(calls[0].options.body), { page: "/ebenenews-radio/jeux.html" });
});

test("ignore une page qui ne fait pas partie du site public", () => {
  let called = false;
  const root = {
    document: {},
    location: { pathname: "/private/admin" },
    fetch: () => { called = true; return Promise.resolve(); }
  };
  assert.equal(track(root), false);
  assert.equal(called, false);
});
