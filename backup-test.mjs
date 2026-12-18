import assert from 'node:assert/strict'
import {tests} from './bank.mjs'
import {readProfile,mergeProfile,seal,unpack,dryRestore,profileCounts,diffProfile,planImport} from './backup.mjs'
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

// 10.65: 14 napos útvonal a napló-objektumban (route-ÉÉÉÉ-HH-NN); a régi mentés (útvonal nélkül) hibátlanul betöltődik
{
 const rt=(values,text='start',time=10)=>({time,text,values})
 const v=n=>Array.from({length:14},(_,i)=>i<n?1:0)
 const withLog=log=>({...plain,log})
 assert.equal(readProfile(plain).log,undefined,'útvonal nélküli régi mentés változatlan')
 const old=readProfile(withLog({'checkin-2026-12-01':{time:3,text:'',values:[1,2,3]}}))
 assert.equal(Object.keys(old.log).some(k=>k.startsWith('route-')),false)
 const ok=readProfile(withLog({'route-2026-12-01':rt(v(5))}))
 assert.deepEqual(ok.log['route-2026-12-01'].values,v(5))
 for(const bad of [{'route-2026-12-01':rt(v(5).slice(1))},{'route-2026-12-01':rt(v(5).map(x=>x*2))},{'route-2026-13-01':rt(v(1))},{'route-2026-12-01':rt(v(1),'Nagy Betű')},{'route-2026-12-01':rt(v(1),'')},{'route-x':rt(v(1))},{'route-2026-12-01':{...rt(v(1)),text:5}}])
  assert.throws(()=>readProfile(withLog(bad)),Error,'érvénytelen útvonal: '+Object.keys(bad))
 const a=readProfile(withLog({'route-2026-12-01':rt([1,1,0,0,0,0,0,0,0,0,0,0,0,0],'start',20)})),b=readProfile(withLog({'route-2026-12-01':rt([0,1,1,0,0,0,0,0,0,0,0,0,0,1],'start',30),'route-2026-11-01':rt(v(14))}))
 const m=mergeProfile(a,b).log
 assert.deepEqual(m['route-2026-12-01'].values,[1,1,1,0,0,0,0,0,0,0,0,0,0,1]);assert.equal(m['route-2026-12-01'].time,30);assert.equal(m['route-2026-11-01'].values.length,14)
 assert.deepEqual(mergeProfile(a,a),a,'idempotens')
 // 10.77: ismeretlen (újabb kiadásból való) napló-kulcs elutasítva, érthető üzenettel; az üzenet kulcsa nem tartalmazza a bejegyzés tartalmát
 assert.throws(()=>readProfile(withLog({'future-2030-01-01':{time:5,text:'titok',values:[1]}})),/újabb kiadásból/)
 assert.throws(()=>readProfile(withLog({'future-2030-01-01':{time:5,text:'titok',values:[1]}})),e=>!/titok/.test(e.message))
 const sealed=await seal(ok,'utvonal-teszt-1234');assert.deepEqual(await unpack(sealed,'utvonal-teszt-1234'),ok)
 assert.equal(dryRestore(ok,ok).stable,true)
 console.log('OK 14 napos útvonal: mentés, érvénytelen kulcsok, összefésülés, titkosítás, régi mentés')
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

// 10.80 · J1 (jelölések uniója), J2 (diffProfile), J3 (tételenkénti egyesítés)
{
 const prof=(a,flags,extra={})=>({drafts:{who5:{a,flags,pos:0,updated:1}},history:[],notes:[],goals:[],favorites:[],log:{},...extra})
 const m=(x,y,c)=>mergeProfile(x,y,c)
 const eq=(a,b,msg)=>{if(JSON.stringify(a)!==JSON.stringify(b)){console.error('HIBA',msg,JSON.stringify(a),JSON.stringify(b));process.exit(1)}}
 eq(m(prof({1:0,2:1},[1,3]),prof({1:0,2:1},[2,3])).drafts.who5.flags,[1,2,3],'J1 jelölések uniója')
 eq(m(prof({1:0,2:1}),prof({1:0,2:1},[2])).drafts.who5.flags,[2],'J1 helyi jelölés nélkül')
 eq(m(prof({1:0,2:1},[2]),prof({1:0,2:1})).drafts.who5.flags,[2],'J1 fájl jelölés nélkül (régi mentés)')
 const once=m(prof({1:0,2:1}),prof({1:0,2:1},[2]));eq(m(once,prof({1:0,2:1},[2])).drafts.who5.flags,[2],'J1 ismételt import')
 eq(diffProfile(prof({1:0,2:1}),once).modified,['draft:who5:flags'],'J1 diff: csak jelölés')
 eq(diffProfile(once,m(once,prof({1:0,2:1},[2]))),{added:[],modified:[]},'J1 ismétlés: nincs változás')
 eq(diffProfile(prof({1:0,2:1}),{...prof({1:0,2:1}),drafts:{who5:{a:{1:0,2:1},flags:[],pos:5,updated:99}}}),{added:[],modified:[]},'puszta időbélyeg/pozíció nem változás')
 // J3: a csak helyi 2. válasz megmarad a fájl választása mellett is
 const loc=prof({0:0,1:1}),file=prof({1:1,2:1,3:2})
 eq(m(loc,file,{who5:'file'}).drafts.who5.a,{0:0,1:1,2:1,3:2},'J3 fájl nyer a vitás tételen, a többi megmarad')
 eq(m(loc,file,{who5:'local'}).drafts.who5.a,{0:0,1:1,2:1,3:2},'J3 helyi nyer')
 eq(m(prof({1:0,2:1}),prof({1:1,2:0}),{who5:{1:'file',2:'local'}}).drafts.who5.a,{1:1,2:1},'J3 tételenkénti döntés')
 // J2: megváltozott olvasási haladás, azonos elemszám
 const rd=t=>({...prof({}),drafts:{},log:{'read-ysq.ed':{time:1,text:t,values:[]}}})
 const a=rd('s:0;e:'),b=m(a,rd('s:1;e:'))
 eq(diffProfile(a,b).modified,['log:read-ysq.ed'],'J2 olvasási haladás bővül')
 eq(diffProfile(b,m(b,rd('s:1;e:'))),{added:[],modified:[]},'J2 ismétlés')
 {
  const l=prof({1:0}),f=prof({1:1})
  const open=planImport(l,f,{});assert.equal(open.open,1) // azonos számú válasz, azonos `updated`: nincs automatikus nyertes → nyitott
  const p1=planImport(prof({1:0,2:1}),prof({1:1,3:1}),{});assert.equal(p1.open,1);assert.equal(p1.canApply,false)
  const p2=planImport(prof({1:0,2:1}),prof({1:1,3:1}),{who5:{1:'file'}});assert.equal(p2.open,0);assert.deepEqual(p2.pending.drafts.who5.a,{1:1,2:1,3:1});assert.equal(p2.hasChanges,true)
 }
  // 10.85 · 7/14/30 napos útvonal: tárolás és import (a 14 napos változatlan), eltérő hosszú azonos kulcs nem keveredik
 {
  const rt=(n,k,days,text='start')=>({...prof({}),drafts:{},log:{[k]:{time:1,text,values:Array.from({length:n},(_,i)=>i<days?1:0)}}})
  for(const n of [7,14,30]){
   const f=rt(n,'route-2026-12-01',3);assert.deepEqual(readProfile({version:1,...f}).log['route-2026-12-01'].values.length,n)
   const m=mergeProfile(rt(n,'route-2026-12-01',3),rt(n,'route-2026-12-01',5));assert.equal(m.log['route-2026-12-01'].values.filter(Boolean).length,5)
  }
  assert.throws(()=>readProfile({version:1,...rt(10,'route-2026-12-01',1)}),/Érvénytelen/)
  const mixed=mergeProfile(rt(14,'route-2026-12-01',3),rt(7,'route-2026-12-01',7));assert.equal(mixed.log['route-2026-12-01'].values.length,14);assert.equal(mixed.log['route-2026-12-01'].values.filter(Boolean).length,3,'eltérő hossznál a helyi marad, a kész napok nem vesznek el')
  assert.equal(diffProfile(rt(14,'route-2026-12-01',3),mixed).modified.length,0)
 }
 // 10.90 · J6: azonos napi, eltérő hosszú programok külön kulcson megmaradnak, ismételt importnál nem duplikálódnak
 {
  const rt=(key,n,done,text)=>({...prof({}),drafts:{},log:{[key]:{time:1,text,values:Array.from({length:n},(_,i)=>i<done?1:0)}}})
  const a=rt('route-2026-12-17-7',7,2,'start7'),b=rt('route-2026-12-17-30',30,5,'start30')
  const m=mergeProfile(a,b);assert.deepEqual(Object.keys(m.log).sort(),['route-2026-12-17-30','route-2026-12-17-7'])
  assert.equal(planImport(a,b).hasChanges,true)
  const again=planImport(m,b);assert.equal(again.hasChanges,false);assert.equal(Object.keys(again.pending.log).length,2,'ismételt import nem duplikál')
  const old14=rt('route-2026-12-17',14,3,'start');assert.equal(Object.keys(mergeProfile(m,old14).log).length,3,'a régi 14 napos kulcs mellett is megmarad mindkettő')
 }
 // 10.96 · adaptív programok: az opcionális `meta` validációja, régi (meta nélküli) mentés, egyesítés, ismétlés
 {
  const rt=(meta,extra={})=>({...prof({}),drafts:{},log:{'route-2026-12-17':{time:5,text:'start',values:Array(14).fill(0),...(meta===undefined?{}:{meta}),...extra}}})
  const okMeta={paused:'2026-12-20',skip:3,goal:'Séta',practice:'Három csúszka',min:15,refl:{0:'Jó',13:'Zárás'}}
  assert.deepEqual(readProfile({version:1,...rt(okMeta)}).log['route-2026-12-17'].meta,okMeta,'az új mezők elfogadva és megmaradnak')
  assert.equal('meta' in readProfile({version:1,...rt(undefined)}).log['route-2026-12-17'],false,'régi mentés meta nélkül változatlan')
  assert.equal(readProfile({version:1,...rt({})}).log['route-2026-12-17'].meta,undefined,'üres meta eldobva')
  for(const bad of [{goal:7},{min:0},{min:601},{paused:'2026-02-30'},{skip:-1},{refl:{14:'x'}},{refl:{0:1}},{foo:1},'x',null,[]])assert.throws(()=>readProfile({version:1,...rt(bad)}),/Érvénytelen/,JSON.stringify(bad))
  assert.throws(()=>readProfile({version:1,...prof({}),drafts:{},log:{'day-2026-12-17':{time:5,text:'',values:Array(7).fill(1),meta:{goal:'x'}}}}),/Érvénytelen/,'meta csak útvonalon')
  const cur=rt({goal:'A'}),inc=rt({goal:'B',min:9})
  const m=mergeProfile(cur,inc);assert.equal(m.log['route-2026-12-17'].meta.goal,'A');assert.equal(m.log['route-2026-12-17'].meta.min,9)
  assert.equal(planImport(m,inc).hasChanges,false,'ismételt import nem változtat')
  assert.equal(planImport(rt(undefined),rt({goal:'B'})).hasChanges,true,'új meta változásként látszik')
  assert.equal(mergeProfile(rt({goal:'A'}),rt(undefined)).log['route-2026-12-17'].meta.goal,'A')
  const f=JSON.parse(JSON.stringify(rt(okMeta)));assert.equal(dryRestore(readProfile({version:1,...rt(undefined)}),readProfile({version:1,...f})).stable,true)
 }
 // 10.91 · J4: azonos kérdőívhez tartozó külön célok külön rekordok; a változáslista a tényleges hozzáadást mutatja
 {
  const g=(time,text,id='bf')=>({...prof({}),drafts:{},goals:[{id,time,text,done:false,due:''}]})
  const a=planImport(g(1,'A'),g(2,'B'));assert.equal(a.pending.goals.length,2);assert.deepEqual(a.delta.added,['goals:2']);assert.equal(a.hasChanges,true)
  const again=planImport(a.pending,g(2,'B'));assert.equal(again.pending.goals.length,2);assert.equal(again.hasChanges,false,'azonos fájl ismételt importja nem ad új célt')
  const same=planImport(g(5,'A'),g(5,'B'));assert.equal(same.pending.goals.length,2,'azonos időpontú, eltérő szövegű cél nem esik ki');assert.equal(same.hasChanges,true);assert.equal(same.delta.added.length,1)
  const dup=planImport(g(5,'A'),g(5,'A'));assert.equal(dup.pending.goals.length,1);assert.equal(dup.hasChanges,false)
 }
 // 10.91 · J5: az automatikus nyertes csak javaslat; a vitás tételt kifejezett döntés oldja fel
 {
  const more=planImport(prof({1:0,2:1}),prof({1:1,3:1,4:2}),{});assert.equal(more.open,1);assert.equal(more.canApply,false,'több válasz esetén sem alkalmazható döntés nélkül')
  const newer=planImport(prof({1:0},[],{}),{...prof({1:1}),drafts:{who5:{a:{1:1},flags:[],pos:0,updated:9}}},{});assert.equal(newer.open,1)
  const two=planImport(prof({1:0,2:0}),prof({1:1,2:1,3:1}),{});assert.equal(two.open,2)
  const one=planImport(prof({1:0,2:0}),prof({1:1,2:1,3:1}),{who5:{1:'file'}});assert.equal(one.open,1,'két vitás tételből egy döntés után egy marad nyitva');assert.equal(one.canApply,false)
  const bulk=planImport(prof({1:0,2:0}),prof({1:1,2:1,3:1}),{who5:'file'});assert.equal(bulk.open,0);assert.equal(bulk.canApply,true)
  const undone=planImport(prof({1:0,2:0}),prof({1:1,2:1,3:1}),{});assert.equal(undone.canApply,false,'visszavont döntés után újra tiltott')
  assert.deepEqual(prof({1:0,2:0}).drafts.who5.a,{1:0,2:0},'a terv nem módosítja a helyi profilt')
 }
 // 10.91 · J6 első lépés (régi, utótag nélküli kulcsok): a kihagyott, azonos kezdőnapú program megnevezése (hossz, kész napok); eltérő kezdőnapú program nem kimaradt
 {
  const rt=(day,n,done)=>({...prof({}),drafts:{},log:{['route-'+day]:{time:1,text:n===14?'start':'start'+n,values:Array.from({length:n},(_,i)=>i<done?1:0)}}})
  const p=planImport(rt('2026-12-17',7,2),rt('2026-12-17',30,5));assert.deepEqual(p.skipped,[{key:'route-2026-12-17',local:{days:7,done:2},file:{days:30,done:5}}])
  assert.equal(planImport(rt('2026-12-17',7,2),rt('2026-12-18',30,5)).skipped.length,0)
  assert.equal(planImport(rt('2026-12-17',14,2),rt('2026-12-17',14,5)).skipped.length,0,'azonos hosszú program egyesül, nem kimaradt')
 }
 console.log('10.80 import-egyesítés (J1–J5): rendben')
}
