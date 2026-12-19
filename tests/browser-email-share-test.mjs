// 10.70 · E-mailes küldés a böngészőben: Web Share ág (fájlok csatolva), tartalék ág (letöltés + mailto + lépések), jelszó, krízis, riportközpont, Beállítások, en,
// hálózati kérés nincs, 44 px célpont, 390 px. Fiktív adat.
import assert from 'node:assert/strict'
import {launch,startServer} from './lib-browser.mjs'
import {seedFile,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch(),url=srv.url
const errors=[],foreign=[]
const FORBID=/phq|audit|önsért|9\. tétel|összpont|\b22\b/i
const crisisFile={...seedFile,history:[...seedFile.history,{id:'phq9',time:T0+3e5,d:{total:['Összpont',22,0,27]},h:'Fiktív',safety:false}]}
const fresh=async({share,lang}={})=>{
 const ctx=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})
 await ctx.addInitScript(({share,lang})=>{
  if(lang)localStorage.setItem('psyche-lang',lang)
  window.__mail={shared:[],mailto:[],net:0}
  const oc=HTMLAnchorElement.prototype.click
  HTMLAnchorElement.prototype.click=function(){if(/^mailto:/.test(this.href)){window.__mail.mailto.push(this.href);return}return oc.call(this)}
  for(const k of ['XMLHttpRequest','WebSocket','EventSource'])window[k]=function(){window.__mail.net++;throw new Error('net')}
  const f=window.fetch;window.fetch=function(u,...a){if(!/^(\.\/|\/|http:\/\/127\.0\.0\.1)/.test(String(u)))window.__mail.net++;return f.call(this,u,...a)}
  if(share){
   navigator.canShare=d=>!!d?.files?.length
   navigator.share=async d=>{window.__mail.shared.push({names:d.files.map(x=>x.name),text:d.text,title:d.title,sizes:d.files.map(x=>x.size),texts:[]});const rec=window.__mail.shared.at(-1);d.files.forEach(f=>f.text().then(t=>rec.texts.push(t)))}
  }else{try{Object.defineProperty(navigator,'canShare',{value:undefined,configurable:true});Object.defineProperty(navigator,'share',{value:undefined,configurable:true})}catch{}}
 },{share,lang})
 const page=await ctx.newPage()
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon|serviceWorker|service worker/i.test(m.text()))errors.push(m.text())})
 page.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))foreign.push(r.method()+' '+r.url())})
 page.on('dialog',d=>d.accept())
 return {ctx,page}
}
const load=async(page,file)=>{
 await page.goto(url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.length>5)
}
const mail=page=>page.evaluate(()=>window.__mail)
const small=(page,sel)=>page.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43.5).map(e=>e.id||e.textContent.trim().slice(0,30)),sel)
try{
 // 1. Web Share ág: két csatolmány, jelszó nélkül figyelmeztetés
 {
  const {ctx,page}=await fresh({share:true});await load(page,seedFile)
  await page.goto(url+'#result/'+(T0+1e5));await page.waitForSelector('#mail70Go')
  // 10.85 · alapból csak a riport hagyhatja el az eszközt; a teljes profilmentés külön, tudatos választás
  assert.equal(await page.isChecked('#mail70Bk'),false,'a profilmentés alapból nincs kipipálva')
  assert.match(await page.innerText('#mail70Leaves'),/csak a riport.*A teljes profil nem megy el/)
  assert.equal(await page.isVisible('#mail70P1'),false,'jelszómező csak mentésfájlnál')
  await page.check('#mail70Bk')
  assert.match(await page.innerText('#mail70Leaves'),/a riport és a teljes profilmentés/)
  assert.match(await page.innerText('#mail70Warn'),/olvasható lesz/,'figyelmeztetés jelszó nélkül')
  assert.deepEqual(await small(page,'#mail70Go,.mail70-opt,#mail70P1,#mail70P2'),[],'44 px')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),'nincs túlcsordulás')
  await page.click('#mail70Go');await page.waitForFunction(()=>window.__mail.shared.length)
  const m=await mail(page);assert.equal(m.shared[0].names.length,2);assert.ok(m.shared[0].names.some(n=>/^psyche-riport-.*\.json$/.test(n))&&m.shared[0].names.some(n=>/^psyche-\d{4}-\d{2}-\d{2}\.json$/.test(n)))
  assert.equal(m.mailto.length,0);assert.ok(!FORBID.test(m.shared[0].text));assert.match(m.shared[0].text,/nem diagnózis/)
  // jelszóval: titkosított mentés
  await page.fill('#mail70P1','fiktiv-jelszo-123');await page.fill('#mail70P2','fiktiv-jelszo-123')
  assert.match(await page.innerText('#mail70Warn'),/titkosítva/)
  await page.click('#mail70Go');await page.waitForFunction(()=>window.__mail.shared.length>1)
  assert.ok((await mail(page)).shared[1].names.some(n=>/\.locked\.json$/.test(n)),'titkosított mentés')
  // jelszó hibák
  await page.fill('#mail70P2','mas');await page.click('#mail70Go');assert.match(await page.innerText('#mail70Out'),/eltér/);assert.equal((await mail(page)).shared.length,2)
  assert.equal((await mail(page)).net,0);await ctx.close()
 }
 // 2. tartalék ág: letöltés + mailto + lépésleírás
 {
  const {ctx,page}=await fresh({share:false});await load(page,seedFile)
  await page.goto(url+'#result/'+(T0+1e5));await page.waitForSelector('#mail70Go')
  const dl=[];page.on('download',d=>dl.push(d.suggestedFilename()))
  await page.check('#mail70Bk');await page.click('#mail70Go');await page.waitForSelector('#mail70Out ol')
  await page.waitForFunction(()=>window.__mail.mailto.length)
  const m=await mail(page);assert.equal(m.shared.length,0);assert.match(m.mailto[0],/^mailto:\?subject=[^&\s]+&body=[^\s]+$/)
  const body=decodeURIComponent(m.mailto[0].split('&body=')[1]);assert.ok(body.length<=1500&&!FORBID.test(body)&&/csatold/.test(body))
  assert.equal(await page.locator('#mail70Out li').count(),3);assert.equal(dl.length,2,'két letöltött fájl')
  assert.deepEqual(await small(page,'#mail70Out a'),[]);assert.equal(m.net,0);await ctx.close()
 }
 // 3. krízisre utaló eredmény: a levélben csak a támogatási sor, a riportfájlban a blokk
 {
  const {ctx,page}=await fresh({share:true});await load(page,crisisFile)
  await page.goto(url+'#result/'+(T0+3e5));await page.click('.quietReveal');await page.waitForSelector('#mail70Go')
  await page.uncheck('#mail70Bk');await page.click('#mail70Go');await page.waitForFunction(()=>window.__mail.shared.length)
  const t=(await mail(page)).shared[0];assert.ok(!FORBID.test(t.text+t.title),t.text);assert.match(t.text,/116-123/);assert.match(t.text,/112/);assert.equal(t.names.length,1)
  await ctx.close()
 }
 // 4. riportközpont és Beállítások
 {
  const {ctx,page}=await fresh({share:true});await load(page,seedFile)
  await page.goto(url+'#reports');await page.waitForSelector('#mail70Go');await page.click('#recent')
  await page.uncheck('#mail70Bk');await page.click('#mail70Go');await page.waitForFunction(()=>window.__mail.shared.length)
  assert.equal((await mail(page)).shared[0].names.length,1)
  await page.goto(url+'#settings');await page.waitForSelector('#bkMail #mail70Go');assert.equal(await page.locator('#bkMail #mail70Bk').count(),0)
  await page.fill('#bkMail #mail70P1','fiktiv-jelszo-123');await page.fill('#bkMail #mail70P2','fiktiv-jelszo-123');await page.click('#bkMail #mail70Go')
  await page.waitForFunction(()=>window.__mail.shared.length>1);assert.deepEqual((await mail(page)).shared[1].names.length,1);await ctx.close()
 }
 // 4b. 10.99 regresszió: a Beállítások e-mailes mentése a munkamenet közben hozzáadott adatot is tartalmazza (a mount utáni ctx.state-cserét is látja)
 {
  const {ctx,page}=await fresh({share:true});await page.goto(url+'#settings');await page.waitForSelector('#bkMail #mail70Go')
  const MARK='Fiktív-jegyzet-'+Date.now()
  await load(page,{...seedFile,notes:[{id:null,time:T0+7e5,text:MARK}]})
  await page.waitForSelector('#bkMail #mail70Go');await page.click('#bkMail #mail70Go')
  await page.waitForFunction(()=>window.__mail.shared.length&&window.__mail.shared.at(-1).texts.length)
  const sent=(await mail(page)).shared.at(-1).texts.join('\n');assert.ok(sent.includes(MARK),'a csatolt mentésből hiányzik a munkamenetben hozzáadott jegyzet');await ctx.close()
 }
 // 5. en nyelv
 {
  const {ctx,page}=await fresh({share:true,lang:'en'});await load(page,seedFile)
  await page.goto(url+'#result/'+(T0+1e5));await page.waitForSelector('#mail70Go')
  await page.waitForFunction(()=>/Send by email/.test(document.querySelector('#mail70Go').textContent))
  await page.click('#mail70Go');await page.waitForFunction(()=>window.__mail.shared.length)
  assert.match((await mail(page)).shared[0].text,/not a diagnosis/);await ctx.close()
 }
 assert.deepEqual(foreign,[],'külső hálózati kérés');assert.deepEqual(errors,[],errors.join('\n'))
 console.log('OK: böngészős e-mailes küldés (Web Share, tartalék, jelszó, krízis, riportközpont, Beállítások, en)')
}finally{await browser.close();srv.close()}
