// 10.69 · Gyors kitöltés mobilon: a kérdés és az összes válaszgomb görgetés nélkül látszik 390×844 és 360×640 nézetben, 44 px-es célpontok, az eszközök alapból zárva, gyors végigkattintás.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
try{
 for(const [w,h] of [[390,844],[360,640]]){
  const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true,isMobile:true});const page=await ctx.newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.goto(srv.url+'#test/ysq');await page.waitForSelector('[data-opt]')
  assert.equal(await page.locator('#qtools[open]').count(),0,'az eszközök alapból zárva')
  assert.equal(await page.locator('#zen7').isVisible(),false,'a Fókusz az Eszközök alatt van')
  const fit=async label=>{
   const r=await page.evaluate(()=>{const q=document.querySelector('#prompt7').getBoundingClientRect(),o=[...document.querySelectorAll('[data-opt]')].map(x=>x.getBoundingClientRect()),nav=document.querySelector('#next').getBoundingClientRect();return {qTop:q.top,optBottom:Math.max(...o.map(x=>x.bottom)),minH:Math.min(...o.map(x=>x.height)),n:o.length,navMinH:nav.height,vh:innerHeight,sw:document.documentElement.scrollWidth,iw:innerWidth,scroll:document.documentElement.scrollHeight>innerHeight+1}})
   assert.ok(r.qTop>=0&&r.optBottom<=r.vh,`${w}×${h} ${label}: kérdés és válaszok görgetés nélkül (${JSON.stringify(r)})`)
   assert.ok(r.minH>=44&&r.navMinH>=44,`${w}×${h} ${label}: célpont ≥ 44 px (${r.minH})`)
   assert.ok(r.sw<=r.iw,'nincs vízszintes túlcsordulás')
   return r
  }
  const r0=await fit('első tétel');console.log(`${w}×${h}: kérdés teteje ${Math.round(r0.qTop)} px, válaszok alja ${Math.round(r0.optBottom)} px, legkisebb válasz ${Math.round(r0.minH)} px`)
  // gyors végigkattintás 40 tételen: elfér, és az 1–6 gombok y-koordinátája kérdéstől függetlenül azonos
  let minLen=1e9,maxLen=0,ref=null
  const N=40
  for(let q=1;q<=N;q++){
   await page.waitForFunction(n=>new RegExp('^'+n+' / ').test(document.querySelector('.qhead small').textContent)&&!document.querySelector('[data-opt]').disabled,q,{timeout:5000})
   const r=await fit(q+'. tétel')
   const m=await page.evaluate(()=>({len:document.querySelector('#prompt7').textContent.length,ys:[...document.querySelectorAll('[data-opt]')].map(x=>x.getBoundingClientRect().y),qh:document.querySelector('#prompt7').getBoundingClientRect().height,body:document.querySelector('.qbody').getBoundingClientRect().bottom,dockTop:document.querySelector('.qdock').getBoundingClientRect().top}))
   ref??=m.ys
   m.ys.forEach((y,j)=>assert.ok(Math.abs(y-ref[j])<=1,`${w}×${h} ${q}. tétel: a(z) ${j+1}. gomb y=${y}, referencia ${ref[j]}`))
   assert.ok(m.body<=m.dockTop+1,'a kérdés-terület nem nyúlik a gombok alá')
   const shot=process.env.SHOT
   if(shot&&m.len<minLen){minLen=m.len;await page.screenshot({path:`${shot}/short-${w}x${h}.png`})}
   if(shot&&m.len>maxLen){maxLen=m.len;await page.screenshot({path:`${shot}/long-${w}x${h}.png`})}
   minLen=Math.min(minLen,m.len);maxLen=Math.max(maxLen,m.len)
   await page.locator('[data-opt]').nth((q*2)%6).tap()
  }
  await page.waitForFunction(n=>new RegExp('^'+(n+1)+' / ').test(document.querySelector('.qhead small').textContent),N,{timeout:5000})
  console.log(`${w}×${h}: ${N} tétel, kérdéshossz ${minLen}–${maxLen} karakter, az 1–6 gomb y azonos ±1 px`)
  // Visszavonás a nav sorban, Eszközök nyitva marad lépéskor
  await page.locator('#undo4').tap();await page.waitForFunction(()=>/^40 \//.test(document.querySelector('.qhead small').textContent))
  await page.locator('#qtools>summary').tap();assert.equal(await page.locator('#qtools[open]').count(),1)
  assert.match(await page.locator('#jump>summary').textContent(),/Kérdések · 205 megválaszolatlan/,'39 válasz maradt a visszavonás után')
  for(const s of ['#zen7','#auto','#delay4','#mark','#reviewLink','#liveScores>summary','#jump>summary'])assert.ok(await page.locator(s).isVisible(),s+' látható az Eszközök alatt')
  for(const b of await page.locator('#qtools summary,#qtools button,#qtools a.tag,#qtools label').all()){const bb=await b.boundingBox();assert.ok(bb.height>=44-1,'eszköz célpont ≥ 44 px: '+await b.textContent()+' '+bb.height)}
  // nyitott panelnél a kérdés szövege a viewporton belül, nem takart, a gombok helye változatlan
  const op=await page.evaluate(()=>{const q=document.querySelector('#prompt7'),r=q.getBoundingClientRect(),b=document.querySelector('.qbody').getBoundingClientRect(),t=document.querySelector('#qtools').getBoundingClientRect(),y=document.querySelector('[data-opt]').getBoundingClientRect().y;const hit=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height,20)/2);return {top:r.top,bottom:r.bottom,bodyTop:b.top,bodyBottom:b.bottom,toolsBottom:t.bottom,y,vh:innerHeight,covered:!q.contains(hit)&&hit!==q,h:r.height}})
  assert.ok(op.top>=op.bodyTop-1&&op.top+Math.min(op.h,40)<=op.bodyBottom&&op.top>=op.toolsBottom-1&&op.bottom>0&&!op.covered,`${w}×${h} nyitott panel: a kérdés látszik (${JSON.stringify(op)})`)
  assert.ok(Math.abs(op.y-ref[0])<=1,'nyitott panelnél a gombok nem mozdulnak')
  await page.keyboard.press('Escape');assert.equal(await page.locator('#qtools[open]').count(),0,'Escape zár');assert.ok(await page.evaluate(()=>document.activeElement.matches('#qtools>summary')),'a fókusz a nyitógombra tér vissza')
  await page.locator('#qtools>summary').tap()
  assert.equal(await page.locator('[role=radiogroup]').count(),1);assert.equal(await page.locator('[data-opt][tabindex="0"]').count(),1)
  await page.screenshot({path:process.env.SHOT?`${process.env.SHOT}/tools-open-${w}x${h}.png`:undefined})
  assert.equal(errors.length,0,errors.join())
  await ctx.close()
 }
 console.log('browser-fastfill-test: ok')
}finally{await browser.close();srv.close()}
