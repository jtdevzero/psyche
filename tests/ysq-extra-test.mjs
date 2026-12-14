// YSQ kiegészítő mutató: az 5–6-os válaszok száma és aránya. A pontozás (átlag) nem változhat, a régi mentések betöltődnek.
import assert from 'node:assert/strict'
import {ensureTest} from '../loader.mjs'
import {tests} from '../engine.mjs'
import {readProfile,mergeProfile,seal,unpack,migrate7} from '../backup.mjs'
await ensureTest('ysq')
const t=tests.ysq
const run=f=>t.evaluate(Object.fromEntries(t.items.map(i=>[i.n,f(i)])))
// 1. a pontozás nem változott: az átlag a régi képlet szerint (válaszok átlaga skálánként), a sémák száma 19
const mixed=run(i=>1+(i.n*7)%6)
const names=Object.keys(mixed.d)
assert.equal(names.length,19)
for(const k of names){
 const v=t.items.filter(i=>i.s===k).map(i=>1+(i.n*7)%6)
 assert.equal(mixed.d[k][1],v.reduce((a,b)=>a+b,0)/v.length,'az átlag változott: '+k)
 assert.deepEqual(mixed.ext.high[k],[v.filter(x=>x>=5).length,v.length],'a kiegészítő mutató hibás: '+k)
}
// 2. szélső esetek
const hi=run(()=>6),lo=run(()=>1),five=run(()=>5),four=run(()=>4)
for(const k of names){
 assert.deepEqual(hi.ext.high[k],[hi.ext.high[k][1],hi.ext.high[k][1]])
 assert.equal(lo.ext.high[k][0],0);assert.equal(five.ext.high[k][0],five.ext.high[k][1]);assert.equal(four.ext.high[k][0],0)
}
// 3. a régi mentés (kiegészítő mutató nélkül) ugyanúgy betölthető, és nem kap új mezőt
const oldRow={time:10,id:'ysq',h:lo.h,d:lo.d,safety:false}
const old=readProfile(JSON.parse(JSON.stringify({version:1,favorites:[],goals:[],drafts:{},notes:[],history:[oldRow]})))
assert.ok(!('ext' in old.history[0]));assert.equal(migrate7(old).history[0].revision,1)
// 4. az új sor veszteségmentes, titkosítva is
const newRow={time:20,id:'ysq',h:mixed.h,d:mixed.d,safety:false,revision:1,ext:mixed.ext}
const file={version:1,favorites:[],goals:[],drafts:{},notes:[],history:[newRow,oldRow]}
const back=readProfile(JSON.parse(JSON.stringify(file)))
assert.deepEqual(back.history[0].ext,mixed.ext);assert.ok(!('ext' in back.history[1]))
const sealed=await seal(file,'ysq-teszt-jelszo-1234')
assert.deepEqual((await unpack(sealed,'ysq-teszt-jelszo-1234')).history[0].ext,mixed.ext)
// 5. összefésülés megtartja
const merged=mergeProfile({history:[oldRow],notes:[],goals:[],drafts:{},favorites:[]},{history:[newRow],notes:[],goals:[],drafts:{},favorites:[]})
assert.deepEqual(merged.history.find(r=>r.time===20).ext,mixed.ext)
// 6. érvénytelen kiegészítő adat elutasítva
const bad=ext=>()=>readProfile({...file,history:[{...newRow,ext}]})
assert.throws(bad({high:{ed:[3,2]}}),/Érvénytelen/);assert.throws(bad({high:{ed:[-1,5]}}),/Érvénytelen/)
assert.throws(bad({high:{EDX:[1,5]}}),/Érvénytelen/);assert.throws(bad({high:{ed:[1.5,5]}}),/Érvénytelen/)
assert.throws(bad('x'),/Érvénytelen/)
assert.throws(()=>readProfile({...file,history:[{...newRow,id:'phq9',ext:mixed.ext}]}),/Érvénytelen/)
console.log('YSQ kiegészítő mutató: OK')
