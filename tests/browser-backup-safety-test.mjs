// 10.50 · Mentés-biztonság a böngészőben: emlékeztető a kezdőlapon (halasztás, kikapcsolás), utolsó mentés kijelzése, tartós tár kérése gombra,
// megosztás (mockolt Web Share) és letöltés-tartalék, privát mód, en/de, 390 px. Fiktív adat; a mentési fájlban nincs új kulcs.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {startServer} from './lib-server.mjs'
import {seed} from './lib-routes.mjs'
const launch=async()=>{try{return await chromium.launch({channel:'chrome'})}catch{return await chromium.launch()}}
const srv=await startServer(),browser=await launch(),url=srv.url
const errors=[]
const fresh=async(init,arg)=>{
 const ctx=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})
 if(init)await ctx.addInitScript(init,arg)
 const page=await ctx.newPage()
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon|serviceWorker|service worker/i.test(m.text()))errors.push(m.text())})
 return {ctx,page}
}
const ls=(page,k)=>page.evaluate(k=>localStorage.getItem(k),k)
const noOverflow=page=>page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)
const small=(page,sel)=>page.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43.5).map(e=>e.textContent.trim().slice(0,30)),sel)
try{
 // 1. üres profil: nincs emlékeztető; adat után van, halasztás és kikapcsolás eszközszinten
 {
  const {ctx,page}=await fresh()
  await page.goto(url+'#today');await page.waitForSelector('.welcome')
  assert.equal(await page.locator('[data-bk50]').count(),0,'üres profilnál nincs mentés-emlékeztető')
  await seed(page,url);await page.goto(url+'#today');await page.waitForSelector('.welcome')
  await page.reload();await page.waitForSelector('[data-bk50=snooze]')
  assert.match(await page.innerText('.rem10[data-rem="3"]'),/Egy ideje nem mentettél/)
  assert.deepEqual(await small(page,'[data-bk50]'),[],'44 px célpont')
  assert.ok(await noOverflow(page))
  await page.click('[data-bk50=snooze]');await page.waitForSelector('[data-bk50]',{state:'detached'})
  assert.ok(+await ls(page,'psyche-bk-snooze')>Date.now()+6*86400000,'7 napos halasztás')
  await page.reload();await page.waitForSelector('.welcome');assert.equal(await page.locator('[data-bk50]').count(),0,'halasztva marad')
  await page.evaluate(()=>localStorage.removeItem('psyche-bk-snooze'))
  await page.reload();await page.waitForSelector('[data-bk50=off]');await page.click('[data-bk50=off]')
  assert.equal(await ls(page,'psyche-bk-off'),'1')
  await page.reload();await page.waitForSelector('.welcome');assert.equal(await page.locator('[data-bk50]').count(),0)
  // Beállítások: kapcsoló visszakapcsolja
  await page.goto(url+'#settings');await page.waitForSelector('#bkRem');assert.equal(await page.isChecked('#bkRem'),false)
  await page.check('#bkRem');assert.equal(await ls(page,'psyche-bk-off'),null)
  // letöltés: az utolsó mentés ideje beíródik, a fájl nem tartalmaz új kulcsot
  assert.match(await page.innerText('#bkLast'),/még nem mentettél/)
  const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
  const body=await (await import('node:fs/promises')).readFile(await dl.path(),'utf8')
  assert.ok(!/lastbackup|bk-snooze|bk-off/.test(body)&&JSON.parse(body).version===1)
  assert.ok(Math.abs(+await ls(page,'psyche-lastbackup')-Date.now())<60000)
  await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#bkLast time')
  assert.match(await page.innerText('#bkLast'),/Utolsó mentés:.*ma/s)
  await page.goto(url+'#today');await page.reload();await page.waitForSelector('.welcome');assert.equal(await page.locator('[data-bk50]').count(),0,'friss mentés után nincs emlékeztető')
  // régi mentés: újra jelenik meg
  await page.evaluate(()=>localStorage.setItem('psyche-lastbackup',String(Date.now()-15*86400000)))
  await page.reload();await page.waitForSelector('[data-bk50=snooze]')
  await ctx.close()
 }
 // 2. tartós tár: csak gombra; mockolt böngészőfelület
 for(const grant of [true,false]){
  const {ctx,page}=await fresh(g=>{
   let p=false;window.__persistCalls=0
   Object.defineProperty(navigator,'storage',{configurable:true,value:{persisted:async()=>p,persist:async()=>{window.__persistCalls++;p=g;return g},estimate:async()=>({usage:5*1048576,quota:300*1048576})}})
  },grant)
  await page.goto(url+'#settings');await page.waitForSelector('#bkAsk:not([hidden])')
  assert.equal(await page.evaluate(()=>window.__persistCalls),0,'gombnyomás előtt nincs kérés')
  assert.match(await page.innerText('#bkPersist'),/nem tartós/)
  assert.match(await page.innerText('#bkQuota'),/MB használatban, kb\. 300 MB elérhető/)
  await page.click('#bkAsk')
  if(grant){await page.waitForFunction(()=>/tartósnak jelölte/.test(document.querySelector('#bkPersist').textContent));assert.equal(await page.locator('#bkAsk:not([hidden])').count(),0)}
  else await page.waitForFunction(()=>/nem adta meg/.test(document.querySelector('#bkPersist').textContent))
  assert.equal(await page.evaluate(()=>window.__persistCalls),1)
  await ctx.close()
 }
 // 3. megosztás: elérhető → megosztás-lap; megszakítás nem ír; hiba → letöltés; nem elérhető → nincs gomb
 {
  const {ctx,page}=await fresh(()=>{
   window.__shared=[]
   navigator.canShare=o=>!!(o&&o.files&&o.files.length)
   navigator.share=async o=>{const m=localStorage.getItem('t-mode')||'ok';if(m==='abort')throw new DOMException('x','AbortError');if(m==='fail')throw new Error('x');window.__shared.push({n:o.files[0].name,t:await o.files[0].text()})}
  })
  await page.goto(url+'#settings');await page.waitForSelector('#bkShare')
  assert.deepEqual(await small(page,'#bkShare,#bkAsk,#bkSafe .rem10-opt'),[]);assert.ok(await noOverflow(page))
  await page.evaluate(()=>localStorage.setItem('t-mode','abort'));await page.click('#bkShare')
  await page.waitForFunction(()=>/Megszakítottad/.test(document.querySelector('#bkShareMsg').textContent))
  assert.equal(await ls(page,'psyche-lastbackup'),null,'megszakításnál nincs mentés-jelzés')
  await page.evaluate(()=>localStorage.setItem('t-mode','fail'))
  const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#bkShare')])
  assert.match(dl.suggestedFilename(),/^psyche-\d{4}-\d\d-\d\d\.json$/)
  assert.ok(await ls(page,'psyche-lastbackup'));await page.evaluate(()=>localStorage.removeItem('psyche-lastbackup'))
  await page.evaluate(()=>localStorage.setItem('t-mode','ok'));await page.click('#bkShare')
  await page.waitForFunction(()=>/lezárult/.test(document.querySelector('#bkShareMsg').textContent))
  const shared=await page.evaluate(()=>window.__shared);assert.equal(shared.length,1);assert.equal(JSON.parse(shared[0].t).version,1);assert.ok(!/lastbackup/.test(shared[0].t))
  assert.ok(await ls(page,'psyche-lastbackup'))
  await ctx.close()
  const n=await fresh(()=>{try{Object.defineProperty(navigator,'canShare',{value:undefined,configurable:true});Object.defineProperty(navigator,'share',{value:undefined,configurable:true})}catch{}})
  await n.page.goto(url+'#settings');await n.page.waitForSelector('#bkLast');assert.equal(await n.page.locator('#bkShare').count(),0,'megosztás nélkül nincs gomb')
  await n.ctx.close()
 }
 // 4. privát mód: nem ír eszközkulcsot
 {
  const {ctx,page}=await fresh()
  await page.goto(url+'?private=1#settings');await page.waitForSelector('#bkLast')
  await page.click('#export').catch(()=>{});await page.waitForTimeout(300)
  assert.equal(await ls(page,'psyche-lastbackup'),null)
  await ctx.close()
 }
 // 5. en és de
 for(const [lang,t] of [['en','Backup safety'],['de','Sicherung']]){
  const {ctx,page}=await fresh(l=>localStorage.setItem('psyche-lang',l),lang)
  await page.goto(url+'#settings');await page.waitForFunction(t=>[...document.querySelectorAll('#bkSafe h3')].some(h=>h.textContent===t),t,{timeout:15000})
  await page.waitForFunction(()=>!/[áéíóőű]/i.test(document.querySelector('#bkSafe').textContent),null,{timeout:15000})
  await ctx.close()
 }
 assert.deepEqual(errors,[],errors.join(' | '))
 console.log('OK: mentés-biztonság a böngészőben – emlékeztető (üres, halasztás, kikapcsolás), utolsó mentés, tartós tár gombra, megosztás és tartalék, privát, en/de')
}finally{await browser.close();srv.close()}
