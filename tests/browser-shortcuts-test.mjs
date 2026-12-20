// 11.00 · WCAG 2.1.4 · az egykarakteres gyorsbillentyűk (/ keresés, 1–9 válasz, Backspace visszavonás) alapból működnek, a Beállításokban kikapcsolhatók
// (eszközszintű localStorage-kulcs, nem része a mentésnek); kikapcsolva egyik sem működik; a kapcsoló tartós. Csak fiktív adat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
const KEY='psyche-keys'
const hash=p=>p.evaluate(()=>location.hash)
const answered=p=>p.evaluate(()=>document.querySelectorAll('.option.chosen').length)
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
 // 1) alapból bekapcsolva: / keresés
 await page.goto(srv.url+'#today');await page.waitForSelector('main')
 await page.locator('body').click({position:{x:5,y:5}});await page.keyboard.press('/')
 await page.waitForFunction(()=>location.hash==='#search',null,{timeout:5000})
 // 1/b) bekapcsolva a kérdésnézetben az 1–9 és a Backspace is működik
 await page.goto(srv.url+'#test/who5');await page.waitForSelector('#optgroup .option')
 await page.evaluate(()=>{const a=document.querySelector('#auto');if(a&&a.checked){a.checked=false;a.dispatchEvent(new Event('change'))}}) // ne lépjen tovább magától
 await page.locator('body').click({position:{x:5,y:5}})
 await page.keyboard.press('3');await page.waitForFunction(()=>document.querySelectorAll('.option.chosen').length===1,null,{timeout:3000})
 await page.keyboard.press('Backspace');await page.waitForFunction(()=>document.querySelectorAll('.option.chosen').length===0,null,{timeout:3000})
 // 2) a Beállításokban a kapcsoló megvan, alapból bejelölt, 44 px-es sor; a kikapcsolás a kulcsot írja, a profilmentést nem
 await page.evaluate(()=>{location.hash='settings'});await page.waitForSelector('[data-rp-keys]')
 assert.equal(await page.locator('[data-rp-keys]').isChecked(),true,'alapból bekapcsolva')
 const box=await page.locator('.rp51-k').boundingBox();assert.ok(box.height>=44,'44 px-es sor: '+box.height)
 await page.locator('[data-rp-keys]').uncheck()
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),KEY),'off')
 const dump=await page.evaluate(()=>JSON.stringify(Object.keys(localStorage)));assert.ok(dump.includes(KEY))
 // 3) kikapcsolva: a / nem nyit keresést, az 1–9 nem válaszol, a Backspace nem von vissza
 await page.evaluate(()=>{location.hash='today'});await page.waitForSelector('.welcome')
 await page.locator('body').click({position:{x:5,y:5}});await page.keyboard.press('/');await page.waitForTimeout(400)
 assert.equal(await hash(page),'#today','kikapcsolva a / nem nyit keresést')
 await page.goto(srv.url+'#test/who5');await page.waitForSelector('#optgroup .option')
 await page.locator('body').click({position:{x:5,y:5}})
 await page.keyboard.press('3');await page.waitForTimeout(400);assert.equal(await answered(page),0,'kikapcsolva az 1–9 nem válaszol')
 await page.locator('#optgroup .option').nth(2).click()
 await page.waitForFunction(()=>document.querySelectorAll('.option.chosen').length===1)
 // a válasz kattintásra működik; a Backspace nem von vissza
 await page.locator('body').click({position:{x:5,y:5}});await page.keyboard.press('Backspace');await page.waitForTimeout(400)
 assert.equal(await answered(page),1,'kikapcsolva a Backspace nem von vissza')
 // 4) a kapcsoló tartós (újratöltés után is kikapcsolt), és a Beállításokban ez látszik; a gomb továbbra is működik
 await page.goto(srv.url+'#settings');await page.waitForSelector('[data-rp-keys]')
 assert.equal(await page.locator('[data-rp-keys]').isChecked(),false,'újratöltés után is kikapcsolt')
 // 5) újra bekapcsolva: a / ismét működik, és a kulcs törlődik
 await page.locator('[data-rp-keys]').check()
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),KEY),null)
 await page.evaluate(()=>{location.hash='today'});await page.waitForSelector('.welcome')
 await page.locator('body').click({position:{x:5,y:5}});await page.keyboard.press('/')
 await page.waitForFunction(()=>location.hash==='#search',null,{timeout:5000})
 // 6) szövegmezőben a / és a Backspace mindig a mezőé: a keresőmezőbe írható, a Backspace töröl, nincs preventDefault
 await page.waitForSelector('#q40');await page.fill('#q40','ab/c');await page.press('#q40','Backspace')
 assert.equal(await page.inputValue('#q40'),'ab/','szövegmezőben a Backspace töröl')
 // 7) a mentésben nincs nyoma a kapcsolónak
 await page.evaluate(k=>localStorage.setItem(k,'off'),KEY)
 await page.goto(srv.url+'#settings');await page.waitForSelector('#export')
 const exported=await page.evaluate(()=>new Promise(res=>{const o=URL.createObjectURL;URL.createObjectURL=b=>{b.text().then(res);return o.call(URL,b)};document.querySelector('#export').click()}))
 assert.ok(!/psyche-keys/.test(exported),'a kapcsoló nem része a mentésnek')
 console.log('OK: gyorsbillentyűk – alapból be, Beállításokban kikapcsolható (tartós, eszközszintű, nincs a mentésben), kikapcsolva / 1–9 Backspace nem működik, szövegmezőben a Backspace törlés')
}finally{await browser.close();srv.close()}
