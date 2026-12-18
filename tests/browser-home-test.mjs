// 10.93 · Kezdőlap: a verziószám csak a láblécben látszik, a másodlagos helyek összecsukva vannak (de elérhetők), nincs vízszintes túlcsordulás. Fiktív adat nélkül, friss profillal.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
try{
 for(const [w,h] of [[1280,900],[390,844]]){
  const ctx=await browser.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'}),page=await ctx.newPage()
  await page.goto(srv.url+'#today');await page.waitForSelector('.welcome')
  const main=await page.locator('main').innerText()
  assert.doesNotMatch(main,/PSYCHE 10\.\d/,w+' px: a verziószám nem szerepel a kezdőlap főrészében')
  assert.ok(await page.locator('footer').innerText().then(t=>/PSYCHE 10\.\d+/.test(t)),'a lábléc mutatja a verziót')
  if(await page.locator('#introSlot').count()){const wd=await page.evaluate(()=>[document.querySelector('#introSlot').getBoundingClientRect().width,document.querySelector('.welcome').getBoundingClientRect().width]);assert.ok(Math.abs(wd[0]-wd[1])<2,w+' px: a bevezető kártya a hero szélességében van')}
  const more=page.locator('.homeMore');assert.equal(await more.count(),1)
  assert.equal(await more.evaluate(e=>e.open),false,'alapból összecsukva')
  assert.ok(!await page.locator('.homeMore a').first().isVisible(),'összecsukva a hivatkozások nem látszanak')
  await more.locator('summary').click();assert.ok(await page.locator('.homeMore a[href="#library10"]').isVisible(),'kinyitva elérhető az Olvasó')
  assert.ok((await more.locator('summary').boundingBox()).height>=43.5,'44 px-es célpont')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' px: nincs vízszintes túlcsordulás')
  await ctx.close()
 }
 console.log('OK: kezdőlap – verziószám a láblécben, összecsukott másodlagos helyek, 44 px, nincs túlcsordulás')
}finally{await browser.close();await srv.close?.()}
