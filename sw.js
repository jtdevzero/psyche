const cacheName='psyche-static-65e2da4155bd'
const assets=[
  "./",
  "./index.html",
  "./style.css",
  "./psyche.svg",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./app.mjs",
  "./src/features/crisis.mjs",
  "./src/features/result-extras.mjs",
  "./src/features/profile-card.mjs",
  "./src/features/series.mjs",
  "./src/features/reminders.mjs",
  "./src/features/audit-page.mjs",
  "./src/generated/audit-public.mjs",
  "./src/features/therapist.mjs",
  "./src/core/therapist.mjs",
  "./src/features/chapter.mjs",
  "./src/core/text.mjs",
  "./src/core/i18n.mjs",
  "./src/core/i18n-dom.mjs",
  "./src/generated/sources.mjs",
  "./src/generated/chapters.mjs",
  "./dm-sans.ttf",
  "./resource6.mjs",
  "./src/ui/result-board.mjs",
  "./atlas6.mjs",
  "./model7.mjs",
  "./book7.mjs",
  "./topics7.mjs",
  "./views7.mjs",
  "./practice6.mjs",
  "./studio.mjs",
  "./bands.mjs",
  "./examples8.mjs",
  "./glossary8.mjs",
  "./questions8.mjs",
  "./cases8.mjs",
  "./schema8.mjs",
  "./depth8.mjs",
  "./studio9.mjs",
  "./essays10.mjs",
  "./reading-ui.mjs",
  "./readings-0.mjs",
  "./readings-1.mjs",
  "./readings-2.mjs",
  "./readings-3.mjs",
  "./readings-ysq.mjs",
  "./reading-index.mjs",
  "./loader.mjs",
  "./visual.mjs",
  "./life.mjs",
  "./storage.mjs",
  "./analysis.mjs",
  "./partial.mjs",
  "./catalog.mjs",
  "./guide.mjs",
  "./bank.mjs",
  "./engine.mjs",
  "./backup.mjs",
  "./content/terkepek.mjs",
  "./content/funkcio.mjs",
  "./content/attitudok.mjs",
  "./content/nyelvek.mjs",
  "./content/szemelyiseg.mjs",
  "./content/kapcsolat.mjs",
  "./content/cselekves.mjs",
  "./content/szabalyozas.mjs",
  "./content/allapot.mjs",
  "./content/onbizalom.mjs",
  "./content/havi.mjs",
  "./content/jollet.mjs",
  "./content/ertelem.mjs",
  "./content/alvas.mjs",
  "./content/munka.mjs",
  "./content/eroforras.mjs",
  "./content/szokasok.mjs",
  "./content/special.mjs"
]
const urls=new Set(assets.map(p=>new URL(p,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(assets.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('psyche-static-')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 url.hash=''
 if(e.request.mode==='navigate'&&url.origin===self.location.origin&&url.pathname===new URL(self.registration.scope).pathname)url.search=''
 if(e.request.method!=='GET'||!urls.has(url.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{
   const response=await fetch(e.request)
   if(response.ok)return response
   return await cache.match(url.href)||response
  }catch{return await cache.match(url.href)||Response.error()}
 })())
})
