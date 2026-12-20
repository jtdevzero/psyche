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
  assert.ok(await page.locator('footer').innerText().then(t=>/PSYCHE \d+\.\d+/.test(t)),'a lábléc mutatja a verziót')
  if(await page.locator('#introSlot').count()){const wd=await page.evaluate(()=>[document.querySelector('#introSlot').getBoundingClientRect().width,document.querySelector('.welcome').getBoundingClientRect().width]);assert.ok(Math.abs(wd[0]-wd[1])<2,w+' px: a bevezető kártya a hero szélességében van')}
  const more=page.locator('.homeMore');assert.equal(await more.count(),1)
  assert.equal(await more.evaluate(e=>e.open),false,'alapból összecsukva')
  assert.ok(!await page.locator('.homeMore a').first().isVisible(),'összecsukva a hivatkozások nem látszanak')
  await more.locator('summary').click();assert.ok(await page.locator('.homeMore a[href="#library10"]').isVisible(),'kinyitva elérhető az Olvasó')
  assert.ok((await more.locator('summary').boundingBox()).height>=43.5,'44 px-es célpont')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' px: nincs vízszintes túlcsordulás')
  await ctx.close()
 }
 // 10.95 · az ajánlások egyetlen néven szerepelnek („Mi fér bele ma?”) a kezdőlapon és a Továbbiak tárgymutatóban is; a régi „Ajánlások” név nincs
 {const page=await (await browser.newContext({viewport:{width:1280,height:900}})).newPage()
  await page.goto(srv.url+'#today');await page.waitForSelector('.welcome');assert.ok(await page.locator('main a[href="#center"]').count()>=1,'a kezdőlapon elérhető')
  await page.goto(srv.url+'#more');await page.reload();await page.waitForSelector('main h1')
  assert.equal(await page.locator('main a[href="#center"]').count(),1,'a Továbbiak tárgymutatóban egyszer szerepel')
  assert.match(await page.locator('main a[href="#center"]').innerText(),/Mi fér bele ma\?/);assert.doesNotMatch(await page.locator('main').innerText(),/Ajánlások/)}
 console.log('OK: kezdőlap – verziószám a láblécben, összecsukott másodlagos helyek, 44 px, nincs túlcsordulás')
}finally{await browser.close();await srv.close?.()}
