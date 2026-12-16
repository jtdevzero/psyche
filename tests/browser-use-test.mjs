// 10.40 · Használat a valódi alkalmazásban: bevezető (első indítás, kihagyás, újranyitás), haladás (üres és teli), globális kereső (ékezet nélkül, billentyűvel, lusta fejezetszöveg).
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {startServer} from './lib-server.mjs'
import {seedFile,T0} from './lib-routes.mjs'
const launch=async()=>{try{return await chromium.launch({channel:'chrome'})}catch{return await chromium.launch()}}
const srv=await startServer(),browser=await launch(),url=srv.url
const errors=[]
const fresh=async(theme='porcelain',width=390)=>{
 const ctx=await browser.newContext({viewport:{width,height:800}})
 await ctx.addInitScript(t=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('psyche-theme7',t);sessionStorage.setItem('seeded','1')}},theme)
 const page=await ctx.newPage()
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon|serviceWorker|service worker/i.test(m.text()))errors.push(m.text())})
 return {ctx,page}
}
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const NOW=Date.now()
const fullFile={...seedFile,notes:[{id:'ysq',text:'<img src=x onerror="window.__xss=1">Rágódás este\nmásodik sor',time:NOW-86400000}],
 log:{'read-ysq.ed':{time:NOW-1000,text:'s:0,1,2;e:0',values:[]},['checkin-'+day(NOW)]:{time:NOW,text:'',values:[6,6,6]},['checkin-'+day(NOW-86400000)]:{time:NOW-86400000,text:'',values:[6,6,6]}}}
async function seedWith(page,file){
 await page.goto(url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
}
const noOverflow=page=>page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)
const small=(page,sel)=>page.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&(e.getBoundingClientRect().height<44-.5)).map(e=>e.textContent.trim().slice(0,30)),sel)
// WCAG-kontraszt a számított színekből
const contrast=(page,sel)=>page.evaluate(sel=>{
 const parse=c=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return [0,0,0,0];const [r,g,b,a=1]=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return [r,g,b,a]}
 const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
 const out=[]
 for(const el of document.querySelectorAll(sel)){
  if(!el.offsetParent)continue
  const layers=[];let n=el
  while(n){const c=parse(getComputedStyle(n).backgroundColor);if(c[3]>0)layers.push(c);if(c[3]>=1)break;n=n.parentElement}
  if(!layers.length||layers.at(-1)[3]<1)layers.push([255,255,255,1])
  let base=layers.pop();while(layers.length){const t=layers.pop();base=[0,1,2].map(i=>t[i]*t[3]+base[i]*(1-t[3])).concat([1])}
  const fg=parse(getComputedStyle(el).color),fgm=[0,1,2].map(i=>fg[i]*fg[3]+base[i]*(1-fg[3]))
  const a=lum(fgm),b=lum(base);out.push({text:el.textContent.trim().slice(0,24),ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)})
 }
 return out
},sel)
try{
 // 1. bevezető: első indítás, lépések, kihagyás, újranyitás
 for(const theme of ['porcelain','obsidian']){
  const {ctx,page}=await fresh(theme)
  await page.goto(url+'#today');await page.waitForSelector('#intro40h')
  assert.ok((await page.innerText('#introSlot')).includes('1 / 4'))
  assert.equal(await page.locator('[data-i40=back]').count(),0,'az első lépésen nincs Vissza')
  for(let i=2;i<=4;i++){await page.click('[data-i40=next]');await page.waitForFunction(i=>document.querySelector('#introSlot').textContent.includes(i+' / 4'),i)}
  const last=await page.innerText('#introSlot')
  assert.ok(/116-123/.test(last)&&/112/.test(last),'az utolsó lépés a segélyszámokat mutatja')
  assert.equal(await page.evaluate(()=>document.activeElement.id),'intro40h','a fókusz a lépés címére kerül')
  await page.click('[data-i40=back]');assert.ok((await page.innerText('#introSlot')).includes('3 / 4'))
  assert.deepEqual(await small(page,'#introSlot button, #introSlot a'),[],'44 px célpont')
  for(const r of await contrast(page,'#introSlot h2, #introSlot p, #introSlot small, #introSlot button'))assert.ok(r.ratio>=4.5,theme+' kontraszt: '+r.text+' '+r.ratio.toFixed(2))
  assert.ok(await noOverflow(page))
  assert.equal(await page.evaluate(()=>localStorage.getItem('psyche-intro')),null,'kihagyás előtt nincs jelzés')
  await page.click('[data-i40=skip]');await page.waitForSelector('#introSlot',{state:'detached'})
  assert.equal(await page.evaluate(()=>localStorage.getItem('psyche-intro')),'1')
  assert.equal(await page.evaluate(()=>Object.keys(localStorage).filter(k=>/psyche/.test(k)&&k!=='psyche-intro'&&k!=='psyche-theme7').length),0,'nincs más új kulcs')
  await page.reload();await page.waitForSelector('.welcome');assert.equal(await page.locator('#introSlot').count(),0,'újraindításkor nem jön vissza')
  // újranyitás a Beállításokból, befejezés a Kész gombbal
  await page.goto(url+'#settings');await page.waitForSelector('a[href="#intro"]');await page.click('a[href="#intro"]')
  await page.waitForSelector('#intro40h');for(let i=0;i<3;i++)await page.click('[data-i40=next]')
  assert.equal((await page.innerText('[data-i40=next]')).trim(),'Kész, kezdjük');await page.click('[data-i40=next]')
  await page.waitForFunction(()=>location.hash==='#today');await page.waitForSelector('.welcome')
  await ctx.close()
 }
 // en és de: a bevezető, a haladás és a keresés lefordítva, a segélyszámok megmaradnak
 for(const [lang,intro,prog,search] of [['en','What is this place?','Progress','Search'],['de','Was ist das hier?','Fortschritt','Suche']]){
  const ctx=await browser.newContext({viewport:{width:390,height:800}});await ctx.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  const page=await ctx.newPage();page.on('pageerror',e=>errors.push(String(e)))
  await page.goto(url+'#today');await page.waitForFunction(t=>document.querySelector('#introSlot')?.textContent.includes(t),intro,{timeout:15000})
  for(let i=0;i<3;i++)await page.click('[data-i40=next]')
  await page.waitForFunction(()=>/116-123/.test(document.querySelector('#introSlot').textContent)&&/\b112\b/.test(document.querySelector('#introSlot').textContent))
  await page.goto(url+'#progress');await page.waitForFunction(t=>document.querySelector('main h1')?.textContent===t,prog,{timeout:15000})
  await page.goto(url+'#search');await page.waitForSelector('#q40');await page.waitForFunction(t=>document.querySelector('main h1')?.textContent===t,search,{timeout:15000})
  await ctx.close()
 }
 // meglévő adatnál nincs bevezető; a Kihagyás/Kész nem érinti a mentést
 {const {ctx,page}=await fresh();await seedWith(page,fullFile);await page.goto(url+'#today');await page.reload();await page.waitForSelector('.welcome')
  assert.equal(await page.locator('#introSlot').count(),0,'adatos profilnál nincs bevezető')
  await ctx.close()}
 // privát munkamenet: a jelzés nem íródik a tárolóba
 {const {ctx,page}=await fresh();await page.goto(url+'?private=1#today');await page.waitForSelector('#intro40h');await page.click('[data-i40=skip]')
  assert.equal(await page.evaluate(()=>localStorage.getItem('psyche-intro')),null);await ctx.close()}
 // 2. haladás: üres és teli
 {const {ctx,page}=await fresh();await page.goto(url+'#progress');await page.waitForSelector('#progress40')
  const t=await page.innerText('main');assert.ok(/Még nem töltöttél ki kérdőívet/.test(t)&&/Még nem olvastál fejezetet/.test(t)&&/Még nincs naplózott nap/.test(t))
  assert.ok(await noOverflow(page));assert.deepEqual(await small(page,'#progress40 a.btn'),[])
  await seedWith(page,fullFile);await page.goto(url+'#progress');await page.waitForSelector('#progress40 progress')
  const full=await page.innerText('main')
  assert.ok(/\d+ \/ 59 kérdőív kitöltve/.test(full),full.slice(0,300));assert.ok(/1 fejezetben van haladásod a 248-ból/.test(full));assert.ok(/3 elolvasott szakasz · 1 kipróbált gyakorlat/.test(full))
  assert.ok(/jelenleg 2/.test(full)||/jelenleg \d/.test(full));assert.ok(/nem hiba/.test(full))
  assert.ok(await noOverflow(page));assert.deepEqual(await small(page,'#progress40 a.btn, #progress40 .tag'),[])
  for(const r of await contrast(page,'#progress40 p, #progress40 small, #progress40 a'))assert.ok(r.ratio>=4.5,'haladás kontraszt: '+r.text+' '+r.ratio.toFixed(2))
  assert.equal(await page.locator('#progress40 [onerror]').count(),0)
  await ctx.close()}
 // 3. keresés: billentyű, ékezet nélkül, lusta fejezetszöveg, escape
 {const {ctx,page}=await fresh();await seedWith(page,fullFile);await page.goto(url+'#today');await page.waitForSelector('.welcome');await page.waitForSelector('#introSlot',{state:'detached'}).catch(()=>{})
  await page.locator('main').press('/');await page.waitForFunction(()=>location.hash.startsWith('#search'));await page.waitForSelector('#q40')
  assert.equal(await page.evaluate(()=>document.activeElement.id),'q40','a / billentyű a keresőmezőre visz')
  srv.log.length=0
  await page.type('#q40','erzelmi deprivacio');await page.waitForSelector('#res40 a')
  const acc=await page.innerText('#res40')
  await page.fill('#q40','érzelmi depriváció');await page.waitForTimeout(300)
  assert.equal(await page.innerText('#res40'),acc,'ékezettel és ékezet nélkül ugyanaz az eredmény')
  assert.ok(/Fejezet/.test(acc)&&/Skála/.test(acc))
  assert.equal(srv.log.filter(x=>/\/ch-/.test(x.path)).length,0,'a fejezetszöveg-keresés előtt nincs fejezetcsomag-kérés')
  assert.ok(await page.evaluate(()=>location.hash.startsWith('#search/')),'a keresőszó a hash-ben')
  await page.fill('#q40','ragodas');await page.waitForFunction(()=>/Napló/.test(document.querySelector('#res40').textContent),null,{timeout:5000}).catch(()=>{})
  assert.ok(/Napló/.test(await page.innerText('#res40')),'napló-cím ékezet nélkül')
  assert.equal(await page.evaluate(()=>window.__xss||0),0);assert.equal(await page.locator('#res40 img').count(),0,'a jegyzet szövege escape-elve')
  await page.fill('#q40','zzzqqq');await page.waitForFunction(()=>/Nincs találat/.test(document.querySelector('#count40').textContent))
  await page.fill('#q40','alvas');await page.waitForFunction(()=>/alvás/i.test(document.querySelector('#res40').textContent))
  await page.click('#deep40');await page.waitForFunction(()=>/fejezet a teljes szövegben|nincs találat/i.test(document.querySelector('#deepst40').textContent),null,{timeout:90000})
  assert.ok(srv.log.some(x=>/\/ch-/.test(x.path)),'a gomb után töltődnek a fejezetcsomagok')
  const href=await page.getAttribute('#deepres40 a','href');assert.match(href,/^#chapter9\/[a-z0-9]+\/[A-Za-z0-9]+\/deep\/s\d+$/)
  await page.click('#deepres40 a');await page.waitForSelector('#md10');await page.goBack()
  await page.waitForSelector('#q40');assert.equal(await page.inputValue('#q40'),'alvas','visszalépés után a keresőszó megmarad')
  assert.deepEqual(await small(page,'#search40 button, #search40 input'),[]);assert.ok(await noOverflow(page))
  for(const r of await contrast(page,'#search40 p, #search40 small, #search40 a, #search40 h2'))assert.ok(r.ratio>=4.5,'kereső kontraszt: '+r.text+' '+r.ratio.toFixed(2))
  // a fejléc keresőgombja is billentyűvel elérhető
  await page.goto(url+'#today');await page.focus('.search40');await page.keyboard.press('Enter');await page.waitForFunction(()=>location.hash.startsWith('#search'))
  // beviteli mezőben a / karakter nem navigál
  await page.waitForSelector('#q40');await page.fill('#q40','');await page.type('#q40','a/b');assert.equal(await page.inputValue('#q40'),'a/b')
  await ctx.close()}
 assert.deepEqual(errors,[],errors.join(' | '))
 console.log('OK: használat a böngészőben – bevezető (első indítás, kihagyás, újranyitás, privát), haladás (üres, teli), keresés (/, ékezet nélkül, lusta fejezetszöveg, escape), 2 téma, 390 px')
}finally{await browser.close();srv.close()}
