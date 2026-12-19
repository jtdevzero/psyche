// 10.94 · A krízisblokk az eredményoldalon mindhárom olvasati szinten (röviden / gyors / részletes) látszik, és a kapcsolóval nem rejthető el. Fiktív adat: PHQ-9 összpont 22 (≥ 20, szűrési jelzés, nem diagnózis).
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
try{
 const T=1700000000000,profile={version:1,drafts:{},favorites:[],goals:[],notes:[],history:[{id:'phq9',time:T,h:'Minta',d:{total:['Összpont',22,0,27]},safety:false}]}
 const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
 await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 await page.goto(srv.url+'#result/'+T);await page.reload();await page.waitForSelector('.crisis')
 await page.click('.quietReveal')
 for(const m of ['brief','quick','full']){
  await page.click(`[data-readmode="${m}"]`)
  const c=page.locator('main .crisis');assert.ok(await c.count()>=1,m+': van krízisblokk')
  assert.ok(await c.first().isVisible(),m+': a krízisblokk látszik')
  const t=await c.first().innerText();assert.match(t,/116-123/,m+': Lelki Elsősegély');assert.match(t,/112/,m+': sürgős veszélyben 112')
 }
 console.log('OK: krízisblokk röviden, gyors és részletes olvasatban is látszik')
}finally{await browser.close();await srv.close?.()}
