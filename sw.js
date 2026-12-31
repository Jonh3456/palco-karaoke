const version='palco-shell-dueto55'
const assets=['./','./index.html','./palco-jogos.mp3','./mosaicos.png','./manifest.webmanifest','./192.png','./512.png','./180.png','./maskable.png']
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>Promise.all(assets.map(p=>c.add(p).catch(e=>{if(assets.indexOf(p)<4)throw e})))))
self.onactivate=e=>e.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('palco-shell-')&&name!==version)await caches.delete(name);await clients.claim()})())
self.onfetch=e=>{
 const req=e.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==location.origin||u.search||!assets.some(p=>new URL(p,location.href).pathname===u.pathname))return
 e.respondWith((async()=>{try{const response=await fetch(req);if(response.ok&&!response.redirected){const cache=await caches.open(version);await cache.put(req,response.clone()).catch(()=>{})}return response}catch{return await caches.match(req)||Response.error()}})())
}
