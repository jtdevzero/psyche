// Titkosított tároló és a jövőbeli kérdőív-változások: a helyes jelszóval mindig megnyílik, semmi nem vész el.
import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
import {catalog} from '../catalog.mjs'
import {readProfile,seal,unpack,mergeProfile,planImport,dryRestore} from '../backup.mjs'
const pass='vault-compat-1234'
const who5=tests.who5
const res=who5.evaluate(Object.fromEntries(who5.items.map(i=>[i.n,who5.options(i).at(-1).v])))
const base=()=>({
 favorites:['who5'],goals:[{id:'who5',time:5,done:false,due:'2026-12-30',text:'Cél'}],
 drafts:{who5:{a:{1:0,2:1,5:2},pos:2,updated:7,flags:[1,5]}},
 notes:[{id:'who5',time:3,text:'jegyzet'}],
 history:[{id:'who5',time:9,d:res.d,h:res.h,safety:false}],
 log:{'custom-1-77':{time:8,text:'who5',values:[]}}
})
const sealed=await seal(base(),pass)
const strict=await unpack(sealed,pass)
assert.equal(strict.quarantine,undefined,'változatlan definíciónál nincs félretett tétel')
// 1) szigorú mód a definíció-változtatás után elbukik, a tűrő nem
const orig={items:who5.items,options:who5.options}
const origCat=catalog.who5
try{
 who5.items=who5.items.slice(0,-1) // 1 tétellel kevesebb
 who5.options=i=>orig.options(i).slice(0,2) // kevesebb válaszlehetőség
 await assert.rejects(unpack(sealed,pass),/Érvénytelen/)
 const t=await unpack(sealed,pass,{tolerant:true})
 const kinds=t.quarantine.map(x=>x.kind).sort()
 assert.ok(kinds.includes('draft'),'a piszkozat félretéve')
 assert.equal(t.drafts.who5,undefined)
 // minden rekord megvan: vagy érvényes, vagy félretett
 const total=t.history.length+t.notes.length+t.goals.length+t.favorites.length+Object.keys(t.log||{}).length+Object.keys(t.drafts).length+t.quarantine.length
 assert.equal(total,6,'nincs elveszett rekord')
 const orig5=JSON.stringify(base().drafts.who5)
 assert.equal(JSON.stringify(t.quarantine.find(x=>x.kind==='draft').value),orig5,'a piszkozat bájtra azonos')
 // újrazárás és újranyitás: a félretett tétel megmarad (körbejár)
 const again=await unpack(await seal(t,pass),pass,{tolerant:true})
 assert.deepEqual(again.quarantine,t.quarantine)
 // import-mód: szigorú hiba, majd nem veszik el a merge-ben sem
 assert.deepEqual(mergeProfile(t,t).quarantine,t.quarantine,'egyesítés nem duplázza')
 assert.ok(dryRestore(t,t).stable,'a félretett tételes profil ismételt beolvasása azonos')
 // hibás jelszó: ugyanaz az általános hiba
 await assert.rejects(unpack(sealed,'rossz-jelszo-1234',{tolerant:true}))
}finally{who5.items=orig.items;who5.options=orig.options}
// 2) a definíciók visszaállnak: a félretett tétel újra érvényes lesz (nem vész el, nem ragad)
{
 who5.items=who5.items.slice(0,-1)
 const t=await unpack(sealed,pass,{tolerant:true})
 who5.items=orig.items
 const back=await unpack(await seal(t,pass),pass,{tolerant:true})
 assert.equal(back.quarantine,undefined);assert.deepEqual(back.drafts.who5,strict.drafts.who5)
}
// 3) eltávolított katalógus-azonosító
{
 delete catalog.who5
 try{
  await assert.rejects(unpack(sealed,pass))
  const t=await unpack(sealed,pass,{tolerant:true})
  assert.equal(t.history.length+t.notes.length+t.goals.length+t.favorites.length+Object.keys(t.drafts).length,0)
  assert.equal(t.quarantine.length,6)
 }finally{catalog.who5=origCat}
}
// 4) új legfelső szintű mező: titkosítottan és titkosítatlanul is átjön
{
 const extraState={...base(),future:{a:[1,2,{b:'x'}],n:3},'x-flag':true}
 const tol=await unpack(await seal(extraState,pass),pass,{tolerant:true})
 assert.deepEqual(tol.future,extraState.future);assert.equal(tol['x-flag'],true)
 const plain=readProfile(JSON.parse(JSON.stringify({version:1,...extraState})))
 assert.deepEqual(plain.future,extraState.future)
 assert.deepEqual(mergeProfile(plain,plain).future,extraState.future)
 assert.deepEqual(mergeProfile(strict,plain).future,extraState.future,'a fájl mezője is átjön')
}
// 5) biztonsági ellenőrzések tűrő módban is szigorúak
{
 const p=JSON.parse(JSON.stringify({version:1,...base()}))
 for(const bad of [
  {...p,['__proto__']:1},
  {...p,constructor:{}},
  {...p,'bad key':1},
  JSON.parse('{"version":1,"drafts":{},"history":[],"notes":[],"evil":{"__proto__":{"x":1}}}'),
  JSON.parse('{"version":1,"drafts":{},"history":[],"notes":[{"time":1,"id":null,"text":1,"__proto__":{"x":1}}]}'),
  {...p,quarantine:[{kind:'nope',value:1}]},
  {...p,quarantine:[{kind:'draft',key:'who5',value:{__proto__:1,constructor:1}}]},
  {...p,history:'x'},{...p,version:2}
 ])for(const o of [{},{tolerant:true}])assert.throws(()=>readProfile(structuredClone(bad),o),`${JSON.stringify(bad).slice(0,60)} ${o.tolerant}`)
 const huge={...p,big:'x'.repeat(5*1024*1024)}
 assert.throws(()=>readProfile(huge,{tolerant:true}))
 assert.throws(()=>readProfile({...p,...Object.fromEntries(Array.from({length:40},(_,i)=>['k'+i,1]))},{tolerant:true}))
 // JSON-ban ténylegesen __proto__ kulcsos mező
 assert.throws(()=>readProfile(JSON.parse('{"version":1,"drafts":{},"history":[],"notes":[],"__proto__":{"x":1}}'),{tolerant:true}))
 assert.equal(({}).x,undefined)
}
console.log('OK vault-compat: tűrő feloldás, félretett tételek körbejárása, átvezetett mezők, biztonsági korlátok')
