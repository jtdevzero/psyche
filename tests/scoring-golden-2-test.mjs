// Pontozási aranytesztek: MSPSS, CSI-4, WIF/FIW. A várt értékek kézzel, a tételekhez rendelt
// alskálák (Zimet 1988; Funk & Rogge 2007; Netemeyer 1996) szerint, a motor számítása nélkül készültek.
import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
const val=(id,ans)=>{
 const r=tests[id].evaluate(Object.fromEntries(ans.map((v,i)=>[i+1,v])))
 return Object.fromEntries(Object.entries(r.d).map(([k,[,v,lo,hi]])=>[k,{v,lo,hi}]))
}
const near=(a,b,m)=>assert.ok(Math.abs(a-b)<0.006,`${m}: ${a} != ${b}`)
// MSPSS: SO = 1,2,5,10 · FA = 3,4,8,11 · FR = 6,7,9,12 · átlag, 1–7
assert.equal(tests.mspss.items.length,12)
let m=val('mspss',[7,6,5,4,3,2,1,7,6,5,4,3])
near(m.SO.v,(7+6+3+5)/4,'SO'); near(m.FA.v,(5+4+7+4)/4,'FA'); near(m.FR.v,(2+1+6+3)/4,'FR')
near(m.total.v,53/12,'total')
for(const k of ['SO','FA','FR','total'])assert.deepEqual([m[k].lo,m[k].hi],[1,7],k)
m=val('mspss',Array(12).fill(1)); for(const k of ['SO','FA','FR','total'])near(m[k].v,1,'min '+k)
m=val('mspss',Array(12).fill(7)); for(const k of ['SO','FA','FR','total'])near(m[k].v,7,'max '+k)
// Nincs fordított tétel: az egyik forrás emelése csak a saját alskáláját és az összátlagot emeli.
const base=[4,4,4,4,4,4,4,4,4,4,4,4],up=base.slice();up[5]=7
m=val('mspss',up); near(m.FR.v,(7+4+4+4)/4,'FR up'); near(m.SO.v,4,'SO flat'); near(m.FA.v,4,'FA flat'); near(m.total.v,(48+3)/12,'total up')
assert.throws(()=>tests.mspss.evaluate({1:7}),/Hiányos/)
// CSI-4: összeg; az 1. tétel 0–6, a 2–4. tétel 0–5, így 0–21
assert.equal(tests.csi.items.length,4)
for(const [a,s] of [[[6,5,5,5],21],[[0,0,0,0],0],[[3,2,4,1],10],[[6,0,0,0],6],[[0,5,5,5],15]]){
 const c=val('csi',a); assert.equal(c.total.v,s,a.join()); assert.deepEqual([c.total.lo,c.total.hi],[0,21])
}
assert.deepEqual(tests.csi.options(tests.csi.items[0]).map(o=>o.v),[0,1,2,3,4,5,6])
for(const i of tests.csi.items.slice(1))assert.deepEqual(tests.csi.options(i).map(o=>o.v),[0,1,2,3,4,5])
assert.throws(()=>tests.csi.evaluate({1:3,2:3,3:3}),/Hiányos/)
// WIF (1–5. tétel) és FIW (6–10. tétel): irányonként átlag, 1–7, nincs fordított tétel, nincs összpontszám
assert.equal(tests.wfc.items.length,10)
let w=val('wfc',[1,2,3,4,5,7,7,6,6,5])
near(w.WIF.v,3,'WIF'); near(w.FIW.v,6.2,'FIW'); assert.equal(Object.keys(w).length,2)
w=val('wfc',Array(10).fill(4)); near(w.WIF.v,4,'WIF4'); near(w.FIW.v,4,'FIW4')
w=val('wfc',[7,7,7,7,7,1,1,1,1,1]); near(w.WIF.v,7,'WIF7'); near(w.FIW.v,1,'FIW1')
for(const k of ['WIF','FIW'])assert.deepEqual([w[k].lo,w[k].hi],[1,7],k)
console.log('scoring-golden-2: MSPSS, CSI-4, WIF/FIW – rendben')
