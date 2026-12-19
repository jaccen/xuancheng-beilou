// One complete, versioned document. Only serve requests within the phone edition.
const prefix='xuancheng-beilou-mobile-',name=prefix+'342e77fa6118';
const root=new URL('./',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(root,{cache:'no-store'});
 if(!response.ok)throw Error('Failed to load mobile edition');
 const cache=await caches.open(name);
 await cache.put(root,response);
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||event.request.mode!=='navigate')return;
 url.hash=url.search='';
 if(url.href!==root&&url.href!==root+'index.html')return;
 event.respondWith((async()=>{
  const cache=await caches.open(name),page=await cache.match(root);
  return page||fetch(event.request)
 })())
});
