const C='alalamia-v21';
const CORE=['./','index.html','assets/services-data.js','assets/art.js','assets/app.js','assets/fonts/tajawal-500.woff2','assets/fonts/tajawal-800.woff2','assets/fonts/bebas.woff2','assets/img/pole-logo-4.webp','assets/img/alalamia-logo-anim-dark.svg','assets/icon2-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const fresh=e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('.js');
  if(fresh){ // network first so prices stay up to date
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
  }else{
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})));
  }
});
