// Üres és hibaállapotok, eredménysablon (10.39): szerkezet, escape, fordítás, elrendezés-lefedettség minden kérdőívre.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {STATES,stateView} from '../src/ui/states.mjs'
import {resultLayout,resultLead,resultGuide} from '../src/ui/result-board.mjs'
import {tests} from '../bank.mjs'
const ui=l=>JSON.parse(readFileSync(new URL(`../content/i18n/${l}/ui.json`,import.meta.url),'utf8'))
const dict={en:ui('en'),de:ui('de')}
const SCARY=/#(?:f|d|e|c)[0-9a-f]{5}\b|\bred\b|piros|veszély|vészhelyzet|hiba történt|kritikus|fatal/i
const need=[]
for(const [key,[kind,what,step,btn]] of Object.entries(STATES)){
 assert.ok(['empty','error'].includes(kind),key)
 assert.ok(what.length>8&&step.length>20,key+': mi történt + következő lépés kell')
 assert.ok(!SCARY.test(what+step),key+': nyugodt hang')
 const h=stateView(key)
 assert.ok(h.includes('class="state10"')&&h.includes(`data-state="${key}"`)&&h.includes(what)&&h.includes(step),key)
 assert.equal(/role="alert"/.test(h),kind==='error',key)
 need.push(what,step)
 if(Array.isArray(btn)){assert.ok(btn[0].startsWith('#'),key);need.push(btn[1]);assert.ok(h.includes(`href="${btn[0]}"`),key)}
 if(btn==='reload'){assert.ok(h.includes('data-state-reload'));need.push('Oldal frissítése')}
}
// escape: a részlet és a felülírt gomb nem hozhat be jelölést
const evil='<img src=x onerror=alert(1)>"&'
const h=stateView('view',{detail:evil,next:['#x"><script>','<b>x</b>']})
assert.ok(!/<img|<script|<b>/.test(h),h)
assert.ok(h.includes('&lt;img')&&h.includes('&quot;'))
assert.equal(stateView('nincs-ilyen').includes('data-state="view"'),true,'ismeretlen kulcs: általános állapot')
assert.ok(!stateView('log',{next:null}).includes('class="btn"'),'next:null elhagyja a gombot')
// fordítás: minden állapotszöveg megvan en és de szótárban
for(const l of ['en','de'])for(const t of need)assert.ok(typeof dict[l][t]==='string'&&dict[l][t].trim()&&dict[l][t]!==t,`${l}: hiányzó fordítás: ${t}`)
// eredménysablon: minden kérdőívhez választott elrendezés, közös szerkezet
const seen={}
for(const [id,t] of Object.entries(tests)){
 const a={};for(const i of t.items)a[i.n]=t.options(i)[0].v
 const r={id,time:1,...t.evaluate(a),safety:false}
 const lay=resultLayout(r),n=Object.keys(r.d).length
 ;(seen[lay]??=[]).push(id)
 assert.equal(lay,n===0?'none':id==='ysq'?'schema':n===1?'single':n<=8?'profile':'filter',id)
 const lead=resultLead(r),guide=resultGuide(r)
 if(lay==='none'){assert.equal(lead+guide,'',id);continue}
 assert.ok(lead.includes('rt10-lead')&&lead.includes(`data-layout="${lay}"`),id)
 assert.ok(['Mit jelent','Mit nem jelent','Következő lépés'].every(x=>guide.includes(`<h4>${x}</h4>`)),id)
 assert.ok(/nem diagnózis|Nem diagnózis|Nem határérték|Nem rangsor|Nem mondja/.test(guide),id+': a „mit nem jelent” rész kötelező')
 assert.ok(!/<script|onerror/.test(lead+guide))
}
assert.deepEqual(Object.keys(seen).sort(),['filter','none','profile','schema','single'])
assert.deepEqual(seen.schema,['ysq'])
// veszélyjelzéses eredménynél a következő lépés a támogatási blokkra mutat, nincs külön link
const phq={id:'phq9',time:1,d:{total:['Összpontszám',21,0,27]},safety:true}
assert.ok(resultGuide(phq).includes('támogatási blokk')&&!/href=/.test(resultGuide(phq)))
// 10.99 · a krízist nem a safety jelző, hanem a krízisjelzések döntik el: PHQ-9 ≥ 20 / AUDIT ≥ 20 / DES-II ≥ 30 jelző nélkül is támogatás, nincs „Következő lépés” link
for(const row of [{id:'phq9',time:1,d:{total:['Összpont',22,0,27]},safety:false},{id:'audit',time:1,d:{total:['Összpont',25,0,40]},safety:false},{id:'des',time:1,d:{total:['Összpont',35,0,100]},safety:false}])assert.ok(resultGuide(row).includes('támogatási blokk')&&!/href=/.test(resultGuide(row)),row.id)
// a skálanév escape-elve kerül a mondatba
const xss={id:'bf',time:1,d:{a:['<i>x</i>',1,0,2],b:['y',2,0,2],c:['z',1,0,2]},safety:false}
assert.ok(!resultLead(xss).includes('<i>x'))
console.log('OK: üres és hibaállapotok ('+Object.keys(STATES).length+'), eredménysablon: '+Object.entries(seen).map(([k,v])=>k+' '+v.length).join(', '))
