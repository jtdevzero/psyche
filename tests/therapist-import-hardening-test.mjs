// 10.99 · terapeutamód: importált ügyfélfájl érvényesítése (HTML-injekció az értékmezőben, érvénytelen időpontok, null d-elem),
// importkorlátok, memóriatörlés zároláskor (böngészős teszt: browser-therapist-hardening-test.mjs), prototípus-kulcsok. Csak fiktív adat.
import assert from 'node:assert/strict'
import {thEmpty,thAddClient,thRecordResult,thSeries,thExportClient,thImportClient,thDeleteClient,thSealVault,thOpenVault,thMergeVaults,TH_FORMAT,TH_CLIENT_FORMAT,TH_MAX_RESULTS,TH_MAX_SESSIONS,TH_MAX_TASKS} from '../src/core/therapist.mjs'
const PW='tesztjelszo-1234'
const crafted=async(mut)=>{
 const w=thEmpty(),cid=thAddClient(w,{code:'K-HX'})
 thRecordResult(w,cid,'phq9',{d:{total:['PHQ-9',3,0,27]},h:'',crisis:[]})
 mut(w.clients[cid])
 return thExportClient(w,cid,PW)
}
const imp=async mut=>{const v=thEmpty();const id=await thImportClient(v,await crafted(mut),PW);return v.clients[id]}
// a) HTML-injekció: sztring az érték-mezőben nem maradhat meg számként
{
 const c=await imp(c=>{c.results.push({id:'r1',time:1700000000000,test:'phq9',d:{total:['x','<b data-pwn=1>..</b>',0,27],bad:'<b>',arr:['a','<i>',0,1],ok:['Jó',5,0,10]},h:'',crisis:[]})})
 const r=c.results.find(x=>x.id==='r1')
 assert.deepEqual(r.d,{ok:['Jó',5,0,10]})
 assert.ok(!JSON.stringify(c).includes('data-pwn'))
 for(const row of thSeries(c,'phq9'))assert.ok(row.value===null||Number.isFinite(row.value))
}
// b) érvénytelen időpontok: mind a `new Date(t).toISOString()` tartományában
{
 const c=await imp(c=>{
  c.results.push({id:'r2',time:1e300,test:'phq9',d:{total:['x',1,0,5]},h:'',crisis:[]},{id:'r3',time:-9e15,test:'phq9',d:{total:['x',1,0,5]},h:'',crisis:[]},{id:'r4',time:8.64e15+1,test:'phq9',d:{total:['x',1,0,5]},h:'',crisis:[]})
  c.sessions.push({id:'s1',time:1e300,date:'2026-12-06',minutes:5,tags:[],intensity:null,note:'',next:''})
  c.tasks=[{nonce:'b'.repeat(32),tests:['phq9'],issued:1e300,used:-1e300,revoked:false},{nonce:'c'.repeat(32),tests:['phq9'],issued:8.64e15+1,used:null,revoked:false}]
  c.created=1e300
 })
 const all=[c.created,...c.results.map(r=>r.time),...c.sessions.map(s=>s.time),...c.tasks.flatMap(t=>[t.issued,t.used].filter(x=>x!=null))]
 for(const t of all)assert.doesNotThrow(()=>new Date(t).toISOString(),'érvénytelen időpont: '+t)
}
// null / nem tömb d-elem nem dönti el a thSeries-t (akkor sem, ha a tároló régi vagy kézzel módosított)
{
 const c={results:[{id:'a',test:'t',time:1,d:{total:null}},{id:'b',test:'t',time:2,d:{total:'x'}},{id:'c',test:'t',time:3,d:null},{id:'d',test:'t',time:4,d:{total:['L',4,0,9]}},{id:'e',test:'t',time:5,d:{total:['L',6,0,9]}}]}
 const s=thSeries(c,'t');assert.equal(s.length,5);assert.equal(s[4].change,2);assert.equal(s[0].value,null)
 assert.deepEqual(thSeries({results:[{id:'z',test:'t',time:1,d:{a:null,b:['B',2,0,3]}}]},'t').map(r=>r.value),[2])
}
// d) számkorlátok és fájlméret
{
 const w=thEmpty(),cid=thAddClient(w,{code:'K-CAP'})
 const mk=async n=>{const x=structuredClone(w.clients[cid]);Object.assign(x,n);return x}
 const sealFile=async o=>{const v=thEmpty();v.clients[cid]=o;return thExportClient(v,cid,PW)}
 const big=Array.from({length:TH_MAX_RESULTS+1},(_,i)=>({id:'r'+i,time:1,test:'phq9',d:{total:['x',1,0,5]},h:'',crisis:[]}))
 await assert.rejects(async()=>thImportClient(thEmpty(),await sealFile(await mk({results:big})),PW),/túl sok elemet/)
 await assert.rejects(async()=>thImportClient(thEmpty(),await sealFile(await mk({sessions:Array.from({length:TH_MAX_SESSIONS+1},()=>({date:'2026-01-01',minutes:5}))})),PW),/túl sok elemet/)
 await assert.rejects(async()=>thImportClient(thEmpty(),await sealFile(await mk({tasks:Array.from({length:TH_MAX_TASKS+1},()=>({}))})),PW),/túl sok elemet/)
 const ok=await sealFile(await mk({results:big.slice(0,50)}));await thImportClient(thEmpty(),ok,PW)
 // 50 MB-nál nagyobb lezárt tartalom elutasított, még a visszafejtés előtt
 await assert.rejects(()=>thOpenVault({format:TH_FORMAT,salt:'AAAAAAAAAAAAAAAAAAAAAA==',iv:'AAAAAAAAAAAAAAAA',payload:'A'.repeat(72*1024*1024)},PW),/50 MB/)
 await assert.rejects(()=>thImportClient(thEmpty(),{format:TH_CLIENT_FORMAT,salt:'AAAAAAAAAAAAAAAAAAAAAA==',iv:'AAAAAAAAAAAAAAAA',payload:'A'.repeat(72*1024*1024)},PW),/50 MB/)
}
// e) prototípus-kulcsok
{
 const v=thEmpty();thAddClient(v,{code:'K-P'})
 for(const id of ['__proto__','constructor','toString','hasOwnProperty'])assert.throws(()=>thDeleteClient(v,id),/Ismeretlen ügyfél/,id)
 assert.equal(Object.keys(v.clients).length,1)
 const m=thMergeVaults(thEmpty(),thEmpty(),v);assert.equal(Object.keys(m.vault.clients).length,1)
}
console.log('therapist-import-hardening-test: rendben')
