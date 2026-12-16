// Terapeutatároló optimista verziókezelése (10.67): két „fül” egyazon tárolón, ütközés, értesítés, régi (rev nélküli) tároló, összefésülés. Csak fiktív adat.
import assert from 'node:assert/strict'
import {fakeIdb,fakeChannels} from './lib-fake-idb.mjs'
import {thEmpty,thSealVault,thOpenVault,thAddClient,thAddSession,thAssign,thIssueTask,thDeleteClient,thMergeVaults,thOpenStore,ThConflict,TH_FORMAT} from '../src/core/therapist.mjs'
const PW='tesztjelszo-1234'
const tick=()=>new Promise(r=>setTimeout(r,5))
const fake=fakeIdb(),mk=fakeChannels()
const msgs=[]
const chA=mk(),chB=mk(),spy=mk();spy.onmessage=e=>msgs.push(e.data)
const A=thOpenStore(fake.idb,{channel:chA}),B=thOpenStore(fake.idb,{channel:chB})
const seen=[];B.onChange(r=>seen.push(r))

// 1. üres tároló: rev=0, az első mentés rev=1
assert.deepEqual(await A.read(),{sealed:undefined,rev:0})
const v0=thEmpty();v0.settings.consent=true
const c1=thAddClient(v0,{code:'K-014',alias:'Kék'}),c2=thAddClient(v0,{code:'K-015'})
thAddSession(v0,c1,{date:'2026-12-01',minutes:50,note:'FIKTÍV-A'})
const s0=await thSealVault(v0,PW)
assert.equal(await A.save(s0,0),1)
const ra=await A.read(),rb=await B.read()
assert.equal(ra.rev,1);assert.equal(rb.rev,1)
assert.equal(rb.sealed.format,TH_FORMAT);assert.ok(!('rev' in rb.sealed),'a rev nem kerül a lezárt rekordba')
assert.deepEqual([...fake.stores.vault.keys()].sort(),['rev','sealed'])
await tick();assert.deepEqual(seen,[1],'a másik fül értesítést kap')
assert.deepEqual(msgs,[{rev:1}],'a csatornán csak a rev szám megy át, adat nem')

// 2. két fül ugyanabból a revből dolgozik: az első ír, a második ütközést kap, és NEM ír felül
const vA=await thOpenVault(ra.sealed,PW),vB=await thOpenVault(rb.sealed,PW)
thAddSession(vA,c1,{date:'2026-12-02',minutes:45,note:'FIKTÍV-A2'})
assert.equal(await A.save(await thSealVault(vA,PW),ra.rev),2)
const stored2=structuredClone(fake.stores.vault.get('sealed'))
thAddSession(vB,c1,{date:'2026-12-03',minutes:30,note:'FIKTÍV-B2'})
const sB=await thSealVault(vB,PW)
await assert.rejects(()=>B.save(sB,rb.rev),e=>e instanceof ThConflict&&e.name==='ThConflict'&&/Másik lapon/.test(e.message))
assert.deepEqual(fake.stores.vault.get('sealed'),stored2,'a tároló tartalma ütközésnél nem változhat')
assert.equal(fake.stores.vault.get('rev'),2)
await tick();assert.deepEqual(seen,[1,2])
assert.equal(msgs.length,2)

// 3. összefésülés: mindkét módosítás megmarad
const base=thEmpty();Object.assign(base,JSON.parse(JSON.stringify(await thOpenVault(ra.sealed,PW))))
const remote=await thOpenVault((await A.read()).sealed,PW)
const m=thMergeVaults(base,vB,remote)
const notes=m.vault.clients[c1].sessions.map(s=>s.note).sort()
assert.deepEqual(notes,['FIKTÍV-A','FIKTÍV-A2','FIKTÍV-B2'])
assert.equal(Object.keys(m.vault.clients).length,2)
const r3=await B.read()
assert.equal(await B.save(await thSealVault(m.vault,PW),r3.rev),3,'az összefésült állapot a friss reven menthető')

// 4. végleges törlés: a másik lapon törölt ügyfél nem támad fel, a helyben törölt törölt marad
{
 const cur=await A.read(),curV=await thOpenVault(cur.sealed,PW),baseJson=JSON.parse(JSON.stringify(curV))
 const lateB=await thOpenVault(cur.sealed,PW)        // B ebből a revből dolgozik
 thDeleteClient(curV,c1);await A.save(await thSealVault(curV,PW),cur.rev)  // A véglegesen töröl
 thAddSession(lateB,c1,{date:'2026-12-04',minutes:20,note:'FIKTÍV-B-KÉSŐ'})
 const newC=thAddClient(lateB,{code:'K-016'})
 await assert.rejects(async()=>B.save(await thSealVault(lateB,PW),cur.rev),ThConflict)
 const rem=await thOpenVault((await A.read()).sealed,PW)
 const mm=thMergeVaults(baseJson,lateB,rem)
 assert.ok(!mm.vault.clients[c1],'a törölt ügyfél nem állítható vissza')
 assert.ok(!JSON.stringify(mm.vault).includes('FIKTÍV-B-KÉSŐ')&&!JSON.stringify(mm.vault).includes('FIKTÍV-A2'))
 assert.ok(mm.vault.clients[newC]&&mm.vault.clients[c2],'az új és a többi ügyfél megmarad')
 // helyben törölt ügyfél: a másik lap módosítása nem hozza vissza
 const l2=JSON.parse(JSON.stringify(baseJson));delete l2.clients[c1]
 const r2=JSON.parse(JSON.stringify(baseJson));thAddSession(r2,c1,{date:'2026-12-05',minutes:10,note:'X'})
 assert.ok(!thMergeVaults(baseJson,l2,r2).vault.clients[c1])
}

// 5. azonosító- és kódütközés új elemeknél: semmi nem vész el, a kód nem duplázódik
{
 const b=thEmpty(),id=thAddClient(b,{code:'K-001'})
 const l=JSON.parse(JSON.stringify(b)),r=JSON.parse(JSON.stringify(b))
 thAddSession(l,id,{date:'2026-12-01',minutes:10,note:'L'});thAddSession(r,id,{date:'2026-12-01',minutes:10,note:'R'})
 l.clients[id].sessions[0].id=r.clients[id].sessions[0].id='sUTK'
 l.clients.cL={id:'cL',code:'K-002',alias:'',created:1,sessions:[],assigned:[],results:[],tasks:[]}
 r.clients.cR={id:'cR',code:'k-002',alias:'',created:2,sessions:[],assigned:[],results:[],tasks:[]}
 const mm=thMergeVaults(b,l,r)
 assert.deepEqual(mm.vault.clients[id].sessions.map(s=>s.note).sort(),['L','R'])
 assert.equal(new Set(mm.vault.clients[id].sessions.map(s=>s.id)).size,2)
 assert.deepEqual(Object.values(mm.vault.clients).map(c=>c.code.toLowerCase()).sort(),['k-001','k-002','k-002-2'])
 assert.equal(mm.notes.length,1)
}

// 6. feladat: a felhasznált állapot és a kiosztás összefésülése
{
 const b=thEmpty(),id=thAddClient(b,{code:'K-001'});thAssign(b,id,'phq9')
 const l=JSON.parse(JSON.stringify(b));thAssign(l,id,'gad7')
 const r=JSON.parse(JSON.stringify(b));thAssign(r,id,'ysq')
 l.clients[id].assigned=l.clients[id].assigned.filter(x=>x!=='phq9')
 const mm=thMergeVaults(b,l,r)
 assert.deepEqual(mm.vault.clients[id].assigned.sort(),['gad7','ysq'])
 const t=await thIssueTask(b,id,['phq9'],'feladat-jelszo-1234')
 assert.ok(t.format)
 const l2=JSON.parse(JSON.stringify(b)),r2=JSON.parse(JSON.stringify(b))
 l2.clients[id].tasks[0].used=123;r2.clients[id].tasks[0].revoked=true
 const t2=thMergeVaults(b,l2,r2).vault.clients[id].tasks
 assert.equal(t2.length,1);assert.equal(t2[0].used,123);assert.equal(t2[0].revoked,true)
}

// 7. régi (rev nélküli) tároló: betöltődik rev=0-val, a régi hívó (várt rev nélkül) is ment, a rev ettől nő
{
 const old=fakeIdb(),vOld=thEmpty();vOld.settings.consent=true;thAddClient(vOld,{code:'K-777',alias:'Régi'})
 const sealedOld=await thSealVault(vOld,PW)
 await new Promise(ok=>{const q=old.idb.open();q.onupgradeneeded=()=>q.result.createObjectStore('vault');q.onsuccess=()=>ok()})
 old.stores.vault.set('sealed',structuredClone(sealedOld))   // 10.66-os állapot: csak a lezárt rekord
 assert.ok(!old.stores.vault.has('rev'))
 const S=thOpenStore(old.idb,{channel:null})
 const r=await S.read();assert.equal(r.rev,0)
 assert.deepEqual(await S.load(),sealedOld,'a régi load() változatlanul a lezárt rekordot adja')
 assert.equal((await thOpenVault(r.sealed,PW)).clients[Object.keys(vOld.clients)[0]].code,'K-777')
 assert.equal(await S.save(sealedOld,r.rev),1)
 assert.equal(await S.save(sealedOld),2,'a régi, rev nélküli hívás nem ütközik, de a számláló nő')
 await assert.rejects(()=>S.save(sealedOld,1),ThConflict)
 // sérült rev érték 0-nak számít
 old.stores.vault.set('rev','x');assert.equal((await S.read()).rev,0)
 // törlés: a rev nő, a lezárt rekord eltűnik, régi állapotú lap nem írhat vissza
 old.stores.vault.set('rev',5);assert.equal(await S.wipe(),6)
 assert.equal((await S.read()).sealed,undefined)
 await assert.rejects(()=>S.save(sealedOld,5),ThConflict)
}
chA.close();chB.close();spy.close();A.close();B.close()
console.log('terapeuta rev: OK 2 fül, ütközés, értesítés (csak rev), összefésülés, régi tároló rev=0, törlés végleges')
