// 10.82 · Kitöltés mobilon: közvetlen „Részpontok” gomb (egy érintés, a kérdés és a választás nem változik),
// az automatikus továbblépés nem ugrasztja a nézetet, a kérdés feje továbbra is látszik; 320–430 px, fiktív adat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch(),bad=[]
const SIZES=[[320,568],[360,780],[390,800],[430,932]]
try{
 for(const [w,h] of SIZES){
  const ctx=await browser.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',hasTouch:true}),page=await ctx.newPage()
  const tag=m=>`${w}×${h}: ${m}`
  await page.goto(srv.url+'#test/who5');await page.waitForSelector('#optgroup .option')
  await page.evaluate(()=>{const a=document.querySelector('#auto');if(a&&!a.checked){a.checked=true;a.dispatchEvent(new Event('change'))}})
  const btn=page.locator('#partsBtn')
  if(!await btn.isVisible())bad.push(tag('a Részpontok gomb nem látszik'))
  const box=await btn.boundingBox()
  if(!box||box.height<43.5)bad.push(tag('a Részpontok gomb < 44 px'))
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),true,tag('vízszintes görgetés'))
  // az első kérdés megválaszolása után (automatikus lépés) a feje látszik, a nézet nem ugrik
  await page.locator('#optgroup .option').nth(2).tap()
  await page.waitForFunction(()=>/^2 \//.test(document.querySelector('.qhead small').textContent),null,{timeout:5000})
  const head=await page.evaluate(()=>{const r=document.querySelector('.qhead').getBoundingClientRect();return {top:r.top,bottom:r.bottom,vh:innerHeight,y:scrollY}})
  if(head.top<0||head.bottom>head.vh)bad.push(tag(`a kérdés feje nem látszik lépés után (${JSON.stringify(head)})`))
  // egy érintés: részpontok nyitva, ugyanaz a kérdés és kiválasztás; újabb érintés bezárja
  const before=await page.evaluate(()=>({q:document.querySelector('.qhead small').textContent,chosen:[...document.querySelectorAll('.option.chosen')].length}))
  await btn.tap()
  await page.waitForFunction(()=>document.querySelector('#liveScores').open)
  assert.equal(await btn.getAttribute('aria-expanded'),'true')
  await page.waitForFunction(()=>document.querySelector('#liveScores div').textContent.trim().length>10,null,{timeout:5000}).catch(()=>{})
  const txt=await page.innerText('#liveScores div')
  if(!/Jókedv|Előzetes|Nincs még|befolyásol|Összes|érték/i.test(txt)||txt.length<10)bad.push(tag('a részpont panel üres: '+txt))
  const after=await page.evaluate(()=>({q:document.querySelector('.qhead small').textContent,chosen:[...document.querySelectorAll('.option.chosen')].length}))
  assert.deepEqual(after,before,tag('a kérdés vagy a választás megváltozott'))
  await btn.tap();await page.waitForFunction(()=>!document.querySelector('#liveScores').open)
  assert.equal(await btn.getAttribute('aria-expanded'),'false')
  await ctx.close()
 }
 // 200%-os szövegnagyítás (a böngésző betűméret-beállítását a gyökér betűmérettel közelítjük): nincs vízszintes görgetés, a válaszok és a gomb elérhetők
 {
  const ctx=await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce',hasTouch:true}),page=await ctx.newPage()
  await page.goto(srv.url+'#test/who5');await page.waitForSelector('#optgroup .option')
  await page.addStyleTag({content:'html{font-size:200% !important}'});await page.waitForTimeout(300)
  const z=await page.evaluate(()=>({over:document.documentElement.scrollWidth-document.documentElement.clientWidth,n:document.querySelectorAll('#optgroup .option').length,btnRight:document.querySelector('#partsBtn').getBoundingClientRect().right,vw:innerWidth}))
  if(z.over>1)bad.push('200 % nagyítás: vízszintes görgetés +'+z.over)
  if(z.btnRight>z.vw+1)bad.push('200 % nagyítás: a Részpontok gomb kilóg')
  await page.locator('#optgroup .option').last().scrollIntoViewIfNeeded()
  if(!await page.locator('#optgroup .option').last().isVisible())bad.push('200 % nagyítás: az utolsó válasz nem érhető el')
  await ctx.close()
 }
 assert.deepEqual(bad,[],'mobil kitöltés:\n'+bad.join('\n'))
 console.log('OK: mobil kitöltés – Részpontok gomb (egy érintés), stabil nézet, látható kérdésfej, '+SIZES.length+' méret')
}finally{await browser.close();await srv.close?.()}
