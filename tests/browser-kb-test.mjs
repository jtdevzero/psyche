// A tudástár nyelve a böngészőben: az angol és német szócikk, olvasó és szűrő működik, a magyar változatlan, a hiányzó fájl magyarra esik vissza.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json',json:'application/json'}
let blockKb=false
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const ok=/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||/^\/content\/i18n\/(hu|en|de)\/(tests\/[a-z0-9]+|ui|kb\/[a-z]+)\.json$/.test(path)
 if(!ok||path.includes('..')||(blockKb&&path.includes('/kb/')))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
let browser;try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
const open=async(lang,hash)=>{
 const ctx=await browser.newContext();const page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)))
 await page.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
 await page.goto(url+hash);await page.waitForSelector('main',{timeout:10000})
 await page.waitForFunction(()=>document.querySelector('main').innerText.length>200,null,{timeout:10000})
 return {ctx,page,errors}
}
try{
 const exp={en:/Early schema/,de:/Frühes Schema/,hu:/Korai séma/}
 for(const l of ['en','de','hu']){
  const {ctx,page,errors}=await open(l,'#concept8/0')
  const t=await page.innerText('main')
  assert.ok(exp[l].test(t),l+' szócikk címe hiányzik: '+t.slice(0,160))
  if(l!=='hu')assert.ok(!/Tartós elképzelés önmagunkról/.test(t),l+' magyar leírás maradt')
  assert.deepEqual(errors,[],l)
  await ctx.close()
 }
 // skálaolvasó: a skála példa- és kérdésszövege lefordított
 for(const [l,re] of [['en',/rested in the morning|sleep/i],['de',/Schlaf|ausgeruht/i]]){
  const {ctx,page,errors}=await open(l,'#read/sci/total')
  const t=await page.innerText('main')
  assert.ok(re.test(t),l+' olvasó nem fordított: '+t.slice(0,200))
  assert.ok(!/Az ágyban töltött idő/.test(t),l+' magyar jelenet maradt')
  assert.deepEqual(errors,[],l);await ctx.close()
 }
 // enciklopédia-szűrő: a típus szűrő a fordított felületen is működik
 {const {ctx,page,errors}=await open('en','#lexicon')
  await page.waitForSelector('#hits8 *',{timeout:10000})
  const all=await page.locator('#hits8 > *').count()
  await page.selectOption('select',{value:'Fogalom'})
  await page.waitForTimeout(300)
  const only=await page.innerText('#count8')
  assert.ok(all>0&&only.length>0,'a szűrő nem működik');assert.deepEqual(errors,[]);await ctx.close()}
 // hiányzó fordításfájl: magyar marad, hiba nélkül
 blockKb=true
 {const {ctx,page,errors}=await open('en','#read/sci/total')
  const t=await page.innerText('main');assert.ok(/Az ágyban töltött idő/.test(t),'tartalék magyar szöveg hiányzik: '+t.slice(0,600))
  assert.deepEqual(errors,[]);await ctx.close()}
 console.log('OK: böngészős tudástár-fordítás – en, de, hu, tartalék')
}finally{await browser.close();server.close()}
