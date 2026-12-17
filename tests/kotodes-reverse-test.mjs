// Kötődési mélytérkép (kotodes): a mentalizáció és a szerzett biztonság szakasz pozitívan megfogalmazott tételei
// NEM fordítottak (10.71 előtt hibásan r:true volt, ezért az egyetértés csökkentette a mutatót). Regressziós teszt.
// Csak az elkerülés „open" tételei (ellentétes irányú megfogalmazás) lehetnek fordítottak.
import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
import {readProfile,migrate7,scoringRevision} from '../backup.mjs'
const t=tests.kotodes
const D=Object.fromEntries(['anxPassive','anxActive','avoDismissing','avoFearful','hyperScore','deactScore','somaAware','mental','otherMind','interoception','earned','repairScore'].map((k,i)=>[k,i]))
const answers=f=>Object.fromEntries(t.items.map(i=>[i.n,f(i)]))
const det=(f)=>t.evaluate(answers(f)).detail
const MENTAL_KEYS=['mental','otherMind','interoception','earned','repairScore']

// 1. szerkezet: mental/earned tételek nem fordítottak; fordított tétel csak az elkerülés szakaszban van
const sec=t.items.filter(i=>i.s==='mental'||i.s==='earned')
assert.equal(sec.length,20)
assert.ok(sec.every(i=>!i.r&&!i.reverse),'a mental/earned szakasz pozitív tételei nem lehetnek fordítottak')
const rev=t.items.filter(i=>i.r||i.reverse)
assert.ok(rev.length>0&&rev.every(i=>i.s==='avoidance'),'fordított tétel csak az elkerülés szakaszban lehet')
assert.equal(rev.length,2)

// 2. arany esetek
const high=det(i=>i.s==='mental'||i.s==='earned'?7:4)
for(const k of MENTAL_KEYS)assert.equal(high[D[k]],100,'mind 7 → magas '+k)
const low=det(i=>i.s==='mental'||i.s==='earned'?1:4)
for(const k of MENTAL_KEYS)assert.equal(low[D[k]],0,'mind 1 → alacsony '+k)
const mid=det(i=>i.s==='mental'||i.s==='earned'?4:4)
for(const k of MENTAL_KEYS)assert.equal(mid[D[k]],50,'mind 4 → közép '+k)
// kevert: a mentalizáció szakasz magas, a szerzett biztonság alacsony – a két mutató függetlenül követi a válaszokat
const mixed=det(i=>i.s==='mental'?7:i.s==='earned'?1:4)
assert.deepEqual(MENTAL_KEYS.map(k=>mixed[D[k]]),[100,100,100,0,0])
// monotonitás: egy mentalizációs tétel válaszának növelése nem csökkentheti a mutatót
for(const it of sec){
 const a=det(i=>i.n===it.n?1:4),b=det(i=>i.n===it.n?7:4)
 assert.ok(b[D[it.s==='mental'?'mental':'earned']]>a[D[it.s==='mental'?'mental':'earned']],it.n+'. tétel: az egyetértés nem növeli a mutatót')
}
// az elkerülés „open" tétele továbbra is fordított: az egyetértés csökkenti az elkerülést
const ev=(n,v)=>t.evaluate(answers(i=>i.n===n?v:4)).d.avo[1]
for(const it of rev)assert.ok(ev(it.n,7)<ev(it.n,1),it.n+'. (open) tétel iránya')

// 3. pontozási verzió és régi mentések
assert.equal(scoringRevision('kotodes'),2)
assert.equal(scoringRevision('phq9'),1)
const row=(over)=>({time:1700000000000,id:'kotodes',h:'Biztonságos',d:{anx:['Szorongás',20,0,100],avo:['Elkerülés',20,0,100]},safety:false,...over})
const detailOld=[10,10,10,10,10,10,10,0,0,0,0,0,false,false,false,false,false,false,false,false,false,false,false]
const base={version:1,drafts:{},notes:[]}
const old=readProfile({...base,history:[row({detail:detailOld})]})
assert.equal(old.history[0].revision,undefined,'a revision nélküli régi sor nem módosul beolvasáskor')
assert.deepEqual(old.history[0].detail,detailOld,'a régi detail változatlan')
const migrated=migrate7(JSON.parse(JSON.stringify(old)))
assert.equal(migrated.history[0].revision,1,'a régi sor 1-es pontozási verziót kap')
assert.deepEqual(migrated.history[0].detail,detailOld)
const r1=readProfile({...base,history:[row({revision:1,detail:detailOld})]})
assert.equal(r1.history[0].revision,1)
const r2=readProfile({...base,history:[row({revision:2,time:1700000001000,detail:detailOld.map((v,i)=>i>=7&&i<12?100:v)})]})
assert.equal(r2.history[0].revision,2,'az új verzió mentése megmarad')
assert.throws(()=>readProfile({...base,history:[row({id:'phq9',revision:2,d:{total:['Összes',3,0,27]}})]}),/Érvénytelen PSYCHE/,'más kérdőív nem kaphat 2-es verziót')
assert.throws(()=>readProfile({...base,history:[row({revision:3})]}),/Érvénytelen PSYCHE/)
console.log('OK: kotodes fordított pontozás (mental/earned nem fordított, 2-es pontozási verzió, régi mentések olvashatók)')
