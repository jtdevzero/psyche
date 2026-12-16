// A hosszabb, nem fejezet jellegű magyar szövegek (szabályok, önreflexió, gyakorlatok, útvonalak, tesztpárok, esszék, esetek)
// kinyerése: content/i18n/hu/prose/<csoport>.json (kulcs = magyar szöveg, érték = ugyanaz).
// A fordítások azonos kulcsokkal a content/i18n/<nyelv>/prose/<csoport>.json fájlokba kerülnek.
// Két forrás: (1) a kódban lévő adatszerkezetek (modul-exportok), (2) futó oldalról gyűjtött szövegcsomópontok.
// Nem része: fejezetek (#md10), a felületi szótár (ui.json) szövegei, a 401 szócikkes tudástár és az eredményoldalak sávszövegei.
// Használat: node tools/i18n-extract-prose.mjs [--check]   (böngészőt indít, helyi szervert használ)
import {chromium} from 'playwright'
import http from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {readFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {PROSE_GROUPS,PROSE_SEP,proseKeep,proseKey,proseFragments as fragments} from '../src/core/i18n-prose.mjs'
import {GROUPS} from './i18n-prose-sources.mjs'
const root=fileURLToPath(new URL('..',import.meta.url))
const check=process.argv.includes('--check')
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',webmanifest:'application/manifest+json',json:'application/json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(path.includes('..')||!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const ui=JSON.parse(readFileSync(new URL('../content/i18n/hu/ui.json',import.meta.url),'utf8'))
let browser;try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
const page=await (await browser.newContext({viewport:{width:1280,height:900}})).newPage()
await page.addInitScript(()=>localStorage.setItem('psyche-lang','hu'))
const grab=()=>page.evaluate(()=>{
 const out=[],skip=new Set(['SCRIPT','STYLE','TEXTAREA','NOSCRIPT'])
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(w.nextNode()){const n=w.currentNode;if(skip.has(n.parentElement?.tagName)||n.parentElement?.closest('[data-no-i18n], #md10 > section > p:not(.layer10), #md10 li, #md10 blockquote, #md10 h2, #md10 h3, #md10 h4'))continue;const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t)out.push(t)}
 for(const e of document.querySelectorAll('[placeholder],[aria-label],[title],[alt]'))for(const a of ['placeholder','aria-label','title','alt']){const v=e.getAttribute(a);if(v&&v.trim())out.push(v.replace(/\s+/g,' ').trim())}
 return out})
// a felületi szótár már lefedi (egészében vagy összetett címkeként a részeivel)
const covered=t=>t in ui||(PROSE_SEP.test(t)&&t.split(PROSE_SEP).filter((_,i)=>i%2===0).every(p=>!proseKeep(p)||p in ui||proseKey(p) in ui))
const claimed=new Set()
let bad=0
for(const g of PROSE_GROUPS){
 const seen=new Set()
 for(const d of GROUPS[g].data)for(const t of await d())seen.add(t)
 for(const r of GROUPS[g].routes){
  try{await page.goto(url+'#'+r);await page.waitForTimeout(450);for(const t of await grab())seen.add(t)}catch(e){console.log('kihagyva',r,e.message.slice(0,60))}
 }
 const list=[...new Set([...seen].map(proseKey))].filter(t=>!covered(t)&&!claimed.has(t)&&proseKeep(t)).sort()
 list.forEach(t=>claimed.add(t))
 const text=JSON.stringify(Object.fromEntries(list.map(k=>[k,k])),null,1)+'\n'
 const f=new URL(`../content/i18n/hu/prose/${g}.json`,import.meta.url)
 if(check){if(!existsSync(f)||readFileSync(f,'utf8')!==text){console.log(`${g}: elavult, futtasd: node tools/i18n-extract-prose.mjs`);bad++}}
 else{await mkdir(new URL('../content/i18n/hu/prose/',import.meta.url),{recursive:true});await writeFile(f,text)}
 console.log(`${g}: ${list.length} szöveg, ${list.join(' ').split(/\s+/).length} szó`)
}
await browser.close();server.close()
process.exit(bad?1:0)
