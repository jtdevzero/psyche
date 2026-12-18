// 10.94 · Portré és kapcsolati háló: a mért kérdőív mellett a mérés dátuma látszik, egy mérésből nincs változásállítás, a mérés törlése után a portré frissül, a háló szöveges változata elérhető. Fiktív adat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {seed,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
try{
 const page=await (await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce'})).newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)))
 await seed(page,srv.url)
 await page.goto(srv.url+'#portrait/1');await page.reload();await page.waitForSelector('.atlas6')
 const chip=page.locator('.atlas6 a[href="#result/'+(T0+2e5)+'"]');assert.equal(await chip.count(),1,'a kötődés-mérés a kapcsolatok területen')
 assert.match(await chip.innerText(),/\d{4}/,'a mérés dátuma (év) látszik a jelölésen')
 assert.match(await page.locator('.atlas6').innerText(),/Egy mérésből nem számolunk változást/)
 // a hálónak szöveges változata van
 await page.goto(srv.url+'#network/1');await page.reload();await page.waitForSelector('#graph7')
 assert.ok(await page.getByRole('list',{name:/szöveges változata/}).count()>=1,'a háló szöveges változata listaként elérhető')
 assert.match(await page.locator('main').innerText(),/nem bizonyított statisztikai összefüggést/)
 assert.doesNotMatch(await page.locator('main').innerText(),/okozza|miatt alakul ki/,'nincs ok-okozati állítás')
 // törlés után a portré frissül
 await page.goto(srv.url+'#result/'+(T0+2e5));await page.reload();await page.waitForSelector('#deleteScore')
 page.once('dialog',d=>d.accept());await page.click('#deleteScore');await page.waitForFunction(()=>location.hash==='#history')
 await page.waitForTimeout(2500) // a törlés mentése nem várja meg a nézetváltást; a lassú CI-gépen a tárolóírás később ér véget
 let left=1 // a mentés aszinkron: lassú gépen a törlés írása később ér véget, ezért néhányszor újratöltünk
 for(let i=0;i<8&&left;i++){await page.goto(srv.url+'#portrait/1');await page.reload();await page.waitForSelector('.atlas6');left=await page.locator('.atlas6 a[href="#result/'+(T0+2e5)+'"]').count();if(left)await page.waitForTimeout(750)}
 assert.equal(left,0,'a törölt mérés eltűnik a portréról')
 assert.deepEqual(errors,[])
 console.log('OK: portré és háló – dátum, egy mérésből nincs változás, törlés frissíti, szöveges változat')
}finally{await browser.close();await srv.close?.()}
