// Eredmény- és részeredmény-nézet: nagy ábrák, nincs vízszintes túlcsordulás, a sorok megnyitják a magyarázatot.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json'}
 try{const b=await readFile(file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
// Fiktív adatok.
const ysq={};for(const [i,k] of ['ed','ab','ma','si','ds','su','fa','di','vh','em','et','is','sb','ss','as','ei','us','np','pu'].entries())ysq[k]=['Skála '+k,1.5+(i%5)*.8,1,6]
const bf=Object.fromEntries(['O','C','E','A','N'].map((k,i)=>[k,['Vonás '+k,20+i*6,12,60]]))
const history=[
 {id:'ysq',time:1765000000000,d:ysq,h:'Fiktív',safety:false,ext:{high:{ed:[7,9],ab:[3,9],ma:[0,9]}}},
 {id:'bf',time:1764500000000,d:Object.fromEntries(Object.entries(bf).map(([k,v])=>[k,[v[0],v[1]-4,12,60]])),h:'Fiktív korábbi',safety:false,revision:1},
 {id:'ysq',time:1764000000000,d:Object.fromEntries(Object.entries(ysq).map(([k,v])=>[k,[v[0],Math.max(1,v[1]-.6),1,6]])),h:'Fiktív korábbi',safety:false,revision:1},
 {id:'bf',time:1765000100000,d:bf,h:'Fiktív',safety:false},
 {id:'kotodes',time:1765000200000,d:{anx:['Szorongás',56,0,100],avo:['Elkerülés',24,0,100]},h:'Fiktív',safety:false}
]
const draft={a:Object.fromEntries(Array.from({length:110},(_,i)=>[String(i+1),(i*7)%6])),pos:110}
const checkin=(day,v)=>[`checkin-${day}`,{time:Date.parse(day+'T12:00:00Z'),text:'',values:v}]
const log=Object.fromEntries([checkin('2025-11-24',[6,4,8]),checkin('2025-12-01',[8,6,8]),checkin('2025-12-03',[4,2,6])])
const file={version:1,drafts:{ysq:draft},history,notes:[{time:1764900000000,id:null,text:'Fiktív jegyzet <b>x</b> a hétről'}],goals:[],favorites:[],log,studio:{books:[],steps:[],focus:[],ladder:[]}}
let browser
try{
 browser=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch())
 for(const [width,scheme,theme] of [[320,'dark'],[1280,'light'],[390,'dark','aurora']]){
  const ctx=await browser.newContext({viewport:{width,height:800},colorScheme:scheme})
  if(theme)await ctx.addInitScript(t=>{try{localStorage.setItem('psyche-theme7',t)}catch{}},theme)
  const page=await ctx.newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.goto(url+'#settings');await page.waitForSelector('#inspect')
  await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
  await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
  await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
  const measure=async(...sels)=>{
   for(const sel of sels){
    const r=await page.locator(sel).first().evaluate(el=>{
     const rgb=c=>{const v=c.match(/[\d.]+/g).map(Number);return c.startsWith('color(srgb')?[...v.slice(0,3).map(x=>x*255),v[3]??1]:v}
     const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
     let bg=null,n=el;while(n&&!bg){const c=getComputedStyle(n).backgroundColor,v=rgb(c);if(v.length<4||v[3]>.95)bg=v.slice(0,3);n=n.parentElement}
     const fg=rgb(getComputedStyle(el).color).slice(0,3),a=lum(fg),b=lum(bg||[255,255,255])
     return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
    })
    assert.ok(r>=4.5,width+' '+scheme+' '+sel+' kontraszt '+r.toFixed(2))
   }
  }
  const open=async(hash,sel)=>{await page.goto(url+'#'+hash);await page.waitForSelector(sel,{timeout:5000});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),width+' '+hash+': túlcsordulás')}
  await open('result/1765000000000','.ysqboard10')
  assert.equal(await page.locator('.ysqboard10 .domain10').count(),5)
  assert.equal(await page.locator('.ysqboard10 button.lolli10').count(),19)
  const box=await page.locator('.ysqboard10 button.lolli10').first().boundingBox()
  assert.ok(box.height>=44,'érintési célpont')
  await page.locator('.ysqboard10 button.lolli10').first().click()
  assert.ok(await page.locator('details[data-scale="ed"][open]').count()===1,'a sor megnyitja a magyarázatot')
  assert.ok(await page.locator('.trends10 .tp10').count()>=10,'idősor-panelek')
  assert.equal(await page.locator('.hl10 .chip10').count(),6,'kiemelések')
  await measure('.board10 .lolli10 b','.board10 .dom-row10 b','.board10 .lolli10-name','.board10 .lolli10 small','.board10 .domain10 h4 span','.tp10 figcaption','.hl10 small')
  await open('result/1765000100000','.radar10 svg')
  assert.ok(await page.locator('.radar10 table.sr').count()===1,'szöveges alternatíva')
  await open('result/1765000200000','.attach10 svg')
  await open('chapter9/ysq/ed','.md10root')
  assert.ok(await page.locator('.net10 a.nn10').count()>=2,'kapcsolati háló')
  await open('preview/ysq','.foldgrid10')
  assert.ok(await page.locator('.foldgrid10 details[data-scale]').count()>=5)
  if(width>=900){
   const cols=await page.locator('.foldgrid10').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)
   assert.equal(cols,2,'asztalon két oszlop')
   await page.locator('.foldgrid10 details[data-scale] summary').first().click()
   const open=await page.locator('.foldgrid10 details[open]').first().boundingBox(),grid=await page.locator('.foldgrid10').boundingBox()
   assert.ok(open.width>grid.width*.9,'a kinyitott kártya teljes szélességű')
  }
  // 10.19: összkép, változás, gyakorlatajánló
  await open('result/1765000000000','.sum10')
  assert.equal(await page.locator('.sum10 .sig10').count(),3,'összkép három jelzése')
  assert.ok((await page.locator('.sum10 button.sig10').first().boundingBox()).height>=44,'összkép célpont')
  assert.ok(await page.locator('.change10 li.chg10').count()>=10,'Mi változott? sorok')
  assert.ok((await page.locator('.change10 [data-role=sentence]').textContent()).includes('A második mérés'),'mondatos összefoglaló')
  assert.ok(await page.locator('.sum10 [data-role=extra]').count()===1,'YSQ 5–6-os kiegészítő jelzés')
  assert.ok((await page.locator('.rec10 a.btn').getAttribute('href')).startsWith('#chapter9/ysq/'),'gyakorlatajánló a fejezetre mutat')
  assert.ok((await page.locator('.rec10 h3').textContent()).length>3)
  await page.locator('.sum10 button.sig10').first().click()
  assert.ok(await page.locator('details[data-scale][open]').count()>=1,'az összkép jelzése megnyitja a magyarázatot')
  await measure('.sig10-t','.sig10-v','.sig10-m','.chg10-delta','.rec10-for','.rec10-note','.sum10-note','.chg10 small')
  await open('compare/ysq','.change10 .chg10')
  assert.ok((await page.locator('#differences').textContent()).includes('A második mérés'),'összevetés mondat')
  // profilkártya
  await open('card','.card10 .radar10 svg')
  assert.equal(await page.locator('.card10 [data-fam]').count(),3,'bf, ysq-tartomány, kötődés')
  assert.equal(await page.locator('.card10 button.lolli10').count(),0,'a kártyán nincs értelmetlen gomb')
  assert.ok(await page.locator('.card10 table.sr').count()>=2,'szöveges alternatíva')
  assert.ok(await page.locator('.card10 .radar10 polygon[stroke-dasharray]').count()>=1,'korábbi mérés szaggatottan')
  await page.locator('#cardPick option').count()
  await measure('.card10-meta','.card10-lead','.card10 .lolli10 b')
  // idősor
  await open('series/3/bf','.se10 svg')
  assert.ok(await page.locator('.se10-cell').count()>=3,'check-in sávok')
  assert.ok(await page.locator('.se10-ev').count()>=1,'jegyzetjelzés')
  assert.ok(await page.locator('.se10 .se10-wk').count()===2,'hetek')
  await page.locator('.se10-wk summary').nth(1).click()
  assert.ok((await page.locator('.se10-wk').nth(1).textContent()).includes('Fiktív jegyzet <b>x</b> a hétről'),'mi történt azon a héten, a szöveg escape-elve, szó szerint')
  assert.equal(await page.locator('.se10-wk b, .se10-wk img').count(),0,'a felhasználói szöveg escape-elve')
  assert.ok(await page.locator('.se10 table.sr').count()===1,'idősor szöveges alternatíva')
  await measure('.se10-key','.se10-sum','.se10 figcaption')
  // check-in és emlékeztető
  await open('checkin','#ciForm')
  assert.ok((await page.locator('.ci10-opts span').first().boundingBox()).height>=44,'check-in célpont')
  await page.click('#ciSave');assert.ok((await page.locator('#ciMsg').textContent()).includes('jelölj'),'hiányos check-in')
  for(const i of [0,1,2])await page.locator(`input[name=ci${i}][value="4"]`).check({force:true})
  await page.click('#ciSave');await page.waitForFunction(()=>document.querySelector('#ciMsg').textContent.includes('Mentve'))
  await page.reload();await page.waitForSelector('#ciForm')
  assert.equal(await page.locator('input[name=ci0][value="4"]').isChecked(),true,'a check-in újratöltés után is megvan')
  await open('today','#ciCard')
  assert.ok(await page.locator('.rem10').count()>=1,'esedékes újramérés-emlékeztető')
  await page.locator('[data-snooze="2"]').click();await page.waitForSelector('#ciCard')
  assert.equal(await page.locator('.rem10[data-rem="2"]').count(),0,'halasztás után eltűnik')
  await open('reminders','[data-pref]')
  assert.equal(await page.locator('[data-pref]').count(),3)
  await open('audit','.audit10-table')
  assert.equal(await page.locator('.audit10-table').nth(1).locator('tbody tr').count(),59,'59 kérdőív a kimutatásban')
  await measure('.audit10-quick div','.audit10-facts li')
  assert.deepEqual(errors,[])
  await page.context().close()
 }
 console.log('OK: eredménynézetek 320 és 1280 px')
}finally{await browser?.close();server.close()}
