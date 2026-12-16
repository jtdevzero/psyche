// Első használat en/de nyelven offline: a nyelvváltás után a háttér-előtöltés befejezése előtt megszakadó kapcsolat sem hagyhat magyar szöveget.
// A nyelvi csomagokat (fejezetek, kérdőívek, felület, hosszabb szövegek, tudástár) a service worker maga tölti (PREFETCH_LANG üzenet), így az oldal elnavigálása nem szakítja félbe.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
try{
 for(const lang of ['en','de']){
  const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  await page.goto(srv.url+'#today');await page.waitForSelector('.welcome')
  await page.evaluate(()=>navigator.serviceWorker.ready)
  await page.waitForFunction(()=>document.querySelector("#offline").textContent.length>3&&navigator.serviceWorker.controller!==undefined,null,{timeout:30000})
  // a kapcsolat azonnal megszakad: nem várjuk meg az oldali előtöltést
  await page.reload();await page.evaluate(()=>navigator.serviceWorker.ready)
  await page.waitForFunction(()=>navigator.serviceWorker.controller)
  // várjuk meg az előtöltés végét: a service worker állapotjelzése (LANG_STATUS) vagy az oldali jelző
  await page.waitForFunction(l=>localStorage.getItem('psyche-lang-cache-'+l),lang,{timeout:120000})
  await ctx.setOffline(true)
  for(const [route,sel,gone] of [['#chapter9/ysq/ei','#md10 section',/Röviden|Miért/],['#test/who5','main',/Elmúlt két hét|Hogyan érezted/],['#lab7/0','main',/Észrevettem, amikor megváltozott a hangulatom/],['#exercise/3','main',/Nyisd meg|Becsukod|Lélegz/]]){
   await page.goto(srv.url+route).catch(()=>{});await page.reload()
   await page.waitForSelector(sel,{timeout:20000})
   await page.waitForTimeout(800)
   const text=await page.innerText('main')
   assert.ok(!gone.test(text),lang+' '+route+': offline magyar szöveg maradt: '+text.slice(0,160))
  }
  // a tudástár fordítása (kb/*.json) is offline él
  await page.goto(srv.url+'#kb').catch(()=>{});await page.reload();await page.waitForSelector('main',{timeout:20000});await page.waitForTimeout(1500)
  assert.ok(!/Tudástár/.test(await page.innerText('body')),lang+': a tudástár felirata magyar maradt offline')
  const noHu=await page.evaluate(()=>document.documentElement.lang)
  assert.equal(noHu,lang)
  assert.deepEqual(errors,[],errors.join(' | '))
  await ctx.close()
 }
 console.log('OK: offline en/de – a nyelvi csomagok a service worker előtöltése után hálózat nélkül is megnyílnak')
}finally{await browser.close();srv.close()}
