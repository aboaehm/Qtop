const CACHE='wallet-customer-v4';
const FILES=['./','./index.html','./customer.html','./manifest.webmanifest','./wallet-mark.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(res=>{const copy=res.clone();if(new URL(event.request.url).origin===self.location.origin)caches.open(CACHE).then(c=>c.put(event.request,copy));return res}).catch(()=>caches.match('./','./index.html','./customer.html'))))});
