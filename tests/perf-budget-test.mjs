// Teljesítménykeret, statikus rész: az indulási importgráf mérete és modulszáma, az app.mjs mérete, a bundle mérete.
// A keretek a 10.21-ben mért értékekre épülnek (kb. 15% tartalékkal). Ha egy változás átlépi, a számot indokolni kell, vagy lustán kell betölteni a kódot.
import assert from 'node:assert/strict'
import {readFileSync,statSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const KB=1024
const BUDGET={startupJs:1100*KB,startupModules:60,appMjs:100*KB,singleModule:150*KB,html:6,bundle:7750*KB} // 11.00 · 7700 → 7750 KB: az időkapszula és a szakember-összefoglaló lusta moduljai az önálló fájlban is benne vannak (mért: 7704 KB); 10.78 · bundle: 10.78 · 7600 → 7700 KB: az önálló PSYCHE.html mind a 264 fejezetet három nyelven tartalmazza; a 21 új segítségkérő bekezdés (63 fájl) 4 KB-tal átlépte a régi keretet. A kezdőtöltés keretei (startupJs, appMjs) nem változtak.
const seen=new Map(),queue=['app.mjs']
while(queue.length){
 const f=queue.shift();if(seen.has(f))continue
 const text=readFileSync(root+f,'utf8');seen.set(f,Buffer.byteLength(text))
 for(const m of text.matchAll(/(?:^|\n)\s*(?:import|export)[^'"\n]*?from\s*['"](\.[^'"]+)['"]|(?:^|\n)\s*import\s*['"](\.[^'"]+)['"]/g)){
  queue.push(new URL(m[1]||m[2],'file:///'+f).pathname.slice(1))
 }
}
const total=[...seen.values()].reduce((a,b)=>a+b,0)
const biggest=[...seen.entries()].sort((a,b)=>b[1]-a[1])[0]
assert.ok(total<=BUDGET.startupJs,'az indulási JS '+Math.round(total/KB)+' KB, a keret '+BUDGET.startupJs/KB+' KB')
assert.ok(seen.size<=BUDGET.startupModules,'induláskor '+seen.size+' modul, a keret '+BUDGET.startupModules)
assert.ok(seen.get('app.mjs')<=BUDGET.appMjs,'az app.mjs '+Math.round(seen.get('app.mjs')/KB)+' KB, a keret '+BUDGET.appMjs/KB+' KB: új funkció külön modulba (src/features)')
assert.ok(biggest[1]<=BUDGET.singleModule,biggest[0]+' '+Math.round(biggest[1]/KB)+' KB, a keret '+BUDGET.singleModule/KB+' KB')
for(const f of seen.keys())assert.ok(!/(^|\/)ch-/.test(f)&&!/chapters\.(en|de)\./.test(f),'a fejezetszöveg nem tartozhat az indulási gráfba: '+f)
let bundle=''
if(existsSync(root+'PSYCHE.html')){const b=statSync(root+'PSYCHE.html').size;assert.ok(b<=BUDGET.bundle,'PSYCHE.html '+Math.round(b/KB)+' KB, a keret '+BUDGET.bundle/KB+' KB');bundle=', PSYCHE.html '+Math.round(b/KB)+' KB'}
console.log('OK: teljesítménykeret – indulási JS '+Math.round(total/KB)+' KB / '+seen.size+' modul (legnagyobb: '+biggest[0]+' '+Math.round(biggest[1]/KB)+' KB), app.mjs '+Math.round(seen.get('app.mjs')/KB)+' KB'+bundle)
