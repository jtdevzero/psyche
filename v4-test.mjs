import assert from 'node:assert/strict'
import {tests} from './engine.mjs'
import {catalog} from './catalog.mjs'
import {ensureTest} from './loader.mjs'
import {averages,connection,rangeDays,exercises,pastDay,surveyRows} from './life.mjs'
import {seal,unpack,mergeProfile} from './backup.mjs'
import {art} from './visual.mjs'
assert.equal(Object.keys(tests).length,0)
for(const [id,m] of Object.entries(catalog)){
 const t=await ensureTest(id)
 assert.equal(t.id,id)
 assert.equal(t.items.length,m.count)
}
assert.equal(new Set(Array.from({length:67},(_,i)=>art(i))).size,67)
assert.equal(exercises.length,20)
const log={}
for(let i=0;i<30;i++)log['day-'+pastDay(i)]={time:Date.now(),text:'teszt',values:[i%10,10-i%10,3,4,5,6,7]}
const profile={version:1,drafts:{},history:[],favorites:[],goals:[],notes:[{id:'bf',text:'Teszt',step:0,time:10}],log}
const rows=surveyRows(log)
assert.equal(rows.length,30)
assert.equal(surveyRows(log,7).length,7)
assert.equal(rangeDays(log,pastDay(4),pastDay(1)).length,4)
assert.equal(averages(rows)[0],4.5)
assert.equal(connection(rows,0,1),-1)
assert.equal(connection(rows,0,2),null)
assert.equal(connection(rows.slice(0,13),0,1),null)
const pass='regression-password'
const restored=await unpack(await seal(profile,pass),pass)
assert.deepEqual(restored.log,log)
assert.deepEqual(mergeProfile(restored,restored),restored)
assert.equal(restored.notes[0].step,0)
await assert.rejects(unpack({...profile,log:{'day-2026-02-31':rows[0][1]}}))
await assert.rejects(unpack({...profile,log:{'wheel-2026-01-01':rows[0][1]}}))
console.log('OK: 67 kérdőív, 20 gyakorlat, grafika, időszak, korreláció és titkosított napló')

import {loadReading} from './reading-index.mjs'
for(const id of Object.keys(catalog)){
 const m=await loadReading(id)
 if(id==='ysq'){
  assert.equal(Object.keys(m.deep).length,19)
  for(const [k,v] of Object.entries(m.deep)){
   assert.ok(v.mag&&v.mitJelent.length&&v.gyoker.length&&v.megkuzdes&&v.kapcsolat&&v.fennmarad&&v.lepesek.length&&v.kerdesek.length,k)
   assert.ok(m.meta[k]&&m.links[k]&&m.extra[k])
  }
 }else assert.ok(m?.bevezeto?.length,id)
}
console.log('OK: 19 YSQ-séma, 61 további részletes értelmezés')

import {partial} from './partial.mjs'
let covered=0
for(const t of Object.values(tests)){
 const a=Object.fromEntries(t.items.map(i=>[i.n,t.options(i).length-1]))
 for(const g of partial(t,a).groups){
  assert.ok(g.parts.length>0,t.id+' '+g.key)
  for(const [n,v] of g.parts)assert.ok(a[n]!=null&&Number.isFinite(v))
  if(g.method!=='center')assert.equal(g.n,g.parts.length)
  covered++
 }
}
const imago=tests.imago
const ranked=i=>imago.evaluate(Object.fromEntries(imago.items.map(it=>[it.n,imago.options(it).at(i).v])))
assert.deepEqual(ranked(0).x,{need:[],wound:[],neg:[]})
const row={id:'imago',time:12345,safety:false,...ranked(-1)}
assert.equal(row.x.need.length,3)
const encrypted=await seal({...profile,history:[row]},pass)
assert.deepEqual((await unpack(encrypted,pass)).history[0].x,row.x)
await assert.rejects(unpack({...profile,history:[{...row,x:{...row.x,neg:[false]}}]}))
console.log('OK: '+covered+' részpontszám tétellistája, Imágó-rangsor és titkosított visszatöltés')

import {scenarioPrompt} from './reading-ui.mjs'
for(const t of Object.values(tests)){
 const a=Object.fromEntries(t.items.map(i=>[i.n,t.options(i).length-1]))
 for(const g of partial(t,a).groups)assert.ok(scenarioPrompt(t.id,g.key),t.id+'.'+g.key)
}
for(let n=48;n<=57;n++)assert.ok(scenarioPrompt('imago','n'+n))

import {bandReadings,attachmentReport} from './bands.mjs'
let bandsChecked=0
for(const [id,cuts] of Object.entries({maia2:[0,1,2,3,4,5],sisses:[1,1.6,2.2,2.8,3.4,4],kotodes:[0,30,50,70,100]})){
 const t=tests[id]
 for(let j=0;j<21;j++){
  const answers=Object.fromEntries(t.items.map((it,i)=>[it.n,t.options(it)[j<7?j%t.options(it).length:(i*j+1)%t.options(it).length].v]))
  const r={id,...t.evaluate(answers),time:12345,safety:false}
  if(id==='kotodes'){
   const report=attachmentReport(r)
   assert.equal(report.length,8)
   assert.ok(report.every(([,s])=>s&&!/undefined|NaN/.test(s)))
   assert.deepEqual((await unpack({...profile,history:[r]})).history[0].detail,r.detail)
   assert.equal(attachmentReport({...r,detail:null}).length,3)
  }
  if(j)continue
  for(const key of Object.keys(r.d)){
   const list=bandReadings(id,key)
   assert.ok(list.every(b=>b.text&&!b.active))
   bandsChecked+=list.length
   cuts.forEach((v,i)=>{
    for(const n of i?[v-1e-8,v]:[v]){
     const active=bandReadings(id,key,n).map((b,j)=>b.active?j:-1).filter(j=>j>=0)
     assert.deepEqual(active,[Math.min(i-(n<v?1:0),cuts.length-2)])
    }
   })
  }
 }
}
assert.equal(bandsChecked,63)
console.log('OK: 63 sáv, kötődési terv és visszatöltés')
import {patterns50,pairRead50,pairData50,pairInsights50} from './studio.mjs'
const patternsEmpty=patterns50([])
assert.equal(patternsEmpty.all.length,25)
assert.equal(patternsEmpty.locked.length,25)
const seen50=new Set()
for(let j=0;j<20;j++){
 const data=Object.values(tests).map((t,index)=>{
  const pick=j===0?0:j===1?-1:((index*17+j*7)%13<6?0:-1)
  return {id:t.id,...t.evaluate(Object.fromEntries(t.items.map(i=>[i.n,t.options(i).at(pick).v])))}
 })
 const check=patterns50(data)
 assert.equal(check.locked.length,0)
 for(const rule of check.all)for(const signal of rule.sig)assert.doesNotThrow(()=>signal.fn(),rule.id)
 for(const f of check.fired){
  seen50.add(f.r.id)
  assert.ok(new Set(f.hits.map(s=>s.test)).size>=f.r.min)
 }
 for(const row of data)assert.equal(patterns50([row]).fired.length,0)
 const pair=pairRead50({format:'psyche-pair-1',data:pairData50(data)})
 assert.equal(Object.keys(pair).length,12)
 assert.ok(Array.isArray(pairInsights50(pair,pair,String)))
}
const specific50={pvq:{SD:.5,CO:-.5},ft:{U:1,Q:5,R:2,O:2},kolbe:{qs:7},love:{A:4,B:9},gott:{turn:3},swls:{total:26},lotr:{total:19},gq6:{total:39},brs:{total:4.5},bpns:{RS:4}}
const sample50=Object.entries(specific50).map(([id,values])=>({id,d:Object.fromEntries(Object.entries(values).map(([k,v])=>[k,[k,v]]))}))
for(const f of patterns50(sample50).fired)seen50.add(f.r.id)
assert.equal(seen50.size,25)
assert.throws(()=>pairRead50({format:'psyche-pair-1',data:{bf:{N:999}}}))
const studio={books:['atomszokasok'],steps:['onbizalom-6-0'],ladder:[{text:'Egy lépés',level:2,done:false}],focus:[{text:'Most',done:false}]}
assert.deepEqual((await unpack(await seal({...profile,studio},pass),pass)).studio,studio)
assert.deepEqual(mergeProfile({...profile,studio},{...profile,studio}).studio,studio)
console.log('OK: 25 szabály, ebből jelzett: '+seen50.size+', 12 páros teszt, műhelymentés')
import {topics7} from './topics7.mjs'
import {model7,catalog7} from './model7.mjs'
import {loadSources} from './src/core/sources.mjs'
await loadSources()
import {volume7} from './book7.mjs'
assert.equal(topics7.length,21)
for(const [,g,p] of topics7){assert.ok(g>=0&&g<13);assert.equal(p.split('|').length,4)}
const history7=Object.values(tests).map((t,i)=>({time:1700000000000-i*86400000,id:t.id,safety:false,revision:1,...t.evaluate(Object.fromEntries(t.items.map(it=>[it.n,t.options(it).at(-1).v])))}))
const m7=model7(history7)
assert.equal(catalog7.length,151)
assert.equal(m7.pairs.length,151)
const html7=volume7(m7,true)
assert.ok(!html7.includes('undefined')&&!html7.includes('NaN'))
for(const k of Object.keys(tests))assert.equal(html7.split('data-instrument="'+k+'"').length,2,k)
assert.equal(html7.split('data-chapter7=').length,13)
assert.equal((await unpack({...profile,history:history7})).history[0].revision,1)
await assert.rejects(unpack({...profile,history:[{...history7[0],revision:99}]}),/Érvénytelen PSYCHE/)
console.log('OK: 67/67 könyvbejegyzés, 12 fejezet, 151 tesztpár, 21 önreflexió')
import {depth8,index8,articleCount8} from './depth8.mjs'
import {sources8,concepts8} from './glossary8.mjs'
import {cases8} from './cases8.mjs'
import {schemaCases8} from './schema8.mjs'
assert.equal(articleCount8,425)
assert.equal(new Set(index8().map(row=>row[3])).size,425)
assert.equal(concepts8.length,94)
assert.equal(Object.keys(schemaCases8).length,32)
assert.equal(Object.keys(cases8).length,67)
assert.equal((html7.match(/class="bookDepth8"/g)||[]).length,67)
for(const row of Object.values({...cases8,...schemaCases8})){
 assert.equal(row.length,8)
 assert.ok(row.every(Boolean))
}
const questions8=new Set()
for(const [kind,title,desc,path,src] of index8()){
 assert.ok(title&&desc&&sources8[src],path)
 if(kind!=='Skála')continue
 questions8.add(desc)
 const body=depth8(...path.split('/').slice(1))
 assert.equal(body.match(/<li><details>/g)?.length,6,path)
 assert.ok(!body.includes('undefined'),path)
}
assert.equal(questions8.size,264)
import {essays10} from './essays10.mjs'
assert.equal(new Set(Object.values(essays10)).size,264)
for(const [kind,,,path] of index8()){
 if(kind==='Skála')assert.ok(essays10[path.split('/').slice(1).join('.')],path)
}
import {chapter9,lessons9,day9} from './studio9.mjs'
import {loadChapter} from './src/features/chapter.mjs'
for(const [kind,,,path] of index8()){
 if(kind!=='Skála')continue
 await loadChapter(path.split('/').slice(1).join('.'))   // a fejezetek szövege lustán töltődik
 const html=chapter9(...path.split('/').slice(1))
 if(html.includes('id="md10"'))assert.ok((html.match(/<h2/g)||[]).length>=15,path)
 else assert.equal(html.match(/<summary>/g)?.length,15,path)
 assert.ok(!/undefined|\[object Object\]/.test(html),path)
}
assert.equal(lessons9.length,6)
for(const [i,l] of lessons9.entries()){
 assert.ok(sources8[l[2]]&&l.length===16&&l.every(Boolean))
 const days=Array.from({length:90},(_,j)=>day9(i,j+1).join(' '))
 assert.equal(new Set(days).size,90)
}
console.log('OK: 264 fejezet, 6 eset, 3 gyakorlási szakasz')
import {compare81} from './schema8.mjs'
assert.equal(Object.keys(compare81).length,19)
for(const [key,fields] of Object.entries(compare81)){
 assert.equal(fields.length,5)
 assert.ok(fields.every(Boolean)&&fields[0]!==key&&compare81[fields[0]])
 assert.ok(depth8('ysq',key).includes('href="#read/ysq/'+fields[0]+'"'))
}
console.log('OK: 425 szócikk és útmutató, 264 kérdés és hatlépéses példa')

import {personal10} from './studio9.mjs'
assert.equal(personal10([], 'ysq','ed'),'')
const first10=history7.find(r=>r.id==='ysq')
assert.match(personal10([first10,{...first10,time:first10.time-1000}], 'ysq','ed'),/eltérés/)
assert.ok(!personal10([first10,{...first10,time:first10.time-1000,revision:99}], 'ysq','ed').includes('eltérés'))
