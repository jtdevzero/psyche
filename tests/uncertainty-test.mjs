// 11.01 · Bizonytalanság: a „közel a sávhatárhoz” jelzés. Csak fiktív adat; a pontozást és a sávokat nem módosítja.
// Ellenőrzi: a határ szélét (belül/kívül), a krízisjelzésű eredmény kizárását, és hogy minden sávszerkezetű skálán
// kivétel és NaN nélkül lefut. Numerikus bizonytalanság (SEM, intervallum) nincs: ezt is rögzíti.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {tests} from '../bank.mjs'
import {bandReadings} from '../bands.mjs'
import {loadReading} from '../reading-index.mjs'
import {isNear,nearLimit,NEAR_NOTE,NEAR_SHARE,uncertaintyOf,uncertaintyHtml,engineStarts,stepsOf,startsClassifier,cutClassifier,thirdsClassifier,bandReadingsClassifier,CRISIS_LIMIT} from '../src/features/uncertainty.mjs'
let checks=0
const ok=(c,m)=>{checks++;assert.ok(c,m)}

// 1. Alapfüggvény: 0–27-es skála, sávhatár 10 (PHQ-9-szerű), lépés 1 → 5% = 1,35, lépésre igazítva 1
const cls=startsClassifier([5,10,15,20])
ok(NEAR_SHARE===0.05&&Math.abs(nearLimit(0,27,1)-1.35)<1e-9,'a küszöb: max(lépés, 5%)')
const near=v=>isNear(v,0,27,cls,1)
assert.deepEqual([7,8,9,10,11,12,13].map(near),[false,false,true,true,false,false,false],'a határ két oldalán egy lépés')
ok(near(4)&&near(5)&&!near(3)&&!near(6)&&near(14)&&near(15)&&near(19),'minden határ')
ok(!near(0)&&!near(1)&&!near(27)&&!near(26),'a skála két vége nem határ')
// lépés nélkül (folytonos): a skála 5%-a
assert.equal(isNear(8.7,0,27,cls,0),true);assert.equal(isNear(8.6,0,27,cls,0),false)
// érvénytelen bemenetek: nincs jelzés, nincs kivétel
for(const bad of [NaN,undefined,null,'x',Infinity])ok(isNear(bad,0,27,cls,1)===false,'érvénytelen érték: '+bad)
ok(isNear(5,3,3,cls,1)===false&&isNear(5,NaN,3,cls,1)===false,'üres vagy hibás tartomány')
// a ponttartomány harmadai és a cut
const th=thirdsClassifier(1,5) // határok: 2,333 és 3,667
ok(isNear(2.4,1,5,th,0.1)&&!isNear(3,1,5,th,0.1),'harmadok')
const ct=cutClassifier([9,14]) // lo: ≤9, hi: ≥14
const nct=v=>isNear(v,7,35,ct,1)
assert.deepEqual([8,9,10,11,12,13,14].map(nct),[false,true,true,false,false,true,true],'cut: a határ két oldala')

// 2. Krízis kizárva
const row=(id,h,d,extra={})=>({id,time:1,h,d,...extra})
const phq=(total,extra)=>row('phq9','x',{total:['Összpont',total,0,27]},extra)
ok(uncertaintyOf(phq(9),{test:tests.phq9}).keys.length===1,'PHQ-9 9 pont: közel a 10-hez')
ok(uncertaintyOf(phq(9,{safety:true}),{test:tests.phq9}).skip==='crisis','9. tétel jelzés: nincs megjegyzés')
for(const t of [19,20,21,27])ok(uncertaintyOf(phq(t),{test:tests.phq9}).keys.length===0,'PHQ-9 '+t+': krízisküszöb közelében nincs megjegyzés')
ok(uncertaintyOf(phq(19),{test:tests.phq9}).skip==='crisis','PHQ-9 19: a 20-as küszöb közelében')
const aud=t=>row('audit','x',{total:['Összpont',t,0,40]})
for(const t of [19,20,25])ok(uncertaintyOf(aud(t),{test:tests.audit}).keys.length===0,'AUDIT '+t)
ok(uncertaintyOf(aud(7),{test:tests.audit}).keys.length===1,'AUDIT 7: közel a 8-hoz, messze a 20-tól')
const des=t=>row('des','x',{total:['Összpont',t,0,100]})
for(const t of [28,29.9,30,40])ok(uncertaintyOf(des(t),{test:tests.des}).keys.length===0,'DES '+t)
ok(CRISIS_LIMIT.phq9===20&&CRISIS_LIMIT.audit===20&&CRISIS_LIMIT.des===30,'a krízisküszöbök a crisis.mjs-sel azonosak')
ok(uncertaintyOf(null).skip==='none'&&uncertaintyOf({id:'phq9'}).skip==='none','hiányzó sor')

// 3. Minden sávszerkezetű skálán lefut: nincs kivétel, nincs NaN, a jelzés csak sávhatár közelében van
let scales=0,flagged=0,instruments=0
const alias=(id,k)=>id==='kotodes'?({anx:'anxiety',avo:'avoidance'}[k]||k):k
const optsOf=(t,it)=>t.options(it).slice().sort((a,b)=>a.v-b.v)
for(const [id,t] of Object.entries(tests)){
 if(id==='ysq'||id==='imago')continue
 const book=await loadReading(id).catch(()=>null)
 const steps=stepsOf(t)
 for(const [k,s] of Object.entries(steps))ok(Number.isFinite(s)&&s>0,id+'.'+k+': a lépés véges és pozitív')
 // a legalsó és a legfelső válaszsor
 for(const pick of [0,1]){
  const a=Object.fromEntries(t.items.map(it=>{const o=optsOf(t,it);return [it.n,o[pick?o.length-1:0].v]}))
  const r=t.evaluate(a)
  const info=uncertaintyOf({id,time:1,h:r.h,d:r.d},{test:t,book,bandReadings})
  ok(Array.isArray(info.keys),id)
  for(const k of info.keys){ok(k.label&&!/NaN|undefined/.test(k.label),id+': hibás név');ok(r.d[k.key],id+': ismeretlen kulcs')}
  const html=uncertaintyHtml(info,Object.keys(r.d).length===1)
  ok(!/NaN|undefined/.test(html),id+': NaN a kimenetben')
 }
 instruments++
 for(const [k,[,v,min,max]] of Object.entries(t.evaluate(Object.fromEntries(t.items.map(it=>[it.n,optsOf(t,it)[0].v]))).d)){
  if(![min,max].every(Number.isFinite))continue
  // a skála teljes tartományának végigjárása (sűrűn): kivétel és NaN nélkül, a skála két vége nem „határ”
  const classifiers=[]
  const bands=bandReadings(id,k,min)
  if(bands)classifiers.push(bandReadingsClassifier(bandReadings,id,k))
  else{const sc=book?.skalak?.[alias(id,k)];if(sc)classifiers.push(Array.isArray(sc.cut)?cutClassifier(sc.cut):thirdsClassifier(min,max))}
  if(k==='total'){const st=engineStarts(t,'total');if(st)classifiers.push(startsClassifier(st))}
  for(const c of classifiers){
   scales++
   const T=(steps[k]||0)
   for(let i=0;i<=200;i++){
    const x=min+(max-min)*i/200,n=isNear(x,min,max,c,T)
    ok(typeof n==='boolean',id+'.'+k+': nem logikai érték')
    if(n)flagged++
   }
   ok(isNear(NaN,min,max,c,T)===false,id+": NaN érték")
  }
 }
}
ok(instruments>=60,'túl kevés kérdőív: '+instruments)
ok(scales>=60&&flagged>0,'túl kevés sávos skála: '+scales+' / jelzett: '+flagged)

// 4. Konkrét kérdőívek határán: a motor saját sávjával egyezik (nem új határ)
for(const [id,starts] of Object.entries({phq9:[5,10,15,20],gad7:[5,10,15],swls:[10,15,20,21,26,31],ess:[11,13,16]}))assert.deepEqual(engineStarts(tests[id]),starts,id+': saját sávhatárok')
checks++
{ // GAD-7: 9 → közel a 10-hez; 12 → nem
 const g=v=>uncertaintyOf(row('gad7','x',{total:['Összpont',v,0,21]}),{test:tests.gad7}).keys.length
 assert.deepEqual([g(3),g(4),g(5),g(8),g(9),g(10),g(12)],[0,1,1,0,1,1,0]);checks++
}

// 5. Kimenet: a mondat pontosan az előírt, escape-elt, több skálánál a nevekkel; egy skálánál név nélkül
assert.equal(NEAR_NOTE,'Közel van a sáv határához; egy másik napon kicsit másképp is kijöhetne.')
const h1=uncertaintyHtml({skip:null,keys:[{key:'total',label:'Összpont'}]},true)
ok(h1.includes(NEAR_NOTE)&&!h1.includes('Érintett')&&h1.includes('role="note"'),'egy skála')
const h2=uncertaintyHtml({skip:null,keys:[{key:'a',label:'<img src=x onerror=alert(1)>'},{key:'b',label:'B & C'}]})
ok(!h2.includes('<img')&&h2.includes('&lt;img')&&h2.includes('B &amp; C')&&h2.includes('Érintett skálák:'),'escape és nevek')
ok(uncertaintyHtml({skip:'crisis',keys:[]})===''&&uncertaintyHtml(null)==='','üres')

// 6. Nincs numerikus bizonytalanság: a kód nem számol mérési hibát, és nincs új hálózati hívás
const src=readFileSync(new URL('../src/features/uncertainty.mjs',import.meta.url),'utf8').replace(/\/\/.*$/gm,'')
ok(!/\b(sem|SEM|alfa|alpha|konfid|interval)/.test(src)&&!/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(src),'nincs SEM/intervallum, nincs hálózat')

console.log('OK: bizonytalansági jelzés – '+checks+' ellenőrzés, '+instruments+' kérdőív, '+scales+' sávos skála')
