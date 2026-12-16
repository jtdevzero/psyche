// A hosszabb szövegek (szabályok, önreflexió, gyakorlatok, esszék, esetek) fordításának szerkezete és naprakészsége. Böngésző nélkül.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {PROSE_GROUPS,PROSE_SEP,proseKeep,proseKey} from '../src/core/i18n-prose.mjs'
import {makeTranslator} from '../src/core/i18n-dom.mjs'
import {GROUPS} from '../tools/i18n-prose-sources.mjs'
const read=p=>JSON.parse(readFileSync(new URL('../content/i18n/'+p,import.meta.url),'utf8'))
const ui=read('hu/ui.json')
const covered=t=>t in ui||(PROSE_SEP.test(t)&&t.split(PROSE_SEP).filter((_,i)=>i%2===0).every(p=>!proseKeep(p)||p in ui||proseKey(p) in ui))
// a magyar forrásfájlok: kulcs = érték; az adat-eredetű szövegek mind benne vannak (a futó oldalról gyűjtöttekhez: node tools/i18n-extract-prose.mjs --check)
let strings=0
const allHu=new Set(PROSE_GROUPS.flatMap(g=>Object.keys(read(`hu/prose/${g}.json`))))
for(const g of PROSE_GROUPS){
  assert.ok(Object.hasOwn(GROUPS,g),g)
  const hu=read(`hu/prose/${g}.json`)
  for(const [k,v] of Object.entries(hu))assert.equal(k,v,g+': a magyar forrásban a kulcs és az érték egyezik')
  for(const l of ['en','de'])assert.ok(existsSync(new URL(`../content/i18n/${l}/prose/${g}.json`,import.meta.url)),`${l}/prose/${g}.json hiányzik`)
  const missing=[]
  for(const d of GROUPS[g].data)for(const t of await d()){const k=proseKey(t);if(!covered(k)&&proseKeep(k)&&!allHu.has(k))missing.push(k.slice(0,70))}
  assert.deepEqual(missing.slice(0,5),[],`${g}: ${missing.length} szöveg hiányzik a magyar forrásból, futtasd: node tools/i18n-extract-prose.mjs`)
  strings+=Object.keys(hu).length
}
// a 25 szabály minden szövege szerepel a forrásban
{const {patterns50}=await import('../studio.mjs');const hu=read('hu/prose/rules.json')
 const rules=patterns50([]).all;assert.equal(rules.length,25)
 for(const r of rules)for(const f of ['title','text','q','action'])assert.ok(proseKey(r[f]) in hu||covered(proseKey(r[f])),r.id+'.'+f)}
// ellenőrző
const run=spawnSync(process.execPath,['tools/i18n-prose-check.mjs','--strict','--quiet'],{cwd:new URL('..',import.meta.url).pathname,encoding:'utf8'})
assert.equal(run.status,0,run.stdout+run.stderr)
// a fordító: felületi szótár és hosszú szövegek egyben, számminta, összetett címke
for(const l of ['en','de']){
  const dict={}
  for(const g of PROSE_GROUPS)Object.assign(dict,read(`${l}/prose/${g}.json`))
  Object.assign(dict,read(`${l}/ui.json`))
  const T=makeTranslator(dict)
  const rule='ECR-R szorongás ≥ 4,5'
  const out=T.tr(rule);assert.ok(out&&!/szorongás/.test(out),l+': '+out);assert.ok(/4[.,]5/.test(out),out)
  const q='Hogyan alszol mostanában?';assert.ok(T.tr(q)&&T.tr(q)!==q,l)
  // összetett címke: a részek külön fordulnak
  const t=T.tr('Tanácsok · Hogyan alszol mostanában?');assert.ok(t===null||/ · /.test(t))
  // a krízisvonalat tartalmazó szöveg a helyi segélyhívót is megnevezi
  const crisis=Object.entries(read(`${l}/prose/rules.json`)).filter(([k])=>/116-123/.test(k))
  assert.ok(crisis.length>=1)
  for(const [,v] of crisis){assert.ok(/116-123/.test(v)&&/\b112\b/.test(v),v);assert.ok(l==='en'?/outside Hungary/.test(v):/außerhalb Ungarns/.test(v),v)}
}
console.log('OK: prose-i18n – '+PROSE_GROUPS.length+' csoport, '+strings+' magyar szöveg, fordítók, krízissor, naprakészség')
