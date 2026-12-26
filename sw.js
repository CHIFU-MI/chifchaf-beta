const C="chifchaf-beta-v238b",PREFIX="chifchaf-beta-",F=["./","index.html","css/app.css?v=238","core/chif-core.js?v=238","core/chif-input.js?v=238","core/chif-auth.js?v=238","core/chif-nav.js?v=238","core/chif-ui.js?v=238","core/chif-viewport.js?v=238","core/chif-audio.js?v=238","core/chif-fx.js?v=238","core/chif-net.js?v=238","core/chif-services.js?v=238","core/chif-loader.js?v=238b","core/chif-devtracker.js?v=238","manifest.json","manifest.json?v=238","icon-180.png","icon-180.png?v=238","icon-192.png","icon-192.png?v=238","icon-512.png","icon-512.png?v=238"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  const isNav=e.request.mode==="navigate";
  const cacheKey=isNav?(u.origin+u.pathname):e.request;
  if(e.request.cache==="reload"||u.searchParams.has("_r")){
    e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r&&r.ok){const cl=r.clone();caches.open(C).then(x=>x.put(cacheKey,cl));}return r}).catch(()=>caches.match(cacheKey)));
    return;
  }
  e.respondWith(caches.open(C).then(cache=>cache.match(cacheKey,{ignoreSearch:isNav}).then(cached=>{
    const net=fetch(e.request,{cache:"no-cache"}).then(r=>{
      if(r&&r.ok)cache.put(cacheKey,r.clone());
      return r;
    }).catch(()=>cached);
    return cached||net;
  })));
});
