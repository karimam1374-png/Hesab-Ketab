/* حساب و کتاب - کار آفلاین: اول از اینترنت می‌گیرد (برای دیدن نسخه‌ی جدید)، اگر نبود از حافظه‌ی دستگاه */
const C='hesab-ketab-v3sh8',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','yekan.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok&&new URL(e.request.url).origin===location.origin){const p=r.clone();caches.open(C).then(c=>c.put(e.request,p))}return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});
