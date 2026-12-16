// 10.55: a terapeutamód két nézete (#therapist, #thtask) mindhárom témában olvasható (≥ 4,5:1 a renderelt számított stílusból),
// az „Ugrás a tartalomra” hivatkozás az első fókuszálható elem, és nyomtatásban minden témából világos lap lesz navigációs hivatkozások nélkül.
// Csak fiktív adat.
import assert from 'node:assert/strict'
import {launch,startServer} from './lib-browser.mjs'
import {seed} from './lib-routes.mjs'
const srv=await startServer()
const browser=await launch()
const themes=['porcelain','obsidian','aurora']
const measure=()=>{
 const parse=c=>{const m=c.match(/rgba?\(([^)]+)\)/);const q=m[1].split(/[ ,\/]+/).map(Number);return {r:q[0],g:q[1],b:q[2],a:q[3]??1}}
 const lum=({r,g,b})=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
 const bgOf=el=>{const ls=[];for(let e=el;e;e=e.parentElement){const c=parse(getComputedStyle(e).backgroundColor);if(c.a>0)ls.push(c);if(c.a>=1)break}
  let base=parse(getComputedStyle(document.body).backgroundColor);if(!base.a)base={r:255,g:255,b:255,a:1}
  if(ls.length&&ls[ls.length-1].a>=1)base=ls.pop()
  for(const l of ls.reverse())base={r:base.r*(1-l.a)+l.r*l.a,g:base.g*(1-l.a)+l.g*l.a,b:base.b*(1-l.a)+l.b*l.a,a:1};return base}
 let min=99,worst='',n=0
 for(const el of document.querySelectorAll('#thPane *')){
  const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||!el.offsetParent)continue
  if(![...el.childNodes].some(x=>x.nodeType===3&&x.textContent.trim()))continue
  n++;const a=lum(parse(cs.color)),b=lum(bgOf(el)),c=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
  if(c<min){min=c;worst=el.tagName+' '+el.textContent.trim().slice(0,30)}}
 return {min,worst,n}}
try{
 for(const theme of themes){
  const ctx=await browser.newContext({viewport:{width:1280,height:900}})
  const page=await ctx.newPage()
  await page.addInitScript(t=>localStorage.setItem('psyche-theme7',t),theme)
  for(const route of ['#therapist','#thtask']){
   await page.goto(srv.url+route);await page.waitForSelector('#thPane')
   const r=await page.evaluate(measure)
   assert.ok(r.n>=5,`${theme} ${route}: mért szövegek száma ${r.n}`)
   assert.ok(r.min>=4.5,`${theme} ${route}: legkisebb kontraszt ${r.min.toFixed(2)}:1 (${r.worst})`)
   console.log(`${theme} ${route}: ${r.n} elem, legkisebb ${r.min.toFixed(2)}:1`)
  }
  // az űrlap mezői külön sorban vannak (nem folynak össze)
  await page.goto(srv.url+'#therapist');await page.waitForSelector('#thSetup')
  const tops=await page.$$eval('#thSetup input',els=>els.map(e=>Math.round(e.getBoundingClientRect().top)))
  assert.equal(new Set(tops).size,tops.length,`${theme}: az űrlapmezők külön sorban vannak`)
  await ctx.close()
 }
 // skip link: első fókuszálható elem, csak fókuszra látszik, nem változtat útvonalat, fókuszt a main kapja
 {
  const ctx=await browser.newContext({viewport:{width:1280,height:900}})
  for(const route of ['#today','#therapist','#library','#thtask']){
   const page=await ctx.newPage() // friss betöltés: az első Tab az oldal elejéről indul
   await page.goto(srv.url+route);await page.waitForSelector('main')
   await page.waitForFunction(()=>!/^Betöltés/.test(document.querySelector('main').textContent))
   const hidden=await page.$eval('.skip',e=>e.getBoundingClientRect().bottom)
   assert.ok(hidden<=0,route+': a skip link fókusz nélkül nem látszik')
   await page.keyboard.press('Tab')
   assert.equal(await page.evaluate(()=>document.activeElement.className),'skip',route+': az első Tab a skip linkre esik')
   const box=await page.$eval('.skip',e=>{const r=e.getBoundingClientRect();return {top:r.top,h:r.height}})
   assert.ok(box.top>=0&&box.h>=44,route+': fókuszra látszik és legalább 44 px: '+JSON.stringify(box))
   await page.keyboard.press('Enter')
   assert.equal(await page.evaluate(()=>document.activeElement.tagName),'MAIN',route+': Enter után a main kap fókuszt')
   assert.equal(await page.evaluate(()=>location.hash),route,route+': az útvonal nem változik')
   await page.close()
  }
  await ctx.close()
 }
 // nyomtatás: minden témából világos lap, nincs navigációs hivatkozás, a krízisblokk olvasható marad
 for(const theme of themes){
  const ctx=await browser.newContext({viewport:{width:794,height:1123}});const page=await ctx.newPage()
  await page.addInitScript(t=>localStorage.setItem('psyche-theme7',t),theme)
  await seed(page,srv.url)
  await page.goto(srv.url+'#portrait');await page.waitForSelector('.atlas6')
  await page.evaluate(()=>{const c=document.createElement('section');c.className='crisis';c.setAttribute('data-crisis','self-harm');c.id='testCrisis';c.innerHTML='<h3>Támogatás</h3><p>Lelki Elsősegély 116-123, vészhelyzet 112. <a href="tel:116123">116-123</a></p>';document.querySelector('main').prepend(c)})
  await page.emulateMedia({media:'print'})
  const r=await page.evaluate(()=>{
   const lum=c=>{const q=c.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(q[0])+.7152*f(q[1])+.0722*f(q[2])}
   const at=document.querySelector('.atlas6'),cs=getComputedStyle(at),h2=getComputedStyle(at.querySelector('h2')),p=getComputedStyle(at.querySelector('p'))
   const cr=document.querySelector('#testCrisis'),cc=getComputedStyle(cr)
   return {bg:lum(cs.backgroundColor),h2:lum(h2.color),p:lum(p.color),bodyBg:lum(getComputedStyle(document.body).backgroundColor),
    tags:[...document.querySelectorAll('main a.tag')].filter(a=>getComputedStyle(a).display!=='none'&&!a.closest('.crisis')).length,
    pill:[...document.querySelectorAll('.pill9')].filter(a=>getComputedStyle(a).display!=='none').length,
    crisisShown:cc.display!=='none'&&cr.offsetHeight>0,crisisBg:lum(cc.backgroundColor),crisisFg:lum(cc.color)}})
  assert.ok(r.bg>.8&&r.h2<.1&&r.p<.1,`${theme}: az atlasz nyomtatásban világos alapon sötét szöveg ${JSON.stringify(r)}`)
  assert.ok(r.bodyBg>.8,`${theme}: a lap háttere világos`)
  assert.equal(r.tags,0,`${theme}: nyomtatásban nincs navigációs hivatkozás`);assert.equal(r.pill,0,`${theme}: nincs pill hivatkozás`)
  assert.ok(r.crisisShown&&r.crisisBg>.8&&r.crisisFg<.1,`${theme}: a krízisblokk nyomtatásban látszik és olvasható`)
  await ctx.close()
 }
 console.log('therapist-contrast-test: rendben')
}finally{await browser.close();srv.close()}
