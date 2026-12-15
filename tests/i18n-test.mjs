import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {tests} from '../bank.mjs'
import {textLeaves,applyOverlay,pickLang,LANGS} from '../src/core/i18n.mjs'
// nyelvválasztás
assert.deepEqual(LANGS,['hu','en','de'])
assert.equal(pickLang({getItem:()=> 'de'},{language:'hu-HU'}),'de')
assert.equal(pickLang({getItem:()=>null},{language:'en-GB'}),'en')
assert.equal(pickLang({getItem:()=>null},{language:'fr-FR'}),'hu')
assert.equal(pickLang({getItem:()=>'xx'},{language:'hu'}),'hu')
// minden kérdőív szövegei kinyerhetők, és a forrásfájlok egyeznek a kóddal
const dir=new URL('../content/i18n/hu/tests/',import.meta.url)
for(const [id,t] of Object.entries(tests)){
  const m=textLeaves(t)
  assert.ok(Object.keys(m).length>5,id)
  const f=JSON.parse(readFileSync(new URL(id+'.json',dir),'utf8'))
  assert.deepEqual(f,m,id+': a content/i18n/hu forrás elavult, futtasd: node tools/i18n-extract.mjs')
}
// az átfedés a lapított tételeket is átírja, a pontozás nem változik, és hiányzó kulcsra a magyar marad
const t={...tests.sci,sections:JSON.parse(JSON.stringify(tests.sci.sections)),items:tests.sci.items.map(i=>({...i}))}
const m=textLeaves(t),k=Object.keys(m).find(x=>/^sections\.0\.items\.0\.t$/.test(x))
const r=applyOverlay(t,{[k]:'How long does it take you to fall asleep?'})
assert.equal(r.applied,1);assert.ok(r.missing>10)
assert.equal(t.sections[0].items[0].t,'How long does it take you to fall asleep?');assert.equal(t.items[0].t,t.sections[0].items[0].t)
assert.equal(tests.sci.items[0].t==='How long does it take you to fall asleep?',false,'az eredeti nem módosulhat')
// a már lefordított fájlok szerkezete helyes (hiányzó fordítás nem hiba)
for(const l of ['en','de']){
  const d=new URL(`../content/i18n/${l}/tests/`,import.meta.url)
  if(!existsSync(d))continue
  for(const f of readdirSync(d)){
    const tr=JSON.parse(readFileSync(new URL(f,d),'utf8')),src=JSON.parse(readFileSync(new URL(f,dir),'utf8'))
    assert.deepEqual(Object.keys(tr).sort(),Object.keys(src).sort(),`${l}/${f}: eltérő kulcsok`)
  }
}
// a pontozás nyelvfüggetlen: az átfedés után ugyanazokra a válaszokra azonos számszerű eredmény jön
const strip=x=>JSON.stringify(x,(k,v)=>typeof v==='string'?'':v)
const answers=(t,k)=>Object.fromEntries(t.items.map(i=>{const o=t.options(i);return [i.n,o[(i.n*7+k)%o.length].v]}))
const base={}
for(const [id,t] of Object.entries(tests))base[id]=[0,3].map(k=>strip(t.evaluate(answers(t,k))))
let parity=0
for(const l of ['en','de'])for(const [id,t] of Object.entries(tests)){
  const tr=JSON.parse(readFileSync(new URL(`../content/i18n/${l}/tests/${id}.json`,import.meta.url),'utf8'))
  const r=applyOverlay(t,tr);assert.ok(r.applied>5,`${l}/${id}`)
  assert.deepEqual([0,3].map(k=>strip(t.evaluate(answers(t,k)))),base[id],`${l}/${id}: a fordítás megváltoztatta a pontozást`);parity++
}
console.log('OK: i18n – 59 kérdőív forrása, átfedés, nyelvválasztás, pontozási egyezés',parity)
