// Statikus szerver a tesztekhez és mérésekhez (a kiszolgált fájlok köre megegyezik a serve.mjs-ével). Nincs függősége.
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
export const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json',json:'application/json'}
// opts.onRequest(path) minden kérésnél; opts.file: útvonal → fájl felülírása (pl. PSYCHE.html kiszolgálása)
export async function startServer(opts={}){
 const log=[]
 const server=http.createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname
  const ok=/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||/^\/content\/i18n\/(hu|en|de)\/(tests\/[a-z0-9]+|prose\/[a-z0-9]+|ui|results|kb\/[a-z]+)\.json$/.test(path)
  if(!ok||path.includes('..'))return res.writeHead(404).end()
  const file=opts.file?.[path]||(path==='/'?'index.html':path.slice(1))
  try{
   const b=await readFile(root+file)
   log.push({path,bytes:b.length})
   res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)
  }catch{res.writeHead(404).end()}
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 return {url:'http://127.0.0.1:'+server.address().port+'/',log,close:()=>server.close()}
}
