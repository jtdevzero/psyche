import {catalog} from './catalog.mjs'
import {guide} from './guide.mjs'
import {tests} from './bank.mjs'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const ids=Object.keys(catalog)
assert.deepEqual(Object.keys(guide).sort(),[...ids].sort())
let prompts=0,own=0
const rows=ids.map(id=>{
 const m=catalog[id],t=tests[id]
 assert.equal(t.items.length,m.count)
 assert.ok(guide[id].every(q=>typeof q==='string'&&q.trim())&&guide[id].length)
 const flags=[]
 if(/saját fordítás/i.test(m.ver)){own++;flags.push('Saját fordítás')}
 if(/még nem ellenőrzött/i.test(m.ver))flags.push('Tételes ellenőrzés hiányzik')
 if(/nincs dokumentálva/i.test(m.ver))flags.push('Tételforrás hiányzik')
 prompts+=guide[id].length
 return '| '+[m.title,m.count,guide[id].length,m.ver.replaceAll('|','/'),flags.join(', ')||'Nincs külön jelzés'].join(' | ')+' |'
})
const report=['# PSYCHE – kiadási ellenőrzés','',ids.length+' adatlap, '+prompts+' naplókérdés. '+own+' adatlap saját fordítást jelez.','',
'Mind a '+ids.length+' kérdőívnél nyitott a felhasználási feltételek és a magyar változat független szakmai ellenőrzése. A jelzések az adatlap szövegéből származnak. A jelzés hiánya nem igazol engedélyt vagy validálást. A technikai próbákhoz futtasd a node check.mjs parancsot.','',
'| Kérdőív | Tétel | Kérdés a naplóhoz | Változat az adatlap szerint | Ellenőrzési jelzés |','|---|---:|---:|---|---|',...rows].join('\n')
writeFileSync('AUDIT.md',report)
console.log({prompts,own})
