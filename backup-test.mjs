import assert from 'node:assert/strict'
import {tests} from './bank.mjs'
import {readProfile,mergeProfile,seal,unpack,dryRestore,profileCounts} from './backup.mjs'
const state={favorites:['bf'],goals:[{id:"bf",time:5,done:true,due:"2026-12-30",text:"Cél"}],drafts:{},notes:[{id:null,time:1,text:'Minta'}],history:[]}
for(const [id,t] of Object.entries(tests)){
 state.drafts[id]={a:{1:0},pos:0,updated:1,flags:[1,t.items.length]}
 for(let k=0;k<3;k++){
  const result=t.evaluate(Object.fromEntries(t.items.map(i=>[i.n,t.options(i).at(k===0?0:k===1?-1:1).v])))
  state.history.unshift({id,time:state.history.length+1,d:result.d,h:result.h,safety:false})
 }
}
const plain=JSON.parse(JSON.stringify({version:1,...state}))
const restored=readProfile(plain)
assert.deepEqual(JSON.parse(JSON.stringify(restored)),JSON.parse(JSON.stringify(state)))
assert.deepEqual(mergeProfile(restored,restored),restored)
const incoming=structuredClone(restored)
incoming.drafts.who5.pos=2
assert.equal(mergeProfile(restored,incoming).drafts.who5.pos,0)
for(const bad of [{version:1,measurements:[]},{...plain,drafts:{abc:{}}},{...plain,drafts:{who5:{a:{1:100},pos:0}}},{...plain,notes:[{text:'bad'}]},{...plain,history:[{...plain.history[0],d:{t:['test',42,0,10]}}]}])assert.throws(()=>readProfile(bad))
const password='offline-test-1234'
const locked=await seal(state,password)
assert.deepEqual(await unpack(locked,password),restored)
await assert.rejects(unpack(locked,'wrong'))
await assert.rejects(unpack({...locked,payload:(locked.payload[0]==='A'?'B':'A')+locked.payload.slice(1)},password))
console.log('OK',restored.history.length,'mérés,',Object.keys(restored.drafts).length,'piszkozat, titkosítás, ütközés, hibás fájlok')

assert.deepEqual(readProfile({...plain,goals:undefined}).goals,[])
assert.throws(()=>readProfile({...plain,goals:[{text:'bad'}]}))

assert.deepEqual(readProfile({...plain,favorites:undefined}).favorites,[])
assert.throws(()=>readProfile({...plain,favorites:['unknown']}))

assert.throws(()=>readProfile({...plain,drafts:{ysq:{pos:0,a:{},flags:[245]}}}))
assert.deepEqual(readProfile({...plain,drafts:{ysq:{pos:1,a:{1:0},updated:1}}}).drafts.ysq.a,{1:0})

// 10.18: olvasási haladás a profil napló-objektumában (read-<fejezet>); régi mentés (haladás nélkül) változatlanul olvasható
{
 const prog=(text,time=10)=>({time,text,values:[]})
 const withLog=log=>({...plain,log})
 assert.equal(readProfile(plain).log,undefined,'régi mentés napló nélkül marad')
 const ok=readProfile(withLog({'read-ysq.ed':prog('s:0,3,5;e:1'),'read-bf.N':prog('s:;e:0')}))
 assert.equal(ok.log['read-ysq.ed'].text,'s:0,3,5;e:1')
 assert.deepEqual(readProfile(withLog({'day-2026-12-01':{time:3,text:'',values:[1,1,1,1,1,1,1]},'read-ysq.ed':prog('s:1;e:')})).log['read-ysq.ed'].text,'s:1;e:')
 for(const bad of [{'read-nincs.x':prog('s:1;e:')},{'read-ysq.ed':prog('s:a;e:')},{'read-ysq.ed':{...prog('s:1;e:'),values:[1]}},{'read-ysq.ed':prog('s:1;e:'+',1'.repeat(41))},{'read-ysq.ed/x':prog('s:1;e:')},{'read-ysq.':prog('s:1;e:')}])
  assert.throws(()=>readProfile(withLog(bad)),Error,'érvénytelen haladás: '+Object.keys(bad))
 // összefésülés: az elolvasott részek egyesülnek, a többi napló-kulcs szabálya nem változik
 const a=readProfile(withLog({'read-ysq.ed':prog('s:0,1;e:0',20)})),b=readProfile(withLog({'read-ysq.ed':prog('s:1,2;e:3',30),'read-bf.N':prog('s:4;e:',5)}))
 const m=mergeProfile(a,b).log
 assert.equal(m['read-ysq.ed'].text,'s:0,1,2;e:0,3');assert.equal(m['read-ysq.ed'].time,30);assert.equal(m['read-bf.N'].text,'s:4;e:')
 assert.deepEqual(mergeProfile(a,a),a,'idempotens')
 // titkosított körút
 const sealed=await seal(ok,'haladas-teszt-1234');assert.deepEqual(await unpack(sealed,'haladas-teszt-1234'),ok)
 console.log('OK olvasási haladás: mentés, érvénytelen kulcsok, összefésülés, titkosítás')
}

// Próbavisszaállítás: írás nélkül megmondja, mi van a fájlban, mi kerülne hozzá és mi veszne el teljes visszaállításnál
{
 const current=structuredClone(restored)
 current.notes.push({id:null,time:777777,text:'csak a jelenlegi profilban'})
 current.history.shift()
 const before=JSON.stringify(current)
 const incoming=structuredClone(restored)
 incoming.notes.push({id:null,time:888888,text:'csak a fájlban'})
 const r=dryRestore(current,incoming)
 assert.equal(JSON.stringify(current),before,'a próba nem módosítja a jelenlegi profilt')
 assert.equal(r.stable,true);assert.equal(r.mergeable,true)
 assert.deepEqual(r.file,profileCounts(incoming))
 assert.equal(r.added.notes,1);assert.equal(r.added.measurements,1)
 assert.equal(r.lostOnFullRestore.notes,1);assert.equal(r.lostOnFullRestore.measurements,0)
 assert.deepEqual(dryRestore(restored,restored).added,{measurements:0,notes:0,drafts:0,favorites:0,goals:0,observations:0})
 assert.throws(()=>dryRestore(current,{...incoming,history:[{...incoming.history[0],d:{t:['x',99,0,1]}}]}))
 console.log('OK próbavisszaállítás')
}
