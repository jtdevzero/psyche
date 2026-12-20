// 11.00 · Szakember-összefoglaló (#sheet): a modell (válogatás, krízisjelzés, üres profil), escape és az olvasás-csak jelleg.
import assert from 'node:assert/strict'
import {latestRows,sheetScales,sheetModel,sheetOptions,paperHtml,formHtml,sheetValidity,SHEET_MAX_SCALES,SHEET_FREE_MAX} from '../src/features/clinician-sheet.mjs'
import {patterns50} from '../studio.mjs'
import {catalog} from '../catalog.mjs'
const T=1765000000000
const row=(id,time,d,extra={})=>({id,time,d,h:'Közepes',safety:false,...extra})
const ysq=Object.fromEntries(['ed','ab','ma','si','ds','su','fa','di'].map((k,i)=>[k,['Skála '+k,1.5+i*.5,1,6]]))
const history=[
 row('who5',T+5,{total:['Jóllét',40,0,100]},{h:'Alacsony jóllét'}),
 row('who5',T,{total:['Jóllét',60,0,100]}),
 row('ysq',T+3,ysq,{h:'Területenkénti átlag'}),
 row('bf',T+2,{O:['Nyitottság',20,12,60],C:['Lelkiismeretesség',30,12,60]},{h:''}),
]
const goals=[{time:T,id:'who5',text:'Hetente kétszer sétálok <b>',due:'2027-01-10',done:false},{time:T+1,id:'pss',text:'Alvás',due:'',done:true}]
const none={rows:new Set(),themes:new Set(),goals:new Set(),free:''}
const fired=patterns50(history).fired
// 1) kérdőívenként a legutóbbi mérés, újabb elöl
assert.deepEqual(latestRows(history).map(r=>[r.id,r.time]),[['who5',T+5],['ysq',T+3],['bf',T+2]])
assert.deepEqual(latestRows([{id:'nincs',time:1,d:{}},{id:'who5',time:NaN,d:{}},null,{id:'who5',time:2,d:null}]),[],'hibás sorok kimaradnak')
// 2) alapból semmi sincs kijelölve: üres modell, üres lap
const m0=sheetModel({history,goals,fired,pick:none,now:T})
assert.ok(m0.empty&&!m0.rows.length&&!m0.themes.length&&!m0.goals.length&&m0.free==='')
assert.match(paperHtml(m0),/sheet11-empty/)
assert.ok(!/checked/.test(formHtml(sheetOptions({history,goals,fired}))),'nincs előre kipipálva')
// 3) válogatás: csak a kijelölt elem kerül a modellbe
const m1=sheetModel({history,goals,fired,pick:{...none,rows:new Set([T+5,T+3]),goals:new Set([T+':who5'])},now:T})
assert.deepEqual(m1.rows.map(r=>r.id),['who5','ysq'])
assert.equal(m1.rows[0].band,'Alacsony jóllét');assert.equal(m1.rows[0].scales[0].value,40)
assert.equal(m1.goals.length,1);assert.equal(m1.goals[0].due,'2027-01-10')
// sok skála: legfeljebb SHEET_MAX_SCALES, a legmagasabb arányúak, a többi darabszámként
assert.equal(m1.rows[1].scales.length,SHEET_MAX_SCALES);assert.equal(m1.rows[1].more,Object.keys(ysq).length-SHEET_MAX_SCALES)
assert.deepEqual(m1.rows[1].scales.map(s=>s.key),['di','fa','su','ds','si'])
assert.equal(sheetScales({total:['x',3,0,10],a:['a',1,0,10]}).shown.length,1,'összpontszám esetén csak az')
assert.deepEqual(sheetScales({}),{shown:[],more:0})
// 4) helyi dátum, nem UTC
assert.match(m1.day,/^\d{4}-\d\d-\d\d$/);assert.match(m1.rows[0].day,/^\d{4}-\d\d-\d\d$/)
// 5) validitás a katalógus-sorból; eltérő eszközök pontszáma nincs összevetve (nincs közös szám a lapon)
for(const id of Object.keys(catalog)){const v=sheetValidity(id);assert.equal(typeof v.local,'boolean');assert.equal(typeof v.unvalidated,'boolean')}
assert.ok(sheetValidity('phq9').local,'a PHQ-9 helyi fordítás')
assert.match(paperHtml(sheetModel({history:[row('phq9',T,{total:['Összpont',3,0,27]})],goals:[],fired:[],pick:{...none,rows:new Set([T])},now:T})),/A helyi fordítás nem validált\./)
// 6) krízisjelzés: PHQ-9 ≥ 20 sor, a kijelölt elem vagy csak a profil
const crisisHist=[row('phq9',T+9,{total:['Összpont',22,0,27]},{h:'Súlyos tünetek'}),row('who5',T,{total:['Jóllét',50,0,100]})]
const mc=sheetModel({history:crisisHist,goals:[],fired:[],pick:{...none,rows:new Set([T+9])},now:T})
assert.deepEqual(mc.kinds,['severe-mood']);assert.deepEqual(mc.profileKinds,['severe-mood'])
const mn=sheetModel({history:crisisHist,goals:[],fired:[],pick:{...none,rows:new Set([T])},now:T})
assert.deepEqual(mn.kinds,[],'a kijelölt elemek nem krízisjelzésűek');assert.deepEqual(mn.profileKinds,['severe-mood'],'a blokkot a profil jelzése adja (képernyőn és nyomtatásban is)')
// a PHQ-9 9. tétele (safety) is csak blokkot ad; tétel- vagy válaszszint sehol nem kerül a lapra
const safe=sheetModel({history:[row('phq9',T,{total:['Összpont',4,0,27]},{safety:true,a:{9:2}})],goals:[],fired:[],pick:{...none,rows:new Set([T])},now:T})
assert.deepEqual(safe.kinds,['self-harm'])
const html=paperHtml(safe);assert.ok(!/9\. tétel|önsért|halál|módszer/i.test(html),'a lap nem ír le tételt vagy módszert');assert.ok(!('a' in safe.rows[0]))
// 7) a téma mögötti krízisjelzésű mérés is számít
const th=sheetModel({history:crisisHist,goals:[],fired:[{r:{id:'x',title:'Téma',text:'szöveg'},hits:[{test:'phq9',label:'PHQ-9 ≥ 10'}]}],pick:{...none,themes:new Set(['x'])},now:T})
assert.deepEqual(th.kinds,['severe-mood']);assert.equal(th.themes.length,1)
// 8) escape: felhasználói szöveg (cél, sávcímke, téma) semmilyen formában nem kerül nyers HTML-ként a lapra
const evil='<img src=x onerror=alert(1)>'
const me=sheetModel({history:[row('who5',T,{total:['<b>Jó</b>',50,0,100]},{h:evil})],goals:[{time:T,id:'who5',text:evil,due:evil,done:false}],fired:[{r:{id:'e',title:evil,text:evil},hits:[]}],pick:{rows:new Set([T]),themes:new Set(['e']),goals:new Set([T+':who5']),free:evil},now:T})
const eh=paperHtml(me)+formHtml(sheetOptions({history:[row('who5',T,{total:['x',1,0,2]})],goals:[{time:T,id:'who5',text:evil}],fired:[{r:{id:'e',title:evil,text:evil},hits:[]}]}))
assert.ok(!/<img/.test(eh)&&!/<b>Jó/.test(eh),'minden szöveg escape-elve')
assert.ok(/&lt;img/.test(eh))
assert.ok(!/<p class="sheet11-free">[^<]/.test(paperHtml(me)),'a szabad szöveget a nézet textContent-tel írja be, a sablonban nincs')
assert.equal(me.goals[0].due,evil,'a modell nyers szöveget tart, az escape a megjelenítésnél történik');assert.ok(!/<img/.test(paperHtml(me).replace(/&lt;img/g,'')))
// 9) a szabad szöveg hossza korlátos
assert.equal(sheetModel({history,goals,fired,pick:{...none,free:'a'.repeat(SHEET_FREE_MAX+50)},now:T}).free.length,SHEET_FREE_MAX)
// 10) üres profil: nincs hiba, üres lap
const e=sheetModel({history:[],goals:[],fired:[],pick:none,now:T});assert.ok(e.empty&&!e.kinds.length&&!e.profileKinds.length)
assert.match(formHtml(sheetOptions({history:[],goals:[],fired:[]})),/Még nincs mért eredményed/)
// 11) csak olvas: a bemeneti adat nem változik
const snap=JSON.stringify({history,goals});sheetModel({history,goals,fired,pick:{rows:new Set([T+5]),themes:new Set(),goals:new Set(),free:'x'},now:T});assert.equal(JSON.stringify({history,goals}),snap)
console.log('OK: szakember-összefoglaló modell: válogatás, krízisjelzés, üres profil, escape, csak olvasás')
