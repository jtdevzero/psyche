// 10.81 · Import a böngészőben (audit J1–J3): tételenkénti döntés a vitás válaszoknál, jelölések uniója,
// olvasási haladás / útvonal bővülése azonos elemszámnál is alkalmazható változás, ismétlésnél nincs változás. Fiktív adat.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {chromium} from 'playwright'
import {startServer} from './lib-server.mjs'
const launch=async()=>{try{return await chromium.launch({channel:'chrome'})}catch{return await chromium.launch()}}
const srv=await startServer(),browser=await launch(),url=srv.url,errors=[]
const ctx=await browser.newContext({viewport:{width:390,height:900},acceptDownloads:true}),page=await ctx.newPage()
page.on('pageerror',e=>errors.push(String(e)))
const base={version:1,drafts:{},favorites:[],goals:[],history:[],notes:[]}
const draft=(a,flags)=>({a,pos:0,updated:1,...(flags?{flags}:{})})
const days=n=>Array.from({length:14},(_,i)=>i<n?1:0)
const file=extra=>({...base,...extra})
async function inspect(f){
 await page.goto(url+'#settings');await page.waitForSelector('#backupFile')
 await page.setInputFiles('#backupFile',{name:'m.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(f))})
 await page.click('#inspect');await page.waitForFunction(()=>document.querySelector('#preview').textContent||document.querySelector('#msg').textContent)
}
const applyShown=()=>page.evaluate(()=>{const a=document.querySelector('#apply');return !a.hidden&&!a.disabled})
async function apply(){
 await page.click('#apply');await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 await page.waitForTimeout(300)
}
async function exported(){
 await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#export')
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
 return JSON.parse(await readFile(await dl.path(),'utf8'))
}
try{
 await page.goto(url+'#settings');await page.waitForSelector('#backupFile')
 // alap: WHO-5 piszkozat 1–2. válasszal, jelölés nélkül; olvasási haladás s:0; útvonal 3 kész nap; 1. kihívás
 const A=file({drafts:{who5:draft({1:0,2:1})},log:{'read-ysq.ed':{time:1,text:'s:0;e:',values:[]},'route-2026-12-01':{time:1,text:'abc',values:days(3)}}})
 await inspect(A);assert.ok(await applyShown(),'üres profilba az első import alkalmazható');await apply()
 // J1: csak a jelölés tér el (azonos válaszok)
 await inspect(file({drafts:{who5:draft({1:0,2:1},[2])}}))
 assert.ok(await applyShown(),'a csak jelölést bővítő import alkalmazható')
 await apply()
 let x=await exported();assert.deepEqual(x.drafts.who5.flags,[2])
 await inspect(file({drafts:{who5:draft({1:0,2:1},[2])}}))
 assert.ok(!await applyShown(),'ismételt importnál nincs új változás')
 // J2: azonos elemszám, bővülő olvasási haladás; új gyakorlat; új kész nap
 await inspect(file({log:{'read-ysq.ed':{time:1,text:'s:1;e:',values:[]}}}))
 assert.ok(await applyShown(),'az olvasási haladás bővülése alkalmazható változás');await apply()
 await inspect(file({log:{'read-ysq.ed':{time:1,text:'s:0;e:2',values:[]}}}))
 assert.ok(await applyShown(),'új gyakorlat');await apply()
 await inspect(file({log:{'route-2026-12-01':{time:1,text:'abc',values:days(4)}}}))
 assert.ok(await applyShown(),'új kész nap');await apply()
 x=await exported()
 assert.equal(x.log['read-ysq.ed'].text,'s:0,1;e:2');assert.equal(x.log['route-2026-12-01'].values.reduce((a,b)=>a+b,0),4)
 await inspect(file({log:{'read-ysq.ed':{time:9,text:'s:1;e:2',values:[]},'route-2026-12-01':{time:9,text:'abc',values:days(4)}}}))
 assert.ok(!await applyShown(),'újraimportálva és csak új időbélyeggel nincs változás')
 // J3: a helyi 2. válasz a fájl választása mellett is megmarad; tételenkénti döntés, nyitott döntéssel nincs alkalmazás
 await inspect(file({drafts:{who5:draft({1:1,3:1})}}))
 const sel=page.locator('#draftConf li li select')
 assert.equal(await sel.count(),1,'egyetlen vitás tétel')
 assert.ok(!await applyShown(),'nyitott döntéssel nem alkalmazható')
 assert.match(await page.innerText('#msg'),/1 tételnél válassz/);assert.match(await page.innerText('#preview'),/1 válaszról kell döntened/,'egyetlen döntési szám')
 await sel.selectOption('file');assert.ok(await applyShown());await apply()
 x=await exported();assert.deepEqual(x.drafts.who5.a,{1:1,2:1,3:1},'minden egyedi válasz megmarad')
 // J4: azonos kérdőívhez tartozó külön célok mindkettő megmarad; az előnézet a ténylegesen új célt mutatja; ismétlésnél nincs változás
 const goal=(time,text)=>({id:'bf',time,text,done:false,due:''})
 await inspect(file({goals:[goal(1,'Első cél')]}));assert.ok(await applyShown(),'új cél');await apply()
 await inspect(file({goals:[goal(2,'Második cél')]}));assert.ok(await applyShown(),'azonos kérdőív, külön cél: alkalmazható változás')
 // 10.92: összegző mondat, nullás csoport nincs, a teljes felülírás külön, alapból zárt szakasz
 {const t=await page.innerText('#preview');assert.match(t,/Hozzáadáskor .*Semmi nem törlődik/);assert.doesNotMatch(t,/: 0(\s|$)/,'nullás csoport nem jelenik meg')
  assert.ok(await page.locator('#fullRestore').isVisible(),'a teljes felülírás külön szakasz');assert.ok(!await page.locator('#fullRestore button').isVisible(),'alapból zárt, a gomb nem látszik')
  assert.equal(await page.locator('#fullRestore').evaluate(e=>e.closest('#preview')||e.previousElementSibling===document.querySelector('#preview')),false)}
 assert.match(await page.innerText('#preview'),/Új cél: 1/);await apply()
 x=await exported();assert.equal(x.goals.length,2,'mindkét cél megmarad')
 await inspect(file({goals:[goal(2,'Második cél')]}));assert.ok(!await applyShown(),'azonos fájl ismételt importja nem új cél')
 // J5: az automatikus nyertes csak javaslat: több válaszú fájlnál is kell döntés; két vitás tételből egy döntés után egy nyitva marad
 await inspect(file({drafts:{who5:draft({1:0,2:0,3:0,4:1,5:1})}}))
 const sels=page.locator('#draftConf li li select')
 assert.equal(await sels.count(),3,'három vitás tétel')
 assert.ok(!await applyShown(),'a javasolt nyertes mellett is kell döntés')
 await sels.nth(0).selectOption('file');assert.ok(!await applyShown(),'egy döntés után még nyitva marad kettő')
 assert.match(await page.innerText('#msg'),/2 tételnél válassz/)
 await sels.nth(0).selectOption('');assert.ok(!await applyShown(),'a visszavont döntés újra tiltja az alkalmazást')
 await page.getByLabel('who5 piszkozat: minden vitás tétel').selectOption('auto');assert.ok(await applyShown(),'a tömeges „javasolt” döntés kifejezett döntés');await apply()
 x=await exported();assert.deepEqual(x.drafts.who5.a,{1:0,2:0,3:0,4:1,5:1})
 // J6 első lépés: az azonos kezdőnapú, eltérő hosszú program kimarad, és az előnézet megnevezi
 await inspect(file({log:{'route-2026-12-01':{time:5,text:'start7',values:[1,0,0,0,0,0,0]}}}))
 assert.match(await page.innerText('#preview'),/Kihagyott program[^.]*2026-12-01 · helyi: 14 napos, 4 kész nap · fájl: 7 napos, 1 kész nap/,'a kihagyott program megnevezve')
 assert.ok(!await applyShown(),'a kihagyott program nem ad alkalmazható változást')
 assert.deepEqual(errors,[])
 console.log('OK: böngészős import – jelölések, olvasási haladás, útvonal, tételenkénti döntés, ismétlés')
}finally{await browser.close();await srv.close?.()}
