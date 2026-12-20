// Service worker: a loader.mjs által dinamikusan töltött content/*.mjs modulok és a statikus importgráf is az előtöltött listában van (offline működés),
// a hálózat-első ág pedig no-cache kéréssel dolgozik.
import {readFileSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
let fails=0
const ok=(c,m)=>{if(!c){fails++;console.error('HIBA: '+m)}}
const sw=readFileSync('sw.js','utf8')
const assets=[...sw.match(/const assets=\[([\s\S]*?)\n\]/)[1].matchAll(/"([^"]+)"/g)].map(x=>x[1])
const loader=readFileSync('loader.mjs','utf8')
const mods=[...new Set([...loader.match(/const sources=\{([\s\S]*?)\n\}/)[1].matchAll(/:\s*"([^"]+\.mjs)"/g)].map(x=>x[1]))]
ok(mods.length>=15,'a loader sources táblája nem olvasható ('+mods.length+')')
for(const m of mods){
 ok(existsSync('content/'+m),'hiányzó fájl: content/'+m)
 ok(assets.includes('./content/'+m),'a sw.js előtöltött listájából hiányzik: ./content/'+m)
}
for(const m of ['onkep.mjs','gondolkodas.mjs','kotodes-rs.mjs'])ok(assets.includes('./content/'+m),'regresszió: '+m)
// a statikus gráf és a lista egyezését a generátor ellenőrzi
try{execFileSync('node',['tools/stamp-sw.mjs','--check'],{stdio:'pipe'})}catch(e){ok(false,'stamp-sw --check: '+e.stderr)}
ok(/fetch\(request,\{cache:'no-cache'/.test(sw)&&!/fetch\(e\.request\)/.test(sw),'a hálózat-első ágnak no-cache kéréssel kell dolgoznia')
ok((sw.match(/catch\{return cached\|\|Response\.error\(\)\}/g)||[]).length===2,'az offline tartalék megváltozott (mindkét ágban: gyorsítótár, különben hiba)')
ok(/NET_TIMEOUT=\d+/.test(sw)&&/AbortController/.test(sw),'a hálózat-első ágnak időkorlát kell (tests/sw-timeout-test.mjs futtatja)')
if(fails){console.error(fails+' hiba');process.exit(1)}
console.log('sw-assets-test: rendben ('+mods.length+' loader-modul, '+assets.length+' asset)')
