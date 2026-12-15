// Eredmény- és részeredmény-nézet: nagy ábrák, nincs vízszintes túlcsordulás, a sorok megnyitják a magyarázatot.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json'}
 try{const b=await readFile(file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
// Fiktív adatok.
const ysq={};for(const [i,k] of ['ed','ab','ma','si','ds','su','fa','di','vh','em','et','is','sb','ss','as','ei','us','np','pu'].entries())ysq[k]=['Skála '+k,1.5+(i%5)*.8,1,6]
const bf=Object.fromEntries(['O','C','E','A','N'].map((k,i)=>[k,['Vonás '+k,20+i*6,12,60]]))
const history=[
 {id:'ysq',time:1765000000000,d:ysq,h:'Fiktív',safety:false},
 {id:'bf',time:1765000100000,d:bf,h:'Fiktív',safety:false},
 {id:'kotodes',time:1765000200000,d:{anx:['Szorongás',56,0,100],avo:['Elkerülés',24,0,100]},h:'Fiktív',safety:false}
]
const draft={a:Object.fromEntries(Array.from({length:110},(_,i)=>[String(i+1),(i*7)%6])),pos:110}
const file={version:1,drafts:{ysq:draft},history,notes:[],goals:[],favorites:[],studio:{books:[],steps:[],focus:[],ladder:[]}}
let browser
try{
 browser=await chromium.launch({channel:'chrome'})
 for(const [width,scheme] of [[320,'dark'],[1280,'light']]){
  const page=await (await browser.newContext({viewport:{width,height:800},colorScheme:scheme})).newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.goto(url+'#settings');await page.waitForSelector('#inspect')
  await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
  await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
  await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
  const open=async(hash,sel)=>{await page.goto(url+'#'+hash);await page.waitForSelector(sel,{timeout:5000});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),width+' '+hash+': túlcsordulás')}
  await open('result/1765000000000','.ysqboard10')
  assert.equal(await page.locator('.ysqboard10 .domain10').count(),5)
  assert.equal(await page.locator('.ysqboard10 button.lolli10').count(),19)
  const box=await page.locator('.ysqboard10 button.lolli10').first().boundingBox()
  assert.ok(box.height>=44,'érintési célpont')
  await page.locator('.ysqboard10 button.lolli10').first().click()
  assert.ok(await page.locator('details[data-scale="ed"][open]').count()===1,'a sor megnyitja a magyarázatot')
  await open('result/1765000100000','.radar10 svg')
  assert.ok(await page.locator('.radar10 table.sr').count()===1,'szöveges alternatíva')
  await open('result/1765000200000','.attach10 svg')
  await open('preview/ysq','.foldgrid10')
  assert.ok(await page.locator('.foldgrid10 details[data-scale]').count()>=5)
  if(width>=900){
   const cols=await page.locator('.foldgrid10').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)
   assert.equal(cols,2,'asztalon két oszlop')
   await page.locator('.foldgrid10 details[data-scale] summary').first().click()
   const open=await page.locator('.foldgrid10 details[open]').first().boundingBox(),grid=await page.locator('.foldgrid10').boundingBox()
   assert.ok(open.width>grid.width*.9,'a kinyitott kártya teljes szélességű')
  }
  assert.deepEqual(errors,[])
  await page.context().close()
 }
 console.log('OK: eredménynézetek 320 és 1280 px')
}finally{await browser?.close();server.close()}
