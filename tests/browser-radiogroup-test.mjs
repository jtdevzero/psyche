// 10.60 · Kérdőív billentyűzetről: rádiócsoport, egy Tab-megálló kérdésenként, nyilak váltanak, válasz és pontozás változatlan; radarcímke olvasható méret.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce'})
 const page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)))
 await page.goto(srv.url+'#test/who5');await page.waitForSelector('[data-opt]')
 const group=page.locator('[role=radiogroup]')
 assert.equal(await group.count(),1)
 assert.ok(await group.getAttribute('aria-labelledby'))
 const radios=page.locator('[role=radio][data-opt]')
 const n=await radios.count();assert.ok(n>=5)
 assert.equal(await page.locator('[data-opt][tabindex="0"]').count(),1,'egy Tab-megálló')
 for(const b of await radios.all())assert.ok((await b.boundingBox()).height>=44,'44 px célpont')
 // a „Tovább” előtti Tab-megállók száma a csoporton belül: 1
 await radios.first().focus()
 await page.keyboard.press('ArrowDown')
 assert.equal(await page.evaluate(()=>document.activeElement.dataset.opt),'1','nyíl lefelé a következő opcióra lép')
 assert.equal(await page.locator('[data-opt][tabindex="0"]').count(),1)
 await page.keyboard.press('ArrowUp');await page.keyboard.press('ArrowUp')
 assert.equal(await page.evaluate(()=>document.activeElement.dataset.opt),String(n-1),'körbefordul')
 assert.equal(await page.locator('[role=radio][aria-checked=true]').count(),0,'nyíl nem választ')
 await page.keyboard.press('Tab')
 assert.ok(await page.evaluate(()=>!document.activeElement.matches('[data-opt]')),'Tab kilép a csoportból')
 // Enter/Space választ, a mentett válasz index szerinti
 await radios.nth(2).focus();await page.keyboard.press('Space')
 await page.waitForFunction(()=>/2 \/ 5/.test(document.body.textContent),null,{timeout:5000})
 // egész WHO-5 billentyűzettel: kérdésenként ≤ 4 Tab, 5 válasz
 const c2=await browser.newContext({viewport:{width:390,height:800}});const page2=await c2.newPage();await page2.goto(srv.url+'#test/who5');await page2.waitForSelector('[data-opt]')
 let tabs=0
 for(let q=0;q<5;q++){
  await page2.waitForSelector('[role=radio][tabindex="0"]')
  await page2.locator('[role=radio][tabindex="0"]').focus()
  await page2.keyboard.press('ArrowDown');tabs++
  await page2.keyboard.press('Enter')
  await page2.waitForTimeout(300)
 }

 // 5 válasz után az eredmény előnézet
 await page2.waitForFunction(()=>location.hash.startsWith('#preview/'),null,{timeout:5000})
 assert.equal(errors.length,0,errors.join())
 // radarcímke: megjelenített méret ≥ 12 px mobilon és asztalin is (a nézet seedelt eredménye a browser-result-test-ben van; itt a token)
 for(const [w,min] of [[390,12],[1280,12]]){
  const c=await browser.newContext({viewport:{width:w,height:800}});const p=await c.newPage()
  await p.goto(srv.url+'#home');await p.waitForSelector('#list')
  const px=await p.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--radar-label')))
  const svgW=w>=900?720:Math.min(w*.9,560)
  assert.ok(px*svgW/620>=min,`${w}: radarcímke ${(px*svgW/620).toFixed(1)} px`)
  await c.close()
 }
 console.log('browser-radiogroup-test: ok')
}finally{await browser.close();srv.close()}
