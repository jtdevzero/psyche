// Régi és jelenlegi hash-útvonalak regressziós tesztje: minden útvonal betölt üres és feltöltött profilnál is, konzolhiba és túlcsordulás nélkül.
// Az útvonal-lista teljességét az app.mjs route() függvényéből ellenőrzi: új nézet csak teszttel együtt kerülhet be.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {startServer,launch,root} from './lib-browser.mjs'
import {routes,dataRoutes,seed} from './lib-routes.mjs'
// 1. teljesség: a route() minden nézetneve szerepel a listában
const app=readFileSync(root+'app.mjs','utf8')
const body=app.slice(app.indexOf('const life=()=>lifeViews'),app.lastIndexOf('main.focus();scrollTo(0,0)'))
const views=new Set([...body.matchAll(/view==='([a-z0-9]+)'/g)].map(m=>m[1]))
for(const m of body.matchAll(/\[((?:'[a-z0-9]+',?)+)\]\.includes\(view\)/g))for(const v of m[1].matchAll(/'([a-z0-9]+)'/g))views.add(v[1])
assert.ok(views.size>=50,'a route() nézeteinek kiolvasása: '+views.size)
const tested=new Set([...routes,...dataRoutes].map(([h])=>h.split('/')[0]))
for(const v of views)assert.ok(tested.has(v),'az útvonal nincs a tests/lib-routes.mjs listájában: #'+v)
// a régi, verzió nélküli útvonalak: a #read, #chapter9 /deep és /quick változat és az ismeretlen útvonal (kezdőlap) is szerepel
for(const h of ['read/ysq/ei','chapter9/ysq/ei/deep','chapter9/ysq/ei/quick','nincs-ilyen-nezet'])assert.ok(routes.some(([x])=>x===h),h)
// 2. futtatás
const srv=await startServer(),browser=await launch()
let count=0
try{
 for(const withData of [false,true]){
  const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/MIME|manifest|favicon|serviceWorker|service worker/i.test(m.text()))errors.push(m.text())})
  if(withData)await seed(page,srv.url);else await page.goto(srv.url+'#today')
  await page.waitForSelector('main')
  const list=[...routes]
  if(withData)list.push(...dataRoutes)
  for(const [h,sel] of list){
   await page.evaluate(x=>{location.hash=x},h)
   await page.waitForFunction(()=>!/betöltése/.test(document.querySelector('main')?.innerText||''),null,{timeout:10000})
   if(sel)await page.waitForSelector(sel,{timeout:10000})
   else await page.waitForFunction(()=>document.querySelector('main').innerText.trim().length>20,null,{timeout:10000})
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),(withData?'adatokkal ':'üresen ')+'#'+h+': vízszintes túlcsordulás')
   assert.equal(await page.locator('main script, main [onerror]').count(),0,'#'+h)
   count++
  }
  assert.deepEqual(errors,[],(withData?'adatokkal: ':'üresen: ')+errors.join(' | '))
  await ctx.close()
 }
 console.log('OK: '+views.size+' nézet mind szerepel a listában, '+count+' útvonal-betöltés üres és feltöltött profilnál, régi útvonalakkal, konzolhiba nélkül')
}finally{await browser.close();srv.close()}
