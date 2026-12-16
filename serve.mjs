import http from 'node:http'
import {readFile} from 'node:fs/promises'
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json',json:'application/json'}
http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname
 if(!/^\/((content|src\/(core|features|ui|generated))\/)?[a-z0-9.-]+\.(mjs|html|css|js|png|svg|ttf|woff2|webmanifest)$/.test(path)&&!/^\/content\/i18n\/(hu|en|de)\/(tests\/[a-z0-9]+|prose\/[a-z0-9]+|ui|results|kb\/[a-z]+)\.json$/.test(path))return res.writeHead(404).end()
 try{
  const file=await readFile(new URL('.'+path,import.meta.url))
  res.writeHead(200,{'Content-Type':mime[path.split('.').at(-1)]+(/^(mjs|js|css|html)$/.test(path.split('.').at(-1))?'; charset=utf-8':'')})
  res.end(file)
 }catch{res.writeHead(404).end()}
}).listen(4173,'127.0.0.1')
