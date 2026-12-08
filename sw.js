const CACHE = 'shuidi-v1.1.12';
const FILES = [
  './', './index.html', './app.js', './china-map-enhancements.js',
  './idioms-data.js', './manifest.webmanifest', './panda-master.png',
  './jiayou-panda.png', './Vokabeln_Blanko.xlsx'
];
const ALIYUN_MAP = /^https?:\/\/geo\.datav\.aliyun\.com\/areas_v3\/bound\/100000_full\.json(?:\?.*)?$/i;
const MAP_MIRROR = 'https://raw.githubusercontent.com/xyanmi/MapData/main/provinces.cn.geojson';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  // Handle the original map request in the service worker itself. The app's
  // inline script starts fetching before deferred page scripts can patch fetch.
  if (ALIYUN_MAP.test(event.request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const saved = await cache.match(event.request);
      if (saved) return saved;
      try {
        const map = await fetch(MAP_MIRROR, { mode: 'cors', credentials: 'omit' });
        if (!map.ok) throw new Error(`Map data request failed: ${map.status}`);
        const copy = map.clone();
        await cache.put(event.request, copy);
        return map;
      } catch (error) {
        return new Response(JSON.stringify({ error: 'China map data unavailable', detail: String(error) }), {
          status: 503,
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    let response = cached || await fetch(event.request);
    if (event.request.mode === 'navigate' && response?.ok) {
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
    if (!cached && response?.ok) {
      caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
    }
    return response;
  })());
});
