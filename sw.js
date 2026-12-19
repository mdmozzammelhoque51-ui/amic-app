const CACHE = "amic-v4-autoupdate";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./index.html", "./manifest.json"])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", e => { if (e.data === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || e.request.url.includes("script.google.com")) return;
  const url = new URL(e.request.url);
  const isPage = e.request.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html") || url.searchParams.has("amic_check");
  if (isPage) {
    // Network-first: new deploy is picked up immediately, cache only as offline fallback.
    e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put("./index.html", copy)).catch(() => {});
      return r;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
