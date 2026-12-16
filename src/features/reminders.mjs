// 10.19 · Napi check-in (10 másodperc) és oldalon belüli emlékeztetők. Nincs értesítés, nincs hálózat: csak a kezdőlapon jelennek meg.
// Tárolás a meglévő `state.log` mezőben: `checkin-ÉÉÉÉ-HH-NN` (3 egész, 0–10), `custom-2` (kapcsolók), `custom-3-N` (halasztás).
import {CHECKIN_LABELS,checkinRows} from './series.mjs'
const esc19d=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const DAY19d=86400000
export const REMINDER_KINDS=[
 ['Jegyzet','Egy hete nem írtál jegyzetet vagy gyakorlatot. Egy mondat is elég.','notes','Jegyzet írása →'],
 ['Check-in','Három napja nem volt check-in. Tíz másodperc az egész.','checkin','Check-in →'],
 ['Újramérés','Egy hónapja nem töltöttél ki kérdőívet. Egy rövid felmérés új adatpontot ad.','home','Kérdőív választása →']
]
export function reminderPrefs(log={}){
 const v=log['custom-2']?.values
 return [0,1,2].map(i=>Array.isArray(v)&&v.length===3?v[i]===1:true)
}
export function setReminderPrefs(log,prefs,now=Date.now()){
 log['custom-2']={time:now,text:'',values:prefs.map(x=>x?1:0)}
}
export function snooze(log,kind,days=7,now=Date.now()){
 log['custom-3-'+kind]={time:now+days*DAY19d,text:'',values:[]}
}
export function dueReminders(state,now=Date.now()){
 const log=state.log||{},prefs=reminderPrefs(log),out=[]
 const active=(state.history?.length||0)+(state.notes?.length||0)>0
 if(!active)return out
 const snoozed=k=>(log['custom-3-'+k]?.time||0)>now
 const lastNote=Math.max(0,...(state.notes||[]).map(n=>n.time),...Object.entries(log).filter(([k])=>k.startsWith('exercise-')).map(([,x])=>x.time))
 if(prefs[0]&&!snoozed(0)&&now-lastNote>7*DAY19d)out.push(0)
 const ci=checkinRows(log).at(-1)
 if(prefs[1]&&!snoozed(1)&&ci&&now-ci.time>3*DAY19d)out.push(1)
 const lastTest=Math.max(0,...(state.history||[]).map(r=>r.time))
 if(prefs[2]&&!snoozed(2)&&lastTest&&now-lastTest>30*DAY19d)out.push(2)
 return out.map(kind=>({kind,text:REMINDER_KINDS[kind][1],href:REMINDER_KINDS[kind][2],label:REMINDER_KINDS[kind][3]}))
}
export function remindersHtml(list){
 return list.map(r=>`<div class="hubLine rem10" data-rem="${r.kind}"><span>${esc19d(r.text)}</span><a href="#${esc19d(r.href)}">${esc19d(r.label)}</a><button type="button" data-snooze="${r.kind}">Később (7 nap)</button></div>`).join('')
}
export function remindersPage(prefs){
 return `<section class="pane"><a href="#growth" class="tag">← Fejlődés</a><h1>Emlékeztetők</h1>
 <p>Az emlékeztetők csak a kezdőlapon jelennek meg, amikor megnyitod az oldalt. Nem küldünk értesítést, és semmi nem hagyja el a böngészőt.</p>
 <form id="remForm">${REMINDER_KINDS.map(([name,text],i)=>`<label class="rem10-opt"><input type="checkbox" data-pref="${i}" ${prefs[i]?'checked':''}><span><b>${esc19d(name)}</b><br><small>${esc19d(text)}</small></span></label>`).join('')}</form>
 <p role="status" id="remMsg2"></p><div class="tools"><a class="btn" href="#today">Kezdőlap</a></div></section>`
}
const OPTION_LABELS19d=['nagyon alacsony','alacsony','közepes','magas','nagyon magas']
export function checkinForm(existing,day){
 const cur=existing?.values?.map(v=>v/2)||[null,null,null]
 return `<form class="ci10" id="ciForm" aria-label="Napi check-in"><p class="ci10-hint">1 = nagyon alacsony · 5 = nagyon magas. Három kattintás, és kész.</p>
 ${CHECKIN_LABELS.map((name,i)=>`<fieldset><legend>${esc19d(name)}</legend><div class="ci10-opts">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="ci${i}" value="${n}" ${cur[i]===n?'checked':''}><span aria-label="${n}, ${esc19d(OPTION_LABELS19d[n-1])}">${n}</span></label>`).join('')}</div></fieldset>`).join('')}
 <div class="tools"><button type="submit" class="btn" id="ciSave">${existing?'Módosítás mentése':'Mentés'}</button><a class="tag" href="#series">Idősorok →</a></div><p role="status" id="ciMsg" data-day="${esc19d(day)}"></p></form>`
}
