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
 // a lusta betöltésű fejezetek az önálló fájlban előre beregisztráltak, a beállítások modul is működik
 await page.goto(pathToFileURL(file).href+'#chapter9/ysq/ed').then(()=>page.reload());await page.waitForSelector('#md10 section',{timeout:8000})
 assert.ok(await page.locator('#md10 h2').count()>5,'a fejezet szakaszai megjelennek az önálló fájlban')
 await page.goto(pathToFileURL(file).href+'#settings').then(()=>page.reload());await page.waitForSelector('#inspect',{timeout:8000})
 assert.ok(await page.locator('#export').count()&&await page.locator('#lock').count(),'a beállítások az önálló fájlban is teljesek')
 await page.goto(pathToFileURL(file).href+'#capsule').then(()=>page.reload());await page.waitForSelector('.cap11 #capForm',{timeout:8000}) // 11.00 · az időkapszula nézete az önálló fájlban is megnyílik
 await page.goto(pathToFileURL(file).href+'#reports').then(()=>page.reload());await page.waitForSelector('main h1,main h2',{timeout:8000})
 await page.goto(pathToFileURL(file).href+'#sheet').then(()=>page.reload());await page.waitForSelector('.sheet11 #sheetForm',{timeout:8000}) // 11.00 · a szakember-összefoglaló az önálló fájlban is betölt
 await page.goto(pathToFileURL(file).href+'#therapist').then(()=>page.reload());await page.waitForSelector('#thSetup',{timeout:8000})
 assert.ok(await page.locator('#thPw').count(),'a terapeutamód az önálló fájlban is elindul, jelszó nélkül nem kapcsolható be')
 // nyelv: a fordítások nincsenek beágyazva, ezért a fájl még en/de mentett nyelvnél is következetesen magyar, és a nyelvválasztó ezt érthetően jelzi
 await page.evaluate(()=>localStorage.setItem('psyche-lang','en'))
 await page.goto(pathToFileURL(file).href+'#settings').then(()=>page.reload());await page.waitForSelector('[data-lang]',{timeout:8000})
 assert.equal(await page.evaluate(()=>document.documentElement.lang),'hu','file: alatt a lang attribútum magyar marad')
 assert.ok(await page.locator('[data-lang="en"][disabled]').count()&&await page.locator('[data-lang="de"][disabled]').count(),'az en/de gomb letiltott az önálló fájlban')
 assert.ok(/csak magyarul/.test(await page.innerText('main')),'az önálló fájl jelzi, hogy csak magyar')
 await page.evaluate(()=>localStorage.removeItem('psyche-lang'))
 assert.deepEqual(errors.filter(e=>!/favicon|manifest|serviceWorker|service worker/i.test(e)),[],'hiba az önálló fájlban: '+errors.join(' | '))
 console.log('OK: önálló PSYCHE.html betölt, hash-alapú CSP mellett konzolhiba nélkül')
}finally{await browser?.close()}
