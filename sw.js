const C='noor-v10';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','fonts/fonts.css'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('noor-v')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||u.hostname.endsWith('islamic.network'))return; // audio is handled by the page
 const local=u.origin==location.origin;
 e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(e.request,{ignoreSearch:local});
  const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r});
  if(hit){if(local)net().catch(()=>{});return hit}
  try{return await net()}catch(x){return e.request.mode=='navigate'?(await c.match('index.html')):Response.error()}})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c[0]?c[0].focus():clients.openWindow('./')))});
