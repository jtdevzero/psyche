// 10.99 · Csendes mód: krízisjelzésű eredményoldalon alapból csak a támogatási blokk és egy nyugodt mondat látszik; a gombbal nyitható a részletes eredmény; nem krízisnél nincs csendes mód. Fiktív adat: PHQ-9 összpont 22 (szűrési jelzés, nem diagnózis), WHO-5.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
try{
 const T=1700000000000,T2=T+1000
 const profile={version:1,drafts:{},favorites:[],goals:[],notes:[],history:[
  {id:'phq9',time:T,h:'Minta',d:{total:['Összpont',22,0,27]},safety:false},
  {id:'who5',time:T2,h:'Minta',d:{total:['Összpont',60,0,100]},safety:false}]}
 const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
 await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 const before=await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>!k.startsWith('psyche-read'))))
 for(const mode of ['brief','quick','full']){
  await page.evaluate(m=>localStorage.setItem('psyche-read',m),mode)
  await page.goto(srv.url+'#result/'+T);await page.reload();await page.waitForSelector('.crisis')
  const c=page.locator('main .crisis').first()
  assert.ok(await c.isVisible(),mode+': a támogatási blokk látszik')
  const t=await c.innerText();assert.match(t,/116-123/);assert.match(t,/112/)
  assert.ok(await page.locator('.quietNote').isVisible(),mode+': nyugodt mondat')
  assert.ok(await page.locator('.quietReveal').isVisible(),mode+': gomb látszik')
  assert.equal((await page.locator('.quietReveal').innerText()).trim(),'Megnézem a részletes eredményt')
  for(const sel of ['svg','.resultbody','#recSlot','.readmode','#print','.scoreFold, details']){
   const n=await page.locator('main '+sel).evaluateAll(els=>els.filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').length)
   // az SVG-k közül csak a kimutatás ábrái számítanak; a támogatási blokkban nincs ábra
   assert.equal(n,0,mode+': nem látszik: '+sel)
  }
  const box=await page.locator('.quietReveal').boundingBox();assert.ok(box.height>=44,'44 px-es célpont')
 }
 // gomb: a részletes eredmény a támogatási blokk alatt jelenik meg, a blokk fent marad
 await page.evaluate(()=>localStorage.setItem('psyche-read','full'))
 await page.goto(srv.url+'#result/'+T);await page.reload();await page.waitForSelector('.quietReveal')
 await page.click('.quietReveal')
 await page.waitForSelector('.resultbody',{state:'visible'})
 assert.equal(await page.locator('.quietReveal').count(),0,'gomb eltűnik')
 const y=await page.evaluate(()=>[document.querySelector('main .crisis').getBoundingClientRect().top,document.querySelector('.resultbody').getBoundingClientRect().top])
 assert.ok(y[0]<y[1],'a támogatási blokk fölül marad')
 assert.ok(await page.locator('main .crisis').first().isVisible())
 // nincs tárolt beállítás: újranyitva újra csendes
 const after=await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>!k.startsWith('psyche-read'))))
 assert.equal(after,before,'a csendes mód nem ír tárolót')
 await page.reload();await page.waitForSelector('.quietReveal')
 assert.equal(await page.locator('.resultbody').isVisible(),false,'újranyitás után újra csendes')
 // nem krízis: nincs csendes mód
 await page.goto(srv.url+'#result/'+T2);await page.reload();await page.waitForSelector('.resultbody',{state:'visible'})
 assert.equal(await page.locator('.quiet, .quietReveal, .crisis').count(),0,'nem krízisnél nincs csendes mód')
 console.log('OK: csendes mód krízisjelzésnél alapértelmezett, gombbal nyitható, nem krízisnél nincs')
}finally{await browser.close();await srv.close?.()}
