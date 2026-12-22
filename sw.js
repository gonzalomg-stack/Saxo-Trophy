// Saxo Trophy: pide siempre la página al servidor (sin caché), así el enlace normal enseña la última versión.
// Sin conexión, la del navegador.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method!=='GET'||r.mode!=='navigate'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).catch(()=>fetch(r)));});
