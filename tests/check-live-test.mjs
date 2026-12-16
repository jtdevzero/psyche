// Az éles-ellenőrző (tools/check-live.mjs) helyben: a repót kiszolgáló szerveren hibátlan, és észreveszi az eltérést, a hiányzó és a rossz típusú fájlt.
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {checkLive} from '../tools/check-live.mjs'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json',json:'application/json'}
async function serve(mod={}){
 const server=http.createServer(async(req,res)=>{
  let path=new URL(req.url,'http://x').pathname;if(path==='/')path='/index.html'
  const m=mod[path]
  if(m==='404')return res.writeHead(404).end()
  try{
   let b=await readFile(root+path.slice(1));const ext=path.split('.').pop()
   if(typeof m==='function')b=m(b)
   res.writeHead(200,{'Content-Type':(m&&m.type)||mime[ext]||'application/octet-stream'}).end(b)
  }catch{res.writeHead(404).end()}
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 return {url:'http://127.0.0.1:'+server.address().port+'/',close:()=>server.close()}
}
let s=await serve()
try{
 const ok=await checkLive(s.url);assert.deepEqual(ok.errors,[]);assert.ok(ok.checked>=130,'ellenőrzött fájlok: '+ok.checked)
}finally{s.close()}
const flip=b=>Buffer.concat([b,Buffer.from('\n// módosítva')])
s=await serve({'/src/generated/ch-bf.mjs':flip,'/style.css':'404'})
try{
 const bad=await checkLive(s.url)
 assert.ok(bad.errors.some(e=>/ch-bf\.mjs.*eltér/.test(e)),'eltérő tartalom észrevéve: '+bad.errors.join(';'))
 assert.ok(bad.errors.some(e=>/style\.css: 404/.test(e)),'hiányzó fájl észrevéve')
}finally{s.close()}
const stale=Object.assign(b=>Buffer.from(b.toString('utf8').replace(/^const cacheName='[^']+'/m,"const cacheName='psyche-static-regi'")),{})
s=await serve({'/sw.js':stale})
try{const old=await checkLive(s.url);assert.ok(old.errors.some(e=>/gyorsítótár-neve/.test(e)),'elavult telepítés észrevéve')}finally{s.close()}
const wrongType=Object.assign(b=>b,{type:'text/html'})
s=await serve({'/app.mjs':wrongType})
try{const t=await checkLive(s.url);assert.ok(t.errors.some(e=>/app\.mjs: váratlan típus/.test(e)),'rossz MIME észrevéve')}finally{s.close()}
console.log('OK: éles-ellenőrző – hibátlan telepítésnél csendes, eltérő tartalmat, hiányzó fájlt, elavult sw.js-t és rossz típust jelez')
