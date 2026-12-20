// 10.19 · Napi check-in (10 másodperc) és oldalon belüli emlékeztetők. Nincs értesítés, nincs hálózat: csak a kezdőlapon jelennek meg.
// Tárolás a meglévő `state.log` mezőben: `checkin-ÉÉÉÉ-HH-NN` (3 egész, 0–10), `custom-2` (kapcsolók), `custom-3-N` (halasztás).
import {CHECKIN_LABELS,checkinRows} from './series.mjs'
import {localDayStr} from '../core/format.mjs'
const esc19d=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const DAY19d=86400000
export const REMINDER_KINDS=[
 ['Jegyzet','Egy hete nem írtál jegyzetet vagy gyakorlatot. Egy mondat is elég.','notes','Jegyzet írása →'],
 ['Check-in','Három napja nem volt check-in. Tíz másodperc az egész.','checkin','Check-in →'],
 ['Újramérés','Egy hónapja nem töltöttél ki kérdőívet. Egy rövid felmérés új adatpontot ad.','home','Kérdőív választása →']
]
// 10.50 · Mentés-emlékeztető: az utolsó mentés ideje ESZKÖZSZINTŰ localStorage kulcs (mint a `psyche-intro`), nem része a mentésnek.
// Profilonként külön (2–5. profil: `-N` végződés). Privát munkamenetben nem íródik. Nincs új mentéskulcs, nincs formátumváltozás.
export const BK50_DAYS=14
export const BK50_REMINDER=['Mentés','Egy ideje nem mentettél. A mentési fájl megvédi az adataidat böngészőtisztításnál és eszközcserénél.','settings','Mentés a Beállításokban →']
const bk50Key=(name,slot)=>name+(slot&&slot!=='1'?'-'+slot:'')
const bk50Slot=()=>{try{const p=new URLSearchParams(location.search).get('profile');return /^[2-5]$/.test(p)?p:'1'}catch{return '1'}}
export function backupDevice(slot=bk50Slot(),store=globalThis.localStorage){
 try{return {last:+store.getItem(bk50Key('psyche-lastbackup',slot))||0,snooze:+store.getItem(bk50Key('psyche-bk-snooze',slot))||0,off:store.getItem('psyche-bk-off')==='1'}}catch{return {last:0,snooze:0,off:true}}
}
export function markBackup(temporary,slot=bk50Slot(),now=Date.now(),store=globalThis.localStorage){
 if(temporary)return false
 try{store.setItem(bk50Key('psyche-lastbackup',slot),String(now));store.removeItem(bk50Key('psyche-bk-snooze',slot));return true}catch{return false}
}
export function backupDue(hasData,device,logTime=0,now=Date.now()){
 return !!hasData&&!device.off&&device.snooze<=now&&now-Math.max(device.last,logTime)>BK50_DAYS*DAY19d
}
if(typeof document!=='undefined')document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-bk50]');if(!b)return
 try{if(!new URLSearchParams(location.search).has('private')){
  if(b.dataset.bk50==='off')localStorage.setItem('psyche-bk-off','1')
  else localStorage.setItem(bk50Key('psyche-bk-snooze',bk50Slot()),String(Date.now()+7*DAY19d))}}catch{}
 b.closest('.rem10')?.remove()
})
if(typeof document!=='undefined')document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-cap11]');if(!b)return
 try{if(!new URLSearchParams(location.search).has('private'))localStorage.setItem(cap11Key(bk50Slot()),String(Date.now()+CAP11_SNOOZE_DAYS*DAY19d))}catch{}
 b.closest('.rem10')?.remove()
})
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
// 11.00 · időkapszula: egy szelíd sor; a halasztás eszközszintű, nem része a mentésnek
export const CAP11_SNOOZE_DAYS=7
const cap11Key=slot=>'psyche-cap-snooze'+(slot&&slot!=='1'?'-'+slot:'')
export function capSnooze(slot=bk50Slot(),store=globalThis.localStorage){try{return +store.getItem(cap11Key(slot))||0}catch{return 0}}
export function dueCapsuleLine(state,now=Date.now(),snoozeUntil=capSnooze()){
 if(snoozeUntil>now)return null
 const day=localDayStr(now),due=(state.capsules||[]).filter(c=>c.opened===undefined&&c.open<=day).sort((a,b)=>a.open<b.open?-1:1)
 if(!due.length)return null
 return {kind:4,text:due.length>1?'Több levél is vár rád, a nyitási napjuk elérkezett.':'Egy levél vár rád, a nyitási napja elérkezett. Nem kell sietned vele.',href:due.length>1?'capsule':'capsule/'+due[0].time,label:'Levél megnyitása →'}
}
export function dueReminders(state,now=Date.now(),device=backupDevice()){
 const log=state.log||{},prefs=reminderPrefs(log),out=[]
 const cap=dueCapsuleLine(state,now)
 const active=(state.history?.length||0)+(state.notes?.length||0)>0
 if(!active)return cap?[cap]:out
 const snoozed=k=>(log['custom-3-'+k]?.time||0)>now
 const lastNote=Math.max(0,...(state.notes||[]).map(n=>n.time),...Object.entries(log).filter(([k])=>k.startsWith('exercise-')).map(([,x])=>x.time))
 if(prefs[0]&&!snoozed(0)&&now-lastNote>7*DAY19d)out.push(0)
 const ci=checkinRows(log).at(-1)
 if(prefs[1]&&!snoozed(1)&&ci&&now-ci.time>3*DAY19d)out.push(1)
 const lastTest=Math.max(0,...(state.history||[]).map(r=>r.time))
 if(prefs[2]&&!snoozed(2)&&lastTest&&now-lastTest>30*DAY19d)out.push(2)
 if(backupDue(true,device,log['custom-0']?.time||0,now))out.push(3)
 return out.map(kind=>{const k=kind===3?BK50_REMINDER:REMINDER_KINDS[kind];return {kind,text:k[1],href:k[2],label:k[3]}}).concat(cap?[cap]:[])
}
export function remindersHtml(list){
 return list.map(r=>`<div class="hubLine rem10" data-rem="${r.kind}"><span>${esc19d(r.text)}</span><a href="#${esc19d(r.href)}">${esc19d(r.label)}</a>${r.kind===3?'<button type="button" data-bk50="snooze">Később (7 nap)</button><button type="button" data-bk50="off">Ne emlékeztess</button>':r.kind===4?'<button type="button" data-cap11="snooze">Később (7 nap)</button>':`<button type="button" data-snooze="${r.kind}">Később (7 nap)</button>`}</div>`).join('')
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
