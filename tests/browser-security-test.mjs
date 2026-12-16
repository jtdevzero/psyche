// Playwright: CSP él, importált/felhasználói szöveg nem fut le, a krízisblokk megjelenik.
// Futtatás a repó gyökeréből: node tests/browser-security-test.mjs
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const html=await readFile(root+'index.html','utf8')
assert.match(html,/http-equiv="Content-Security-Policy"/);assert.match(html,/default-src 'self'/)
assert.match(html,/object-src 'none'/);assert.match(html,/base-uri 'none'/);assert.match(html,/form-action 'none'/)
assert.match(html,/name="referrer" content="no-referrer"/)
assert.doesNotMatch(html,/script-src[^;]*unsafe-inline/,'a szkriptforrás nem engedhet inline kódot')
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const XSS=['<img src=x onerror="window.__pwn=1">','<script>window.__pwn=2</script>','"><svg onload="window.__pwn=3">','<a href="javascript:window.__pwn=4">x</a>']
let browser
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
 const errors=[],violations=[]
 page.on('pageerror',e=>errors.push(String(e)))
 await page.addInitScript(()=>{window.__v=[];document.addEventListener('securitypolicyviolation',e=>window.__v.push(e.violatedDirective))})
 await page.goto(url+'#settings');await page.waitForSelector('#inspect')
 // 1. a CSP ténylegesen blokkolja az inline szkriptet
 await page.evaluate(()=>{const s=document.createElement('script');s.textContent='window.__csp=1';document.head.append(s)})
 assert.equal(await page.evaluate(()=>window.__csp),undefined,'az inline szkript lefutott: a CSP nem él')
 assert.ok((await page.evaluate(()=>window.__v)).some(v=>v.startsWith('script-src')),'nincs script-src sértés jelentés')
 // 2. XSS-karakterláncok importált adatban
 const T=1700000000000
 const profile={version:1,drafts:{},favorites:[],goals:[],
  history:[{id:'phq9',time:T,h:XSS[0],d:{total:[XSS[1],22,0,27]},safety:false},{id:'audit',time:T+1,h:XSS[2],d:{total:[XSS[3],24,0,40]},safety:false},{id:'who5',time:T+2,h:'Minta',d:{total:['WHO-5',60,0,100]},safety:false}],
  notes:XSS.map((t,i)=>({id:null,time:T+10+i,text:t+' \n'+t}))}
 await page.setInputFiles('#backupFile',{name:'xss.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 const check=async(hash,sel)=>{
  await page.goto(url+'#'+hash);await page.reload();await page.waitForSelector(sel||'main',{timeout:8000});await page.waitForTimeout(250)
  assert.equal(await page.evaluate(()=>window.__pwn),undefined,hash+': XSS lefutott')
  assert.equal(await page.locator('main img[src="x"], main svg[onload], main [onerror], main script').count(),0,hash+': injektált elem a DOM-ban')
  assert.equal(await page.locator('main a[href^="javascript:"]').count(),0,hash+': javascript: hivatkozás')
 }
 for(const h of ['today','history','journal6','portrait','insight9','book7','summary6'])await check(h)
 // 3. krízisblokk a mentett eredményen (régi mentés is: csak d.total kell hozzá)
 await check('result/'+T,'.crisis')
 assert.ok((await page.locator('.crisis').first().innerText()).includes('116-123'))
 assert.ok((await page.locator('.crisis').first().innerText()).includes('112'))
 assert.match(await page.locator('.crisis').first().getAttribute('data-crisis'),/severe-mood/)
 await check('result/'+(T+1),'.crisis')
 assert.match(await page.locator('.crisis').first().getAttribute('data-crisis'),/substance/)
 await check('result/'+(T+2));assert.equal(await page.locator('.crisis').count(),0,'WHO-5-nél nem jelenhet meg krízisblokk')
 // 4. kérdés közben: PHQ-9 9. tétel > 0
 await page.goto(url+'#test/phq9');await page.waitForSelector('.option')
 for(let n=1;n<=8;n++){await page.locator('.option').first().click();await page.waitForTimeout(80)}
 assert.equal(await page.locator('.crisis').count(),0)
 await page.locator('.option').nth(1).click();await page.waitForTimeout(150)
 assert.ok(await page.locator('.crisis').count()>0,'a PHQ-9 9. tétel után nincs krízisblokk')
 assert.match(await page.locator('.crisis').first().getAttribute('data-crisis'),/self-harm/)
 assert.deepEqual(errors,[],'oldalhiba: '+errors.join('; '))
 console.log('OK: CSP él, XSS-próba 7 nézeten, krízisblokk eredménynézeten (PHQ-9 ≥ 20, AUDIT ≥ 20) és kérdés közben')
}finally{await browser?.close();server.close()}
