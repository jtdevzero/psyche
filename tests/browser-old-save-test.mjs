// Playwright: a régi tárolóelrendezések (psyche-v1 'profile' blob, lapos rekordok, titkosított 'vault') betöltése a valódi alkalmazásban.
// Nincs adatvesztés, a mentés után lapos rekordokra áll át, a régi 'profile' rekord eltűnik. Csak fiktív adat.
// Futtatás a repó gyökeréből: node tests/browser-old-save-test.mjs
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const fx=async n=>JSON.parse(await readFile(root+'tests/fixtures/old-saves/'+n,'utf8'))
const clone=x=>JSON.parse(JSON.stringify(x))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const expected=f=>{const e=clone({favorites:[],goals:[],...f});delete e.version;for(const r of e.history)r.revision=1;return {version:1,...e}}
let browser
const errors=[]
async function fresh(initScript){
 const page=await (await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})).newPage()
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('dialog',d=>d.accept())
 if(initScript)await page.addInitScript(initScript)
 // a tároló magolása a lapbetöltés előtt, ugyanazon az origin-en (a manifest nem indítja el az alkalmazást)
 await page.goto(url+'manifest.webmanifest')
 return page
}
const seed=(page,spec)=>page.evaluate(async({name,version,records})=>{
 await new Promise((ok,no)=>{
  const req=indexedDB.open(name,version)
  req.onupgradeneeded=()=>req.result.createObjectStore('local')
  req.onsuccess=()=>{
   const tx=req.result.transaction('local','readwrite'),os=tx.objectStore('local')
   for(const [k,v] of records)os.put(v,k)
   tx.oncomplete=()=>{req.result.close();ok()};tx.onerror=()=>no(tx.error)
  }
  req.onerror=()=>no(req.error)
 })
},spec)
const dump=page=>page.evaluate(()=>new Promise((ok,no)=>{
 const req=indexedDB.open('psyche-v1')
 req.onsuccess=()=>{
  const db=req.result,out={version:db.version,keys:[],values:{}}
  const c=db.transaction('local').objectStore('local').openCursor()
  c.onsuccess=()=>{const x=c.result;if(x){out.keys.push(x.key);out.values[x.key]=x.value;x.continue()}else{db.close();ok(out)}}
 }
 req.onerror=()=>no(req.error)
}))
async function exported(page){
 await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#export',{timeout:10000})
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
 return JSON.parse(await readFile(await dl.path(),'utf8'))
}
async function mergeNote(page,text,T){
 const extra={version:1,drafts:{},favorites:[],goals:[],history:[],notes:[{id:null,time:T,text}]}
 await page.setInputFiles('#backupFile',{name:'extra.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(extra))})
 await page.click('#inspect');await page.waitForSelector('#apply:not([hidden])');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 await page.waitForTimeout(300)
}
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const NEWT=1800000000000
 // 1. psyche-v1 (1-es adatbázisverzió), egyetlen 'profile' blob (a 4.0 előtti elrendezés), régi téma-kulcs
 {
  const f=await fx('v-2.1.json'),blob=clone(f);delete blob.version
  const page=await fresh(()=>{try{localStorage.setItem('psyche-mode','true')}catch{}})
  await seed(page,{name:'psyche-v1',version:1,records:[['profile',blob]]})
  await page.goto(url+'#journal6');await page.waitForSelector('main h1',{timeout:10000})
  assert.equal(await page.evaluate(()=>document.body.dataset.theme),'obsidian','a régi psyche-mode kulcs nem képeződik le témára')
  assert.deepEqual(await exported(page),expected(f),'blob: a betöltött profil eltér a régi mentéstől')
  const before=await dump(page);assert.deepEqual(before.keys,['profile']);assert.equal(before.version,2,'az adatbázis nem frissült 2-es verzióra')
  await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#backupFile')
  await mergeNote(page,'FIKTÍV-ÚJ-JEGYZET',NEWT)
  const after=await dump(page)
  assert.ok(!after.keys.includes('profile'),'a régi profile-rekord megmaradt a mentés után')
  assert.ok(after.keys.includes('rev')&&after.keys.some(k=>k.startsWith('history/'))&&after.keys.some(k=>k.startsWith('notes/')))
  const want=expected(f);want.notes.unshift({id:null,time:NEWT,text:'FIKTÍV-ÚJ-JEGYZET'})
  assert.deepEqual(await exported(page),want,'blob: mentés és újratöltés után adat veszett el')
  console.log('OK blob → lapos rekordok:',after.keys.length,'rekord')
  await page.context().close()
 }
 // 2. lapos rekordok (4.0 utáni elrendezés), a legújabb fixture-rel, rev-vel
 {
  const f=await fx('v-10.8.json'),recs=[['rev',7]]
  for(const [k,v] of Object.entries(f.drafts))recs.push(['draft/'+k,v])
  for(const k of ['history','notes','goals'])for(const x of f[k])recs.push([k+'/'+x.time,x])
  for(const k of ['favorites','log','studio'])recs.push(['field/'+k,f[k]])
  const page=await fresh()
  await seed(page,{name:'psyche-v1',version:2,records:recs})
  const got=await exported(page)
  assert.deepEqual(got,expected(f),'lapos: a betöltött profil eltér')
  assert.ok(got.history.some(r=>r.id==='ysq'&&r.ext),'a YSQ-kiegészítő mutató elveszett')
  await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#backupFile')
  await mergeNote(page,'FIKTÍV-ÚJ-LAPOS',NEWT)
  const after=await dump(page);assert.equal(after.values.rev,8,'a rev nem nőtt')
  const want=expected(f);want.notes.unshift({id:null,time:NEWT,text:'FIKTÍV-ÚJ-LAPOS'})
  assert.deepEqual(await exported(page),want,'lapos: mentés után adat veszett el')
  console.log('OK lapos rekordok → új mentés, rev 7 → 8')
  await page.context().close()
 }
 // 3. titkosított 'vault' rekord a régi (4.4-es) psyche-aes-v1 fájlból
 {
  const f=await fx('v-4.4.json'),locked=await fx('locked-v4.4.json')
  const page=await fresh()
  await seed(page,{name:'psyche-v1',version:2,records:[['vault',locked],['rev',3]]})
  await page.goto(url+'#settings');await page.reload();await page.waitForSelector('#unlock',{timeout:10000})
  assert.ok(!(await page.locator('main').innerText()).includes('FIKTÍV'),'zárolt profilnál adat látszik')
  await page.fill('#secret','rossz-jelszo-1234');await page.click('#unlock button')
  await page.waitForFunction(()=>document.querySelector('#wrong').textContent.length>0)
  await page.fill('#secret','fiktiv-regi-jelszo-1234');await page.click('#unlock button')
  await page.waitForSelector('#export',{timeout:10000})
  const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
  assert.deepEqual(JSON.parse(await readFile(await dl.path(),'utf8')),expected(f),'vault: a feloldott profil eltér')
  console.log('OK titkosított vault feloldása')
  await page.context().close()
 }
 assert.deepEqual(errors,[],'oldalhiba: '+errors.join('; '))
}finally{await browser?.close();server.close()}
