const CACHE = 'shuidi-v1.1.13';
const FILES = [
  './', './index.html', './app.js', './china-map-fix.js', './idioms-data.js',
  './manifest.webmanifest', './panda-master.png', './jiayou-panda.png',
  './Vokabeln_Blanko.xlsx'
];

self.addEventListener('install', event => event.waitUntil(
  caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())
));

self.addEventListener('activate', event => event.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request)));
});
