// 10.65 · 14 napos útvonal: tiszta logika (kezdés, kipipálás, esedékes nap, sorrend), escape, szöveg-szabályok. Csak fiktív adat.
import assert from 'node:assert/strict'
import {pauseRoute66,resumeRoute66,deleteRoute66,setDaily66,exportRoute66,passed66,allRoutes66,selectRoute66,routeKey66,ROUTES66,ROUTE_DAYS66,ROUTE_LEN66,activeRoute66,startRoute66,toggleDay66,elapsed66,nextDay66,routeHtml66,dayStr66} from '../src/features/use-route.mjs'
import {readProfile,mergeProfile,planImport} from '../backup.mjs'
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
// 10.96 · adaptív programok: szünet, folytatás, törlés, export–import, napi beállítás, régi mentés, merge idempotencia
{
 const lg={},k=startRoute66(lg,'2026-12-01',1000)
 const other=startRoute66(lg,'2026-12-01',900,7),old=JSON.stringify(lg[other])
 assert.equal(lg[k].meta,undefined,'új útvonalon nincs meta: a régi alak változatlan')
 // szünet: a szünet alatt nem telik a nap; folytatáskor onnan megy tovább
 assert.equal(elapsed66(k,'2026-12-04',14,lg[k].meta),3)
 assert.ok(pauseRoute66(lg,k,'2026-12-04',2000));assert.equal(lg[k].meta.paused,'2026-12-04');assert.equal(pauseRoute66(lg,k,'2026-12-05',2100),false,'már szünetel')
 assert.deepEqual(lg[k].values,Array(14).fill(0),'a values nem változik');assert.equal(lg[k].values.length,14)
 assert.equal(elapsed66(k,'2026-12-20',14,lg[k].meta),3,'szünet alatt nem számít le elmaradt napot')
 assert.equal(nextDay66(lg[k],elapsed66(k,'2026-12-20',14,lg[k].meta)),0)
 assert.ok(routeHtml66(lg,'2026-12-20').includes('id="rt66resume"')&&routeHtml66(lg,'2026-12-20').includes('szünetel'))
 assert.ok(resumeRoute66(lg,k,'2026-12-14',3000));assert.equal(lg[k].meta.paused,undefined);assert.equal(lg[k].meta.skip,10)
 assert.equal(elapsed66(k,'2026-12-14',14,lg[k].meta),3,'folytatáskor onnan megy tovább');assert.equal(elapsed66(k,'2026-12-16',14,lg[k].meta),5)
 assert.equal(resumeRoute66(lg,k,'2026-12-15',3100),false,'nem szünetel')
 assert.ok(pauseRoute66(lg,k,'2026-12-16',3200));assert.ok(resumeRoute66(lg,k,'2026-12-16',3300));assert.equal(lg[k].meta.skip,10,'azonos napi szünet nem ad hozzá')
 assert.equal(JSON.stringify(lg[other]),old,'a másik útvonal érintetlen')
 // kipipálás megtartja a metát
 toggleDay66(lg,k,0,4000);assert.equal(lg[k].meta.skip,10);selectRoute66(lg,k,4100);assert.equal(lg[k].meta.skip,10)
 // kész útvonal nem szüneteltethető
 const d={};const kd=startRoute66(d,'2026-12-01');for(let i=0;i<14;i++)toggleDay66(d,kd,i);assert.equal(pauseRoute66(d,kd,'2026-12-05'),false)
 // napi beállítás: semmi sem kötelező
 assert.ok(setDaily66(lg,k,{goal:' Egy séta ',practice:'Három csúszka',min:15,day:2,refl:'Jó nap volt'},5000))
 assert.deepEqual(lg[k].meta,{skip:10,goal:'Egy séta',practice:'Három csúszka',min:15,refl:{2:'Jó nap volt'}})
 assert.ok(setDaily66(lg,k,{goal:'',practice:'',min:'',day:2,refl:''},5100));assert.deepEqual(lg[k].meta,{skip:10},'üres érték törli, a reflexió opcionális')
 assert.ok(setDaily66(lg,k,{min:99999,day:99,refl:'x'}));assert.deepEqual(lg[k].meta,{skip:10},'érvénytelen perc és nap nem kerül be')
 assert.equal(setDaily66(lg,'route-nincs',{goal:'x'}),false)
 const x66=startRoute66({},'2026-12-02'),lx={};startRoute66(lx,'2026-12-02');setDaily66(lx,x66,{goal:'<img src=x onerror=alert(1)>',practice:'"><script>',refl:'<b>',day:0})
 const h=routeHtml66(lx,'2026-12-02');assert.ok(!h.includes('<img src=x')&&!h.includes('<script>')&&h.includes('&lt;b&gt;'),'a felhasználói szöveg escape-elve jelenik meg');assert.ok(h.includes('&lt;img'))
 // export–import körút
 setDaily66(lg,k,{goal:'Cél',min:20,day:1,refl:'Gondolat'},6000);toggleDay66(lg,k,1,6100)
 const ex=exportRoute66(lg,k);assert.deepEqual(Object.keys(ex.log),[k]);assert.equal(exportRoute66(lg,'route-nincs'),null)
 const back=readProfile(JSON.parse(JSON.stringify(ex)));assert.deepEqual(back.log[k],lg[k],'az import visszaolvassa, meta-val együtt')
 const empty={version:1,drafts:{},history:[],notes:[],favorites:[],goals:[],log:{}}
 const merged=mergeProfile(empty,back);assert.deepEqual(merged.log[k],lg[k])
 assert.deepEqual(mergeProfile(merged,back).log,merged.log,'ismételt import idempotens');assert.equal(planImport(merged,back).hasChanges,false)
 // merge: a kész napok egyesülnek, a helyi meta nyer, a hiányzót a fájl pótolja, a frissebb oldal szüneteltetése érvényes
 const A={...empty,log:{[k]:{time:10,text:'start',values:[1,0,0,0,0,0,0,0,0,0,0,0,0,0],meta:{goal:'A',skip:2}}}}
 const B={...empty,log:{[k]:{time:20,text:'start',values:[0,1,0,0,0,0,0,0,0,0,0,0,0,0],meta:{goal:'B',min:5,paused:'2026-12-09',skip:4,refl:{1:'b'}}}}}
 const m1=mergeProfile(A,B).log[k];assert.deepEqual(m1.values.slice(0,3),[1,1,0]);assert.equal(m1.meta.goal,'A');assert.equal(m1.meta.min,5);assert.equal(m1.meta.paused,'2026-12-09','a frissebb oldal szünete');assert.equal(m1.meta.skip,4);assert.deepEqual(m1.meta.refl,{1:'b'})
 assert.deepEqual(mergeProfile({...empty,log:{[k]:m1}},B).log[k],m1,'merge idempotencia');assert.deepEqual(mergeProfile({...empty,log:{[k]:m1}},A).log[k].meta,m1.meta)
 // törlés: csak az adott kulcs
 const before=JSON.stringify(lg[other]);assert.ok(deleteRoute66(lg,k));assert.equal(lg[k],undefined);assert.equal(JSON.stringify(lg[other]),before,'más útvonal érintetlen')
 assert.equal(deleteRoute66(lg,k),false);lg['day-2026-12-01']={time:1,text:'',values:Array(7).fill(1)};assert.equal(deleteRoute66(lg,'day-2026-12-01'),false,'nem útvonal-kulcsot nem töröl');assert.ok(lg['day-2026-12-01'])
 // régi mentés (meta nélkül) változatlanul betöltődik, és régi értelmezésben is érvényes marad
 const oldSave={...plain,log:{'route-2026-12-01':{time:1,text:'start',values:Array(14).fill(0)},'route-2026-12-01-7':{time:2,text:'start7',values:Array(7).fill(1)}}}
 const rp=readProfile(oldSave);assert.deepEqual(rp.log,oldSave.log);assert.equal('meta' in rp.log['route-2026-12-01'],false)
 // érvénytelen meta elutasítva
 for(const bad of [{goal:5},{min:0},{min:601},{min:1.5},{paused:'2026-13-01'},{skip:-1},{refl:{14:'x'}},{refl:{0:5}},{refl:[]},{ismeretlen:1},'x',[],{goal:'x'.repeat(201)},{refl:{0:'x'.repeat(1001)}}])
  assert.throws(()=>readProfile({...plain,log:{'route-2026-12-01':{time:1,text:'start',values:Array(14).fill(0),meta:bad}}}),/Érvénytelen/,JSON.stringify(bad).slice(0,40))
}
// 10.99 · az „Újrakezdem ma” (startRoute66 azonos napra és hosszra) nem írja felül a futó útvonalat: jelölések és napi beállítások megmaradnak
{
 const lg={},k=startRoute66(lg,'2026-12-01',1000);toggleDay66(lg,k,0,1100);toggleDay66(lg,k,2,1200);setDaily66(lg,k,{goal:'Cél',practice:'Gyakorlat',day:0})
 const before=JSON.stringify(lg[k].values),meta=JSON.stringify({...lg[k],time:0})
 const k2=startRoute66(lg,'2026-12-01',5000)
 assert.equal(k2,k);assert.equal(JSON.stringify(lg[k].values),before,'a jelölések elvesztek')
 assert.equal(JSON.stringify({...lg[k],time:0}),meta,'a napi beállítások (meta) elvesztek')
 assert.equal(lg[k].time,5000,'az útvonal ki van választva (friss időbélyeg)');assert.equal(activeRoute66(lg)[0],k)
 const k7=startRoute66(lg,'2026-12-01',6000,7);assert.notEqual(k7,k);assert.equal(JSON.stringify(lg[k].values),before,'a másik hosszú útvonal indítása nem érintheti')
}
console.log('OK útvonal (7/14/30 napos): logika, üres és kész állapot, escape, mentés-ellenőrzés')
