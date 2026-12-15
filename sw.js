// SOPH IA v40 · service worker
const CACHE = 'soph-ia-v40';
const CORE = ['./', 'index.html', 'style.css', 'v6.css', 'accounts.css', 'script.js', 'v6.js', 'accounts-config.js', 'accounts.js', 'data-edu.js', 'data-menores.js', 'manifest.webmanifest', 'icon.svg', 'intro-data.js', 'horoscopos.js', 'horoscopos.css', 'gematria.js', 'gematria.css', 'security.js', 'intro.js', 'tabs.css', 'tabs.js', 'responsive.css', 'biblioteca.css', 'biblioteca-covers.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
