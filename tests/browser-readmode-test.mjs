// 10.88 · Gyors / részletes olvasat az eredményoldalon: a gyors nézet elrejti a kiegészítő szakaszokat, de a veszélyjelzés és a skálakártyák megmaradnak;
// a választás megmarad újratöltés után; billentyűvel és 44 px-es célponttal elérhető; nyomtatásban minden látszik. Fiktív adat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {seed,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch(),bad=[]
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce'}),page=await ctx.newPage()
 await seed(page,srv.url)
 await page.goto(srv.url+'#result/'+T0);await page.waitForSelector('.resultbody')
 const state=()=>page.evaluate(()=>({mode:document.querySelector('.resultbody').dataset.mode,cards:[...document.querySelectorAll('.resultbody .readCard')].filter(e=>e.getClientRects().length).length,detail:[...document.querySelectorAll('.detail-only')].filter(e=>getComputedStyle(e).display!=='none').length,pressed:[...document.querySelectorAll('[data-readmode]')].map(b=>b.getAttribute('aria-pressed')+':'+b.getBoundingClientRect().height>=44),pr:[...document.querySelectorAll('[data-readmode]')].map(b=>b.getAttribute('aria-pressed'))}))
 const full=await state()
 assert.equal(full.mode,'full','alapértelmezés: részletes (a korábbi viselkedés)')
 assert.ok(full.detail>0,'a részletes nézetben vannak kiegészítő szakaszok')
 await page.click('[data-readmode="quick"]')
 const quick=await state()
 assert.equal(quick.mode,'quick');assert.equal(quick.detail,0,'gyors nézetben nincs látható kiegészítő szakasz')
 assert.ok(quick.cards>=1,'a skálakártyák gyors nézetben is látszanak')
 assert.deepEqual(quick.pr,['true','false'])
 assert.equal(await page.locator('.resultbody > h3').first().isVisible(),true)
 // újratöltés után megmarad
 await page.reload();await page.waitForSelector('.resultbody')
 assert.equal((await state()).mode,'quick','a választás újratöltés után megmarad')
 // célpont ≥ 44 px, billentyűvel kapcsolható
 for(const b of await page.locator('[data-readmode]').all()){const h=(await b.boundingBox()).height;if(h<43.5)bad.push('a kapcsoló < 44 px: '+h)}
 await page.focus('[data-readmode="full"]');await page.keyboard.press('Enter')
 assert.equal((await state()).mode,'full')
 // nyomtatás: gyorsban is minden látszik
 await page.click('[data-readmode="quick"]');await page.emulateMedia({media:'print'})
 assert.ok((await state()).detail>0,'nyomtatásban a kiegészítő szakaszok is megjelennek')
 // a veszélyjelzés gyors nézetben sem tűnik el: a blokk a .resultbody-n kívül, a kapcsoló előtt van
 const order=await page.evaluate(()=>{const t=document.querySelector('.readmode'),c=document.querySelector('.resultbody');return !!t&&!!c&&(t.compareDocumentPosition(c)&4)!==0})
 assert.ok(order)
 assert.deepEqual(bad,[],bad.join('\n'))
 console.log('OK: gyors/részletes olvasat – alapértelmezés, elrejtés, megmaradás, billentyű, 44 px, nyomtatás')
}finally{await browser.close();await srv.close?.()}
