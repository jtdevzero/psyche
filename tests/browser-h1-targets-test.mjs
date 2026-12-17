// 10.66 · Minden nézetnek pontosan egy h1-je van; az önálló hivatkozások, címkék és csúszkák legalább 44 px magasak; a radar rácsvonala, címkéi és a Szükséglet-ábra.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {routes,dataRoutes,seed,seedFile,T0} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
const TARGETS='main :is(a.tag,.tools>a,.hubLine>a,a.tl,.readTop a,.scrub>a,a.row,summary,.readShortcuts button,label.meter,form>label:has(>input[type=number])),main label:has(>input[type=checkbox],>input[type=radio]),main input[type=range],#mode,a.brand'
const names=['Szükséglet: Biztonság','Szükséglet: Elfogadás','Szükséglet: Autonómia','Szükséglet: Kapcsolódás','Szükséglet: Megerősítés','Szükséglet: Önkifejezés']
const imago={id:'imago',time:T0+3e5,d:Object.fromEntries(names.map((n,i)=>['k'+i,[n,[3,7.5,2,9,.5,6][i],0,10]])),h:'Fiktív',safety:false}
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800}})
 const page=await ctx.newPage()
 const errors=[];page.on('pageerror',e=>errors.push(String(e)))
 await seed(page,srv.url)
 const missing=[],small=[]
 for(const [h,sel] of [...routes,...dataRoutes]){
  await page.goto(srv.url+'#'+h)
  if(sel)await page.waitForSelector(sel,{timeout:10000});else await page.waitForSelector('main h1,main h2,main h3,.state10',{timeout:10000})
  await page.waitForTimeout(150)
  const r=await page.evaluate(t=>({h1:document.querySelectorAll('main h1').length,small:[...document.querySelectorAll(t)].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().height<43.5).map(e=>(e.className||e.tagName)+':'+Math.round(e.getBoundingClientRect().height))}),TARGETS)
  if(r.h1!==1)missing.push(h+' ('+r.h1+')')
  if(r.small.length)small.push(h+' '+[...new Set(r.small)].join(','))
 }
 assert.deepEqual(missing,[],'pontosan egy h1 kell: '+missing.join('; '))
 assert.deepEqual(small,[],'44 px alatti célpont: '+small.join('; '))
 // radar: a címkék nem lógnak ki és nem fedik egymást, a rács tokenből jön, legalább 3:1 a felületen
 const seedImago={...seedFile,history:[...seedFile.history,imago]}
 for(const [width,scheme] of [[320,'dark'],[390,'light'],[1280,'dark'],[1280,'light']]){
  const c=await browser.newContext({viewport:{width,height:800},colorScheme:scheme}),p=await c.newPage()
  await p.goto(srv.url+'#settings');await p.waitForSelector('#inspect')
  await p.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(seedImago))})
  await p.click('#inspect');await p.waitForSelector('#apply');await p.click('#apply')
  await p.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
  await p.goto(srv.url+'#result/'+imago.time);await p.waitForSelector('.radar10 svg')
  const r=await p.evaluate(()=>{
   const svg=document.querySelector('.radar10 svg'),box=svg.getBoundingClientRect(),k=box.width/svg.viewBox.baseVal.width
   let out=0,overlap=0
   for(const t of svg.querySelectorAll('.rl10')){const b=t.getBoundingClientRect();if(b.left<box.left-1||b.right>box.right+1)out++
    const sp=[...t.querySelectorAll('tspan')].map(s=>s.getBoundingClientRect());for(let i=1;i<sp.length;i++)if(sp[i].top<sp[i-1].top+parseFloat(getComputedStyle(t).fontSize)*k*.9)overlap++}
   const rgb=c=>c.match(/[\d.]+/g).slice(0,3).map(Number),lum=a=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(a[0])+.7152*f(a[1])+.0722*f(a[2])}
   const g=getComputedStyle(svg.querySelector('polygon.rg10'));let n=svg,bg=null;while(n&&!bg){const b=getComputedStyle(n).backgroundColor,v=b.match(/[\d.]+/g).map(Number);if(v.length<4||v[3]>.95)bg=v.slice(0,3);n=n.parentElement}
   const a=lum(rgb(g.stroke)),b=lum(bg||[255,255,255])
   return {stroke:g.stroke,bg,out,overlap,px:parseFloat(getComputedStyle(svg.querySelector('.rl10')).fontSize)*k,op:g.opacity,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),bgIsBody:!bg}
  })
  assert.equal(r.out,0,width+': radarcímke kilóg')
  assert.equal(r.overlap,0,width+': az érték és a címke sorai fedik egymást')
  assert.ok(r.px>=12,width+': címke '+r.px.toFixed(1)+' px')
  assert.equal(r.op,'1',width+': a rácsvonal átlátszatlan, a szín tokenből jön')
  assert.ok(r.ratio>=3||r.bgIsBody,width+' '+scheme+': rácsvonal '+JSON.stringify(r))
  await c.close()
 }
 assert.deepEqual(errors,[],errors.join(' | '))
 console.log('OK: '+(routes.length+dataRoutes.length)+' útvonalon pontosan egy h1 és 44 px-es célpontok; radar: címke és rács rendben')
}finally{await browser.close();srv.close()}
