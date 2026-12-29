/* AMIS kill-switch service worker (2026.12.30-features8-scroll2)
   পুরোনো SW ক্যাশ থেকে পুরোনো index.html দিচ্ছিল। এই SW নিজেকে unregister করে সব cache মুছে দেয়। */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (clients) { clients.forEach(function (c) { c.navigate(c.url); }); })
  );
});
