const NAME='five-hundred-3b97bcb84b',FILES=["index.html", "manifest.webmanifest", "fraunces.woff2", "google-sans-flex.woff2", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(['./',...FILES].map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('five-hundred-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(NAME).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
