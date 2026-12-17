// 10.72 · P1 regresszió: újranyitás után az első helyben módosítás is kiíródik (a read() nem adhat élő objektumot).
// A STORAGE_ROOT környezeti változóval másik gyökér (pl. a régi main) is ellenőrizhető.
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import path from 'node:path'
import {installFakeIdb} from './lib-fake-idb-store.mjs'
const root=process.env.STORAGE_ROOT||path.resolve(import.meta.dirname,'..')
const fake=installFakeIdb()
const {connectStore}=await import(pathToFileURL(root+'/storage.mjs'))
const {migrate7}=await import(pathToFileURL(root+'/backup.mjs'))
const noop=()=>{}
const blank=()=>({drafts:{},history:[],notes:[],goals:[],favorites:[]})
const open=async(stale=noop)=>connectStore(stale)
const view=async()=>{const d=await open();return d.read()}
const mutate=async(fn,{pass}={})=>{const d=await open();const s=migrate7(d.read());fn(s);await d.write(s,pass);return s}
let n=0
const t=async(name,fn)=>{try{await fn();n++;console.log('ok  ',name)}catch(e){console.log('HIBA',name,'\n',e.message);process.exitCode=1}}
const reset=()=>{for(const k of [...fake.dbs.keys()])fake.dbs.delete(k)}
const W=(h,t0)=>({time:t0,id:'who5',h:null,d:{x:['x',1,0,5]},safety:false,revision:1})

await t('üres profil: első módosítás újranyitás után kiíródik',async()=>{
 reset()
 await mutate(s=>{s.favorites.push('who5')})
 await mutate(s=>{s.favorites.push('phq9')})
 assert.deepEqual((await view()).favorites,['who5','phq9'])
})
await t('piszkozat: első módosítás újranyitás után, azonnali második újranyitással',async()=>{
 reset()
 await mutate(s=>{s.drafts.who5={a:{1:0},pos:1,updated:1}})
 await mutate(s=>{s.drafts.who5.a[2]=1;s.drafts.who5.pos=2;s.drafts.who5.updated=5;s.drafts.who5.flags=[1]})
 const r=await view()
 assert.deepEqual(r.drafts.who5,{a:{1:0,2:1},pos:2,updated:5,flags:[1]})
 const r2=await view()
 assert.deepEqual(r2.drafts.who5,r.drafts.who5)
})
await t('régi „profile” rekordos tároló',async()=>{
 reset()
 const first=await open();await first.write(blank())
 fake.raw().set('profile',{...blank(),drafts:{who5:{a:{1:0},pos:1,updated:1}}})
 fake.raw().delete('draft/who5')
 const d=await open();const s=d.read()
 s.drafts.who5.a[2]=1
 s.favorites.push('who5')
 assert.equal(d.read().drafts.who5.a[2],undefined,'a profile rekord nem módosulhat helyben')
 await d.write(s)
 const r=await view()
 assert.equal(r.drafts.who5.a[2],1);assert.deepEqual(r.favorites,['who5'])
})
await t('napló, cél, jegyzet első helyben módosítása',async()=>{
 reset()
 await mutate(s=>{s.history.push(W(0,100));s.notes.push({time:200,id:null,text:'a'});s.goals.push({time:300,id:'who5',text:'cél',due:'',done:false})})
 await mutate(s=>{s.history[0].h='megjegyzés';s.notes[0].text='b';s.goals[0].done=true})
 const r=await view()
 assert.equal(r.history[0].h,'megjegyzés');assert.equal(r.notes[0].text,'b');assert.equal(r.goals[0].done,true)
})
await t('titkosított profil: feloldás után helyben módosítás kiíródik',async()=>{
 reset()
 const pass='helyi-jelszo-12345'
 const d=await open();const s=blank();s.drafts.who5={a:{1:0},pos:1,updated:1};await d.write(s,pass)
 const d2=await open();assert.equal(d2.encrypted,true)
 const u=migrate7(await d2.unlock(pass));u.drafts.who5.a[2]=1
 await d2.write(u)
 const d3=await open();const u3=await d3.unlock(pass)
 assert.deepEqual(u3.drafts.who5.a,{1:0,2:1})
 assert.equal(JSON.stringify(d3.read()),JSON.stringify(blank()),'a zárolt profilból nem olvasható adat')
})
await t('két megnyitott lap: az ütközés nem ír felül',async()=>{
 reset()
 await mutate(s=>{s.favorites.push('who5')})
 let staleA=0
 const a=await open(()=>{staleA++}),b=await open()
 const sa=a.read(),sb=b.read()
 sa.favorites.push('phq9');await a.write(sa)
 sb.favorites.push('gad7')
 await assert.rejects(()=>b.write(sb),/./)
 const r=await view()
 assert.deepEqual(r.favorites,['who5','phq9'],'a második lap nem írta felül az elsőt')
})
await t('válasz, pozíció, jelölés és updated külön kapcsolatról egyezik',async()=>{
 reset()
 const exp={a:{1:2,2:0,3:4},pos:2,updated:123456,flags:[2,3]}
 await mutate(s=>{s.drafts.who5={a:{1:2},pos:0,updated:1}})
 await mutate(s=>{Object.assign(s.drafts.who5,structuredClone(exp))})
 assert.deepEqual((await view()).drafts.who5,exp)
})
await t('a read() nem ad élő objektumot',async()=>{
 reset()
 await mutate(s=>{s.drafts.who5={a:{1:0},pos:0,updated:1}})
 const d=await open()
 const x=d.read();x.drafts.who5.a[9]=9;x.favorites.push('z')
 const y=d.read()
 assert.equal(y.drafts.who5.a[9],undefined);assert.deepEqual(y.favorites,[])
})
console.log(process.exitCode?'storage-reopen-test: HIBA':`storage-reopen-test: rendben (${n} eset)`)
process.exit(process.exitCode||0)
