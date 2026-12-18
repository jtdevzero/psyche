// 10.98 · Vizuális egység: a .panel és a .pane/.card ugyanazt a sugarat és árnyékot használja (két téma, mobil és asztali szélesség),
// a hálónézet nagyító gombjai 44 px szélesek, és a főnézeteken nincs vízszintes túlcsordulás 390 px-en.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {seed,T0} from './lib-routes.mjs'
const views=['portrait','profile/ysq','history','notes','progress','timeline','series','patterns','network/0','model','reports','settings','library10','lexicon','chapter9/ysq/ed','result/'+T0,'route','more','search']
const srv=await startServer(),browser=await launch()
try{
 for(const [w,theme] of [[390,'porcelain'],[390,'obsidian'],[1280,'porcelain'],[1280,'obsidian']]){
  const ctx=await browser.newContext({viewport:{width:w,height:900},colorScheme:theme==='obsidian'?'dark':'light',reducedMotion:'reduce'})
  await ctx.addInitScript(t=>{try{localStorage.setItem('psyche-theme7',t)}catch{}},theme)
  const page=await ctx.newPage();await seed(page,srv.url)
  const tag=w+' px '+theme
  for(const h of views){
   await page.evaluate(x=>{location.hash=x},h)
   await page.waitForFunction(()=>!/betöltése/.test(document.querySelector('main')?.innerText||'')&&document.querySelector('main')?.innerText.trim().length>20,null,{timeout:15000})
   await page.waitForTimeout(200)
   const r=await page.evaluate(()=>{
    const st=e=>{const s=getComputedStyle(e);return s.borderTopLeftRadius+'|'+s.boxShadow}
    const sets={};for(const e of document.querySelectorAll('main .pane,main .panel,main .card:not(a)')){if(!e.getClientRects().length)continue;sets[e.className.split(' ')[0]]=st(e)}
    return {sets,over:document.documentElement.scrollWidth-innerWidth}
   })
   assert.ok(r.over<=1,tag+' #'+h+': vízszintes túlcsordulás '+r.over+' px')
   const vals=new Set(Object.values(r.sets));assert.ok(vals.size<=1,tag+' #'+h+': a kártyaszintek sugara/árnyéka eltér: '+JSON.stringify(r.sets))
  }
  await page.evaluate(()=>{location.hash='network/0'});await page.waitForSelector('#minus7')
  for(const id of ['minus7','plus7']){const b=await page.locator('#'+id).boundingBox();assert.ok(b.width>=43.5&&b.height>=43.5,tag+' #'+id+' célpont '+b.width+'×'+b.height)}
  await ctx.close()
 }
 console.log('OK: vizuális egység – egységes kártyasugár és -árnyék, 44 px-es nagyítógombok, nincs túlcsordulás ('+views.length+' nézet × 4)')
}finally{await browser.close();await srv.close?.()}
