// Playwright: titkosított tároló, amelyben a jelenlegi definíciókkal nem egyező tétel és ismeretlen legfelső szintű mező van.
// Helyes jelszóval megnyílik, az export tartalmazza a félretett tételt és az új mezőt; hibás jelszónál letölthető a titkosított tároló.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {launch,startServer} from './lib-browser.mjs'
import {seal} from '../backup.mjs'
const pass='fiktiv-vault-jelszo-1234'
const state={favorites:['who5'],goals:[],notes:[{id:null,time:3,text:'FIKTÍV jegyzet'}],history:[],
 drafts:{who5:{a:{1:0},pos:0,updated:5},removedtest:{a:{1:0},pos:0,updated:6}},future:{x:[1,2,3]}}
const vault=await seal(state,pass)
const server=await startServer(),browser=await launch(),errors=[]
const page=await (await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})).newPage()
page.on('pageerror',e=>errors.push(String(e)))
await page.goto(server.url+'manifest.webmanifest')
await page.evaluate(async v=>{await new Promise((ok,no)=>{const req=indexedDB.open('psyche-v1',2);req.onupgradeneeded=()=>req.result.createObjectStore('local')
 req.onsuccess=()=>{const tx=req.result.transaction('local','readwrite'),os=tx.objectStore('local');os.put(v,'vault');os.put(1,'rev');tx.oncomplete=()=>{req.result.close();ok()};tx.onerror=()=>no(tx.error)};req.onerror=no})},vault)
await page.goto(server.url+'#settings');await page.reload();await page.waitForSelector('#unlock',{timeout:10000})
await page.fill('#secret','rossz-jelszo-1234');await page.click('#unlock button')
await page.waitForSelector('#vaultDl',{timeout:10000})
assert.match(await page.locator('#wrong').innerText(),/Nem sikerült a feloldás/)
const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#vaultDl')])
assert.deepEqual(JSON.parse(await readFile(await dl.path(),'utf8')),vault,'a letöltött tároló azonos a lemezen lévővel')
await page.fill('#secret',pass);await page.click('#unlock button')
await page.waitForSelector('#export',{timeout:10000})
const [ex]=await Promise.all([page.waitForEvent('download'),page.click('#export')])
const out=JSON.parse(await readFile(await ex.path(),'utf8'))
assert.deepEqual(out.future,state.future,'ismeretlen mező megmarad')
assert.equal(out.notes.length,1)
assert.ok(out.drafts.who5,'az érvényes piszkozat marad')
assert.ok(out.quarantine?.some(x=>x.kind==='draft'&&x.key==='removedtest'),'az ismeretlen kérdőív piszkozata félretéve')
assert.ok(!(await page.locator('main').innerText()).includes('removedtest'),'félretett tétel nem jelenik meg adatként')
assert.deepEqual(errors,[])
await browser.close();server.close()
console.log('OK: tűrő feloldás böngészőben, tároló letöltése, átvezetett mező, félretett tétel')
