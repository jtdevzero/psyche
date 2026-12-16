// Lighthouse a helyben kiszolgált oldalon (mobil profil, hálózat nélküli külső függés nélkül). Csak CI-ben/fejlesztésnél:
//   npm install --no-save lighthouse@12 chrome-launcher && node tools/lighthouse-check.mjs [--min-a11y=0.95] [--min-perf=0.4] [--min-bp=0.9]
// A lighthouse és a chrome-launcher fejlesztői eszköz, a kiszolgált oldalba nem kerül be. A teljesítmény-küszöb regressziós padló,
// nem cél: a MASTER-PROMPT 11.6 célja (mobilon ≥ 90) a mérések szerint még nem teljesül, a pontos számot a kimenet mutatja.
import {startServer} from '../tests/lib-server.mjs'
const arg=(k,d)=>+(process.argv.find(a=>a.startsWith('--'+k+'='))||'--'+k+'='+d).split('=')[1]
const MIN={accessibility:arg('min-a11y',0.95),performance:arg('min-perf',0.4),'best-practices':arg('min-bp',0.9)}
const lighthouse=(await import('lighthouse')).default,chromeLauncher=await import('chrome-launcher')
const srv=await startServer()
const chrome=await chromeLauncher.launch({chromeFlags:['--headless=new','--no-sandbox']})
const bad=[]
try{
 for(const [name,hash] of [['kezdőlap','#today'],['fejezet','#chapter9/ysq/ed']]){
  const r=await lighthouse(srv.url+hash,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:Object.keys(MIN)})
  const c=r.lhr.categories,a=r.lhr.audits
  const line=Object.keys(MIN).map(k=>k+' '+Math.round(c[k].score*100)).join(' · ')
  console.log(name+': '+line+' · FCP '+a['first-contentful-paint'].displayValue+' · LCP '+a['largest-contentful-paint'].displayValue+' · TBT '+a['total-blocking-time'].displayValue+' · CLS '+a['cumulative-layout-shift'].displayValue+' · '+a['total-byte-weight'].displayValue)
  for(const k of Object.keys(MIN))if(c[k].score<MIN[k])bad.push(name+': '+k+' '+Math.round(c[k].score*100)+' < '+Math.round(MIN[k]*100))
 }
}finally{await chrome.kill();srv.close()}
if(bad.length){console.error('HIBA:\n - '+bad.join('\n - '));process.exit(1)}
