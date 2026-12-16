// Markdown-fejezetek az olvasóban: három szint, tartalomjegyzék, régi útvonalak.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chapterIndex} from '../src/generated/chapters.mjs'
// a szöveg kérdőívenként külön modulban van: a teszt a várt szerkezetet a csomagokból olvassa
const chapters={}
for(const inst of new Set(Object.values(chapterIndex).map(c=>c.instrument)))Object.assign(chapters,(await import('../src/generated/ch-'+inst+'.mjs')).default)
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
let browser
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const ctx=await browser.newContext({viewport:{width:390,height:800}})
 const errors=[]
 const slugs=Object.keys(chapters)
 const worker=async k=>{
 const page=await ctx.newPage()
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon/i.test(m.text()))errors.push(m.text())})
 const open=async h=>{await page.goto(url+'#'+h);await page.reload();await page.waitForSelector(h.startsWith('chapter9/')?'#md10':'main h1',{timeout:8000});await page.waitForTimeout(150)}
 const visible=()=>page.locator('#md10 > section:not([hidden])').count()
 for(const slug of slugs.filter((_,n)=>n%4===k)){
  const [id,key]=slug.split('.'),ch=chapters[slug]
  await open('chapter9/'+id+'/'+key)
  await page.waitForSelector('#md10')
  const nR=ch.sections.filter(s=>s.level==='r').length,nD=ch.sections.filter(s=>s.level!=='x').length
  assert.equal(await visible(),nD+1,slug+': Részletesen szinten a szakaszok + források látszanak')
  await page.click('[data-depth10="0"]');assert.equal(await visible(),nR,slug+': Röviden')
  await page.click('[data-depth10="2"]');assert.equal(await visible(),ch.sections.length+1+(ch.related.length?1:0),slug+': Mélyebben')
  assert.equal(await page.locator('#toc10 button').count(),await visible(),slug+': a tartalomjegyzék a látható részeket sorolja fel')
  assert.match(await page.locator('#count10').innerText(),/szó · kb\. \d+ perc/)
  assert.ok(await page.locator('.layer10').count()>=5,slug+': réteg-jelölések')
  assert.ok(await page.locator('.dlg10').count()>=3,slug+': párbeszédek')
  assert.equal(await page.locator('#md10 script, #md10 img, #md10 [onerror]').count(),0)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),slug+': nincs vízszintes túlcsordulás')
  // régi útvonalak
  await open('chapter9/'+id+'/'+key+'/deep');assert.equal(await visible(),ch.sections.length+1+(ch.related.length?1:0),slug+': /deep útvonal')
  await open('chapter9/'+id+'/'+key+'/quick');assert.equal(await visible(),nR,slug+': /quick útvonal')
  await open('read/'+id+'/'+key);assert.ok(await page.locator('main').innerText().then(t=>t.length>300),slug+': a régi #read útvonal él')
 }
 }
 await Promise.all([0,1,2,3].map(worker))
 assert.deepEqual(errors,[],errors.join('; '))
 console.log('OK: '+Object.keys(chapters).length+' Markdown-fejezet három szinten, tartalomjegyzékkel, régi útvonalakkal')
}finally{await browser?.close();server.close()}
