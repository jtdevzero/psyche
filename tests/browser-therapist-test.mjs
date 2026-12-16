// Terapeutamód a böngészőben: bekapcsolás, kötelező jelszó, külön tároló, zárolás, krízisblokk, törlés. Fiktív adat.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const PW='teszt-jelszo-1234'
let browser
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const ctx=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})
 const page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon/i.test(m.text()))errors.push(m.text())})
 page.on('dialog',d=>d.accept())
 await page.clock.install()
 await page.goto(url+'#therapist');await page.waitForSelector('#thSetup',{timeout:10000})
 // jelszó nélkül nem kapcsolható be
 await page.fill('#thPw','rovid');await page.fill('#thPw2','rovid');await page.check('#thOk');await page.click('#thSetup button')
 assert.ok(await page.locator('#thSetup').count(),'rövid jelszóval nem lép tovább')
 assert.match(await page.locator('#thPw').evaluate(e=>e.validationMessage||'ok'),/./)
 await page.fill('#thPw',PW);await page.fill('#thPw2',PW);await page.click('#thSetup button')
 await page.waitForSelector('#thNew')
 assert.match(await page.locator('#thBadge').innerText(),/Terapeutamód/)
 // ügyfél felvétele: teljes név / e-mail nem fogadható el álnévként
 await page.fill('#thCode','K-014');await page.fill('#thAlias','kiss@example.com');await page.click('#thNew button')
 assert.match(await page.locator('#thMsg').innerText(),/e-mail/)
 await page.fill('#thAlias','Kék');await page.click('#thNew button');await page.waitForSelector('#thSes')
 assert.match(await page.locator('#thBadge').innerText(),/K-014/)
 await page.fill('#sNote','FIKTÍV-JEGYZET <img src=x onerror=alert(1)>');await page.fill('#sTags','ED, Védő mód');await page.click('#thSes button')
 await page.waitForSelector('.thSessions')
 assert.equal(await page.locator('.thSessions img').count(),0,'a jegyzet escape-elve jelenik meg')
 assert.match(await page.locator('.thSessions').innerText(),/FIKTÍV-JEGYZET <img/)
 // kérdőív kitöltése az eszközön, PHQ-9 9. tétel > 0 → krízisblokk terapeutának szóló szöveggel
 await page.selectOption('#thTest','phq9');await page.click('#thAsg button');await page.waitForSelector('[data-un="phq9"]')
 await page.click('a[href$="/fill/phq9"]');await page.waitForSelector('#thForm',{timeout:10000})
 const names=await page.$$eval('#thForm input[type=radio]',els=>[...new Set(els.map(e=>e.name))])
 for(const n of names){await page.locator(`input[name="${n}"]`).nth(n==='q9'?1:0).check()}
 await page.click('#thForm button');await page.waitForSelector('.crisis')
 const crisis=await page.locator('.crisis').first().innerText()
 assert.match(crisis,/Az ügyfél válasza/);assert.match(crisis,/116-123/);assert.match(crisis,/112/)
 // a lezárt tároló olvashatatlan, és a saját profil tárolóiba nem került ügyféladat
 const raw=await page.evaluate(async()=>{
  const read=(name,store,key)=>new Promise(ok=>{const r=indexedDB.open(name);r.onsuccess=()=>{const db=r.result;if(!db.objectStoreNames.contains(store)){db.close();return ok(null)};const g=db.transaction(store).objectStore(store).get(key);g.onsuccess=()=>{db.close();ok(g.result)};g.onerror=()=>ok(null)}})
  const names=(await indexedDB.databases()).map(d=>d.name)
  const own={};for(const n of names)if(n!=='psyche-therapist-v1'){const all=await new Promise(ok=>{const r=indexedDB.open(n);r.onsuccess=()=>{const db=r.result;const out=[];const st=[...db.objectStoreNames];if(!st.length){db.close();return ok('')};const c=db.transaction(st[0]).objectStore(st[0]).getAll();c.onsuccess=()=>{db.close();ok(JSON.stringify(c.result))}}});own[n]=all}
  return {names,sealed:JSON.stringify(await read('psyche-therapist-v1','vault','sealed')),own}
 })
 assert.ok(raw.names.includes('psyche-therapist-v1'),'külön adatbázis')
 for(const s of ['K-014','Kék','FIKTÍV','phq9'])assert.ok(!raw.sealed.includes(s),'olvasható adat a lezárt tárolóban: '+s)
 for(const [n,t] of Object.entries(raw.own))for(const s of ['K-014','FIKTÍV'])assert.ok(!t.includes(s),'ügyféladat a saját tárolóban: '+n)
 // zárolás gombbal, rossz jelszó, majd feloldás; az adat megmaradt
 await page.click('#thLockNow');await page.waitForSelector('#thUnlock')
 assert.ok(await page.evaluate(()=>document.body.classList.contains('thDark')),'a képernyő elsötétül')
 await page.fill('#thPw','rossz-jelszo-1234');await page.click('#thUnlock button')
 await page.waitForFunction(()=>/Hibás jelszó/.test(document.querySelector('#thMsg')?.textContent||''))
 await page.fill('#thPw',PW);await page.click('#thUnlock button');await page.waitForSelector('.thList')
 assert.match(await page.locator('.thList').innerText(),/K-014/)
 // újratöltés után is zárolt, és a jelszóval feloldható
 await page.evaluate(()=>{location.hash='#therapist'});await page.waitForSelector('.thList');await page.reload();await page.waitForSelector('#thUnlock');await page.waitForTimeout(600)
 assert.equal(await page.locator('.thList').count(),0)
 await page.fill('#thPw',PW);await page.click('#thUnlock button');await page.waitForSelector('.thList')
 // inaktivitási zárolás (5 perc)
 await page.clock.fastForward('06:00')
 await page.waitForSelector('#thUnlock',{timeout:5000})
 assert.match(await page.locator('#thMsg').innerText(),/Inaktivitás/)
 await page.fill('#thPw',PW);await page.click('#thUnlock button');await page.waitForSelector('.thList')
 // második ügyfél, exportfájl, végleges törlés
 await page.fill('#thCode','K-015');await page.click('#thNew button');await page.waitForSelector('#thSes')
 await page.evaluate(()=>{location.hash='#therapist'});await page.waitForSelector('.thList');await page.reload();await page.waitForSelector('#thUnlock');await page.waitForTimeout(600)
 await page.fill('#thPw',PW);await page.click('#thUnlock button');await page.waitForTimeout(0);await page.waitForSelector('.thList')
 assert.equal(await page.locator('.thList li').count(),2)
 await page.click('.thList a:has-text("K-014")');await page.waitForSelector('#thExp')
 assert.ok(!(await page.locator('#thPane').innerText()).includes('K-015'),'másik ügyfél adata nem látszik')
 const dl=page.waitForEvent('download')
 await page.fill('#thEpw',PW+'x');await page.click('#thExp button')
 const download=await dl;assert.match(download.suggestedFilename(),/K-014/)
 await page.fill('#thDcode','K-099');await page.click('#thDel button')
 assert.match(await page.locator('#thMsg').innerText(),/nem egyezik/)
 await page.fill('#thDcode','K-014');await page.click('#thDel button');await page.waitForSelector('.thList')
 assert.equal(await page.locator('.thList li').count(),1)
 assert.ok(!(await page.locator('.thList').innerText()).includes('K-014'))
 // régi, terapeutamód nélküli útvonalak és a saját profil érintetlen
 await page.goto(url+'#settings');await page.reload();await page.waitForSelector('main :is(h1,h2)')
 assert.ok(await page.locator('a[href="#therapist"]').count()>=1)
 assert.deepEqual(errors,[])
 console.log('terapeutamód böngészőben: OK')
}finally{await browser?.close();server.close()}
