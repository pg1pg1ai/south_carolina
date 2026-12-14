/* Stay test: keeps a copy of the page on the phone so it opens without signal. */
var CACHE = 'stay-test-sh-v8';
var PAGE = '/stay-test';
var CORE = [PAGE, "/stay-test/manifest.webmanifest", "/stay-test/assets/app-icon-v3-180.png", "/stay-test/assets/app-icon-v3-192.png"].concat(["/stay-test/assets/hero-09.webp", "/stay-test/assets/calton-script.otf", "/stay-test/assets/logo-cream.svg", "/stay-test/assets/logo.svg", "/stay-test/assets/map-crop.webp", "/stay-test/assets/sauna.webp"]);
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('stay-test') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function timeout(ms) { return new Promise(function (_, rej) { setTimeout(function () { rej(new Error('slow')); }, ms); }); }
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    // newest page when there is signal, saved copy when there is none or it is too slow
    e.respondWith(Promise.race([fetch(req), timeout(4000)]).then(function (res) {
      if (res && res.ok && !res.redirected) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(PAGE, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(PAGE).then(function (hit) { return hit || fetch(req); });
    }));
    return;
  }
  // images, fonts, styles: saved copy first, network to fill gaps
  e.respondWith(caches.match(req).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res && (res.ok || res.type === 'opaque')) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  }));
});
