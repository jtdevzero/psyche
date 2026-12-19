// PHQ-9 részeredmény (#preview/phq9): csak az 1–9. tétel pontoz. 1–8 = 3, 9 = 0 (összeg 24), a 10. (funkcionális) tétel üres → a krízisblokk megjelenik.
// 1–8 = 0 → nincs blokk. Csak fiktív adat.
import {launch,startServer} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
let fail=null
try{
 for(const [name,a,want] of [['24 pont',{1:3,2:3,3:3,4:3,5:3,6:3,7:3,8:3,9:0},1],['0 pont',{1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0},0],['19 pont',{1:3,2:3,3:3,4:3,5:3,6:2,7:0,8:0,9:0},0]]){
  const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
  const errs=[];page.on('pageerror',e=>errs.push(String(e)))
  await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
  const file={version:1,drafts:{phq9:{a,pos:9}},favorites:[],goals:[],history:[],notes:[]}
  await page.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
  await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
  await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
  await page.goto(srv.url+'#preview/phq9');await page.reload();await page.waitForSelector('main h1',{timeout:8000});await page.waitForTimeout(250)
  const n=await page.locator('main .crisis').count()
  if(n!==want)throw new Error(name+': krízisblokkok száma '+n+', várt '+want)
  if(errs.length)throw new Error(name+': '+errs.join(';'))
 }
}catch(e){fail=e}
await browser.close();srv.close()
if(fail){console.error(fail.message);process.exit(1)}
console.log('crisis-partial ok')
