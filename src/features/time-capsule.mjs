// 11.00 · Levél a jövőbeli önmagadnak (időkapszula). Lusta modul (globalThis.psycheUse.capsuleView), induláskor nem töltődik.
// Tárolás: a profil új, opcionális `capsules` tömbje (lásd backup.mjs: cleanCapsule). Elem: {time, open, text, opened?, reflection?, rtime?}.
// A nyitási nap helyi naptár szerinti (localDayStr), nem UTC. Nincs értesítés, nincs hálózat, nincs kényszer.
// A „lezárt” állapot FELÜLETI: a szöveg a nyitásig nem kerül a DOM-ba (nem rejtjük, nem rendereljük), de a profilban és a mentési fájlban
// ugyanúgy olvasható, mint a jegyzeteid; a titkosítás (jelszavas mentés, titkosított helyi tár) védi, nem a lezárás.
// A levél szövegét semmi nem elemzi. Megnyitáskor, ha a legutóbbi eredmény krízisjelzésű, a krízisblokk a levél előtt jelenik meg.
import {esc,localDayStr} from '../core/format.mjs'
import {dlg} from '../core/i18n.mjs'
import {CAPSULE_TEXT_MAX,CAPSULE_REFL_MAX,CAPSULE_MAX_ITEMS} from '../../backup.mjs'
import {crisisBlock,crisisKindsOfRow} from './crisis.mjs'
export const CAPSULE_MIN_DAYS=7,CAPSULE_MAX_YEARS=5
const DAY11=86400000
const pad11=n=>String(n).padStart(2,'0')
const fmtLocal11=d=>d.getFullYear()+'-'+pad11(d.getMonth()+1)+'-'+pad11(d.getDate())
const parseDay11=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)}
// naptári napok közötti különbség (a nyári időszámítás nem számít bele)
export const dayDiff11=(a,b)=>{const [y1,m1,d1]=a.split('-').map(Number),[y2,m2,d2]=b.split('-').map(Number);return Math.round((Date.UTC(y2,m2-1,d2)-Date.UTC(y1,m1-1,d1))/DAY11)}
export const addDays11=(s,n)=>{const d=parseDay11(s);d.setDate(d.getDate()+n);return fmtLocal11(d)}
export const addYears11=(s,n)=>{const d=parseDay11(s),m=d.getMonth();d.setFullYear(d.getFullYear()+n);if(d.getMonth()!==m)d.setDate(0);return fmtLocal11(d)}
// a választható nyitási napok: legalább 7 nap, legfeljebb 5 év múlva (helyi nap szerint)
export function openBounds11(now=Date.now()){
 const today=localDayStr(now)
 return {today,min:addDays11(today,CAPSULE_MIN_DAYS),max:addYears11(today,CAPSULE_MAX_YEARS)}
}
export function status11(c,now=Date.now()){
 return c.opened!==undefined?'opened':localDayStr(now)>=c.open?'ready':'sealed'
}
// A felületnek átadható nézet: SZÖVEG NÉLKÜL. A szöveg csak a readLetter-en át érhető el, és csak megnyitott levélnél.
export function info11(c,now=Date.now()){
 const st=status11(c,now)
 return {time:c.time,created:localDayStr(c.time),open:c.open,status:st,daysLeft:Math.max(0,dayDiff11(localDayStr(now),c.open)),hasReflection:c.reflection!==undefined}
}
export function read11(c,now=Date.now()){
 return status11(c,now)==='opened'?{text:c.text,reflection:c.reflection??'',opened:c.opened,rtime:c.rtime}:null
}
export const list11=state=>(state.capsules||[]).slice().sort((a,b)=>b.time-a.time)
export const find11=(state,time)=>(state.capsules||[]).find(c=>String(c.time)===String(time))
export const due11=(state,now=Date.now())=>list11(state).filter(c=>status11(c,now)==='ready')
// Új levél. Hibakód: 'empty' | 'long' | 'range' | 'many'
export function create11(state,{text,open},now=Date.now()){
 const t=String(text??'').trim()
 if(!t)return {ok:false,error:'empty'}
 if(t.length>CAPSULE_TEXT_MAX)return {ok:false,error:'long'}
 const b=openBounds11(now)
 if(typeof open!=='string'||!/^\d{4}-\d\d-\d\d$/.test(open)||open<b.min||open>b.max)return {ok:false,error:'range'}
 if((state.capsules||[]).length>=CAPSULE_MAX_ITEMS)return {ok:false,error:'many'}
 state.capsules??=[]
 let time=now;while(state.capsules.some(c=>c.time===time))time++
 const c={time,open,text:t};state.capsules.push(c)
 return {ok:true,capsule:c}
}
// Megnyitás: csak a nyitási nap után (helyi nap); az explicit kattintás rögzíti, így a levél soha nem „ront rád” magától.
export function open11(state,time,now=Date.now()){
 const c=find11(state,time)
 if(!c||status11(c,now)!=='ready')return false
 c.opened=now;return true
}
// Önreflexió: csak megnyitott levélhez, opcionális; üres szöveg törli
export function saveRefl11(state,time,text,now=Date.now()){
 const c=find11(state,time)
 if(!c||c.opened===undefined)return {ok:false,error:'closed'}
 const t=String(text??'').trim()
 if(t.length>CAPSULE_REFL_MAX)return {ok:false,error:'long'}
 if(!t){delete c.reflection;delete c.rtime;return {ok:true,cleared:true}}
 c.reflection=t;c.rtime=now;return {ok:true}
}
export function del11(state,time){
 const i=(state.capsules||[]).findIndex(c=>String(c.time)===String(time))
 if(i<0)return false
 state.capsules.splice(i,1);return true
}
// Krízisjelzés: a legutóbbi eredmény, vagy 14 napon belüli krízisjelzésű sor (ugyanaz a szabály, mint a mai kártyán)
export function crisisKinds11(history,now=Date.now()){
 const rows=history||[]
 const row=(rows[0]&&crisisKindsOfRow(rows[0]).length?rows[0]:null)||rows.find(r=>now-r.time<=14*DAY11&&crisisKindsOfRow(r).length)
 return row?crisisKindsOfRow(row):[]
}
const dayText11=s=>{const d=parseDay11(s);return d.toLocaleDateString('hu-HU')}
const timeEl11=s=>`<time datetime="${esc(s)}">${esc(dayText11(s))}</time>`
const STATUS11={sealed:'Lezárva',ready:'Kinyitható',opened:'Megnyitva'}
const ERR11={empty:'Írj a levélbe legalább egy mondatot.',long:'A levél legfeljebb 8000 karakter lehet.',range:'A nyitás napja legalább 7 nap, legfeljebb 5 év múlva lehet.',many:'Ennyi levelet nem tárolunk: törölj egyet, mielőtt újat írsz.'}
export const CAPSULE_ERRORS11=ERR11
function item11(info){
 const link=info.status==='opened'?'Elolvasom →':info.status==='ready'?'Megnyitható →':'Részletek →'
 return `<li class="cap11-item" data-cap="${info.time}" data-status="${info.status}"><div class="cap11-what"><b>${STATUS11[info.status]}</b>
 <p class="cap11-meta"><span>Írva</span> ${timeEl11(info.created)} · <span>Nyitás napja</span> ${timeEl11(info.open)}${info.status==='sealed'?` · <span>Hátralévő napok: ${info.daysLeft}</span>`:''}</p></div>
 <div class="cap11-act"><a class="btn" href="#capsule/${info.time}">${link}</a><button type="button" data-del="${info.time}">Törlés</button></div></li>`
}
export function listHtml11(state,now=Date.now()){
 const b=openBounds11(now),items=list11(state).map(c=>info11(c,now))
 return `<section class="pane cap11"><a href="#growth" class="tag">← Fejlődés</a><span class="tag">IDŐKAPSZULA</span><h1>Levél a jövőbeli önmagadnak</h1>
 <p>Írj magadnak egy levelet, és válassz egy napot, amikor kinyithatod. A nyitásig nem látod a szövegét, csak azt, hogy van, és mikor nyílik. Nincs értesítés és nincs kényszer: amikor eljön a nap, te döntöd el, megnyitod-e.</p>
 <p class="cap11-note">A lezárás csak a felületre vonatkozik. A levél szövege a profilodban és a mentési fájlban ugyanúgy olvasható, mint a jegyzeteid; ezt a jelszavas mentés védi. Ha nem akarod látni, ne nyisd meg a mentési fájlt.</p>
 <h2 class="h2v">Új levél</h2>
 <form id="capForm" autocomplete="off"><label for="capText">A levél</label>
 <textarea id="capText" rows="8" maxlength="${CAPSULE_TEXT_MAX}" required></textarea>
 <details><summary>Ötletek az íráshoz</summary><ul><li>Mi foglalkoztat most, és mi van a háttérben?</li><li>Mit remélsz attól a naptól, amikor ezt olvasod?</li><li>Mit szeretnél, hogy akkor eszedbe jusson magadról?</li></ul></details>
 <label for="capDate">Nyitás napja (legalább 7 nap, legfeljebb 5 év múlva)</label>
 <input id="capDate" type="date" min="${b.min}" max="${b.max}" required>
 <div class="tools"><button type="submit" class="btn" id="capSave">Lezárom a levelet</button></div>
 <p role="status" id="capMsg"></p></form>
 <h2 class="h2v">Leveleim</h2>
 ${items.length?`<ul class="cap11-list">${items.map(item11).join('')}</ul>`:'<p>Még nincs levelem.</p>'}
 <p class="cap11-note">Ez nem terápia és nem előrejelzés, csak egy üzenet a későbbi önmagadnak.</p></section>`
}
export function sealedHtml11(info){
 return `<section class="pane cap11"><a href="#capsule" class="tag">← Leveleim</a><span class="tag">LEZÁRT LEVÉL</span><h1>Ez a levél még zárva van</h1>
 <p class="cap11-meta"><span>Írva</span> ${timeEl11(info.created)} · <span>Nyitás napja</span> ${timeEl11(info.open)} · <span>Hátralévő napok: ${info.daysLeft}</span></p>
 <p>A szövege addig nem látszik. Nincs teendőd vele: ha eljön a nap, itt megnyithatod.</p>
 <div class="tools"><button type="button" data-del="${info.time}">Törlés</button></div></section>`
}
export function readyHtml11(info,crisisHtml=''){
 return `<section class="pane cap11"><a href="#capsule" class="tag">← Leveleim</a><span class="tag">KINYITHATÓ LEVÉL</span><h1>Ez a levél már kinyitható</h1>
 ${crisisHtml}
 <p class="cap11-meta"><span>Írva</span> ${timeEl11(info.created)} · <span>Nyitás napja</span> ${timeEl11(info.open)}</p>
 <p>Nem kell most megnyitnod. Ha ma nem jó pillanat, a levél vár, és bármikor később is kinyithatod.</p>
 <div class="tools"><button type="button" class="btn" id="capOpen" data-open="${info.time}">Megnyitom a levelet</button><button type="button" data-del="${info.time}">Törlés</button></div></section>`
}
export function openedHtml11(info,letter,crisisHtml=''){
 return `<section class="pane cap11"><a href="#capsule" class="tag">← Leveleim</a><span class="tag">MEGNYITOTT LEVÉL</span><h1>Levél magadtól</h1>
 ${crisisHtml}
 <p class="cap11-meta"><span>Írva</span> ${timeEl11(info.created)} · <span>Nyitás napja</span> ${timeEl11(info.open)}</p>
 <blockquote class="cap11-letter note" data-no-i18n id="capLetter">${esc(letter.text)}</blockquote>
 <h2 class="h2v">Mi változott azóta?</h2>
 <form id="capRefl"><label for="capReflText">Rövid önreflexió (nem kötelező)</label>
 <textarea id="capReflText" rows="5" maxlength="${CAPSULE_REFL_MAX}" data-no-i18n>${esc(letter.reflection)}</textarea>
 <p class="cap11-note">Például: mi más most, mint amikor írtad? Mi maradt ugyanaz? Mit mondanál annak, aki a levelet írta?</p>
 <div class="tools"><button type="submit" class="btn" id="capReflSave">Önreflexió mentése</button><button type="button" data-del="${info.time}">Levél törlése</button></div>
 <p role="status" id="capMsg"></p></form></section>`
}
const missingHtml11=()=>`<section class="pane cap11"><a href="#capsule" class="tag">← Leveleim</a><h1>Ez a levél nem található</h1><p>Lehet, hogy törölted, vagy másik profilban van.</p></section>`
// Egy nézet HTML-je az útvonal azonosítója szerint (üres azonosító: lista és űrlap)
export function viewHtml11(state,id,now=Date.now()){
 if(!id)return listHtml11(state,now)
 const c=find11(state,id)
 if(!c)return missingHtml11()
 const info=info11(c,now)
 if(info.status==='sealed')return sealedHtml11(info)
 const crisis=crisisBlock(crisisKinds11(state.history,now))
 if(info.status==='ready')return readyHtml11(info,crisis)
 return openedHtml11(info,read11(c,now),crisis)
}
function bind11(main,state,save,id){
 const draw=()=>{main.innerHTML=viewHtml11(state,id());bind11(main,state,save,id);window.scrollTo?.(0,0)}
 const msg=t=>{const m=main.querySelector('#capMsg');if(m)m.textContent=t}
 main.querySelector('#capForm')?.addEventListener('submit',async e=>{
  e.preventDefault()
  const r=create11(state,{text:main.querySelector('#capText').value,open:main.querySelector('#capDate').value})
  if(!r.ok){msg(ERR11[r.error]);return}
  await save()
  main.innerHTML=viewHtml11(state,'');bind11(main,state,save,id)
  const m=main.querySelector('#capMsg');if(m)m.textContent='A levél lezárva. A szövegét a nyitásig nem látod.'
  main.querySelector('#capText')?.focus({preventScroll:true})
 })
 main.querySelector('#capOpen')?.addEventListener('click',async e=>{
  if(!open11(state,e.currentTarget.dataset.open))return
  await save();draw()
  main.querySelector('h1')?.setAttribute('tabindex','-1');main.querySelector('h1')?.focus()
 })
 main.querySelector('#capRefl')?.addEventListener('submit',async e=>{
  e.preventDefault()
  const r=saveRefl11(state,id(),main.querySelector('#capReflText').value)
  if(!r.ok){msg(r.error==='long'?'Az önreflexió legfeljebb 2000 karakter lehet.':'A levél még nincs megnyitva.');return}
  await save();msg(r.cleared?'Az önreflexió törölve.':'Az önreflexió mentve.')
 })
 main.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',async()=>{
  if(!confirm(dlg('Véglegesen törlöd ezt a levelet? Ez nem vonható vissza. Törlöd?')))return
  if(del11(state,b.dataset.del)){await save();location.hash==='#capsule'?draw():location.hash='capsule'}
 }))
}
;(globalThis.psycheUse??={}).capsuleView=({main,state,save,hash})=>{
 const id=()=>decodeURIComponent((hash||location.hash).slice(1).split('/')[1]||'')
 main.innerHTML=viewHtml11(state,id())
 bind11(main,state,save,id)
}
