// 10.97 · Megszakított vagy be nem fejezett import semmit nem ír a profilba (böngészős, fiktív adat).
// Minden esetnél a profil teljes exportját vetjük össze az eljárás előtt és után; a mentés aszinkron, ezért az összevetés előtt
// megvárjuk, hogy az export két egymást követő lekérésre azonos legyen.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {startServer,launch} from './lib-browser.mjs'
import {seed} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch(),url=srv.url,errors=[]
const ctx=await browser.newContext({viewport:{width:390,height:900},acceptDownloads:true}),page=await ctx.newPage()
page.on('pageerror',e=>errors.push(String(e)))
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const json=f=>({name:'m.json',mimeType:'application/json',buffer:Buffer.from(typeof f==='string'?f:JSON.stringify(f))})
async function exported(){
 await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#export')
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
 return JSON.parse(await readFile(await dl.path(),'utf8'))
}
// a menti-e még valami: két azonos export egymás után
async function settled(){
 let prev=JSON.stringify(await exported())
 for(let i=0;i<8;i++){await sleep(700);const cur=JSON.stringify(await exported());if(cur===prev)return JSON.parse(cur);prev=cur}
 throw Error('a profil export nem állt be')
}
// a változatlanság ellenőrzése: rövid várakozás (késői aszinkron írás), majd összevetés
async function assertUnchanged(before,why){
 await sleep(1200)
 assert.deepEqual(await settled(),before,why)
}
const open=async()=>{await page.goto(url+'#settings');await page.waitForSelector('#backupFile')}
async function inspect(f,pass){
 await open()
 await page.setInputFiles('#backupFile',json(f))
 if(pass!==undefined)await page.fill('#pass',pass)
 await page.click('#inspect');await page.waitForFunction(()=>document.querySelector('#preview').textContent||document.querySelector('#msg').textContent||document.querySelector('#stateSlot').textContent)
}
const vis=sel=>page.locator(sel).first().isVisible()
const base={version:1,drafts:{},favorites:[],goals:[],history:[],notes:[]}
const newGoal={id:'bf',time:5,text:'Új cél a fájlból',done:false,due:''}
const clashFile={...base,goals:[newGoal],drafts:{ysq:{a:{1:5},pos:0,updated:1}}} // 1. tétel vitás, plusz új cél
try{
 await seed(page,url)
 // titkosított fájl a jelenlegi profilról (a „lock” maga naplót ír, ezért a kiindulás ez UTÁN készül)
 await open()
 await page.fill('#pass','fiktiv-jelszo-12345');await page.fill('#repeat','fiktiv-jelszo-12345')
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#lock')])
 const locked=await readFile(await dl.path(),'utf8')
 const before=await settled()
 assert.ok(before.history.length>=3,'a fiktív profil feltöltődött')

 // (a) előnézet után az oldal elhagyása, illetve újratöltése
 await inspect(clashFile)
 assert.match(await page.innerText('#preview'),/1 válaszról kell döntened/);assert.ok(await vis('#draftConf select'))
 await page.goto(url+'#today');await page.waitForSelector('.welcome')
 await assertUnchanged(before,'(a) az oldal elhagyása az előnézet után nem írhat')
 await inspect({...base,goals:[newGoal]});assert.ok(await vis('#apply'),'(a) döntés nélküli, tiszta fájlnál az alkalmazás elérhető')
 await page.reload();await page.waitForSelector('#backupFile')
 assert.ok(!await vis('#apply'),'(a) újratöltés után nincs félig élő terv')
 assert.equal(await page.locator('#preview').textContent(),'')
 await assertUnchanged(before,'(a) az újratöltés az előnézet után nem írhat')

 // (b) vitás tétel, döntés nélkül az „Új adatok hozzáadása” nem ír (10.91)
 await inspect(clashFile)
 assert.equal(await page.locator('#draftConf li li select').count(),1)
 assert.ok(!await vis('#apply')||await page.locator('#apply').isDisabled(),'(b) nyitott döntéssel az alkalmazás tiltott')
 await page.locator('#apply').dispatchEvent('click') // kényszerített kattintás: a kezelő maga is védekezik
 await page.locator('#apply').evaluate(b=>{b.hidden=false;b.disabled=false;b.click()}) // a tiltás megkerülése is: a terv ellenőrzése a kezelőben van
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('döntened'))
 // a döntés kiválasztása és visszavonása sem ír
 // a döntés visszavonása után sem
 const sel=page.locator('#draftConf li li select');await sel.selectOption('file');await sel.selectOption('')
 assert.ok(await page.locator('#apply').isDisabled()||!await vis('#apply'),'(b) a visszavont döntés újra tilt')
 await assertUnchanged(before,'(b) nyitott döntéssel és visszavont döntés után sem íródik semmi')

 // (c) fájlcsere és jelszómódosítás nullázza a tervet
 const dirty=async()=>{ // kész terv + nyitott döntés
  await inspect(clashFile);await page.locator('#draftConf li li select').selectOption('file')
  assert.ok(await vis('#apply')&&!await page.locator('#apply').isDisabled(),'(c) előfeltétel: kész terv')
 }
 const cleared=async w=>{
  assert.ok(!await vis('#apply'),`(c) ${w}: az alkalmazás gomb eltűnt`)
  assert.equal(await page.locator('#preview').textContent(),'',`(c) ${w}: az előnézet üres`)
  assert.equal(await page.locator('#draftConf').textContent(),'',`(c) ${w}: nincs döntési felület`)
  assert.ok(!await vis('#fullRestore'),`(c) ${w}: a teljes felülírás szakasz is eltűnt`)
 }
 await dirty()
 await page.setInputFiles('#backupFile',json({...base,notes:[]}));await cleared('fájlcsere')
 await assertUnchanged(before,'(c) fájlcsere után nincs félig alkalmazott állapot')
 await dirty()
 await page.fill('#pass','x');await cleared('jelszómódosítás')
 await assertUnchanged(before,'(c) jelszómódosítás után nincs félig alkalmazott állapot')
 // csere után az új fájl önállóan, a régi terv nélkül értékelődik: a tiszta fájl hozzáadása csak az ő új elemét írja
 await dirty();await page.setInputFiles('#backupFile',json({...base,goals:[newGoal]}));await page.click('#inspect')
 await page.waitForFunction(()=>document.querySelector('#preview').textContent)
 assert.equal(await page.locator('#draftConf li').count(),0,'(c) a régi döntések nem öröklődnek')
 assert.doesNotMatch(await page.innerText('#preview'),/döntened/)
 await assertUnchanged(before,'(c) az új előnézet sem ír')

 // (d) hibás jelszó, sérült fájl, nem PSYCHE-fájl
 for(const [name,f,pass] of [['hibás jelszó',locked,'rossz-jelszo-12345'],['jelszó nélkül',locked,''],['sérült fájl','{"version":1,"drafts":{',''],['nem JSON','nem json',''],['üres fájl','',''],['idegen szerkezet','[1,2,3]','']]){
  await inspect(f,pass)
  const t=(await page.innerText('#stateSlot'))+(await page.innerText('#msg'))
  assert.match(t,/Hibás jelszó vagy érvénytelen mentés/,`(d) ${name}: érthető hibaüzenet`)
  assert.ok(!await vis('#apply'),`(d) ${name}: nincs alkalmazható terv`);assert.ok(!await vis('#fullRestore'),`(d) ${name}: nincs teljes felülírás`)
  await assertUnchanged(before,`(d) ${name}: semmi nem íródik`)
 }
 // ugyanez a titkosított fájllal jó jelszóval: olvasható, és az előnézet sem ír (kontroll, hogy a hibaágak valóban hibát jeleznek)
 await inspect(locked,'fiktiv-jelszo-12345');assert.ok(await page.innerText('#preview'),'(d) kontroll: jó jelszóval az előnézet elkészül')
 await assertUnchanged(before,'(d) kontroll: jó jelszóval az előnézet sem ír')

 // (e) a teljes felülírás megerősítésének elutasítása
 await inspect({...base,history:[],goals:[newGoal],notes:[]})
 await page.locator('#fullRestore summary').click()
 const btn=page.locator('#fullRestore button');assert.ok(await btn.isVisible())
 let msg='';page.once('dialog',d=>{msg=d.message();d.dismiss()})
 await btn.click();await sleep(500)
 assert.match(msg,/felülírja az aktív profil összes adatát/,'(e) a megerősítő párbeszéd megjelent')
 await assertUnchanged(before,'(e) elutasított megerősítés nem ír')
 assert.equal(page.url().split('#')[1],'settings','(e) nem történt újratöltés/navigáció')
 // (e2) a megerősítés előtt is: a párbeszéd nélkül nincs írás akkor sem, ha a gomb kétszer kattintható
 await open();await sleep(200)
 await page.setInputFiles('#backupFile',json({...base,goals:[newGoal]}));await page.click('#inspect');await page.waitForSelector('#fullRestore:not([hidden])')
 await page.locator('#fullRestore summary').click()
 let n=0;page.on('dialog',d=>{n++;d.dismiss()})
 await page.locator('#fullRestore button').dblclick();await sleep(500)
 assert.ok(n>=1,'(e2) minden kattintás megerősítést kér');page.removeAllListeners('dialog')
 await assertUnchanged(before,'(e2) kétszeri elutasítás sem ír')

 // (f) próbavisszaállítás
 await inspect(clashFile) // felkészítő előnézet, majd a próba
 await page.click('#dryrun');await page.waitForFunction(()=>document.querySelector('#preview').textContent.includes('Próbavisszaállítás'))
 assert.match(await page.innerText('#msg'),/a profilod változatlan/)
 assert.ok(!await vis('#apply'),'(f) a próba után nincs alkalmazható terv')
 await assertUnchanged(before,'(f) próbavisszaállítás nem ír')
 await open();await page.setInputFiles('#backupFile',json(locked));await page.fill('#pass','fiktiv-jelszo-12345')
 await page.click('#dryrun');await page.waitForFunction(()=>document.querySelector('#preview').textContent.includes('Próbavisszaállítás'))
 await assertUnchanged(before,'(f) titkosított fájl próbája sem ír')
 await open();await page.setInputFiles('#backupFile',json('sérült'));await page.click('#dryrun')
 await page.waitForFunction(()=>document.querySelector('#stateSlot').textContent)
 await assertUnchanged(before,'(f) sérült fájl próbája sem ír')

 assert.deepEqual(errors,[])
 console.log('OK: megszakított import – (a) elhagyás/újratöltés, (b) döntés nélkül, (c) fájl-/jelszócsere, (d) hibás jelszó/sérült fájl, (e) elutasított felülírás, (f) próbavisszaállítás: a profil változatlan')
}finally{await browser.close();await srv.close?.()}
