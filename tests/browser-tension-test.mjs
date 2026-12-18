// 10.95 · Az „Eltérő irányú jelzések” szakasz a Mintázatok nézeten: csak eltérésnél jelenik meg, mért értékkel és dátummal, ok-okozati állítás nélkül. Fiktív adat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {seedFile,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
try{
 const load=async kot=>{
  const page=await(await browser.newContext({viewport:{width:390,height:900}})).newPage()
  const file={...seedFile,history:[...seedFile.history.filter(r=>r.id!=='kotodes'),{id:'kotodes',time:T0+2e5,d:{anx:['Szorongás',kot,0,100],avo:['Elkerülés',24,0,100]},h:'Fiktív',safety:false},{id:'ecr',time:T0+3e5,d:{anx:['Szorongás',5.2,1,7],avd:['Elkerülés',2.1,1,7]},h:'Fiktív',safety:false}]}
  await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
  await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
  await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
  await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
  await page.goto(srv.url+'#patterns');await page.reload();await page.waitForSelector('.studio50')
  return page
 }
 let page=await load(56)
 assert.doesNotMatch(await page.locator('.studio50').innerText(),/Eltérő irányú jelzések/,'azonos irányú jelzésnél nincs szakasz')
 page=await load(20)
 const t=await page.locator('.studio50').innerText()
 assert.match(t,/Eltérő irányú jelzések/);assert.match(t,/Kötődési szorongás: két mérés eltérő irányt mutat/)
 assert.match(t,/Mért érték · Szorongás: 20 \(0–100\)/);assert.match(t,/Mért érték · Szorongás: 5,2 \(1–7\)/)
 assert.match(t,/nem hiba és nem ellentmondás/);assert.doesNotMatch(t,/okozza/)
 console.log('OK: eltérő irányú jelzések – csak eltérésnél, mért értékkel')
}finally{await browser.close();await srv.close?.()}
