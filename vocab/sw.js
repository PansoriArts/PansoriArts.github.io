/* 그림으로 배우는 중학 영단어 — 홈 화면에 추가했을 때 화면 껍데기를 저장해 둡니다.
   평소에는 늘 새 파일을 먼저 받아 오고(고친 내용이 바로 보이게),
   인터넷이 없을 때만 저장해 둔 껍데기로 엽니다. */
var CACHE = 'vocab-image-shell-v1';
var SHELL = ['./', './index.html', './app.css', './app.js',
  './art-core.js', './art-a.js', './art-b.js',
  './words-1.js', './words-2.js', './words-3.js', './words-4.js', './words-5.js', './words-6.js',
  './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon-180.png'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request, { cache: 'no-store' }).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
      return res;
    }).catch(function () {
      return caches.match(request).then(function (hit) {
        if (hit) return hit;
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
