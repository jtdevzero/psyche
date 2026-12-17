// 10.77 · Eszközmátrix: a fő nézetek hét képernyőmérettel (a telefonoktól a laptopig, fekvő és álló tájolás).
// Ellenőrzi: nincs vízszintes oldalgörgetés; a látható vezérlők nem lógnak ki a képernyőből;
// kitöltés közben az első válaszlehetőség görgetés nélkül látszik, és minden válasz legalább 44 px magas.
// Valódi eszközt nem helyettesít (lásd docs/AUDIT-ESZKOZOK.md): emulált Chromium, csak a méretek mérése.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {seed,T0} from './lib-routes.mjs'
const SIZES=[[320,568],[360,780],[390,800],[430,932],[844,390],[768,1024],[1440,940]]
const VIEWS=[['today','.welcome'],['home',null],['library10',null],['info/ysq',null],['chapter9/ysq/ei','#md10'],['chapter9/ysq/ed','#md10'],['chapter9/ess/total','#md10'],['settings','#inspect'],['notes',null],['result/'+T0,'.ysqboard10'],['overview/0/ysq',null],['reports',null],['map/0',null],['route','.rt66']]
const srv=await startServer(),browser=await launch()
const bad=[];let runs=0
try{
 for(const [w,h] of SIZES){
  const ctx=await browser.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'})
  const page=await ctx.newPage()
  await seed(page,srv.url)
  for(const [hash,sel] of VIEWS){
   await page.goto(srv.url+'#'+hash)
   if(sel)await page.waitForSelector(sel,{timeout:10000});else await page.waitForSelector('main h1,main h2,main h3',{timeout:10000})
   await page.waitForTimeout(200)
   // a fejezetnézet rejtett szakaszait nem mérjük: csak ami látszik
   const r=await page.evaluate(()=>{
    const vw=document.documentElement.clientWidth
    const out=[...document.querySelectorAll('main a,main button,main input,main select,main textarea,main summary,main img,main svg')].filter(e=>e.getClientRects().length&&!e.closest('[hidden],[aria-hidden=true],.scrollx,[data-scroll],pre,table,.table-wrap')).filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&(b.right>vw+1||b.left<-1)&&!e.closest('svg')||b.width>vw+1}).slice(0,3).map(e=>e.tagName.toLowerCase()+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).slice(0,30)+' '+Math.round(e.getBoundingClientRect().left)+'..'+Math.round(e.getBoundingClientRect().right))
    return {over:document.documentElement.scrollWidth-vw,out}
   })
   runs++
   if(r.over>1)bad.push(`${w}×${h} #${hash}: vízszintes görgetés (+${r.over} px)`)
   if(r.out.length)bad.push(`${w}×${h} #${hash}: kilógó elem: ${r.out.join('; ')}`)
  }
  // kitöltés: az első válasz görgetés nélkül látszik, a célpontok 44 px-esek
  await page.goto(srv.url+'#test/who5');await page.waitForSelector('#optgroup .option',{timeout:10000});await page.waitForTimeout(200)
  const q=await page.evaluate(()=>{const o=[...document.querySelectorAll('#optgroup .option')].map(e=>e.getBoundingClientRect());return {n:o.length,firstBottom:o[0]?.bottom,minH:Math.min(...o.map(b=>b.height)),vh:innerHeight}})
  runs++
  if(!(q.firstBottom<=q.vh))bad.push(`${w}×${h} #test/who5: az első válasz görgetés nélkül nem látszik (alja ${Math.round(q.firstBottom)} > ${q.vh})`)
  if(q.minH<43.5)bad.push(`${w}×${h} #test/who5: válaszgomb ${Math.round(q.minH)} px magas`)
  await ctx.close()
 }
 assert.deepEqual(bad,[],'eszközmátrix-hibák:\n'+bad.join('\n'))
 console.log('OK: eszközmátrix, '+runs+' mérés, '+SIZES.length+' méret, nincs vízszintes görgetés, kilógó elem vagy kicsi válaszcélpont')
}finally{await browser.close();srv.close()}
