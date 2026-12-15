// Co-piloto: funciona sem rede. Versão nova = mudar VER.
const VER='cp-v6';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
 'fonts/barlow-latin-400-normal.woff2','fonts/barlow-latin-600-normal.woff2',
 'fonts/barlow-condensed-latin-600-normal.woff2','fonts/barlow-condensed-latin-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VER).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// rede primeiro (para apanhar versões novas), guardado se não houver rede
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VER).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
