// 10.51 · olvashatósági beállítások: betűméret, sorköz, nagy kontraszt (eszközszintű kulcs, villanás nélküli korai alkalmazás),
// prefers-contrast: more, forced-colors, 44 px célpontok, vízszintes túlcsordulás 320/390/640 px-en. Playwright, lib-server.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {startServer,launch,root} from './lib-browser.mjs'
import {seed} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
const KEY='psyche-read51'
const attrs=p=>p.evaluate(()=>{const d=document.documentElement;return [d.dataset.fs,d.dataset.lh,d.dataset.hc].join('/')})
const ready=async(p,h)=>{await p.evaluate(x=>{location.hash=x},h);await p.waitForFunction(()=>!/betöltése/.test(document.querySelector('main')?.innerText||'')&&document.querySelector('main')?.innerText.trim().length>20,null,{timeout:10000})}
let checks=0
const ok=(c,m)=>{assert.ok(c,m);checks++}
try{
 // 1) a <head>-ben a korai szkript a stíluslap előtt van (hash-es CSP, tests/read-boot-test.mjs)
 const html=readFileSync(root+'index.html','utf8')
 ok(html.indexOf('read-boot.js')>0&&html.indexOf('read-boot.js')<html.indexOf('style.css'),'read-boot.js a stíluslap előtt van')
 ok(!/<script(?![^>]*\ssrc=)[^>]*>/.test(html),'nincs inline szkript az index.html-ben (CSP)')

 // 2) alapértelmezés: 100/0/off; rendszer-kontraszt (prefers-contrast: more) automatikusan bekapcsol; kézi „Ki” felülírja
 let ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
 await page.goto(srv.url+'#today');await page.waitForSelector('main')
 ok(await attrs(page)==='100/0/off','alapérték 100/0/off: '+await attrs(page))
 await ctx.close()
 ctx=await browser.newContext({viewport:{width:390,height:800},contrast:'more'});page=await ctx.newPage()
 await page.goto(srv.url+'#today');await page.waitForSelector('main')
 ok(await attrs(page)==='100/0/on','prefers-contrast: more → data-hc=on: '+await attrs(page))
 await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({fs:100,lh:0,hc:'off'})),KEY);await page.reload();await page.waitForSelector('main')
 ok(await attrs(page)==='100/0/off','kézi „Ki” felülírja a rendszerbeállítást')
 await ctx.close()

 // 3) mentett érték a megjelenítés előtt: a DOMContentLoaded-nél (a modulok előtt a boot szkript már lefutott), és a main zoomja
 ctx=await browser.newContext({viewport:{width:390,height:800}})
 await ctx.addInitScript(k=>{try{localStorage.setItem(k,JSON.stringify({fs:130,lh:2,hc:'on'}));window.__first=null
  new MutationObserver((m,o)=>{window.__first??=document.documentElement.getAttribute('data-fs')+'/'+document.documentElement.getAttribute('data-hc');o.disconnect()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-fs']})}catch{}},KEY)
 page=await ctx.newPage();await page.goto(srv.url+'#today');await page.waitForSelector('main')
 ok(await attrs(page)==='130/2/on','mentett 130/2/on betöltve')
 ok(await page.evaluate(()=>getComputedStyle(document.querySelector('main')).zoom)==='1.3','a main zoomja 1.3')
 ok(await page.evaluate(()=>getComputedStyle(document.body).color)==='rgb(0, 0, 0)','nagy kontraszt: fekete szöveg világos témában')
 await ctx.close()

 // 4) a Beállításokban: gombok, mentés, tartósság, nem kerül a mentésbe
 ctx=await browser.newContext({viewport:{width:390,height:800}});page=await ctx.newPage()
 await seed(page,srv.url)
 await ready(page,'settings');await page.waitForSelector('#rp51 [data-rp]')
 const others=()=>page.evaluate(k=>JSON.stringify(Object.entries(localStorage).filter(([n])=>n!==k).sort()),KEY)
 const before=await others()
 await page.click('[data-rp=fs][data-v="115"]');ok(await attrs(page)==='115/0/off','115%')
 await page.click('[data-rp=lh][data-v="1"]');await page.click('[data-rp=hc][data-v="on"]')
 ok(await attrs(page)==='115/1/on','sorköz és kontraszt')
 ok(await page.getAttribute('[data-rp=fs][data-v="115"]','aria-pressed')==='true','aria-pressed')
 ok(JSON.parse(await page.evaluate(k=>localStorage.getItem(k),KEY)).fs===115,'eszközszintű kulcs mentve')
 ok(await others()===before,'más tárolókulcs nem változott (nincs új mentési kulcs, a profil érintetlen)')
 const lh=await page.evaluate(()=>{const p=document.querySelector('main .panel p');return parseFloat(getComputedStyle(p).lineHeight)/parseFloat(getComputedStyle(p).fontSize)})
 ok(Math.abs(lh-1.85)<0.02,'sorköz 1.85 (mért: '+lh.toFixed(2)+')')
 const sizes=await page.$$eval('#rp51 button',b=>b.map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]}))
 ok(sizes.length===10&&sizes.every(([w,h])=>w>=44&&h>=44),'a beállítógombok legalább 44×44 px: '+JSON.stringify(sizes))
 await page.reload();await page.waitForSelector('#rp51 [data-rp]')
 ok(await attrs(page)==='115/1/on','újratöltés után megmarad')
 await page.click('[data-rp-reset]');ok(await attrs(page)==='100/0/off','alapértékek')
 ok((await page.evaluate(()=>[...document.querySelectorAll('header nav a,.tabs50 a')].map(a=>a.getBoundingClientRect()).filter(r=>r.width&&r.height).every(r=>r.height>=43.5))),'fejléc- és fülgombok legalább 44 px magasak')

 // 5) nincs vízszintes túlcsordulás 320 / 390 / 640 px-en a legnagyobb beállításnál (640 px ≈ 200%-os nagyítás egy 1280 px-es ablakon)
 const routes=['today','settings','portrait','library10','info/ysq','chapter9/ysq/ei','read/ysq','notes']
 for(const width of [320,390,640]){
  const c=await browser.newContext({viewport:{width,height:800}});const p=await c.newPage()
  await seed(p,srv.url)
  await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({fs:130,lh:2,hc:'on'})),KEY);await p.reload();await p.waitForSelector('main')
  for(const h of routes){
   await ready(p,h)
   const w=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth])
   ok(w[0]<=w[1],`${width}px #${h}: vízszintes túlcsordulás ${w[0]}>${w[1]}`)
  }
  await c.close()
 }

 // 6) a krízisblokk színe minden módban ≥7:1 (mért), sötét és világos témában; a blokk látszik
 const lumi=c=>{const [r,g,b]=c.match(/\d+/g).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
 const rat=(a,b)=>{const x=lumi(a),y=lumi(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
 const measured=[]
 for(const [theme,mode] of [['porcelain','on'],['obsidian','on'],['aurora','on'],['porcelain','off'],['obsidian','off']]){
  const c=await browser.newContext({viewport:{width:390,height:800},colorScheme:theme==='porcelain'?'light':'dark'});await c.addInitScript(([t,k,m])=>{localStorage.setItem('psyche-theme7',t);localStorage.setItem(k,JSON.stringify({fs:115,lh:1,hc:m}))},[theme,KEY,mode])
  const p=await c.newPage();await p.goto(srv.url+'#today');await p.waitForSelector('main')
  const cr=await p.evaluate(()=>{const d=document.createElement('div');d.className='crisis';d.innerHTML='<h3>Segítség</h3><p>Lelki Elsősegély <a href="#today">116-123</a></p>';document.querySelector('main').append(d);const s=getComputedStyle(d),a=getComputedStyle(d.querySelector('a'));return {bg:s.backgroundColor,fg:s.color,link:a.color,edge:s.borderLeftColor,w:s.borderLeftWidth,shown:d.getBoundingClientRect().height>0}})
  ok(cr.shown&&parseFloat(cr.w)>=5,`krízisblokk látszik, jelzősáv ${cr.w}`)
  const r1=rat(cr.fg,cr.bg),r2=rat(cr.link,cr.bg)
  if(mode==='on'){ok(r1>=7&&r2>=7,`${theme} nagy kontraszt: krízisblokk szöveg ${r1.toFixed(2)}, hivatkozás ${r2.toFixed(2)}`)}else ok(r1>=4.5&&r2>=4.5,`${theme}: krízisblokk ${r1.toFixed(2)} / ${r2.toFixed(2)}`)
  measured.push(`${theme}/${mode}: ${r1.toFixed(1)}/${r2.toFixed(1)}`)
  await c.close()
 }
 console.log('krízisblokk szöveg/hivatkozás arány (böngészőben mérve): '+measured.join(' · '))

 // 7) kényszerített színek (forced-colors): betölt, hibamentesen; a krízisblokk kerete és a sávminta megvan
 ctx=await browser.newContext({viewport:{width:390,height:800},forcedColors:'active'});page=await ctx.newPage()
 const errs=[];page.on('pageerror',e=>errs.push(String(e)))
 await page.goto(srv.url+'#settings');await page.waitForSelector('#rp51 [data-rp]')
 const fc=await page.evaluate(()=>{const d=document.createElement('div');d.className='crisis';d.textContent='x';document.querySelector('main').append(d);const s=getComputedStyle(d);return {w:s.borderLeftWidth,st:s.borderLeftStyle,mq:matchMedia('(forced-colors: active)').matches}})
 ok(fc.mq&&fc.st==='solid'&&parseFloat(fc.w)>=5,'forced-colors: a krízisblokk jelzősávja megmarad ('+fc.w+')')
 ok(errs.length===0,'forced-colors: nincs oldalhiba')
 await ctx.close()

 // 8) en/de felirat a beállításon (ui.json)
 for(const [lang,want] of [['en','Text size'],['de','Schriftgröße']]){
  const c=await browser.newContext({viewport:{width:390,height:800}});await c.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  const p=await c.newPage();await p.goto(srv.url+'#settings');await p.waitForSelector('#rp51 [data-rp]')
  await p.waitForFunction(w=>document.querySelector('#rp51')?.innerText.includes(w),want,{timeout:8000}).catch(()=>{})
  ok((await p.innerText('#rp51')).includes(want),lang+': a beállítás fordított ('+want+')')
  await c.close()
 }
}finally{await browser.close();srv.close()}
console.log(`browser-readprefs-test: ${checks} ellenőrzés rendben`)
process.exit(0)
