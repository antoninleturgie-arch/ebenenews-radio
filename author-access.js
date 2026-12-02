(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.EbeneAuthorAccess = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function hasAuthorAccess(user) {
    if (!user || typeof user !== "object") return false;
    const role = String(user.role ?? "").trim().toLowerCase();
    return role === "author" || role === "admin";
  }

  return { hasAuthorAccess };
});
