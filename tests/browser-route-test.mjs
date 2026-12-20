// 10.65 · 14 napos útvonal és a csoportosított menüoldalak (Fejlődés, Továbbiak) valódi böngészőben.
// Lefedi: üres állapot, indítás, kipipálás, újratöltés utáni megmaradás, mentés-visszaállítás (régi, `route` nélküli mentés is),
// 44 px-es célpontok, a menüből elérhető nézetek (2 kattintás), régi hash-ek, lusta modul, hálózat nélküliség. Csak fiktív adat.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {startServer,launch,root} from './lib-browser.mjs'
const old=JSON.parse(await readFile(root+'tests/fixtures/old-saves/v-10.8.json','utf8'))
const srv=await startServer(),browser=await launch()
const ctx=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true}),page=await ctx.newPage()
const errors=[],net=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>net.push(r.url()));page.on('dialog',d=>d.accept())
const restore=async file=>{
 await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
}
const exported=async()=>{
 await page.goto(srv.url+'#settings');await page.reload();await page.waitForSelector('#export')
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
 return JSON.parse(await readFile(await dl.path(),'utf8'))
}
const small=sel=>page.evaluate(s=>[...document.querySelectorAll(s)].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height&&r.height<43.5).length,sel)
try{
 // régi mentés (nincs `route` kulcs) betöltése, majd az útvonal üres állapota
 await restore(old)
 const before=await exported();assert.ok(before.log&&!Object.keys(before.log).some(k=>k.startsWith('route-')),'a régi mentésben nincs route kulcs')
 const t0=net.length
 await page.goto(srv.url+'#route');await page.waitForSelector('#rt66start')
 assert.ok(net.slice(t0).some(u=>/use-route\.mjs$/.test(u)),'a modul lustán töltődik')
 assert.equal(await small('.rt66 button,.rt66 a.btn'),0,'44 px-es célpontok az üres állapotban')
 await page.click('#rt66start');await page.waitForSelector('.rt66-day')
 assert.equal(await page.locator('.rt66-day').count(),14)
 assert.ok((await page.locator('.rt66 .tag').first().innerText()).includes('0 / 14'))
 // kipipálás: az 1. és 3. nap
 await page.locator('.rt66-check input[data-i="0"]').check();await page.locator('.rt66-check input[data-i="2"]').check()
 assert.ok((await page.locator('.rt66 .tag').first().innerText()).includes('2 / 14'))
 assert.equal(await page.locator('.rt66-next').count(),1);assert.ok((await page.locator('.rt66-next').innerText()).includes('2. nap'),'a következő a kihagyott 2. nap')
 assert.equal(await small('.rt66 .rt66-go,.rt66 .rt66-check,.rt66 button'),0,'44 px-es célpontok a listában')
 // újratöltés után megmarad
 await page.reload();await page.waitForSelector('.rt66-day')
 assert.equal(await page.locator('.rt66-check input:checked').count(),2)
 // mentésben benne van, a régi napló kulcsai sértetlenek
 const saved=await exported();const rk=Object.keys(saved.log).filter(k=>k.startsWith('route-'));assert.equal(rk.length,1)
 assert.deepEqual(saved.log[rk[0]].values.map((v,i)=>v?i:-1).filter(i=>i>=0),[0,2]);assert.equal(saved.log[rk[0]].values.length,14)
 for(const k of Object.keys(old.log))assert.deepEqual(saved.log[k],old.log[k],'régi napló-kulcs változatlan: '+k)
 assert.equal(saved.history.length,old.history.length);assert.equal(saved.notes.length,old.notes.length)
 // visszaállítás a saját mentésből (üres tárolóra) veszteségmentes
 const ctx2=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true});const p0=page;
 const page2=await ctx2.newPage();page2.on('pageerror',e=>errors.push(String(e)))
 await page2.goto(srv.url+'#settings');await page2.waitForSelector('#inspect')
 await page2.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(saved))})
 await page2.click('#inspect');await page2.waitForSelector('#apply');await page2.click('#apply')
 await page2.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 await page2.goto(srv.url+'#route');await page2.waitForSelector('.rt66-day');assert.equal(await page2.locator('.rt66-check input:checked').count(),2,'visszaállítás után megmaradt')
 await ctx2.close()
 // menüoldalak: csoportok, minden link érvényes nézet, a páros nézetek és az útvonal elérhető
 const need={growth:['#route','#partners','#duo','#checkin','#day','#timeline','#journal6','#paths','#plan6/0','#program','#reflect6','#training','#progress','#series','#wheel','#periods','#exercise','#notes','#reminders','#focus','#month','#profile'],
  more:['#partners','#duo','#settings','#reports','#history','#compare','#library','#quality','#audit','#search','#map','#center','#intro','#card','#books','#patterns']}
 for(const [view,must] of Object.entries(need)){
  await page.goto(srv.url+'#'+view);await page.waitForSelector('main .sp h2')
  const links=await page.$$eval('main .grid a.card',as=>as.map(a=>a.getAttribute('href')))
  for(const h of must)assert.ok(links.includes(h)||await page.locator('main a[href="'+h+'"]').count(),view+': hiányzik a menüpont '+h)
  assert.ok(await page.locator('main .sp h2').count()>=5-(view==='more'?0:0),view+': legalább 5 csoport')
  assert.equal(await small('main .grid a.card'),0,view+': 44 px-es kártyák')
  assert.equal(new Set(links).size,links.length,view+': nincs ismétlődő menüpont')
  // 2 kattintás: minden menüpont érvényes nézetre visz (nincs „nincs ilyen nézet”)
  for(const h of links){
   await page.goto(srv.url+h);await page.waitForSelector('main h1,main h2',{timeout:10000})
   assert.equal(await page.locator('.state10[data-state="noView"]').count(),0,view+' → '+h+': nincs ilyen nézet')
  }
 }
 // a régi hash-ek továbbra is működnek
 for(const h of ['partners','duo','journal6','paths','books','patterns','focus','training'])
  {await page.goto(srv.url+'#'+h);await page.waitForSelector('main h1');assert.equal(await page.locator('.state10[data-state="noView"]').count(),0,'régi útvonal: '+h)}
 // a Hol kezdjem oldalról is elérhető
 await page.goto(srv.url+'#start');await page.waitForSelector('.start10s');assert.ok(await page.locator('a[href="#route"]').count())
 assert.ok(!net.some(u=>!u.startsWith(srv.url)&&!u.startsWith('blob:')&&!u.startsWith('data:')),'nincs külső kérés')
 assert.deepEqual(errors,[],errors.join(' | '))
 // 10.90 · 7 és 30 napos útvonal: indítás, hossz, kipipálás, újratöltés, mentésbe kerülés (külön, üres profilon)
 for(const [btn,len] of [['#rt66start7',7],['#rt66start30',30]]){
  const c2=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true}),p2=await c2.newPage()
  p2.on('dialog',d=>d.accept())
  await p2.goto(srv.url+'#route');await p2.waitForSelector(btn)
  assert.equal(await p2.evaluate(()=>[...document.querySelectorAll('.rt66 button,.rt66 a.btn')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height&&r.height<43.5).length),0,'44 px-es célpontok a hosszválasztónál')
  await p2.click(btn);await p2.waitForSelector('.rt66-list')
  assert.equal(await p2.locator('.rt66-day').count(),len,len+' lépés látszik')
  assert.match(await p2.locator('.rt66 .tag').first().innerText(),new RegExp('0 / '+len))
  await p2.locator('.rt66-check input').nth(len-1).check()
  await p2.reload();await p2.waitForSelector('.rt66-list')
  assert.equal(await p2.locator('.rt66-check input:checked').count(),1,'a pipa újratöltés után megmarad')
  await p2.goto(srv.url+'#settings');await p2.reload();await p2.waitForSelector('#export')
  const [dl]=await Promise.all([p2.waitForEvent('download'),p2.click('#export')])
  const saved=JSON.parse(await readFile(await dl.path(),'utf8'));const k=Object.keys(saved.log).find(x=>x.startsWith('route-'))
  assert.equal(saved.log[k].values.length,len,'a mentés tartalmazza a '+len+' napos útvonalat')
  if(len===7){ // J6: ugyanazon a napon másik hosszú útvonal indítható, az előző megmarad és folytatható
   await p2.goto(srv.url+'#route');await p2.reload();await p2.waitForSelector('.rt66-list')
   await p2.click('.rt66-new[data-len="30"]');await p2.waitForFunction(()=>document.querySelectorAll('.rt66-day').length===30)
   assert.equal(await p2.evaluate(()=>[...document.querySelectorAll('.rt66 button,.rt66 a.btn')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height&&r.height<43.5).length),0,'44 px-es célpontok a más útvonalaknál')
   assert.match(await p2.locator('.rt66-others').innerText(),/7 napos · 1 \/ 7 kész/,'a 7 napos útvonal a listában, a pipával')
   await p2.click('.rt66-pick');await p2.waitForFunction(()=>document.querySelectorAll('.rt66-day').length===7)
   assert.equal(await p2.locator('.rt66-check input:checked').count(),1,'a 7 napos jelölései változatlanok')
   await p2.click('.rt66-new[data-len="7"]');assert.equal(await p2.locator('.rt66-check input:checked').count(),1,'a mai, azonos hosszú útvonal nem törlődik újraindításkor')
   await p2.goto(srv.url+'#settings');await p2.reload();await p2.waitForSelector('#export')
   const [d2]=await Promise.all([p2.waitForEvent('download'),p2.click('#export')]);const sv=JSON.parse(await readFile(await d2.path(),'utf8'))
   assert.deepEqual(Object.keys(sv.log).filter(x=>x.startsWith('route-')).map(x=>x.replace(/^route-\d{4}-\d\d-\d\d/,'')).sort(),['-30','-7'],'két külön kulcs a mentésben')
  }
  await c2.close()
 }
 // 10.96 · adaptív programok: szünet/folytatás, törlés megerősítéssel, export, napi beállítás (külön, üres profilon)
 {
  const c3=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true}),p3=await c3.newPage()
  const dlg=[];let answer=true;p3.on('dialog',d=>{dlg.push(d.message());answer?d.accept():d.dismiss()});p3.on('pageerror',e=>errors.push(String(e)))
  const small3=()=>p3.evaluate(()=>[...document.querySelectorAll('.rt66 button,.rt66 a.btn,.rt66 input:not([type=hidden]):not([type=checkbox]),.rt66 textarea,.rt66 .rt66-check')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height&&r.height<43.5).length)
  const saved3=async()=>{await p3.goto(srv.url+'#settings');await p3.reload();await p3.waitForSelector('#export');const [d]=await Promise.all([p3.waitForEvent('download'),p3.click('#export')]);return JSON.parse(await readFile(await d.path(),'utf8'))}
  await p3.goto(srv.url+'#route');await p3.waitForSelector('#rt66start7');await p3.click('#rt66start7');await p3.waitForSelector('.rt66-list')
  await p3.click('.rt66-new[data-len="14"]');await p3.waitForFunction(()=>document.querySelectorAll('.rt66-day').length===14)
  await p3.locator('.rt66-check input').first().check()
  // napi beállítás: mentés, újratöltés után megmarad; minden mező opcionális
  await p3.fill('#rt66goal','Egy rövid séta');await p3.fill('#rt66prac','Három csúszka');await p3.fill('#rt66min','15');await p3.fill('#rt66refl','Könnyebb volt, mint vártam')
  await p3.click('#rt66save');await p3.waitForFunction(()=>document.querySelector('#rt66msg')?.textContent.includes('mentve'))
  await p3.waitForTimeout(2500) // a mentés aszinkron: az azonnali újratöltés lassú gépen elveszíthetné
  await p3.reload();await p3.waitForSelector('#rt66plan')
  assert.equal(await p3.inputValue('#rt66goal'),'Egy rövid séta');assert.equal(await p3.inputValue('#rt66prac'),'Három csúszka');assert.equal(await p3.inputValue('#rt66min'),'15');assert.equal(await p3.inputValue('#rt66refl'),'Könnyebb volt, mint vártam','a napi beállítás újratöltés után megmarad')
  assert.equal(await p3.locator('.rt66-check input:checked').count(),1,'a jelölés nem változott')
  assert.equal(await small3(),0,'44 px-es célpontok a napi beállításnál és a műveleteknél')
  await p3.fill('#rt66refl','');await p3.click('#rt66save');await p3.waitForFunction(()=>document.querySelector('#rt66msg')?.textContent.includes('mentve'))
  assert.equal(await p3.inputValue('#rt66goal'),'Egy rövid séta','üres reflexióval is menthető')
  // szünet és folytatás
  await p3.click('#rt66pause');await p3.waitForSelector('#rt66resume');assert.equal(await p3.locator('.rt66-paused').count(),1)
  await p3.waitForTimeout(2500) // a mentés aszinkron: lassú gépen az azonnali újratöltés elveszíthetné a szünetet
  await p3.reload();await p3.waitForSelector('#rt66resume');assert.equal(await p3.locator('#rt66pause').count(),0,'a szünet újratöltés után megmarad')
  assert.match(await p3.locator('.rt66 > p').first().innerText(),/szünetel/)
  let sv=await saved3();let k14=Object.keys(sv.log).find(x=>/^route-\d{4}-\d\d-\d\d$/.test(x));assert.ok(sv.log[k14].meta.paused,'a mentésben szerepel a szünet');assert.equal(sv.log[k14].values.length,14)
  await p3.goto(srv.url+'#route');await p3.waitForSelector('#rt66resume');await p3.click('#rt66resume');await p3.waitForSelector('#rt66pause');assert.equal(await p3.locator('.rt66-paused').count(),0)
  // export: önálló JSON, amit az import visszaolvas
  const [dl]=await Promise.all([p3.waitForEvent('download'),p3.click('#rt66exp')])
  assert.match(dl.suggestedFilename(),/^psyche-utvonal-\d{4}-\d\d-\d\d\.json$/)
  const ex=JSON.parse(await readFile(await dl.path(),'utf8'));assert.deepEqual(Object.keys(ex.log),[k14],'csak az aktív útvonal van a fájlban');assert.equal(ex.log[k14].meta.goal,'Egy rövid séta');assert.equal(ex.log[k14].values.filter(Boolean).length,1)
  const c4=await browser.newContext({viewport:{width:390,height:800}}),p4=await c4.newPage();p4.on('dialog',d=>d.accept())
  await p4.goto(srv.url+'#settings');await p4.waitForSelector('#inspect')
  await p4.setInputFiles('#backupFile',{name:'r.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(ex))})
  await p4.click('#inspect');await p4.waitForSelector('#apply');await p4.click('#apply');await p4.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
  await p4.goto(srv.url+'#route');await p4.waitForSelector('.rt66-day');assert.equal(await p4.locator('.rt66-check input:checked').count(),1,'az exportált útvonal visszaolvasható');await p4.reload();await p4.waitForSelector('#rt66goal');assert.equal(await p4.inputValue('#rt66goal'),'Egy rövid séta');await c4.close()
  // törlés: megszakítva nem töröl, megerősítve csak az adott útvonalat törli
  answer=false;dlg.length=0;await p3.goto(srv.url+'#route');await p3.waitForSelector('#rt66del');await p3.click('#rt66del')
  assert.match(dlg.at(-1),/Véglegesen/);assert.match(dlg.at(-1),/nem vonható vissza/)
  assert.equal(await p3.locator('.rt66-day').count(),14,'megszakított törlés nem töröl');sv=await saved3();assert.equal(Object.keys(sv.log).filter(x=>x.startsWith('route-')).length,2)
  answer=true;await p3.goto(srv.url+'#route');await p3.waitForSelector('#rt66del');await p3.click('#rt66del')
  await p3.waitForFunction(()=>document.querySelectorAll('.rt66-day').length===7)
  sv=await saved3();assert.deepEqual(Object.keys(sv.log).filter(x=>x.startsWith('route-')).map(x=>x.replace(/^route-\d{4}-\d\d-\d\d/,'')),['-7'],'csak a 14 napos törlődött, a 7 napos megmaradt')
  await c3.close()
 }
 console.log('OK útvonal (7/14/30 napos): üres állapot, indítás, kipipálás, mentés-visszaállítás, régi mentés, menüoldalak, 44 px')
}finally{await browser.close();srv.close()}
