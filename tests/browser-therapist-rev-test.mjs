// Terapeutamód: két böngészőlap ugyanazon a kontextuson (azonos eredet, közös IndexedDB és BroadcastChannel).
// Ütközésnél nincs felülírás, a felület magyarul jelzi, az összefésülés és az újratöltés működik. Csak fiktív adat.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {startServer} from './lib-server.mjs'
const srv=await startServer(),PW='teszt-jelszo-1234'
let browser
const revOf=p=>p.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('psyche-therapist-v1');r.onsuccess=()=>{const g=r.result.transaction('vault').objectStore('vault').get('rev');g.onsuccess=()=>{r.result.close();ok(g.result)}}}))
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const ctx=await browser.newContext({viewport:{width:390,height:800}})
 const errors=[],watch=p=>{p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon/i.test(m.text()))errors.push(m.text())})}
 const p1=await ctx.newPage(),p2=await ctx.newPage();watch(p1);watch(p2)
 const add=async(p,code)=>{await p.evaluate(()=>{location.hash='#therapist'});await p.waitForSelector('#thNew');await p.fill('#thCode',code);await p.click('#thNew button');await p.waitForSelector('#thSes')}
 const list=async p=>{await p.evaluate(()=>{location.hash='#therapist'});await p.waitForSelector('#thNew');return p.locator('.thList').innerText().catch(()=>'')}
 // 1. lap: bekapcsolás, első ügyfél
 await p1.goto(srv.url+'#therapist');await p1.waitForSelector('#thSetup')
 await p1.fill('#thPw',PW);await p1.fill('#thPw2',PW);await p1.check('#thOk');await p1.click('#thSetup button');await p1.waitForSelector('#thNew')
 await add(p1,'K-020')
 assert.equal(await revOf(p1),2,'bekapcsolás és ügyfélfelvétel: rev=2')
 // 2. lap: feloldás, látja az ügyfelet
 await p2.goto(srv.url+'#therapist');await p2.waitForSelector('#thUnlock')
 await p2.fill('#thPw',PW);await p2.click('#thUnlock button');await p2.waitForSelector('#thNew')
 assert.match(await list(p2),/K-020/)
 // 1. lap ment → a 2. lap értesítést kap (BroadcastChannel), adat nem változik magától
 await add(p1,'K-021')
 await p2.waitForSelector('#thStale',{timeout:5000})
 assert.match(await p2.locator('#thStale').innerText(),/Másik lapon módosult/)
 // a frissítés gomb betölti a másik lap állapotát
 await p2.click('#thRefresh');await p2.waitForFunction(()=>/K-021/.test(document.querySelector('.thList')?.textContent||''))
 assert.equal(await p2.locator('#thStale').count(),0)
 // 1. lap újra ment, a 2. lap NEM frissít, hanem is ment → ütközés
 await add(p1,'K-022')
 await p2.waitForSelector('#thStale')
 const before=await revOf(p2)
 await p2.fill('#thCode','K-023');await p2.click('#thNew button')
 await p2.waitForSelector('#thMerge',{timeout:5000})
 assert.match(await p2.locator('#thPane').innerText(),/Másik lapon módosult az adat/)
 assert.match(await p2.locator('#thPane').innerText(),/a mentés leállt/)
 assert.equal(await revOf(p2),before,'ütközésnél a tároló nem változott')
 // összefésülés: mindkét lap módosítása megmarad
 await p2.click('#thMerge');await p2.waitForFunction(()=>/K-023/.test(document.querySelector('.thList')?.textContent||document.body.innerText)&&document.querySelector('.thList'))
 const merged=await p2.locator('.thList').innerText()
 for(const c of ['K-020','K-021','K-022','K-023'])assert.match(merged,new RegExp(c),c+' hiányzik összefésülés után')
 assert.equal(await revOf(p2),before+1)
 // újratöltés: az 1. lap nem mentett módosítása elvész, a tároló állapota betöltődik
 await p1.waitForSelector('#thStale')
 await list(p1)
 await p1.fill('#thCode','K-024');await p1.click('#thNew button');await p1.waitForSelector('#thReload')
 await p1.click('#thReload');await p1.waitForSelector('.thList')
 const reloaded=await p1.locator('.thList').innerText()
 assert.match(reloaded,/K-023/);assert.ok(!reloaded.includes('K-024'),'a nem mentett K-024 az újratöltéssel elvész (a felület előre jelezte)')
 // az 1. lap ezután ütközés nélkül ment
 await add(p1,'K-025')
 assert.match(await list(p1),/K-025/)
 // a lezárt tárolóban nincs olvasható adat, a rev nem a lezárt rekordban van
 const raw=await p1.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('psyche-therapist-v1');r.onsuccess=()=>{const g=r.result.transaction('vault').objectStore('vault').get('sealed');g.onsuccess=()=>{r.result.close();ok(JSON.stringify(g.result))}}}))
 for(const s of ['K-02','"rev"'])assert.ok(!raw.includes(s),'olvasható adat a lezárt rekordban: '+s)
 // ügyfélenkénti végleges törlés változatlanul működik
 await p1.click('.thList a:has-text("K-025")');await p1.waitForSelector('#thDel')
 p1.on('dialog',d=>d.accept())
 await p1.fill('#thDcode','K-025');await p1.click('#thDel button');await p1.waitForSelector('.thList')
 assert.ok(!(await p1.locator('.thList').innerText()).includes('K-025'))
 assert.deepEqual(errors,[])
 console.log('terapeutamód két lapon: OK ütközés jelzése, összefésülés, újratöltés, értesítés, rev='+await revOf(p1))
}finally{await browser?.close();srv.close()}
