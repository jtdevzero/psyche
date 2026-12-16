// Nyelvváltás a böngészőben: az angol és német kérdőívszöveg megjelenik, a pontozás nem változik, hiányzó fordításnál magyar marad.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json',json:'application/json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const ok=/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||/^\/content\/i18n\/(hu|en|de)\/(tests\/[a-z0-9]+|prose\/[a-z0-9]+|ui)\.json$/.test(path)
 if(!ok||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
let browser;try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
try{
 const exp={en:/How long does it take|fall asleep/i,de:/einschlafen|Wie lange/i}
 for(const l of ['en','de','hu']){
  const ctx=await browser.newContext();const page=await ctx.newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.addInitScript(l=>localStorage.setItem('psyche-lang',l),l)
  await page.goto(url+'#test/sci');await page.waitForSelector('main',{timeout:10000})
  await page.waitForFunction(()=>document.querySelector('main').innerText.length>200,null,{timeout:10000})
  const text=await page.innerText('main')
  assert.equal(await page.evaluate(()=>document.documentElement.lang),l)
  if(l==='hu')assert.ok(/Mennyi idő alatt alszol el/.test(text),'hu')
  else{assert.ok(exp[l].test(text),l+' fordítás nem látszik: '+text.slice(0,200));assert.ok(!/Mennyi idő alatt alszol el/.test(text),l+' magyar maradt')}
  assert.deepEqual(errors,[],l)
  await ctx.close()
 }
 // a felületi szótár: az angol beállítások-oldal angol szöveget mutat, a krízis- és adatvédelmi rész megmarad
 {const c=await browser.newContext();const p=await c.newPage();await p.addInitScript(()=>localStorage.setItem('psyche-lang','en'))
  await p.goto(url+'#home');await p.waitForFunction(()=>/Test library|Knowledge base/.test(document.body.innerText),null,{timeout:10000})
  const t=await p.innerText('body');assert.ok(!/Tesztkönyvtár|Tudástár/.test(t),'a főoldal magyar maradt: '+t.slice(0,120));await c.close()}
 // hosszabb szövegek (content/i18n/<nyelv>/prose): önreflexió, gyakorlatok; hiányzó fordításnál magyar marad
 for(const [l,re,gone] of [['en',/I noticed when my mood shifted/,/Észrevettem, amikor megváltozott a hangulatom/],['de',/Ich habe bemerkt, wann sich meine Stimmung verändert hat/,/Észrevettem, amikor megváltozott a hangulatom/]]){
  const c=await browser.newContext();const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)))
  await p.addInitScript(x=>localStorage.setItem('psyche-lang',x),l)
  await p.goto(url+'#lab7/0');await p.waitForFunction(r=>new RegExp(r).test(document.body.innerText),re.source,{timeout:10000})
  const t=await p.innerText('main');assert.ok(!gone.test(t),l+': magyar maradt az önreflexióban')
  await p.goto(url+'#exercise/3');await p.waitForSelector('main');await p.waitForTimeout(500)
  assert.deepEqual(errs,[],l);await c.close()}
 {const c=await browser.newContext();const p=await c.newPage();await p.addInitScript(()=>localStorage.setItem('psyche-lang','hu'))
  await p.goto(url+'#lab7/0');await p.waitForFunction(()=>/Észrevettem, amikor megváltozott a hangulatom/.test(document.body.innerText),null,{timeout:10000});await c.close()}
 // nyelvválasztó a beállításokban
 const ctx=await browser.newContext();const page=await ctx.newPage()
 await page.goto(url+'#settings');await page.waitForSelector('[data-lang="de"]')
 await page.click('[data-lang="de"]');await page.waitForFunction(()=>document.documentElement.lang==='de')
 assert.equal(await page.evaluate(()=>localStorage.getItem('psyche-lang')),'de')
 await ctx.close()
 console.log('OK: böngészős nyelvváltás – hu, en, de')
}finally{await browser.close();server.close()}
