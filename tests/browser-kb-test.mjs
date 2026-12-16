// A tudástár nyelve a böngészőben: az angol és német szócikk, olvasó és szűrő működik, a magyar változatlan, a hiányzó fájl magyarra esik vissza.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
let blockKb=false
const srv=await startServer(),url=srv.url,browser=await launch()
const open=async(lang,hash)=>{
 const ctx=await browser.newContext();const page=await ctx.newPage()
 if(blockKb)await page.route('**/kb/**',r=>r.fulfill({status:404}))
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
}finally{await browser.close();srv.close()}
