// Az önálló PSYCHE.html (node bundle.mjs) betölt, és a szigorú CSP mellett sem ad konzolhibát.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {fileURLToPath,pathToFileURL} from 'node:url'
const file=fileURLToPath(new URL('../PSYCHE.html',import.meta.url))
let browser
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(pathToFileURL(file).href+'#today');await page.waitForSelector('.welcome',{timeout:8000})
 for(const h of ['home','library10','chapter9/ysq/ed','chapter9/bf/O'])await page.goto(pathToFileURL(file).href+'#'+h).then(()=>page.reload()).then(()=>page.waitForSelector('main h1,main h2',{timeout:8000}))
 await page.goto(pathToFileURL(file).href+'#therapist').then(()=>page.reload());await page.waitForSelector('#thSetup',{timeout:8000})
 assert.ok(await page.locator('#thPw').count(),'a terapeutamód az önálló fájlban is elindul, jelszó nélkül nem kapcsolható be')
 assert.deepEqual(errors.filter(e=>!/favicon|manifest|serviceWorker|service worker/i.test(e)),[],'hiba az önálló fájlban: '+errors.join(' | '))
 console.log('OK: önálló PSYCHE.html betölt, hash-alapú CSP mellett konzolhiba nélkül')
}finally{await browser?.close()}
