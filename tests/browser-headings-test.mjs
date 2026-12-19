// Címsorhierarchia: minden nézeten pontosan egy h1, és a szintek nem ugranak (h1→h3 tilos; felfelé szabad az ugrás).
// Futtatás: node tests/browser-headings-test.mjs [--report]  (--report: csak kiír, nem bukik)
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {routes,dataRoutes,seed} from './lib-routes.mjs'
const REPORT=process.argv.includes('--report')
const srv=await startServer(),browser=await launch()
const bad=[]
try{
 for(const width of [390,1280]){
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'})
  const page=await ctx.newPage()
  await seed(page,srv.url)
  const all=[...routes,...dataRoutes].filter(r=>!/^(nincs-ilyen|result\/123)/.test(r[0]))
  for(const [h] of all){
   await page.evaluate(x=>{location.hash=x},h)
   await page.waitForFunction(()=>!/betöltése/.test(document.querySelector('main')?.innerText||'')&&document.querySelector('main')?.innerText.trim().length>20,null,{timeout:10000}).catch(()=>{})
   await page.waitForTimeout(200)
   const hs=await page.evaluate(()=>[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(e=>e.getClientRects().length||e.closest('details')).map(e=>[+(e.getAttribute('aria-level')||e.tagName[1]),e.textContent.trim().slice(0,40)]))
   const h1=hs.filter(x=>x[0]===1).length
   if(h1!==1)bad.push(`${width}px #${h}: ${h1} db h1`)
   let prev=0
   for(const [l,t] of hs){if(prev&&l>prev+1){bad.push(`${width}px #${h}: h${prev}→h${l} („${t}")`);}prev=l}
  }
  await ctx.close()
 }
}finally{await browser.close();srv.close()}
const uniq=[...new Set(bad)]
if(REPORT){console.log(uniq.join('\n')||'nincs hiba');console.log(uniq.length+' találat');process.exit(0)}
assert.deepEqual(uniq,[],'címsor-hibák:\n'+uniq.join('\n'))
console.log('OK: címsorhierarchia, '+(routes.length+dataRoutes.length)+' nézet × 2 szélesség, egy h1, nincs szintugrás')
