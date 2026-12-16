self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const c of await caches.keys())if(c.startsWith('ccown'))await caches.delete(c);await self.registration.unregister();for(const cl of await self.clients.matchAll())cl.navigate('../cc-hg8hahpmj6/')})())});
