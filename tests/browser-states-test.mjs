// 10.39 · Üres és hibaállapotok, eredménysablon a valódi alkalmazásban: üres profilon minden fő nézet, hiányzó csomag, hibás import, en nyelv, konzolhiba nélkül.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {seedFile,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
const q=(page,sel)=>page.locator(sel).count()
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800}})
 const page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errors.push(m.text())})
 const go=async(h,sel)=>{await page.goto(srv.url+'#'+h);await page.waitForSelector(sel,{timeout:10000})}
 // üres profil: a fő nézeteken egységes üres állapot
 for(const [h,key] of [['history','result'],['notes','log'],['timeline','timeline'],['profile/phq9','plan']]){
  await go(h,`.state10[data-state="${key}"]`)
  assert.equal(await q(page,'.state10[role="status"]'),1,h)
  const box=await page.locator('.state10').first().boundingBox()
  assert.ok(box.width<=390&&box.height>40,h)
  for(const b of await page.locator('.state10 .btn').all())assert.ok((await b.boundingBox()).height>=44,h+': 44 px célpont')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),h+': túlcsordulás')
 }
 await go('home','#list')
 // nincs találat: egységes állapot
 const search=page.locator('input[placeholder^="Keresés témára"]')
 assert.equal(await search.count(),1)
 await search.fill('qzxwv');await page.waitForSelector('.state10[data-state="match"]',{timeout:5000})
 // hiányzó fejezetcsomag (hálózat nélküli állapot): nyugodt hibaállapot, nincs konzolhiba-szennyezés
 const offline=await browser.newContext({viewport:{width:390,height:800}})
 await offline.route(/\/src\/generated\/ch-ysq\.mjs/,r=>r.abort())
 const p2=await offline.newPage();const e2=[];p2.on('pageerror',e=>e2.push(String(e)))
 await p2.goto(srv.url+'#chapter9/ysq/ei');await p2.waitForSelector('.state10[data-state="packMissing"]',{timeout:15000})
 assert.equal(await p2.locator('.state10[role="alert"] [data-state-reload]').count(),1)
 assert.deepEqual(e2,[])
 await offline.close()
 // hibás import: állapot a beállításokban, a profil nem változik
 await go('settings','#inspect')
 await page.setInputFiles('#backupFile',{name:'junk.json',mimeType:'application/json',buffer:Buffer.from('nem json')})
 await page.click('#inspect');await page.waitForSelector('#stateSlot .state10[data-state="importBad"]',{timeout:10000})
 // feltöltött profil: eredménysablon
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(seedFile))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 for(const [t,lay] of [[T0,'schema'],[T0+1e5,'profile']]){
  await go('result/'+t,'.rt10-guide')
  assert.equal(await page.locator('.rt10-lead').getAttribute('data-layout'),lay)
  assert.equal(await page.locator('.rt10-guide').getAttribute('data-layout'),lay)
  assert.deepEqual(await page.locator('.rt10-guide h4').allTextContents(),['Mit jelent','Mit nem jelent','Következő lépés'])
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),'result '+lay+': túlcsordulás')
 }
 await go('history','.card')
 assert.equal(await q(page,'.state10'),0,'adatnál nincs üres állapot')
 // 10.54: hiányzó eredmény és ismeretlen útvonal: szelíd üzenet egy h1-gyel; minden nézetnek pontosan egy h1; érintési célpontok >= 44 px
 for(const [h,key] of [['result/123','noResult'],['nincs-ilyen-nezet','noView'],['test/nincs-ilyen','noView']]){
  await go(h,`.state10[data-state="${key}"]`)
  assert.equal(await q(page,'main h1'),1,h+': pontosan egy h1')
  assert.equal(await q(page,'.state10[role="status"] h1.state10-t'),1,h)
 }
 await go('home','#list');assert.equal(await q(page,'.state10[data-state="noView"]'),0,'#home továbbra is a Felfedezés')
 const small=async()=>page.evaluate(()=>[...document.querySelectorAll('main a.tag,main summary,main a.readChip,#mode,a.brand,main label:has(input[type=checkbox])')].filter(e=>e.getClientRects().length).map(e=>[e.className||e.tagName,Math.round(e.getBoundingClientRect().height)]).filter(([,h])=>h<44))
 for(const h of ['test/who5','settings','library','result/'+T0]){
  await go(h,'main h1');assert.equal(await q(page,'main h1'),1,h+': pontosan egy h1')
  assert.deepEqual(await small(),[],h+': 44 px alatti célpont')
 }
 // nyelvválasztó: a kiválasztott gomb vizuálisan is más (háttér és jel), nem csak aria-pressed
 await go('settings','[data-lang]')
 const lang=await page.evaluate(()=>[...document.querySelectorAll('[data-lang]')].map(b=>({p:b.getAttribute('aria-pressed'),bg:getComputedStyle(b).backgroundColor,mark:getComputedStyle(b,'::before').content})))
 assert.equal(lang.filter(l=>l.p==='true').length,1)
 for(const l of lang.filter(l=>l.p==='false'))assert.notEqual(l.bg,lang.find(x=>x.p==='true').bg,'aktív és inaktív nyelvgomb háttere különbözik')
 assert.match(lang.find(x=>x.p==='true').mark,/\u2713/)
 // en nyelv: az állapotok és a sablon fordítva jelennek meg
 const en=await browser.newContext({viewport:{width:390,height:800}})
 await en.addInitScript(()=>localStorage.setItem('psyche-lang','en'))
 const p3=await en.newPage();await p3.goto(srv.url+'#history');await p3.waitForSelector('.state10')
 await p3.waitForFunction(()=>/completed measurement/.test(document.querySelector('.state10').innerText),null,{timeout:10000})
 await en.close()
 assert.deepEqual(errors,[],errors.join(' | '))
 console.log('OK: üres és hibaállapotok a valódi alkalmazásban (üres profil, hiányzó csomag, hibás import, en), eredménysablon schema és profile elrendezéssel, konzolhiba nélkül')
}finally{await browser.close();srv.close()}
