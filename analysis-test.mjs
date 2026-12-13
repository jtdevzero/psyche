import assert from 'node:assert/strict'
import {seriesFor,measures,reportPages} from './analysis.mjs'
import {tests} from './bank.mjs'
const day=86400000
const row=(time,value,id='a',max=100)=>({time:time*day,id,d:{p:['Érték',value,0,max]}})
const last=row(100,50),rows=[last,row(101,1),row(88,19,'b'),row(80,90,'a',120),row(70,20),row(1,70)]
const selected=seriesFor(rows,'a','p',last,30)
assert.deepEqual(selected.map(x=>x.value),[20,50])
assert.equal(measures(selected).median,35)
assert.equal(measures(selected).delta,30)
assert.equal(measures(seriesFor(rows,'a','p',last)).median,50)
assert.equal(measures([]),null)
assert.equal(seriesFor([last],'a','p',last).length,1)
for(const t of Object.values(tests)){
 const raw=Object.fromEntries(t.items.map(i=>[i.n,t.options(i)[0].v]))
 const x={id:t.id,scales:Object.entries(t.evaluate(raw).d)}
 const pages=reportPages([x])
 assert.ok(pages.length&&pages.every(p=>p.scales.length<=6))
 assert.deepEqual(pages.flatMap(p=>p.scales),x.scales)
}
console.log('OK: 59 riport, idősorrend, időablak, medián és skálaazonosság')
