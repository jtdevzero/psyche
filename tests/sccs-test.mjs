// SCCS (Campbell és mtsai, 1996) pontozási aranyteszt: független számolás rögzített válaszkészletekkel.
// Szabály (Lodi-Smith és Roberts 2010, 2. táblázat, PMC3018853): 12 tétel, 1–5; fordított: 1–5, 7–10, 12; nem fordított: 6 és 11.
// Eredmény: a 12 (fordítás utáni) érték átlaga, két tizedesre kerekítve. Sávhatár nincs.
import assert from 'node:assert/strict'
import {ensureTest} from '../loader.mjs'
import {tests} from '../engine.mjs'
await ensureTest('sccs')
const t=tests.sccs
assert.equal(t.items.length,12)
const REV=new Set([1,2,3,4,5,7,8,9,10,12])
assert.deepEqual(t.items.filter(i=>i.r).map(i=>i.n),[...REV],'a fordított tételek halmaza eltér a forrástól')
assert.deepEqual(t.options(t.items[0]).map(o=>o.v),[1,2,3,4,5])
// független számolás: a tesztmotortól függetlenül, tételszám szerint
const expected=a=>Math.round(a.reduce((s,v,i)=>s+(REV.has(i+1)?6-v:v),0)/12*100)/100
const cases=[
 [[1,1,1,1,1,1,1,1,1,1,1,1],52/12],            // csupa 1: 10×5 + 2×1 = 52
 [[5,5,5,5,5,5,5,5,5,5,5,5],20/12],            // csupa 5: 10×1 + 2×5 = 20
 [[3,3,3,3,3,3,3,3,3,3,3,3],3],
 [[2,2,2,2,2,5,2,2,2,2,5,2],50/12],            // 10×4 + 5 + 5 = 50
 [[5,5,5,5,5,1,5,5,5,5,1,5],1],               // legkisebb átlag: 10×1 + 1 + 1 = 12
 [[1,1,1,1,1,5,1,1,1,1,5,1],5],               // legnagyobb átlag: 10×5 + 5 + 5 = 60
 [[1,2,3,4,5,4,2,1,5,3,2,4],3]                 // 5+4+3+2+1+4+4+5+1+3+2+2 = 36
]
for(const [a,want] of cases){
 const r=t.evaluate(Object.fromEntries(a.map((v,i)=>[i+1,v])))
 const [name,v,lo,hi]=r.d.total
 assert.equal(v,Math.round(want*100)/100,JSON.stringify(a))
 assert.equal(v,expected(a),'a motor eltér a független számolástól: '+JSON.stringify(a))
 assert.equal(name,'Énkép-tisztaság (átlag)');assert.equal(lo,1);assert.equal(hi,5)
 assert.ok(!('band' in r)&&Object.keys(r.d).length===1,'nem lehet sávhatár vagy alskála')
}
// hiányos kitöltés hibát ad, érvénytelen érték is
assert.throws(()=>t.evaluate({}),/Hiányos/)
assert.throws(()=>t.evaluate(Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,i===0?6:3]))),/Hiányos/)
// az eredmény nem tartalmaz minősítő sávot
assert.ok(!/alacsony|közepes|magas|elégedetlen/i.test(t.evaluate(Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,3]))).h))
console.log('OK: SCCS – 12 tétel, 10 fordított, átlag 1–5, aranyesetek, hiányos kitöltés')
