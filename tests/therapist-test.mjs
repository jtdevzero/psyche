// Terapeutamód (10/B): elkülönítés, titkosítás, zárolás, törlés, export/import, régi mentések. Csak fiktív adat.
import assert from 'node:assert/strict'
import {thEmpty,thSealVault,thOpenVault,thAddClient,thAddSession,thAssign,thRecordResult,thDeleteClient,thSeries,thExportClient,thImportClient,thIdleLock,thValidCode,thCheckAlias,TH_DB,TH_FORMAT} from '../src/core/therapist.mjs'
import {thIssueTask,thRevokeTask,thOpenTask,thSealReturn,thImportReturn,thCleanResult,thNormalizeVault,TH_TASK_FORMAT,TH_RETURN_FORMAT} from '../src/core/therapist.mjs'
import {thReportHtml} from '../src/features/therapist-report.mjs'
import {readFileSync} from 'node:fs'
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


// 9. migráció: a 10.20 előtti (feladatmező nélküli) tároló és ügyfélfájl adatvesztés nélkül betölthető, majd újrazárható
const OLDPW='regi-fiktiv-jelszo-1'
const fx=n=>JSON.parse(readFileSync(new URL('./fixtures/'+n,import.meta.url),'utf8'))
const oldVault=await thOpenVault(fx('th-vault-pre1020.json'),OLDPW)
const oc=Object.values(oldVault.clients)[0]
assert.equal(oc.code,'K-001');assert.equal(oc.sessions[0].note,'FIKTÍV-RÉGI-JEGYZET');assert.equal(oc.results[0].d.total[1],7)
assert.deepEqual(oc.tasks,[],'a hiányzó tasks mező pótlódik')
const oldAgain=await thOpenVault(await thSealVault(oldVault,PW),PW)
assert.deepEqual(oldAgain,oldVault,'az újrazárt, migrált tároló azonos')
const oldImp=thEmpty();const oid=await thImportClient(oldImp,fx('th-client-pre1020.json'),OLDPW)
assert.deepEqual(oldImp.clients[oid].tasks,[]);assert.equal(oldImp.clients[oid].sessions.length,1)
assert.throws(()=>thNormalizeVault({clients:null}),/sérült/)
// 10. feladatkiadás és visszaadott fájl: egyszer használható, titkosított, tételes válasz nélkül
const tv=thEmpty();const tc=thAddClient(tv,{code:'K-030',alias:'Piros'});const tc2=thAddClient(tv,{code:'K-031'})
await assert.rejects(()=>thIssueTask(tv,tc,['phq9'],'tesztjelszo-1234'),/kiosztott/)
thAssign(tv,tc,'phq9');thAssign(tv,tc,'gad7')
await assert.rejects(()=>thIssueTask(tv,tc,['phq9'],'rovid'),/legalább 12/)
assert.equal(tv.clients[tc].tasks.length,0,'sikertelen kiadás nem hagy nyitott feladatot')
const TPW='feladat-jelszo-1234',RPW='visszaadott-jelszo-12'
const taskFile=await thIssueTask(tv,tc,['phq9','gad7'],TPW)
assert.equal(taskFile.format,TH_TASK_FORMAT)
for(const x of ['K-030','Piros','phq9','gad7'])assert.ok(!JSON.stringify(taskFile).includes(x),'olvasható adat a feladatfájlban: '+x)
await assert.rejects(()=>thOpenTask(taskFile,'rossz-jelszo-1234'),/Hibás jelszó/)
const vaultFile=await thSealVault(tv,TPW)
await assert.rejects(()=>thOpenTask(vaultFile,TPW),/nem terapeutamódos/)
const task=await thOpenTask(taskFile,TPW)
assert.equal(task.code,'K-030');assert.deepEqual(task.tests,['phq9','gad7'])
const res=[{test:'phq9',d:{total:['PHQ-9',21,0,27]},h:'súlyos',crisis:['self-harm','severe-mood','ismeretlen'],time:Date.now()-1000},{test:'gad7',d:{total:['GAD-7',5,0,21]},h:'',crisis:[],ext:{high:{a:[1,2]}}}]
const retFile=await thSealReturn(task,res,RPW)
assert.equal(retFile.format,TH_RETURN_FORMAT)
for(const x of ['K-030','súlyos','PHQ-9','self-harm'])assert.ok(!JSON.stringify(retFile).includes(x),'olvasható adat a visszaadott fájlban: '+x)
await assert.rejects(()=>thSealReturn(task,[{test:'ysq',d:{t:['x',1,0,2]}}],RPW),/hibás/)
await assert.rejects(()=>thSealReturn(task,[{test:'phq9',d:{t:['x',99,0,2]}}],RPW),/hibás/)
await assert.rejects(()=>thSealReturn(task,[{test:'phq9',d:{'__proto__':['x',1,0,2]}}],RPW),/hibás/)
await assert.rejects(()=>thSealReturn(task,[],RPW),/Nincs/)
// rossz jelszó, idegen tároló és másik ügyfél nem fogadja el
await assert.rejects(()=>thImportReturn(tv,retFile,'rossz-jelszo-1234'),/Hibás jelszó/)
await assert.rejects(()=>thImportReturn(thEmpty(),retFile,RPW),/nincs kiadott feladat/)
const imp=await thImportReturn(tv,retFile,RPW)
assert.equal(imp.cid,tc);assert.equal(imp.count,2);assert.deepEqual(imp.crisis.sort(),['self-harm','severe-mood'])
assert.equal(tv.clients[tc].results.length,2);assert.equal(tv.clients[tc2].results.length,0,'másik ügyfélhez nem kerül adat')
assert.equal(tv.clients[tc].results.find(r=>r.test==='phq9').via,'file')
assert.ok(tv.clients[tc].tasks[0].used)
await assert.rejects(()=>thImportReturn(tv,retFile,RPW),/már felhasználták/)
assert.equal(tv.clients[tc].results.length,2,'a második betöltés nem ír semmit')
// visszavonás: a visszavont feladat visszaadott fájlja elutasított, a felhasznált nem vonható vissza
const f2=await thIssueTask(tv,tc,['phq9'],TPW);const t2=await thOpenTask(f2,TPW)
const r2=await thSealReturn(t2,[res[0]],RPW)
thRevokeTask(tv,tc,t2.nonce)
await assert.rejects(()=>thImportReturn(tv,r2,RPW),/visszavonták/)
assert.throws(()=>thRevokeTask(tv,tc,task.nonce),/felhasználták/)
// a tároló újrazárva is megőrzi a feladatokat
const tv2=await thOpenVault(await thSealVault(tv,PW),PW);assert.equal(tv2.clients[tc].tasks.length,2)
// 11. a visszaadott eredmény tisztítása: ismeretlen krízisfajta és jövőbeli időpont nem marad meg
const cl=thCleanResult({test:'phq9',d:{total:['x',1,0,2]},crisis:['x','substance'],time:Date.now()+9e12},['phq9'])
assert.deepEqual(cl.crisis,['substance']);assert.ok(cl.time<=Date.now()+1000)
// 12. nyomtatható összefoglaló: escape, ügyfélváltozat jegyzet nélkül, terapeutaváltozat jegyzettel, krízisblokk mindkettőben
const rc=thEmpty();const rid=thAddClient(rc,{code:'K-040',alias:'Ár<b>'});const rcl=rc.clients[rid]
thAddSession(rc,rid,{date:'2026-12-05',minutes:50,tags:['ED<i>'],intensity:3,note:'TITOK-JEGYZET <script>x</script>',next:'TITOK-LÉPÉS'})
thRecordResult(rc,rid,'phq9',{d:{total:['PHQ-9 <b>',12,0,27]},h:'közepes <img src=x>',crisis:['self-harm']})
await new Promise(r=>setTimeout(r,3))
thRecordResult(rc,rid,'phq9',{d:{total:['PHQ-9 <b>',9,0,27]},h:'',crisis:[]})
const titles={phq9:'PHQ-9 <hangulat>'}
const forClient=thReportHtml(rcl,{titles,withNotes:false,crisisBlock})
const forTherapist=thReportHtml(rcl,{titles,withNotes:true,crisisBlock})
for(const html of [forClient,forTherapist]){
 assert.ok(!/<script|<img|<b>|<i>/.test(html),'escape-elés')
 assert.match(html,/116-123/);assert.match(html,/112/);assert.match(html,/K-040/)
 assert.match(html,/Nem diagnózis/);assert.match(html,/<caption>/)
}
assert.ok(!forClient.includes('TITOK')&&!forClient.includes('Ülésnapló')&&!forClient.includes('Ár&lt;b&gt;'),'az ügyfélváltozatban nincs jegyzet, címke, álnév')
assert.ok(forTherapist.includes('TITOK-JEGYZET &lt;script&gt;')&&forTherapist.includes('TITOK-LÉPÉS')&&forTherapist.includes('Ár&lt;b&gt;'))
assert.match(forClient,/Nem vagy egyedül/);assert.match(forTherapist,/Az ügyfél válasza/)
assert.match(thReportHtml(rc.clients[thAddClient(rc,{code:'K-041'})],{withNotes:false,crisisBlock}),/Még nincs rögzített eredmény/)
console.log('terapeutamód: OK')
