// Az éles (vagy bármely telepített) oldal ellenőrzése merge után: ugyanazt szolgálja-e ki, mint a repó.
//   node tools/check-live.mjs [alap-URL] [--wait=600] [--browser]
//   alap-URL   alapértelmezés: https://jtdevzero.github.io/psyche/
//   --wait=N   legfeljebb N másodpercig vár, amíg az éles sw.js gyorsítótár-neve megegyezik a repóéval (a Pages telepítés késik)
//   --browser  Playwrighttal betölti a kezdőlapot és egy fejezetet, konzolhiba nélkül, és ellenőrzi, hogy a service worker aktiválódik
// Ellenőrzi: index.html (CSP, no-referrer, modulepreload-lista), manifest, minden előre töltött asset (200, helyes típus, bájtra egyező méret a repóval),
// egy fordítási csomag és a felületi fordítás. Hibánál nem nulla kilépési kóddal áll le, a hibák listájával. Hálózat csak a megadott URL felé.
import {readFileSync,existsSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
const root=join(dirname(fileURLToPath(import.meta.url)),'..')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const TYPES={mjs:/javascript/,js:/javascript/,css:/css/,html:/html/,svg:/svg/,png:/png/,ttf:/font|ttf|octet/,woff2:/font|woff2|octet/,webmanifest:/json|manifest/,json:/json/}
const localAssets=()=>{
 const sw=readFileSync(join(root,'sw.js'),'utf8')
 return {name:sw.match(/^const cacheName='([^']+)'/m)[1],assets:[...sw.match(/const assets=\[([\s\S]*?)\n\]/)[1].matchAll(/"([^"]+)"/g)].map(m=>m[1])}
}
async function get(url){
 const r=await fetch(url,{cache:'no-store'});return {status:r.status,type:r.headers.get('content-type')||'',buf:Buffer.from(await r.arrayBuffer())}
}
export async function checkLive(base,{wait=0,browser=false,log=()=>{}}={}){
 base=base.endsWith('/')?base:base+'/'
 const {name,assets}=localAssets(),errors=[]
 // 1. az éles sw.js a repó állapotát tükrözi (különben a telepítés még nem ért véget)
 const deadline=Date.now()+wait*1000
 let liveName=null
 for(;;){
  try{const r=await get(base+'sw.js');liveName=r.status===200?(r.buf.toString('utf8').match(/^const cacheName='([^']+)'/m)||[])[1]:null}catch{liveName=null}
  if(liveName===name||Date.now()>=deadline)break
  log('várakozás a telepítésre (éles: '+liveName+', repó: '+name+')');await sleep(15000)
 }
 if(liveName!==name)errors.push('az éles sw.js gyorsítótár-neve ('+liveName+') nem egyezik a repóéval ('+name+')')
 // 2. index.html
 const idx=await get(base)
 const html=idx.buf.toString('utf8')
 if(idx.status!==200)errors.push('index.html: '+idx.status)
 if(!/http-equiv="Content-Security-Policy"/.test(html))errors.push('index.html: hiányzik a CSP')
 if(!/name="referrer" content="no-referrer"/.test(html))errors.push('index.html: hiányzik a no-referrer')
 if(!/<script type="module" src="app\.mjs">/.test(html))errors.push('index.html: hiányzik az app.mjs')
 if(/https?:\/\/(?!jtdevzero\.github\.io)[^"' )]+\.(js|mjs|css)/.test(html))errors.push('index.html: külső betöltés (CDN) gyanú')
 // 3. minden előre töltött asset: elérhető, típus, bájtra egyező méret
 const list=[...new Set(assets.filter(a=>a!=='./'))]
 let n=0
 const work=async a=>{
  try{
   const r=await get(base+a.replace(/^\.\//,'')),ext=a.split('.').pop()
   if(r.status!==200){errors.push(a+': '+r.status);return}
   if(TYPES[ext]&&!TYPES[ext].test(r.type))errors.push(a+': váratlan típus ('+r.type+')')
   const f=join(root,a)
   if(existsSync(f)&&!readFileSync(f).equals(r.buf))errors.push(a+': az éles tartalom eltér a repótól')
   n++
  }catch(e){errors.push(a+': '+e.message)}
 }
 const queue=[...list,'manifest.webmanifest','src/generated/ch-en-ysq.mjs','content/i18n/en/ui.json']
 await Promise.all(Array.from({length:8},async()=>{while(queue.length)await work(queue.shift())}))
 try{const m=JSON.parse((await get(base+'manifest.webmanifest')).buf.toString('utf8'));if(!m.name||!m.start_url)errors.push('manifest: hiányos')}catch{errors.push('manifest: nem érvényes JSON')}
 // 4. böngészős füstpróba
 let smoke=''
 if(browser){
  const {chromium}=await import('playwright')
  let b;try{b=await chromium.launch({channel:'chrome'})}catch{b=await chromium.launch()}
  try{
   const ctx=await b.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage(),errs=[]
   page.on('pageerror',e=>errs.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errs.push(m.text())})
   await page.goto(base+'#today');await page.waitForSelector('.welcome',{timeout:30000})
   await page.goto(base+'#chapter9/ysq/ed');await page.reload();await page.waitForSelector('#md10 section',{timeout:30000})
   await page.evaluate(()=>navigator.serviceWorker.ready)
   if(errs.length)errors.push('böngésző: '+errs.join(' | '))
   smoke=', böngészős füstpróba rendben'
  }catch(e){errors.push('böngésző: '+e.message)}finally{await b.close()}
 }
 return {errors,checked:n,name,summary:'éles ellenőrzés: '+n+' fájl, gyorsítótár-név '+name+smoke}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2),base=args.find(a=>!a.startsWith('--'))||'https://jtdevzero.github.io/psyche/'
 const wait=+(args.find(a=>a.startsWith('--wait='))||'--wait=0').slice(7)
 const r=await checkLive(base,{wait,browser:args.includes('--browser'),log:m=>console.log(m)})
 if(r.errors.length){console.error('HIBA ('+base+'):\n - '+r.errors.join('\n - '));process.exit(1)}
 console.log(r.summary+' ('+base+')')
}
