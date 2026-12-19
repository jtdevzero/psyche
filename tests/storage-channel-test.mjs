// A storage.mjs BroadcastChannel-üzenete csak jelzés: hamis vagy érvénytelen üzenet nem állíthatja le a mentést,
// a valódi (tárolt rev-vel igazolt) frissebb állapot igen; a régi lapok sima számát is elfogadjuk, ellenőrzéssel.
import assert from 'node:assert/strict'
import {installFakeIdb} from './lib-fake-idb-store.mjs'
import {fakeChannels} from './lib-fake-idb.mjs'
const fake=installFakeIdb()
const mk=fakeChannels()
globalThis.BroadcastChannel=class{constructor(){return mk()}}
const {connectStore}=await import('../storage.mjs')
const blank=()=>({drafts:{},history:[],notes:[],goals:[],favorites:[]})
const tick=()=>new Promise(r=>setTimeout(r,20))
let n=0
const t=async(name,fn)=>{try{await fn();n++;console.log('ok  ',name)}catch(e){console.log('HIBA',name,'\n',e.message);process.exitCode=1}}
const reset=()=>{for(const k of [...fake.dbs.keys()])fake.dbs.delete(k)}
async function pair(){
 reset()
 const a=await connectStore(()=>{});await a.write(blank())
 let stale=0;const b=await connectStore(()=>{stale++})
 // egy harmadik csatorna a „támadó” szkript
 const evil=mk()
 return {a,b,evil,stale:()=>stale}
}
await t('hamis, nagy szám nem állítja le a mentést',async()=>{
 const {b,evil,stale}=await pair()
 evil.postMessage(999999);evil.postMessage({rev:999999});await tick()
 assert.equal(stale(),0)
 const s=b.read();s.favorites.push('who5');await b.write(s)
})
await t('érvénytelen típusok (string, tört, negatív, objektum rev nélkül, NaN) figyelmen kívül maradnak',async()=>{
 const {evil,stale}=await pair()
 for(const m of ['9','1.5',-3,{rev:'9'},{rev:1.5},{},null,undefined,[9],{rev:Infinity}])evil.postMessage(m)
 await tick();assert.equal(stale(),0)
})
await t('valódi frissebb mentés (új lap, {rev}) ütközést jelez',async()=>{
 const {a,b,stale}=await pair()
 const s=a.read();s.favorites.push('phq9');await a.write(s);await tick()
 assert.ok(stale()>=1)
 await assert.rejects(()=>b.write(b.read()))
})
await t('régi lap sima számú üzenete is elfogadott, ha a tárolt rev tényleg frissebb',async()=>{
 const {a,evil,stale}=await pair()
 // a tárolt rev-et egy másik kapcsolat léptette
 const c=await connectStore(()=>{});const s=c.read();s.favorites.push('x');await c.write(s)
 evil.postMessage(2);await tick()
 assert.ok(stale()>=1);void a
})
await t('régi lap sima száma, de a tárolt rev nem frissebb: nincs ütközés',async()=>{
 const {evil,stale}=await pair()
 evil.postMessage(50);await tick();assert.equal(stale(),0)
})
if(process.exitCode)process.exit(1)
console.log('storage-channel-test: '+n+' eset rendben')
