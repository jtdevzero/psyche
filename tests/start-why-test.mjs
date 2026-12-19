// 10.38 · Hol kezdjem útvonalak és magyarázó szabályok: a katalógussal, az ajánlóval és a krízisblokkal egyező működés.
import assert from 'node:assert/strict'
import {catalog as C} from '../catalog.mjs'
import {clusters} from '../atlas6.mjs'
import {chooseStep,optionalTests,stepReasons} from '../analysis.mjs'
import {recommendation,rankScales} from '../src/features/result-extras.mjs'
import {START_ROUTES,routeStatus,routeMinutes,startView,whyView,explainSteps,explainExercise,crisisKindsOfHistory} from '../src/features/start-why.mjs'
// Útvonal-adatok: valódi kérdőívek, nincs szűrő- vagy érzékeny kérdőív, nincs ismétlés, minden állomásnak van indoklása.
assert.ok(START_ROUTES.length>=4)
assert.equal(new Set(START_ROUTES.map(r=>r.id)).size,START_ROUTES.length)
for(const route of START_ROUTES){
 const ks=route.steps.map(s=>s[0])
 assert.equal(new Set(ks).size,ks.length,route.id+' ismétlés')
 for(const [k,why] of route.steps){assert.ok(C[k],k);assert.ok(!optionalTests.includes(k),route.id+': érzékeny kérdőív '+k);assert.ok(why.length>20,k)}
 assert.equal(routeMinutes(route,C),ks.reduce((n,k)=>n+C[k].min,0))
 assert.ok(route.steps.length>=3&&route.steps.length<=5)
}
// Állapot: kész / folyamatban / következő.
const none=()=>null
const deps=(over={})=>({C,latest:none,started:none,answered:()=>0,...over})
const uj=START_ROUTES[0]
let st=routeStatus(uj,deps())
assert.equal(st.done,0);assert.equal(st.next.k,uj.steps[0][0]);assert.equal(st.remaining,routeMinutes(uj,C))
st=routeStatus(uj,deps({latest:k=>k===uj.steps[0][0]?{time:1}:null}))
assert.equal(st.done,1);assert.equal(st.next.k,uj.steps[1][0])
st=routeStatus(uj,deps({started:k=>k===uj.steps[2][0],answered:()=>7}))
assert.equal(st.next.k,uj.steps[2][0],'a félbehagyott teszt előbbre kerül')
assert.equal(routeStatus(uj,deps({latest:()=>({time:1})})).next,null)
// Az #start oldal: escape, krízisblokk csak jelzés esetén.
const calm={history:[],goals:[],favorites:[],drafts:{}}
const html=startView({state:calm,...deps()})
assert.ok(html.includes('start10s')&&!html.includes('class="crisis"'))
for(const r of START_ROUTES)assert.ok(html.includes('id="route-'+r.id+'"'))
const flagged={...calm,history:[{id:'phq9',time:5,d:{total:['Összpontszám',21,0,27]},safety:false}]}
assert.deepEqual(crisisKindsOfHistory(flagged.history),['severe-mood'])
assert.ok(startView({state:flagged,...deps()}).includes('116-123'))
assert.ok(whyView({state:flagged,C,clusters,index:0,...deps(),hasChapter:()=>false,related:()=>null}).includes('116-123'))
// Csak a legutóbbi mérés számít a jelzésnél.
assert.deepEqual(crisisKindsOfHistory([{id:'phq9',time:9,d:{total:['x',3,0,27]}},...flagged.history]),[])
// Magyarázat: ugyanazt adja, mint a chooseStep, a mondatok a stepReasons szövegei.
const state={history:[],goals:[{id:'pss',done:false}],favorites:['sci'],drafts:{}}
const d2=deps({started:k=>k==='who5',answered:k=>k==='who5'?2:0})
for(const [,,list] of clusters){
 const ex=explainSteps({list,C,state,latest:d2.latest,started:d2.started,answered:d2.answered})
 const ref=chooseStep({list,C,goals:state.goals,favorites:state.favorites,started:d2.started,answered:d2.answered,latest:d2.latest,linked:null,minutes:0,allow:false})
 assert.deepEqual(ex.steps.map(s=>s.k),ref.choices.map(c=>c.k))
 assert.equal(ex.pick,ref.pick?.k||null)
 for(const s of ex.steps)assert.equal(s.reason,stepReasons[s.rank])
}
const feltolt=explainSteps({list:clusters[0][2],C,state,latest:d2.latest,started:d2.started,answered:d2.answered})
assert.equal(feltolt.pick,'who5');assert.equal(feltolt.steps.find(s=>s.k==='pss').rank,1)
assert.equal(feltolt.steps.find(s=>s.k==='sci').rank,2)
// A gyakorlatajánló magyarázata megegyezik a recommendation() valódi választásával.
const r={id:'bf',time:3,d:{O:['Nyitottság',30,12,60],C:['Lelkiismeretesség',55,12,60],E:['Extraverzió',20,12,60]}}
const ranking=rankScales(r)
assert.equal(ranking[0].key,'C')
const chapterOf=title=>({title,sections:[{h:'Gyakorlatok',blocks:[{k:'h3',t:'1. Egy gyakorlat'},{k:'p',t:'Törzs.'}]}]})
const only=key=>slug=>slug==='bf.'+key?chapterOf('Fejezet '+key):null
assert.equal(recommendation(r,only('O')).key,'O')
const xe=explainExercise(r,slug=>slug==='bf.O')
assert.deepEqual(xe.rows.map(s=>s.key),ranking.map(s=>s.key))
assert.equal(xe.rows.find(s=>s.key==='O').chapter,true);assert.equal(xe.rows[0].chapter,false)
assert.equal(explainExercise({...r,safety:true},()=>true).kind,'safety')
assert.equal(explainExercise(null,()=>true).kind,'none')
// 10.99 · súlyos pontszám jelző nélkül is krízis; a „legutóbbi mérés” nem lehet súlyos sor, ha van más
assert.equal(explainExercise({id:'phq9',time:1,d:{total:['Összpont',22,0,27]},safety:false},()=>true).kind,'safety')
{
 const sev={id:'phq9',time:9,h:'Súlyos',d:{total:['Összpont',22,0,27]},safety:false},mild={...r,time:5}
 const w=whyView({state:{...calm,history:[sev,mild]},C,clusters,index:0,...deps(),hasChapter:()=>true,related:()=>null})
 assert.ok(w.includes('116-123')&&!w.includes('támogatást ajánlunk gyakorlat helyett'),'a nem súlyos mérés a legutóbbi mérés')
}
// Escape: a felhasználói eredmény címkéje nem kerülhet kódként a magyarázatba.
const evil={id:'bf',time:3,d:{O:['<img src=x onerror=alert(1)>',50,12,60]}}
const why=whyView({state:{...calm,history:[evil]},C,clusters,index:3,...deps(),hasChapter:()=>true,related:()=>null})
assert.ok(!why.includes('<img')&&why.includes('&lt;img'))
// Index-határok: értelmetlen téma nem dob hibát.
assert.ok(whyView({state:calm,C,clusters,index:99,...deps(),hasChapter:()=>true,related:()=>null}).includes('why10s'))
assert.ok(whyView({state:calm,C,clusters,index:NaN,...deps(),hasChapter:()=>true,related:()=>null}).includes('why10s'))
console.log('OK: '+START_ROUTES.length+' útvonal, magyarázat a chooseStep és recommendation szabályaival egyezik, krízisblokk, escape')
