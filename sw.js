// Cache only the public app shell. Records stay in browser storage.
const version='rally-shell-2.0.1'
const root=new URL('./',self.location.href)
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(cache=>cache.add(new Request(root.href,{cache:'reload'}))).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rally-shell-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==root.origin||![root.pathname,root.pathname+'index.html'].includes(url.pathname))return
 event.respondWith((async()=>{
  const cache=await caches.open(version)
  try{
   const page=await fetch(event.request)
   if(page.ok&&!page.redirected&&page.headers.get('content-type')?.includes('text/html')){
    await cache.put(root.href,page.clone()).catch(()=>{})
   }
   if(page.status<500)return page
   return await cache.match(root.href)||page
  }catch{
   return await cache.match(root.href)||Response.error()
  }
 })())
})
