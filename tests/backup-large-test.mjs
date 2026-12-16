// Nagyadatos mentés–visszaállítás: veszteségmentesség (onismeret #190 tanulsága).
import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
import {readProfile,mergeProfile,seal,unpack,dryRestore} from '../backup.mjs'
const same=(a,b,msg)=>{try{assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)))}catch{throw new Error(msg)}} // a részletes különbség nagy adatnál elfogyasztja a memóriát
const NOTES=+(process.env.N||600),ROUNDS=+(process.env.R||20)
const long=n=>Array.from({length:n},(_,i)=>'Egy hosszabb, ékezetes „idézetes” mondat – árvíztűrő tükörfúrógép #'+i+' 😊 <b>nem html</b> & "idézőjel".').join('\n')
const state={favorites:['bf','ysq'],goals:[{id:'bf',time:5,done:true,due:'2026-12-30',text:'Cél'}],drafts:{},notes:[],history:[]}
for(let i=0;i<NOTES;i++)state.notes.unshift({id:i%3?'ysq':null,time:1000+i,text:'Bejegyzés '+i+'\n'+long(20+i%40)})
let time=1
for(const [id,t] of Object.entries(tests)){
 state.drafts[id]={a:{1:0},pos:0,updated:1,flags:[1,t.items.length]}
 for(let k=0;k<ROUNDS;k++){
  const pick=k%3
  const r=t.evaluate(Object.fromEntries(t.items.map(i=>{const o=t.options(i);return [i.n,o[pick===0?0:pick===1?o.length-1:Math.floor(o.length/2)].v]})))
  state.history.unshift({id,time:time++,d:r.d,h:r.h,safety:false})
}}
const plain=JSON.parse(JSON.stringify({version:1,...state}))
const bytes=Buffer.byteLength(JSON.stringify(plain))
const restored=readProfile(plain)
assert.equal(restored.notes.length,NOTES)
assert.equal(restored.history.length,Object.keys(tests).length*ROUNDS)
same(restored,state,'sima mentés–visszaállítás eltér')
const password='nagyadat-teszt-1234'
const locked=await seal(state,password)
const opened=await unpack(locked,password)
same(opened,state,'titkosított mentés–visszaállítás eltér')
same(mergeProfile(restored,restored),restored,'összefésülés önmagával nem idempotens')
// egy jegyzet módosítása után az összefésülés semmit nem veszít
const incoming=structuredClone(restored);incoming.notes.push({id:null,time:99999,text:'Új'})
assert.equal(mergeProfile(restored,incoming).notes.length,NOTES+1)
// próbavisszaállítás nagy adaton: nem módosít, és a teljes körút után nem veszne el semmi
const snapshot=JSON.stringify(restored)
const dry=dryRestore(restored,opened)
assert.equal(JSON.stringify(restored),snapshot,'a próbavisszaállítás nem módosít')
assert.equal(dry.stable,true);assert.equal(dry.file.notes,NOTES)
assert.ok(Object.values(dry.lostOnFullRestore).every(n=>n===0)&&Object.values(dry.added).every(n=>n===0),'azonos mentésnél nincs veszteség és nincs új elem')
// terapeutatároló nagy adaton: több száz ülés és eredmény, feladatokkal, lezárás–megnyitás és ügyfélexport veszteségmentes
{
 const {thEmpty,thAddClient,thAddSession,thAssign,thRecordResult,thIssueTask,thSealVault,thOpenVault,thExportClient,thImportClient,thDeleteClient}=await import('../src/core/therapist.mjs')
 const v=thEmpty(),ids=['K-101','K-102','K-103'].map(code=>thAddClient(v,{code}))
 const SES=+(process.env.TS||400)
 for(const [n,id] of ids.entries()){
  for(let i=0;i<SES;i++)thAddSession(v,id,{date:'2026-'+String(1+i%12).padStart(2,'0')+'-'+String(1+i%28).padStart(2,'0'),minutes:50,tags:['ED','Védő mód'],intensity:i%11,note:'FIKTÍV '+n+'/'+i+'\n'+long(5),next:'lépés '+i})
  thAssign(v,id,'phq9')
  for(let i=0;i<150;i++)thRecordResult(v,id,'phq9',{d:{total:['PHQ-9',i%28,0,27]},h:'sáv '+i,crisis:i%50===0?['severe-mood']:[]})
  await thIssueTask(v,id,['phq9'],'feladat-jelszo-1234')
 }
 const sealed=await thSealVault(v,password)
 const back=await thOpenVault(sealed,password)
 same(back,v,'terapeutatároló körútja eltér')
 assert.equal(back.clients[ids[0]].sessions.length,SES);assert.equal(back.clients[ids[2]].results.length,150)
 const file=await thExportClient(v,ids[1],password)
 const v2=thEmpty();const nid=await thImportClient(v2,file,password)
 same(v2.clients[nid].sessions,v.clients[ids[1]].sessions,'ügyfélexport sessions eltér');same(v2.clients[nid].results,v.clients[ids[1]].results,'ügyfélexport results eltér')
 thDeleteClient(v,ids[0])
 const after=JSON.stringify(await thOpenVault(await thSealVault(v,password),password))
 assert.ok(!after.includes('K-101')&&!after.includes('FIKTÍV 0/'),'a törölt ügyfél nem marad a tárolóban');assert.ok(after.includes('FIKTÍV 1/5'))
}
console.log('OK nagyadat:',NOTES,'jegyzet,',restored.history.length,'mérés,',(bytes/1048576).toFixed(1),'MB, sima és titkosított körút veszteségmentes')
