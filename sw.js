// Co-piloto: funciona sem rede. Versão nova = mudar VER.
const VER='copiloto-v25',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-mascara.png','rotas.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('copiloto-')&&x!==VER).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));   // nunca recarrega a página: podia interromper uma volta
// só a app fica guardada; rede primeiro, mas no máximo 2,5 s (no monte a rede pode ficar pendurada)
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),b=new URL('./',self.registration.scope);if(e.request.method!=='GET'||u.origin!==b.origin)return;const f=u.pathname.slice(b.pathname.length);
 if(!(f===''||FILES.includes(f)))return;
 const g=()=>caches.match(f===''?'index.html':f,{ignoreSearch:true});
 e.respondWith(Promise.race([fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(VER).then(x=>x.put(f===''?'index.html':f,c))}return r}),new Promise((_,n)=>setTimeout(()=>n(0),2500))]).catch(()=>g().then(r=>r||fetch(e.request))))});
