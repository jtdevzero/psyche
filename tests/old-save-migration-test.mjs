// Régi mentésformátumok: minden korábbi kiadás fiktív mentése betölthető, semmi nem vész el,
// az új verzióra migrál (revision), és visszaállítás után az újramentés körbefordul.
// A fixture-ök a git-történet backup.mjs-változatai alapján készültek (RC2 → 2.1 → 4.0 → 4.2 → 4.4 → 5.0 → 7.0 → 10.8).
// A tárolóréteg (IndexedDB) régi elrendezéseit a tests/browser-old-save-test.mjs ellenőrzi.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {unpack,seal,mergeProfile,migrate7,readProfile} from '../backup.mjs'
import {pairRead50} from '../studio.mjs'
const dir=new URL('./fixtures/old-saves/',import.meta.url)
const load=async n=>JSON.parse(await readFile(new URL(n,dir),'utf8'))
const clone=x=>JSON.parse(JSON.stringify(x))
const names=['v-rc2','v-2.1','v-4.0','v-4.2','v-4.4','v-5.0','v-7.0','v-10.8']
const PW='fiktiv-regi-jelszo-1234'
// Várt állapot: a fájl minden adata megvan; az új mezők (favorites, goals) üresen, a revision 1-ként bekerül.
const expected=f=>{const e=clone({favorites:[],goals:[],...f});delete e.version;for(const r of e.history)r.revision=1;return e}
const count=s=>({d:Object.keys(s.drafts).length,h:s.history.length,n:s.notes.length,g:s.goals.length,f:s.favorites.length,l:Object.keys(s.log||{}).length})
let prev=null
for(const name of names){
 const file=await load(name+'.json')
 // 1. betöltés: nem dob hibát, minden adat megvan
 const loaded=await unpack(clone(file),'')
 const state=migrate7(loaded)
 assert.deepEqual(clone(state),expected(file),name+': a betöltött állapot eltér a fájl tartalmától (adatvesztés vagy módosulás)')
 assert.ok(state.history.every(r=>r.revision===1),name+': nem migrált az új pontozási verzióra')
 assert.ok(state.history.length>=2&&state.notes.length>=2&&Object.keys(state.drafts).length>=1,name+': a fixture túl kicsi')
 // 2. a régi bejegyzések szövege betűre azonos
 for(const n of file.notes)assert.ok(state.notes.some(x=>x.time===n.time&&x.text===n.text&&x.id===n.id&&x.step===n.step),name+': jegyzet elveszett: '+n.time)
 for(const r of file.history){const m=state.history.find(x=>x.time===r.time);assert.ok(m,name+': mérés elveszett: '+r.time);assert.deepEqual(m.d,r.d);assert.equal(m.h,r.h)}
 // 3. visszaállítás után újramentés: sima JSON és titkosított körút ugyanazt adja
 const again=readProfile(clone({version:1,...state}))
 assert.deepEqual(clone(again),clone(state),name+': az újramentés nem fordul körbe')
 const pw=PW+'-'+name
 const locked=await seal(state,pw)
 assert.deepEqual(clone(await unpack(locked,pw)),clone(state),name+': titkosított újramentés eltér')
 // 4. visszaállítás üres profilra és önmagával való összefésülés
 assert.deepEqual(clone(mergeProfile({drafts:{},history:[],notes:[],goals:[],favorites:[]},state)),clone(state),name+': üres profilba töltve eltér')
 assert.deepEqual(clone(mergeProfile(state,state)),clone(state),name+': az összefésülés nem idempotens')
 // 5. a migráció idempotens
 assert.deepEqual(clone(migrate7(clone(state))),clone(state))
 // 6. verzióról verzióra csak bővül (a korábbi kiadás mérései és jegyzetei megvannak a következőben)
 if(prev){for(const r of prev.history)assert.ok(state.history.some(x=>x.time===r.time&&x.id===r.id),name+': a korábbi mérés hiányzik a fixture-ben')}
 prev=file
 console.log('OK',name,JSON.stringify(count(state)))
}
// A régi, titkosított fájl (4.4-es kiadás formátuma, psyche-aes-v1) ma is megnyílik
{
 const locked=await load('locked-v4.4.json')
 assert.equal(locked.format,'psyche-aes-v1')
 const state=migrate7(await unpack(clone(locked),PW))
 assert.deepEqual(clone(state),expected(await load('v-4.4.json')),'a régi titkosított mentés tartalma eltér')
 await assert.rejects(unpack(clone(locked),'rossz-jelszo-1234'))
 console.log('OK locked-v4.4 (psyche-aes-v1)')
}
// Régi (revision nélküli) sor: a migráció 1-et ad, a már jelölt sort nem bántja
{
 const s=migrate7({history:[{time:1},{time:2,revision:1}]});assert.deepEqual(s.history.map(r=>r.revision),[1,1])
}
// Páros fájl (psyche-pair-1): betölthető, 12 teszt, hibás tartományt elutasít
{
 const pair=await load('pair-1.json')
 const read=pairRead50(clone(pair))
 assert.equal(Object.keys(read).length,12)
 assert.deepEqual(Object.keys(read).sort(),Object.keys(pair.data).sort())
 assert.throws(()=>pairRead50({...pair,format:'psyche-pair-2'}))
}
// Ismeretlen/jövőbeli formátum nem töltődik be némán csonkítva
await assert.rejects(unpack({version:2,drafts:{},history:[],notes:[]},''))
await assert.rejects(unpack({version:1,drafts:{},history:[{time:1,id:'nincs-ilyen',d:{},safety:false}],notes:[]},''))
console.log('régi mentések: OK ('+names.length+' kiadás + titkosított + páros)')
