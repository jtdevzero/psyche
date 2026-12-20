// 11.00 · Időkapszula a böngészőben: létrehozás, lezárt levél nincs a DOM-ban, idő-előreléptetés (Playwright clock), nyitás, önreflexió, krízisblokk, en/de ablak, 44 px.
// Fiktív adat. Az idő a böngészőben rögzített (page.clock.setFixedTime), a nyitási nap helyi nap szerint értendő (Europe/Budapest).
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
const SECRET='Kedves Jövőbeli Én! <img src=x onerror="window.__xss=1"> Remélem, jobban alszol. & kérlek, légy kedves magaddal.'
const T0=new Date('2026-12-20T12:00:00+01:00'),OPEN='2027-01-19'
const DAY_OPEN=new Date('2027-01-19T09:30:00+01:00'),DAY_BEFORE=new Date('2027-01-18T23:59:00+01:00')
const mk=(opts={})=>browser.newContext({viewport:{width:390,height:900},timezoneId:'Europe/Budapest',locale:'hu-HU',reducedMotion:'reduce',...opts})
const everything=page=>page.evaluate(()=>document.documentElement.outerHTML+'\n'+document.body.innerText)
const tmp=[]
try{
 // ---- 1) létrehozás, lezárt állapot ----
 const ctx=await mk(),page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(e.message))
 await page.clock.setFixedTime(T0)
 await page.goto(srv.url+'#capsule');await page.waitForSelector('.cap11 #capForm')
 assert.equal(await page.inputValue('#capDate'),'')
 assert.equal(await page.getAttribute('#capDate','min'),'2026-12-27');assert.equal(await page.getAttribute('#capDate','max'),'2031-12-20')
 // túl közeli nap: elutasítva, nem jön létre
 await page.fill('#capText',SECRET);await page.fill('#capDate','2026-12-24');await page.evaluate(()=>{document.querySelector('#capDate').removeAttribute('min')})
 await page.click('#capSave')
 assert.match(await page.textContent('#capMsg'),/legalább 7 nap/);assert.equal(await page.locator('.cap11-item').count(),0)
 await page.fill('#capDate',OPEN);await page.click('#capSave')
 await page.waitForSelector('.cap11-item[data-status="sealed"]')
 assert.match(await page.textContent('#capMsg'),/lezárva/)
 assert.equal(await page.locator('.cap11-item').count(),1)
 let all=await everything(page)
 assert.equal(all.includes('Jövőbeli Én!'),false,'a lezárt szöveg nincs a DOM-ban (létrehozás után)')
 assert.equal(all.includes('jobban alszol'),false)
 assert.match(await page.textContent('.cap11-item'),/Hátralévő napok: 30/)
 const id=await page.getAttribute('.cap11-item','data-cap')
 // a lezárt levél oldala
 await page.goto(srv.url+'#capsule/'+id);await page.reload();await page.waitForSelector('.cap11')
 assert.match(await page.textContent('main h1'),/még zárva/)
 all=await everything(page);assert.equal(all.includes('jobban alszol'),false,'lezárt oldal: nincs szöveg');assert.equal(await page.locator('#capOpen,#capLetter').count(),0)
 // a többi felület sem tárja fel: a Fejlődés lista, a kezdőlap, a mérések és riportok
 for(const h of ['#growth','#today','#reports','#history','#notes','#settings']){
  await page.goto(srv.url+h);await page.waitForSelector('main');await page.waitForTimeout(200)
  assert.equal((await everything(page)).includes('jobban alszol'),false,h+': a lezárt szöveg nem látszik')
 }
 await page.goto(srv.url+'#growth');assert.ok(await page.locator('a[href="#capsule"]').count()>=1,'belépési pont a Fejlődés nézeten')
 assert.equal(await page.locator('[data-rem="4"]').count(),0,'lezárt levélnél nincs emlékeztető')
 // a profil-export tartalmazza (mint a jegyzetek): a lezárás felületi szintű
 await page.goto(srv.url+'#settings');await page.waitForSelector('#export')
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
 const exported=JSON.parse(await (await import('node:fs/promises')).readFile(await dl.path(),'utf8'))
 assert.equal(exported.capsules.length,1);assert.equal(exported.capsules[0].text,SECRET);assert.equal(exported.capsules[0].open,OPEN)

 // ---- 2) idő-előreléptetés ----
 await page.clock.setFixedTime(DAY_BEFORE);await page.goto(srv.url+'#today');await page.reload();await page.waitForSelector('main')
 assert.equal(await page.locator('[data-rem="4"]').count(),0,'a nyitás előtti napon még nincs jelzés')
 await page.goto(srv.url+'#capsule/'+id);await page.waitForSelector('.cap11')
 assert.equal((await everything(page)).includes('jobban alszol'),false,'a nyitás előtti utolsó percben is zárva')
 await page.clock.setFixedTime(DAY_OPEN);await page.goto(srv.url+'#today');await page.reload();await page.waitForSelector('main')
 await page.waitForSelector('[data-rem="4"]')
 assert.equal(await page.locator('[data-rem="4"]').count(),1,'egyetlen szelíd sor')
 assert.equal((await everything(page)).includes('jobban alszol'),false,'esedékes, de még nem megnyitott: nincs szöveg')
 assert.equal(await page.locator('[data-rem="4"] [data-snooze]').count(),0)
 await page.click('[data-rem="4"] a');await page.waitForSelector('#capOpen')
 assert.equal((await everything(page)).includes('jobban alszol'),false,'a megnyitás gombig nincs szöveg')
 assert.equal(await page.locator('.crisis').count(),0,'krízisjelzés nélkül nincs blokk')
 await page.click('#capOpen');await page.waitForSelector('#capLetter')
 assert.equal(await page.innerText('#capLetter'),SECRET,'a szöveg változatlanul, szövegként olvasható')
 assert.equal(await page.locator('#capLetter img,#capLetter b').count(),0,'escape-elve: nincs beágyazott elem')
 assert.equal(await page.evaluate(()=>window.__xss),undefined)
 // önreflexió (opcionális), újratöltés után megvan
 await page.fill('#capReflText','Sokkal jobban alszom, de még félek a változástól.');await page.click('#capReflSave');await page.waitForFunction(()=>document.querySelector('#capMsg').textContent)
 assert.match(await page.textContent('#capMsg'),/mentve/)
 await page.reload();await page.waitForSelector('#capLetter')
 assert.equal(await page.inputValue('#capReflText'),'Sokkal jobban alszom, de még félek a változástól.')
 assert.equal(await page.locator('[data-rem="4"]').count(),0)
 await page.goto(srv.url+'#today');await page.waitForSelector('main');assert.equal(await page.locator('[data-rem="4"]').count(),0,'megnyitás után nincs jelzés')
 await page.goto(srv.url+'#capsule');await page.waitForSelector('.cap11-item[data-status="opened"]')
 // 44 px-es célpontok
 const small=await page.evaluate(()=>[...document.querySelectorAll('.cap11 a,.cap11 button,.cap11 input,.cap11 summary')].filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&b.height<43.5&&!e.matches('.tag')}).map(e=>e.outerHTML.slice(0,80)))
 assert.deepEqual(small,[],'44 px alatti célpont')
 // törlés megerősítéssel
 page.once('dialog',d=>d.dismiss());await page.click('[data-del]');assert.equal(await page.locator('.cap11-item').count(),1,'mégse: marad')
 page.once('dialog',d=>d.accept());await page.click('[data-del]');await page.waitForFunction(()=>!document.querySelector('.cap11-item'))
 assert.deepEqual(errors,[],'nincs futásidejű hiba')
 await ctx.close()

 // ---- 3) krízisblokk a levél előtt (fiktív PHQ-9, szűrési jelzés) + import kapszulával ----
 const profile={version:1,drafts:{},favorites:[],goals:[],notes:[],history:[{id:'phq9',time:DAY_OPEN.getTime()-86400000,h:'Minta',d:{total:['Összpont',22,0,27]},safety:false}],
  capsules:[{time:T0.getTime(),open:OPEN,text:'Zárt levél a krízis-próbához.'}]}
 const c2=await mk(),p2=await c2.newPage()
 await p2.clock.setFixedTime(DAY_OPEN)
 await p2.goto(srv.url+'#settings');await p2.waitForSelector('#inspect')
 await p2.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
 await p2.click('#inspect');await p2.waitForSelector('#apply')
 assert.match(await p2.textContent('.importgroups'),/levél a jövőbeli önmagadnak: 1/,'az importösszegzés számolja a levelet')
 await p2.click('#apply');await p2.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 await p2.goto(srv.url+'#capsule/'+T0.getTime());await p2.reload();await p2.waitForSelector('#capOpen')
 assert.ok(await p2.locator('main .crisis').first().isVisible(),'a krízisblokk a megnyitás előtt is látszik')
 await p2.click('#capOpen');await p2.waitForSelector('#capLetter')
 const order=await p2.evaluate(()=>{const c=document.querySelector('main .crisis'),l=document.querySelector('#capLetter');return c&&l?!!(c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_FOLLOWING):null})
 assert.equal(order,true,'a krízisblokk a levél ELŐTT áll')
 const ct=await p2.locator('main .crisis').first().innerText();assert.match(ct,/116-123/);assert.match(ct,/112/)
 assert.equal(await p2.locator('main .crisis').count(),1,'egy blokk, nem kettő')
 await c2.close()

 // ---- 4) angol és német ablak: nincs magyar maradék a nézeten, a felhasználó szövege érintetlen ----
 for(const [lang,h1] of [['en',/Letter to your future self/],['de',/Brief an dein zukünftiges Ich/]]){
  const c=await mk({locale:lang==='en'?'en-GB':'de-DE'}),p=await c.newPage()
  await p.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  await p.clock.setFixedTime(DAY_OPEN)
  await p.goto(srv.url+'#settings');await p.waitForSelector('#inspect')
  await p.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...profile,capsules:[{time:T0.getTime(),open:OPEN,text:'Zárt levél.'},{time:T0.getTime()+1,open:'2027-06-01',text:'Még zárt.'},{time:T0.getTime()+2,open:'2027-01-01',text:'Megnyitott levél.',opened:DAY_OPEN.getTime(),reflection:'Önreflexió.',rtime:DAY_OPEN.getTime()}]}))})
  await p.click('#inspect');await p.waitForSelector('#apply');await p.click('#apply');await p.waitForTimeout(500)
  const leaves=async()=>p.evaluate(()=>{
   const out=[],w=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT)
   for(let n=w.nextNode();n;n=w.nextNode()){const e=n.parentElement;if(e.closest('[data-no-i18n],time,textarea,script,style,.crisis'))continue;const t=n.nodeValue.trim();if(t)out.push(t)}
   for(const e of document.querySelectorAll('main [placeholder],main [aria-label],main [title]'))out.push(...['placeholder','aria-label','title'].map(a=>e.getAttribute(a)).filter(Boolean))
   return out
  })
  const HU=/[áéíóőúűÁÉÍÓŐÚŰ]/
  const views=[['#capsule',null],['#capsule/'+T0.getTime(),'#capOpen'],['#capsule/'+(T0.getTime()+1),null],['#capsule/'+(T0.getTime()+2),'#capLetter']]
  for(const [v,wait] of views){
   await p.goto(srv.url+v);await p.reload();await p.waitForSelector(wait||'.cap11');await p.waitForTimeout(700)
   const l=await leaves(),bad=l.filter(t=>HU.test(t))
   assert.deepEqual(bad,[],`${lang} ${v}: magyar maradék`)
   if(v==='#capsule')assert.match(await p.textContent('main h1'),h1)
   const over=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);assert.ok(over<=1,`${lang} ${v}: vízszintes túlcsordulás ${over}`)
  }
  assert.equal(await p.innerText('#capLetter'),'Megnyitott levél.','a felhasználó szövege nem fordul')
  await c.close()
 }
 // ---- 5) sötét téma, kis képernyő, nagy betű: nincs túlcsordulás ----
 for(const [w,scheme] of [[320,'dark'],[390,'light']]){
  const c=await mk({viewport:{width:w,height:800},colorScheme:scheme}),p=await c.newPage()
  await p.clock.setFixedTime(DAY_OPEN)
  await p.goto(srv.url+'#capsule');await p.waitForSelector('.cap11');await p.addStyleTag({content:'html{font-size:200% !important}'});await p.waitForTimeout(200)
  const over=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);assert.ok(over<=1,w+' '+scheme+': túlcsordulás '+over)
  await c.close()
 }
 console.log('OK: időkapszula – létrehozás, lezárt állapot (nincs a DOM-ban), idő-előreléptetés, nyitás, önreflexió, krízisblokk a levél előtt, import, en/de, 44 px')
}finally{await browser.close();await srv.close?.()}
