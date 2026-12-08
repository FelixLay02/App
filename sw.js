const CACHE = 'shuidi-v1.1.10';
const FILES = [
  './',
  './index.html',
  './app.js',
  './china-map-enhancements.js',
  './idioms-data.js',
  './manifest.webmanifest',
  './panda-master.png',
  './jiayou-panda.png',
  './Vokabeln_Blanko.xlsx'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    let response = cached || await fetch(event.request);

    if (event.request.mode === 'navigate' && response && response.ok) {
      const html = await response.text();
      const scriptUrl = new URL('./china-map-enhancements.js', self.registration.scope).href;
      const scriptTag = `<script defer src="${scriptUrl}"></script>`;
      const updated = /<\/body>/i.test(html)
        ? html.replace(/<\/body>/i, `${scriptTag}</body>`)
        : `${html}${scriptTag}`;
      return new Response(updated, {
        status: response.status,
        statusText: response.statusText,
        headers: new Headers(response.headers)
      });
    }

    if (!cached && response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
    }
    return response;
  })());
});
