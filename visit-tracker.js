(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.EbeneVisitTracker = api;
  if (root && root.document) api.track(root);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const API = "https://ninjantox--01a0952eaa1373ab8e304dff73c7b4f6.web.val.run";
  const ALLOWED_PATHS = new Set([
    "/ebenenews-radio/",
    "/ebenenews-radio/index.html",
    "/ebenenews-radio/radio.html",
    "/ebenenews-radio/jeux.html",
    "/ebenenews-radio/author-studio.html"
  ]);

  function normalizePath(value) {
    const path = String(value ?? "").split(/[?#]/, 1)[0].slice(0, 120);
    return ALLOWED_PATHS.has(path) ? path : "";
  }

  function createPayload(path) {
    const page = normalizePath(path);
    return page ? JSON.stringify({ page }) : null;
  }

  function track(root) {
    if (!root || !root.document || !root.fetch) return false;
    const body = createPayload(root.location && root.location.pathname);
    if (!body) return false;
    try {
      const pending = root.fetch(API + "/api/visit", {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body,
        keepalive: true
      });
      if (pending && typeof pending.catch === "function") pending.catch(function () {});
      return true;
    } catch (error) {
      return false;
    }
  }

  return { normalizePath, createPayload, track };
});
