/* Natatkowy Quiz Testerowski - service worker (offline-first) */
const CACHE = 'ntq-v1';
const ASSETS = [
  "./",
  "index.html",
  "pytania.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "apple-touch-icon.png",
  "favicon.png",
  "img/A14_t.webp",
  "img/A21_t.webp",
  "img/A22_t.webp",
  "img/A23.webp",
  "img/A33_t.webp",
  "img/AA20_t.webp",
  "img/AA4_t.webp",
  "img/B22_t.webp",
  "img/B23.webp",
  "img/B31_t.webp",
  "img/B32_t.webp",
  "img/C22_t.webp",
  "img/C23.webp",
  "img/C24.webp",
  "img/C31.webp",
  "img/C32.webp",
  "img/D22_t.webp",
  "img/D23_t.webp",
  "img/D32_t.webp",
  "img/E20_t.webp",
  "img/E22_t.webp",
  "img/E23.webp",
  "img/E33_t.webp",
  "img/F21_t.webp",
  "img/F22_t.webp",
  "img/F23.webp",
  "img/F33_t.webp"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // nawigacja: siec, a gdy jej brak - index.html z cache
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('index.html')));
    return;
  }

  // reszta: cache first, w tle dociagamy z sieci (m.in. Google Fonts)
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => new Response('Offline', {status: 503, statusText: 'Offline'})))
  );
});
