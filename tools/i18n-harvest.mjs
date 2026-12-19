// A felület magyar szövegeinek gyűjtése futó oldalról: content/i18n/hu/ui.json (kulcs = magyar szöveg).
// Használat: node tools/i18n-harvest.mjs   (böngészőt indít, helyi szervert használ)
import {chromium} from 'playwright'
import http from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json',json:'application/json'}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const ok=/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||/^\/content\/i18n\/(hu|en|de)\/(tests\/[a-z0-9]+|prose\/[a-z0-9]+|ui|kb\/[a-z]+)\.json$/.test(path)
 if(!ok||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
const routes=['home','library','settings','themes','lexicon','books','paths','overview/','today','journal6','reflect6','patterns','network','map','model','focus','portrait','practice','program','profile','history','notes','month','reports','compare','insight9','plan6/0','therapist','info/ysq','test/phq9','test/ysq','preview/phq9','result/phq9','read/ysq/ed','partners','library10','chapter9/ysq/ed','chapter9/bf/O','chapter9/scs/total','chapter9/gott/cont','exercise','timeline','wheel','quality','periods','growth','day','duo','more','center']
const seen=new Map()
const browser=await chromium.launch()
const ctx=await browser.newContext({viewport:{width:1280,height:900}})
const page=await ctx.newPage()
await page.addInitScript(()=>localStorage.setItem('psyche-lang','hu'))
const grab=()=>page.evaluate(()=>{
  const out=[],skip=new Set(['SCRIPT','STYLE','TEXTAREA','NOSCRIPT'])
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  while(w.nextNode()){const n=w.currentNode;if(skip.has(n.parentElement?.tagName))continue;if(n.parentElement?.closest('#md10 > section > p:not(.layer10), #md10 li, #md10 blockquote, #md10 h2, #md10 h3, #md10 h4'))continue;const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t)out.push(t)}
  for(const e of document.querySelectorAll('[placeholder],[aria-label],[title],[alt]'))for(const a of ['placeholder','aria-label','title','alt']){const v=e.getAttribute(a);if(v&&v.trim())out.push(v.replace(/\s+/g,' ').trim())}
  return out})
for(const r of ['',...routes.map(x=>'#'+x)]){
  try{await page.goto(url+r);await page.waitForTimeout(700)
    // az első lap és néhány interakció: kérdőív első tétele
    for(const t of await grab())seen.set(t,(seen.get(t)||0)+1)
  }catch(e){console.log('kihagyva',r,e.message.slice(0,60))}
}
await browser.close();server.close()
const hu=/[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]|\b(a|az|és|nem|egy|vagy|hogy|meg|ez|ki|be|le|fel)\b/i
const pat=t=>/\d/.test(t)&&t.length<=90&&/\p{L}{3,}/u.test(t.replace(/\d+/g,''))?t.replace(/\d+/g,'{n}'):t
const list=[...new Set([...seen.keys()].map(pat))].filter(t=>/\p{L}{2,}/u.test(t)&&hu.test(t)&&t.length<400).sort()
await mkdir(new URL('../content/i18n/hu/',import.meta.url),{recursive:true})
// kódból összerakott szövegek (confirm-ablakok, mondategységek) a DOM-ból nem gyűjthetők: a ui-fixed.json őrzi őket
let fixed=[];try{fixed=Object.keys(JSON.parse(await readFile(new URL('../content/i18n/hu/ui-fixed.json',import.meta.url),'utf8')))}catch{}
for(const k of fixed)if(!list.includes(k))list.push(k)
await writeFile(new URL('../content/i18n/hu/ui.json',import.meta.url),JSON.stringify(Object.fromEntries(list.map(k=>[k,k])),null,1)+'\n')
console.log(`i18n-harvest: ${list.length} felületi szöveg, ${list.join(' ').split(/\s+/).length} szó`)
