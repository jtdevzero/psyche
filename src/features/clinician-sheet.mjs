// 11.00 · „Vidd el a terapeutádhoz”: egyoldalas, nyomtatható / PDF-be menthető összefoglaló (#sheet). Lusta modul (dinamikus import az app.mjs-ből).
// Csak olvassa a meglévő adatot (state.history, state.goals, a mintázatszabályok); nem ír a profilba, a mentésformátum nem változik.
// Alapból semmi nincs kijelölve. A jegyzetek és a napló nem szerepelnek a lehetőségek között. Az „Amit szeretnék megbeszélni” mező csak a DOM-ban él:
// nem tárolódik (sem state, sem localStorage, sem sessionStorage), az oldal elhagyásakor törlődik.
// Krízisbiztonság: ha a profilban krízisjelzésű eredmény van, a támogatási blokk a lap tetején áll, nyomtatásban is (nem kapcsolható ki, a stíluslap sem rejti el). A lap nem ír le módszert,
// és tételszintű válaszot (pl. a PHQ-9 9. tétele) soha nem vesz fel: csak a skálaértékeket (r.d) és a mentett sávcímkét (r.h).
// Eltérő kérdőívek pontszámát nem hasonlítja össze, sávhatárt és pontozást nem módosít. Minden szöveg escape-elve kerül a lapra.
import {esc,localDayStr} from '../core/format.mjs'
import {pickLang} from '../core/i18n.mjs'
import {crisisKindsOfRow,crisisBlock,loadCrisisLang} from './crisis.mjs'
import {catalog as C} from '../../catalog.mjs'
export const SHEET_MAX_SCALES=5 // egy mérésnél legfeljebb ennyi skála kerül a lapra (a legmagasabb arányúak)
export const SHEET_FREE_MAX=600 // a szabad szöveg hossza; a lap egy oldalra fér
// számformátum a felület nyelvén (az angol és német nézeten tizedespont / -vessző a saját szokás szerint)
const sh11Num=n=>Number.isFinite(n)?n.toLocaleString({hu:'hu-HU',en:'en-GB',de:'de-DE'}[pickLang()]||'hu-HU',{maximumFractionDigits:2}):'–'
// A kérdőívenkénti legutóbbi mérés (az előzmény újabb elöl, de nem támaszkodunk a sorrendre), időrendben újabb elöl
export function latestRows(history,catalog=C){
 const best=new Map()
 for(const r of history||[]){
  if(!r||!catalog[r.id]||!Number.isFinite(r.time)||!r.d||typeof r.d!=='object')continue
  const b=best.get(r.id);if(!b||r.time>b.time)best.set(r.id,r)
 }
 return [...best.values()].sort((a,b)=>b.time-a.time)
}
const sh11Share=([,v,lo,hi])=>hi>lo?(v-lo)/(hi-lo):0
// A lapra kerülő skálák: az összpontszám, különben legfeljebb SHEET_MAX_SCALES skála a legmagasabb aránnyal; a többi csak darabszámként
export function sheetScales(d){
 const all=Object.entries(d||{}).filter(([,s])=>Array.isArray(s)&&Number.isFinite(s[1])&&Number.isFinite(s[2])&&Number.isFinite(s[3]))
 if(!all.length)return {shown:[],more:0}
 const total=all.find(([k])=>k==='total')
 if(total)return {shown:[total],more:all.length-1}
 const shown=all.length<=SHEET_MAX_SCALES?all:[...all].sort((a,b)=>sh11Share(b[1])-sh11Share(a[1])||String(a[1][0]).localeCompare(String(b[1][0]),'hu')).slice(0,SHEET_MAX_SCALES)
 return {shown,more:all.length-shown.length}
}
// A fordítás állapota a meglévő katalógus-sorból ({saját fordítás} → helyi fordítás nem validált; {nem validált} / saját fejlesztés → nem validált eszköz)
export function sheetValidity(id,catalog=C){
 const v=String(catalog[id]?.ver||'')
 return {local:/saját (magyar )?fordítás/i.test(v),unvalidated:/nem validált|saját fejlesztés/i.test(v)}
}
const sh11Band=r=>String(r.h||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()
// A kijelölhető elemek: mérések (kérdőívenként a legutóbbi), témák (a jelzett mintázatok), célok
// fired: a patterns50(history).fired listája ({r:{id,title,text},hits:[{test,label,used}],nT}); a mintaazonosító a szabály id-je
export function sheetOptions({history,goals,fired},catalog=C){
 return {
  rows:latestRows(history,catalog),
  themes:(fired||[]).filter(f=>f?.r?.id&&f.r.title).map(f=>({id:String(f.r.id),title:f.r.title,text:f.r.text||'',hits:f.hits||[],fired:f})),
  goals:(goals||[]).filter(g=>g&&typeof g.text==='string'&&g.text.trim()).map(g=>({key:String(g.time)+':'+String(g.id),...g}))
 }
}
// A lap modellje a kijelölésből. pick: {rows:Set<time>, themes:Set<id>, goals:Set<key>, free:string}
export function sheetModel({history,goals,fired,pick,now=Date.now()},catalog=C){
 const opt=sheetOptions({history,goals,fired},catalog)
 const rows=opt.rows.filter(r=>pick.rows?.has(r.time)).map(r=>{
  const {shown,more}=sheetScales(r.d)
  return {time:r.time,id:r.id,title:catalog[r.id].title,day:localDayStr(r.time),band:sh11Band(r),scales:shown.map(([key,[name,value,min,max]])=>({key,name:String(name),value,min,max})),more,...sheetValidity(r.id,catalog),kinds:crisisKindsOfRow(r)}
 })
 const themes=opt.themes.filter(t=>pick.themes?.has(t.id))
 const goalsOut=opt.goals.filter(g=>pick.goals?.has(g.key)).map(g=>({text:g.text.trim(),due:typeof g.due==='string'?g.due:'',done:!!g.done}))
 const latest=id=>latestRows(history,catalog).find(r=>r.id===id)
 // a kiválasztott téma mögötti mérések krízisjelzése is számít (a téma értéke a lapon látszik)
 const themeKinds=themes.flatMap(t=>[...new Set(t.hits.map(h=>h.test))].flatMap(id=>{const r=latest(id);return r?crisisKindsOfRow(r):[]}))
 const kinds=[...new Set([...rows.flatMap(r=>r.kinds),...themeKinds])]
 // a profil bármely sorának krízisjelzése: ez adja a blokkot (a kijelölt elemeké ennek része)
 const profileKinds=[...new Set((history||[]).flatMap(r=>crisisKindsOfRow(r)))]
 return {day:localDayStr(now),rows,themes,goals:goalsOut,free:String(pick.free||'').slice(0,SHEET_FREE_MAX).trim(),kinds,profileKinds,empty:!rows.length&&!themes.length&&!goalsOut.length&&!String(pick.free||'').trim()}
}
// ---- megjelenítés ----
const SHEET_T={
 title:'Vidd el a terapeutádhoz',
 intro:'Ebből egy egyoldalas összefoglalót készíthetsz, amit kinyomtathatsz vagy PDF-be menthetsz, és elvihetsz egy szakemberhez. Csak azt tartalmazza, amit itt kijelölsz; semmi nincs előre kipipálva.',
 privacy:'Az összefoglaló nem megy sehová: nem kerül a profilodba, a mentésbe és az internetre sem. A jegyzeteid és a naplód nem szerepelnek a lehetőségek között.',
 measures:'Legutóbbi mérések',themes:'Témák és mintázatok',goals:'Céljaim',discuss:'Amit szeretnék megbeszélni',
 noMeasures:'Még nincs mért eredményed. Az első kitöltés után itt jelölheted ki.',noThemes:'Még nem jelzett mintázatot egyik mérésed sem.',noGoals:'Még nincs célod.',
 discussHint:'Szabad szöveg, legfeljebb 600 karakter. Ez a mező csak ezen az oldalon él: nem kerül a profilodba és a mentésbe, és az oldal elhagyásakor törlődik.',
 print:'Nyomtatás / PDF',back:'← Riportközpont',preview:'Az összefoglaló előnézete',
 paperTitle:'Önismereti összefoglaló',
 disclaimer:'Önreflexiós eszközből készült, nem diagnózis; a PSYCHE nem klinikai eszköz.',
 empty:'Jelölj ki legalább egy elemet, vagy írj a megbeszélnivalóhoz, és itt megjelenik az összefoglaló.',
 themeNote:'Ezek jelzések, nem diagnózisok: a mérések ismétlődő mintáira hívják fel a figyelmet, és nem magyarázzák meg az okukat.',
 localTr:'A helyi fordítás nem validált.',unvalid:'Saját fejlesztésű vagy nem validált eszköz.',
 scaleNote:'Az eltérő kérdőívek pontszámai közvetlenül nem hasonlíthatók össze.',
 done:'(teljesítve)',tooLong:'Ez az összefoglaló valószínűleg hosszabb egy oldalnál. Vegyél ki néhány elemet, vagy rövidítsd a szöveget.'
}
export const SHEET_TEXT=SHEET_T
const sh11Due=d=>/^\d{4}-\d\d-\d\d$/.test(d)?d:''
export function paperHtml(m){
 if(m.empty)return `<p class="sheet11-empty">${esc(SHEET_T.empty)}</p>`
 const rows=m.rows.map(r=>`<li class="sheet11-row"><b>${esc(r.title)}</b> <small>${esc(r.day)}</small>${r.band?`<p class="sheet11-band">${esc(r.band)}</p>`:''}
  <ul class="sheet11-scales">${r.scales.map(s=>`<li><span>${esc(s.name)}</span> <strong>${esc(sh11Num(s.value))}</strong> <small>${esc(sh11Num(s.min))}–${esc(sh11Num(s.max))}</small></li>`).join('')}</ul>${r.more>0?`<small>+${r.more} skála</small>`:''}
  ${r.local?`<small class="sheet11-val">${esc(SHEET_T.localTr)}</small>`:r.unvalidated?`<small class="sheet11-val">${esc(SHEET_T.unvalid)}</small>`:''}</li>`).join('')
 const themes=m.themes.map(t=>`<li class="sheet11-theme"><b>${esc(t.title)}</b><p>${esc(t.text)}</p></li>`).join('')
 const goals=m.goals.map(g=>`<li>${esc(g.text)}${sh11Due(g.due)?` <small>${esc(g.due)}</small>`:''}${g.done?` <small>${esc(SHEET_T.done)}</small>`:''}</li>`).join('')
 return `${m.rows.length?`<section class="sheet11-sec" data-sec="measures"><h3>${esc(SHEET_T.measures)}</h3><ul class="sheet11-rows">${rows}</ul><p class="sheet11-small">${esc(SHEET_T.scaleNote)}</p></section>`:''}
 ${m.themes.length?`<section class="sheet11-sec" data-sec="themes"><h3>${esc(SHEET_T.themes)}</h3><p class="sheet11-small">${esc(SHEET_T.themeNote)}</p><ul>${themes}</ul></section>`:''}
 ${m.goals.length?`<section class="sheet11-sec" data-sec="goals"><h3>${esc(SHEET_T.goals)}</h3><ul>${goals}</ul></section>`:''}
 ${m.free?`<section class="sheet11-sec" data-sec="free"><h3>${esc(SHEET_T.discuss)}</h3><p class="sheet11-free"></p></section>`:''}`
}
const sh11Box=(name,value,label,sub='')=>`<label class="sheet11-opt"><input type="checkbox" data-pick="${name}" value="${esc(value)}"><span>${esc(label)}${sub?` <small>${esc(sub)}</small>`:''}</span></label>`
export function formHtml(opt){
 const sec=(cls,title,list,none)=>`<fieldset class="sheet11-set" data-set="${cls}"><legend>${esc(title)}</legend>${list.length?list.join(''):`<p>${esc(none)}</p>`}</fieldset>`
 return sec('measures',SHEET_T.measures,opt.rows.map(r=>sh11Box('rows',r.time,C[r.id].title,localDayStr(r.time))),SHEET_T.noMeasures)+
  sec('themes',SHEET_T.themes,opt.themes.map(t=>sh11Box('themes',t.id,t.title)),SHEET_T.noThemes)+
  sec('goals',SHEET_T.goals,opt.goals.map(g=>sh11Box('goals',g.key,g.text,g.done?SHEET_T.done:'')),SHEET_T.noGoals)
}
// A teljes nézet. ctx: {main,state,fired} – a fired a patterns50(state.history).fired (az app.mjs adja, hogy a modul ne húzzon be újabb függőséget)
export async function sheetView({main,state,fired=[],now=Date.now()}){
 await loadCrisisLang()
 const history=state.history||[],goals=state.goals||[]
 const opt=sheetOptions({history,goals,fired})
 main.innerHTML=`<div class="sheet11" id="sheet11">
 <div id="sheetCrisis"></div>
 <section class="sheet11-edit no-print"><a class="tag" href="#reports">${esc(SHEET_T.back)}</a>
 <h1>${esc(SHEET_T.title)}</h1><p>${esc(SHEET_T.intro)}</p><p>${esc(SHEET_T.privacy)}</p>
 <form id="sheetForm" autocomplete="off">${formHtml(opt)}
 <div class="sheet11-set"><label for="sheetFree"><b>${esc(SHEET_T.discuss)}</b></label><p id="sheetFreeHint">${esc(SHEET_T.discussHint)}</p>
 <textarea id="sheetFree" rows="4" maxlength="${SHEET_FREE_MAX}" aria-describedby="sheetFreeHint" autocomplete="off" spellcheck="true"></textarea></div></form>
 <p id="sheetFit" role="status" class="sheet11-fit"></p>
 <div class="tools"><button type="button" class="btn" id="sheetPrint">${esc(SHEET_T.print)}</button></div></section>
 <article class="sheet11-paper" id="sheetPaper" aria-label="${esc(SHEET_T.preview)}">
 <div class="sheet11-head"><h2>${esc(SHEET_T.paperTitle)}</h2><p class="sheet11-date"><time id="sheetDay"></time></p><p class="sheet11-disc">${esc(SHEET_T.disclaimer)}</p></div>
 <div id="sheetBody"></div></article></div>`
 const pick={rows:new Set(),themes:new Set(),goals:new Set(),free:''}
 const el=id=>main.querySelector('#'+id)
 function draw(){
  const m=sheetModel({history,goals,fired,pick,now})
  // a támogatási blokk a lap tetején áll, és nyomtatásban is megmarad: a profil bármely krízisjelzésénél megjelenik (mint a többi eredménynézeten), nem kapcsolható ki
  el('sheetCrisis').innerHTML=crisisBlock(m.profileKinds)
  el('sheetDay').textContent=m.day;el('sheetDay').dateTime=m.day
  el('sheetBody').innerHTML=paperHtml(m)
  const f=el('sheetBody').querySelector('.sheet11-free');if(f)f.textContent=m.free // a szabad szöveg csak textContent-ként kerül a DOM-ba
  const paper=el('sheetPaper'),fit=el('sheetFit')
  // egy A4 oldal tartalmi magassága 273 mm ≈ 1032 px, ha a lap szélessége a nyomtatási (186 mm ≈ 703 px) közelében van
  fit.textContent=paper.clientWidth>=640&&paper.scrollHeight>1032?SHEET_T.tooLong:''
  el('sheetPrint').disabled=m.empty
 }
 el('sheetForm').addEventListener('change',e=>{
  const b=e.target.closest('input[data-pick]');if(!b)return
  const set=pick[b.dataset.pick],v=b.dataset.pick==='rows'?Number(b.value):b.value
  b.checked?set.add(v):set.delete(v);draw()
 })
 el('sheetFree').addEventListener('input',e=>{pick.free=e.target.value;draw()})
 el('sheetForm').addEventListener('submit',e=>e.preventDefault())
 el('sheetPrint').addEventListener('click',()=>window.print())
 draw()
}
