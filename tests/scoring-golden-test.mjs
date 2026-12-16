// Pontozási aranyteszt: mind az 59 kérdőívre rögzített, fiktív válaszkészletek és elvárt skálapontszámok.
// Az elvárt értékeket NEM a motor adja: a tests/lib/golden-scorer.mjs független referenciapontozó számolja a
// kérdőív-definícióból (tételek, fordított jelölés, skálacsoport). A teszt három dolgot vet össze:
//   1. a fixture (tests/fixtures/scoring-golden.json) és a független pontozó,
//   2. a fixture és a motor (tests[id].evaluate),
//   3. a fordított tételek jegyzéke a definícióban és a fixture-ben.
// Fixture újragenerálása (csak szándékos, forrással alátámasztott pontozásváltozás után, a pontozási verzióval együtt):
//   node tests/scoring-golden-test.mjs --write
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {tests} from '../bank.mjs'
import {catalog} from '../catalog.mjs'
import {referenceScore,isReversed,instrumentsWithRecipe} from './lib/golden-scorer.mjs'
const FIXTURE=new URL('./fixtures/scoring-golden.json',import.meta.url)
const KNOWN_DEVIATIONS={
 // id: {set:'min|max|mixed-a|mixed-b', key, mi:'leírás'}; jelenleg nincs: a motor és a független pontozó minden készletre egyezik
}
const ids=Object.keys(tests)
assert.equal(ids.length,59)
assert.deepEqual([...instrumentsWithRecipe].sort(),[...ids].sort(),'minden kérdőívhez kell referenciapontozó')

// A válaszkészleteket a definíció opcióiból képezzük (a motor nélkül): legkisebb / legnagyobb pontérték,
// és két kevert, determinisztikus minta. A kevert minták minden tételnél más-más opciót érintenek.
function sets(t){
 const optVals=it=>t.options(it).map(o=>o.v)
 const numeric=it=>optVals(it).every(v=>typeof v==='number')
 const lowest=it=>numeric(it)?Math.min(...optVals(it)):optVals(it)[0]
 const highest=it=>numeric(it)?Math.max(...optVals(it)):optVals(it).at(-1)
 const mix=k=>it=>{const o=optVals(it);return o[(it.n*7+k)%o.length]}
 const build=f=>t.items.map(f)
 return {min:build(lowest),max:build(highest),'mixed-a':build(mix(1)),'mixed-b':build(mix(3))}
}
const toMap=a=>Object.fromEntries(a.map((v,i)=>[i+1,v]))
const near=(a,b)=>Math.abs(a-b)<=1e-9

if(process.argv.includes('--write')){
 const out={_leírás:'Aranyfixture: fiktív válaszkészletek és a tests/lib/golden-scorer.mjs független pontozó által számolt elvárt skálapontszámok. Kézzel ne szerkeszd.',instruments:{}}
 for(const id of ids){
  const t=tests[id],s=sets(t)
  out.instruments[id]={
   items:t.items.length,
   scoringVersion:catalog[id].ver,
   reversedItems:t.items.filter(isReversed).map(i=>i.n),
   sets:Object.fromEntries(Object.entries(s).map(([name,answers])=>[name,{answers,expected:referenceScore(t,answers)}]))
  }
 }
 writeFileSync(FIXTURE,JSON.stringify(out)+'\n')
 console.log('fixture megírva:',ids.length,'kérdőív')
 process.exit(0)
}

const fx=JSON.parse(readFileSync(FIXTURE,'utf8'))
assert.deepEqual(Object.keys(fx.instruments).sort(),[...ids].sort(),'a fixture és a kérdőívlista eltér')
let checks=0,deviations=[]
for(const id of ids){
 const t=tests[id],f=fx.instruments[id]
 // szerkezet: tételszám, pontozási verzió, fordított tételek (a definícióból, nem a motorból)
 assert.equal(t.items.length,f.items,`${id}: a tételszám megváltozott (${f.items} → ${t.items.length}); pontozásváltozás: verzió + fixture`)
 assert.equal(catalog[id].ver,f.scoringVersion,`${id}: a pontozási verzió/forrásleírás megváltozott; ellenőrizd a pontozást, majd frissítsd a fixture-t`)
 assert.deepEqual(t.items.filter(isReversed).map(i=>i.n),f.reversedItems,`${id}: a fordított tételek jegyzéke megváltozott`)
 assert.deepEqual(Object.keys(f.sets),['min','max','mixed-a','mixed-b'],id)
 for(const [name,set] of Object.entries(f.sets)){
  assert.equal(set.answers.length,t.items.length,`${id}/${name}`)
  // érvényes válaszok
  t.items.forEach((it,i)=>assert.ok(t.options(it).some(o=>o.v===set.answers[i]),`${id}/${name}: ${it.n}. tétel válasza érvénytelen`))
  // 1. a független pontozó megegyezik a rögzített elvárttal
  const ref=referenceScore(t,set.answers)
  assert.deepEqual(Object.keys(ref).sort(),Object.keys(set.expected).sort(),`${id}/${name}: a referenciapontozó kulcsai eltérnek a fixture-től`)
  for(const k of Object.keys(ref))assert.ok(near(ref[k],set.expected[k]),`${id}/${name}/${k}: referencia ${ref[k]} ≠ fixture ${set.expected[k]}`)
  // 2. a motor megegyezik a rögzített elvárttal
  const d=t.evaluate(toMap(set.answers)).d
  assert.deepEqual(Object.keys(d).sort(),Object.keys(set.expected).sort(),`${id}/${name}: a motor kimeneti kulcsai eltérnek az elvárttól`)
  for(const k of Object.keys(set.expected)){
   checks++
   const eng=d[k][1],exp=set.expected[k],known=KNOWN_DEVIATIONS[id]
   if(near(eng,exp))continue
   if(known&&known.set===name&&known.key===k){deviations.push(`${id}/${name}/${k}: motor ${eng}, elvárt ${exp} (${known.mi})`);continue}
   assert.fail(`${id}/${name}/${k}: motor ${eng} ≠ elvárt ${exp}`)
  }
  // a kimeneti tartomány épsége
  for(const [k,[,v,lo,hi]] of Object.entries(d))assert.ok(v>=lo-1e-9&&v<=hi+1e-9&&lo<hi,`${id}/${name}/${k}: ${v} kívül van a ${lo}–${hi} tartományon`)
 }
 // minimum ≤ maximum minden skálán, ha a skála nem fordított/előjeles egyedi mutató
 // (a fordított tételek helyes kezelését az alábbi páros ellenőrzés fedi)
}
// 3. fordított tételek: egy fordított tétel legkisebb→legnagyobb válaszra a skálaértéket a számolt irányba mozdítja
//    (a független pontozó szerint); a motornak ugyanígy kell viselkednie.
let revChecks=0;const unseen=[]
for(const id of ids){
 const t=tests[id],rev=t.items.filter(isReversed)
 if(!rev.length||t.items.some(i=>i.opts))continue
 const base=sets(t)['mixed-a']
 for(const it of rev.slice(0,3)){
  const vals=t.options(it).map(o=>o.v),lo=Math.min(...vals),hi=Math.max(...vals)
  const a=base.slice(),b=base.slice();a[it.n-1]=lo;b[it.n-1]=hi
  const ra=referenceScore(t,a),rb=referenceScore(t,b)
  const da=t.evaluate(toMap(a)).d,db=t.evaluate(toMap(b)).d
  for(const k of Object.keys(ra)){
   // a motor ugyanazt a különbséget adja, mint a független pontozó
   assert.ok(near(da[k][1]-db[k][1],ra[k]-rb[k]),`${id}/${k}: a(z) ${it.n}. fordított tétel hatása eltér (motor ${da[k][1]-db[k][1]}, referencia ${ra[k]-rb[k]})`)
  }
  // és a hatás tényleg ellentétes irányú a nyers válaszhoz képest, ahol a tétel valamely skálát érinti
  const moved=Object.keys(ra).filter(k=>!near(ra[k],rb[k]))
  // a kötődési kérdőív (kotodes) részmutatói a `detail` tömbben vannak, nem a d kimenetben: ott nem látszik a hatás
  if(!moved.length&&id==='kotodes'){unseen.push(id+' '+it.n);continue}
  assert.ok(moved.length>0,`${id}: a(z) ${it.n}. fordított tétel nem hat egyetlen skálára sem`)
  revChecks++
 }
}
assert.ok(revChecks>=40,'kevés fordított tételes ellenőrzés: '+revChecks)
if(unseen.length)console.log('Megjegyzés: a d kimenetben nem látszó fordított tételek (kotodes detail-mutatók, nincs lefedve):',unseen.join(', '))
if(deviations.length){console.log('ISMERT ELTÉRÉSEK ('+deviations.length+'):');deviations.forEach(x=>console.log(' -',x))}
console.log(`OK: pontozási aranyteszt – ${ids.length} kérdőív × 4 válaszkészlet, ${checks} skálaérték, ${revChecks} fordított tétel, ${deviations.length} ismert eltérés`)
