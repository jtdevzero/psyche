// 11.00 · WCAG 2.4.2 dokumentumcím nézetenként: minden útvonalon nem üres, a nézet első h1/h2 szövegét tartalmazza, ' · PSYCHE' végződéssel;
// a kezdőlapon az eredeti cím marad; az útvonalak egyedisége (az azonos nézetek ismétlődhetnek); en/de nyelven a lefordított címsor kerül a címbe.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {routes,dataRoutes,seed} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
const norm=s=>s.replace(/\s+/g,' ').trim()
const settle=p=>p.waitForFunction(()=>!/betöltése|Loading|Wird geladen/.test(document.querySelector('main')?.innerText||'')&&document.querySelector('main')?.innerText.trim().length>20,null,{timeout:10000})
const BASE='PSYCHE · Önismereti térkép'
let n=0
try{
 for(const withData of [false,true]){
  const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
  if(withData)await seed(page,srv.url);else await page.goto(srv.url+'#today')
  await page.waitForSelector('main')
  const byTitle=new Map()
  for(const [h] of [...routes,...(withData?dataRoutes:[])]){
   await page.evaluate(x=>{location.hash=x},h);await settle(page)
   // a cím az időzítő után áll be: addig várunk, amíg a címsorból számolt és a tényleges cím egyezik (egy lépésben olvasva)
   const read=()=>page.evaluate(([b])=>{const head=(document.querySelector('main h1,main h2')?.textContent||'').replace(/\s+/g,' ').trim();return {head,title:document.title,want:head&&location.hash.slice(1).split('/')[0]!=='today'?head+' · PSYCHE':b}},[BASE])
   let cur=await read()
   for(let i=0;i<50&&cur.title!==cur.want;i++){await page.waitForTimeout(100);cur=await read()}
   const {head,title}=cur
   assert.ok(title.trim().length>0,'#'+h+': üres dokumentumcím')
   if(h==='today')assert.equal(title,BASE,'a kezdőlapon az eredeti cím marad')
   else if(head){assert.ok(title.includes(head),`#${h}: a cím (${title}) nem tartalmazza a h1-et (${head})`);assert.ok(title.endsWith(' · PSYCHE'),'#'+h+': a cím nem " · PSYCHE"-re végződik: '+title)}
   else assert.equal(title,BASE,'#'+h+': címsor nélkül az eredeti cím')
   byTitle.set(title,[...(byTitle.get(title)||[]),h]);n++
  }
  // egyediség: a különböző nézetnevek ne kapjanak azonos címet (azonos nézet ismétlődhet, ezért nézetnévre csoportosítunk)
  const clash=[...byTitle].filter(([,hs])=>new Set(hs.map(x=>x.split('/')[0])).size>8)
  assert.deepEqual(clash.map(([t,hs])=>t+' ← '+hs.join(',')),[],'túl sok különböző nézet kapott azonos címet (egy kérdőív nézetei közös címsort kaphatnak)')
  assert.ok(byTitle.size>=25,'legalább 25 különböző cím: '+byTitle.size)
  await ctx.close()
 }
 // en és de: a címsor lefordítva kerül a címbe, a kezdőlap címe is
 for(const [lang,hash] of [['en','settings'],['de','library'],['en','library']]){
  const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
  await page.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  await page.goto(srv.url+'#today');await page.waitForSelector('main')
  await page.waitForFunction(()=>document.title!=='PSYCHE · Önismereti térkép',null,{timeout:10000})
  const home=await page.title();assert.ok(!/Önismereti/.test(home),lang+': a kezdőlap címe lefordítva: '+home)
  await page.evaluate(x=>{location.hash=x},hash);await settle(page)
  await page.waitForFunction(()=>{const h=document.querySelector('main h1,main h2')?.textContent.replace(/\s+/g,' ').trim();return h&&document.title.includes(h)},null,{timeout:10000})
  const head=await page.evaluate(()=>document.querySelector('main h1,main h2').textContent.replace(/\s+/g,' ').trim())
  assert.equal(await page.title(),head+' · PSYCHE',lang+' #'+hash)
  await ctx.close();n++
 }
 console.log('OK: dokumentumcím – '+n+' útvonal-ellenőrzés üres és feltöltött profilnál, kezdőlapon az eredeti cím, en/de fordított címsorral')
}finally{await browser.close();srv.close()}
