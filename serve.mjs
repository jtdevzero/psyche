import http from 'node:http'
import {readFile} from 'node:fs/promises'
http.createServer(async(req,res)=>{
 const path=req.url==='/'?'/index.html':req.url
 if(!/^\/(content\/)?[a-z0-9-]+\.(mjs|html|css|js|png|webmanifest)$/.test(path))return res.writeHead(404).end()
 try{
  const file=await readFile(new URL('.'+path,import.meta.url))
  res.writeHead(200,{'Content-Type':(path.endsWith('.png')?'image/png':path.endsWith('.webmanifest')?'application/manifest+json':path.endsWith('js')?'text/javascript':path.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8'})
  res.end(file)
 }catch{res.writeHead(404).end()}
}).listen(4173,'127.0.0.1')
