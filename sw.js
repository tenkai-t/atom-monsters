'use strict';
const version='490', prefix='atom-monsters-shell-', name=prefix+version;
const files=["species.js","journeybook.js","arena.js","river.js","birth.js","stage3.js","arena.css","gallery3d.js","trail.css","trail.js","artbook.js","battle.js","catalog.js","chapters.js","club.js","elements.js","engine.css","engine.js","forge.js","journey.js","lab.css","launch.js","observatory.js","partners.js","studio.css","studio.js"], illustrations=["a1-mini.webp","a10-mini.webp","a11-mini.webp","a12-mini.webp","a13-mini.webp","a14-mini.webp","a15-mini.webp","a16-mini.webp","a17-mini.webp","a18-mini.webp","a19-mini.webp","a2-mini.webp","a3-mini.webp","a4-mini.webp","a5-mini.webp","a6-mini.webp","a7-mini.webp","a8-mini.webp","a9-mini.webp","b1-mini.webp","b2-mini.webp","c1.webp","c2.webp","c3.webp","c4.webp","c5.webp","crystal-clearing.webp","j1-mini.webp","j10-mini.webp","j11-mini.webp","j12-mini.webp","j13-mini.webp","j14-mini.webp","j15-mini.webp","j16-mini.webp","j17-mini.webp","j18-mini.webp","j19-mini.webp","j2-mini.webp","j3-mini.webp","j4-mini.webp","j5-mini.webp","j6-mini.webp","j7-mini.webp","j8-mini.webp","j9-mini.webp","k1-mini.webp","k10-mini.webp","k11-mini.webp","k12-mini.webp","k13-mini.webp","k14-mini.webp","k15-mini.webp","k16-mini.webp","k17-mini.webp","k18-mini.webp","k19-mini.webp","k2-mini.webp","k3-mini.webp","k4-mini.webp","k5-mini.webp","k6-mini.webp","k7-mini.webp","k8-mini.webp","k9-mini.webp","p1-mini.webp","p10-mini.webp","p11-mini.webp","p12-mini.webp","p13-mini.webp","p14-mini.webp","p15-mini.webp","p16-mini.webp","p17-mini.webp","p18-mini.webp","p19-mini.webp","p2-mini.webp","p3-mini.webp","p4-mini.webp","p5-mini.webp","p6-mini.webp","p7-mini.webp","p8-mini.webp","p9-mini.webp"];
const base=new URL(self.registration.scope);
const resources=['./index.html','./manifest.webmanifest','./assets/apple-touch-icon-v1.png','./assets/icon-192-v1.png','./assets/icon-512-v1.png','./assets/atom-icon-v1.svg',...files.map(f=>'./'+f+'?v='+version),...illustrations.map(f=>'./assets/'+f)];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(name);
 await cache.addAll(resources.map(f=>new Request(new URL(f,base),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(base.href))return;
 // Reference sheets are online-only and do not belong to the game shell.
 if(req.url.startsWith(new URL('docs/',base).href))return;
 const key=req.mode==='navigate'?new URL('index.html',base).href:req.url;
 e.respondWith((async()=>{
  const cache=await caches.open(name);
  const saved=await cache.match(key);if(saved)return saved;
  if(/\/(humans|living|specimens|ornaments|paws|regalia|flight|lagoon|shells|lens|zones|guides|moments|bestiary|clearing|portraits|mio|nemu|sculpt|hakumo|meadow|creatures|pride|wings|glider|hill|wildlife|plumage|arena|birth|river)\.js\?v=490$|\/assets\/dawn\.webp$/.test(key)||/\/assets\/atom-[a-z]+\.glb$/.test(key)){
    const response=await fetch(req)
    if(response.ok){try{await cache.put(req,response.clone())}catch{}}
    return response
  }
  const match=key.match(/\/assets\/([ajbpk])(\d+)\.webp$/);
  if(!match)return fetch(req);
  try{
   const r=await fetch(req);
   if(r.ok&&r.headers.get('content-type')?.includes('image')){cache.put(req,r.clone()).catch(()=>{});return r}
  }catch{}
  return await cache.match(new URL('assets/'+match[1]+match[2]+'-mini.webp',base))||Response.error();
 })());
});
