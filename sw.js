const version='frame-share-20261228',base=new URL('./',self.location).href,download=base+'offline.dat'
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const r=await fetch(download,{cache:'reload'})
 if(!r.ok||!(await r.clone().text()).includes('id="courseData"'))throw new Error('offline')
 const c=await caches.open(version);await c.put(download,r);await c.addAll(["./","./art-8a2bae7c868b.jpg","./art-1eb34c2e3f7d.png","./art-d7358fc939c7.jpg","./art-6e42700b97e5.jpg","./art-d3828fc111b2.jpg","./art-e2205f2f856e.png"])
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('frame-')&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET')return
 if(r.url===download||r.url.startsWith(base+'art-')){event.respondWith(caches.open(version).then(async c=>(await c.match(r))||fetch(r)));return}
 const url=new URL(r.url)
 if(r.mode!=='navigate'||url.origin!==self.location.origin||!['/','/index.html'].includes(url.pathname))return
 event.respondWith(fetch(r).catch(async()=>{
 const offline=await (await caches.open(version)).match(base)
 return offline?offline:Response.error()
 }))
})
