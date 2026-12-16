// 10.38 · Böngészős teszt: #start útvonalak, #why magyarázat, krízisblokk, 320 px-es szélesség, nincs konzolhiba.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {startServer} from './lib-server.mjs'
import {seed,seedFile} from './lib-routes.mjs'
const srv=await startServer(),url=srv.url
let browser
try{
 browser=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch())
 const ctx=await browser.newContext({viewport:{width:320,height:800}})
 const page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const noOverflow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'vízszintes túlcsordulás')
 // Üres profil.
 await page.goto(url+'#start');await page.waitForSelector('.start10s')
 assert.equal(await page.locator('.start10s section[id^="route-"]').count(),4)
 assert.equal(await page.locator('.crisis').count(),0)
 const first=await page.locator('#route-uj .btn').getAttribute('href')
 assert.equal(first,'#info/who5')
 assert.ok(await page.locator('#route-uj li').count()>=3)
 for(const a of await page.locator('.route10s li > a').all()){const b=await a.boundingBox();assert.ok(b.height>=44,'célpont <44px')}
 await noOverflow()
 await page.click('#route-uj .btn');await page.waitForSelector('main')
 assert.ok(page.url().endsWith('#info/who5'))
 // Magyarázat, üres profil.
 await page.goto(url+'#why');await page.waitForSelector('.why10s')
 assert.ok((await page.locator('.why10s-steps li[data-pick]').count())===1,'ajánlott lépés')
 assert.ok((await page.locator('.why10s').innerText()).includes('Még nincs mérésed'))
 await page.click('.why10s nav a:nth-of-type(6)');await page.waitForSelector('.why10s')
 assert.ok(page.url().endsWith('#why/5'))
 await noOverflow()
 // Kapcsolat a #center nézetből.
 await page.goto(url+'#center');await page.waitForSelector('#nextSteps')
 await page.click('summary:has-text("Mi alapján ajánlunk?")');await page.click('a[href^="#why/"]')
 await page.waitForSelector('.why10s')
 // Feltöltött fiktív profil: a gyakorlatajánló skálasorrendje megjelenik.
 await seed(page,url)
 await page.goto(url+'#why');await page.waitForSelector('.why10s-scales li')
 assert.ok(await page.locator('.why10s-scales li').count()>=1)
 // Krízisjelzés: a támogatási blokk megjelenik mindkét oldalon.
 const flagged={...seedFile,history:[{id:'phq9',time:1765000300000,d:{total:['Összpontszám',21,0,27]},h:'Fiktív',safety:false},...seedFile.history]}
 await page.goto(url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(flagged))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 for(const h of ['#start','#why']){
  await page.goto(url+h);await page.waitForSelector('.crisis')
  assert.ok((await page.locator('.crisis').innerText()).includes('116-123'))
 }
 assert.deepEqual(errors,[])
 console.log('OK: böngészős #start és #why – útvonalak, magyarázat, krízisblokk, 320 px')
}finally{await browser?.close();srv.close()}
