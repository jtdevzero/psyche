import {chromium} from 'playwright'
import {startServer} from './tests/lib-server.mjs'
const srv=await startServer();const b=await chromium.launch();
for(const [w,h] of [[390,844],[1280,800]]){
 const ctx=await b.newContext({viewport:{width:w,height:h}});const p=await ctx.newPage()
 await p.addInitScript(()=>{window.__cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true})})
 await p.goto(srv.url);await p.waitForTimeout(4000)
 console.log(w,await p.evaluate(()=>({cls:window.__cls,card:Math.round(document.querySelector('#todayCard')?.getBoundingClientRect().height||0)})))
}
await b.close()
