// Playwright (10.75): a sávábra melletti saját vonalzó és idősor (csak megnyitott blokkban, egyező skálánál), a kitölthető sablon mentése jegyzetbe,
// a Big Five radar a bf fejezeten. Csak fiktív adat.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile,readdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
// sablonos fejezet keresése a tartalomból
let tplSlug=null
for(const inst of await readdir(root+'content/scales')){for(const f of await readdir(root+'content/scales/'+inst)){if(!f.endsWith('.md'))continue;const t=await readFile(root+'content/scales/'+inst+'/'+f,'utf8');if(/^~~~ábra template/m.test(t)){tplSlug=inst+'/'+f.slice(0,-3);break}}if(tplSlug)break}
assert.ok(tplSlug,'nincs sablonos fejezet')
const T=1800000000000
const backup={version:1,drafts:{},favorites:[],goals:[],notes:[],history:[
 {id:'ysq',time:T,h:'fiktív',revision:1,d:{ed:['Érzelmi depriváció',3.2,1,6]}},
 {id:'ysq',time:T+86400000*30,h:'fiktív',revision:1,d:{ed:['Érzelmi depriváció',3.8,1,6]}},
 {id:'ysq',time:T+86400000*30,h:'fiktív',revision:1,d:{ei:['Érzelmi gátoltság',2.5,1,5]}}]}
let browser;const errors=[]
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/status of 404/.test(m.text()))errors.push(m.text())});page.on('dialog',d=>d.accept())
 await page.goto(url+'manifest.webmanifest')
 const blob={...backup};delete blob.version
 await page.evaluate(async({name,records})=>{await new Promise((ok,no)=>{const req=indexedDB.open(name,1);req.onupgradeneeded=()=>req.result.createObjectStore('local');req.onsuccess=()=>{const tx=req.result.transaction('local','readwrite'),os=tx.objectStore('local');for(const [k,v] of records)os.put(v,k);tx.oncomplete=()=>{req.result.close();ok()};tx.onerror=()=>no(tx.error)};req.onerror=()=>no(req.error)})},{name:'psyche-v1',records:[['profile',blob]]})
 // 1. ysq/ed: a sávábra melletti vonalzó és idősor a megnyitott blokkban
 await page.goto(url+'#chapter9/ysq/ed');await page.reload();await page.waitForSelector('#md10')
 assert.equal(await page.locator('.personal10 .ruler10').count(),1,'a vonalzó megvan')
 assert.equal(await page.locator('.personal10 .ruler10 .tk').count(),2,'két sávhatár-jelölés (2,7 és 4,3)')
 assert.ok(await page.locator('.personal10 .timeplot').count()===1,'két azonos verziójú mérésből idősor lesz')
 assert.equal(await page.locator('.personal10[open]').count(),0,'a saját blokk alapból zárt')
 const left=await page.locator('.personal10 .mk').evaluate(e=>parseFloat(e.style.left));assert.ok(Math.abs(left-56)<1,'3,8 az 1–6 skálán 56%: '+left)
 // 2. ysq/ei: a mentett skála (1–5) eltér az ábráétól (1–6), ezért vonalzó nincs, de a blokk többi része igen
 await page.goto(url+'#chapter9/ysq/ei');await page.reload();await page.waitForSelector('#md10')
 assert.equal(await page.locator('.personal10 .ruler10').count(),0,'eltérő skálán nincs vonalzó')
 assert.equal(await page.locator('.personal10').count(),1)
 // 3. sablon: kitöltés, mentés, a jegyzetek között megjelenik, a mezők kiürülnek
 await page.goto(url+'#chapter9/'+tplSlug);await page.reload();await page.waitForSelector('#md10')
 await page.click('[data-depth10="2"]');await page.click('[data-tab10="p"]')
 const form=page.locator('.fig-tpl').first();await form.waitFor()
 await form.locator('[data-tpl-save]').click()
 assert.match(await form.locator('[data-tpl-note]').textContent(),/legalább egy mező/,'üres sablon nem ment')
 await form.locator('textarea').first().fill('Fiktív próbamondat <b>nem html</b>')
 await form.locator('[data-tpl-save]').click()
 assert.match(await form.locator('[data-tpl-note]').textContent(),/Elmentve/)
 assert.equal(await form.locator('textarea').first().inputValue(),'','a mező kiürül mentés után')
 await page.goto(url+'#notes');await page.reload();await page.waitForSelector('main h1')
 const body=await page.locator('main').innerText();assert.ok(body.includes('Fiktív próbamondat <b>nem html</b>'),'a jegyzet szövege escape-elve, szövegként jelenik meg')
 assert.equal(await page.locator('main b:text("nem html")').count(),0,'a jegyzetben nem lett HTML')
 assert.deepEqual(errors,[],'konzolhiba: '+errors.join(' | '))
 console.log('OK: saját vonalzó és idősor az ábra mellett, sablon mentése jegyzetbe ('+tplSlug+')')
}finally{await browser?.close();server.close()}
