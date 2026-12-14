// Terapeutamód (10/B): elkülönítés, titkosítás, zárolás, törlés, export/import, régi mentések. Csak fiktív adat.
import assert from 'node:assert/strict'
import {thEmpty,thSealVault,thOpenVault,thAddClient,thAddSession,thAssign,thRecordResult,thDeleteClient,thSeries,thExportClient,thImportClient,thIdleLock,thValidCode,thCheckAlias,TH_DB,TH_FORMAT} from '../src/core/therapist.mjs'
import {crisisBlock} from '../src/features/crisis.mjs'
import {readProfile,mergeProfile,seal,unpack} from '../backup.mjs'
const PW='tesztjelszo-1234'
const v=thEmpty()
const a=thAddClient(v,{code:'K-014',alias:'Kék'}),b=thAddClient(v,{code:'K-015'})
thAddSession(v,a,{date:'2026-12-01',minutes:50,tags:['ED','Védő mód'],intensity:6,note:'FIKTÍV-JEGYZET-A',next:'napló'})
thAssign(v,a,'phq9');thRecordResult(v,a,'phq9',{d:{total:['PHQ-9',12,0,27]},h:'',crisis:[]})
await new Promise(r=>setTimeout(r,5))
thRecordResult(v,a,'phq9',{d:{total:['PHQ-9',8,0,27]},h:'',crisis:[]})
thAddSession(v,b,{date:'2026-12-02',minutes:45,note:'FIKTÍV-JEGYZET-B'})
// 1. két ügyfél adata nem keveredik
assert.equal(v.clients[b].sessions.length,1);assert.equal(v.clients[b].results.length,0)
assert.ok(!JSON.stringify(v.clients[b]).includes('FIKTÍV-JEGYZET-A'))
assert.ok(!JSON.stringify(v.clients[a]).includes('FIKTÍV-JEGYZET-B'))
assert.deepEqual(thSeries(v.clients[a],'phq9').map(r=>r.value),[12,8]);assert.equal(thSeries(v.clients[a],'phq9')[1].change,-4)
// 2. titkosítás: a lezárt fájl nem tartalmaz olvasható adatot, rossz jelszó nem nyit, rövid jelszó nem fogadható el
const sealed=await thSealVault(v,PW)
assert.equal(sealed.format,TH_FORMAT)
const text=JSON.stringify(sealed)
for(const s of ['K-014','Kék','FIKTÍV','phq9','napló'])assert.ok(!text.includes(s),'olvasható adat a lezárt fájlban: '+s)
await assert.rejects(()=>thOpenVault(sealed,'rossz-jelszo-1234'),/Hibás jelszó/)
await assert.rejects(()=>thSealVault(v,'rovid'),/legalább 12/)
await assert.rejects(()=>thOpenVault({...sealed,payload:sealed.payload.slice(0,-8)+'AAAAAAAA'},PW),/Hibás jelszó/)
const back=await thOpenVault(sealed,PW)
assert.deepEqual(back,v)
// 3. személyes adatok mezői: csak kód és álnév
assert.ok(thValidCode('K-014'));for(const bad of ['','a b','K_1','-K1','x'.repeat(17),'Kiss Béla'])assert.ok(!thValidCode(bad),bad)
for(const bad of ['kiss.bela@example.com','06 30 123 4567','1980-01-02','http://x.hu','x'.repeat(31)])assert.throws(()=>thCheckAlias(bad),Error,bad)
assert.throws(()=>thAddClient(v,{code:'k-014'}),/már létezik/)
assert.throws(()=>thAddSession(v,a,{date:'ma',minutes:50}),/dátuma/)
assert.throws(()=>thAddSession(v,a,{date:'2026-12-01',minutes:0}),/időtartam/)
assert.throws(()=>thAddSession(v,'nincs',{date:'2026-12-01',minutes:5}),/Ismeretlen/)
// 4. végleges törlés: a törölt ügyfél nem állítható vissza, az újrazárt fájl más sót és IV-t kap
const before=sealed
thDeleteClient(v,a)
const after=await thSealVault(v,PW)
assert.notEqual(after.salt,before.salt);assert.notEqual(after.iv,before.iv)
const reopened=await thOpenVault(after,PW)
assert.ok(!reopened.clients[a]);assert.equal(Object.keys(reopened.clients).length,1)
assert.ok(!JSON.stringify(reopened).includes('FIKTÍV-JEGYZET-A'))
assert.throws(()=>thDeleteClient(v,a),/Ismeretlen/)
// 5. ügyfélenkénti export és import
const v2=thEmpty(),c=thAddClient(v2,{code:'K-020',alias:'Zöld'});thAddSession(v2,c,{date:'2026-12-03',minutes:50,note:'FIKTÍV-C'})
const file=await thExportClient(v2,c,PW+'x')
assert.ok(!JSON.stringify(file).includes('K-020'))
const v3=thEmpty();const imported=await thImportClient(v3,file,PW+'x')
assert.equal(v3.clients[imported].sessions[0].note,'FIKTÍV-C')
await assert.rejects(()=>thImportClient(v3,file,PW+'x'),/már van/)
await assert.rejects(()=>thImportClient(thEmpty(),file,'rossz-jelszo-1234'),/Hibás jelszó/)
await assert.rejects(()=>thImportClient(thEmpty(),sealed,PW),/nem terapeutamódos|nem megfelelő/)
// 6. inaktivitási zárolás
const timers=[];let locked=0
const idle=thIdleLock(5,()=>locked++,{setTimer:(f,ms)=>{timers.push({f,ms});return timers.length},clearTimer:()=>{}})
assert.equal(idle.ms,300000);assert.equal(timers[0].ms,300000)
idle.touch();assert.equal(timers.length,2)
timers.at(-1).f();assert.equal(locked,1)
// 7. a saját profil és a régi mentések terapeutamód nélkül is működnek, és nem hordoznak ügyféladatot
assert.notEqual(TH_DB,'psyche-v1');assert.ok(!TH_DB.startsWith('psyche-v4-'))
const old={version:1,favorites:['bf'],goals:[],drafts:{},notes:[{time:5,id:null,text:'saját jegyzet'}],history:[]}
const prof=readProfile(JSON.parse(JSON.stringify(old)))
assert.equal(prof.notes.length,1);assert.ok(!('clients' in prof)&&!('therapist' in prof))
const merged=mergeProfile(prof,prof);assert.ok(!('clients' in merged))
const own=await seal(prof,'sajat-jelszo-1234');assert.ok(!JSON.stringify(own).includes('clients'))
assert.equal((await unpack(own,'sajat-jelszo-1234')).notes.length,1)
// 8. krízisblokk terapeutanézetben
const block=crisisBlock(['self-harm'],'therapist')
assert.match(block,/116-123/);assert.match(block,/112/);assert.match(block,/Az ügyfél válasza/)
console.log('terapeutamód: OK')
