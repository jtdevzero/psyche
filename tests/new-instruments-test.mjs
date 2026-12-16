import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
// Arany pontozási tesztek: PSWQ, RRS-10, IUS-12, ECR-RS. A várt értékek kézzel, a közölt pontozási szabályból számoltak.
const ans=(id,f)=>Object.fromEntries(tests[id].items.map(i=>[i.n,f(i.n)]))
const total=r=>r.d.total[1]
// PSWQ: 16 tétel, 1–5, fordított: 1., 3., 8., 10., 11.; összeg 16–80
assert.equal(tests.pswq.items.length,16)
assert.equal(total(tests.pswq.evaluate(ans('pswq',()=>1))),36) // 11 × 1 + 5 × (6−1)
assert.equal(total(tests.pswq.evaluate(ans('pswq',()=>5))),60) // 11 × 5 + 5 × 1
assert.equal(total(tests.pswq.evaluate(ans('pswq',n=>n%5+1))),51)
assert.deepEqual(tests.pswq.evaluate(ans('pswq',n=>n%5+1)).d.total.slice(2),[16,80])
// RRS-10: 10 tétel, 1–4; töprengés: 1.,3.,6.,7.,8.; reflektálás: 2.,4.,5.,9.,10.; mindkettő 5–20
assert.equal(tests.rrs.items.length,10)
let r=tests.rrs.evaluate(ans('rrs',n=>n%4+1))
assert.equal(r.d.brood[1],14);assert.equal(r.d.reflect[1],11)
assert.deepEqual(r.d.brood.slice(2),[5,20]);assert.deepEqual(r.d.reflect.slice(2),[5,20])
r=tests.rrs.evaluate(ans('rrs',()=>4));assert.equal(r.d.brood[1],20);assert.equal(r.d.reflect[1],20)
r=tests.rrs.evaluate(ans('rrs',()=>1));assert.equal(r.d.brood[1],5);assert.equal(r.d.reflect[1],5)
// IUS-12: 12 tétel, 1–5, nincs fordított; prospektív 1–7., gátló 8–12.; összeg 12–60
assert.equal(tests.ius12.items.length,12)
r=tests.ius12.evaluate(ans('ius12',n=>n%5+1))
assert.equal(r.d.pros[1],20);assert.equal(r.d.inh[1],15);assert.equal(r.d.total[1],35)
assert.equal(tests.ius12.evaluate(ans('ius12',()=>1)).d.total[1],12)
assert.equal(tests.ius12.evaluate(ans('ius12',()=>5)).d.total[1],60)
// ECR-RS: 4 kapcsolat × 9 tétel; 1.–4. tétel fordított (8 − v); elkerülés 1–6., szorongás 7–9.; skálánként átlag
const raw=[[7,6,5,4,3,2,1,2,3],[4,4,4,4,4,4,4,4,4],[1,1,1,1,7,7,7,7,7],[2,3,2,3,5,6,1,1,4]].flat()
assert.equal(tests.ecrrs.items.length,36)
r=tests.ecrrs.evaluate(ans('ecrrs',n=>raw[n-1]))
assert.equal(r.d.anx[1],3.75);assert.equal(r.d.avd[1],4.75)
assert.deepEqual(r.d.anx.slice(2),[1,7]);assert.deepEqual(r.d.avd.slice(2),[1,7])
assert.match(r.h,/anya 2\.0\/2\.5 · apa 4\.0\/4\.0 · partner 7\.0\/7\.0 · barát 2\.0\/5\.5/)
assert.equal(tests.ecrrs.evaluate(ans('ecrrs',()=>4)).d.anx[1],4)
assert.equal(tests.ecrrs.evaluate(ans('ecrrs',()=>4)).d.avd[1],4)
// hiányos válasz továbbra is hiba
for(const id of ['pswq','rrs','ius12','ecrrs'])assert.throws(()=>tests[id].evaluate({}),/Hiányos/)
console.log('OK: új kérdőívek – PSWQ, RRS-10, IUS-12, ECR-RS arany pontozási tesztek')
