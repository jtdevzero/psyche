// 10.52 · Frissítésértesítő böngészőben, két service worker-változattal: a sáv megjelenik, magától nem tölt újra,
// az elhallgatás megmarad, és az „Újratöltés” gomb után az új változat veszi át az irányítást. Csak fiktív adat.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,rmSync} from 'node:fs'
import {startServer,launch,root} from './lib-browser.mjs'
const tmp='tests/.sw-update-tmp.js',base=readFileSync(root+'sw.js','utf8')
writeFileSync(root+tmp,base)
const srv=await startServer({file:{'/sw.js':tmp}}),browser=await launch()
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)))
 await page.goto(srv.url+'#today');await page.waitForSelector('.welcome')
 await page.waitForFunction(()=>/Offline használatra kész/.test(document.querySelector('#offline').textContent),null,{timeout:30000})
 await page.reload();await page.waitForSelector('.welcome')
 await page.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:15000})
 assert.equal(await page.locator('#updateBar').count(),0,'első telepítés után nincs sáv')
 // új változat: más bájtok a sw.js-ben
 await page.evaluate(()=>{window.__mark=1})
 writeFileSync(root+tmp,base+'\n// második változat\n')
 await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()})
 await page.waitForSelector('#updateBar',{timeout:30000})
 assert.ok(await page.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting),'az új worker vár')
 await page.waitForTimeout(1500)
 assert.equal(await page.evaluate(()=>window.__mark),1,'a sáv magától nem tölt újra')
 assert.equal(await page.locator('#updateBar').getAttribute('role'),'status')
 const box=await page.locator('#updateBar button.btn').boundingBox();assert.ok(box.height>=44&&box.width>=44,'44 px-es célpont')
 // elhallgatás: a munkamenetben nem tér vissza
 await page.getByRole('button',{name:'Később'}).click()
 assert.equal(await page.locator('#updateBar').count(),0)
 await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()})
 await page.waitForTimeout(500);assert.equal(await page.locator('#updateBar').count(),0,'elhallgatva nem jön vissza')
 // új munkamenet-állapot: megjelenik, és a gomb után az új worker aktiválódik, az oldal újratöltődik
 await page.evaluate(()=>sessionStorage.removeItem('psyche-update-muted'))
 await page.reload();await page.waitForSelector('#updateBar',{timeout:30000})
 await page.evaluate(()=>{window.__mark=2})
 await Promise.all([page.waitForEvent('load'),page.getByRole('button',{name:'Újratöltés'}).click()])
 await page.waitForSelector('.welcome')
 assert.equal(await page.evaluate(()=>window.__mark),undefined,'a gomb után újratöltött')
 assert.ok(await page.evaluate(async()=>!(await navigator.serviceWorker.getRegistration()).waiting),'nincs váró worker')
 assert.equal(await page.locator('#updateBar').count(),0)
 assert.deepEqual(errors,[],errors.join(' | '))
 console.log('OK: frissítésértesítő – sáv új változatnál, nincs automatikus újratöltés, Később megmarad, Újratöltés után átvétel')
}finally{await browser.close();srv.close();rmSync(root+tmp,{force:true})}
