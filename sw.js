// SOPH IA v65 · service worker
const CACHE = 'soph-ia-v65';
const CORE = ['./', 'index.html', 'style.css', 'v6.css', 'accounts.css', 'script.js', 'v6.js', 'mensaje-tarot.js', 'accounts-config.js', 'accounts.js', 'data-edu.js', 'data-menores.js', 'manifest.webmanifest', 'icon.svg', 'logo-soph-ia.svg', 'intro-data.js', 'horoscopos.js', 'horoscopos.css', 'gematria.js', 'gematria.css', 'security.js', 'intro.js', 'tabs.css', 'tabs.js', 'install.js', 'responsive.css', 'biblioteca.css', 'senderos.css', 'comics.css', 'comics-data.js', 'comics.js', 'portadas/libro-de-thoth.svg','portadas/arbol-de-la-vida.svg','portadas/jardin-de-granadas.svg','portadas/72-genios.svg','portadas/cabala-i.svg','portadas/corpus-hermeticum.svg','portadas/ensenanzas-secretas.svg','portadas/libro-de-la-ley.svg','portadas/aprendiz-thelemita.svg','portadas/libro-de-maat.svg','portadas/maat-magick.svg','portadas/tarot-principiantes.svg','portadas/aurora-dorada-ii.svg','portadas/iniciacion-humana-solar.svg','portadas/pilar-medio.svg'];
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
