import {partial} from './partial.mjs'
import {tests} from './bank.mjs'
import assert from 'node:assert/strict'
let covered=0,checks=0,seed=42345
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(const t of Object.values(tests)){
 assert.equal(partial(t,{}).groups.length,0)
 for(let offset=0;offset<40;offset++){
  const a={},raw={}
  for(const i of t.items){
   const o=t.options(i)
   a[i.n]=offset===0?0:offset===1?o.length-1:Math.floor(random()*o.length)
   raw[i.n]=o[a[i.n]].v
  }
  const end=t.evaluate(raw),p=partial(t,a)
  assert.equal(p.answers.length,t.items.length)
  if(!offset&&p.groups.length)covered++
  for(const g of p.groups){
   assert.ok(g.name&&Math.abs(g.value-end.d[g.key][1])<=.051,t.id+' '+g.key+' '+g.value+' '+end.d[g.key])
   assert.equal(g.n,g.total)
   checks++
  }
  for(const i of t.items)if(random()<.5)delete a[i.n]
  for(const g of partial(t,a).groups){
   const v=end.d[g.key][1]
   assert.ok(g.low-.051<=v&&v<=g.high+.051,t.id)
  }
 }
}
assert.equal(covered,59)
console.log({covered,checks})
