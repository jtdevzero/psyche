// Run from the repository root with Playwright installed for development.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {catalog} from './catalog.mjs'
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:content\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json'}
 try{const b=await readFile(file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}
 catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
let browser
try{
 browser=await chromium.launch({channel:'chrome'})
 const context=await browser.newContext({viewport:{width:360,height:780}})
 const page=await context.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 async function view(hash,selector){
  await page.goto(url+'#'+hash)
  await page.waitForSelector(selector,{timeout:5000})
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),hash)
 }
 await view('today','.welcome')
 await view('patterns','.summary50')
 assert.equal(await page.locator('.studio50 details').count(),25)
 await view('books','#bookCount')
 assert.equal(await page.locator('#bookList details').count(),184)
 await page.fill('.studio50 input[type=search]','Atomic Habits')
 await page.click('[data-bookmark50="atomszokasok"]')
 await view('paths','.studio50 summary')
 assert.equal(await page.locator('.studio50 details').count(),8)
 await page.locator('.studio50 summary').first().click()
 await page.locator('[data-step50]').first().check()
 await view('partners','#send50')
 await view('training','#ladder50')
 await page.fill('#ladder50 input:first-child','Kis lépés')
 await page.click('#ladder50 button')
 await page.check('[data-done50]')
 await view('focus','#add50')
 await page.fill('#add50 input','Mai cél')
 await page.click('#add50 button')
 await page.click('[data-close50]')
 await view('books/atomszokasok','#bookCount')
 assert.ok((await page.locator('[data-bookmark50="atomszokasok"]').innerText()).includes('Leveszem'))
 await page.click('[data-bookmark50="atomszokasok"]')
 await view('day','#logText')
 await page.fill('#logText','Napi teszt')
 await page.click('#keep')
 await page.waitForFunction(()=>document.querySelector('#kept')?.textContent.includes('Mentve'))
 await page.reload()
 await page.waitForFunction(()=>document.querySelector('#logText')?.value==='Napi teszt')
 await view('portrait','.portraitGrid')
 assert.equal(await page.locator('.portraitGrid article').count(),13)
 await view('practice/ysq','#practicePick')
 assert.equal(await page.locator('.practiceDays section').count(),7)
 await view('exercise/0','#record')
 await view('wheel','[data-meter]')
 await view('periods','#periodTable')
 for(const id of Object.keys(catalog))await view('info/'+id,'a[href="#test/'+id+'"]')
 await view('test/ysq','[data-opt]')
 for(let i=1;i<=2;i++){
  await page.waitForFunction(n=>document.querySelector('main small')?.textContent.includes('· '+n+' / 244'),i)
  await page.locator('[data-opt]').nth(1).click()
 }
 await page.waitForFunction(()=>document.querySelector('main small')?.textContent.includes('· 3 / 244'))
 await view('preview/ysq','#resume')
 await page.click('[data-scale="ed"] summary')
 await page.waitForSelector('.readBody .readIntro')
 assert.ok((await page.locator('.readBody').textContent()).includes('Honnan eredhet?'))
 assert.ok((await page.locator('.arithmetic').innerText()).includes('(2 + 2) ÷ 2 = 2'))
 await page.click('[data-chapter="2"]')
 await page.waitForFunction(()=>[...document.querySelectorAll('.chapter[open] summary')].some(s=>s.textContent==='Honnan eredhet?'))
 await view('read/maia2/noticing','[data-example="maia2.noticing"]')
 assert.equal(await page.locator('.bandGuide:visible .chapter').count(),5)
 assert.equal(await page.locator('.bandGuide .chapter[open]').count(),0)
 await view('read/bf/C','[data-example="bf.C"]')
 await page.click('[data-example="bf.C"] a')
 await page.waitForSelector('a[href="#read/bf/C"]')
 await view('read/bf','.readArticle')
 await page.click('[data-needle^="Milyen"]')
 await page.waitForSelector('.readArticle .chapter[open]')
 await view('test/who5','[data-opt]')
 for(let i=1;i<=5;i++){
  await page.waitForFunction(n=>document.querySelector('main small')?.textContent.includes('· '+n+' / 5'),i)
  await page.locator('[data-opt]').first().click()
 }
 await page.click('#finish')
 await page.click('.bookFold > summary')
 await page.waitForSelector('.bookFold .readBody[data-loaded]')
 await page.click('.bookFold [data-needle^="Gyakorlati"]')
 await page.waitForFunction(()=>document.activeElement?.textContent==='Gyakorlati lépések')
 await page.waitForSelector('#remind')
 await view('reports','#recent')
 await page.click('#recent')
 await page.check('#maskReport')
 assert.ok(await page.locator('#report .paper').count())
 await page.evaluate(async()=>{await navigator.serviceWorker.ready})
 await context.setOffline(true)
 await page.reload()
 await page.waitForSelector('#recent')
 await view('test/ysq','[data-opt]')
 assert.deepEqual(errors,[])
 console.log('OK: mobile pages, 59 questionnaires, log, scoring, masked report, offline mode')
}finally{await browser?.close();server.close()}
