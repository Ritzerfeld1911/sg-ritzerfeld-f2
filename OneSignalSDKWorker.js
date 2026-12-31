importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

// App-Dateien auf dem Handy speichern: Start sofort, auch bei schlechtem Netz.
// Die Seite selbst wird immer zuerst frisch aus dem Netz geholt (max. 4 Sekunden warten),
// Bilder und Design kommen sofort aus dem Speicher und werden im Hintergrund erneuert.
const SG_CACHE = 'sg-f2-v26';
const SG_PRECACHE = ['./', './index.html', './app.css?v=15', './Ritzerfeld.png', './icon-192.png', './manifest.json', './i18n.js?v=10'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SG_CACHE).then((c) => c.addAll(SG_PRECACHE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sg-f2-') && k !== SG_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('OneSignalSDKWorker.js')) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(networkFirst(req));
  } else {
    event.respondWith(staleWhileRevalidate(req));
  }
});

async function networkFirst(req) {
  const cache = await caches.open(SG_CACHE);
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 4000))
    ]);
    if (res && res.ok) cache.put(stripSearch(req), res.clone());
    return res;
  } catch (e) {
    const hit = await cache.match(req, { ignoreSearch: true }) || await cache.match('./index.html');
    if (hit) return hit;
    return fetch(req);
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(SG_CACHE);
  const hit = await cache.match(req);
  const update = fetch(req).then((res) => {
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  }).catch(() => hit);
  return hit || update;
}

function stripSearch(req) {
  const u = new URL(req.url);
  u.search = '';
  return u.toString();
}
