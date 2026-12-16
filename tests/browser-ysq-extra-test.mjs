// YSQ kiegészítő mutató a böngészőben: az új mentésű eredmény mutatja, a régi nem; importálás és eredménynézet.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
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
import {ensureTest} from '../loader.mjs'
import {tests} from '../engine.mjs'
await ensureTest('ysq')
const t=tests.ysq,ans=f=>Object.fromEntries(t.items.map(i=>[i.n,f(i)]))
const mixed=t.evaluate(ans(i=>1+(i.n*7)%6)),low=t.evaluate(ans(()=>1))
const profile={version:1,drafts:{},notes:[],goals:[],favorites:[],history:[
 {time:2000,id:'ysq',h:mixed.h,d:mixed.d,safety:false,revision:1,ext:mixed.ext},
 {time:1000,id:'ysq',h:low.h,d:low.d,safety:false,revision:1}]}
let browser
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon/i.test(m.text()))errors.push(m.text())})
 await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#backupFile')
 await page.setInputFiles('#backupFile',{name:'ysq.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>/frissült|hozzáadva|visszaállít/i.test(document.querySelector('#msg')?.textContent||''))
 await page.goto(url+'#result/2000');await page.reload();await page.waitForSelector('main :is(h1,h2)')
 const body=await page.locator('main').innerText()
 assert.match(body,/Kiegészítő mutató: az 5–6-os válaszok/);assert.match(body,/nem határérték/);assert.match(body,/\d+ \/ \d+/)
 await page.goto(url+'#result/1000');await page.reload();await page.waitForSelector('main :is(h1,h2)')
 assert.doesNotMatch(await page.locator('main').innerText(),/Kiegészítő mutató: az 5–6-os/)
 assert.deepEqual(errors,[])
 console.log('YSQ kiegészítő mutató böngészőben: OK')
}finally{await browser?.close();server.close()}
