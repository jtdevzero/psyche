import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
import {crisisKinds,crisisKindsOfRow,crisisKindsOfDraft,crisisBlock} from '../src/features/crisis.mjs'
const val=(id,v)=>Object.fromEntries(tests[id].items.map(i=>[i.n,typeof v==='function'?v(i):v]))
// PHQ-9: 9. tétel > 0
for(const v of [1,2,3])assert.deepEqual(crisisKinds('phq9',{answers:{9:v}}),['self-harm'])
assert.deepEqual(crisisKinds('phq9',{answers:{9:0}}),[])
assert.deepEqual(crisisKinds('phq9',{answers:{}}),[])
// PHQ-9: összpontszám ≥ 20, határérték mindkét oldalon
assert.deepEqual(crisisKinds('phq9',{total:19}),[])
assert.deepEqual(crisisKinds('phq9',{total:20}),['severe-mood'])
assert.deepEqual(crisisKinds('phq9',{total:27,answers:{9:2}}),['self-harm','severe-mood'])
// AUDIT ≥ 20
assert.deepEqual(crisisKinds('audit',{total:19}),[])
assert.deepEqual(crisisKinds('audit',{total:20}),['substance'])
assert.deepEqual(crisisKinds('audit',{total:40}),['substance'])
// más kérdőív nem váltja ki
// DES-II átlag ≥ 30 (Carlson és mtsai 1993, PMID 8317572; szűrési jelzés, nem diagnózis)
assert.deepEqual(crisisKinds('des',{total:29.9}),[])
assert.deepEqual(crisisKinds('des',{total:30}),['dissociation'])
assert.deepEqual(crisisKinds('des',{total:100}),['dissociation'])
for(const id of Object.keys(tests).filter(x=>x!=='phq9'&&x!=='audit'&&x!=='des'))assert.deepEqual(crisisKinds(id,{total:99,safety:false}),[],id)
// valódi kiértékelő kimenetek
const full=tests.phq9.evaluate(val('phq9',3)),top=tests.phq9.evaluate(val('phq9',0))
assert.deepEqual(crisisKindsOfRow({id:'phq9',d:full.d}),['severe-mood'])
assert.deepEqual(crisisKindsOfRow({id:'phq9',d:top.d}),[])
assert.deepEqual(crisisKindsOfRow({id:'phq9',d:top.d,safety:true}),['self-harm'],'régi mentés: safety jelző')
const aud=tests.audit.evaluate(val('audit',i=>tests.audit.options(i).at(-1).v))
assert.ok(aud.d.total[1]>=20)
assert.deepEqual(crisisKindsOfRow({id:'audit',d:aud.d}),['substance'])
// piszkozat: opcióindex = pontérték a PHQ-9-nél
assert.deepEqual(crisisKindsOfDraft('phq9',tests,{9:1}),['self-harm'])
assert.deepEqual(crisisKindsOfDraft('phq9',tests,Object.fromEntries(tests.phq9.items.map(i=>[i.n,3]))),['self-harm','severe-mood'])
// a blokk tartalma: számok, nyugodt hang, módszer nélkül, escape
for(const aud of ['self','therapist']){
 const html=crisisBlock(['self-harm','severe-mood','substance'],aud)
 assert.match(html,/116-123/);assert.match(html,/112/);assert.match(html,/role="region"/)
 assert.doesNotMatch(html,/<script|onerror|módszer/i)
}
assert.match(crisisBlock(['self-harm']),/háziorvos/)
assert.notEqual(crisisBlock(['self-harm'],'self'),crisisBlock(['self-harm'],'therapist'))
assert.equal(crisisBlock([]),'')
console.log('OK: krízisblokk – PHQ-9 9. tétel, PHQ-9 ≥ 20, AUDIT ≥ 20, régi mentés, két nézet')

// 10.99 · PHQ-9 részeredmény: csak az 1–9. tétel pontoz, a 10. (funkcionális) nem számít és nem kell hozzá
{
 const a=Object.fromEntries([1,2,3,4,5,6,7,8].map(n=>[n,3]));a[9]=0
 assert.deepEqual(crisisKindsOfDraft('phq9',tests,a),['severe-mood'],'1–8=3, 9=0, 10. üres: 24 pont, súlyos')
 assert.deepEqual(crisisKindsOfDraft('phq9',tests,{...a,10:0}),['severe-mood'])
 assert.deepEqual(crisisKindsOfDraft('phq9',tests,{...a,10:3,1:0,2:0,3:0}),[],'a 10. tétel nem ad pontot')
 assert.deepEqual(crisisKindsOfDraft('phq9',tests,{...a,8:undefined}),[],'hiányos 1–9. tétel: még nincs összeg')
}
