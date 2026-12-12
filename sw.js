// Keep each version's scripts and markup together, including on GitHub Pages subpaths.
const version='210a',prefix='atom-monsters-shell-',name=prefix+version;
const files=['engine.css','lab.css','precious.js','engine.js','journey.js','forge.js','battle.js','partners.js','chapters.js','elements.js','catalog.js','observatory.js','club.js','launch.js'];
const resources=['./index.html','./manifest.webmanifest','./assets/apple-touch-icon-v1.png','./assets/icon-192-v1.png','./assets/icon-512-v1.png','./assets/atom-icon-v1.svg',...files.map(f=>'./'+f+'?v='+version)];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(name);
  await cache.addAll(resources.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  const key=req.mode==='navigate'?new URL('index.html',self.registration.scope).href:req.url;
  e.respondWith(caches.open(name).then(async cache=>(await cache.match(key))||fetch(req)));
});
