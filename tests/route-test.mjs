// 10.65 · 14 napos útvonal: tiszta logika (kezdés, kipipálás, esedékes nap, sorrend), escape, szöveg-szabályok. Csak fiktív adat.
import assert from 'node:assert/strict'
import {allRoutes66,selectRoute66,routeKey66,ROUTES66,ROUTE_DAYS66,ROUTE_LEN66,activeRoute66,startRoute66,toggleDay66,elapsed66,nextDay66,routeHtml66,dayStr66} from '../src/features/use-route.mjs'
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
// 10.90 · 7 és 30 napos változat: a lépések a meglévő útvonalból valók, ugyanazok a szabályok
for(const len of [7,30]){
 const R=ROUTES66[len];assert.equal(R.days.length,len,len+' lépés')
 for(const [t,d,h,b] of R.days){
  assert.ok(t&&d&&b,'minden nap kitöltött');const m=/^info\/([a-z0-9]+)$/.exec(h);if(m)assert.ok(catalog[m[1]],'létező kérdőív: '+h)
  assert.ok(!/diagnózis:|beteg vagy|zavarod van/i.test(d),'nincs diagnosztikus szöveg: '+t)
 }
 const lg={};const k=startRoute66(lg,'2026-12-01',1000,len)
 assert.equal(lg[k].values.length,len);assert.equal(lg[k].text,R.id);assert.equal(activeRoute66(lg)[0],k)
 assert.equal(elapsed66(k,'2027-06-01',len),len-1,'az utolsó napnál megáll')
 assert.equal(toggleDay66(lg,k,len),false);assert.ok(toggleDay66(lg,k,len-1))
 const html=routeHtml66(lg,'2026-12-03');assert.ok(html.includes('0 / '+len)||html.includes('1 / '+len));assert.ok(html.includes(R.name.toUpperCase()))
 for(let i=0;i<len;i++)if(!lg[k].values[i])toggleDay66(lg,k,i)
 assert.equal(nextDay66(lg[k],len-1),null);assert.ok(routeHtml66(lg,'2027-02-01').includes(len+' / '+len))
 assert.deepEqual(readProfile({...plain,log:lg}).log[k].values,lg[k].values,'a mentés-ellenőrzés elfogadja a '+len+' napos útvonalat')
 assert.ok(routeHtml66({},'2026-12-01').includes('id="rt66start'+(len===7?'7':'30')+'"'),'indítógomb: '+len)
}
assert.equal(startRoute66({},'2026-12-01',1,99)&&'route-2026-12-01','route-2026-12-01');{const lg={};const k=startRoute66(lg,'2026-12-01',1,99);assert.equal(lg[k].values.length,14,'ismeretlen hossz esetén 14')}
// 10.90 · J6: azonos napon indított, eltérő hosszú programok külön kulcson, egymást nem törlik
{
 const lg={};const k7=startRoute66(lg,'2026-12-17',10,7),k14=startRoute66(lg,'2026-12-17',20,14),k30=startRoute66(lg,'2026-12-17',30,30)
 assert.deepEqual([k7,k14,k30],['route-2026-12-17-7','route-2026-12-17','route-2026-12-17-30'],'a 14 napos kulcs a régi alakú')
 assert.equal(allRoutes66(lg).length,3);assert.equal(activeRoute66(lg)[0],k30,'az utoljára használt az aktív')
 toggleDay66(lg,k7,0,40);assert.equal(activeRoute66(lg)[0],k7,'a kipipálás frissíti az időt, ez lesz az aktív');assert.equal(lg[k30].values.length,30)
 assert.ok(selectRoute66(lg,k14,50));assert.equal(activeRoute66(lg)[0],k14);assert.deepEqual(lg[k14].values,Array(14).fill(0),'a váltás a jelöléseket nem érinti')
 assert.equal(selectRoute66(lg,'route-nincs',60),false)
 assert.equal(routeKey66('2026-12-17',14),'route-2026-12-17');assert.equal(routeKey66('2026-12-17',7),'route-2026-12-17-7')
 const html=routeHtml66(lg,'2026-12-17');assert.ok(html.includes('Más útvonalak')&&html.includes('data-key="route-2026-12-17-7"')&&html.includes('data-key="route-2026-12-17-30"'))
 assert.equal(elapsed66(k30,'2026-12-20',30),3,'a hossz-utótag nem zavarja a kezdőnap számítását')
 assert.deepEqual(readProfile({...plain,log:lg}).log[k30].values.length,30,'mindhárom megy át a mentés-ellenőrzésen')
 // sérült utótag: eltérő hossz, ismeretlen utótag, fura kulcs nem aktív és nem érvényes
 assert.equal(activeRoute66({'route-2026-12-17-7':{time:1,text:'start7',values:Array(30).fill(0)}}),null)
 assert.throws(()=>readProfile({...plain,log:{'route-2026-12-17-7':{time:1,text:'start7',values:Array(30).fill(0)}}}),/Érvénytelen/)
 assert.throws(()=>readProfile({...plain,log:{'route-2026-12-17-14':{time:1,text:'start',values:Array(14).fill(0)}}}),/Érvénytelen/)
 assert.throws(()=>readProfile({...plain,log:{'route-2026-12-17-30':{time:1,text:'start',values:Array(14).fill(0)}}}),/Érvénytelen/)
}
console.log('OK útvonal (7/14/30 napos): logika, üres és kész állapot, escape, mentés-ellenőrzés')
