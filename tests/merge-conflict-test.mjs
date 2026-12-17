// 10.72 · P2: piszkozat-egyesítés tartalom szerint, idő szerinti elemek ütközése, próbavisszaállítás. Fiktív adat.
import assert from 'node:assert/strict'
import {ensureTest} from '../loader.mjs'
import {mergeProfile,dryRestore,draftConflicts,readProfile,seal,unpack} from '../backup.mjs'
const base=()=>({drafts:{},history:[],notes:[],goals:[],favorites:[]})
const P=(drafts,extra={})=>({...base(),drafts,...extra})
const D=(a,updated,pos=0,flags)=>({a,pos,updated,...(flags?{flags}:{})})
await Promise.all(['who5','phq9','gad7'].map(ensureTest))
let n=0
const t=(name,fn)=>{fn();n++}
const snap=x=>JSON.stringify(x)

t('azonos válaszok: nem duplikál, a helyi marad, nincs ütközés',()=>{
 const cur=P({who5:D({1:0,2:1},5,1)}),inc=P({who5:D({1:0,2:1},9,0)})
 assert.deepEqual(draftConflicts(cur,inc),[])
 assert.deepEqual(mergeProfile(cur,inc).drafts.who5,cur.drafts.who5)
})
t('csak az egyik oldalon: megmarad / hozzáadódik (mindkét irány)',()=>{
 const a=P({who5:D({1:0},1)}),b=P({phq9:D({1:1},2)})
 assert.deepEqual(Object.keys(mergeProfile(a,b).drafts).sort(),['phq9','who5'])
 assert.deepEqual(Object.keys(mergeProfile(b,a).drafts).sort(),['phq9','who5'])
})
t('a fájlban több válasz, nincs ellentmondás: unió, semmi nem vész el',()=>{
 const cur=P({who5:D({1:0},9)}),inc=P({who5:D({1:0,2:1,3:2},1,2)})
 const [c]=draftConflicts(cur,inc);assert.equal(c.kind,'union');assert.equal(c.needsChoice,false)
 assert.deepEqual(mergeProfile(cur,inc).drafts.who5.a,{1:0,2:1,3:2})
})
t('a helyiben több válasz: nem íródik felül a rövidebb fájllal',()=>{
 const cur=P({who5:D({1:0,2:1,3:2},1,2)}),inc=P({who5:D({1:0},9)})
 assert.deepEqual(mergeProfile(cur,inc).drafts.who5.a,{1:0,2:1,3:2})
})
t('ellentmondó válasz, eltérő darabszám: a több válaszú az automatikus nyertes',()=>{
 const cur=P({who5:D({1:0,2:1},9)}),inc=P({who5:D({1:2,2:1,3:1},1)})
 const [c]=draftConflicts(cur,inc);assert.equal(c.kind,'clash');assert.equal(c.auto,'file');assert.deepEqual(c.clash,[1])
 assert.deepEqual(mergeProfile(cur,inc).drafts.who5.a,{1:2,2:1,3:1})
 assert.deepEqual(mergeProfile(inc,cur).drafts.who5.a,{1:2,2:1,3:1},'másik irány is a több válaszú')
})
t('azonos elemszám, eltérő válasz, eltérő időbélyeg: a frissebb nyer, mindkét irányban',()=>{
 const old=P({who5:D({1:0,2:1},100)}),neu=P({who5:D({1:3,2:1},200)})
 assert.equal(draftConflicts(old,neu)[0].auto,'file');assert.equal(draftConflicts(neu,old)[0].auto,'local')
 assert.equal(mergeProfile(old,neu).drafts.who5.a[1],3);assert.equal(mergeProfile(neu,old).drafts.who5.a[1],3)
})
t('azonos vagy hiányzó időbélyeg + eltérő tartalom: mindig választás',()=>{
 for(const [u1,u2] of [[5,5],[0,0],[0,7],[7,0]]){
  const cur=P({who5:D({1:0,2:1},u1)}),inc=P({who5:D({1:3,2:1},u2)})
  const [c]=draftConflicts(cur,inc);assert.equal(c.needsChoice,true,`${u1}/${u2}`);assert.equal(c.auto,null)
  assert.equal(mergeProfile(cur,inc,{who5:'file'}).drafts.who5.a[1],3)
  assert.equal(mergeProfile(cur,inc,{who5:'local'}).drafts.who5.a[1],0)
  assert.equal(mergeProfile(cur,inc).drafts.who5.a[1],0,'választás nélkül a helyi marad (adat nem vész el)')
 }
})
t('ismételt import idempotens',()=>{
 const cur=P({who5:D({1:0,2:1},5)}),inc=P({who5:D({1:0,2:1,3:2},4),phq9:D({1:1},1)})
 const once=mergeProfile(cur,inc),twice=mergeProfile(once,inc)
 assert.equal(snap(once),snap(twice));assert.deepEqual(draftConflicts(once,inc),[])
})
t('az egyesítés nem módosítja a bemeneteket',()=>{
 const cur=P({who5:D({1:0},9,0,[1])}),inc=P({who5:D({1:0,2:1},1,1,[2])}),a=snap(cur),b=snap(inc)
 const m=mergeProfile(cur,inc);m.drafts.who5.a[9]=9;m.drafts.who5.flags.push(7)
 assert.equal(snap(cur),a);assert.equal(snap(inc),b)
 assert.deepEqual(mergeProfile(cur,inc).drafts.who5.flags,[1,2])
})
t('azonos idő + azonos tartalom: kimarad; azonos idő + eltérő tartalom: a fájl eleme nem vész el, ismétlésre nem duplázódik',()=>{
 const note=(time,text)=>({time,id:null,text}),goal=(time,text)=>({time,id:'who5',text,due:'',done:false})
 const cur=P({}, {notes:[note(100,'a')],goals:[goal(5,'x')]}),inc=P({}, {notes:[note(100,'a'),note(200,'b')],goals:[goal(5,'y')]})
 let m=mergeProfile(cur,inc)
 assert.equal(m.notes.length,2);assert.equal(m.goals.length,2)
 assert.deepEqual(m.goals.map(g=>g.text).sort(),['x','y'])
 const again=mergeProfile(m,inc)
 assert.equal(snap(again),snap(m),'ismételt import nem duplikál')
 const rev=mergeProfile(inc,cur);assert.deepEqual(rev.goals.map(g=>g.text).sort(),['x','y'])
 assert.equal(new Set(m.notes.map(x=>x.time)).size,m.notes.length)
 // három azonos idő, három eltérő tartalom
 const g3=mergeProfile(P({},{goals:[goal(5,'x'),]}),P({},{goals:[goal(5,'y')]}))
 assert.equal(mergeProfile(g3,P({},{goals:[goal(5,'z')]})).goals.length,3)
})
t('próbavisszaállítás: piszkozatok tartalom szerint, a profilba nem ír',()=>{
 const cur=P({who5:D({1:0,2:1,3:1},5),phq9:D({1:1},5),gad7:D({1:0},5),k:D({1:0},5)}),inc=P({who5:D({1:0},9),phq9:D({1:2},9),gad7:D({1:0},1)})
 delete cur.drafts.k
 const before=snap(cur),r=dryRestore(cur,inc)
 assert.equal(snap(cur),before)
 assert.equal(r.draftsFull.shorter,1);assert.equal(r.draftsFull.changed,1);assert.equal(r.draftsFull.same,0+1,'gad7 válaszai azonosak, csak az idő más');
})
t('próbavisszaállítás: hiányzó piszkozat külön számolódik, az időbélyegű mérés tartalom szerint',()=>{
 const cur=P({who5:D({1:0},5),phq9:D({1:1},5)},{notes:[{time:1,id:null,text:'a'}]}),inc=P({who5:D({1:0},5)},{notes:[{time:1,id:null,text:'b'}]})
 const r=dryRestore(cur,inc)
 assert.equal(r.draftsFull.missing,1);assert.equal(r.lostOnFullRestore.drafts,1);assert.equal(r.draftsFull.answersLost,1)
 assert.equal(r.lostOnFullRestore.notes,1,'azonos idő, eltérő szöveg: a jelenlegi jegyzet elveszne')
 assert.equal(r.added.notes,1)
})
// titkosított körút: hibás jelszó, módosított fájl, visszaállíthatóság
const pw='merge-test-pass-12'
const file=P({who5:D({1:0,2:1},5,1)})
const sealed=await seal(file,pw)
await assert.rejects(unpack(sealed,'rossz-jelszo-rossz'))
const back=await unpack(sealed,pw)
assert.deepEqual(back.drafts,file.drafts)
const cur=P({who5:D({1:3,2:1},5)})
const m=mergeProfile(cur,back,{who5:'file'})
assert.deepEqual(readProfile(JSON.parse(JSON.stringify({version:1,...m}))).drafts.who5.a,{1:0,2:1},'az egyesített profil újra beolvasható (visszaállítható)')
n++
// megszakítás: választás nélkül a helyi változat marad, semmi nem íródik
assert.deepEqual(mergeProfile(cur,back).drafts.who5.a,{1:3,2:1})
console.log(`merge-conflict-test: rendben (${n} eset)`)
