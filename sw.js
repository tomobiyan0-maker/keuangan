// Menyimpan aplikasi (bukan data) supaya tetap terbuka tanpa internet. VERSI diisi oleh rakit.mjs.
const VERSI='3bcdc739d0de',NAMA='keuangan-app-'+VERSI,ISI=['./','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAMA).then(c=>c.addAll(ISI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('keuangan-app-')&&n!==NAMA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(NAMA).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(hit=>hit||fetch(r)));
});
