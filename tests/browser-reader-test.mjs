// Olvasó (10.18): fülek, haladás, gyakorlatkártyák, buborékok, rétegjelvények, útvonalak, teljes szövegű keresés, nyomtatás, kontraszt, érintési célpont.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chapterIndex} from '../src/generated/chapters.mjs'
const chapters={};for(const f of [...new Set(Object.values(chapterIndex).map(c=>c.instrument))])Object.assign(chapters,(await import('../src/generated/ch-'+f+'.mjs')).default)
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json',json:'application/json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)&&!/^\/content\/i18n\/(en|de)\/ui\.json$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const SLUG='ysq/ed',ch=chapters['ysq.ed'],N=ch.sections.length
let browser
// WCAG relatív fényesség és kontrasztarány a számított színekből; az átlátszó hátteret a szülők felé járva oldjuk fel
const contrastOf=sel=>{
 const parse=c=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return [0,0,0,0];const [r,g,b,a=1]=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return [r,g,b,a]}
 const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
 const out=[]
 for(const el of document.querySelectorAll(sel)){
  if(!el.offsetParent&&getComputedStyle(el).position!=='fixed')continue
  let bg=[0,0,0,0],n=el
  const layers=[]
  while(n){const c=parse(getComputedStyle(n).backgroundColor);if(c[3]>0)layers.push(c);if(c[3]>=1)break;n=n.parentElement}
  if(!layers.length||layers.at(-1)[3]<1)layers.push([255,255,255,1])
  let base=layers.pop();while(layers.length){const t=layers.pop();base=[0,1,2].map(i=>t[i]*t[3]+base[i]*(1-t[3])).concat([1])}
  const fg=parse(getComputedStyle(el).color),fgm=[0,1,2].map(i=>fg[i]*fg[3]+base[i]*(1-fg[3]))
  const a=lum(fgm),b=lum(base);out.push({text:el.textContent.trim().slice(0,30),ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)})
 }
 return out
}
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const errors=[]
 const fresh=async(opts={},theme='porcelain',lang='hu')=>{
  const ctx=await browser.newContext({viewport:{width:390,height:800},...opts})
  await ctx.addInitScript(([t,l])=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('psyche-theme7',t);localStorage.setItem('psyche-lang',l);sessionStorage.setItem('seeded','1')}},[theme,lang])
  const page=await ctx.newPage()
  page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon|serviceWorker/i.test(m.text()))errors.push(m.text())})
  return {ctx,page}
 }
 const open=async(page,h)=>{await page.goto(url+'#'+h);await page.reload();await page.waitForSelector('main h1',{timeout:10000});await page.waitForTimeout(250)}
 const shown=page=>page.locator('#md10 > section:not([hidden]):not(.tabhid10)')
 const groups=async page=>[...new Set(await shown(page).evaluateAll(els=>els.map(e=>e.dataset.group||'-')))].sort().join('')
 // --- 1. alap: fülek, ARIA, billentyűzet, mélység-kapcsolat ---
 {
  const {ctx,page}=await fresh();await open(page,'chapter9/'+SLUG)
  assert.equal(await page.locator('[role=tab]').count(),3)
  assert.equal(await page.locator('[role=tab][aria-selected=true]').innerText().then(t=>t.split(/\s/)[0]),'Megértés')
  assert.equal(await page.locator('#md10').getAttribute('role'),'tabpanel')
  assert.equal(await page.locator('#md10').getAttribute('aria-labelledby'),'tab10-u')
  assert.ok((await groups(page)).replace('-','')==='u','alapból csak a Megértés szakaszai látszanak: '+await groups(page))
  assert.equal(await page.locator('[data-depth10="1"]').getAttribute('aria-pressed'),'true')
  await page.focus('#tab10-u');await page.keyboard.press('ArrowRight')
  assert.equal(await page.evaluate(()=>document.activeElement.id),'tab10-l','nyílbillentyűvel a következő fül')
  assert.equal(await page.locator('[data-depth10="2"]').getAttribute('aria-pressed'),'true','az Életben fül a Mélyebben szintre vált')
  assert.match(await page.locator('#tabnote10').innerText(),/Mélyebben szintre váltottunk/)
  assert.equal((await groups(page)).replace('-',''),'l')
  await page.keyboard.press('End');assert.equal(await page.evaluate(()=>document.activeElement.id),'tab10-p')
  await page.keyboard.press('Home');assert.equal(await page.evaluate(()=>document.activeElement.id),'tab10-u')
  await page.click('[data-tab10="p"]');assert.equal((await groups(page)).replace('-',''),'p')
  assert.equal(await page.locator('.ex10:visible').count(),4)
  await page.click('[data-depth10="0"]');assert.equal(await page.locator('[aria-selected=true]').getAttribute('data-tab10'),'u','a Röviden szint a Megértés fülre ugrik')
  assert.equal(await shown(page).count(),1)
  // a tartalomjegyzékből egy másik fül szakaszára ugrás átvált a fülre
  await page.click('[data-depth10="2"]');await page.click('#toc10 summary')
  await page.locator('#toc10 button',{hasText:'Gyakorlatok'}).click()
  assert.equal(await page.locator('[aria-selected=true]').getAttribute('data-tab10'),'p')
  assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Gyakorlatok')
  await ctx.close()
 }
 // --- 2. haladás: szakasz és gyakorlat, folytatás, megmarad újratöltés után ---
 {
  const {ctx,page}=await fresh();await open(page,'chapter9/'+SLUG)
  assert.match(await page.locator('#ptxt10').innerText(),new RegExp('^0/'+N+' rész elolvasva · 0/4 gyakorlat'))
  await page.locator('[data-read10="0"]').click()
  assert.equal(await page.locator('[data-read10="0"]').getAttribute('aria-pressed'),'true')
  assert.match(await page.locator('#ptxt10').innerText(),new RegExp('^1/'+N+' rész'))
  await page.click('#resume10');assert.equal(await page.evaluate(()=>document.activeElement.textContent),ch.sections[1].h,'a folytatás az első el nem olvasott szakaszra ugrik')
  await page.click('[data-tab10="p"]');await page.locator('[data-ex10="1"]').click();await page.locator('[data-ex10="3"]').click()
  assert.equal(await page.locator('.ex10.done10').count(),2)
  assert.match(await page.locator('#ptxt10').innerText(),/ 2\/4 gyakorlat/)
  assert.equal(await page.locator('[data-n10="p"]').innerText(),'2/4')
  assert.equal(await page.locator('#pbar10').evaluate(p=>p.value),3)
  await page.waitForTimeout(500)
  await page.reload();await page.waitForSelector('#md10');await page.waitForTimeout(250)
  assert.equal(await page.locator('[data-read10="0"]').getAttribute('aria-pressed'),'true','a haladás újratöltés után is megvan')
  assert.match(await page.locator('#ptxt10').innerText(),/^1\/\d+ rész elolvasva · 2\/4/)
  // a könyvtárban: folytatás és útvonal-számláló
  await open(page,'chapter9/bf/N');await page.locator('[data-read10="0"]').click();await page.waitForTimeout(700)
  await open(page,'chapter9/'+SLUG);await page.waitForTimeout(100);await open(page,'library10')
  assert.equal(await page.locator('.cont10 a').count(),1)
  {const t=await page.locator('[data-path10="szorongas"] summary').evaluate(e=>e.outerHTML+'|'+e.textContent);assert.ok(/1\/5/.test(t),'az útvonal számlálja a megkezdett fejezetet: '+t)}
  // a kiolvasott profil `log` kulcsa a mentés része (flat: field/log)
  const saved=await page.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('psyche-v1');r.onsuccess=()=>{const g=r.result.transaction('local').objectStore('local').get('field/log');g.onsuccess=()=>ok(g.result)}}))
  assert.equal(saved['read-ysq.ed'].text,'s:0;e:1,3')
  // visszavonás: a kulcs törlődik, ha nincs mit megjegyezni
  await open(page,'chapter9/'+SLUG);await page.locator('[data-read10="0"]').click();await page.click('[data-tab10="p"]');await page.locator('[data-ex10="1"]').click();await page.locator('[data-ex10="3"]').click();await page.waitForTimeout(400)
  const gone=await page.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('psyche-v1');r.onsuccess=()=>{const g=r.result.transaction('local').objectStore('local').get('field/log');g.onsuccess=()=>ok(g.result)}}))
  assert.ok(!gone||!('read-ysq.ed' in gone))
  await ctx.close()
 }
 // --- 3. gyakorlatkártyák, buborékok, rétegjelvények ---
 {
  const {ctx,page}=await fresh();await open(page,'chapter9/'+SLUG+'/practice')
  assert.equal(await page.locator('[aria-selected=true]').getAttribute('data-tab10'),'p','/practice mély hivatkozás')
  const cards=page.locator('.ex10')
  assert.equal(await cards.count(),4)
  for(let i=0;i<4;i++){const c=cards.nth(i);assert.ok(await c.locator('h3').innerText().then(t=>t.length>3));assert.match(await c.locator('.exdur10').innerText(),/Időtartam:/);assert.equal(await c.locator('.exsafe10').count(),1,'biztonsági megjegyzés kiemelve')}
  await open(page,'chapter9/'+SLUG+'/life')
  const a=page.locator('.bub10-a').first(),b=page.locator('.bub10-b').first()
  assert.ok(await a.count()&&await b.count())
  const [ba,bb]=[await a.boundingBox(),await b.boundingBox()];assert.ok(bb.x>ba.x,'a második hang jobbra, az első balra')
  await open(page,'chapter9/'+SLUG+'/deep')
  const badges=page.locator('p.lay10 > .layer10')
  assert.ok(await badges.count()>=5)
  for(const t of await badges.evaluateAll(els=>els.map(e=>[e.querySelector('.ly10-ic')?.textContent,e.textContent.trim().length])))assert.ok(t[0]&&t[1]>5,'a jelvény alakot és szöveget is tartalmaz')
  await page.click('.legend10 summary');assert.equal(await page.locator('.legend10 dt').count(),5)
  // mély hivatkozás egy szakaszra
  await open(page,'chapter9/'+SLUG+'/deep/s5');await page.waitForTimeout(250)
  assert.equal(await page.evaluate(()=>document.activeElement.textContent),ch.sections[5].h)
  await ctx.close()
 }
 // --- 4. kontraszt, érintési célpont, sorhossz, túlcsordulás – mindhárom téma, telefon és asztali ---
 for(const theme of ['porcelain','obsidian','aurora'])for(const width of [320,1100]){
  const {ctx,page}=await fresh({viewport:{width,height:900}},theme);await open(page,'chapter9/'+SLUG+'/deep')
  await page.click('.legend10 summary');await page.locator('[data-read10="1"]').click()
  for(const tab of ['u','l','p']){
   await page.click('[data-tab10="'+tab+'"]')
   const sel='.tab10,.tab10 small,.layer10,.legend10 dd,.bub10,.exdur10,.exdur10 b,.rd10,.ex10-done,.ex10 p,.exmeta10,.exsafe10,.prog10 p,.tabnote10,#md10 p,#md10 li,.pill9,#count10'
   for(const r of await page.evaluate(contrastOf,sel)){
    const selected=false
    assert.ok(r.ratio>=4.5,theme+' '+width+' '+tab+': kontraszt '+r.ratio.toFixed(2)+' ('+r.text+')')
   }
   for(const t of await page.locator('.tab10,.rd10:visible,.ex10-done:visible,[data-depth10],#resume10,#print10').evaluateAll(els=>els.filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [e.className+':'+e.textContent.trim().slice(0,12),r.width,r.height]})))assert.ok(t[1]>=44&&t[2]>=44,theme+' '+width+': érintési célpont '+t.join(' '))
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),theme+' '+width+' '+tab+': nincs vízszintes túlcsordulás')
  }
  // sorhossz: a leghosszabb törzsbekezdés teli sorainak átlagos karakterszáma (valódi tördelésből, Range-rect alapján)
  const cpl=await page.evaluate(()=>{
   const ps=[...document.querySelectorAll('#md10 > section:not([hidden]):not(.tabhid10) > p')].sort((a,b)=>b.textContent.length-a.textContent.length)
   const p=ps[0],tn=[...p.childNodes].filter(n=>n.nodeType===3||n.tagName==='EM'||n.tagName==='STRONG').map(n=>n.nodeType===3?n:n.firstChild).filter(Boolean)
   const lines=new Map()
   for(const t of tn){const text=t.nodeValue;for(let i=0;i<text.length;i++){const r=document.createRange();r.setStart(t,i);r.setEnd(t,i+1);const b=r.getClientRects()[0];if(!b)continue;const k=Math.round(b.top);lines.set(k,(lines.get(k)||0)+1)}}
   const counts=[...lines.values()];counts.pop()
   return {fs:parseFloat(getComputedStyle(p).fontSize),n:counts.length,avg:counts.reduce((a,b)=>a+b,0)/Math.max(1,counts.length),max:Math.max(...counts)}
  })
  assert.ok(cpl.fs>=17,'törzsszöveg legalább 17 px')
  if(width>=1000){assert.ok(cpl.n>=3&&cpl.avg>=60&&cpl.max<=78,theme+' '+width+': sorhossz átlag '+cpl.avg.toFixed(1)+', max '+cpl.max)}
  else assert.ok(cpl.max<=75,theme+' '+width+': sorhossz max '+cpl.max)
  await ctx.close()
 }
 // --- 5. nyomtatás: minden fül látszik, a vezérlők nem ---
 {
  const {ctx,page}=await fresh();await open(page,'chapter9/'+SLUG+'/deep')
  await page.emulateMedia({media:'print'})
  const vis=await page.evaluate(()=>[...document.querySelectorAll('#md10 > section:not([hidden])')].filter(e=>getComputedStyle(e).display!=='none').length)
  assert.equal(vis,N+1+1,'nyomtatásban minden szakasz + források + kapcsolódók: '+vis)
  assert.equal(await page.locator('.tabs10').evaluate(e=>getComputedStyle(e).display),'none')
  assert.equal(await page.locator('.rd10').first().evaluate(e=>getComputedStyle(e.parentElement).display),'none')
  await ctx.close()
 }
 // --- 6. könyvtár: hat útvonal, teljes szövegű keresés, találat → szakasz ---
 {
  const {ctx,page}=await fresh();await open(page,'library10')
  assert.equal(await page.locator('[data-path10]').count(),6)
  await page.locator('[data-path10="szorongas"] summary').click()
  const hrefs=await page.locator('[data-path10="szorongas"] a').evaluateAll(a=>a.map(x=>x.getAttribute('href')))
  assert.deepEqual(hrefs,['#chapter9/gad7/total','#chapter9/bf/N','#chapter9/bfne/total','#chapter9/pss/H','#chapter9/maas/total'])
  await page.fill('#fulltext10','rágódás');await page.waitForSelector('.ft10')
  assert.ok(await page.locator('.ft10').count()>=5);assert.ok(await page.locator('.ft10 mark').first().innerText().then(t=>/rágódás/i.test(t)))
  await page.fill('#fulltext10','RAGODAS');await page.waitForTimeout(400);assert.ok(await page.locator('.ft10').count()>=5,'ékezet- és kisbetű-független')
  await page.fill('#fulltext10','xqzvw');await page.waitForTimeout(400);assert.equal(await page.locator('.ft10').count(),0);assert.match(await page.locator('#ftcount10').innerText(),/Nincs találat/)
  await page.fill('#fulltext10','<img src=x onerror=alert(1)>');await page.waitForTimeout(400);assert.equal(await page.locator('#ftres10 img').count(),0)
  await page.fill('#fulltext10','gondoskodás empátia');await page.waitForSelector('.ft10')
  await page.locator('.ft10 a').first().click();await page.waitForSelector('#md10');await page.waitForTimeout(300)
  assert.ok(await page.evaluate(()=>document.activeElement.tagName==='H2'),'a találat a szakasz címére visz')
  assert.ok(await page.evaluate(()=>!!document.activeElement.closest('section:not([hidden]):not(.tabhid10)')))
  await ctx.close()
 }
 // --- 7. angol felület: az új szövegek fordítva, a fejezet nem törik ---
 {
  const {ctx,page}=await fresh({},'porcelain','en');await open(page,'chapter9/'+SLUG)
  await page.waitForFunction(()=>/Understanding/.test(document.body.innerText),null,{timeout:10000})
  const t=await page.innerText('body')
  for(const w of ['In daily life','Practice','sections read','Print'])assert.ok(t.includes(w),'en: '+w)
  assert.ok(!/Megértés|Gyakorlás|rész elolvasva/.test(t),'en: magyar felirat maradt')
  await page.click('[data-tab10="p"]');await page.waitForTimeout(300)
  assert.ok((await page.innerText('#md10')).includes('I tried it'))
  await ctx.close()
 }
 assert.deepEqual(errors,[],errors.join('; '))
 console.log('OK: olvasó – fülek, haladás, gyakorlatkártyák, buborékok, jelvények, útvonalak, keresés, nyomtatás, kontraszt (3 téma), érintési célpont, en')
}finally{await browser?.close();server.close()}
