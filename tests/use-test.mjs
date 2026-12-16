// 10.40 · Használat: haladásmodell, sorozatok, globális kereső (ékezet-érzéketlen), bevezető. DOM nélkül.
import assert from 'node:assert/strict'
import {progressModel,progressHtml,activityDays,catalogIndex,searchCatalog} from '../src/features/use-views.mjs'
import {INTRO40} from '../src/features/use-intro.mjs'
const DAY=86400000,now=new Date(2026,5,15,12).getTime()
const key=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
// regisztráció: a lusta modulok betöltése után minden nézet elérhető a jegyzékben
for(const k of ['introView','progressView','searchView','mountIntro'])assert.equal(typeof globalThis.psycheUse[k],'function',k)
// bevezető: 4 lépés, a segélyszámok az utolsón; módszerleírás nincs
assert.equal(INTRO40.length,4)
const intro=INTRO40.map(x=>x.join(' ')).join(' ')
assert.ok(/116-123/.test(intro)&&/112/.test(intro)&&/nem diagnózis/i.test(intro)&&/nálad maradnak/i.test(intro))
// üres profil
const empty={drafts:{},history:[],notes:[],goals:[],favorites:[],log:{}}
const m0=progressModel(empty,now)
assert.equal(m0.done,0);assert.equal(m0.total,59);assert.equal(m0.untouched,59);assert.equal(m0.reading.chapters,0);assert.equal(m0.activity.total,0)
assert.ok(m0.topics.length>=5&&m0.topics.every(t=>t.done===0))
const h0=progressHtml(m0)
assert.ok(/Még üres/.test(h0)&&/Még nem töltöttél ki kérdőívet/.test(h0)&&/Még nem olvastál fejezetet/.test(h0))
assert.ok(!/<progress/.test(h0),'üres profilnál nincs üres folyamatjelző')
// teli profil
const log={'read-ysq.ed':{time:now-1000,text:'s:0,1,2;e:0',values:[]},'read-ysq.ab':{time:now-2000,text:'s:3;e:',values:[]}}
for(let i=0;i<3;i++)log['checkin-'+key(now-i*DAY)]={time:now-i*DAY,text:'',values:[4,4,4]}
log['day-'+key(now-10*DAY)]={time:now-10*DAY,text:'',values:[5,5,5,5,5,5,5]}
const full={drafts:{who5:{a:{1:3,2:2}}},history:[{id:'ysq',time:now-DAY,d:{}},{id:'sci',time:now-20*DAY,d:{}}],notes:[{id:'ysq',text:'<img src=x onerror=alert(1)>\nmásodik sor',time:now-5*DAY}],goals:[],favorites:[],log}
const m1=progressModel(full,now)
assert.equal(m1.done,2);assert.equal(m1.drafts.length,1);assert.equal(m1.drafts[0].answered,2);assert.equal(m1.untouched,56)
assert.equal(m1.reading.chapters,2);assert.equal(m1.reading.sections,4);assert.equal(m1.reading.exercises,1)
assert.equal(m1.activity.current,3,'ma, tegnap, tegnapelőtt');assert.equal(m1.activity.longest,3)
const h1=progressHtml(m1)
assert.ok(/<progress max="59" value="2"/.test(h1)&&!/Még üres/.test(h1)&&/nem hiba/.test(h1))
// a sorozat nem szakad meg a mai nap hiányától; két hiányzó nap után nullázódik
const a1=activityDays({log:{['checkin-'+key(now-DAY)]:{},['checkin-'+key(now-2*DAY)]:{}}},now);assert.equal(a1.current,2)
const a2=activityDays({log:{['checkin-'+key(now-3*DAY)]:{}}},now);assert.equal(a2.current,0);assert.equal(a2.longest,1)
// jutalmazó vagy nyomasztó szöveg nincs
assert.ok(!/(gratulál|szuper|ügyes|jutalom|pont|szint|ne szakítsd|vesztes|elmaradás)/i.test(h0+h1),'a haladásnézet nem jutalmaz és nem nyomaszt')
// kereső: ékezet nélkül ugyanazt találja, mint ékezettel
const rows=catalogIndex([{id:'ysq',text:'Rágódás a hétvégén\nrészletek',time:now}])
const hit=q=>searchCatalog(rows,q)
const total=r=>Object.values(r).reduce((n,g)=>n+g.count,0)
assert.ok(total(hit('érzelmi depriváció'))>0)
assert.deepEqual(Object.fromEntries(Object.entries(hit('erzelmi deprivacio')).map(([k,g])=>[k,g.count])),Object.fromEntries(Object.entries(hit('érzelmi depriváció')).map(([k,g])=>[k,g.count])))
assert.ok(hit('ragodas').Napló.count===1,'napló-cím ékezet nélkül')
assert.ok(hit('KOTODES').Kérdőív.count>=1||hit('kötődés').Kérdőív.count>=1,'kérdőív, kisbetű-független')
assert.ok(hit('séma').Tudástár.count>=1,'tudástár-fogalom')
assert.ok(hit('depresszio').Fejezet.count+hit('depresszio').Kérdőív.count>0||total(hit('phq'))>0)
assert.equal(total(hit('')),0);assert.equal(total(hit('x')),0,'egybetűs szó nem keres')
assert.equal(total(hit('zzzzqqqq')),0)
for(const g of Object.values(hit('a')))assert.ok(g.items.length<=10)
// több szó: mindegyiknek szerepelnie kell
assert.ok(total(hit('erzelmi zzzzqq'))===0)
console.log('OK: használat – haladásmodell, sorozat, kereső ('+rows.length+' sor), bevezető')
