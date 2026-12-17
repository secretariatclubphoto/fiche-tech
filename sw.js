const CACHE_NAME = 'pci2000-fiches-pwa-v7';
const SHELL_FILES = [
  './',
  './index.html',
  './creative.html',
  './pose.html',
  './mementos.html',
  './meteo.html',
  './shared.css',
  './shared.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-meteo-512.png',
  './icon-tech-512.png',
  './icon-crea-512.png',
  './icon-pose-512.png',
  './icon-portrait-512.png',
  './icon-boudoir-512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_FILES)).catch(() => {})
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Network-First pour HTML / navigation : garantit l'affichage immédiat des mises à jour
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // Cache-First pour les icônes, styles, scripts et fiches images enregistrées hors-ligne
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      if (res && (res.status === 200 || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
