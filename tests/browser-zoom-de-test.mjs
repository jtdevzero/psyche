// 10.87 · Német felirat 200 %-os betűméretnél (a böngésző betűméret-beállítását a gyökér betűmérettel közelítjük)
// és a kérdésmodul első betöltése lassú hálózaton (CDP-szabályozás). Fiktív adat, nincs külső hálózat.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch(),bad=[]
const VIEWS=['','#test/who5','#settings','#library','#therapist']
try{
 for(const lang of ['de','en','hu'])for(const [w,h] of [[320,568],[390,800]]){
  const ctx=await browser.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'}),page=await ctx.newPage()
  await page.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  for(const v of VIEWS){
   await page.goto(srv.url+v);await page.waitForSelector('main',{timeout:8000})
   await page.addStyleTag({content:'html{font-size:200% !important}'});await page.waitForTimeout(250)
   const r=await page.evaluate(()=>{
    const vw=document.documentElement.clientWidth
    const out=[...document.querySelectorAll('main button,main a,main .option,main summary,header button,nav button,nav a')].filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&(b.right>vw+1||b.left<-1)}).slice(0,3).map(e=>(e.textContent||'').trim().slice(0,40))
    return {over:document.documentElement.scrollWidth-vw,out}
   })
   if(r.over>1||r.out.length)bad.push(`${lang} ${w}px ${v||'#home'}: túlcsordulás +${r.over} ${JSON.stringify(r.out)}`)
  }
  await ctx.close()
 }
 // lassú hálózat: első kérdés-render 3G-szerű szabályozással
 for(const [name,lat,kbps] of [['gyors',0,0],['lassú 3G (400 ms, 400 kbit/s)',400,400]]){
  const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
  if(lat){const c=await ctx.newCDPSession(page);await c.send('Network.enable');await c.send('Network.emulateNetworkConditions',{offline:false,latency:lat,downloadThroughput:kbps*1000/8,uploadThroughput:kbps*1000/8})}
  await page.goto(srv.url+'#home');await page.waitForSelector('main')
  if(lat)await page.waitForTimeout(6000)
  const t0=Date.now();await page.goto(srv.url+'#test/who5');await page.waitForSelector('#optgroup .option',{timeout:60000})
  const ms=Date.now()-t0;console.log(`  első kérdés-render (${name}): ${ms} ms`)
  if(lat&&ms>600)bad.push('lassú hálózaton az előtöltés után is lassú az első kérdés: '+ms)
  if(!lat&&ms>4000)bad.push('gyors hálózaton lassú az első kérdés: '+ms)
  await ctx.close()
 }
 assert.deepEqual(bad,[],'200 % / lassú hálózat:\n'+bad.join('\n'))
 console.log('OK: 200 % betűméret de/en/hu, 320 és 390 px, '+VIEWS.length+' nézet')
}finally{await browser.close();await srv.close?.()}
