// 10.90 · Visszakövethető mintázat: a „Mi alapján?” a küszöböt, a mért értéket és a mérés dátumát mutatja; a tematikus kapcsolat jelzése kimondott.
// Fiktív adat; a jelzés nem diagnózis, és a szöveg nem állít statisztikai összefüggést.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {seedFile,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
try{
 const page=await(await browser.newContext({viewport:{width:390,height:900}})).newPage()
 const file={...seedFile,history:[...seedFile.history,{id:'ecr',time:T0+3e5,d:{anx:['Szorongás',5.2,1,7],avd:['Elkerülés',2.1,1,7]},h:'Fiktív',safety:false}]}
 await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 await page.goto(srv.url+'#patterns');await page.waitForSelector('.studio50')
 const art=page.locator('.scene43',{hasText:'Szorongó kötődési minta'})
 assert.equal(await art.count(),1,'a szorongó kötődési minta jelez a fiktív adaton')
 await art.locator('details > summary').first().click()
 const txt=await art.locator('details').first().innerText()
 assert.match(txt,/Mért érték · Szorongás: 5,2 \(1–7\) · \d{4}\. ?\d{2}\. ?\d{2}\./,'érték, tartomány és dátum látszik: '+txt)
 assert.match(txt,/Mért érték · Szorongás: 56 \(0–100\)/,'a második forrás mért értéke is látszik')
 assert.match(txt,/nem diagnózist és nem okot/)
 assert.match(await page.locator('.studio50').innerText(),/tematikus[^.]*nem bizonyított statisztikai összefüggést/,'a tematikus kapcsolat jelzése')
 await page.goto(srv.url+'#network/0');await page.waitForSelector('#graph7',{timeout:10000})
 assert.match(await page.locator('main').innerText(),/tematikus[^.]*nem bizonyított statisztikai összefüggést/,'a kapcsolati hálón is kimondott a jelzés')
 console.log('OK: visszakövethető mintázat – küszöb, mért érték, dátum, tematikus kapcsolat jelzése')
}finally{await browser.close();await srv.close?.()}
