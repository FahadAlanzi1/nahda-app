// يعرض شاشة البداية (app.html) من ذاكرة الجوال فورًا، ويحدّثها في الخلفية للمرة التالية
var CACHE = 'nahda-splash', PAGE = new URL('app.html', self.registration.scope).href;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.add(new Request(PAGE, { cache: 'reload' })); })
    .then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  if (e.request.url.split(/[?#]/)[0] !== PAGE) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(PAGE).then(function (hit) {
      var fresh = fetch(PAGE, { cache: 'no-cache' }).then(function (r) { return r.ok ? c.put(PAGE, r.clone()).then(function () { return r; }) : r; });
      if (!hit) return fresh;
      e.waitUntil(fresh.catch(function () {}));
      return hit;
    });
  }));
});
