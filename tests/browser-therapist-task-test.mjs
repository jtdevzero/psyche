// Terapeutamód 10.20 böngészőben: feladatfájl kiadása, ügyfél oldali kitöltés tárolás nélkül, visszaadott fájl (egyszer használható),
// nyomtatható összefoglaló (ügyfél- és terapeutaváltozat, PDF), 44 px célpont, próbavisszaállítás a Beállításokban. Csak fiktív adat.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile,writeFile,mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json',json:'application/json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const ok=/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||/^\/content\/i18n\/(hu|en|de)\/(tests\/[a-z0-9]+|ui)\.json$/.test(path)
 if(!ok||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const PW='teszt-jelszo-1234',TPW='feladat-jelszo-1234',RPW='visszaadott-jelszo-12'
const dir=await mkdtemp(join(tmpdir(),'psyche-th-'))
let browser
const watch=(page,errors)=>{page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon/i.test(m.text()))errors.push(m.text())});page.on('dialog',d=>d.accept())}
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const errors=[]
 // --- terapeuta ---
 const ctxA=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})
 const A=await ctxA.newPage();watch(A,errors)
 await A.addInitScript(()=>{window.print=()=>{window.__printed=document.querySelector('#thPrintArea').innerHTML}})
 await A.goto(url+'#therapist');await A.waitForSelector('#thSetup')
 await A.fill('#thPw',PW);await A.fill('#thPw2',PW);await A.check('#thOk');await A.click('#thSetup button');await A.waitForSelector('#thNew')
 await A.fill('#thCode','K-050');await A.fill('#thAlias','Narancs');await A.click('#thNew button');await A.waitForSelector('#thSes')
 await A.fill('#sNote','TITOK-JEGYZET <script>window.__x=1</script>');await A.fill('#sNext','TITOK-LÉPÉS');await A.click('#thSes button');await A.waitForSelector('.thSessions')
 await A.selectOption('#thTest','phq9');await A.click('#thAsg button');await A.waitForSelector('[data-un="phq9"]')
 // 44 px-es célpontok a terapeutafelületen
 for(const sel of ['#thIssue button','#thExp button','#thPdfC','#thPdfT','#thLockNow']){
  const box=await A.locator(sel).boundingBox();assert.ok(box&&box.height>=44,sel+' legalább 44 px magas: '+box?.height)
 }
 // feladat kiadása: rövid jelszó elutasított, jó jelszóval letöltés
 await A.fill('#thIpw','rovid');await A.click('#thIssue button')
 await A.waitForFunction(()=>/legalább 12/.test(document.querySelector('#thMsg')?.textContent||''))
 let dl=A.waitForEvent('download')
 await A.fill('#thIpw',TPW);await A.click('#thIssue button')
 const taskDl=await dl;assert.match(taskDl.suggestedFilename(),/feladat-K-050/)
 const taskPath=join(dir,'feladat.json');await taskDl.saveAs(taskPath)
 const taskText=await readFile(taskPath,'utf8')
 for(const x of ['K-050','phq9','Narancs'])assert.ok(!taskText.includes(x),'olvasható adat a feladatfájlban: '+x)
 await A.waitForSelector('.thTasks')
 assert.match(await A.locator('.thTasks').innerText(),/nyitott/)
 // --- nyomtatás: ügyfél- és terapeutaváltozat ---
 await A.click('a[href$="/fill/phq9"]');await A.waitForSelector('#thForm')
 for(const n of await A.$$eval('#thForm input[type=radio]',els=>[...new Set(els.map(e=>e.name))]))await A.locator(`input[name="${n}"]`).nth(n==='q9'?1:0).check()
 await A.click('#thForm button');await A.waitForSelector('.crisis')
 await A.click('#thPdfC')
 const pc=await A.evaluate(()=>window.__printed)
 assert.ok(pc.includes('Ügyfélnek szóló összefoglaló')&&pc.includes('K-050')&&!pc.includes('TITOK')&&!pc.includes('Narancs')&&!pc.includes('Ülésnapló'),'ügyfélváltozat')
 assert.match(pc,/116-123/);assert.ok(!/<script/.test(pc))
 await A.emulateMedia({media:'print'})
 const vis=await A.evaluate(()=>({area:getComputedStyle(document.querySelector('#thPrintArea')).display,header:getComputedStyle(document.querySelector('header')).display,bg:getComputedStyle(document.querySelector('#thPrintArea')).backgroundColor}))
 assert.equal(vis.area,'block');assert.equal(vis.header,'none');assert.equal(vis.bg,'rgb(255, 255, 255)')
 const pdf=await A.pdf({format:'A4'});assert.ok(pdf.length>2000&&pdf.subarray(0,4).toString()==='%PDF','PDF készül a nyomtatási nézetből')
 await A.emulateMedia({media:'screen'})
 await A.evaluate(()=>{document.body.classList.remove('thPrinting');document.querySelector('#thPrintArea').innerHTML=''})
 await A.click('#thPdfT')
 const pt=await A.evaluate(()=>window.__printed)
 assert.ok(pt.includes('Terapeutának szóló összefoglaló')&&pt.includes('TITOK-JEGYZET &lt;script&gt;')&&pt.includes('TITOK-LÉPÉS')&&pt.includes('Narancs'),'terapeutaváltozat')
 assert.match(pt,/Az ügyfél válasza/);assert.ok(!/<script/.test(pt))
 assert.equal(await A.evaluate(()=>window.__x),undefined,'a jegyzet nem futott le')
 // --- ügyfél: külön böngészőkörnyezet, nincs tároló ---
 const ctxB=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})
 const B=await ctxB.newPage();watch(B,errors)
 await B.goto(url+'#thtask');await B.waitForSelector('#thTkOpen')
 await B.setInputFiles('#thTkFile',taskPath);await B.fill('#thTkPw','rossz-jelszo-1234');await B.click('#thTkOpen button')
 await B.waitForFunction(()=>/Hibás jelszó/.test(document.querySelector('#thMsg')?.textContent||''))
 await B.fill('#thTkPw',TPW);await B.click('#thTkOpen button');await B.waitForSelector('a[href="#thtask/fill/phq9"]')
 assert.match(await B.locator('main').innerText(),/K-050/)
 assert.equal(await B.locator('#thTkSeal').count(),0,'kitöltés nélkül nincs visszaadható fájl')
 await B.click('a[href="#thtask/fill/phq9"]');await B.waitForSelector('#thForm')
 for(const n of await B.$$eval('#thForm input[type=radio]',els=>[...new Set(els.map(e=>e.name))]))await B.locator(`input[name="${n}"]`).nth(n==='q9'?1:0).check()
 await B.click('#thForm button');await B.waitForSelector('#thTkSeal')
 const cb=await B.locator('.crisis').first().innerText();assert.match(cb,/116-123/);assert.match(cb,/Ma is kérhetsz/)
 dl=B.waitForEvent('download')
 await B.fill('#thTkPw2','rovid');await B.click('#thTkSeal button')
 await B.waitForFunction(()=>/legalább 12/.test(document.querySelector('#thMsg')?.textContent||''))
 await B.fill('#thTkPw2',RPW);await B.click('#thTkSeal button')
 const retDl=await dl;const retPath=join(dir,'vissza.json');await retDl.saveAs(retPath)
 const retText=await readFile(retPath,'utf8')
 for(const x of ['K-050','PHQ-9','self-harm','phq9'])assert.ok(!retText.includes(x),'olvasható adat a visszaadott fájlban: '+x)
 const stored=await B.evaluate(async()=>{
  const names=(await indexedDB.databases()).map(d=>d.name)
  return {names,ls:JSON.stringify({...localStorage})}
 })
 assert.ok(!stored.names.includes('psyche-therapist-v1'),'az ügyfélnél nincs terapeutatároló')
 assert.ok(!stored.ls.includes('K-050'),'az ügyfélnél nem marad kód a helyi tárban')
 // --- terapeuta: visszaadott fájl betöltése, egyszer használható ---
 await A.evaluate(()=>{location.hash='#therapist'});await A.waitForSelector('#thRet')
 await A.setInputFiles('#thRfile',retPath);await A.fill('#thRpw','rossz-jelszo-1234');await A.click('#thRet button')
 await A.waitForFunction(()=>/Hibás jelszó/.test(document.querySelector('#thMsg')?.textContent||''))
 await A.fill('#thRpw',RPW);await A.click('#thRet button');await A.waitForSelector('.thTasks')
 assert.match(await A.locator('.thTasks').innerText(),/felhasználva/)
 assert.match(await A.locator('.crisis').first().innerText(),/Az ügyfél válasza/)
 assert.equal(await A.locator('#thPane table tbody tr').count()>=2,true,'a visszaadott eredmény a trendben megjelent')
 await A.evaluate(()=>{location.hash='#therapist'});await A.waitForSelector('#thRet')
 await A.setInputFiles('#thRfile',retPath);await A.fill('#thRpw',RPW);await A.click('#thRet button')
 await A.waitForFunction(()=>/már felhasználták/.test(document.querySelector('#thMsg')?.textContent||''))
 // --- Beállítások: próbavisszaállítás, semmi nem íródik át ---
 const bpath=join(dir,'mentes.json')
 await writeFile(bpath,JSON.stringify({version:1,favorites:[],goals:[],drafts:{},notes:[{id:null,time:5,text:'PRÓBA-JEGYZET'}],history:[]}))
 const C=await ctxA.newPage();watch(C,errors)
 await C.goto(url+'#settings');await C.waitForSelector('#dryrun')
 await C.setInputFiles('#backupFile',bpath);await C.click('#dryrun')
 await C.waitForFunction(()=>/Próbavisszaállítás, semmi nem íródott át/.test(document.querySelector('#preview')?.textContent||''))
 assert.match(await C.locator('#preview').innerText(),/Egyesítéskor új: .*1 jegyzet/)
 assert.equal(await C.locator('#apply').isHidden(),true)
 await C.goto(url+'#notes');await C.waitForSelector('main h2')
 assert.ok(!(await C.locator('main').innerText()).includes('PRÓBA-JEGYZET'),'a próba nem írt a profilba')
 // --- régi (10.20 előtti) tároló: a fixture betöltése a külön adatbázisba, majd feloldás adatvesztés nélkül ---
 const ctxD=await browser.newContext({viewport:{width:390,height:800}})
 const D=await ctxD.newPage();watch(D,errors)
 await D.goto(url+'#settings');await D.waitForSelector('main h2')
 const oldVault=JSON.parse(await readFile(join(root,'tests/fixtures/th-vault-pre1020.json'),'utf8'))
 await D.evaluate(sealed=>new Promise((ok,no)=>{const r=indexedDB.open('psyche-therapist-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('vault');r.onsuccess=()=>{const tx=r.result.transaction('vault','readwrite');tx.objectStore('vault').put(sealed,'sealed');tx.oncomplete=()=>{r.result.close();ok()};tx.onerror=()=>no(tx.error)};r.onerror=()=>no(r.error)}),oldVault)
 await D.goto(url+'#therapist');await D.reload();await D.waitForSelector('#thUnlock')
 await D.fill('#thPw','regi-fiktiv-jelszo-1');await D.click('#thUnlock button');await D.waitForSelector('.thList')
 await D.click('.thList a:has-text("K-001")');await D.waitForSelector('#thIssue')
 assert.match(await D.locator('main').innerText(),/FIKTÍV-RÉGI-JEGYZET/)
 assert.equal(await D.locator('.thTasks').count(),0,'a régi ügyfélnek nincs kiadott feladata')
 // --- EN/DE felület: az új nézetek lefordítva, nem törnek ---
 for(const [lang,head] of [['en','Fill in a task'],['de','Aufgabe ausfüllen']]){
  const ctxL=await browser.newContext({viewport:{width:390,height:800}})
  const L=await ctxL.newPage();watch(L,errors)
  await L.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  await L.goto(url+'#thtask');await L.waitForSelector('#thTkOpen')
  await L.waitForFunction(h=>document.querySelector('main h1')?.textContent===h,head)
  assert.ok(!/feladat|Megnyitás/.test(await L.locator('main').innerText()),lang+': nincs magyar maradék a feladatoldalon')
  await ctxL.close()
 }
 assert.deepEqual(errors,[])
 console.log('terapeutamód 10.20 böngészőben: OK')
}finally{await browser?.close();server.close()}
