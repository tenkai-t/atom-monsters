'use strict';
const version='315a', prefix='atom-monsters-shell-', name=prefix+version;
const files=["artbook.js","battle.js","catalog.js","chapters.js","club.js","elements.js","engine.css","engine.js","forge.js","journey.js","lab.css","launch.js","observatory.js","partners.js","studio.css","studio.js"], illustrations=["a1-mini.webp","a10-mini.webp","a11-mini.webp","a12-mini.webp","a13-mini.webp","a14-mini.webp","a15-mini.webp","a16-mini.webp","a17-mini.webp","a18-mini.webp","a19-mini.webp","a2-mini.webp","a3-mini.webp","a4-mini.webp","a5-mini.webp","a6-mini.webp","a7-mini.webp","a8-mini.webp","a9-mini.webp","b1-mini.webp","b2-mini.webp","c1.webp","c2.webp","c3.webp","c4.webp","c5.webp","crystal-clearing.webp"];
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
 const key=req.mode==='navigate'?new URL('index.html',base).href:req.url;
 e.respondWith((async()=>{
  const cache=await caches.open(name);
  const saved=await cache.match(key);if(saved)return saved;
  const match=key.match(/\/assets\/([ajbp])(\d+)\.webp$/);
  if(!match)return fetch(req);
  try{
   const r=await fetch(req);
   if(r.ok&&r.headers.get('content-type')?.includes('image')){cache.put(req,r.clone()).catch(()=>{});return r}
  }catch{}
  return await cache.match(new URL('assets/'+(match[1]==='b'?'b':'a')+match[2]+'-mini.webp',base))||Response.error();
 })());
});
