// Nagyadatos mentés–visszaállítás: veszteségmentesség (onismeret #190 tanulsága).
import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
import {readProfile,mergeProfile,seal,unpack} from '../backup.mjs'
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
console.log('OK nagyadat:',NOTES,'jegyzet,',restored.history.length,'mérés,',(bytes/1048576).toFixed(1),'MB, sima és titkosított körút veszteségmentes')
