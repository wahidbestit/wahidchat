const cacheName='wahidchat-shell-v3';
const scope=self.registration.scope;
const assets=['./','./style.css','./app.js','./mark.svg','./manifest.webmanifest'].map(p=>new URL(p,scope).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets)));self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method==='GET'&&assets.includes(url.href)){
    event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
  }
});
