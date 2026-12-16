// 10.65 · 14 napos útvonal: tiszta logika (kezdés, kipipálás, esedékes nap, sorrend), escape, szöveg-szabályok. Csak fiktív adat.
import assert from 'node:assert/strict'
import {ROUTE_DAYS66,ROUTE_LEN66,activeRoute66,startRoute66,toggleDay66,elapsed66,nextDay66,routeHtml66,dayStr66} from '../src/features/use-route.mjs'
import {readProfile} from '../backup.mjs'
import {catalog} from '../catalog.mjs'
assert.equal(ROUTE_DAYS66.length,ROUTE_LEN66)
for(const [t,d,h,b] of ROUTE_DAYS66){
 assert.ok(t&&d&&b,'minden nap kitöltött')
 const m=/^info\/([a-z0-9]+)$/.exec(h);if(m)assert.ok(catalog[m[1]],'létező kérdőív: '+h)
 assert.ok(!/diagnózis:|beteg vagy|zavarod van/i.test(d),'nincs diagnosztikus szöveg: '+t)
}
const log={}
assert.equal(activeRoute66(log),null)
assert.ok(routeHtml66(log).includes('id="rt66start"'),'üres állapot: indítógomb')
const key=startRoute66(log,'2026-12-01',1000)
assert.equal(key,'route-2026-12-01');assert.deepEqual(log[key].values,Array(14).fill(0))
assert.equal(activeRoute66(log)[0],key)
assert.equal(elapsed66(key,'2026-12-01'),0);assert.equal(elapsed66(key,'2026-12-04'),3);assert.equal(elapsed66(key,'2027-03-01'),13,'a 14. napnál megáll');assert.equal(elapsed66(key,'2026-11-01'),0)
assert.equal(nextDay66(log[key],3),0,'a legkorábbi nem kész nap esedékes')
assert.ok(toggleDay66(log,key,0,2000));assert.equal(log[key].values[0],1);assert.equal(log[key].time,2000)
assert.equal(nextDay66(log[key],3),1,'kihagyott nap nem vész el, a következő nem kész nap jön')
assert.equal(nextDay66(log[key],0),1,'még nem esedékes nap esetén is van javaslat')
assert.ok(toggleDay66(log,key,0));assert.equal(log[key].values[0],0,'visszavonható')
assert.equal(toggleDay66(log,key,14),false);assert.equal(toggleDay66(log,key,-1),false);assert.equal(toggleDay66(log,'route-nincs',0),false)
for(let i=0;i<14;i++)toggleDay66(log,key,i)
assert.equal(nextDay66(log[key],13),null,'kész útvonal');assert.ok(routeHtml66(log,'2026-12-20').includes('14 / 14'))
// a legújabb kezdőnap az aktív; a régi megmarad
startRoute66(log,'2026-12-10');assert.equal(activeRoute66(log)[0],'route-2026-12-10');assert.ok(log[key])
// sérült bejegyzés nem töri el a nézetet
assert.equal(activeRoute66({'route-2026-12-01':{time:1,text:'start',values:[1]}}),null)
assert.doesNotThrow(()=>routeHtml66({'route-2026-12-01':{time:1,text:'<img onerror=x>',values:Array(14).fill(1)}},'2026-12-02'))
assert.ok(!routeHtml66({'route-2026-12-01':{time:1,text:'<img onerror=x>',values:Array(14).fill(1)}},'2026-12-02').includes('<img'))
// a tárolt alak átmegy a mentés-ellenőrzésen
const plain={version:1,drafts:{},history:[],notes:[],favorites:[],goals:[]}
assert.deepEqual(readProfile({...plain,log}).log[key].values,log[key].values)
assert.match(dayStr66(Date.UTC(2026,5,15,12)),/^2026-06-1[45]$/)
console.log('OK 14 napos útvonal: logika, üres és kész állapot, escape, mentés-ellenőrzés')
