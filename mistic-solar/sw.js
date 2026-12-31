const C='mistic-solar-v2.2.2-pages';
const CORE=['./?v=222','manifest.webmanifest','icon.svg','modulos/calendario.html','modulos/diagrama.html','modulos/atlas.html','modulos/contenido.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 if(e.request.headers.has('range'))return;
 const u=new URL(e.request.url);
 if(u.origin!==self.location.origin)return;
 if(/\.(mp4|webm|mov)$/i.test(u.pathname))return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{
  if(r.ok&&r.status===200){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{});}
  return r;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
