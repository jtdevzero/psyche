// Közös segéd az eredményoldalak szövegeinek gyűjtéséhez és ellenőrzéséhez (tools/i18n-harvest-results.mjs, tests/browser-result-i18n-test.mjs).
// Fiktív válaszkészletekből előnézeti piszkozatokat és mért eredményeket épít, megnyitja az oldalakat, és kigyűjti a látható szöveget.
import {chromium} from 'playwright'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
export const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json',json:'application/json'}
export async function startServer(){
 const server=http.createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname
  const ok=/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||/^\/content\/i18n\/(hu|en|de)\/(tests\/[a-z0-9]+|ui|results)\.json$/.test(path)
  if(!ok||path.includes('..'))return res.writeHead(404).end()
  const file=path==='/'?'index.html':path.slice(1)
  try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 return {server,url:'http://127.0.0.1:'+server.address().port+'/'}
}
export async function launch(){try{return await chromium.launch({channel:'chrome'})}catch{return await chromium.launch()}}
// Válaszminták: 0 minden legalacsonyabb, 1 minden legmagasabb, 2 közép, 3 vegyes, 4 vegyes másképp
export const PATTERNS=[0,1,2,3,4,5,6,7,8,9]
// A böngészőben fut: kérdőívenként fiktív eredménysorok és piszkozatok.
export const buildData=async({patterns,ids,start})=>{
 const {tests}=await import('/bank.mjs')
 ids=ids||Object.keys(tests)
 const pick=(t,i,k)=>{
  const o=t.options(i),L=o.length-1
  if(k===0)return 0
  if(k===1)return L
  if(k===2)return o.length>>1
  if(k===3||k===4)return (i.n*(k===3?7:11)+k)%o.length
  // 5–9: növekvő szintek (sávok bejárása), tételenként kis eltéréssel
  const f=[.15,.3,.5,.7,.88][k-5];return Math.max(0,Math.min(L,Math.round(f*L+((i.n%3)-1)*.6)))
 }
 const history=[],drafts={};let time=start||1765000000000
 for(const id of ids){
  const t=tests[id]
  for(const k of patterns){
   const a=Object.fromEntries(t.items.map(i=>[i.n,t.options(i)[pick(t,i,k)].v]))
   let r;try{r=t.evaluate(a)}catch{continue}
   history.push({...(r.ext?{ext:r.ext}:{}),...(r.detail?{detail:r.detail}:{}),...(r.x?{x:r.x}:{}),time:time+=1000,id,h:r.h,d:r.d,safety:id==='phq9'&&a[9]>0,revision:1})
  }
  drafts[id]={a:Object.fromEntries(t.items.slice(0,Math.ceil(t.items.length*.45)).map(i=>[i.n,pick(t,i,3)])),pos:0}
 }
 const full={}
 for(const id of ids){const t=tests[id];full[id]={a:Object.fromEntries(t.items.map(i=>[i.n,pick(t,i,3)])),pos:t.items.length-1}}
 return {history,drafts,full,ids}
}
export async function importFile(page,url,file){
 await page.goto(url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.length>3)
}
export const emptyFile=(o)=>({version:1,drafts:{},history:[],notes:[],goals:[],favorites:[],studio:{books:[],steps:[],focus:[],ladder:[]},...o})
// A látható szöveg (a fejezettörzs és a felhasználó mezői nélkül).
export const grab=page=>page.evaluate(()=>{
 const out=[],skip=new Set(['SCRIPT','STYLE','TEXTAREA','NOSCRIPT'])
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(w.nextNode()){const n=w.currentNode;if(skip.has(n.parentElement?.tagName)||n.parentElement?.closest('[data-no-i18n], .crisis'))continue;const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t)out.push(t)}
 for(const e of document.querySelectorAll('[placeholder],[aria-label],[title],[alt]')){if(e.closest('.crisis'))continue;for(const a of ['placeholder','aria-label','title','alt']){const v=e.getAttribute(a);if(v&&v.trim())out.push(v.replace(/\s+/g,' ').trim())}}
 return out})
// Magyar maradék észlelése idegen nyelvű oldalon: ő/ű és á é í ó ú betűk (az angolban és a németben nincsenek), valamint tipikus magyar kötőszavak
export const HU_CHAR=/[áéíóúőűÁÉÍÓÚŐŰ]/
export const HU_WORD=/(^|[^\p{L}])(és|hogy|vagy|egy|ez|az|még|nagyon|soha|mindig|gyakran|kell|lehet|össze|több|között|erős|szint|sáv)(?=[^\p{L}]|$)/iu
export const isHu=t=>HU_CHAR.test(t)||HU_WORD.test(t)

// Fordítatlan magyar szöveg észlelése idegen nyelvű oldalon: ékezetes betű / magyar kötőszó, vagy a gyűjtött magyar szótár kulcsa, amely nem fordítás értéke.
const NUM=/\d+(?:,\d+)?/g
const patOf=t=>/\d/.test(t)?t.replace(NUM,'{n}'):t
export function makeLeftover(huKeys,dictValues){
  const keys=new Set([...huKeys].map(k=>k.replace(/\s+/g,' ').trim())),vals=new Set([...dictValues].map(v=>v.replace(/\s+/g,' ').trim()))
  return t=>{
    if(isHu(t.replace(/Lelki Elsősegély Telefonszolgálat/g,'')))return true
    const p=patOf(t.replace(/\s+/g,' ').trim())
    return keys.has(p)&&!vals.has(p)
  }
}
