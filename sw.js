const CACHE='sunview-v5f';
const FILES=['./', './index.html', './manifest.json', './images/ft-tb-bed.jpg', './images/ft-tv.jpg', './images/icon-180.png', './images/icon-192.png', './images/icon-512.png', './images/logo.svg', './images/og.jpg', './images/room-1.jpg', './images/room-2.jpg', './images/room-3.jpg', './images/room-4.jpg', './images/tb-1.jpg', './images/tb-3.jpg', './images/tb-4.jpg', './images/tb-5.jpg', './images/tb-6.jpg', './images/tv-10.jpg', './images/tv-11.jpg', './images/tv-3.jpg', './images/tv-4.jpg', './images/tv-5.jpg', './images/tv-6.jpg', './images/tv-7.jpg', './images/tv-8.jpg', './images/tv-9.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  // network first for the page so updates show up, cache first for images
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
