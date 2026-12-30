// Запоминает игру на телефоне, чтобы она открывалась без интернета.
// Если интернет есть, всегда берёт свежую версию.
const NAME = 'zombie-1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    e.waitUntil(caches.open(NAME).then(c => c.put(e.request, copy)));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
