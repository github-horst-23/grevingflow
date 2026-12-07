const VERSION='grevingflow-v1';
const ASSETS=['./','./index.html','./style.css?v=1','./app.js?v=1','./flow.js','./config.js','./supabase.js','./icon.svg','./icon.svg?v=1','./icon-180.png?v=1','./icon-192.png?v=1','./icon-512.png?v=1','./manifest.webmanifest','./icons.html','./icon-leaf.svg','./icon-moon.svg'];
const allowed=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('grevingflow-')&&key!==VERSION)await caches.delete(key);await self.clients.claim()})()));
// Only fixed app files are cached. Auth calls and personal data never enter this cache.
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||!allowed.has(request.url))return;event.respondWith(caches.open(VERSION).then(async cache=>(await cache.match(request))||fetch(request)))});
