// A tudástár fordítása: szerkezet, lefedettség, tartalék a magyarra, escape. A pontozás és a mentés nem érintett.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {kbData,applyKb,kbStats} from '../src/features/kb.mjs'
import {kbLeaves,kbApply,kbArticles,kbProblems,kbFileOf,KB_FILES} from '../src/core/kb-i18n.mjs'
import {kbCoverage} from '../tools/i18n-check-kb.mjs'
import {bookDepth8,depth8} from '../depth8.mjs'
import {loadSources} from '../src/core/sources.mjs'
await loadSources()
const root=new URL('../content/i18n/',import.meta.url)
const hu=kbLeaves(kbData),keys=Object.keys(hu)
// 1. A magyar forrásfájl naprakész, és minden szöveg a saját fájljában van
execFileSync('node',['tools/i18n-extract-kb.mjs','--check'],{cwd:new URL('..',import.meta.url).pathname,stdio:'pipe'})
assert.equal(kbArticles(kbData).length,425,'425 szócikk')
for(const f of KB_FILES){const d=JSON.parse(readFileSync(new URL(`hu/kb/${f}.json`,root),'utf8'));for(const k of Object.keys(d))assert.equal(kbFileOf(k),f,k)}
// 2. Az en és de fájlok kulcsai a magyar kulcsok részhalmaza, hibátlanok, és nem hiányzik semmi
for(const l of ['en','de']){
  const r=kbCoverage(l)
  assert.deepEqual(r.errors,[],l+' hibák: '+r.errors.slice(0,5).join(' | '))
  assert.equal(r.texts,keys.length,l+' hiányzó kulcsok')
  assert.equal(r.done,425,l+' szócikk-lefedettség')
  for(const k of keys)assert.ok(r.tr[k]&&r.tr[k].trim(),l+' üres: '+k)
}
// 3. Az alkalmazás a magyar adaton visszaállítható, és a hiányzó kulcs magyar marad
const snapshot=hu
const restore=()=>kbApply(kbData,snapshot)
const en=JSON.parse(readFileSync(new URL('en/kb/concepts.json',root),'utf8'))
assert.equal(kbApply(kbData,{}).applied,0)
assert.deepEqual(kbLeaves(kbData),hu,'üres átfedés nem változtat')
const half={...en};delete half['concepts.0.1']
kbApply(kbData,half)
assert.equal(kbData.concepts8[0][1],hu['concepts.0.1'],'hiányzó kulcs: magyar marad')
assert.notEqual(kbData.concepts8[0][2],hu['concepts.0.2'],'meglévő kulcs: alkalmazva')
restore();assert.deepEqual(kbLeaves(kbData),hu,'visszaállítás')
// 4. Teljes átfedés: a kimenet megváltozik, a szerkezet (tömbhosszak, kulcsok) nem
const before=JSON.stringify(Object.entries(kbData).map(([k,v])=>[k,Array.isArray(v)?v.length:Object.keys(v).length]))
for(const l of ['en','de']){
  const tr={};for(const f of KB_FILES)Object.assign(tr,JSON.parse(readFileSync(new URL(`${l}/kb/${f}.json`,root),'utf8')))
  const r=kbApply(kbData,tr);assert.equal(r.missing,0,l);assert.equal(r.applied,keys.length,l)
  assert.equal(JSON.stringify(Object.entries(kbData).map(([k,v])=>[k,Array.isArray(v)?v.length:Object.keys(v).length])),before,l+' szerkezet')
  assert.ok(!/[őű]/.test(kbData.fieldScenes['sci.total'].join(' ')),l+' magyar maradék a jelenetben')
  restore()
}
// 5. Escape: a fordításfájlba csúszott HTML sem kerül nyersen az oldalra, és az ellenőrző elkapja
const bad='<img src=x onerror=alert(1)>'
assert.ok(kbProblems('cases.sci.1','Esemény.',bad).includes('nyers HTML'))
kbApply(kbData,{'cases.sci.1':bad,'cases.sci.2':'<script>alert(1)</script>'})
const out=bookDepth8('sci')+depth8('sci','total')
assert.ok(!/<img src=x|<script>alert/.test(out),'nyers HTML jutott az oldalra')
assert.ok(!/onerror=alert\(1\)>/.test(out),'a címke maradéka nyersen megjelent')
restore();assert.deepEqual(kbLeaves(kbData),hu)
// 6. Az applyKb: magyar nyelvnél nem tölt, hibás hálózatnál magyar marad, fetch-sel az angol megjelenik
let calls=0
assert.equal(await applyKb('hu',()=>{calls++}),null);assert.equal(calls,0)
const r0=await applyKb('en',async()=>{throw new Error('hálózat')});assert.equal(r0.applied,0,'hálózati hiba: magyar marad')
const files=async u=>({ok:true,json:async()=>JSON.parse(readFileSync(new URL(String(u).replace('./content/i18n/',''),root),'utf8'))})
const r1=await applyKb('de',files);assert.equal(r1.applied,keys.length);assert.equal(kbStats.lang,'de')
assert.notEqual(kbData.concepts8[0][1],hu['concepts.0.1']);restore()
console.log(`kb-i18n-test: rendben (${keys.length} szöveg, 425 szócikk, en és de)`)
