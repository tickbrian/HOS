'use strict';
const CACHE='hos-shell-v1.4.1';
const SHELL=['./','./index.html','./style-v1.4.1.css','./data-v1.4.js','./profile-v1.4.js','./themes-v1.4.1.js','./app-v1.4.1.js','./share-v1.4.js','./invite.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(s=>new Request(new URL(s,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim();const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('hos-shell-')&&k!==CACHE).map(k=>caches.delete(k)));})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;const url=new URL(event.request.url);const shell=SHELL.some(s=>new URL(s,self.registration.scope).pathname===url.pathname);if(!shell&&event.request.mode!=='navigate')return;event.respondWith((async()=>{const c=await caches.open(CACHE);if(event.request.mode==='navigate')return await c.match(new URL('./index.html',self.registration.scope))||fetch(event.request);return await c.match(event.request)||fetch(event.request);})());});
