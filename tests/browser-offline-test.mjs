// Offline működés a lusta betöltés után: a magyar fejezetek az első telepítéskor, az angol és német szövegek a nyelvváltás után
// (háttér-előtöltéssel) kerülnek a service worker gyorsítótárába, és hálózat nélkül is megnyílnak.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {chapterIndex,chapterVersion} from '../src/generated/chapters.mjs'
const srv=await startServer(),browser=await launch()
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)))
 await page.goto(srv.url+'#today');await page.waitForSelector('.welcome')
 await page.evaluate(()=>navigator.serviceWorker.ready)
 await page.waitForFunction(()=>/Offline használatra kész/.test(document.querySelector('#offline').textContent),null,{timeout:30000})
 // 1. magyar fejezet offline (előre töltött csomag)
 await page.reload();await page.evaluate(()=>navigator.serviceWorker.ready)
 await ctx.setOffline(true)
 await page.goto(srv.url+'#chapter9/bf/O').catch(()=>{});await page.reload()
 await page.waitForSelector('#md10 section',{timeout:15000})
 const huTitle=await page.locator('main h1').first().innerText()
 assert.ok(await page.locator('#md10 h2').count()>5,'a magyar fejezet offline is megnyílik')
 await ctx.setOffline(false)
 // 2. nyelvváltás: a háttér-előtöltés egyszer lefut, és kitölti a gyorsítótárat
 await page.evaluate(()=>localStorage.setItem('psyche-lang','en'));await page.goto(srv.url+'#today');await page.reload()
 await page.waitForSelector('.welcome')
 await page.waitForFunction(v=>localStorage.getItem('psyche-lang-cache-en')===v,chapterVersion,{timeout:90000})
 const cached=await page.evaluate(async()=>{const out=[];for(const k of await caches.keys())for(const r of await (await caches.open(k)).keys())out.push(new URL(r.url).pathname);return out})
 const insts=[...new Set(Object.values(chapterIndex).map(c=>c.instrument))]
 for(const i of insts)assert.ok(cached.includes('/src/generated/ch-en-'+i+'.mjs'),'gyorsítótárban: ch-en-'+i)
 assert.ok(cached.includes('/content/i18n/en/ui.json'));assert.ok(cached.includes('/content/i18n/en/results.json'));assert.ok(cached.includes('/src/features/crisis-i18n.mjs'))
 assert.ok(!cached.some(p=>/ch-de-/.test(p)),'a német szöveg nincs letöltve, amíg nem kell')
 // 3. angol fejezet offline
 await ctx.setOffline(true)
 await page.goto(srv.url+'#chapter9/bf/O').catch(()=>{});await page.reload()
 await page.waitForSelector('#md10 section',{timeout:15000})
 const enTitle=await page.locator('main h1').first().innerText()
 assert.ok(enTitle&&enTitle!==huTitle||await page.locator('#md10 h2').first().innerText()!=='','az angol fejezet offline is megnyílik')
 const first=await page.locator('#md10 h2').first().innerText()
 assert.ok(/[a-z]/i.test(first)&&!/Röviden/.test(first),'angol szakaszcím offline: '+first)
 await ctx.setOffline(false)
 assert.deepEqual(errors,[],errors.join(' | '))
 console.log('OK: offline – magyar fejezet előre töltve, angol csomagok ('+insts.length+') nyelvváltás után gyorsítótárban, angol fejezet hálózat nélkül')
}finally{await browser.close();srv.close()}
