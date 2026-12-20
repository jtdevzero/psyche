// 11.01 · Kézzel rajzolt ábrák (Playwright): a Beállításokban kapcsolható, eszközszintű kulcs (nincs a mentésben), perzisztál, az ábra átrajzolódik,
// az adat/aria/szöveg változatlan, két újratöltés után ugyanaz, en/de felirat, reduced-motion (nincs animáció), sötét téma. Csak fiktív adat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
const KEY='psyche-hand11'
let checks=0;const ok=(c,m)=>{assert.ok(c,m);checks++}
const snap=p=>p.evaluate(()=>{const f=document.querySelector('.fig10.figt-cycle,.fig10.figt-wheel,.fig10.figt-venn');const s=f?.querySelector('svg:not(.fig-ic)')
 return {hand:f?.dataset.hand||null,svgHand:s?.dataset.hand||null,d:[...s.querySelectorAll('path,circle')].map(e=>e.getAttribute('d')||[e.getAttribute('cx'),e.getAttribute('cy'),e.getAttribute('r')].join(',')).join('|'),
  nodes:s.querySelectorAll('path,circle,text').length,text:f.innerText,aria:f.getAttribute('aria-label')+'|'+(s.getAttribute('aria-hidden')||''),texts:[...s.querySelectorAll('text')].map(t=>t.textContent+t.getAttribute('x')+t.getAttribute('y')).join(),anim:document.getAnimations().length,stroke:getComputedStyle(s.querySelector('path,circle')).stroke}})
const chapter=async(p,lang='hu')=>{await p.goto(srv.url+'#chapter9/ders/strat');await p.reload();await p.waitForSelector('#md10 .fig10',{state:'attached'})}
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce'}),page=await ctx.newPage()
 const errs=[];page.on('pageerror',e=>errs.push(String(e)))
 await chapter(page)
 const base=await snap(page)
 ok(base.hand===null&&base.svgHand===null,'alapból ki: nincs jelölés')
 // beállítás
 await page.goto(srv.url+'#settings');await page.reload();await page.waitForSelector('#hand11 [data-hand]')
 ok(await page.locator('#hand11 [data-hand="0"]').getAttribute('aria-pressed')==='true','alapból a „Ki” van kiválasztva')
 ok((await page.locator('#hand11 h4').innerText())==='Kézzel rajzolt hatású ábrák','felirat')
 const sizes=await page.$$eval('#hand11 button',b=>b.map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]}))
 ok(sizes.length===2&&sizes.every(([w,h])=>w>=44&&h>=44),'44 px-es célpontok: '+JSON.stringify(sizes))
 const others=()=>page.evaluate(k=>JSON.stringify(Object.entries(localStorage).filter(([n])=>n!==k).sort()),KEY)
 const before=await others()
 await page.click('#hand11 [data-hand="1"]')
 ok(await page.evaluate(k=>localStorage.getItem(k),KEY)==='1','eszközszintű kulcs mentve')
 ok(await page.locator('#hand11 [data-hand="1"]').getAttribute('aria-pressed')==='true','Be kiválasztva')
 ok(await page.evaluate(()=>document.activeElement?.dataset.hand)==='1','a fókusz a gombon marad')
 ok(await others()===before,'más tárolókulcs nem változott (a profil és a mentés érintetlen)')
 // ábra
 await chapter(page);const on=await snap(page)
 ok(on.hand==='1'&&on.svgHand==='1','bekapcsolva jelölt')
 ok(on.d!==base.d,'az ábra átrajzolódott')
 ok(on.nodes===base.nodes&&on.text===base.text&&on.aria===base.aria&&on.texts===base.texts,'elemszám, szöveg, aria és a címkék helye változatlan')
 ok(on.anim===0&&base.anim===0,'nincs animáció (reduced-motion)')
 ok(on.stroke===base.stroke,'a vonalszín ugyanaz a tokenből')
 await page.reload();await page.waitForSelector('#md10 .fig10',{state:'attached'});const again=await snap(page)
 ok(again.d===on.d,'újratöltés után ugyanúgy néz ki (determinisztikus)')
 // kikapcsolva: visszaáll az eredetire
 await page.goto(srv.url+'#settings');await page.reload();await page.waitForSelector('#hand11 [data-hand]');await page.click('#hand11 [data-hand="0"]')
 ok(await page.evaluate(k=>localStorage.getItem(k),KEY)===null,'kikapcsolva a kulcs törlődik')
 await chapter(page);const off=await snap(page)
 ok(off.d===base.d&&off.hand===null,'kikapcsolva az eredeti ábra tér vissza (bájtra azonos path)')
 ok(errs.length===0,'nincs oldalhiba: '+errs.join(';'))
 await ctx.close()

 // sötét téma + en/de felirat
 for(const [lang,title,group] of [['en','Hand-drawn figures','Hand-drawn look for figures'],['de','Handgezeichnete Abbildungen','Handgezeichneter Look für Abbildungen']]){
  const c2=await browser.newContext({viewport:{width:390,height:800},colorScheme:'dark'}),p2=await c2.newPage()
  await p2.addInitScript(([l,k])=>{localStorage.setItem('psyche-lang',l);localStorage.setItem(k,'1')},[lang,KEY])
  await p2.goto(srv.url+'#settings');await p2.waitForSelector('#hand11 [data-hand]')
  await p2.waitForFunction(t=>document.querySelector('#hand11 h3')?.innerText===t,title,{timeout:10000})
  ok(await p2.locator('#hand11 h4').innerText()===group,lang+': csoportfelirat')
  ok(await p2.locator('#hand11 [data-hand="1"]').getAttribute('aria-pressed')==='true',lang+': a mentett Be állapot látszik')
  await p2.goto(srv.url+'#chapter9/ders/strat');await p2.reload();await p2.waitForSelector('#md10 .fig10',{state:'attached'})
  const s=await snap(p2);ok(s.hand==='1'&&s.svgHand==='1',lang+': sötét témában is jelölt ábra')
  ok(!/^rgb\(0, 0, 0\)$/.test(s.stroke),lang+': a vonalszín nem fekete sötét témában: '+s.stroke)
  await c2.close()
 }
 // nagy kontraszt
 const c3=await browser.newContext({viewport:{width:390,height:800}}),p3=await c3.newPage()
 await p3.addInitScript(k=>{localStorage.setItem(k,'1');localStorage.setItem('psyche-read51',JSON.stringify({fs:100,lh:0,hc:'on'}))},KEY)
 await chapter(p3);const hc=await snap(p3);ok(hc.svgHand==='1','nagy kontraszt mellett is működik')
 ok(await p3.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),'nincs vízszintes túlcsordulás')
 await c3.close()
 console.log('OK: kézzel rajzolt ábrák – '+checks+' ellenőrzés')
}finally{await browser.close();srv.close?.()}
