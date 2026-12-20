// 11.00 · Szakember-összefoglaló (#sheet) böngészőben: megjelenik, a jelölőnégyzetek hatnak, a szabad szöveg nem kerül a mentésbe,
// krízisblokk súlyos eredménynél, nyomtatási emulációban (képernyőkép nélkül) egy oldal magasság közelítése, en/de, nincs külső kérés.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {readFileSync,existsSync} from 'node:fs'
import {createRequire} from 'node:module'
import {startServer,launch,root} from './lib-browser.mjs'
import {seedFile,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
const MARK='ZZ-titkos-megbeszélni-'+Date.now()
const EVIL='<img src=x onerror="window.__xss=1">'
// A4 tartalmi magasság: 297 mm − 2 × 12 mm = 273 mm ≈ 1032 px (96 dpi)
const A4_CONTENT=1032,A4_VIEW={width:794,height:1123}
const who5={id:'who5',time:T0+3e5,d:{total:['Jóllét',44,0,100]},h:'Alacsony jóllét',safety:false}
const profile=(extra={})=>({...seedFile,history:[...(extra.history||[]),who5,...seedFile.history],goals:[{time:T0,id:'who5',text:'Hetente kétszer sétálok',due:'2027-01-10',done:false},{time:T0+1,id:'pss',text:'Esti rutin',due:'',done:true}],...extra.rest})
async function load(page,file){
 await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
}
const open=async page=>{await page.evaluate(()=>{location.hash='sheet'});await page.waitForSelector('.sheet11 #sheetForm')}
async function ctx(lang='hu',viewport={width:1000,height:900}){
 const c=await browser.newContext({viewport,reducedMotion:'reduce'});await c.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
 const page=await c.newPage(),errors=[],reqs=[]
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon|serviceWorker|service worker/i.test(m.text()))errors.push(m.text())})
 page.on('request',r=>reqs.push(r.url()))
 return {c,page,errors,reqs}
}
try{
 // 1) üres profil: betölt, egy h1, nincs jelölőnégyzet, üzenet, a nyomtatás tiltva
 {
  const {c,page,errors}=await ctx();await page.goto(srv.url+'#sheet');await page.waitForSelector('.sheet11 #sheetForm')
  assert.equal(await page.locator('main h1').count(),1);assert.match(await page.locator('main h1').innerText(),/Vidd el a terapeutádhoz/)
  assert.equal(await page.locator('.sheet11 input[type=checkbox]').count(),0)
  assert.equal(await page.locator('#sheetPrint').isDisabled(),true)
  assert.equal(await page.locator('.sheet11 .crisis').count(),0,'krízisjelzés nélkül nincs blokk')
  assert.deepEqual(errors,[]);await c.close()
 }
 // 2) feltöltött profil: semmi nincs kipipálva; a jelölőnégyzetek hatnak; a szabad szöveg csak textContent
 {
  const {c,page,errors,reqs}=await ctx();await page.goto(srv.url+'#today');await load(page,profile());await open(page)
  const boxes=page.locator('.sheet11 input[type=checkbox]');assert.ok(await boxes.count()>=5,'mérések és célok jelölőnégyzete')
  assert.equal(await page.locator('.sheet11 input[type=checkbox]:checked').count(),0,'alapból semmi nincs kipipálva')
  assert.match(await page.locator('#sheetBody').innerText(),/Jelölj ki legalább egy elemet/)
  assert.ok(await page.locator('.sheet11-opt input').first().boundingBox().then(b=>b.height>=24))
  for(const l of await page.locator('.sheet11-opt').all())assert.ok((await l.boundingBox()).height>=44-.5,'44 px-es célpont')
  await page.locator('.sheet11-opt',{hasText:'WHO-5'}).first().locator('input').check()
  assert.match(await page.locator('#sheetBody').innerText(),/WHO-5|Jóllét/)
  await page.locator('.sheet11-opt',{hasText:'Hetente kétszer'}).locator('input').check()
  assert.match(await page.locator('#sheetBody [data-sec=goals]').innerText(),/Hetente kétszer sétálok/)
  assert.equal(await page.locator('#sheetBody [data-sec=measures]').count(),1)
  await page.locator('.sheet11-opt',{hasText:'WHO-5'}).first().locator('input').uncheck()
  assert.equal(await page.locator('#sheetBody [data-sec=measures]').count(),0,'a levett elem eltűnik')
  assert.ok(await page.locator('#sheetBody .sheet11-disc, .sheet11-disc').first().innerText().then(t=>/nem diagnózis; a PSYCHE nem klinikai eszköz/.test(t)))
  assert.match(await page.locator('#sheetDay').getAttribute('datetime'),/^\d{4}-\d\d-\d\d$/)
  // szabad szöveg: kerül az oldalra (escape-elve), de nem a mentésbe, a tárolókba és a következő megnyitásra sem
  await page.fill('#sheetFree',MARK+' '+EVIL)
  assert.ok((await page.locator('#sheetBody .sheet11-free').innerText()).includes(MARK))
  assert.equal(await page.locator('#sheetBody img').count(),0,'a szabad szövegből nem lesz elem')
  assert.equal(await page.evaluate(()=>window.__xss),undefined)
  const store=await page.evaluate(()=>JSON.stringify([{...localStorage},{...sessionStorage}]))
  assert.ok(!store.includes(MARK),'nincs sem localStorage-ban, sem sessionStorage-ban')
  await page.waitForTimeout(600)
  await page.goto(srv.url+'#settings');await page.waitForSelector('#export')
  const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
  const exp=await readFile(await dl.path(),'utf8');assert.ok(!exp.includes(MARK),'a mentésben nincs benne a szabad szöveg');assert.ok(!exp.includes('sheet11'))
  JSON.parse(exp)
  await open(page);assert.equal(await page.inputValue('#sheetFree'),'','a mező az oldal elhagyásakor törlődik')
  // a mentésformátum változatlan: a lap megnyitása nem írt a profilba
  const before=exp
  const [dl2]=await Promise.all([page.waitForEvent('download'),(async()=>{await page.goto(srv.url+'#settings');await page.waitForSelector('#export');await page.click('#export')})()])
  const exp2=await readFile(await dl2.path(),'utf8');assert.deepEqual(Object.keys(JSON.parse(exp2)).sort(),Object.keys(JSON.parse(before)).sort())
  assert.ok(reqs.every(u=>u.startsWith(srv.url)||u.startsWith('data:')||u.startsWith('blob:')),'nincs külső hálózati kérés: '+reqs.filter(u=>!u.startsWith(srv.url)).join(' '))
  assert.deepEqual(errors,[]);await c.close()
 }
 // 3) nyomtatás: nincs navigáció, egy oldal magasság, két téma a képernyőn jól olvasható, nincs túlcsordulás
 {
  const {c,page,errors}=await ctx();await page.goto(srv.url+'#today');await load(page,profile());await open(page)
  for(const t of ['WHO-5','Big Five','YSQ'])await page.locator('.sheet11-opt',{hasText:t}).first().locator('input').check().catch(()=>{})
  await page.locator('.sheet11-opt',{hasText:'Hetente'}).locator('input').check()
  await page.fill('#sheetFree','Rövid megjegyzés a beszélgetéshez.')
  for(const theme of ['porcelain','obsidian','aurora']){
   await page.evaluate(t=>document.body.setAttribute('data-theme',t),theme)
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),theme+': nincs vízszintes túlcsordulás')
   const col=await page.evaluate(()=>{const p=document.querySelector('#sheetPaper'),s=getComputedStyle(p);return [s.color,s.backgroundColor]})
   assert.notEqual(col[0],col[1],theme+': a szöveg és a háttér eltér')
  }
  await page.setViewportSize(A4_VIEW);await page.emulateMedia({media:'print'})
  assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('nav')).display),'none','nyomtatásban nincs navigáció')
  assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('.sheet11-edit')).display),'none','a szerkesztő nem nyomtatódik')
  const h=await page.evaluate(()=>document.querySelector('#sheetPaper').getBoundingClientRect().height)
  assert.ok(h>100&&h<=A4_CONTENT,'a kijelölt tartalom egy A4 oldalra fér: '+Math.round(h)+' px ≤ '+A4_CONTENT)
  assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('#sheetPaper')).backgroundColor),'rgb(255, 255, 255)')
  await page.emulateMedia({media:'screen'})
  assert.deepEqual(errors,[]);await c.close()
 }
 // 4) krízis: PHQ-9 ≥ 20 a profilban → blokk a lap tetején (a lap első eleme), nem kapcsolható ki, nincs tételszintű adat; nyomtatásban csak kijelölve
 {
  const {c,page,errors}=await ctx()
  const phq={id:'phq9',time:T0+9e5,d:{total:['Összpontszám',22,0,27]},h:'Súlyos tünetek',safety:true}
  await page.goto(srv.url+'#today');await load(page,profile({history:[phq]}));await open(page)
  const first=await page.evaluate(()=>document.querySelector('.sheet11').firstElementChild.id)
  assert.equal(first,'sheetCrisis');assert.ok(await page.locator('#sheetCrisis .crisis').isVisible())
  assert.match(await page.locator('#sheetCrisis').innerText(),/116-123/);assert.match(await page.locator('#sheetCrisis').innerText(),/112/)
  assert.equal(await page.locator('#sheetCrisis button, #sheetCrisis input').count(),0,'a blokk nem kapcsolható ki')
  // a krízisblokk nem listáz módszert, és az önsértésre utaló tételt nem az összefoglaló mutatja
  const all=await page.locator('.sheet11').innerText();assert.doesNotMatch(all,/9\. tétel|módszer/i)
  // nyomtatásban is megmarad (kijelölés nélkül is), a stíluslap nem rejti el
  await page.setViewportSize(A4_VIEW);await page.emulateMedia({media:'print'})
  assert.notEqual(await page.evaluate(()=>getComputedStyle(document.querySelector('#sheetCrisis .crisis')).display),'none','nyomtatásban a krízisblokk megmarad')
  await page.emulateMedia({media:'screen'});await page.setViewportSize({width:1000,height:900})
  await page.locator('.sheet11-opt',{hasText:'PHQ-9'}).first().locator('input').check()
  assert.equal(await page.locator('#sheetCrisis .crisis').count(),1)
  assert.doesNotMatch(await page.locator('#sheetBody').innerText(),/9\. tétel|módszer/i)
  await page.emulateMedia({media:'print'});await page.setViewportSize(A4_VIEW)
  assert.notEqual(await page.evaluate(()=>getComputedStyle(document.querySelector('#sheetCrisis .crisis')).display),'none','kijelölt krízisjelzésű mérésnél is nyomtatódik')
  assert.ok(await page.evaluate(()=>document.querySelector('#sheetPaper').getBoundingClientRect().height)<=A4_CONTENT)
  assert.equal(await page.locator('.crisis').count(),1,'egyetlen blokk')
  assert.deepEqual(errors,[]);await c.close()
 }
 // 4b) akadálymentesség (axe-core, ha elérhető; CI-ben az axe-teszt kötelezően fut): kijelölt elemekkel, három téma, mobil és asztali szélesség
 {
  let axePath=process.env.AXE_CORE_PATH
  if(!axePath)try{axePath=createRequire(root+'x.js').resolve('axe-core/axe.min.js')}catch{}
  if(axePath&&existsSync(axePath)){
   const axeSrc=readFileSync(axePath,'utf8'),bad=[]
   for(const [width,theme] of [[390,'porcelain'],[390,'obsidian'],[1280,'aurora']]){
    const c=await browser.newContext({viewport:{width,height:900},colorScheme:theme==='obsidian'?'dark':'light',reducedMotion:'reduce'})
    await c.addInitScript(t=>{try{localStorage.setItem('psyche-theme7',t)}catch{}},theme)
    const page=await c.newPage();await page.goto(srv.url+'#today');await load(page,profile({history:[{id:'phq9',time:T0+9e5,d:{total:['Összpontszám',22,0,27]},h:'Súlyos tünetek',safety:false}]}));await open(page)
    for(const l of await page.locator('.sheet11-opt').all())await l.locator('input').check()
    await page.fill('#sheetFree','Megbeszélnivaló');await page.waitForTimeout(200)
    await page.evaluate(axeSrc)
    const res=await page.evaluate(tags=>axe.run(document,{runOnly:{type:'tag',values:tags}}),['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'])
    for(const v of res.violations)bad.push(`${width}px ${theme}: ${v.id} × ${v.nodes.length} · ${v.nodes[0].html.slice(0,120)}`)
    await c.close()
   }
   assert.deepEqual(bad,[],'axe-hibák:\n'+bad.join('\n'))
  }else console.log('axe-core nincs telepítve: a hozzáférhetőségi rész kimarad')
 }
 // 5) angol és német: lefordított cím, fordított blokk, nyomtatásban is egy oldal
 for(const lang of ['en','de']){
  const {c,page,errors}=await ctx('hu');await page.goto(srv.url+'#today');await load(page,profile())
  await c.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang);await page.reload();await open(page)
  await page.waitForTimeout(500)
  const h1=await page.locator('main h1').innerText();assert.doesNotMatch(h1,/Vidd el/,lang+': a cím lefordítva: '+h1)
  const txt=await page.locator('.sheet11-edit').innerText()
  assert.doesNotMatch(txt,/Legutóbbi mérések|Témák és mintázatok|Céljaim|Amit szeretnék megbeszélni|Nyomtatás/,lang+': maradék magyar felirat')
  for(const l of await page.locator('.sheet11-opt').all().then(a=>a.slice(0,2)))await l.locator('input').check()
  await page.fill('#sheetFree','x')
  await page.waitForTimeout(300)
  assert.doesNotMatch(await page.locator('.sheet11-head').innerText(),/Önismereti|Önreflexiós/,lang+': a fejléc lefordítva')
  await page.setViewportSize(A4_VIEW);await page.emulateMedia({media:'print'})
  assert.ok(await page.evaluate(()=>document.querySelector('#sheetPaper').getBoundingClientRect().height)<=A4_CONTENT,lang+': egy oldal')
  assert.deepEqual(errors,[]);await c.close()
 }
 console.log('OK: #sheet – üres és feltöltött profil, jelölőnégyzetek, szabad szöveg nincs a mentésben, krízisblokk, nyomtatás egy A4 oldal, három téma, en/de, nincs külső kérés')
}finally{await browser.close();await srv.close?.()}
