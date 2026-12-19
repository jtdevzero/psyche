// 10.99 · offline: a service worker aktiválása után a loader által dinamikusan töltött content/*.mjs kérdőívek (sccs, pswq, rrs, ius12, ecrrs)
// hálózat nélkül is betöltődnek. Fiktív adat, nincs külső kérés.
import assert from 'node:assert/strict'
import {launch,startServer} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch(),url=srv.url
const errors=[]
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800},serviceWorkers:'allow'})
 const page=await ctx.newPage()
 page.on('pageerror',e=>errors.push(String(e)))
 await page.goto(url);await page.waitForSelector('main')
 await page.evaluate(()=>navigator.serviceWorker.ready)
 // a telepítés (cache.addAll) a ready előtt lezárul; a vezérlés átvételéhez újratöltünk
 await page.reload();await page.waitForSelector('main')
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:15000})
 const cached=await page.evaluate(async()=>{const out=[];for(const m of ['onkep','gondolkodas','kotodes-rs'])out.push(!!(await caches.match('./content/'+m+'.mjs')));return out})
 assert.deepEqual(cached,[true,true,true],'a modulok nincsenek a gyorsítótárban')
 await ctx.setOffline(true)
 for(const id of ['sccs','pswq','rrs','ius12','ecrrs']){
  await page.evaluate(h=>{location.hash=h},'#test/'+id)
  await page.waitForSelector('main input[type=radio], main fieldset, main .q',{timeout:10000}).catch(()=>{})
  const ok=await page.evaluate(async id=>{try{await import('./loader.mjs').then(m=>m.ensureTest(id));return true}catch(e){return String(e)}},id)
  assert.equal(ok,true,id+' offline nem töltődik: '+ok)
  assert.ok((await page.locator('main').innerText()).length>50,id+' üres oldal offline')
 }
 assert.deepEqual(errors,[],errors.join('\n'))
 console.log('OK: sccs, pswq, rrs, ius12, ecrrs offline betöltődik')
}finally{await browser.close();srv.close()}
