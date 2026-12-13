const K="dayai-3",T=["index.html", "manifest.webmanifest", "icon-192.png", "L10B06.html", "L10B07.html", "L11B06.html", "L11B07.html", "L12B02.html", "L12B05.html"];
self.addEventListener("install",e=>e.waitUntil(caches.open(K).then(c=>c.addAll(T)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith("dayai-")&&k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// bộ mắt: lấy bản đã tải; trang: lấy bản mới, mất mạng thì dùng bản đã tải
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;const luu=r=>{if(r.ok){const b=r.clone();caches.open(K).then(c=>c.put(e.request,b))}return r};
e.respondWith(e.request.url.includes("/mat-may/")?caches.match(e.request).then(r=>r||fetch(e.request).then(luu)):fetch(e.request).then(luu).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
