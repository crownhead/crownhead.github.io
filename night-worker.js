const version='afterhours-shell-20261216-6';
const shell=['./','./index.html','./fuel.html','./naikai.css','./nightcup.svg','./afterhours.webmanifest'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(shell.map(href=>new Request(href,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('afterhours-shell-')&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==location.origin)return;
 url.search='';url.hash='';
 const portrait=/^\/council-(?:24|[012])\.css$/.test(url.pathname);
 if(!portrait&&!shell.includes(url.href)&&!url.pathname.endsWith('.woff2'))return;
 e.respondWith((async()=>{
 const cache=await caches.open(version);
 if(portrait){const img=await cache.match(url.href);if(img)return img}
 try{const res=await fetch(req);if(res.ok&&!res.redirected)await cache.put(url.href,res.clone()).catch(()=>{});return res}
 catch{const saved=await cache.match(url.href);return saved||Response.error()}
 })())
});