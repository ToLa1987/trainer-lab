const CACHE='trainerlab-shell-v07217';
const ASSETS=['./index.html','./recipes.js','./topics.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('trainerlab-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;if(e.request.mode==='navigate')e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));else e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});

self.addEventListener('message',e=>{if(e.data?.type==='TRAINERLAB_ACTIVATE')e.waitUntil(self.skipWaiting());});

self.addEventListener("message",e=>{if(e.data?.type==="TRAINERLAB_VERSION")e.ports[0]?.postMessage({version:"V0.72.17"});});
