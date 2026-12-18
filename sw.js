const CACHE = "amic-v3";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./index.html", "./manifest.json"])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || e.request.url.includes("script.google.com")) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
