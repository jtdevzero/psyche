// Akadálymentesség: axe-core (WCAG 2.0/2.1/2.2 A és AA szabályai) a fő nézeteken, három témában, mobil és asztali szélességen.
// Az axe-core csak fejlesztői/CI eszköz (npm install --no-save axe-core), a kiszolgált oldalba nem kerül be.
// Helyben: AXE_CORE_PATH=/út/axe.min.js node tests/browser-axe-test.mjs. Ha az axe-core hiányzik, CI-ben hiba, egyébként kihagyás.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {createRequire} from 'node:module'
import {startServer,launch,root} from './lib-browser.mjs'
import {seed,T0} from './lib-routes.mjs'
let axePath=process.env.AXE_CORE_PATH
if(!axePath)try{axePath=createRequire(root+'x.js').resolve('axe-core/axe.min.js')}catch{}
if(!axePath||!existsSync(axePath)){
 if(process.env.CI){console.error('HIBA: az axe-core nincs telepítve (npm install --no-save axe-core)');process.exit(1)}
 console.log('KIHAGYVA: az axe-core nincs telepítve (npm install --no-save axe-core, vagy AXE_CORE_PATH)');process.exit(0)
}
const axeSrc=readFileSync(axePath,'utf8')
const TAGS=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
const routes=['today','capsule','home','library10','info/ysq','chapter9/ysq/ei','settings','portrait','more','quality','notes','lexicon','read/ysq','studio9','insight9','plan9','reports','sheet','growth','themes','result/'+T0,'overview/0/ysq','compare/ysq','intro','progress','search/alvas',
 'test/who5','review/who5','preview/who5','compare','history','map/0','profile/ysq','route','start','why','checkin','therapist',
 'chapter9/ysq/ei/deep','chapter9/ysq/ei/practice','chapter9/ysq/ed','chapter9/ess/total','chapter9/maia2/noticing','chapter9/uwes/total']
const srv=await startServer(),browser=await launch()
const bad=[];let runs=0
try{
 for(const [width,theme,hc] of [[390,'porcelain'],[390,'obsidian'],[390,'aurora'],[1280,'porcelain'],[1280,'obsidian'],[390,'porcelain','hc'],[390,'obsidian','hc']]){
  const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme==='obsidian'?'dark':'light',reducedMotion:'reduce'})
  await ctx.addInitScript(([t,h])=>{try{localStorage.setItem('psyche-theme7',t);if(h)localStorage.setItem('psyche-read51',JSON.stringify({fs:130,lh:1,hc:'on'}))}catch{}},[theme,hc])
  const page=await ctx.newPage()
  await seed(page,srv.url)
  for(const h of routes){
   await page.evaluate(x=>{location.hash=x},h)
   await page.waitForFunction(()=>!/betöltése/.test(document.querySelector('main')?.innerText||'')&&document.querySelector('main')?.innerText.trim().length>20,null,{timeout:10000})
   await page.waitForTimeout(250)
   await page.evaluate(axeSrc)
   const res=await page.evaluate(tags=>axe.run(document,{runOnly:{type:'tag',values:tags}}),TAGS)
   runs++
   for(const v of res.violations)bad.push(`${width}px ${theme}${hc?" HC":""} #${h}: ${v.id} (${v.impact}) × ${v.nodes.length} · ${v.nodes[0].html.slice(0,140)}`)
  }
  await ctx.close()
 }
 assert.deepEqual(bad,[],'axe-hibák:\n'+bad.join('\n'))
 console.log('OK: axe-core, '+runs+' nézet × téma × szélesség, WCAG 2.2 AA szabályok, 0 hiba')
}finally{await browser.close();srv.close()}
