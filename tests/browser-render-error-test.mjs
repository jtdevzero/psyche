// A lusta nézetmodul megjelenítési kivétele nem „hálózati” üzenetet ad (A nézet nem töltődött be…), hanem saját hibaüzenetet és console.error-t.
// A modul-betöltési hiba továbbra is a hálózati üzenetet adja. Csak fiktív adat.
import {launch,startServer} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
let fail=null
try{
 const run=async(mode)=>{
  const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
  const logs=[];page.on('console',m=>{if(m.type()==='error')logs.push(m.text())})
  await page.route('**/src/features/use-reports.mjs',r=>mode==='throw'
   ?r.fulfill({contentType:'text/javascript',body:"(globalThis.psycheUse??={}).synthesisView=()=>{throw new Error('render-boom')}"})
   :r.abort())
  await page.goto(srv.url+'#overview/0');await page.waitForSelector('main [role="alert"]',{timeout:8000})
  return {text:await page.locator('main [role="alert"]').innerText(),logs}
 }
 const t=await run('throw')
 if(/kapcsolatot|nem töltődött be/.test(t.text)||!/megjelenítése nem sikerült/.test(t.text))throw new Error('megjelenítési hiba: rossz üzenet: '+t.text)
 if(!t.logs.some(x=>x.includes('render-boom')))throw new Error('a kivétel nincs a konzolon: '+t.logs.join('|'))
 const n=await run('abort')
 if(!/nem töltődött be/.test(n.text))throw new Error('betöltési hiba: hiányzik a hálózati üzenet: '+n.text)
}catch(e){fail=e}
await browser.close();srv.close()
if(fail){console.error(fail.message);process.exit(1)}
console.log('render-error ok')
