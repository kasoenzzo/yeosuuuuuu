const C="ruta-corea-v10";
const FILES=["./","index.html","viernes.html","sabado.html","domingo.html","lunes.html","martes.html","miercoles.html","jueves17.html","viernes18.html","sabado19.html","leaflet/leaflet.js","leaflet/leaflet.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 const same=new URL(r.url).origin===location.origin;e.respondWith(fetch(same&&(r.mode==="navigate"||r.destination==="document")?new Request(r,{cache:"no-cache"}):r).then(res=>{if(res.ok&&new URL(r.url).origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
