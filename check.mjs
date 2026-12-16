import {tests} from './bank.mjs'
import {catalog} from './catalog.mjs'
import assert from 'node:assert/strict'
assert.equal(Object.keys(tests).length,60)
assert.equal(Object.keys(catalog).length,60)
assert.equal(new Set(Object.values(catalog).map(m=>m.cat)).size,17)
for(const [id,m] of Object.entries(catalog)){
 assert.ok(m.q && m.ver && m.limit,id)
 assert.ok(catalog[m.next?.[0]] || Object.entries(catalog).some(([k,x])=>k!==id&&x.cat===m.cat),id)
}
let count=0,runs=0
for(const [id,m] of Object.entries(catalog)){
 const t=tests[id]
 assert.equal(t.items.length,m.count,id)
 count+=m.count
 assert.throws(()=>t.evaluate({}),/Hiányos/)
 for(let k=0;k<12;k++){
  const a={}
  for(const i of t.items){
   const o=t.options(i)
   assert.ok(i.t && o.length>=2 && o.every(x=>x.l!=null),id)
   a[i.n]=o[k===0?0:k===1?o.length-1:(i.n*7+k)%o.length].v
  }
  const r=t.evaluate(a)
  assert.deepEqual(t.evaluate(a),r,id)
  for(const [name,v,lo,hi] of Object.values(r.d)){
   assert.ok(name && [v,lo,hi].every(Number.isFinite) && lo<hi && v>=lo-0.001 && v<=hi+0.001,id+' '+name)
  }
  runs++
 }
}
assert.equal(count,1455)
for(const v of [0,2,5]) assert.equal(tests.who5.evaluate({1:v,2:v,3:v,4:v,5:v}).d.total[1],20*v)
console.log({count,runs})
