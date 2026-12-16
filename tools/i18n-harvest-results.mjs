// Az eredmény- és részeredmény-oldalak magyar szövegeinek gyűjtése: content/i18n/hu/results.json (kulcs = magyar szöveg).
// Fiktív válaszkészletekből minden kérdőívhez eredmény-, előnézet- és profiloldal készül; a felületi szótárban (ui.json) már szereplő szöveg kimarad.
// Használat: node tools/i18n-harvest-results.mjs
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs'
import {startServer,launch,buildData,importFile,emptyFile,grab,PATTERNS} from './i18n-results-lib.mjs'
const arg=n=>process.argv.find(a=>a.startsWith('--'+n+'='))?.slice(n.length+3)
const only=arg('ids')?.split(',')
const {server,url}=await startServer()
const browser=await launch()
const ctx=await browser.newContext({viewport:{width:1280,height:900}})
let page=await ctx.newPage()
await page.addInitScript(()=>localStorage.setItem('psyche-lang','hu'))
await page.goto(url+'#settings');await page.waitForSelector('#inspect')
const data=await page.evaluate(buildData,{patterns:PATTERNS,ids:only})
const seen=new Map();let where=''
const take=async()=>{for(const t of await grab(page)){if(!seen.has(t))seen.set(t,new Set());seen.get(t).add(where)}}
const visit=async(hash,label)=>{try{where=label||hash.replace(/^#(\w+)\/?(\w*)$/,'$1:$2');await page.goto(url+hash);await page.waitForTimeout(200);await take()}catch(e){console.log('kihagyva',hash,e.message.slice(0,60))}}
await importFile(page,url,emptyFile({history:data.history,drafts:data.drafts}))
for(const r of data.history)await visit('#result/'+r.time,'result:'+r.id)
for(const id of data.ids){await visit('#profile/'+id);await visit('#preview/'+id);await visit('#info/'+id)}
await visit('#history');await visit('#compare');await visit('#reports')
// második átmenet: rövidebb minták más időpontokkal (a böngészős teszt ezt használja), mert a „előző méréshez képest” szövegek a szomszédos sorpártól függnek
{const c3=await browser.newContext({viewport:{width:1280,height:900}});page=await c3.newPage()
 await page.addInitScript(()=>localStorage.setItem('psyche-lang','hu'))
 await page.goto(url+'#settings');await page.waitForSelector('#inspect')
 const d3=await page.evaluate(buildData,{patterns:[0,1,3,7],start:1766000000000,ids:only})
 await importFile(page,url,emptyFile({history:d3.history}))
 for(const r of d3.history)await visit('#result/'+r.time,'result:'+r.id)}
const ctx2=await browser.newContext({viewport:{width:1280,height:900}});page=await ctx2.newPage()
await page.addInitScript(()=>localStorage.setItem('psyche-lang','hu'))
await importFile(page,url,emptyFile({drafts:data.full}))
for(const id of data.ids)await visit('#preview/'+id)
await browser.close();server.close()
const ui=JSON.parse(readFileSync(new URL('../content/i18n/hu/ui.json',import.meta.url),'utf8'))
const HUMONTH=/(^|[\s·])(?:jan|febr|márc|ápr|máj|jún|júl|aug|szept|okt|nov|dec)\./g
const pat0=t=>/\d/.test(t)&&/\p{L}{3,}/u.test(t.replace(/\d+/g,''))?t.replace(/\d+(?:,\d+)?/g,'{n}'):t
const norm=s=>s.replace(/\s+/g,' ').trim()
const uiKeys=new Set(Object.keys(ui).map(k=>norm(k).replace(/\{n\},\{n\}/g,'{n}')))
const pat=t=>pat0(t.replace(HUMONTH,'$10.'))
// minden szöveg számít, amelyben van kisbetűs szó vagy ékezetes betű (a csupa nagybetűs ASCII azonosítók, pl. PHQ-{n}, nem kerülnek bele)
const hu=/\p{Ll}{2,}|[^\x00-\x7f]/u
// a kérdőívek szövegeit (tételek, válaszok) a content/i18n/<nyelv>/tests átfedés fordítja, ezek nem kerülnek a szótárba
const testTexts=new Set()
const tdir=new URL('../content/i18n/hu/tests/',import.meta.url)
// csak a tételek (t) és a válaszfeliratok (l) maradnak ki: a skálanevek, címek a mentett mérésekben magyarul tárolódnak, ezekhez szótár kell
for(const f of readdirSync(tdir))for(const [k,v] of Object.entries(JSON.parse(readFileSync(new URL(f,tdir),'utf8')))){
  if(!/\.(t|l)$/.test(k))continue
  testTexts.add(pat(norm(v)));testTexts.add(pat(norm(v.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&'))))}
const isTest=t=>{
  const u=t.replace(/^\{n\}\.\s*(?=.{40}|.*[.?!:]$)/,'').replace(/^\{n\} · (?=.{12})/,'').replace(/\s*·\s*(Módosítás)?$/,'')
  return testTexts.has(t)||testTexts.has(u)||(u.includes(': ')&&!u.includes(' · ')&&testTexts.has(u.slice(u.lastIndexOf(': ')+2)))
}
const list=[...new Set([...seen.keys()].map(pat))].filter(t=>/\p{L}{2,}/u.test(t)&&hu.test(t.replace(/\{n\}/g,''))&&!uiKeys.has(t)&&!isTest(t)).sort()
writeFileSync(new URL('../content/i18n/hu/results.json',import.meta.url),JSON.stringify(Object.fromEntries(list.map(k=>[k,k])),null,1)+'\n')
console.log(`i18n-harvest-results: ${list.length} szöveg, ${list.join(' ').split(/\s+/).length} szó`)
// kérdőívenkénti lefedettség a fordításellenőrzéshez: kulcs-indexek (a results.json kulcsainak sorrendjében)
const idx=new Map(list.map((k,i)=>[k,i])),by={}
for(const [t,w] of seen){const k=idx.get(pat(t));if(k===undefined)continue
 for(const x of w){const id=x.split(':')[1]||'-';(by[id]??=new Set()).add(k)}}
mkdirSync(new URL('../audit/',import.meta.url),{recursive:true})
writeFileSync(new URL('../audit/i18n-results.json',import.meta.url),JSON.stringify({generated:'tools/i18n-harvest-results.mjs',keys:list.length,tests:Object.fromEntries(Object.entries(by).sort().map(([k,v])=>[k,[...v].sort((a,b)=>a-b)]))})+'\n')
