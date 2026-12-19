import assert from 'node:assert/strict'
import {seriesFor,measures,reportPages} from './analysis.mjs'
import {tests} from './bank.mjs'
const day=86400000
const row=(time,value,id='a',max=100)=>({time:time*day,id,d:{p:['Érték',value,0,max]}})
const last=row(100,50),rows=[last,row(101,1),row(88,19,'b'),row(80,90,'a',120),row(70,20),row(1,70)]
const selected=seriesFor(rows,'a','p',last,30)
assert.deepEqual(selected.map(x=>x.value),[20,50])
assert.equal(measures(selected).median,35)
assert.equal(measures(selected).delta,30)
assert.equal(measures(seriesFor(rows,'a','p',last)).median,50)
assert.equal(measures([]),null)
assert.equal(seriesFor([last],'a','p',last).length,1)
// 10.99 · más pontozási revízióval mért sor nem kerül ugyanabba az idősorba (a revízió nélküli sor az 1-es)
{
 const r2={...row(100,50),revision:2},old={...row(70,20),revision:1},bare=row(60,30)
 assert.deepEqual(seriesFor([r2,old,bare],'a','p',r2).map(x=>x.value),[50],'a 2. revízió nem keveredik az 1.-gyel')
 assert.deepEqual(seriesFor([r2,old,bare],'a','p',old).map(x=>x.value),[30,20],'a revíziómező nélküli sor az 1-es revízió (a horgonynál idősebb)')
 assert.deepEqual(seriesFor([{...r2,time:101*day},r2],'a','p',{...r2,time:101*day}).length,2)
}
for(const t of Object.values(tests)){
 const raw=Object.fromEntries(t.items.map(i=>[i.n,t.options(i)[0].v]))
 const x={id:t.id,scales:Object.entries(t.evaluate(raw).d)}
 const pages=reportPages([x])
 assert.ok(pages.length&&pages.every(p=>p.scales.length<=6))
 assert.deepEqual(pages.flatMap(p=>p.scales),x.scales)
}
console.log('OK: 67 riport, idősorrend, időablak, medián és skálaazonosság')

import {chooseStep,optionalTests} from './analysis.mjs'
import {catalog as C} from './catalog.mjs'
import {readFileSync,existsSync} from 'node:fs'
const args={C,list:Object.keys(C),goals:[],favorites:[],started:()=>false,answered:()=>0,latest:()=>false,minutes:0}
assert.equal(chooseStep({...args,list:optionalTests}).pick,undefined)
assert.ok(chooseStep({...args,list:optionalTests,allow:true}).pick)
assert.equal(chooseStep({...args,goals:[{id:'bf'}],favorites:['who5']}).pick.k,'bf')
assert.equal(chooseStep({...args,started:k=>k==='ysq',favorites:['who5']}).pick.k,'ysq')
assert.equal(chooseStep({...args,started:k=>k==='ysq',minutes:5,favorites:['who5']}).pick.k,'who5')
assert.equal(chooseStep({...args,latest:()=>true}).pick,undefined)
const assets=JSON.parse(readFileSync('sw.js','utf8').split('const assets=')[1].split(']')[0]+']')
for(const p of assets)assert.ok(existsSync(p),p)
for(const k of Object.keys(C)){
 const pick=chooseStep({...args,list:[k],allow:true}).pick
 assert.equal(pick.k,k)
 assert.ok(pick.time>0)
}
console.log('OK: ajánlási sorrend, időkeret, szűrők, 67 adatlap és '+assets.length+' offline útvonal')
