// Guarda o app no celular para abrir mesmo sem internet (ex.: dentro do mercado).
// Os dados da lista ficam no cache do próprio Firebase.
const CACHE='compras-v3';
const ARQS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const meu=u.origin===location.origin, estatico=/gstatic\.com|fonts\.googleapis\.com/.test(u.host)&&!/firestore/.test(u.host);
  if(!meu&&!estatico)return; // Firestore e afins passam direto
  // rede primeiro (pega atualizações), cache se estiver offline
  e.respondWith(fetch(r,meu?{cache:'no-cache'}:{}).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
