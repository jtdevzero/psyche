import {chromium} from 'playwright'
import http from 'node:http';import {readFileSync,existsSync,statSync} from 'node:fs';import path from 'node:path'
const root=process.cwd();const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'}
const server=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!existsSync(f)||statSync(f).isDirectory()){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});r.end(readFileSync(f))})
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/'
const b=await chromium.launch();
for(const [name,w,h,dark] of [['m-light',390,844,false],['d-dark',1100,900,true]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,colorScheme:dark?'dark':'light'});const page=await ctx.newPage()
 page.on('pageerror',e=>console.log('ERR',e.message))
 await page.goto(base+'#chapter9/'+process.argv[2]);await page.waitForSelector('#md10');
 await page.click('[data-depth10="2"]').catch(()=>{})
 await page.waitForTimeout(500)
 const figs=await page.locator('.fig10').count();console.log(name,'figs',figs)
 for(let i=0;i<figs;i++){await page.locator('.fig10').nth(i).scrollIntoViewIfNeeded();await page.locator('.fig10').nth(i).screenshot({path:`/tmp/claude-0/s/795722953944/scratchpad/viz/${process.argv[3]||'x'}-${name}-${i}.png`})}
 await ctx.close()}
await b.close();server.close()
