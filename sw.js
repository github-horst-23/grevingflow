const VERSION='grevingflow-v5';
const ASSETS=['./','./index.html','./style.css?v=5','./app.js?v=5','./flow.js','./config.js','./supabase.js','./icon.svg','./icon.svg?v=5','./icon-180.png?v=5','./icon-192.png?v=5','./icon-512.png?v=5','./manifest.webmanifest'];
const allowed=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('grevingflow-')&&key!==VERSION)await caches.delete(key);await self.clients.claim()})()));
// Only fixed app files are cached. Auth calls and personal data never enter this cache.
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||!allowed.has(request.url))return;event.respondWith(caches.open(VERSION).then(async cache=>(await cache.match(request))||fetch(request)))});
