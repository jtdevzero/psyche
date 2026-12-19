// 10.19: összkép, összevetés, gyakorlatajánló, profilkártya, idősor, check-in, emlékeztetők, mentés (régi és új formátum).
import assert from 'node:assert/strict'
import {compareRows,changeSentence,changeBoard,overviewSignals,overviewRow,ysqHighChange,pickExercise,recommendation,recommendationCard,SMALL_CHANGE} from '../src/features/result-extras.mjs'
import {cardFamilies,otherRadarTests,ysqDomainRow,profileCard} from '../src/features/profile-card.mjs'
import {comparablePoints,seriesFigure,weeklyCheckins,checkinRows,checkinValue} from '../src/features/series.mjs'
import {dueReminders,reminderPrefs,setReminderPrefs,snooze,checkinForm} from '../src/features/reminders.mjs'
import {auditPage} from '../src/features/audit-page.mjs'
import {auditPublic} from '../src/generated/audit-public.mjs'
import chapters from '../src/generated/ch-ysq.mjs'
import {readProfile,mergeProfile,migrate7,seal,unpack} from '../backup.mjs'
const DAY=86400000,evil='<img src=x onerror=alert(1)>'
const row=(time,d,extra={})=>({id:'t',time,d,h:'',safety:false,...extra})
// 1. Összevetés: eltérő tartomány, név és pontozási verzió nem vethető össze.
const a=row(1,{x:['X',10,0,40],y:['Y',20,0,40],z:['Z',5,0,10]}),b=row(2,{x:['X',16,0,40],y:['Y',20,0,80],z:['Z',5,0,10]})
const c=compareRows(a,b)
assert.equal(c.ok.length,2);assert.equal(c.skipped[0].reason,'range')
assert.equal(compareRows(a,{...b,revision:2}).ok.length,0,'eltérő pontozási verzió')
assert.equal(compareRows(a,{...b,id:'u'}).ok.length,0,'eltérő kérdőív')
assert.equal(compareRows(a,{...b,revision:1}).sameRevision,true,'hiányzó revision = 1')
assert.ok(changeSentence(c).includes('magasabb')&&changeSentence(c).includes('X'))
assert.ok(changeSentence(compareRows(a,{...a,time:3})).includes('Egyik skálán sincs'))
assert.equal(SMALL_CHANGE,0.05)
const html=changeBoard(row(1,{x:[evil,10,0,40]}),row(2,{x:[evil,16,0,40]}))
assert.ok(!html.includes('<img')&&html.includes('&lt;img')&&html.includes('helyi megállapodás'))
// 2. Összkép: három jelzés, YSQ-nál 5–6-os kiegészítő mutató, első mérésnél nincs hamis változás.
const ysq={};for(const k of ['ed','ab','ma','si'])ysq[k]=['S '+k,k==='ed'?5:2,1,6]
const y1={id:'ysq',time:2,d:ysq,safety:false,ext:{high:{ed:[7,9],ab:[1,9]}}},y0={id:'ysq',time:1,d:Object.fromEntries(Object.entries(ysq).map(([k,v])=>[k,[v[0],v[1]-1,1,6]])),safety:false,ext:{high:{ed:[3,9]}}}
let sig=overviewSignals(y1,y0);assert.equal(sig.length,3);assert.deepEqual(sig.map(s=>s.role),['high','change','extra'])
assert.ok(sig[2].sub.includes('nem határérték'))
assert.deepEqual(overviewSignals(y1,null).map(s=>s.main)[1],'Első mérésed')
assert.equal(overviewSignals({id:'w',d:{total:['Összes',12,0,25]},safety:false},null,1).length,3)
assert.ok(!overviewRow({id:'w',d:{a:[evil,1,0,2]}},null).includes('<img'))
assert.equal(overviewSignals({id:'w',d:{}},null).length,0)
assert.ok(ysqHighChange(y0,y1).includes('5–6-os'))
// 3. Gyakorlatajánló: valódi fejezetből, ismétléskor a következő gyakorlat, veszélyjelzésnél nincs.
const get=s=>chapters[s]||null
const ysqRow={id:'ysq',time:2,d:{ed:['Érzelmi depriváció',5,1,6],ab:['Elhagyatottság',2,1,6]},safety:false}
const rec=recommendation(ysqRow,get,0),rec2=recommendation(ysqRow,get,1)
assert.equal(rec.key,'ed');assert.ok(rec.title&&rec.body&&rec.meta);assert.notEqual(rec.title,rec2.title)
assert.equal(recommendation({...ysqRow,safety:true},get,0),null)
// 10.99 · jelző nélkül is: a súlyos pontszám (PHQ-9 ≥ 20) krízisjelzés, nincs gyakorlatajánló
assert.equal(recommendation({id:'phq9',time:1,d:{total:['Összpont',22,0,27]},safety:false},()=>({title:'x',paras:[]}),0),null)
assert.equal(recommendation({id:'nincs',time:1,d:{a:['A',1,0,2]},safety:false},get),null)
assert.ok(recommendationCard(rec,'ysq').includes('nem terápia'))
assert.ok(!recommendationCard({...rec,title:evil},'ysq').includes('<img'))
assert.ok(pickExercise({sections:[]})===null)
// 4. Profilkártya: Big Five, YSQ-tartományok, kötődés; különböző kérdőív nem keveredik.
const C={bf:{title:'Big Five'},ysq:{title:'YSQ'},kotodes:{title:'Kötődés'}}
const full={};for(const k of ['ed','ab','ma','si','ds','su','fa','di','vh','em','et','is','sb','ss','as','ei','us','np','pu'])full[k]=['S '+k,3,1,6]
const bf=Object.fromEntries(['O','C','E','A','N'].map((k,i)=>[k,['V'+k,20+i,12,60]]))
const hist=[{id:'ysq',time:5,d:full,safety:false},{id:'ysq',time:4,d:full,safety:false},{id:'bf',time:3,d:bf,safety:false},{id:'kotodes',time:2,d:{anx:['A',50,0,100],avo:['B',20,0,100]},safety:false},{id:'who5',time:1,d:{a:['a',1,0,2],b:['b',1,0,2],c:['c',1,0,2]},safety:false}]
const fam=cardFamilies(hist,C);assert.deepEqual(fam.map(f=>f.key),['bf','ysq','kotodes'])
assert.equal(Object.keys(ysqDomainRow(hist[0]).d).length,5);assert.ok(fam[1].old,'korábbi YSQ szaggatott vonalhoz')
assert.deepEqual(otherRadarTests(hist,C).map(o=>o.id),['who5'])
const card=profileCard(fam,{others:otherRadarTests(hist,C)})
assert.ok(card.includes('table class="sr"')&&!card.includes('<button type="button" class="lolli10')&&card.includes('nem vonjuk össze'))
assert.ok(profileCard([],{}).includes('első kitöltött'))
// 5. Idősor: csak azonos skála és pontozási verzió; jegyzetek és check-in; escape.
const h2=[{id:'t',time:1*DAY,d:{a:['A',3,0,10]}},{id:'t',time:8*DAY,d:{a:['A',5,0,10]}},{id:'t',time:15*DAY,d:{a:['A',9,0,100]}},{id:'t',time:22*DAY,revision:1,d:{a:['A',6,0,10]}},{id:'t',time:30*DAY,revision:2,d:{a:['A',7,0,10]}}]
assert.equal(comparablePoints(h2,'t','a').pts.length,1,'a legutóbbi mérés (2. verzió) az egyetlen azonos verziójú')
assert.deepEqual(comparablePoints(h2.slice(0,4),'t','a').pts.map(p=>p.v),[3,5,6],'az eltérő tartományú (0–100) sor kimarad')
const m=comparablePoints(h2.slice(0,2),'t','a'),log={'checkin-1970-01-05':{time:4*DAY,text:'',values:[6,4,8]},'checkin-1970-01-07':{time:6*DAY,text:'',values:[8,6,8]}}
const weeks=weeklyCheckins(log,0,10*DAY);assert.equal(weeks.length,1);assert.deepEqual(weeks[0].mean,[7,5,8])
const fig=seriesFigure({label:'A',min:0,max:10,pts:m.pts,events:[{t:5*DAY,kind:'Jegyzet',text:evil}],weeks})
assert.ok(fig.includes('role="img"')&&fig.includes('<table class="sr">')&&fig.includes('se10-cell')&&fig.includes('se10-ev')&&!fig.includes('<img'))
assert.equal(seriesFigure({label:'A',min:0,max:10,pts:[m.pts[0]]}),'')
assert.equal(checkinValue(5),10);assert.equal(checkinValue(0),2)
// 6. Emlékeztetők: csak aktív felhasználónak, kapcsolók és halasztás.
const now=100*DAY,st={history:[{id:'t',time:10*DAY,d:{}}],notes:[{time:20*DAY,id:null,text:'x'}],log:{'checkin-1970-04-01':{time:90*DAY,text:'',values:[2,2,2]}},goals:[]}
assert.deepEqual(dueReminders(st,now).map(r=>r.kind),[0,1,2])
assert.deepEqual(dueReminders({history:[],notes:[],log:{}},now),[],'üres profil: nincs emlékeztető')
setReminderPrefs(st.log,[true,false,true],now);assert.deepEqual(reminderPrefs(st.log),[true,false,true]);assert.deepEqual(dueReminders(st,now).map(r=>r.kind),[0,2])
snooze(st.log,0,7,now);assert.deepEqual(dueReminders(st,now).map(r=>r.kind),[2]);assert.deepEqual(dueReminders(st,now+8*DAY).map(r=>r.kind),[0,2])
assert.ok(checkinForm(null,'2026-01-01').includes('name="ci2"'))
// 7. Kimutatás.
assert.ok(auditPage(auditPublic).includes('Tartalmi kimutatás')&&auditPublic.instruments.length===67)
// 8. Mentés: régi (check-in nélküli) mentés változatlanul visszatölthető; az új kulcsok körbejárnak; hibás érték elutasított; titkosítva is.
const base={version:1,drafts:{},history:[{id:'who5',time:1,d:{total:['WHO-5',10,0,25]},h:'x',safety:false}],notes:[],goals:[],favorites:[],log:{'day-2026-01-02':{time:5,text:'',values:[1,2,3,4,5,6,7]},'custom-0':{time:6,text:'',values:[]}}}
const old=readProfile(base);assert.equal(old.history[0].revision,undefined);assert.equal(migrate7(old).history[0].revision,1)
const next={...base,log:{...base.log,'checkin-2026-01-03':{time:7,text:'',values:[2,4,10]},'custom-2':{time:8,text:'',values:[1,0,1]},'custom-3-1':{time:9,text:'',values:[]}}}
const p=readProfile(next);assert.deepEqual(p.log['checkin-2026-01-03'].values,[2,4,10]);assert.deepEqual(p.log['custom-2'].values,[1,0,1])
assert.deepEqual(Object.keys(mergeProfile(old,p).log).sort(),Object.keys(p.log).sort())
for(const bad of [{'checkin-2026-01-03':{time:7,text:'',values:[1,2]}},{'checkin-2026-02-30':{time:7,text:'',values:[1,2,3]}},{'checkin-2026-01-03':{time:7,text:'',values:[1,2,11]}},{'custom-2':{time:8,text:'',values:[2,0,1]}},{'custom-3-5':{time:9,text:'',values:[]}}])assert.throws(()=>readProfile({...base,log:bad}))
const back=await unpack(await seal(next,'helyes-hosszu-jelszo'),'helyes-hosszu-jelszo');assert.deepEqual(back.log,p.log)
assert.equal(checkinRows(p.log).length,1)
console.log('OK: 10.19 idősor, összevetés, kártya, check-in, emlékeztető, mentés')
