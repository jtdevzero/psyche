import {partial} from './partial.mjs'
import {tests} from './bank.mjs'
import assert from 'node:assert/strict'
let covered=0,checks=0
for(const t of Object.values(tests)){
 assert.equal(partial(t,{}).groups.length,0)
 for(let offset=0;offset<5;offset++){
  const a={},raw={}
  for(const i of t.items){
   const o=t.options(i)
   a[i.n]=(i.n+offset)%o.length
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
  for(const i of t.items)if(i.n%2)delete a[i.n]
  for(const g of partial(t,a).groups){
   const v=end.d[g.key][1]
   assert.ok(g.low-.051<=v&&v<=g.high+.051,t.id)
  }
 }
}
console.log({covered,checks})
