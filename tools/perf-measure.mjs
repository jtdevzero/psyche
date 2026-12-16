// Indulási mérés Playwrighttal: betöltött bájtok (nyers és gzip), kérések száma, az első tartalom ideje. Csak mért számot ír ki.
// Használat: node tools/perf-measure.mjs [--runs=5] [--json]
import {gzipSync} from 'node:zlib'
import {startServer,launch} from '../tests/lib-browser.mjs'
const runs=+(process.argv.find(a=>a.startsWith('--runs='))||'--runs=5').slice(7)
const routes={start:['#today','.welcome'],library:['#library10','main h1'],chapter:['#chapter9/ysq/ei','#md10']}
const med=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)]
export async function measure(url,hash,browser,{wait='main h1, .welcome'}={}){
 const ctx=await browser.newContext({viewport:{width:390,height:800},serviceWorkers:'block'})
 const page=await ctx.newPage()
 let raw=0,gz=0,n=0,js=0
 page.on('response',async r=>{try{const b=await r.body();raw+=b.length;gz+=gzipSync(b).length;n++;if(/\.mjs$/.test(r.url()))js+=b.length}catch{}})
 const t0=Date.now()
 await page.goto(url+hash)
 await page.waitForSelector(wait,{timeout:15000})
 const ms=Date.now()-t0
 await page.waitForLoadState('networkidle')
 const nav=await page.evaluate(()=>{const e=performance.getEntriesByType('navigation')[0];const fcp=performance.getEntriesByName('first-contentful-paint')[0];return {dcl:Math.round(e.domContentLoadedEventEnd),fcp:fcp?Math.round(fcp.startTime):null}})
 await ctx.close()
 return {raw,gz,js,requests:n,ms,...nav}
}
if(import.meta.url===new URL(process.argv[1],'file:').href){
 const srv=await startServer(),browser=await launch(),out={}
 try{
  for(const [name,[h,wait]] of Object.entries(routes)){
   const rs=[];for(let i=0;i<runs;i++)rs.push(await measure(srv.url,h,browser,{wait}))
   out[name]={rawKB:Math.round(med(rs.map(r=>r.raw))/1024),gzipKB:Math.round(med(rs.map(r=>r.gz))/1024),jsKB:Math.round(med(rs.map(r=>r.js))/1024),requests:med(rs.map(r=>r.requests)),firstContentMs:med(rs.map(r=>r.ms)),dclMs:med(rs.map(r=>r.dcl)),fcpMs:med(rs.map(r=>r.fcp??0))}
  }
 }finally{await browser.close();srv.close()}
 console.log(JSON.stringify(out,null,1))
}
