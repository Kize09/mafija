/* Minimalni service worker: omogućava instalaciju, ali ništa ne kešira, pa je igra uvek najnovija verzija. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request))});
