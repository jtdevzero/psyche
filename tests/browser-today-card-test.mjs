// 10.99 · Mai kártya a kezdőlapon (#today): egyetlen javasolt lépés, egy elsődleges gomb, „Mást választok” → #center.
// Esetek: üres profil, félbehagyott kérdőív, futó 7 napos útvonal, esedékes újramérés, kapcsolódó új teszt; krízisjelzésnél nincs feladat, csak támogatás.
// Kizárólag fiktív adat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
const NOW=Date.now(),DAY=86400000
const base={version:1,drafts:{},favorites:[],goals:[],notes:[],history:[]}
const who5=t=>({id:'who5',time:t,h:'Minta',d:{total:['Összpont',60,0,100]},safety:false})
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
async function load(profile,w=390){
 const page=await (await browser.newContext({viewport:{width:w,height:844}})).newPage()
 if(profile){await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))}
 await page.goto(srv.url+'#today');await page.reload();await page.waitForSelector('#todayCard')
 return page
}
async function check(page,type,w){
 const card=page.locator('#todayCard');assert.equal(await page.locator('#todayCard').count(),1,'egy kártya')
 assert.equal(await card.getAttribute('data-card'),type)
 assert.equal(await card.locator('.btn').count(),1,type+': egy elsődleges gomb')
 assert.equal(await card.locator('h2').count(),1)
 assert.ok(await page.evaluate(()=>document.querySelector('#todayCard').compareDocumentPosition(document.querySelector('.welcome'))&Node.DOCUMENT_POSITION_FOLLOWING),'a kártya a hero fölött van')
 assert.ok((await card.locator('.btn').boundingBox()).height>=43.5,'44 px')
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'nincs vízszintes túlcsordulás')
 assert.doesNotMatch(await card.innerText(),/sorozat|streak|lemaradt|hiányol|késésben|diagnózis:/i,'nincs nyomás- vagy sorozatszöveg')
}
try{
 // üres profil
 {const p=await load(null);await check(p,'first');const t=await p.locator('#todayCard').innerText();assert.match(t,/WHO-5|jóllét/i);assert.match(t,/nem diagnózis/)
  assert.equal(await p.locator('#todayGo').getAttribute('href'),'#info/who5');assert.equal(await p.locator('#todayCard .todayAlt').getAttribute('href'),'#center')
  assert.ok(await p.locator('.welcome').isVisible(),'a hero megmarad');assert.ok(await p.locator('.homeMore').count()===1);await p.context().close()}
 // félbehagyott kérdőív
 {const p=await load({...base,drafts:{who5:{a:{1:2},pos:1,updated:NOW}},history:[]});await check(p,'test')
  assert.equal(await p.locator('#todayGo').getAttribute('href'),'#test/who5');assert.match(await p.locator('#todayCard').innerText(),/Már elkezdted/);await p.context().close()}
 // futó 7 napos útvonal (ma indult)
 {const p=await load({...base,history:[who5(NOW-2*DAY)],log:{['route-'+day(NOW)+'-7']:{time:NOW,text:'start7',values:[0,0,0,0,0,0,0]}}});await check(p,'route')
  assert.match(await p.locator('#todayCard').innerText(),/7 napos útvonalad 1\. lépése/);assert.equal(await p.locator('#todayGo').getAttribute('href'),'#checkin');await p.context().close()}
 // esedékes újramérés (utolsó mérés 45 napja)
 {const p=await load({...base,history:[who5(NOW-45*DAY)]});await check(p,'remeasure')
  assert.equal(await p.locator('#todayGo').getAttribute('href'),'#info/who5');assert.match(await p.locator('#todayCard').innerText(),/30 nap/);await p.context().close()}
 // friss mérés, nincs más: új, még ki nem töltött kérdőív
 {const p=await load({...base,history:[who5(NOW-DAY)]},1280);await check(p,'test');assert.match(await p.locator('#todayGo').getAttribute('href'),/^#info\//);await p.context().close()}
 // krízis: PHQ-9 összpont 22 (szűrési jelzés, fiktív): nincs feladat-gomb, van támogatási blokk
 {const p=await load({...base,history:[{id:'phq9',time:NOW-DAY,h:'Minta',d:{total:['Összpont',22,0,27]},safety:false},who5(NOW-2*DAY)]})
  const c=p.locator('#todayCard');assert.equal(await c.getAttribute('data-card'),'crisis');assert.equal(await c.locator('.btn').count(),0,'krízisnél nincs elsődleges feladat')
  assert.equal(await c.locator('.todayAlt').count(),1,'csak az eredmény hivatkozása');assert.equal(await c.locator('a[href="#center"]').count(),0);assert.ok(await c.locator('.crisis').isVisible());const t=await c.innerText();assert.match(t,/116-123/);assert.match(t,/112/)
  assert.match(t,/nem javaslok új feladatot/);await p.context().close()}
 // a kezdőlap többi része működik: gyors statisztika, check-in
 {const p=await load({...base,history:[who5(NOW-DAY)]});assert.ok(await p.locator('.quick').isVisible());assert.ok(await p.locator('#ciCard').isVisible());await p.context().close()}
 console.log('OK: mai kártya – üres, félbehagyott, útvonal, újramérés, új teszt és krízis eset')
}finally{await browser.close();await srv.close?.()}
