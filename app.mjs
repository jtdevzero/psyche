import {gateway9,render9} from './studio9.mjs'
import {content8} from './depth8.mjs'
import {nav7} from './model7.mjs'
import {view7,applyTheme7,theme7} from './views7.mjs'
import {clusters,portrait6,wheelSummary6,bindMap6,scaleMap6,hero6,responseStyle6} from './atlas6.mjs'
import {practice6} from './practice6.mjs'
import {studio50,patterns50} from './studio.mjs'
import {scenarioPrompt,scaleTerms,scoreFold,bookFold,readingHooks,readPage} from './reading-ui.mjs'
import {connectStore} from './storage.mjs'
import {lifeViews,localDay,surveyRows} from './life.mjs'
import {art,navIcon} from './visual.mjs'
import {trendPanels} from './src/ui/result-board.mjs'
import {overviewRow,changeBoard,ysqHighChange,recommendation,recommendationCard,compareRows,changeSentence,CHANGE_NOTE} from './src/features/result-extras.mjs'
import {cardFamilies,otherRadarTests,familyFor,familyHtml,profileCard} from './src/features/profile-card.mjs'
import {comparablePoints,seriesFigure,weeklyCheckins,checkinKey,checkinValue} from './src/features/series.mjs'
import {dueReminders,remindersHtml,remindersPage,reminderPrefs,setReminderPrefs,snooze,checkinForm} from './src/features/reminders.mjs'
import {auditPage} from './src/features/audit-page.mjs'
import {auditPublic} from './src/generated/audit-public.mjs'
import {seal,unpack,mergeProfile,migrate7} from './backup.mjs'
import {crisisKinds,crisisKindsOfRow,crisisBlock} from './src/features/crisis.mjs'
import {tests} from './engine.mjs'
import {therapistView} from './src/features/therapist.mjs'
import {ensureTest,i18nLang} from './loader.mjs'
import {startDomTranslation} from './src/core/i18n-dom.mjs'
import {setChapterLang,getChapter} from './src/features/chapter.mjs'
import {catalog as C} from './catalog.mjs'
const $=s=>document.querySelector(s), main=$('main'),statusLine=$('#status')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const clean=x=>esc(String(x||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&'))
const stamp=t=>new Date(t).toLocaleString('hu-HU',{dateStyle:'medium',timeStyle:'short'})
const ids=Object.keys(C),empty=()=>({drafts:{},history:[],notes:[],goals:[],favorites:[]})
let state=empty(),db,query='',category='',short=false
function failed(){db=null;statusLine.textContent='Átmeneti mód · Frissítés előtt exportáld az adataidat'}
const slotArg=new URLSearchParams(location.search).get('profile')
const slot=/^[2-5]$/.test(slotArg)?slotArg:'1'
let temporary=new URLSearchParams(location.search).has('private'),pendingWrites=0,stale=false,locked=false,idleTimer
function notice(msg){
 const bar=$('#notice')
 bar.textContent=msg;bar.hidden=!msg
}
function lockNow(){
 if(!db?.encrypted||locked)return
 locked=true;main.replaceChildren()
 db.flush().then(()=>location.reload())
}
function idle(){
 clearTimeout(idleTimer)
 if(db?.encrypted)idleTimer=setTimeout(lockNow,5*60000)
}
for(const ev of ['pointerdown','keydown','input'])document.addEventListener(ev,idle)
window.addEventListener('beforeunload',e=>{if(pendingWrites){e.preventDefault();e.returnValue=''}})
async function open(){
 if(temporary){notice('Privát mód · Frissítéskor az adatok eltűnnek.');statusLine.textContent='Privát mód';route();return}
 try{
  db=await connectStore(msg=>{stale=true;notice(msg);main.inert=true},slot)
  if(db.encrypted){
   locked=true
   panel('<h2>Zárolt profil · '+slot+'</h2><form id="unlock"><label>Helyi jelszó<input id="secret" type="password" autocomplete="current-password" required></label><button class="btn">Feloldás</button><p role="status" id="wrong"></p></form><a href="?private=1#center">Privát munkamenet →</a><p>Másik profil · '+[1,2,3,4,5].filter(i=>i!=slot).map(i=>'<a class="tag" href="?profile='+i+'#settings">'+i+'</a>').join(' ')+' </p>')
   $('#unlock').onsubmit=async e=>{
    e.preventDefault()
    try{state=migrate7(await db.unlock($('#secret').value));locked=false;idle();route()}
    catch{$('#wrong').textContent='Nem sikerült a feloldás. Ellenőrizd a jelszót.'}
   };return
  }
  state=migrate7(db.read())
  state.goals??=[];state.favorites??=[]
  statusLine.textContent='Helyi mentés · '+slot+'. profil'
 }catch{failed();notice('A helyi tár nem érhető el. Az új adatokat exportáld a lap bezárása előtt.')}
 route()
}
async function save(data=state,password){
 if(!db||stale||temporary||locked)return false
 pendingWrites++
 try{await db.write(data,password);statusLine.textContent=db.encrypted?'Titkosítva mentve':'Helyben mentve';return true}
 catch{if(!stale)notice('A mentés nem sikerült. Exportáld az adataidat frissítés előtt.');return false}
 finally{pendingWrites--}
}
function privacy(){
 if(temporary)return '<a href="./#today" class="btn">Privát mód befejezése</a>'
 return `<section class="taskBox"><h3>Helyi profil · ${slot}</h3><div class="tools">${[1,2,3,4,5].map(i=>`<a class="${i==slot?'btn':'tag'}" href="?${i===1?'':'profile='+i}#today">${i}. profil</a>`).join('')}</div><p>Az 1. profil az eredeti adataidat tartalmazza. A többi külön helyi tárat használ. Közös eszközön minden profilt külön zárolj.</p><h3>Helyi védelem</h3>
 ${db?.encrypted?'<p>A profil jelszóval védett. Öt perc inaktivitás után automatikusan zároljuk.</p><button id="nowLock">Zárolás</button><button id="unseal">Titkosítás kikapcsolása</button>':'<p>A helyi profil jelenleg titkosítatlan. A zároláshoz legalább 12 karakteres jelszó kell. Ha elfelejted, nincs jelszó-visszaállítás. Előtte tölts le egy ellenőrzött mentést.</p><label>Új helyi jelszó<input type="password" id="localKey" autocomplete="new-password"></label><label>Jelszó ismét<input type="password" id="localAgain" autocomplete="new-password"></label><button id="protect">Profil titkosítása</button>'}
 <p id="protection" role="status"></p><a class="tag" href="?private=1#center">Üres privát munkamenet →</a>
 <p>A privát munkamenet bezárásakor az új adatok elvesznek. A böngésző előzményeit és a letöltött fájlokat a funkció nem törli.</p></section>`
}
function privacyEvents(){
 if(temporary){$('#inspect').disabled=true;$('#erase').disabled=true;return}
 if($('#nowLock'))$('#nowLock').onclick=lockNow
 const action=$('#protect')||$('#unseal')
 action.onclick=async()=>{
  const key=$('#localKey')?.value||''
  if(db?.encrypted){if(!confirm('A helyi adatok újra titkosítatlanul lesznek tárolva. Folytatod?'))return}
  else if(key.length<12||key!==$('#localAgain').value){$('#protection').textContent='Két azonos, legalább 12 karakteres jelszót adj meg.';return}
  document.body.inert=true
  if(await save(state,key)){rememberHub(null);location.reload()}
  else{document.body.inert=false;$('#protection').textContent='A váltás sikertelen.'}
 }
}
const paths=[
 ['Hogy vagyok most?','Jóllét, stressz és feltöltődés',['who5','pss','brs']],
 ['Mi mozgat?','Személyiség, értékek és célok',['bf','pvq','grit']],
 ['Hogyan kapcsolódom?','Kötődés, közelség és szükségletek',['ecr','ucla','bpns']],
 ['Mit jelez a testem?','Testérzetek, alvás és figyelem',['maia2','sci','maas']]
]
function card(id){
 const m=C[id],d=state.drafts[id]
 return `<a class="card" href="#info/${id}">${art(13*(ids.indexOf(id)+1)+clusters.findIndex(c=>c[2].includes(id)))}<span class="tag">${esc(m.cat)}</span><h3>${esc(m.title)}</h3><p>${clean(m.what)}</p><div class="row"><small>${m.count} kérdés · ${m.min} perc</small>${d?Object.keys(d.a).length+' megválaszolva':state.history.some(x=>x.id===id)?'Ismétlés':'Megnézem'} →</div></a>`
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
let tabFilter='all',sortBy='default'
function started(id){return answered(id)||state.drafts[id]?.flags?.length||0}
function flagLabel(d,n){return d.flags?.includes(n)?'⚑ Megjelölve':'⚐ Megjelölés'}
function toggleFlag(d,n){
 const set=new Set(d.flags||[])
 if(set.has(n))set.delete(n);else set.add(n)
 d.flags=[...set].sort((a,b)=>a-b)
 d.updated=Date.now();save()
}
const reviewFilters=new WeakMap()
function review(id,mode){
 const t=tests[id],d=state.drafts[id]
 if(!d){location.replace('#info/'+id);return}
 const tabs=[['flag','Jelöltek',x=>d.flags?.includes(x.n)],['gap','Üresek',x=>d.a[x.n]==null],['done','Kitöltöttek',x=>d.a[x.n]!=null],['all','Mind',()=>true]]
 let current=tabs.some(x=>x[0]===mode)?mode:d.flags?.length?'flag':'gap'
 const sections=[...new Set(t.items.map(x=>x.sec))]
 panel(`<div class="row"><a class="tag" href="#test/${id}">← Kitöltés</a><a class="tag" href="#preview/${id}">${answered(id)===t.items.length?'Eredmény':'Részeredmény'} →</a></div>
 <h2>Válaszok áttekintése</h2><p>${esc(C[id].title)} · ${answered(id)} / ${t.items.length} válasz</p>
 <div id="reviewTabs" class="tools"></div>
 <div class="tools"><input type="search" aria-label="Kérdés keresése" placeholder="Kérdésszám vagy szöveg">
 ${sections.length>1?`<select id="sectionPick" aria-label="Kérdéscsoport"><option value="">Minden csoport</option>${sections.map((s,i)=>`<option value="${i}">${clean(s.title)||'Csoport '+(i+1)}</option>`).join('')}</select>`:''}</div>
 <div class="row"><small id="matchesReview" role="status"></small><button id="reviewClear">Szűrők törlése</button></div><div id="reviewRows"></div>`)
 const stored=reviewFilters.get(d)
 if(stored&&mode){$('main input').value=stored.text;if($('#sectionPick'))$('#sectionPick').value=stored.section}
 $('#reviewClear').onclick=()=>{$('main input').value='';if($('#sectionPick'))$('#sectionPick').value='';current='all';render()}
 function render(){
  const q=norm($('main input').value.trim()),section=$('#sectionPick')?.value||''
  reviewFilters.set(d,{text:$('main input').value,section})
  const matches=t.items.filter(x=>tabs.find(z=>z[0]===current)[2](x)&&(!section||x.sec===sections[+section])&&(/^\d+$/.test(q)?x.n===+q:norm(x.t.replace(/<[^>]+>/g,' ')).includes(q)))
  $('#reviewTabs').innerHTML=tabs.map(([key,title,check])=>`<button data-tab="${key}" aria-pressed="${current===key}">${title} · ${t.items.filter(check).length}</button>`).join('')
  $('#matchesReview').textContent=matches.length?matches.length+' kérdés':'Ebben a nézetben nincs kérdés.'
  $('#reviewRows').innerHTML=matches.map(x=>{
   const choice=t.options(x)[d.a[x.n]]
   return `<article class="reviewrow"><div class="row"><small>${x.n}. kérdés</small><button data-flag="${x.n}" aria-pressed="${!!d.flags?.includes(x.n)}">${flagLabel(d,x.n)}</button></div><p>${clean(x.t)}</p>
   <div class="row"><b>${choice?clean(choice.l):'Még üres'}</b><button data-open="${x.n}">${choice?'Módosítás':'Válaszolok'} →</button></div></article>`
  }).join('')
 }
 $('#reviewTabs').onclick=e=>{if(e.target.dataset.tab){current=e.target.dataset.tab;render()}}
 $('main input').oninput=render
 if($('#sectionPick'))$('#sectionPick').onchange=render
 $('#reviewRows').onclick=e=>{
  const {flag,open}=e.target.dataset
  if(flag){toggleFlag(d,+flag);render()}
  if(open){d.pos=+open-1;d.updated=Date.now();save();location.replace('#test/'+id+'/review/'+current)}
 }
 render()
}
function answered(id){return Object.keys(state.drafts[id]?.a||{}).length}
function bookmark(id){
 return `<button class="star" data-star="${id}" aria-label="Kedvenc · ${esc(C[id].title)}" aria-pressed="${state.favorites.includes(id)}">${state.favorites.includes(id)?'★':'☆'}</button>`
}
function updateStar(b){
 const id=b.dataset.star,active=state.favorites.includes(id)
 state.favorites=active?state.favorites.filter(k=>k!==id):[...state.favorites,id]
 save()
 b.textContent=active?'☆':'★';b.setAttribute('aria-pressed',String(!active))
 if($('#list'))filter()
}
function filters(){
 return [['all','Mind',ids.length],['star','Kedvencek',state.favorites.length],['draft','Folyamatban',ids.filter(started).length],['fresh','Kitöltésre vár',ids.filter(k=>!latest(k)&&!started(k)).length],['done','Kitöltve',ids.filter(k=>latest(k)).length]]
}
function filter(limit=9){
 if(!Number.isInteger(limit))limit=9
 const found=ids.filter(id=>{
  const m=C[id],hit=tabFilter==='all'||(tabFilter==='star'&&state.favorites.includes(id))||(tabFilter==='draft'&&started(id))||(tabFilter==='fresh'&&!latest(id)&&!started(id))||(tabFilter==='done'&&latest(id))
  return hit&&(!category||m.cat===category)&&(!short||m.min<=5)&&norm([id,m.title,m.cat,m.what,m.n].join(' ')).includes(norm(query.trim()))
 })
 if(sortBy==='time')found.sort((a,b)=>C[a].min-C[b].min)
 if(sortBy==='name')found.sort((a,b)=>C[a].title.localeCompare(C[b].title,'hu'))
 if(sortBy==='recent')found.sort((a,b)=>Math.max(state.drafts[b]?.updated||0,latest(b)?.time||0)-Math.max(state.drafts[a]?.updated||0,latest(a)?.time||0))
 $('#count').textContent=found.length+' / '+ids.length+' teszt'
 $('#statusBar').innerHTML=filters().map(([key,title,n])=>`<button data-status="${key}" aria-pressed="${key===tabFilter}">${title} <small>${n}</small></button>`).join('')
 $('#list').innerHTML=found.slice(0,limit).map(id=>`<div class="tile">${card(id)}${bookmark(id)}</div>`).join('')||'<p>Nincs találat. Válassz másik szűrőt vagy jelölj meg egy tesztet a csillaggal.</p>'
 $('#moreCards')?.remove()
 if(found.length>limit){
  $('#list').insertAdjacentHTML('afterend','<button id="moreCards">További tesztek · '+limit+' / '+found.length+'</button>')
  $('#moreCards').onclick=()=>{filter(limit+9);$('#list').children[limit]?.querySelector('a')?.focus()}
 }
}
function pairView(id){
 const available=ids.filter(k=>state.history.filter(r=>r.id===k).length>1)
 if(!available.length){panel('<h2>Mérések összehasonlítása</h2><p>Ugyanazt a kérdőívet legalább kétszer kell kitöltened. A korábbi mérésed megmarad.</p><a class="btn" href="#history">Eredményeim</a>');return}
 if(!available.includes(id))id=available[0]
 const list=state.history.filter(r=>r.id===id)
 const options=list.map((r,j)=>`<option value="${j}">${list.length-j}. mérés · ${stamp(r.time)}</option>`).join('')
 panel(`<span class="tag">ÖSSZEHASONLÍTÁS</span><h2>${esc(C[id].title)}</h2>
 <div class="pairFields"><label>Kérdőív<select id="pairTest">${available.map(k=>`<option value="${k}" ${k===id?'selected':''}>${esc(C[k].title)}</option>`).join('')}</select></label><label>Első mérés<select id="first">${options}</select></label><label>Második mérés<select id="second">${options}</select></label></div>
 <div id="differences" aria-live="polite"></div><p>A változás az adott skála pontjaiban értendő. Önmagában nem bizonyít javulást vagy romlást. Csak azonos kérdőív, azonos skála és azonos pontozási verzió vethető össze.</p><div class="tools"><button id="pairPrint">Nyomtatás / PDF</button><a href="#history">Eredményeim</a></div>`)
 $('#pairTest').onchange=e=>location.hash='compare/'+e.target.value
 $('#first').value='1'
 function draw(){
  const a=list[+$('#first').value],b=list[+$('#second').value]
  const cmp=a===b?null:compareRows(a,b)
  $('#pairPrint').disabled=a===b||!cmp.ok.length
  $('#differences').innerHTML=a===b?'<p>Válassz két különböző mérést.</p>':`<p>${stamp(a.time)} → ${stamp(b.time)}</p>`+(!cmp.ok.length?`<p>${!cmp.sameRevision?'A két mérés pontozási verziója eltér, ezért nem vethető össze.':'Nincs közös skála.'}</p>`:'')+changeBoard(a,b,dateOnly)+ysqHighChange(a,b)
 }
 $('#first').onchange=$('#second').onchange=draw;draw()
 $('#pairPrint').onclick=()=>window.print()
}
function imagoPreview(t,a){
 const ranked=t.items.filter(i=>a[i.n]!=null).map(i=>({i,v:t.options(i)[a[i.n]].v})).sort((x,y)=>y.v-x.v)
 if(!ranked.length)return ''
 return '<h3>Az eddigi legerősebb jelölések</h3><p>Az egyes válaszaid intenzitása 0–3 között. Az azonos értékek sorrendje a kérdések sorrendjét követi.</p>'+['NEED','POS','NEG','WND'].map(k=>{
 const list=ranked.filter(x=>x.i.s===k&&x.v>0).slice(0,5)
 return list.length?`<h3>${({NEED:'Szükségletek',POS:'Pozitív tulajdonságok',NEG:'Negatív tulajdonságok',WND:'Sérelmek'})[k]}</h3>`+list.map(x=>`<div class="partialrow"><b>${x.v} / 3</b> · ${clean(x.i.t)}</div>`).join(''):''
 }).join('')
}
import {guide} from './guide.mjs'
let start7=matchMedia('(prefers-color-scheme: dark)').matches?'obsidian':'porcelain'
try{start7=localStorage.getItem('psyche-theme7')||({true:'obsidian',false:'porcelain'})[localStorage.getItem('psyche-mode')]||start7}catch{}
applyTheme7(start7)
document.documentElement.lang=i18nLang
await setChapterLang(i18nLang)
startDomTranslation(i18nLang,document.body)
$('#mode').onclick=()=>{
 const order=['porcelain','obsidian','aurora']
 theme7(order[(order.indexOf(document.body.dataset.theme)+1)%3])
 if(location.hash==='#themes')route()
}
function versionNote(m){
 const flags=[]
 if(/saját fordítás/i.test(m.ver))flags.push('Saját fordítás')
 if(/még nem ellenőrzött/i.test(m.ver))flags.push('Tételes ellenőrzés szükséges')
 if(/nincs dokumentálva/i.test(m.ver))flags.push('Hiányzó tételforrás')
 return flags.length?'<p class="flag">'+flags.join(' · ')+'</p>':''
}
function comparison(r,k){
 const [name,v,lo,hi]=r.d[k]
 const series=state.history.filter(x=>x.id===r.id&&x.time<r.time&&x.d[k]?.[0]===name&&x.d[k]?.[2]===lo&&x.d[k]?.[3]===hi).slice(0,11)
 const values=series.map(x=>x.d[k][1]).sort((a,b)=>a-b)
 const mid=values.length>>1
 const median=values.length%2?values[mid]:(values[mid-1]+values[mid])/2
 const msg=values.length>=2?`A megelőző ${values.length} mérés mediánja ${fmt(median)} pont volt. A mostani érték ${v===median?'ezzel megegyezik':fmt(Math.abs(v-median))+' ponttal '+(v>median?'magasabb':'alacsonyabb')}. A korábbi értékek tartománya ${fmt(values[0])}–${fmt(values.at(-1))} pont.`:'Két korábbi mérés után a saját előző értékeid középértékét is láthatod itt.'
 return `<section class="context"><span class="tag">SAJÁT VISZONYÍTÁSI PONT</span><h3>${clean(name)}</h3><p>${msg}</p>
 <p>${clean(C[r.id].period)} Gondolj egy konkrét helyzetre, amelyben a válaszaid különösen jellemzőek voltak rád, majd keress egy ellenpéldát.</p></section>`
}
function journalGuide(id){
 return `<section class="questions"><h3>Gondold tovább</h3><p>Válassz egy kérdést a naplózáshoz.</p>${guide[id].map((q,i)=>`<a href="#notes/${id}/${i}"><strong>0${i+1}</strong><span>${clean(q)}</span> ↗</a>`).join('')}</section>`
}
function home(){
 main.innerHTML=`<div class="row"><h1>Felfedezés</h1><a href="#center" class="btn">Ajánlj tesztet →</a></div>
 <div class="tools"><a class="tag" href="#library">Tudástár</a><a class="tag" href="#exercise">20 gyakorlat</a><a class="tag" href="#map">Témakörök</a></div><div class="row" id="shelf"><h2>Tesztkönyvtár</h2><small id="count"></small></div>
 <div id="statusBar" class="tools"></div><div class="tools"><input type="search" aria-label="Keresés" placeholder="Keresés témára vagy tesztre…" value="${esc(query)}">
 <select aria-label="Témakör"><option value="">Minden témakör</option>${[...new Set(ids.map(id=>C[id].cat))].map(x=>'<option '+(x===category?'selected':'')+'>'+esc(x)+'</option>').join('')}</select>
 <select id="sortBy" aria-label="Rendezés"><option value="default">Alap sorrend</option><option value="time">Legrövidebb elöl</option><option value="recent">Legutóbbi elöl</option><option value="name">Név szerint</option></select><button aria-pressed="${short}" class="${short?'chosen':''}" id="quick">Legfeljebb 5 perc</button><button id="clear">Alaphelyzet</button></div><div class="grid" id="list"></div>`
 $('input').oninput=e=>{query=e.target.value;filter()}
 $('select').onchange=e=>{category=e.target.value;filter()}

 $('#sortBy').value=sortBy
 $('#sortBy').onchange=e=>{sortBy=e.target.value;filter()}
 $('#statusBar').onclick=e=>{const b=e.target.closest('button');if(b){tabFilter=b.dataset.status;filter()}}
 $('#list').onclick=e=>{const b=e.target.closest('[data-star]');if(b)updateStar(b)}
 $('#quick').onclick=e=>{short=!short;e.target.setAttribute('aria-pressed',String(short));e.target.classList.toggle('chosen',short);filter()}
 $('#clear').onclick=()=>{query=category='';short=false;sortBy='default';tabFilter='all';home();$('#shelf').scrollIntoView()}
 filter()
}
function panel(html){main.innerHTML='<section class="panel">'+html+'</section>'}
function info(id){
 const m=C[id],d=state.drafts[id],t=tests[id]
 panel(`<div class="row"><a class="tag" href="#home">← Tesztkönyvtár</a>${bookmark(id)}</div><h2>${esc(m.title)}</h2>
 <a class="readChip" href="#read/${id}">Pszichológiai háttér és példák ↗</a><small>${m.count} kérdés · kb. ${m.min} perc</small><p>${clean(m.what)}</p>${versionNote(m)}${sourceNote(id)}<p>${clean(m.who)} ${clean(m.period)}</p>
 <p>${clean(t.header?.intro)}</p><div class="warn">${clean(m.limit)}<br>Mire nem alkalmas? ${clean(m.notFor)}</div>
 <details><summary>Forrás és változat</summary>${clean(m.ver)}</details>
 <a class="btn" href="#test/${id}">${d?'Folytatás · '+Object.keys(d.a).length+' / '+m.count:'Kezdés'} →</a>
 ${d?'<button id="reset">Újrakezdés</button>':''}`)
 $('[data-star]').onclick=e=>updateStar(e.currentTarget)
 if(d)$('#reset').onclick=()=>{if(confirm('Törlöd a félbehagyott válaszokat?')){delete state.drafts[id];save();info(id)}}
}
import {partial} from './partial.mjs'
let automatic=true,delay4=180,undo4=null
const timings=new Map()
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||!document.body.classList.contains('focus4')||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
 if(/^[1-9]$/.test(e.key))main.querySelectorAll('[data-opt]')[+e.key-1]?.click()
 if(e.key==='Backspace'){e.preventDefault();$('#undo4')?.click()}
})
try{automatic=localStorage.getItem('psyche-auto')!=='off'}catch{}
function previewNote(id,sum){
 const reasons={pvq:'Az érték a már megválaszolt tételek átlagához viszonyított különbség. Minden új válasz módosíthatja.',kotodes:'Az első két tengely válaszainak átlagát 0–100 közé alakítjuk. A többi rész nem módosítja ezt a két számot.',tfeq:'Az eddigi válaszok skálánkénti átlaga 0–100 közé átszámítva.',pulse:'A jóllét négyszeres összeg, a kiégés átlag, a többi skála összeg.',kolbe:'A megválaszolt tételek átlaga az 1–10-es skálára átszámítva.',who5:'A már megadott válaszok pontösszege négyszeres szorzóval.',lotr:'Csak a pontozott állítások kerülnek az összegbe.',phq9:'Az első kilenc kérdés pontösszege. A kiegészítő kérdés nem növeli a pontszámot.'}
 const average=['ecr','smi','des','gott','brs','maas','bas','bscs','maia2','ysq','sisses','las','tki','grit','uwes','scs','obgy','bpns','cbi'].includes(id)
 return '<p>'+(reasons[id]||(average?'A megválaszolt tételek átlaga skálánként.':'A már megszerzett pontok összege skálánként.'))+'</p>'
}
function completedPreview(){
 const [,id]=location.hash.split('/')
 const d=state.drafts[id],t=tests[id]
 if(!location.hash.startsWith('#preview/')||!d||!t||t.items.some(i=>d.a[i.n]==null))return null
 return {id,...t.evaluate(Object.fromEntries(t.items.map(i=>[i.n,t.options(i)[d.a[i.n]].v])))}
}
function previewTest(id){
 const t=tests[id],d=state.drafts[id]
 if(!d){location.replace('#info/'+id);return}
 const {answers,groups,counts,sum}=partial(t,d.a),left=t.items.length-answers.length
 const full=left===0?t.evaluate(Object.fromEntries(t.items.map(i=>[i.n,t.options(i)[d.a[i.n]].v]))):null
 const risk=id==='phq9'&&d.a[9]>0
 panel(`<div class="readHead"><div class="readTop"><a href="#test/${id}">← Kérdések</a><a href="#review/${id}">Áttekintés · ${d.flags?.length||0} jelölt ↗</a></div>
 <div class="readHeadRow"><div><small>${esc(C[id].title)}</small><h2>${full?'Eredmény áttekintése':'Részeredmény'}</h2>
 <p>${answers.length} / ${t.items.length} válasz${left?' · '+left+' van hátra':''}</p></div>
 <svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="38" fill="none" stroke="#ffffff30" stroke-width="6"/><circle cx="45" cy="45" r="38" fill="none" stroke="#9ce6cf" pathLength="100" stroke-width="6" stroke-linecap="round" stroke-dasharray="${answers.length*100/t.items.length} 100" transform="rotate(-90 45 45)"/><text x="45" y="51" fill="#fff" text-anchor="middle" font-weight="700" font-size="17">${answers.length>0&&answers.length*100<t.items.length?'&lt;1':Math.floor(answers.length*100/t.items.length)}%</text></svg></div>
 ${!full?'<button id="resume" class="btn">Folytatás az első üres kérdéstől →</button>':''}</div>
 ${crisisBlock(crisisKinds(id,{answers:d.a,total:full?full.d.total[1]:NaN}))}
 ${responseStyle6(t,d.a)}
 ${full?`<p>${clean(full.h)}</p><p>Mentés után a pontszámok az előzményekbe kerülnek, a tételes válaszokat és a jelöléseket töröljük.</p>${id==='imago'?'<label class="savePortrait"><input type="checkbox" id="keepPortrait"> A három Imágó-rangsor szövegét is megőrzöm a profilomban és a teljes mentésben. Enélkül később csak az összegzés és a kiemelt szükségletek pontjai maradnak meg.</label>':''}${id==='kotodes'?'<label class="savePortrait"><input type="checkbox" id="saveAttachment"> Megőrzöm a részletes kötődési mutatókat és a kapcsolati helyzetek jelzéseit a profilban és a teljes mentésben. Ezek szükségesek a fejlesztési terv későbbi megnyitásához. Enélkül csak a két fő pontszám és a stílus marad meg.</label>':''}<button class="btn" id="finish">Eredmény mentése és megnyitása</button>`:`<small>Az előnézet nem kerül a mérési előzményekbe.</small>`}
 ${full?Object.entries(full.d).map(([key,final])=>scoreFold(id,{key,name:final[0],value:final[1]},{final})).join(''):
 id==='imago'&&answers.length?imagoPreview(t,d.a):groups.length?`<div class="partialIntro"><h3>Eddigi skálaértékek</h3><p>A sáv a kitöltöttséget jelzi. A pontszám még változhat.</p></div>
 <div class="foldgrid10">${groups.map(g=>scoreFold(id,g,{t,draft:d})).join('')}</div><details class="chapter"><summary>Hogyan számolunk?</summary>${previewNote(id,sum)}<p>A lehetséges tartomány azt mutatja, meddig változhat az érték a hiányzó válaszokkal.</p></details>`:
 `<p>${answers.length?'A megválaszolt tételek még nem adnak külön skálaértéket. Az alábbi számok a kiválasztott válaszok gyakoriságát mutatják.':'Az első válasz után itt követheted az eredményed.'}</p>`}
 ${id!=='ysq'?bookFold(id):'<a class="readChip" href="#read/ysq/ed">Mind a 19 séma →</a>'}
 ${counts.length?`<details ${!groups.length&&!full?'open':''}><summary>Válaszok eloszlása</summary>${counts.map(([label,n])=>`<div class="scoreline"><span>${clean(label)}</span><strong>${n} ×</strong></div>`).join('')}</details>
 <details><summary>Válaszok átnézése és módosítása</summary>${answers.map(x=>`<button class="reviewitem" data-edit="${x.n}">${x.n}. ${clean(x.text)}<br><span class="tag">${clean(x.label)} · Módosítás</span></button>`).join('')}</details>`:''}
 <p>${clean(C[id].limit)}</p><a class="tag" href="#test/${id}">← Vissza a kitöltéshez</a>`)
 const back=pos=>{d.pos=pos;save();location.hash='test/'+id}
 if(left)$('#resume').onclick=()=>back(t.items.findIndex(i=>d.a[i.n]==null))
 main.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>back(+b.dataset.edit-1))
 if(full)$('#finish').onclick=e=>{
  e.currentTarget.disabled=true
  const time=Date.now()
  undo4=null;state.history.unshift({...(id==='kotodes'&&$('#saveAttachment')?.checked?{detail:full.detail}:{}),...(id==='imago'&&$('#keepPortrait')?.checked?{x:full.x}:{}),...(id==='ysq'&&full.ext?{ext:full.ext}:{}),time,id,h:full.h,d:full.d,safety:risk,revision:1})
  delete state.drafts[id];save();location.replace('#result/'+time)
 }
}
const liveTests=new Set()
function livePanel(t,d){
 const {groups,answers}=partial(t,d.a)
 if(!answers.length)return 'Az első válasz után frissül. Az előnézet befolyásolhatja a további válaszaidat.'
 const recent=groups.filter(g=>g.n<g.total).sort((a,b)=>b.n/b.total-a.n/a.total)
 const completed=groups.filter(g=>g.n===g.total)
 const rows=[...recent,...completed.reverse()].slice(0,3)
 if(!rows.length)return (t.id==='imago'?imagoPreview(t,d.a):'Nincs még pontozható válasz.')+bookFold(t.id)
 return rows.map(g=>scoreFold(t.id,g,{t,draft:d})).join('')+`<small>Előzetes értékek · ${completed.length} lezárt skála. <a href="#preview/${t.id}">Összes részlet →</a></small>`
}
function question(id){
 const [, ,source,mode]=location.hash.split('/')
 const returnToReview=source==='review'&&['flag','gap','done','all'].includes(mode)
 const overview='review/'+id+'/'+(returnToReview?mode:'all')
 const t=tests[id],m=C[id],d=state.drafts[id]??={a:{},pos:0},i=t.items[d.pos],opts=t.options(i),last=d.pos===m.count-1
 const began=Date.now(),pace=timings.get(id)||m.min*60000/m.count
 const eta=Math.max(0,Math.ceil((m.count-answered(id))*pace/60000))
 const missing=t.items.findIndex(x=>d.a[x.n]==null)
 const selected=d.a[i.n],safety=id==='phq9'&&d.a[9]>0
 panel(`<div class="row"><a href="#info/${id}" class="tag">← Szünet</a><small>${esc(m.n)} · ${i.n} / ${m.count} · ~${eta} perc</small></div>
 <progress value="${Object.keys(d.a).length}" max="${m.count}"></progress>
 <div class="row quiztools"><button id="zen7" aria-pressed="false">Fókusz</button><button id="fullscreen7">Teljes képernyő</button><label><input id="auto" type="checkbox" ${automatic?'checked':''}> Automatikus továbblépés</label><a class="tag" href="#preview/${id}">${missing<0?'Eredmény':'Részeredmény'} ↗</a></div>
 <div class="row"><button id="undo4" ${undo4?.d===d?'':'disabled'}>↶ Visszavonás</button><details><summary>Tempó</summary><select id="delay4" aria-label="Továbblépés ideje"><option value="0">Azonnal</option><option value="180">0,18 mp</option><option value="500">0,5 mp</option><option value="1000">1 mp</option></select><p>1–9 válaszadás · Backspace visszavonás</p></details></div>
 ${!returnToReview&&i.n>1&&(i.n-1)%30===0?'<a class="tag" href="#info/'+id+'">Tartanál szünetet? Folytathatod később →</a>':''}
 <details id="liveScores" ${liveTests.has(id)?'open':''}><summary>Élő részpontok</summary><div aria-live="polite"></div></details>
 <details id="jump"><summary>Kérdések · ${m.count-Object.keys(d.a).length} megválaszolatlan</summary><p>A színes gombok a megválaszolt kérdéseket jelölik.</p><div class="jumpgrid"></div>${missing>=0?'<button id="gap">Első üres kérdés →</button>':''}</details>
 <p>${clean(i.sec.title||m.period)}</p>${i.sec.desc?'<p>'+clean(i.sec.desc)+'</p>':''}
 <div class="row markbar"><button id="mark" aria-pressed="${!!d.flags?.includes(i.n)}">${flagLabel(d,i.n)}</button><a class="tag" id="reviewLink" href="#${returnToReview?overview:'review/'+id}">Áttekintés · ${d.flags?.length||0} jelölt</a></div>
 <h3 id="prompt7" tabindex="-1">${clean(i.t)}</h3>
 ${opts.map((o,j)=>`<button class="option ${selected===j?'chosen':''}" aria-pressed="${selected===j}" data-opt="${j}"><b>${j+1}</b> ${clean(o.l)}</button>`).join('')}
 ${crisisBlock(crisisKinds(id,{answers:d.a}))}
 <div class="row sp"><button id="prev" ${d.pos?'':'disabled'}>← Előző</button><button class="btn" id="next" ${selected==null?'disabled':''}>${returnToReview?'Vissza az áttekintéshez':missing<0?'Kiértékelés':last?'Hiányzó válasz →':'Tovább →'}</button></div>`)
 const zen=$('#zen7')
 zen.setAttribute('aria-pressed',String(document.body.classList.contains('zen7')))
 zen.onclick=()=>{zen.setAttribute('aria-pressed',String(document.body.classList.toggle('zen7')));$('#prompt7').focus()}
 const fullScreen=$('#fullscreen7')
 fullScreen.hidden=!document.fullscreenEnabled
 const label7=()=>{fullScreen.textContent=document.fullscreenElement?'Kilépés a teljes képernyőből':'Teljes képernyő'}
 label7()
 document.onfullscreenchange=label7
 fullScreen.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('A böngésző nem engedte a teljes képernyőt.')}}
 const move=pos=>{d.pos=pos;d.updated=Date.now();save();question(id);main.focus();scrollTo(0,0)}
 $('#delay4').value=String(delay4)
 $('#delay4').onchange=e=>delay4=+e.target.value
 $('#undo4').onclick=()=>{
  if(undo4?.d!==d)return
  const {pos,old,n}=undo4;undo4=null
  if(old==null)delete d.a[n];else d.a[n]=old
  move(pos)
 }
 $('#auto').onchange=e=>{automatic=e.target.checked;try{if(!temporary)localStorage.setItem('psyche-auto',automatic?'on':'off')}catch{}}
 const live=$('#liveScores')
 const paint=()=>{if(!live.isConnected)return;if(live.open){liveTests.add(id);live.querySelector('div').innerHTML=livePanel(t,d)}else liveTests.delete(id)}
 live.ontoggle=paint;paint()
 $('#mark').onclick=e=>{
  toggleFlag(d,i.n)
  e.currentTarget.textContent=flagLabel(d,i.n)
  e.currentTarget.setAttribute('aria-pressed',String(d.flags.includes(i.n)))
  $('#reviewLink').textContent='Áttekintés · '+d.flags.length+' jelölt'
  const cell=main.querySelector('[data-index="'+d.pos+'"]')
  if(cell)cell.classList.toggle('marked',d.flags.includes(i.n))
 }
 const jump=$('#jump')
 jump.ontoggle=()=>{
  if(!jump.open)return
  $('.jumpgrid').innerHTML=t.items.map((x,j)=>`<button data-index="${j}" aria-label="${x.n}. kérdés, ${d.a[x.n]==null?'üres':'kész'}" class="${d.a[x.n]!=null?'chosen':''} ${d.flags?.includes(x.n)?'marked':''}" aria-current="${d.pos===j}">${x.n}</button>`).join('')
  $('.jumpgrid').onclick=e=>{if(e.target.dataset.index!=null)move(+e.target.dataset.index)}
  if($('#gap'))$('#gap').onclick=()=>move(missing)
 }
 main.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
  if(!b.isConnected)return
  undo4={d,pos:d.pos,n:i.n,old:selected}
  const elapsed=Date.now()-began
  if(elapsed>400&&elapsed<120000)timings.set(id,timings.has(id)?pace*.7+elapsed*.3:elapsed)
  d.updated=Date.now();d.a[i.n]=Number(b.dataset.opt)
  if(automatic&&!(id==='phq9'&&i.n===9&&d.a[9]>0)){
   save()
   const origin=location.hash
   b.classList.add('chosen')
   main.querySelectorAll('[data-opt]').forEach(x=>x.disabled=true)
   setTimeout(()=>{
   if(!b.isConnected||location.hash!==origin||locked||stale)return
   if(returnToReview){save();location.replace('#'+overview);return}
   const gap=t.items.findIndex(x=>d.a[x.n]==null)
   if(gap<0){save();location.hash='preview/'+id;return}
   const after=t.items.findIndex((x,n)=>n>d.pos&&d.a[x.n]==null)
   move(after<0?gap:after)
   },delay4)
   return
  }
  save();question(id);$('#next').focus({preventScroll:true})
 })
 $('#prev').onclick=()=>move(d.pos-1)
 $('#next').onclick=()=>{
  if(returnToReview){location.replace('#'+overview);return}
  if(missing<0){location.hash='preview/'+id;return}
  move(last?missing:d.pos+1)
 }
}
const topics=[...new Set(ids.map(id=>C[id].cat))]
const prompts=[
 'Idézz fel egy pillanatot, amikor a tested előbb jelzett, mint hogy meg tudtad volna nevezni az érzést. Mi segített észrevenni?',
 'Gondolj két különböző kapcsolatra. Melyikben könnyebb segítséget kérned, és mi teszi ezt lehetővé?',
 'Mely körülmények között érezted magad leginkább biztonságban és szabadnak a döntésben?',
 'Mely elvárásokat érzed a sajátodnak, és melyek érkeznek inkább kívülről?',
 'Mi volt a legutóbbi gesztus, amelyből érezted, hogy figyelnek rád? Hogyan mondanád el ezt a másiknak?',
 'Keress egy helyzetet, ahol jellemző volt rád ez a vonás, majd egy ellenpéldát. Mi változott a két helyzet között?',
 'Egy korábbi nézeteltérés során mi segített újra meghallani egymást?',
 'Nézd meg a múlt heti naptáradat. Melyik program tükrözte legjobban azt, ami most fontos neked?',
 'Mi történt közvetlenül azelőtt, hogy egy szándékodat sikerült vagy nem sikerült megvalósítani?',
 'Mikor volt könnyebb figyelni a vizsgált időszakban? Mi volt más akkor a környezetedben?',
 'Ugyanazt mondanád egy barátodnak is, amit egy hibád után magadnak mondtál?',
 'Melyik nap volt leginkább feltöltő a vizsgált időszakban? Melyik részét ismételnéd meg?',
 'Kivel vagy milyen tevékenység közben érezted, hogy igazán jelen vagy?',
 'Hasonlíts össze két eltérő reggelt. Mi történt az előző estéken, és hogyan indult a két nap?',
 'Melyik feladat után maradt energiád, és mi az, amin változtatnál a következő hasonló munkánál?',
 'Melyik erőforrásodra támaszkodtál a héten? Mi segített abban, hogy elérhető legyen?',
 'Idézz fel egy konkrét alkalmat. Mi indította el a szokást, és mit adott neked abban a pillanatban?'
]
const latest=(id,time=Infinity)=>state.history.find(x=>x.id===id&&x.time<=time)
const fmt=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
function related(id){
 const to=C[id].next?.[0]
 return ids.includes(to)?to:ids.find(k=>k!==id&&C[k].cat===C[id].cat)
}
let lens=0
function atlas(topic){
 const modes=['Kitöltött tesztek','Ismételt tesztek','Nyitott célok','Kapcsolódó jegyzetek']
 const units=list=>[
  list.filter(id=>latest(id)).length,
  list.filter(id=>state.history.filter(r=>r.id===id).length>1).length,
  state.goals.filter(g=>!g.done&&list.includes(g.id)).length,
  state.notes.filter(x=>list.includes(x.id)).length
 ][lens]
 const done=ids.filter(id=>latest(id)),groups=topics.map(cat=>ids.filter(id=>C[id].cat===cat))
 const n=topics.indexOf(topic),group=groups[n]
 const sector=(i,list)=>{
  const a=i*2*Math.PI/groups.length,c=units(list)
  return `<a href="#map/${i}" aria-label="${esc(topics[i])}"><circle cx="${150+113*Math.sin(a)}" cy="${150-113*Math.cos(a)}" r="17" fill="${i===n?'#ffdaa2':c?'#9ae1d0':'#464d78'}"/><text x="${150+113*Math.sin(a)}" y="${154-113*Math.cos(a)}" text-anchor="middle" fill="${i===n||c?'#182544':'white'}" font-size="12">${i+1}</text></a>`
 }
 main.innerHTML=`<div class="tools">${modes.map((name,i)=>`<button data-lens="${i}" aria-pressed="${lens===i}" class="${lens===i?'chosen':''}">${name}</button>`).join('')}</div><section class="hero atlas"><svg viewBox="0 0 300 300" role="group" aria-label="Témakörök"><circle cx="150" cy="150" r="113" fill="none" stroke="#929ac0"/>${groups.map((list,i)=>sector(i,list)).join('')}<text x="150" y="156" font-family="Georgia" font-size="38" fill="white" text-anchor="middle">${units(ids)}${lens<2?' / 59':''}</text><text x="150" y="177" fill="#ced4ff" text-anchor="middle" font-size="10">${modes[lens].toUpperCase()}</text></svg><article><span class="tag">SAJÁT TÉRKÉP · ${state.history.length} MÉRÉS</span><h2>${esc(topic)}</h2><p>${prompts[n]}</p><small>A türkiz pontok a kiválasztott nézetben adatot tartalmazó témák. Az arany pont a kiválasztott témád.</small></article></section>
 <div class="explore"><aside>${groups.map((list,i)=>`<a class="${i===n?'current':''}" href="#map/${i}"><strong>${i+1}</strong><span>${esc(topics[i])}</span><small>${units(list)}${lens<2?'/'+list.length:''}</small></a>`).join('')}</aside>
 <section><div class="row"><h3>${esc(topic)}</h3><select id="theme" aria-label="Témakör">${topics.map((x,i)=>'<option value="'+i+'" '+(n===i?'selected':'')+'>'+(i+1)+'. '+esc(x)+'</option>').join('')}</select></div>
 <p>${modes[lens]} · ${units(group)}</p>
 ${lens===2?state.goals.filter(g=>!g.done&&group.includes(g.id)).map(g=>`<a class="card sp" href="#profile/${g.id}"><small>${esc(C[g.id].title)}</small>${esc(g.text)}</a>`).join(''):lens===3?state.notes.filter(x=>group.includes(x.id)).map(x=>`<details class="entry"><summary>${esc(C[x.id].n)} · ${stamp(x.time)}</summary><p class="note">${esc(x.text)}</p></details>`).join(''):''}
 ${group.filter(id=>lens===0||units([id])>0).map(id=>{const r=latest(id);return r?`<article class="card sp"><small>${stamp(r.time)}</small><h3>${esc(C[id].title)}</h3><p>${clean(r.h||C[id].what)}</p><div class="row"><a class="btn" href="#result/${r.time}">Mérés megnyitása</a><a href="#info/${id}">Ismétlés →</a></div></article>`:'<div class="sp">'+card(id)+'</div>'}).join('')}</section></div>`
 main.querySelectorAll('[data-lens]').forEach(b=>b.onclick=()=>{lens=Number(b.dataset.lens);atlas(topic)})
 $('#theme').onchange=e=>location.hash='map/'+e.target.value
}
function insight(r){
 const m=C[r.id],idx=topics.indexOf(m.cat),to=related(r.id),second=latest(to,r.time)
 return `<section class="reflection"><span class="tag">ÉRTELMEZÉSI SZEMPONTOK</span><h3>${clean(m.q)}</h3>
 <p>${clean(m.what)} ${clean(m.limit)}</p><p>${prompts[idx]}</p>
 <a href="#notes/${r.id}" class="btn">Feljegyzem a gondolataimat</a>
 <details><summary>A kérdőív határai és forrása</summary><p>Mire ne használd? ${clean(m.notFor)}</p>${clean(m.ver)}</details></section>
 <h3>Két nézőpont</h3><p>${clean(m.q)}<br>${clean(C[to].q)}</p>
 ${second?`<a class="card" href="#result/${second.time}"><small>${stamp(second.time)}</small><h3>${esc(C[to].title)}</h3>${clean(second.h||C[to].what)} →</a><p>Melyik helyzet jutott eszedbe mindkét kitöltésnél? A két skála pontszámai közvetlenül nem hasonlíthatók össze.</p>`:card(to)}
 <div class="tools"><a class="tag" href="#map/${idx}">Témakör megnyitása →</a></div>`
}
function ysqHigh(r){
 if(r.id!=='ysq'||!r.ext?.high)return ''
 const rows=Object.entries(r.ext.high).filter(([k,[n]])=>r.d[k]&&n>0).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1])
 return `<h3>Kiegészítő mutató: az 5–6-os válaszok</h3><p>Az átlag mellett az is számít, hány tételre válaszoltál 5-tel vagy 6-tal. Ez kiegészítő mutató, nem határérték és nem diagnózis. Csak azokat a sémákat soroljuk fel, ahol volt ilyen válasz.</p>${rows.length?`<table><thead><tr><th>Séma</th><th>5–6-os válasz</th><th>Arány</th></tr></thead><tbody>${rows.map(([k,[n,m]])=>`<tr><td>${clean(r.d[k][0])}</td><td>${n} / ${m}</td><td>${Math.round(n/m*100)}%</td></tr>`).join('')}</tbody></table>`:'<p>Egyetlen tételre sem válaszoltál 5-tel vagy 6-tal.</p>'}`
}
function result(r){
 const m=C[r.id],old=state.history.find(x=>x.id===r.id&&x.time<r.time)
 const num=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
 panel(`<a href="#history" class="tag">← Eredményeim</a><h2>${esc(m.title)}</h2><small>${stamp(r.time)}</small>
 ${old?`<a class="tag" href="#compare/${r.id}"> · Összehasonlítás →</a>`:''}${crisisBlock(crisisKindsOfRow(r))}<h3>${clean(r.h||'Skálaértékek')}</h3>
 ${overviewRow(r,old,state.history.filter(x=>x.id===r.id&&x.time<=r.time).length)}${old?changeBoard(old,r,dateOnly)+ysqHighChange(old,r):''}${recommendationCard(recommendation(r,getChapter,state.history.filter(x=>x.id===r.id&&x.time<r.time).length),r.id)}
 ${scaleMap6(r,old)}${trendPanels(state.history.filter(x=>x.id===r.id&&x.time<=r.time),stamp)}${r.id==='ysq'?'<a class="readChip" href="#read/ysq/ed">A 19 séma kézikönyve →</a>':bookFold(r.id)}
 ${Object.keys(r.d).length?`<label class="tag">Méréstörténet <select id="metric">${Object.entries(r.d).map(([k,[name]])=>'<option value="'+esc(k)+'">'+clean(name)+'</option>').join('')}</select></label><label> Időszak <select id="windowDays"><option value="0">Összes mérés</option><option value="30">30 nap</option><option value="90">90 nap</option><option value="365">365 nap</option></select></label><div id="trend"></div>`:'<p>Ehhez a kitöltéshez nincs kiemelt skálaérték.</p>'}
 ${ysqHigh(r)}<h3>Mit jelentenek az eredményeid?</h3>
 ${Object.entries(r.d).map(([key,final])=>scoreFold(r.id,{key,name:final[0],value:final[1]},{final,old})).join('')}
 <a class="tag" href="#profile/${r.id}">Kapcsolódási térkép és saját célok →</a>${r.id==='gq6'&&r.d.total?`<p>Hat tétel átlaga · ${fmt(r.d.total[1]/6)} / 7</p>`:''}${sourceNote(r.id)}${explorer(r)}${personalReading(r)}${relatedMap(r.id)}${journalGuide(r.id)}${insight(r)}
 <div class="tools"><button id="print">Nyomtatás / PDF</button><a href="#info/${r.id}">Új mérés</a></div>`)
 bindMap6(main)
 if($('#metric')){
  const show=()=>$('#trend').innerHTML=evolution(r,$('#metric').value,+$('#windowDays').value)+($('#windowDays').value==='0'?comparison(r,$('#metric').value):'')
  $('#windowDays').onchange=$('#metric').onchange=show
  show()
 }
 bindExplorer(r)
 $('#print').insertAdjacentHTML('beforebegin','<div class="tools"><label>Újramérés a kezdőlapon<input type="date" id="repeatDate" min="'+localDay()+'"></label><button id="remind">Emlékeztető mentése</button><small id="remMsg" role="status"></small></div>')
 const reminderKey='custom-1-'+ids.indexOf(r.id)
 if(state.log?.[reminderKey])$('#repeatDate').value=localDay(state.log[reminderKey].time)
 $('#remind').onclick=()=>{
  const field=$('#repeatDate')
  if(!field.validity.valid)return
  state.log??={}
  if(field.value)state.log[reminderKey]={time:new Date(field.value+'T00:00:00').getTime(),text:r.id,values:[]}
  else delete state.log[reminderKey]
  save();$('#remMsg').textContent=field.value?'Az adott napon megjelenik a kezdőlapon.':'Emlékeztető törölve.'
 }
 $('#print').insertAdjacentHTML('afterend','<button id="deleteScore">Mérés törlése</button>')
 $('#deleteScore').onclick=()=>{if(confirm('Csak ezt a mérést törlöd?')){state.history=state.history.filter(x=>x.time!==r.time);save();location.hash='history'}}
 $('#print').onclick=()=>window.print()
}
const courses=[
 ['Egyensúly','Feltöltődés','Pihenés','Figyelem','Mozgás','Alvási rutin','Képernyőidő','Környezet','Saját idő','Terhelés','Öröm'],
 ['Kapcsolódás','Figyelmes hallgatás','Segítségkérés','Bizalom','Visszajelzés','Határok','Türelem','Együttműködés','Nézeteltérés','Köszönet','Közös idő'],
 ['Iránytű','Kíváncsiság','Értékek','Döntések','Kezdeményezés','Kitartás','Rugalmasság','Tanulás','Bátorság','Önállóság','Prioritások']
]
const stages=['Figyeld meg','Próbáld ki','Vidd tovább']
function daily(track,index){
 const topic=courses[track][index%10+1],stage=Math.floor(index/10)
 const task=['Idézz fel egy mai helyzetet ebben a témában. Mi történt, és mit vettél észre magadon?','Változtass meg egy apró részletet a tíz nappal korábban megfigyelt helyzethez képest. Mi lett más?','Olvasd vissza a két korábbi jegyzetedet. Mit tartanál meg a következő hónapra?'][stage]
 return `${courses[track][0]} · ${index+1}. nap · ${topic} — ${task}`
}
function journey(id){
 const track=/^[0-2]$/.test(id)?+id:0
 const days=Array.from({length:30},(_,i)=>({i,entry:state.notes.find(n=>n.text.startsWith(daily(track,i)+'\n\n'))}))
 const next=days.find(x=>!x.entry),count=days.filter(x=>x.entry).length
 main.innerHTML=`<span class="tag">30 NAPOS PROGRAMOK</span><h1>${courses[track][0]}</h1>
 <div class="tools">${courses.map(([name],i)=>`<a class="${track===i?'btn':'tag'}" href="#program/${i}">${name}</a>`).join('')}</div>
 <section class="pane"><div class="row"><b>${count} / 30 nap kész</b><a href="#month" class="tag">Havi összegzés →</a></div>
 <progress value="${count}" max="30"></progress><p>Haladj a saját tempódban. Minden témára háromszor térsz vissza. Egy nap akkor számít késznek, amikor a hozzá tartozó bejegyzést elmented.</p>
 ${next?`<a class="btn" href="#notes/course/${track}/${next.i}">Folytatás · ${next.i+1}. nap →</a>`:'<strong>Mind a 30 bejegyzés elkészült.</strong>'}</section>
 ${stages.map((phase,j)=>`<h3>${j+1}. ${phase}</h3><div class="coursegrid">${days.slice(j*10,j*10+10).map(({i,entry})=>`<a class="card ${entry?'completed':''}" href="#notes/course/${track}/${i}"><small>${i+1}. nap ${entry?'✓':''}</small><b>${courses[track][i%10+1]}</b></a>`).join('')}</div>`).join('')}`
}
function monthly(id){
 const month=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
 const months=[...new Set([month(Date.now()),...[...state.history,...state.notes,...state.goals].map(x=>month(x.time))])].sort().reverse()
 const key=months.includes(id)?id:months[0],inMonth=x=>month(x.time)===key
 const entries=state.notes.filter(inMonth),measurements=state.history.filter(inMonth),goals=state.goals.filter(inMonth)
 const days=new Set(entries.map(n=>new Date(n.time).getDate())).size
 const topicsDone=[...new Set(measurements.map(x=>C[x.id].cat))]
 main.innerHTML=`<div class="row"><h1>Havi összegzés</h1><select id="monthPick" aria-label="Hónap">${months.map(m=>`<option ${m===key?'selected':''}>${m}</option>`).join('')}</select></div>
 <div class="summary">${[[measurements.length,'Mérés'],[topicsDone.length,'Témakör'],[days,'Naplózási nap'],[entries.length,'Bejegyzés'],[goals.length,'Új cél']].map(([n,l])=>`<div class="card"><b>${n}</b>${l}</div>`).join('')}</div>
 <section class="pane"><h3>Mit mutat ez a hónap?</h3>
 ${measurements.length?topicsDone.map(cat=>`<div class="axis"><b>${esc(cat)}</b><progress value="${measurements.filter(x=>C[x.id].cat===cat).length}" max="${measurements.length}"></progress><small>${measurements.filter(x=>C[x.id].cat===cat).length} mérés</small></div>`).join(''):'<p>Ebben a hónapban még nincs elkészült mérés.</p>'}
 <p>Az ebben a hónapban felvett célok közül jelenleg ${goals.filter(g=>g.done).length} teljesült.</p>
 ${[...new Set(measurements.map(x=>x.id))].map(k=>{
 const list=measurements.filter(x=>x.id===k),first=list.at(-1),last=list[0]
 return `<details><summary>${esc(C[k].title)} · ${list.length} mérés</summary>
 ${list.length>1?`<p>Első és legutóbbi kitöltés · ${stamp(first.time)} – ${stamp(last.time)}</p>`+Object.entries(last.d).filter(([a,d])=>first.d[a]?.[2]===d[2]&&first.d[a][3]===d[3]).map(([a,d])=>`<div class="row"><span>${clean(d[0])}</span><b>${fmt(first.d[a][1])} → ${fmt(d[1])}</b></div>`).join(''):''}
 <a class="tag" href="#result/${last.time}">Legutóbbi eredmény →</a></details>`
 }).join('')}
 <div class="tools"><button id="monthlyPrint">Nyomtatás / PDF</button><a class="tag" href="#program">30 napos programok →</a></div></section>`
 $('#monthPick').onchange=e=>location.hash='month/'+e.target.value
 $('#monthlyPrint').onclick=()=>window.print()
}
function notes(id){
 const [, ,track,index]=location.hash.split('/')
 const course=id==='course'&&/^[0-2]$/.test(track)&&/^([0-9]|[12][0-9])$/.test(index)
 const earlier=course?state.notes.filter(n=>Array.from({length:Math.floor(+index/10)+1},(_,j)=>+index-10*j).some(i=>n.text.startsWith(daily(+track,i)+'\n\n'))):[]

 const day=ids.includes(id)&&/^day-[0-6]$/.test(track)
 const exercise=ids.includes(id)&&track==='scale'?scenarioPrompt(id,index):''
 const pos=location.hash.split('/')[2],prompt=exercise?exercise:day?practicePrompt(id,+track.at(-1)):id==='overview'&&validTheme(pos)?clusters[+pos][3]:course?daily(+track,+index):id==='week'&&/^[0-6]$/.test(pos)?weekData()[Number(pos)].prompt:id==='bf'&&/^trait-[OCEAN]$/.test(pos)?traits[pos.at(-1)][1]:ids.includes(id)&&/^\d+$/.test(pos)?guide[id][Number(pos)]:null
 const m=ids.includes(id)?C[id]:null
 panel(`<span class="tag">SAJÁT JEGYZETEK</span><h2>Napló</h2><a href="#timeline" class="tag">Keresés és címkék →</a><p>${clean(prompt||m?.q||'Mi az, amit ma észrevettél magadon?')}</p>
 ${exercise?`<a class="tag" href="#read/${id}/${encodeURIComponent(index)}">← Vissza a magyarázathoz</a>`:''}${day?`<a class="tag" href="#practice/${id}">← Saját program</a>`:''}${course?`<a href="#program/${track}" class="tag">← Program</a>${earlier.map(x=>`<details><summary>${stamp(x.time)} · Korábbi válasz</summary><p class="note">${esc(x.text)}</p></details>`).join('')}`:''}
 <textarea aria-label="Bejegyzés" maxlength="8000"></textarea><button class="btn" id="add">Mentés</button>
 ${state.notes.map((n,j)=>`<div class="sp"><small>${stamp(n.time)} · ${esc(C[n.id]?.title||'Reflexió')}</small><p class="note">${esc(n.text)}</p><button data-remove="${j}">Törlés</button></div>`).join('')}`)
 $('#add').onclick=()=>{const text=$('textarea').value.trim();if(text){state.notes.unshift({...(day?{step:+track.at(-1)}:{}),id:m?id:null,text:prompt?prompt+"\n\n"+text:text,time:Date.now()});save();if(day)location.hash='practice/'+id;else if(course)location.hash='program/'+track;else notes(id)}}
 main.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{if(confirm('Törlöd ezt a bejegyzést?')){state.notes.splice(+b.dataset.remove,1);save();notes(id)}})
}
function backupControls(){
 const message=$('#msg'),pass=$('#pass'),file=$('#backupFile'),apply=$('#apply'),preview=$('#preview')
 const restore=document.createElement('button')
 restore.hidden=true;restore.textContent='Teljes profil visszaállítása ebből a fájlból'
 apply.after(restore)
 let pending=null,point=null
 const reset=()=>{pending=null;point=null;restore.hidden=true;apply.hidden=true;preview.textContent='';message.textContent=''}
 file.onchange=pass.oninput=reset
 $('#lock').onclick=async e=>{
  const b=e.currentTarget
  reset()
  if(pass.value.length<12){message.textContent='Legalább 12 karakteres jelszót adj meg.';return}
  if(pass.value!==$('#repeat').value){message.textContent='A két jelszó eltér.';return}
  b.disabled=true
  try{
   const key7=pass.value
   const data=await seal(structuredClone(state),key7)
   await unpack(data,key7)
   if(locked||!pass.isConnected)return
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
   if(!temporary){state.log??={};state.log['custom-0']={time:Date.now(),text:'',values:[]};save()}
   a.download='psyche-'+new Date().toISOString().replace(/[:.]/g,'-')+'.locked.json';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),3000)
   pass.value=$('#repeat').value='';message.textContent='Elindult a titkosított fájl letöltése.'
  }catch{message.textContent='Nem sikerült a titkosítás. Használj HTTPS-kapcsolatot támogató böngészőt.'}
  finally{b.disabled=false}
 }
 $('#inspect').onclick=async e=>{
  reset()
  const f=file.files[0],b=e.currentTarget
  if(!f){message.textContent='Előbb válassz mentési fájlt.';return}
  if(f.size>50*1024*1024){message.textContent='A fájl meghaladja az 50 MB-os importkorlátot.';return}
  b.disabled=pass.disabled=file.disabled=true
  try{
   const data=migrate7(await unpack(JSON.parse(await f.text()),pass.value))
   if(!db)throw Error()
   if(locked||!pass.isConnected)return
   point=data;restore.hidden=false
   try{pending=mergeProfile(state,data)}catch{
    message.textContent='Az ellenőrzött mentés nem egyesíthető a jelenlegi profillal. Ellenőrizd az aktív fókuszok számát. A teljes visszaállítás felülírja a profilt.'
    return
   }
   const count=x=>Object.values(x.studio||{}).reduce((n,list)=>n+list.length,0)+Object.keys(x.log||{}).length+x.favorites.length+x.goals.length+x.history.length+x.notes.length+Object.keys(x.drafts).length
   const added=count(pending)-count(state)
   preview.textContent=`Összes új elem: ${added} · Új megfigyelés: ${Object.keys(pending.log||{}).length-Object.keys(state.log||{}).length} · Új kedvenc: ${pending.favorites.length-state.favorites.length} · Új cél: ${pending.goals.length-state.goals.length} · Új mérés: ${pending.history.length-state.history.length} · Új jegyzet: ${pending.notes.length-state.notes.length} · Új piszkozat: ${Object.keys(pending.drafts).length-Object.keys(state.drafts).length} · Kihagyva: ${count(data)-added}`
   apply.hidden=!added
   message.textContent=added?'Ellenőrizd az összesítést, majd kattints a hozzáadásra.':'Nincs új adat a mentésben.'
  }catch{message.textContent=db?'Hibás jelszó vagy érvénytelen mentés. A riport nem tölthető vissza.':'A helyi tárhely nem érhető el.'}
  finally{pass.value=$('#repeat').value='';b.disabled=pass.disabled=file.disabled=false}
 }
 restore.onclick=async()=>{
  if(!point||locked||stale||!db||!confirm('A kiválasztott mentés felülírja az aktív profil összes adatát, a frissebb bejegyzéseket is. Csak akkor folytasd, ha már mentetted az aktuális profilt. Visszaállítod?'))return
  const snapshot=point
  reset();main.inert=true
  try{if(await save(snapshot)){state=snapshot;file.value='';location.reload()}else message.textContent='A visszaállítás nem sikerült.'}finally{main.inert=stale}
 }
 apply.onclick=async()=>{
  if(!pending||!db)return
  const next=pending
  reset()
  main.inert=true
  if(await save(next)){state=next;file.value='';message.textContent='A helyi mentés frissült.'}
  else message.textContent='Nem sikerült a mentés.'
  main.inert=stale
 }
}
function settings(){
 panel(`<h2>Saját adatok</h2><h3>Nyelv · Language · Sprache</h3><div class="tools" role="group" aria-label="Nyelv">${[['hu','Magyar'],['en','English'],['de','Deutsch']].map(([c,n])=>`<button class="btn" data-lang="${c}" aria-pressed="${c===i18nLang}">${n}</button>`).join('')}</div><p>Az angol és a német változat fokozatosan készül: a kérdőívek szövegei fordítottak, a többi rész egyelőre magyarul jelenik meg. A fordítások helyiek és nem validáltak.</p>${privacy()}<p>A PSYCHE ezen a böngészőn tárolja a félbehagyott válaszokat, a kész mérések pontszámait, a célokat és a naplót. A kitöltés végén a tételes válaszokat eldobja. A régi oldal mentéseihez nem nyúl.</p>
 <p>A sima JSON-fájl titkosítatlan. A fájl jelszava és a helyi védelem külön állítható be. Az ugyanazon webhelyen futó alkalmazások hozzáférhetnek a helyi tárhoz. Kerüld a megosztott eszközöket és az egyidejű szerkesztést több lapon.</p>
 <h3>Terapeutamód</h3><p>Külön, kötelezően titkosított tároló más emberek adataihoz. Nem keveredik a saját profilod adataival.</p><a class="tag" href="#therapist">Terapeutamód →</a><h3>Visszaállítási pont</h3><p>A titkosított másolat jelszóval védett helyreállítási pont. Az ellenőrzés után külön választható a teljes profil visszaállítása vagy az új elemek hozzáadása.</p><p>Jelszó nélkül a védett fájlt nem lehet visszaállítani. A jelszót külön őrizd meg.</p><div class="vault"><label>Jelszó a mentéshez vagy megnyitáshoz<input id="pass" type="password" autocomplete="off" placeholder="Legalább 12 karakter"></label><label>Jelszó újra · csak új mentéshez<input id="repeat" type="password" autocomplete="off"></label><button class="btn" id="lock">Ellenőrzött, titkosított másolat letöltése</button></div><h3>Visszatöltés</h3><p>PSYCHE teljes mentést válassz. Azonos időpontú méréseknél és jegyzeteknél, illetve azonos teszt piszkozatánál a helyi változat marad meg. A többi PSYCHE-lapot előbb zárd be.</p><div class="vault"><input id="backupFile" type="file" accept=".json" aria-label="PSYCHE-mentés"><button id="inspect">Fájl ellenőrzése</button><strong id="preview"></strong><button hidden class="btn" id="apply">Új adatok hozzáadása</button></div><div class="tools"><button id="export" class="btn">Sima JSON letöltése</button><button id="erase">PSYCHE-adatok törlése</button></div><p id="msg" role="status"></p>`)
 backupControls()
 privacyEvents()
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('psyche-lang',b.dataset.lang)}catch{};location.reload()})
 $('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'}));a.download='psyche.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 $('#erase').onclick=()=>{if(confirm('Végleg törlöd az összes PSYCHE-mérést, félbehagyott választ és jegyzetet?')){state=empty();if(!temporary)rememberHub(null);save().then(ok=>{settings();$('#msg').textContent=ok||temporary?'A munkamenetet kiürítettük.':'A törlés nem menthető.'})}}
}
function library(){
 main.innerHTML=`<span class="tag">MÓDSZERTAN · 59 ADATLAP</span><h1>Tudástár</h1>${gateway9()}<a class="readBanner encyclopedia8" href="#lexicon"><span><small>401 BEJEGYZÉS · 24 HÁTTÉRFORRÁS</small><b>Pszichológiai enciklopédia</b>Fogalmak, élethelyzetek és interaktív folyamatábrák</span><strong>↗</strong></a>${nav7()}<p><a class="readChip" href="#books">184 forrás és gyakorlat →</a> <a class="readChip" href="#paths">8 olvasási útvonal →</a></p><a class="readBanner" href="#read/ysq/ed"><span><small>19 SÉMA · 5 TÉMAKÖR</small><b>Korai sémák kézikönyve</b>Jelentés, eredet, megküzdés és kapcsolatok</span><strong>↗</strong></a>
 <div class="grid">
 <article class="card"><h3>Mit jelent a pontszám?</h3><p>A skála két széle a lehetséges értékeket mutatja. A 60 pont egy 100-as skálán nem jelenti azt, hogy az emberek 60 százalékánál magasabb az eredményed.</p></article>
 <article class="card"><h3>Mit érdemes összevetni?</h3><p>Válaszd ugyanazt a kérdőívet és alskálát. Jegyezd fel, milyen időszakra gondoltál. Egy mozgalmas hét után más válaszok juthatnak eszedbe.</p></article>
 <article class="card"><h3>Honnan van a kérdőív?</h3><p>Az adatlapok a kiinduló projekt forrásmegjelöléseit őrzik. Az eredeti skálától eltérhet a magyar változat. A saját fordítás önmagában nem igazolja a mérés pontosságát.</p></article>
 </div><div class="tools"><input type="search" id="lookup" aria-label="Keresés a tudástárban" placeholder="Teszt, skála, séma vagy szerző…"><select id="topic" aria-label="Téma"><option value="">Minden témakör</option>${topics.map(t=>'<option>'+esc(t)+'</option>').join('')}</select><span id="matches" role="status"></span></div><section id="entries"></section>`
 function refresh(){
  const q=norm($('#lookup').value.trim()),cat=$('#topic').value
  const list=ids.filter(id=>(!cat||C[id].cat===cat)&&norm([id,scaleTerms(id),...Object.values(C[id])].join(' ')).includes(q))
  $('#matches').textContent=list.length+' adatlap'
  $('#entries').innerHTML=list.map(id=>{
   const m=C[id]
   return `<details class="entry"><summary>${esc(m.title)}<small>${esc(m.cat)}</small></summary><p>${clean(m.what)}</p>
   ${versionNote(m)}${sourceNote(id)}<dl>${[['Kinek szól?',m.who],['Időszak',m.period],['Változat és forrás',m.ver],['Értelmezési korlát',m.limit],['Mire nem alkalmas?',m.notFor],['Önreflexió',m.q]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+clean(v)+'</dd>').join('')}</dl>
   <a class="readChip" href="#read/${id}">Részletes elemzés →</a><div class="tools"><a class="btn" href="#info/${id}">Kérdőív · ${m.min} perc</a><a href="#map/${topics.indexOf(m.cat)}">Tématérkép →</a></div></details>`
  }).join('')||'<p>Nincs találat. Próbálkozz rövidebb kereséssel.</p>'
 }
 $('#lookup').oninput=refresh
 $('#topic').onchange=refresh
 refresh()
}
import {seriesFor,measures,reportPages,chooseStep,optionalTests} from './analysis.mjs'
function validTheme(n){return /^(0|[1-9]\d*)$/.test(n)&&Number(n)<clusters.length}
function dateOnly(t){return new Date(t).toLocaleDateString('hu-HU')}
function deltaText(v){return (v>0?'+':'')+fmt(v)}
function plot(points,lo,hi){
 if(points.length<2)return ''
 const span=points.at(-1).time-points[0].time||1
 const coords=points.map(p=>[12+416*(p.time-points[0].time)/span,94-80*(p.value-lo)/(hi-lo)])
 return `<svg class="timeplot" viewBox="0 0 440 110" role="img" aria-label="Időarányos diagram. ${points.length} mérés, ${lo} és ${hi} közötti skálán.">
 ${[14,54,94].map(y=>'<path stroke="currentColor" opacity=".17" d="M12 '+y+'H428"/>').join('')}
 <polyline fill="none" stroke="currentColor" stroke-width="2.5" points="${coords.join(' ')}"/>
 ${coords.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="4" fill="currentColor"><title>${stamp(points[j].time)} · ${fmt(points[j].value)}</title></circle>`).join('')}</svg>`
}
function evolution(row,key,days){
 const [name,v,lo,hi]=row.d[key],points=seriesFor(state.history,row.id,key,row,days),stats=measures(points)
 if(!stats)return ''
 const {first,last,min,max,delta,median}=stats
 return `<section class="pane evolution"><div class="row"><strong>${clean(name)}</strong><small>${points.length} mérés · ${lo}–${hi}</small></div>
 ${points.length===1?`<h2>${fmt(v)}</h2><p>Egy mérés áll rendelkezésre. Válassz hosszabb időszakot, vagy ismételd meg a tesztet később.</p>`:`
 ${plot(points,lo,hi)}<div class="scrub"><input aria-label="Mérés kiválasztása az idővonalon" type="range" min="0" max="${points.length-1}" value="${points.length-1}"><a aria-live="polite" href="#result/${last.time}">${stamp(last.time)} · ${fmt(last.value)} →</a></div><div class="row"><small>${dateOnly(first.time)} · ${fmt(first.value)}</small><small>${dateOnly(last.time)} · ${fmt(last.value)}</small></div>
 <div class="figures"><div>Változás<b>${deltaText(delta)}</b></div><div>Medián<b>${fmt(median)}</b></div><div>Tartomány<b>${fmt(min)}–${fmt(max)}</b></div></div>
 <p>${delta===0?'Az első és az utolsó pontszám megegyezik.':`A legutóbbi érték ${fmt(Math.abs(delta))} ponttal ${delta>0?'magasabb':'alacsonyabb'} az időszak első értékénél.`} ${min===max?'Minden mérésed azonos értéket adott.':delta===0?'A köztes értékek ettől eltértek.':''} A különbségből önmagában nem következik javulás vagy romlás.</p>
 <details><summary>Időpontok és értékek</summary>${points.map(p=>`<a class="row" href="#result/${p.time}">${stamp(p.time)}<b>${fmt(p.value)} →</b></a>`).join('')}</details>`}
 <small>Az időablak vége a kiválasztott mérés napja. A pontok távolsága az eltelt időt jelöli.</small></section>`
}
function timeline(row){
 const keys=Object.keys(row.d)
 if(!keys.length)return ''
 return `<div class="tools"><label>Skála<select id="dimension">${keys.map(k=>`<option value="${esc(k)}">${clean(row.d[k][0])}</option>`).join('')}</select></label>
 <label>Időszak<select id="period"><option value="0">Összes mérés</option><option value="30">30 nap</option><option value="90">90 nap</option><option value="365">365 nap</option></select></label></div><div id="evolution" aria-live="polite"></div>`
}
function bindTimeline(row){
 if(!$('#dimension'))return
 const update=()=>$('#evolution').innerHTML=evolution(row,$('#dimension').value,+$('#period').value)
 $('#dimension').onchange=$('#period').onchange=update;update()
}
function synthesis(raw){
 const index=location.hash==='#overview/4/bscs'?12:validTheme(raw)?Number(raw):0
 const [title,question,list,reflection]=clusters[index]
 const completed=list.filter(id=>latest(id)),pending=list.filter(id=>!latest(id))
 const focus=location.hash.split('/')[2],id=list.includes(focus)?focus:completed[0]||list[0],row=latest(id)
 const others=completed.filter(k=>k!==id),second=others[0]
 const point=(k,i)=>{
  const a=i*2*Math.PI/list.length,x=180+128*Math.sin(a),y=175-117*Math.cos(a)
  return `<a href="#overview/${index}/${k}" aria-label="${esc(C[k].title)} · ${latest(k)?'kitöltve':'üres'}"><circle cx="${x}" cy="${y}" r="32" fill="${id===k?'#ffdead':latest(k)?'#91d6c1':'#344e65'}" stroke="#9ebbc2"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="${id===k||latest(k)?'#142739':'white'}" font-size="12" font-weight="600">${i+1}</text></a>`
 }
 main.innerHTML=`<span class="tag">ÖSSZKÉP · ${completed.length} / ${list.length} KÉRDŐÍV</span><h1>${question}</h1>
 <select id="themePicker" aria-label="Témakör">${clusters.map(([n,,members],i)=>`<option value="${i}" ${index===i?'selected':''}>${n} · ${members.filter(k=>latest(k)).length}/${members.length}</option>`).join('')}</select>
 <div class="tools themeList">${clusters.map(([n,,members],i)=>`<a class="${i===index?'btn':'tag'}" aria-current="${i===index?'page':'false'}" href="#overview/${i}">${n} · ${members.filter(k=>latest(k)).length}/${members.length}</a>`).join('')}</div>
 <div class="profilegrid"><section class="constellation"><svg viewBox="0 0 360 340" role="group" aria-label="Témakörhöz kapcsolódó kérdőívek">
 ${list.map((k,i)=>`<path d="M180 175L${180+128*Math.sin(i*2*Math.PI/list.length)} ${175-117*Math.cos(i*2*Math.PI/list.length)}" stroke="#a9c5cd" stroke-dasharray="4 5"/>`).join('')}
 <circle cx="180" cy="175" r="68" fill="#183344" stroke="#628c92"/><text x="180" y="170" text-anchor="middle" fill="#fff" font-family="Georgia" font-size="17">${title}</text><text x="180" y="194" text-anchor="middle" fill="#9adacb">${completed.length} / ${list.length}</text>${list.map(point).join('')}</svg>
 ${list.map((k,i)=>`<a class="nodeLink" aria-current="${id===k}" href="#overview/${index}/${k}"><b>${i+1}</b><span>${esc(C[k].title)}</span><small>${latest(k)?'✓':C[k].min+' p'}</small></a>`).join('')}
 <p>A vonalak a közös témát jelzik. A zöld pontok kitöltött tesztek, az arany pont a kiválasztott kérdőív.</p></section>
 <section class="pane"><small>${row?stamp(row.time):'Még nincs mérés'}</small><h2>${esc(C[id].title)}</h2><p>${clean(C[id].what)}</p>
 ${crisisBlock(crisisKindsOfRow(row))}${row?`<h3>${clean(row.h||'Skálaértékek')}</h3>${timeline(row)}<p>${clean(C[id].limit)}</p><a class="tag" href="#result/${row.time}">Részletes eredmény →</a>`:`<a class="btn" href="#info/${id}">${started(id)?'Folytatás':'Kitöltés'} · ${C[id].min} perc</a>`}
 </section></div>
 <section class="pane sp"><span class="tag">A TÉMA TÖBB OLDALRÓL</span>
 <h3>${reflection}</h3>
 ${completed.length?`<div class="grid">${completed.map(k=>{
 const r=latest(k),before=state.history.find(x=>x.id===k&&x.time<r.time)
 const keys=Object.keys(r.d),key=keys.includes('total')?'total':keys[0],d=r.d[key],prior=before?.d[key]
 return `<a class="card" href="#overview/${index}/${k}"><small>${dateOnly(r.time)} · ${esc(C[k].n)}</small><h3>${d?clean(d[0])+' · '+fmt(d[1]):clean(r.h)}</h3>
 ${d?`<small>Skála · ${d[2]}–${d[3]} ${prior&&[0,2,3].every(i=>prior[i]===d[i])?' · Előzőhöz képest '+deltaText(d[1]-prior[1]):''}</small>`:''}<p>${clean(C[k].q)}</p></a>`
 }).join('')}</div><p>Mindegyik kártyán a legutóbbi mérés összpontszáma vagy első skálája szerepel. Az eltérő időpontok és skálák miatt ezekből nem számítunk közös pontszámot.</p>`:'<p>Az első kitöltésed után itt látod a legutóbbi méréseid rövid összefoglalóját.</p>'}
 ${row&&second?`<p><b>${esc(C[id].n)} és ${esc(C[second].n)}</b> · ${dateOnly(row.time)} és ${dateOnly(latest(second).time)}</p><p>${clean(C[id].period)} / ${clean(C[second].period)} Melyik helyzetre gondoltál mindkét alkalommal, és miben tért el a két időszak?</p>`:''}
 <div class="tools"><a class="btn" href="#notes/overview/${index}">Válasz a naplóban</a>${pending.length?`<a class="tag" href="#info/${pending[0]}">Következő · ${esc(C[pending[0]].n)} →</a>`:''}<a class="tag" href="#reports">Riport készítése →</a></div></section>`
 $('#themePicker').onchange=e=>location.hash='overview/'+e.target.value
 if(row)bindTimeline(row)
}
function reportBook(payload,mask=false){
 const pages=reportPages(payload)
 const rows=payload.map(x=>({id:x.id,time:Date.parse(x.date),d:Object.fromEntries(x.scales.map(s=>[s.key,[s.name,s.value,s.min,s.max]]))}))
 return pages.map(({x,part,blocks,scales},i)=>{
 const anchor=rows.find(r=>r.time===Date.parse(x.date))
 const values=scales.map(s=>({s,points:seriesFor(rows,x.id,s.key,anchor)}))
 const chart=!mask&&values.find(v=>v.points.length>1)
 return `<article class="paper"><div class="row"><strong>Ψ PSYCHE · Személyes riport</strong><small>${i+1} / ${pages.length} · ${payload.length} kijelölt mérés</small></div>
 <h2>${esc(x.title)}</h2><small>${mask?'Mérés · '+(payload.indexOf(x)+1):stamp(x.date)} · ${clean(C[x.id].ver)} ${blocks>1?' · '+part+'/'+blocks+'. rész':''}</small>
 <p>${mask?'':clean(x.summary)}</p>
 ${values.map(({s,points})=>`<div class="scoreline"><span>${clean(s.name)}</span><progress max="${s.max-s.min}" value="${s.value-s.min}"></progress><strong>${fmt(s.value)}</strong><small>${s.min} – ${s.max}${points.length>1?' · Δ '+deltaText(s.value-points.at(-2).value):''}</small></div>`).join('')||'Nincs külön skálaérték.'}
 ${chart?`<h3>${clean(chart.s.name)} · ${chart.points.length} mérés</h3>${plot(chart.points,chart.s.min,chart.s.max)}<small>${dateOnly(chart.points[0].time)} – ${dateOnly(anchor.time)} · Δ az előző kijelölt méréshez képest</small>`:''}
 <p>${clean(C[x.id].limit)}</p><b>${clean(C[x.id].q)}</b><p>Önreflexiós összesítés. Az eltérő skálák közvetlenül nem hasonlíthatók össze.</p></article>`
 }).join('')
}
function relatedMap(id){
 const i=clusters.findIndex(c=>c[2].includes(id))
 return i<0?'':'<a class="overviewLink" href="#overview/'+i+'/'+id+'">'+clusters[i][0]+' · Kapcsolódó méréseim →</a>'
}
function reports(){
 const rows=state.history
 if(!rows.length){panel('<h2>Riportok</h2><p>Az első kitöltés után itt választhatod ki a riportba kerülő méréseket.</p><a class="btn" href="#home">Tesztet választok</a>');return}
 main.innerHTML=`<div class="screen"><span class="tag">SAJÁT MÉRÉSEK</span><h1>Riportközpont</h1>
 <p>Jelöld ki a megosztani kívánt méréseket. A napló, a tételes válaszok és a félbehagyott tesztek kimaradnak. A letöltött fájl titkosítatlan.</p>
 <div class="tools"><select id="scope" aria-label="Teszt kiválasztása"><option value="">Minden kérdőív</option>${ids.filter(id=>latest(id)).map(id=>'<option value="'+id+'">'+esc(C[id].title)+'</option>').join('')}</select><button id="recent">Tesztenként a legutóbbi</button><button id="none">Kijelölés törlése</button></div>
 <label><input id="maskReport" type="checkbox"> Csak skálák · dátumok, mérési összefoglalók és idősorok nélkül (PDF és JSON)</label><p>A skálaértékek önmagukban is érzékenyek. Megosztás előtt ellenőrizd az előnézetet és kapcsold ki a böngésző nyomtatási fejléceit.</p><div id="choices"></div>
 <div class="tools"><span id="selected" role="status"></span><button class="btn" id="pdf">Nyomtatás / PDF</button><button id="json">Kijelöltek JSON-fájlba</button></div></div><div id="report"></div>`
 const picked=new Set()
 let payload=[]
 function preview(){
  payload=rows.filter(x=>picked.has(x.time)).map(x=>({id:x.id,title:C[x.id].title,date:new Date(x.time).toISOString(),summary:x.h||'',scales:Object.entries(x.d).map(([key,[name,value,min,max]])=>({key,name,value,min,max}))}))
  $('#selected').textContent=payload.length+' mérés kijelölve'
  $('#pdf').disabled=$('#json').disabled=!payload.length
  $('#report').innerHTML=payload.length?reportBook(payload,$('#maskReport').checked):'<p>Jelölj ki egy mérést az előnézethez.</p>'
 }
 function choices(){
  const id=$('#scope').value
  const visible=rows.filter(r=>!id||id===r.id)
  $('#choices').innerHTML=visible.map(r=>`<label><input type="checkbox" value="${r.time}" ${picked.has(r.time)?'checked':''}><span>${esc(C[r.id].title)}</span><small>${stamp(r.time)}</small></label>`).join('')
  $('#recent').onclick=()=>{picked.clear();visible.filter(r=>latest(r.id)===r).forEach(r=>picked.add(r.time));choices()}
  preview()
 }
 $('#maskReport').onchange=preview
 $('#scope').onchange=()=>{picked.clear();choices()}
 $('#none').onclick=()=>{picked.clear();choices()}
 $('#choices').onchange=e=>{const b=e.target;b.checked?picked.add(+b.value):picked.delete(+b.value);preview()}
 $('#pdf').onclick=()=>window.print()
 $('#json').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,measurements:$('#maskReport').checked?payload.map(({id,title,scales})=>({id,title,scales})):payload},null,2)],{type:'application/json'}))
  a.download='psyche-riport.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 choices()
}
const references={
 brs:['A hat válasz átlagában a 2., 4. és 6. tétel fordított. A magyar szöveg egyenértékűségét ez nem igazolja.',['BRS · pontozás','https://scholar.harvard.edu/files/bettina.hoeppner/files/the_brief_resilience_scale_brs.pdf#page=1']],
 gse:['A tíz tétel összege 10 és 40 közé esik. A forrás a pontozás ellenőrzésére szolgál.',['GSE · Freie Universität Berlin','https://userpage.fu-berlin.de/~health/faq_gse.pdf#page=2']],
 rses:['Az eredeti skála felhasználási tájékoztatója külön olvasható. A fordítás jogállását és validitását külön kell vizsgálni.',['University of Maryland · RSES','https://socy.umd.edu/about-us/using-rosenberg-self-esteem-scale']],
 uwes:['A rövid változat kilenc válaszának átlagát mutatjuk. A kézikönyv normái nem tekinthetők személyes határértékeknek.',['UWES · kézikönyv','https://www.wilmarschaufeli.nl/publications/Schaufeli/Test%20Manuals/Test_manual_UWES_English.pdf#page=36']],
 maia2:['Az UCSF pontozási útmutatójával egyezik a kilenc fordított tétel (5–12 és 15) és a skálánkénti átlagolás. Ez a pontozási szabály ellenőrzése. A fordítás külön vizsgálandó.', ['UCSF · MAIA-2 útmutató','https://osher.ucsf.edu/sites/osher.ucsf.edu/files/inline-files/MAIA-2-H.pdf#page=2']],
 swls:['Öt állítás, hét válaszfokozat és 5–35 pontos összegzés. A ponttartomány megegyezik a forráséval, a magyar szöveg önálló fordítás.', ['SWLS · eredeti kérdőív','https://eddiener.com/wp-content/uploads/2024/09/SWLS-Scale.pdf']],
 gq6:['A 3. és 6. tételt fordítva pontozzuk. A Berkeley útmutatója átlagot közöl, a PSYCHE a hat érték összegét tárolja. Az összeg hatoda adja az átlagot.', ['Berkeley · GQ-6','https://ggsc.berkeley.edu/images/uploads/The_Gratitude_Questionnaire.pdf']],
 bf:['Az IPIP tételei szabadon használhatók. A jelenlegi 60 magyar tétel eredeti azonosítói hiányoznak, így a pontos változat és annak megbízhatósága nem igazolt.', ['IPIP · felhasználási feltételek','https://ipip.ori.org/newPermission.htm']],
 who5:['Az öt válasz összege négyszeres szorzóval kerül a 0–100-as skálára. Az időszak és a pontozás egyezik a WHO-nál közzétett magyar változattal. Mind az öt tétel megfogalmazása eltér.', ['WHO · magyar kérdőív, PDF','https://cdn.who.int/media/docs/default-source/mental-health/five-well-being-index-%28who-5%29/who-5_hungarian.pdf']],
 pss:['Stauder és Konkolÿ Thege 2006-os mintájában a tíztételes változat belső konzisztenciája 0,85 volt (Cronbach-alfa). A PSYCHE saját fordítására ez az érték nem vihető át. A felhasználási engedély még nincs igazolva.', ['Magyar vizsgálat · 2006','https://real.mtak.hu/58534/'],['Engedélykérés · Carnegie Mellon','https://www.cmu.edu/dietrich/psychology/stress-immunity-disease-lab/scales/index.html']]
}
function sourceNote(id){
 const ref=references[id]
 return ref?`<details class="source"><summary>Forrásellenőrzés · a magyar változatról</summary><p>${ref[0]}</p>${ref.slice(1).map(([name,url])=>`<a class="tag" href="${url}" rel="noreferrer" target="_blank">${name} ↗</a>`).join('<br>')}</details>`:''
}
const traits={
 O:['Nyitottság','Mikor választasz új ötletet a már bevált megoldás helyett?','Próbálj ki két eltérő módszert ugyanarra az apró feladatra. Melyik működött jobban?'],
 C:['Lelkiismeretesség','Mennyire segít, ha előre megtervezed egy feladat lépéseit?','Írj fel egy rövid tervet, és hagyj benne helyet egy váratlan változásnak.'],
 E:['Extraverzió','Melyik társas helyzetben szoktál kezdeményezni?','Figyeld meg, hogyan változik az energiaszinted egy közös program és egy csendes óra után.'],
 A:['Barátságosság','Mit teszel, ha a másik igénye eltér a sajátodtól?','Egy beszélgetésben foglald össze a másik álláspontját, majd mondd el a saját kérésedet is.'],
 N:['Neuroticizmus','Milyen helyzetekben veszed észre hamar a feszültséget?','Válassz egy közelmúltbeli eseményt. Írd le külön, mi történt és mire számítottál előtte.']
}
function radar(current,old){
 const keys=Object.keys(traits)
 const usable=x=>keys.every(k=>x?.d[k]?.[2]===12&&x.d[k][3]===60)
 if(!usable(current))return ''
 const point=(i,r)=>[180+Math.sin(i*2*Math.PI/5)*r,170-Math.cos(i*2*Math.PI/5)*r]
 const shape=x=>keys.map((k,i)=>point(i,typeof x==='number'?x:(x.d[k][1]-12)*2.5)).join(' ')
 return `<section class="radar"><h3>Az öt vonásod</h3><svg viewBox="0 0 360 328" role="img" aria-label="Big Five, a középpont 12, a külső vonal 60 pont">
 ${[30,60,90,120].map(r=>`<polygon points="${shape(r)}" fill="none" stroke="currentColor" opacity=".22"/>`).join('')}
 ${keys.map((k,i)=>`<path d="M180 170L${point(i,120)}" stroke="currentColor" opacity=".28"/><text x="${point(i,146)[0]}" y="${point(i,146)[1]+5}" text-anchor="middle" fill="currentColor">${k}</text>`).join('')}
 ${usable(old)?`<polygon id="oldShape" points="${shape(old)}" stroke="#b37c3a" stroke-dasharray="6 4" stroke-width="3" fill="none"/>`:''}
 <polygon points="${shape(current)}" stroke="var(--blue)" fill="var(--blue)" fill-opacity=".16" stroke-width="3"/>
 ${keys.map((k,i)=>{const [x,y]=point(i,(current.d[k][1]-12)*2.5);return `<circle cx="${x}" cy="${y}" r="5" fill="var(--blue)"/>`}).join('')}</svg>
 ${usable(old)?'<label><input id="compareBF" type="checkbox" checked> Előző mérés · szaggatott vonal</label>':''}
 <p>Belül 12, kívül 60 pont. A vonalak 12 pontonként követik egymást. A távolság a saját skálapontodat mutatja, népességi rangsor nélkül.</p>
 <div class="traitbar">${keys.map(k=>`<button data-trait="${k}" aria-pressed="false">${k} · ${fmt(current.d[k][1])}</button>`).join('')}</div>
 <div id="reading" aria-live="polite"></div></section>`
}
function connectRadar(current,old){
 if(!$('#reading'))return
 if($('#compareBF'))$('#compareBF').onchange=e=>$('#oldShape').style.display=e.target.checked?'':'none'
 const buttons=main.querySelectorAll('[data-trait]')
 buttons.forEach(b=>b.onclick=()=>{
  const k=b.dataset.trait,[label,question,idea]=traits[k],v=current.d[k][1],prev=$('#oldShape')?old.d[k][1]:null
  buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
  $('#reading').innerHTML=`<h3>${label} · ${fmt(v)}</h3><p>${prev==null?'Első összehasonlítható mérés.':prev===v?'Az előző érték is ennyi volt.':'Az előző méréshez képest '+fmt(Math.abs(v-prev))+' ponttal '+(v>prev?'magasabb.':'alacsonyabb.')}</p><strong>${question}</strong><p>${idea}</p><a class="tag" href="#notes/bf/trait-${k}">Válasz a naplóban →</a>`
 })
 buttons[0].click()
}
const weekPrompts=[
 ['Figyelem','Melyik pillanatban érezted ma igazán jelen magad?'],
 ['Energia','Mi töltött fel ma, és mi vitt el több energiát a vártnál?'],
 ['Kapcsolódás','Melyik beszélgetés maradt meg benned? Miért?'],
 ['Határok','Mire szerettél volna ma több vagy kevesebb időt szánni?'],
 ['Erősségek','Melyik tulajdonságod segített ma egy konkrét helyzetben?'],
 ['Kísérlet','Mi volt a héten egy apró változtatás, amit kipróbáltál?'],
 ['Visszatekintés','Mit vinnél át ebből a hétből a következőbe?']
]
function weekData(){
 const now=new Date(),today=(now.getDay()+6)%7
 return weekPrompts.map(([title,q],i)=>{
  const day=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i-today)
  const date=day.toLocaleDateString('hu-HU',{month:'short',day:'numeric',weekday:'short'})
  const prompt=day.getFullYear()+'. '+date+' · '+q
  const completed=state.notes.some(n=>n.text.startsWith(prompt+'\n\n'))
  return {date,title,prompt,completed,today:i===today}
 })
}
function weekly(){
 const days=weekData(),today=days.findIndex(d=>d.today)
 return `<section class="week"><div><span class="tag">HETI ÖNREFLEXIÓ · ${days.filter(d=>d.completed).length} / 7</span><h3>${weekPrompts[today][1]}</h3><a class="tag" href="#notes/week/${today}">${days[today].completed?'Újabb bejegyzés':'Mai bejegyzés'} →</a></div><div class="days">${days.map((d,i)=>`<a href="#notes/week/${i}" aria-label="${d.date} · ${d.title} ${d.completed?'kész':''}" class="${d.today?'today ':''}${d.completed?'written':''}">${['H','K','Sze','Cs','P','Szo','V'][i]}<b>${d.completed?'✓':'·'}</b></a>`).join('')}</div></section>`
}
function routes(){
 main.innerHTML='<h1>Önismereti utak</h1><a class="overviewLink" href="#practice">Saját hétnapos program →</a><a class="btn" href="#program">30 napos programok →</a>'+weekly()+paths.map(([name,desc,list])=>{
  const todo=list.filter(k=>!latest(k)),next=todo.find(k=>state.drafts[k])||todo[0]
  return `<section class="sp pane"><div class="row"><h2>${name}</h2><span class="tag">${list.length-todo.length} / ${list.length} kész</span></div><progress value="${list.length-todo.length}" max="${list.length}"></progress><p>${desc} · ${todo.length?'Hátralévő tesztek · kb. '+todo.reduce((n,k)=>n+C[k].min,0)+' perc':'Minden tesztet kitöltöttél.'}</p>
  <a class="btn" href="${next?'#info/'+next:'#profile/'+list[0]}">${next?(state.drafts[next]?'Folytatás · ':'Következő · ')+esc(C[next].n):'Profil megnyitása'} →</a><details><summary>Az út állomásai</summary><div class="grid sp">${list.map(card).join('')}</div></details></section>`
 }).join('')
}
function profile(id){
 const done=ids.filter(k=>latest(k))
 const pick=ids.includes(id)?id:latest('bf')?'bf':state.history[0]?.id||'bf'
 const r=latest(pick),m=C[pick]
 const links=[...new Set([related(pick),...ids.filter(k=>related(k)===pick),...ids.filter(k=>C[k].cat===m.cat)])].filter(k=>k&&k!==pick).slice(0,5)
 const goals=state.goals
 const rows=r?Object.entries(r.d):[]
 const prev=r&&state.history.find(x=>x.id===pick&&x.time<r.time)
 main.innerHTML=`<div class="row"><div><span class="tag">SZEMÉLYES PROFIL · ${done.length} / 59</span><h1>A saját mintáim</h1></div>
 <select id="focusTest" aria-label="Kiemelt kérdőív">${[...done,...ids.filter(k=>!latest(k))].map(k=>`<option value="${k}" ${k===pick?'selected':''}>${latest(k)?'✓ ':''}${esc(C[k].title)}</option>`).join('')}</select></div>
 <div class="profilegrid"><section class="pane"><span class="tag">${esc(m.cat)}</span><h2>${esc(m.title)}</h2>
 ${r?`<small>Legutóbb · ${stamp(r.time)}</small><p>${clean(r.h||m.what)}</p>${pick==='bf'?radar(r,prev)+practiceLink(pick):explorer(r)}
 ${rows.map(([k,[name,v,lo,hi]])=>{
  const earlier=prev?.d[k],comparable=earlier&&earlier[0]===name&&earlier[2]===lo&&earlier[3]===hi
  return `<div class="axis"><div class="row"><strong>${clean(name)}</strong><b>${fmt(v)}</b></div><progress max="${hi-lo}" value="${v-lo}"></progress><div class="row"><small>${lo} – ${hi}</small><small>${comparable?'Előző mérés · '+fmt(earlier[1]):''}</small></div></div>`
 }).join('')}
 <p>${clean(m.limit)}</p><a class="btn" href="#result/${r.time}">Részletes értelmezés →</a>`:`<p>${clean(m.what)}</p><p>Kitöltés után itt láthatod az egyes skálák értékeit és a változást a korábbi méréshez képest.</p>`}
 <div class="tools"><a class="tag" href="#info/${pick}">${r?'Ismétlés':'Kérdőív indítása'} · ${m.min} perc →</a></div>
 </section><section class="pane"><span class="tag">KAPCSOLÓDÁSI TÉRKÉP</span><h3>${clean(m.q)}</h3>
 <p>Válassz egy másik nézőpontot. A vonalak tematikus kapcsolatot jelölnek. A pontszámokból nem következik ok-okozati összefüggés.</p>
 <div class="branch">${links.map(k=>`<a href="#profile/${k}"><b>${esc(C[k].title)}</b><small>${latest(k)?'Kitöltve · '+stamp(latest(k).time):C[k].min+' perc'}</small><span>${clean(C[k].q)}</span></a>`).join('')}</div>
 </section></div>
 <section class="pane sp"><span class="tag">SAJÁT CÉLOK · ${goals.filter(g=>g.done).length} / ${goals.length} KÉSZ</span><h2>Mit próbálok ki?</h2>
 <form id="goalForm" class="tools"><input required maxlength="250" aria-label="Új cél" placeholder="Például pénteken felírok három feltöltő pillanatot."><input type="date" aria-label="Határidő"><button class="btn">Cél hozzáadása</button></form>
 <small>Az új cél ehhez a kérdőívhez kapcsolódik · ${esc(m.title)}</small>
 ${goals.map((g,j)=>`<div class="row goal"><label><input data-goal="${j}" type="checkbox" ${g.done?'checked':''}><span>${esc(g.text)}</span></label><a class="tag" href="#profile/${g.id}">${esc(C[g.id].n)} ${esc(g.due)}</a><button data-drop="${j}">Törlés</button></div>`).join('')}</section>`
 if(pick==='bf')connectRadar(r,prev);else if(r)bindExplorer(r)
 $('#focusTest').onchange=e=>location.hash='profile/'+e.target.value
 const refresh=()=>{save();profile(pick);$('#goalForm').scrollIntoView({block:'center'})}
 $('#goalForm').onsubmit=e=>{
  e.preventDefault()
  const [field,date]=e.target.elements
  if(!field.value.trim())return
  goals.unshift({time:Date.now(),id:pick,text:field.value.trim(),due:date.value,done:false});refresh()
 }
 main.querySelectorAll('[data-goal]').forEach(b=>b.onchange=()=>{goals[b.dataset.goal].done=b.checked;refresh()})
 main.querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>{if(confirm('Törlöd ezt a célt?')){goals.splice(+b.dataset.drop,1);refresh()}})
}
function offline(){
 const status=$('#offline')
 if(location.protocol==='file:'){status.textContent='Önálló fájl';return}
 if(!('serviceWorker' in navigator)){status.textContent='Csak online';return}
 const show=()=>status.textContent=navigator.onLine?'Offline használatra kész':'Offline mód'
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  show();window.addEventListener('online',show);window.addEventListener('offline',show)
 }).catch(()=>status.textContent='Offline mentés nem érhető el')
}
function personalReading(r){
 const pairs=Object.entries(r.d).map(([key,[name,value]])=>{
  const series=seriesFor(state.history,r.id,key,r)
  const before=series.at(-2)
  return before&&{name,value,before,delta:value-before.value}
 }).filter(Boolean)
 const prior=pairs.filter(p=>p.delta!==0)
 const context=state.notes.filter(n=>n.id===r.id&&n.time<=r.time).length
 const goal=state.goals.find(g=>!g.done&&g.id===r.id)
 return `<section class="pane reading"><small>SAJÁT VISZONYÍTÁSI PONT · ${stamp(r.time)}</small>
 <h3>${pairs.length?prior.length?prior.length+' skálán változott az értéked':'Az összevethető pontszámaid változatlanok':'Kiindulópont a következő méréshez'}</h3>
 ${pairs.length?`<p>${pairs.length} skálát lehet összevetni a korábbi méréseiddel. Minden sorban az előző, azonos nevű és tartományú skála szerepel.</p>
 ${(prior.length?prior:pairs).slice(0,3).map(p=>`<div class="row"><span>${clean(p.name)} · ${dateOnly(p.before.time)}</span><b>${fmt(p.before.value)} → ${fmt(p.value)} (${deltaText(p.delta)})</b></div>`).join('')}
 <p>${prior.length?'Mi történt másképp a két kitöltés idején? A változás iránya önmagában nem minősíti az eredményt.':'Mi maradt hasonló a két időszakban, és mit nem tükröz a pontszám?'}</p>`:`<p>${clean(C[r.id].what)} Írj le egy konkrét helyzetet, amelyre válaszadás közben gondoltál.</p>`}
 <p>${clean(C[r.id].period)} · ${context} korábbi naplóbejegyzés</p>
 <div class="tools"><a class="tag" href="#notes/${r.id}/${prior.length?1:0}">Gondold végig · ${clean(guide[r.id][prior.length?1:0])} ↗</a>
 <a class="tag" href="#profile/${r.id}">${goal?'Aktív célom megnyitása':'Célt választok'} →</a></div></section>`
}
const hubKey='psyche-center-v1'+(slot==='1'?'':'-'+slot)
function hubPrefs(raw,minutes,fallback){
 let prefs
 try{if(!temporary&&!db?.encrypted)prefs=JSON.parse(localStorage.getItem(hubKey))}catch{}
 const duration=v=>['0','5','10','20','30'].includes(v)
 return {index:validTheme(raw)?Number(raw):validTheme(prefs?.theme)?Number(prefs.theme):fallback,
  budget:duration(minutes)?minutes:duration(prefs?.budget)?prefs.budget:'0'}
}
function rememberHub(theme,budget){
 if(temporary||db?.encrypted&&theme!=null)return false
 try{
  if(theme==null)localStorage.removeItem(hubKey)
  else localStorage.setItem(hubKey,JSON.stringify({theme,budget}))
  return true
 }catch{return false}
}
function center(raw){
 const recent=state.history[0], drafts=ids.filter(started).sort((a,b)=>(state.drafts[b].updated||0)-(state.drafts[a].updated||0))
 const goals=state.goals.filter(g=>!g.done)
 const anchor=drafts[0]||goals[0]?.id||recent?.id||state.favorites[0]||'who5'
 const {index,budget:selected}=hubPrefs(raw,location.hash.split('/')[2],Math.max(0,clusters.findIndex(c=>c[2].includes(anchor))))
 const [title,question,list,reflection]=clusters[index]
 const done=ids.filter(k=>latest(k)),count=list.filter(k=>latest(k)).length
 const row=state.history.find(x=>list.includes(x.id))
 main.innerHTML=`<section class="hubHero"><div><small>Ψ &nbsp; PSYCHE 10.2 &nbsp; / &nbsp; SAJÁT KÖZPONT</small>
 <h1>${done.length?'Hol tartok most?':'Mivel kezdjem?'}</h1>
 <p>${state.history.length} mérés · ${drafts.length} folyamatban · ${goals.length} aktív cél</p>
 <a href="#overview/${index}">Összkép ↗</a> &nbsp; <a href="#reports">Riportok ↗</a> &nbsp; <a href="#month">Havi áttekintés ↗</a></div>
 <div class="dial" style="--pct:${100*done.length/ids.length}%"><div><strong>${done.length} / ${ids.length}</strong><span>kitöltött teszt</span></div></div></section>
 ${practiceLink(row?.id||list[0])}<div class="hubGrid"><section class="pane"><small>01 &nbsp; / &nbsp; SAJÁT ÚTVONAL</small><h2>${question}</h2>
 <div class="tools"><label>Téma<select id="hubTheme">${clusters.map(([n],i)=>`<option value="${i}" ${index===i?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>Időkeret<select id="budget"><option value="0">Korlátlan</option>${[5,10,20,30].map(t=>'<option value="'+t+'">'+t+' perc</option>').join('')}</select></label></div>
 <div class="tools"><button id="hubReset">Automatikus beállítások visszaállítása</button><small role="status" id="hubStatus">${temporary||db?.encrypted?'A téma és az időkeret csak erre a munkamenetre szól.':'A téma és az időkeret módosítását ezen az eszközön mentjük.'}</small></div>
 ${list.some(k=>optionalTests.includes(k))?'<label class="optTests"><input type="checkbox" id="optionalTests"> Szűrők és érzékeny kérdőívek is szerepelhetnek az ajánlásban</label>':''}
 <div id="nextSteps" aria-live="polite"></div></section>
 <section class="pane"><small>02 &nbsp; / &nbsp; ${title.toUpperCase()} · ${count}/${list.length}</small>
 ${row?`<h2>${esc(C[row.id].title)}</h2><small>${stamp(row.time)}</small>${crisisBlock(crisisKindsOfRow(row))}${timeline(row)}<a class="tag" href="#result/${row.time}">Eredmény és értelmezés →</a>`:`<h2>Az első mérés előtt</h2><p>${reflection}</p><a class="tag" href="#overview/${index}">Tématérkép →</a>`}
 <h3>Az útvonal kérdőívei</h3>${list.map(k=>`<a class="hubLine" href="#${started(k)?'test/'+k:latest(k)?'result/'+latest(k).time:'info/'+k}">${esc(C[k].title)}<b>${started(k)?'Folytatás':latest(k)?'Kész ✓':C[k].min+' p'}</b></a>`).join('')}</section></div>
 <section class="pane sp"><h2>Folyamatban</h2>${drafts.map(k=>`<a class="hubLine" href="#test/${k}">${esc(C[k].title)}<b>${answered(k)}/${C[k].count} →</b></a>`).join('')||'<p>Nincs félbehagyott teszted.</p>'}
 ${goals.map(g=>`<a class="hubLine" href="#profile/${g.id}">${esc(g.text)}<b>Cél →</b></a>`).join('')}
 <div class="tools"><a class="tag" href="#profile">Célok és profil →</a><a class="tag" href="#paths">Vezetett utak →</a><a class="tag" href="#notes">Napló →</a></div></section>`
 const budget=$('#budget'),theme=$('#hubTheme')
 budget.value=selected
 function remember(){
  const ok=rememberHub(theme.value,budget.value)
  $('#hubStatus').textContent=ok?'A témát és az időkeretet megjegyeztem ezen az eszközön.':'A beállítást csak most tudod használni.'
  return ok
 }
 theme.onchange=()=>{
  const ok=remember()
  location.hash='center/'+theme.value+'/'+budget.value
  if(!ok)statusLine.textContent='A választás csak erre a munkamenetre szól.'
 }
 $('#hubReset').onclick=()=>{
  if(!temporary&&!rememberHub(null)){ $('#hubStatus').textContent='Nem sikerült törölni a beállítást.';return }
  history.replaceState(null,'','#center')
  route()
  $('#hubStatus').textContent='Automatikus témaválasztás, korlátlan időkeret.'
 }
 function plan(){
  const allow=$('#optionalTests')?.checked
  const {choices,pick}=chooseStep({list,C,goals,favorites:state.favorites,started,answered,latest,linked:row&&related(row.id),minutes:+budget.value,allow})
  const hidden=!allow&&list.some(k=>optionalTests.includes(k)&&(started(k)||!latest(k)))
  const why=['Már elkezdted, a válaszaid megvannak.','Aktív célod kapcsolódik hozzá.','A kedvenceid között van.','Kapcsolódik a téma legutóbbi méréséhez.','A témán belül ez a legrövidebb elérhető új teszt.']
  const k=pick?.k
  $('#nextSteps').innerHTML=`<div class="taskBox">${pick?`<small>AJÁNLOTT LÉPÉS · KB. ${pick.time} PERC</small><h3>${esc(C[k].title)}</h3><p>${why[pick.rank]}</p><p>${clean(C[k].what)}</p><a class="btn" href="#${started(k)?'test':'info'}/${k}">${started(k)?'Folytatom':'Megnézem a tesztet'} →</a>`:`<h3>${choices.length?'A legrövidebb teszt is több időt kér':hidden?'A további tesztek külön választhatók':'Ezt a témát már körbejártad'}</h3><p>${choices.length?'Válassz hosszabb időkeretet, vagy írj egy rövid jegyzetet.':hidden?'A témához tartozó összes kérdőívet eléred a listából.':'Tekintsd át a méréseidet, vagy válassz másik témát.'}</p>`}</div>
  <h3>Rövid önreflexió</h3><p>${reflection}</p><a class="tag" href="#notes/overview/${index}">Naplóbejegyzés →</a>
  <details><summary>Mi alapján ajánlunk?</summary>A kiválasztott témában a hátralévő idő becslése után a félbehagyott tesztek, célok, kedvencek és kapcsolódó kérdőívek élveznek elsőbbséget. A pontszámaid nem befolyásolják a sorrendet.</details>`
 }
 if($('#optionalTests'))$('#optionalTests').onchange=plan
 budget.onchange=()=>{
  remember()
  history.replaceState(null,'','#center/'+index+'/'+budget.value)
  plan()
 };plan();if(row)bindTimeline(row)
}
function inspectPoint(input){
 const section=input.closest('.evolution'),links=section.querySelectorAll('details a'),idx=Number(input.value)
 section.querySelectorAll('circle').forEach((el,i)=>el.classList.toggle('chosenPoint',i===idx))
 const target=section.querySelector('.scrub a')
 target.href=links[idx].href
 target.textContent=links[idx].firstChild.textContent+' · '+links[idx].lastChild.textContent
 input.setAttribute('aria-valuetext',target.textContent)
}
main.addEventListener('input',e=>{if(e.target.matches('.scrub input'))inspectPoint(e.target)})
main.addEventListener('click',e=>{
 if(!e.target.matches('.evolution circle'))return
 const section=e.target.closest('.evolution'),input=section.querySelector('.scrub input')
 input.value=Array.from(section.querySelectorAll('circle')).indexOf(e.target)
 inspectPoint(input)
})
const practiceActions=[
 'Tervezz be öt perc pihenőt egy zsúfolt napszakban. Figyeld meg, mi változik utána.',
 'Kérj egy számodra kényelmes, apró segítséget valakitől, akiben megbízol.',
 'Egy feladat előtt írd le, mit mondanál egy barátodnak ugyanebben a helyzetben. Próbáld magadnak is elmondani.',
 'Válassz egy fontos értéket, és szánj tíz percet egy hozzá illő tevékenységre.',
 'Egy hétköznapi tevékenység közben figyelj meg három hangot vagy színt a környezetedben.',
 'Egy könnyen kezelhető helyzetben válaszd szét, mi történt ténylegesen, és mit gondoltál róla.',
 'Egy beszélgetésben foglald össze a saját szavaiddal, amit hallottál, és kérdezz rá, jól értetted-e.',
 'Fogalmazz meg magadnak egy mondatot egy személyes határodról. Eldöntheted, megtartod-e magadnak.',
 'Keress egy apró változtatást, amitől kényelmesebben érzed magad, például igazíts a székeden.',
 'Válassz egy mostanában bevált készséget, és alkalmazd egy másik, kis feladatban.',
 'Tegyél egy rövid, figyelmet igénylő feladatot arra az időre, amikor általában éberebb vagy.',
 'Ismételj meg egy apró örömet az elmúlt hétből, és jegyezd fel, milyen volt most.',
 'Egy hétköznapi szokás előtt állj meg egy pillanatra, és jegyezd fel, mi indította el.'
]
const practiceLabels=['Helyzet','Megfigyelés','Kivétel','Szükséglet','Kísérlet','Visszajelzés','Összegzés']
function practicePrompt(id,i){
 const [first,second,third]=guide[id]
 const q=[first,C[id].q+' Milyen körülmények között történt?',second+' Mikor alakult ez másképp?',third+' Mi segítene most?', practiceActions[clusters.findIndex(c=>c[2].includes(id))]+' Mikor és hol próbálod ki?', 'Mi történt, amikor kipróbáltad? Ha elmaradt, mi tenné könnyebbé?', 'Nézd át az első feljegyzésed. Mit folytatnál a következő héten, és mit engednél el?'][i]
 return '7 nap · '+C[id].n+' · '+(i+1)+'. nap · '+practiceLabels[i]+'\n'+q
}
function practiceEntries(id){
 return practiceLabels.map((_,i)=>state.notes.find(n=>n.id===id&&(n.step===i||n.step==null&&n.text.startsWith('7 nap · '+C[id].n+' · '+(i+1)+'. nap · '))))
}
function practiceLink(id){
 const count=practiceEntries(id).filter(Boolean).length
 return `<a class="practiceLink" href="#practice/${id}"><span>7 nap · ${esc(C[id].n)}</span><b>${count?count+'/7 nap · Megnyitás':'Személyes program'} →</b></a>`
}
function practice(raw){
 const lastNote=state.notes.find(n=>ids.includes(n.id)&&n.text.startsWith('7 nap · '))
 const id=ids.includes(raw)?raw:lastNote?.id||state.history[0]?.id||'who5'
 const entries=practiceEntries(id),count=entries.filter(Boolean).length,next=entries.findIndex(n=>!n)
 const goal=state.goals.find(g=>g.id===id&&!g.done)
 main.innerHTML=`<section class="hubHero"><div><small>7 NAP · ÖNREFLEXIÓ</small><h1>${esc(C[id].title)}</h1>
 <p>${clean(C[id].q)}</p><a href="#profile/${id}">Profil és célok ↗</a></div>
 <div class="dial" style="--pct:${100*count/7}%"><div><strong>${count} / 7</strong>nap kész</div></div></section>
 <div class="tools"><label>Program választása<select id="practicePick">${ids.map(k=>`<option value="${k}" ${k===id?'selected':''}>${esc(C[k].title)}${practiceEntries(k).some(Boolean)?' · '+practiceEntries(k).filter(Boolean).length+'/7':''}</option>`).join('')}</select></label>
 ${next>=0?`<a class="btn" href="#notes/${id}/day-${next}">${next+1}. nap · ${practiceLabels[next]} →</a>`:'<a class="btn" href="#month">Havi visszatekintés →</a>'}</div>
 <p>Haladj a saját tempódban. A naplóba mentett válasz jelöli késznek az adott napot. A bejegyzés törlésével a jelölés is eltűnik.</p>
 ${goal?'<p class="taskBox">Aktív célom · '+esc(goal.text)+'</p>':''}
 <div class="practiceDays">${entries.map((note,i)=>`<section class="pane ${i===next?'today':''}"><small>${i+1}. NAP · ${note?'KÉSZ':i===next?'KÖVETKEZŐ':'GYAKORLAT'}</small><h3>${practiceLabels[i]}</h3>
 <p>${clean(practicePrompt(id,i).split('\n').slice(1).join(' '))}</p>
 ${note?`<details><summary>${stamp(note.time)} · Válaszom</summary><p class="note">${esc(note.text.split('\n\n').slice(1).join('\n\n'))}</p></details>`:''}
 <a class="tag" href="#notes/${id}/day-${i}">${note?'Új bejegyzés':'Válaszolok'} →</a></section>`).join('')}</div>`
 $('#practicePick').onchange=e=>location.hash='practice/'+e.target.value
}
function dimensions(r){
 return Object.entries(r.d).filter(([,d])=>d[3]>d[2])
}
function explorer(r){
 const axes=dimensions(r)
 if(!axes.length)return practiceLink(r.id)
 return `<section class="pane explorer"><small>SKÁLÁK · ${esc(C[r.id].n)}</small><h3>Mit mutat a mérés?</h3>
 <label>Vizsgált skála<select id="axisPick">${axes.map(([k,d],i)=>`<option value="${i}">${i+1}. ${clean(d[0])}</option>`).join('')}</select></label>
 <div id="axisView" aria-live="polite"></div>${practiceLink(r.id)}</section>`
}
function bindExplorer(r){
 const select=$('#axisPick')
 if(!select)return
 const axes=dimensions(r)
 function draw(){
  const idx=+select.value,[key,[name,v,lo,hi]]=axes[idx],series=seriesFor(state.history,r.id,key,r)
  const past=series.slice(0,-1),prev=past.at(-1),stats=measures(past)
  const n=axes.length,point=(i,f)=>[160+114*f*Math.sin(i*2*Math.PI/n),160-114*f*Math.cos(i*2*Math.PI/n)]
  const ring=f=>axes.map((_,i)=>point(i,f)).join(' ')
  const pct=Math.round(100*(v-lo)/(hi-lo))
  const chart=n>=3?`<svg viewBox="0 0 320 320" class="spider" role="group" aria-label="Skálák a saját tartományukban">
   ${[.25,.5,.75,1].map(f=>`<polygon points="${ring(f)}" stroke="currentColor" opacity=".22" fill="none"/>`).join('')}
   <polygon points="${axes.map(([,d],i)=>point(i,(d[1]-d[2])/(d[3]-d[2]))).join(' ')}" fill="#309f923b" stroke="currentColor" stroke-width="2"/>
   ${axes.map(([,d],i)=>{const [x,y]=point(i,1.21),[u,w]=point(i,1)
    return `<g role="button" tabindex="0" data-spoke="${i}" aria-label="${clean(d[0])}" aria-pressed="${i===idx}"><path d="M160 160L${u} ${w}" stroke="currentColor" opacity="${i===idx?1:.13}"/><circle cx="${x}" cy="${y}" r="13" fill="${i===idx?'#b45309':'#155565'}"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="white" font-size="12">${i+1}</text></g>`}).join('')}</svg>`:''
  $('#axisView').innerHTML=chart+`<div class="taskBox"><h3>${clean(name)} · ${fmt(v)}</h3>
  <progress max="${hi-lo}" value="${v-lo}"></progress><p>${fmt(lo)}–${fmt(hi)} · A pontod a skála minimumától a teljes tartomány ${pct}%-ánál van. Ez nem népességi percentilis.</p>
  ${prev?`<p>Az előző mérésed ${fmt(prev.value)} volt (${dateOnly(prev.time)}). ${v===prev.value?'Most is ugyanennyi.':('A különbség '+deltaText(v-prev.value)+' pont.')} ${past.length>1?'A korábbi '+past.length+' mérésed mediánja '+fmt(stats.median)+'.':''}</p>`:'<p>Ez az első összevethető értéked ezen a skálán.</p>'}
  <p>${clean(C[r.id].period)} · ${clean(C[r.id].limit)}</p>
  <p>${prev&&v!==prev.value?'Gondolj a két időszak közti különbségekre. ':''}${clean(guide[r.id][prev?v===prev.value?2:1:0])}</p>
  <a class="tag" href="#notes/${r.id}/${prev?v===prev.value?2:1:0}">Válasz a naplóban →</a></div>`
  for(const g of document.querySelectorAll('[data-spoke]')){
   const choose=()=>{select.value=g.dataset.spoke;draw();document.querySelectorAll('[data-spoke]')[+select.value].focus({preventScroll:true})}
   g.onclick=choose
   g.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();choose()}}
  }
 }
 select.onchange=draw;draw()
}
function links4(list){
 return '<div class="grid">'+list.map(([hash,name,desc],i)=>`<a href="#${hash}" class="card"><small>0${i+1} ↗</small><h3>${name}</h3><p>${desc}</p></a>`).join('')+'</div>'
}
function duo(){
 main.innerHTML=`<h1>Két nézőpont</h1><a class="readChip" href="#partners">Teszteredmények összevetése →</a><p>Válasszatok egy közös helyzetet. Mindketten a saját élményeteket értékeljétek 0 és 10 között. Az összevetés csak mindkét fél jóváhagyása után látszik, és az oldal elhagyásakor eltűnik.</p>
 <div class="hubGrid">${['A','B'].map(w=>`<section class="pane" id="person${w}"><h2>${w} résztvevő</h2>${['Figyelem','Bizalom','Közös idő','Együttműködés','Saját tér'].map((name,i)=>`<label class="meter">${name}<input type="range" min="0" max="10" value="5" data-name="${name}"><output>5</output></label>`).join('')}<button class="btn">Megosztom a válaszaimat</button></section>`).join('')}</div><div id="shared"></div><button id="clearDuo">Válaszok törlése</button>`
 const answers={}
 for(const person of ['A','B']){
  const pane=$('#person'+person)
  pane.querySelectorAll('input').forEach(el=>el.oninput=()=>el.nextElementSibling.value=el.value)
  pane.querySelector('button').onclick=()=>{
   answers[person]=[...pane.querySelectorAll('input')].map(e=>[e.dataset.name,+e.value])
   pane.textContent=person+' · Megosztás jóváhagyva'
   if(answers.A&&answers.B)$('#shared').innerHTML='<h3>Miben hasonlít a nézőpontunk?</h3>'+answers.A.map(([name,v],i)=>`<div class="hubLine">${name}<b>A · ${v} &nbsp; B · ${answers.B[i][1]}</b></div>`).join('')+'<p>Válasszatok egy területet. Mit jelentene egy apró változás mindkettőtöknek?</p>'
  }
 }
 $('#clearDuo').onclick=duo
}
function more(){
 main.innerHTML='<h1>Továbbiak</h1>'+nav7()+'<div class="tabs50"><a href="#patterns">Mintázatok</a><a href="#books">Könyvtár</a><a href="#partners">Párban</a></div>'+links4([['settings','Adatok és védelem','Zárolás, mentés, visszaállítás, privát használat'],['reports','Riportok','Kijelölt mérések és nyomtatható lapok'],['history','Eredményeim','Korábbi mérések, ismétlések és törlés'],['compare','Összehasonlítás','Két mérés egy nézetben'],['library','Tudástár','Módszerek, források és korlátok'],['quality','Forrásjegyzék','Az 59 kérdőív ellenőrzési állapota'],['map','Térkép','Tesztek és célok témakörönként'],['center','Ajánlások','Szűrés időkeret és téma szerint'],['card','Profilkártya','Fő dimenziók radarral és lollipop sorokkal, nyomtatható'],['audit','Tartalmi kimutatás','Szószám, szint, forrásszám és ellenőrzés dátuma']])
}
function progressPage(){
 main.innerHTML='<h1>Fejlődés</h1>'+nav7()+'<div class="tabs50"><a href="#plan6/0">30 / 60 / 90 nap</a><a href="#reflect6">Önreflexió</a><a href="#journal6">Idővonal</a></div><div class="tabs50"><a href="#focus">Heti fókusz</a><a href="#training">Önbizalom-edzés</a><a href="#partners">Páros összevetés</a><a href="#paths">Olvasási utak</a></div>'+practiceLink(state.notes.find(n=>n.step!=null)?.id||state.history[0]?.id||'who5')+links4([['day','Napi állapot','Hét rövid skála és egy gondolat'],['periods','Időszakok','Két tetszőleges időszak és együttjárások'],['duo','Két nézőpont','Közös gyakorlat két résztvevővel'],['timeline','Idővonal','7 és 30 napos átlagok, hőtérkép, események'],['wheel','Életkerék','Nyolc életterület saját értékelése'],['exercise','Műhely','20 önreflexiós gyakorlat és saját kérdéssor'],['notes','Napló','Feljegyzések és címkék'],['paths','Vezetett utak','Összetartozó kérdőívek'],['program','30 napos programok','Egyensúly, kapcsolódás, fejlődés'],['month','Havi összegzés','Célok, jegyzetek és mérések'],['profile','Saját célok','Válassz tesztet és határidőt'],['checkin','Napi check-in','Hangulat, energia, alvás 10 másodperc alatt'],['series','Mérések idősora','Témánként, azonos skálán, jegyzetekkel és check-in heti átlaggal'],['reminders','Emlékeztetők','Jegyzet, check-in, újramérés; csak az oldalon belül']])+weekly()
}
function today(){
 const done=ids.filter(k=>latest(k)),draft=ids.filter(started).sort((a,b)=>(state.drafts[b].updated||0)-(state.drafts[a].updated||0))[0]
 const active=state.notes.find(n=>n.step!=null&&practiceEntries(n.id).some(x=>!x))?.id
 const reminders=Object.entries(state.log||{}).filter(([k,v])=>k.startsWith('custom-1-')&&ids.includes(v.text)&&v.time<=Date.now())
 const day=state.log?.['day-'+localDay()],goal=state.goals.filter(x=>!x.done).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))[0]
 const next=draft||active||goal?.id||state.history[0]?.id
 const target=draft?'test/'+draft:active?'practice/'+active:goal?'profile/'+goal.id:done.length?'portrait':'center'
 const label=draft?'Folytatás · '+C[draft].n:active?'Mai gyakorlat · '+C[active].n:goal?'Célom megnyitása':done.length?'Profilom megnyitása':'Segíts tesztet választani'
 const hr=new Date().getHours()
 main.innerHTML=`<section class="welcome"><div><small>${new Date().toLocaleDateString('hu-HU',{weekday:'long',month:'long',day:'numeric'}).toUpperCase()} &nbsp; / &nbsp; PSYCHE 10.2</small>
 <h1>${draft?'Folytasd a saját tempódban.':day?'Mire figyelsz ma?':hr<11?'Hogy indul a napod?':hr<18?'Hogy vagy most?':'Milyen volt a napod?'}</h1>
 <p>${draft?answered(draft)+' / '+C[draft].count+' válasz · '+esc(C[draft].title):day?'A mai bejegyzésed elkészült.':'Egy perc magadra. Rögzítsd, hogyan érzed magad.'}</p>
 <div class="tools"><a class="btn" href="#${draft||day?target:'day'}">${draft||day?esc(label):'Napi állapot →'}</a><a href="#${draft||day?'day':target}">${draft||day?day?'Mai bejegyzés':'Napi állapot':esc(label)} ↗</a></div></div>${hero6()}</section>${gateway9()}<div class="tabs50"><a href="#library10">Olvasó</a><a href="#lexicon">Enciklopédia</a><a href="#model">Működésem</a><a href="#network">Háló</a><a href="#book7">Saját könyv</a><a href="#portrait">Térkép</a><a href="#reflect6">Heti önreflexió</a><a href="#plan6/0">Saját útvonal</a><a href="#books">Könyvtár</a></div>
 <div class="quick"><a href="#portrait"><b>${done.length}/59</b>Teszt</a><a href="#timeline"><b>${surveyRows(state.log,7).length}/7</b>Naplózott nap</a><a href="#profile"><b>${state.goals.filter(g=>!g.done).length}</b>Aktív cél</a></div>
 ${reminders.map(([key,x])=>`<div class="hubLine"><a href="#info/${x.text}">Újramérés · ${esc(C[x.text].title)} →</a><button data-dismiss="${key}">Elvetés</button></div>`).join('')}
 ${remindersHtml(dueReminders(state))}
 <section class="pane ci10-card" id="ciCard"><h2>Napi check-in · 10 másodperc</h2>${checkinForm(state.log?.[checkinKey(localDay())],localDay())}</section>
 ${goal?`<a class="practiceLink" href="#profile/${goal.id}">${esc(goal.text)}<b>${goal.due?goal.due<=localDay()?'Esedékes · '+goal.due:goal.due:'Célom'} →</b></a>`:''}
 ${next?practiceLink(active||next):''}
 ${links4([['center','Mi fér bele ma?','Ajánlás időkeret és téma szerint'],['home','Tesztkönyvtár','59 kérdőív, keresés és kedvencek'],['exercise','Önismereti műhely','20 gyakorlat a hétköznapokra']])}
 ${!temporary&&state.history.length&&(!state.log?.['custom-0']||Date.now()-state.log['custom-0'].time>30*86400000)?'<a class="hubLine" href="#settings">Ideje biztonsági mentést készíteni ↗</a>':''}`
 main.querySelectorAll('[data-dismiss]').forEach(b=>b.onclick=()=>{delete state.log[b.dataset.dismiss];save();today()})
 main.querySelectorAll('[data-snooze]').forEach(b=>b.onclick=()=>{state.log??={};snooze(state.log,+b.dataset.snooze);save();today()})
 bindCheckin()
}
function portrait(){
 const index=Number(location.hash.split('/')[1]||0)
 const count=ids.filter(k=>latest(k)).length
 const hits=patterns50(state.history).fired
 main.innerHTML=`<div class="row"><h1>Profilom 360°</h1><a class="tag" href="#patterns">Mintázatok · ${hits.length} jelzés →</a></div>
 <a class="pill9" href="#insight9">Tesztek közös nézete ↗</a>${portrait6(clusters,latest,C,index,hits)}${nav7()}
 <a class="btn" href="#profile">Skálák és célok →</a>
 <div class="tools"><a href="#card">Profilkártya</a><a href="#series">Idősorok</a><a href="#history">Eredményeim</a><a href="#compare">Összehasonlítás</a><a href="#reports">Riportok</a><button id="portraitPrint">PDF / nyomtatás</button></div>
 <p>${count} / 59 teszt · A sávok a kitöltöttséget mutatják. A témáknak nincs közös pontszámuk.</p>
 <div class="grid portraitGrid">${clusters.map(([name,q,list],i)=>{
 const finished=list.filter(k=>latest(k)),last=state.history.find(r=>list.includes(r.id))
 return `<article class="card">${art(i)}<div class="row"><h3>${name}</h3><b>${finished.length} / ${list.length}</b></div>
 <progress max="${list.length}" value="${finished.length}"></progress><p>${q}</p>
 ${last?`<a class="hubLine" href="#result/${last.time}">${esc(C[last.id].n)} · ${dateOnly(last.time)} ↗</a>`:''}
 <a class="tag" href="#overview/${i}">Tématérkép →</a> <a class="tag" href="#center/${i}">Terv →</a></article>`
 }).join('')}</div>`
 $('#theme6').onchange=e=>location.hash='portrait/'+e.target.value
 $('#portraitPrint').onclick=()=>window.print()
}
function bindCheckin(){
 const form=$('#ciForm');if(!form)return
 form.onsubmit=async e=>{
  e.preventDefault()
  const msg=$('#ciMsg'),day=msg.dataset.day,picks=[0,1,2].map(i=>form.querySelector(`input[name="ci${i}"]:checked`)?.value)
  if(picks.some(x=>!x)){msg.textContent='Mindhárom sorban jelölj meg egy értéket.';return}
  state.log??={}
  state.log[checkinKey(day)]={time:Date.now(),text:'',values:picks.map(x=>checkinValue(+x))}
  const ok=await save()
  if(!$('#ciMsg'))return
  $('#ciMsg').textContent=ok?'Mentve · '+day:'Ebben a munkamenetben elérhető.'
  $('#ciSave').textContent='Módosítás mentése'
 }
}
function checkinView(){
 const day=localDay()
 panel(`<a href="#growth" class="tag">← Fejlődés</a><h1>Napi check-in</h1><p>Hangulat, energia és alvás egy-egy kattintással. Az értékek a mérési idősorok alatt heti átlagként jelennek meg. Nem diagnosztikai eszköz.</p>${checkinForm(state.log?.[checkinKey(day)],day)}`)
 bindCheckin()
}
function remindersView(){
 panel(remindersPage(reminderPrefs(state.log)))
 main.querySelectorAll('[data-pref]').forEach(b=>b.onchange=async()=>{
  const prefs=[...main.querySelectorAll('[data-pref]')].map(x=>x.checked)
  state.log??={};setReminderPrefs(state.log,prefs)
  const ok=await save()
  if($('#remMsg2'))$('#remMsg2').textContent=ok?'Mentve.':'Ebben a munkamenetben elérhető.'
 })
}
function cardView(){
 const families=cardFamilies(state.history,C),others=otherRadarTests(state.history,C)
 panel(profileCard(families,{others}))
 $('#cardPrint')?.addEventListener('click',()=>window.print())
 $('#cardPick')?.addEventListener('change',e=>{
  const f=e.target.value&&familyFor(state.history,C,e.target.value)
  $('#cardExtra').innerHTML=f?familyHtml(f):''
 })
}
function seriesEvents(){
 const ev=[]
 for(const n of state.notes)ev.push({t:n.time,kind:n.id&&C[n.id]?'Jegyzet · '+C[n.id].n:'Jegyzet',text:n.text,href:'notes'})
 for(const g of state.goals)ev.push({t:g.time,kind:'Cél',text:g.text,href:'profile/'+g.id})
 for(const [k,x] of Object.entries(state.log||{})){
  if(k.startsWith('exercise-')&&x.text)ev.push({t:x.time,kind:'Gyakorlat',text:x.text,href:'exercise/'+k.split('-')[1]})
  else if(k.startsWith('day-')&&x.text)ev.push({t:new Date(k.slice(4)+'T12:00:00').getTime(),kind:'Napi állapot',text:x.text,href:'day/'+k.slice(4)})
 }
 return ev
}
function seriesView(parts){
 const themeIx=validTheme(parts[1]||'')?+parts[1]:0,[title,question,list]=clusters[themeIx]
 const withData=list.filter(k=>state.history.filter(r=>r.id===k).length>=2)
 const test=withData.includes(parts[2])?parts[2]:withData[0]
 const latestRow=test&&latest(test),keys=latestRow?Object.keys(latestRow.d).filter(k=>(comparablePoints(state.history,test,k)?.pts.length||0)>=2):[]
 const key=keys.includes(parts[3])?parts[3]:keys.includes('total')?'total':keys[0]
 let figure=''
 if(test&&key){
  const m=comparablePoints(state.history,test,key)
  const weeks=weeklyCheckins(state.log||{},m.pts[0].t-7*86400000,m.pts.at(-1).t)
  figure=seriesFigure({label:m.label,min:m.min,max:m.max,pts:m.pts,events:seriesEvents(),weeks,stamp:dateOnly})
 }
 panel(`<a href="#portrait" class="tag">← Profilom</a><h1>Mérések idősora</h1><p>${esc(question)} Egy ábrán csak azonos kérdőív, azonos skála, azonos tartomány és azonos pontozási verzió szerepel. A ◆ jelek a jegyzeteid és gyakorlataid időpontját mutatják.</p>
 <div class="tools"><label>Témakör<select id="serTheme">${clusters.map(([n,,members],i)=>`<option value="${i}" ${i===themeIx?'selected':''}>${esc(n)} · ${members.filter(k=>state.history.filter(r=>r.id===k).length>=2).length} ismételt</option>`).join('')}</select></label>
 ${withData.length?`<label>Kérdőív<select id="serTest">${withData.map(k=>`<option value="${k}" ${k===test?'selected':''}>${esc(C[k].title)}</option>`).join('')}</select></label>`:''}
 ${keys.length?`<label>Skála<select id="serKey">${keys.map(k=>`<option value="${esc(k)}" ${k===key?'selected':''}>${clean(latestRow.d[k][0])}</option>`).join('')}</select></label>`:''}</div>
 ${figure||`<p>Ebben a témakörben még nincs ismételt mérés. Két mérés között legalább néhány napnak érdemes eltelnie. ${esc(title)} kérdőívei: ${list.map(k=>esc(C[k].n)).join(', ')}.</p><a class="btn" href="#home">Kérdőív választása</a>`}
 <p class="note10">Check-in sávok: ${Object.keys(state.log||{}).some(k=>k.startsWith('checkin-'))?'a napi check-in heti átlaga látszik az ábra alatt.':'még nincs check-in; a <a href="#checkin">napi check-in</a> után itt jelenik meg a heti átlag.'}</p>`)
 $('#serTheme').onchange=()=>{location.hash='series/'+$('#serTheme').value}
 if($('#serTest'))$('#serTest').onchange=()=>{location.hash='series/'+themeIx+'/'+$('#serTest').value}
 if($('#serKey'))$('#serKey').onchange=()=>{location.hash='series/'+themeIx+'/'+test+'/'+$('#serKey').value}
}
function quality(){
 main.innerHTML='<h1>Forrásjegyzék</h1><p>Az ellenőrzés az adatlapokra és a technikai pontozási próbákra terjed ki. A magyar változatok független szakmai ellenőrzése és a felhasználási engedélyek vizsgálata mind az 59 esetben nyitott. A saját gyakorlatok külön találhatók a Műhelyben.</p>'+ids.map(k=>`<details class="pane"><summary>${esc(C[k].title)} · ${references[k]?'forrásjegyzettel':'ellenőrzésre vár'}</summary><p>${clean(C[k].ver)}</p><p>${clean(C[k].limit)}</p>${sourceNote(k)}<a class="tag" href="#info/${k}">Adatlap →</a></details>`).join('')
}

const siteNav=[['today','Kezdőlap'],['home','Felfedezés'],['portrait','Profilom'],['growth','Fejlődés'],['more','Továbbiak']]
$('nav').innerHTML=siteNav.map(([path,label],i)=>'<a href="#'+path+'">'+navIcon(i)+label+'</a>').join('')
function route(){
 if(locked||stale)return

 const [view='today',id]=(location.hash.slice(1)||'today').split('/')
 const valid=ids.includes(id),r=state.history.find(x=>String(x.time)===id)
 if(view!=='test'||!valid){document.body.classList.remove('zen7');document.onfullscreenchange=null;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
 document.body.classList.toggle('focus4',view==='test'&&valid)
 if(db?.encrypted&&!$('#fastLock')){
 const button=document.createElement('button');button.id='fastLock';button.textContent='Zárolás';button.onclick=lockNow;$('#mode').after(button)
 }
 const area=view==='insight9'?2:view==='plan9'?3:['today','center'].includes(view)?0:['home','info','test','review','preview'].includes(view)?1:['portrait','profile','overview','result','compare','history','model','network','pairs7','book7','patterns','summary6','demo6','card','series'].includes(view)?2:['growth','periods','duo','day','wheel','exercise','timeline','program','paths','practice','month','notes','plan6','reflect6','journal6','focus','training','partners','lab7','checkin','reminders'].includes(view)?3:4
 document.querySelectorAll('header nav a').forEach((a,i)=>{a.classList.toggle('active',i===area);if(i===area)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 if(valid&&['info','test','review','preview'].includes(view)&&!tests[id]){
  const hash=location.hash
  panel('<p role="status">Kérdőív betöltése…</p>')
  ensureTest(id).then(()=>{if(location.hash===hash)route()}).catch(()=>{if(!locked&&location.hash===hash)panel('<p>A kérdőív nem érhető el. Ellenőrizd a kapcsolatot és frissítsd az oldalt.</p><a href="#home">Könyvtár</a>')})
  return
 }
 const life=()=>lifeViews({state,main,$,esc,fmt,save,stamp,notice,art})
 if(['library10','studio9','lesson9','chapter9','insight9','plan9'].includes(view))render9({main,state,save,view,id,groups:clusters})
 else if(['lexicon','work8','concept8','sources8'].includes(view))content8({main,view,id,key:location.hash.split('/')[2],state,save})
 else if(['model','network','lab7','pairs7','book7','themes'].includes(view))view7({view,id,state,main,save})
 else if(['plan6','reflect6','journal6'].includes(view))practice6({main,state,view,id,groups:clusters,C,save,esc,stamp,latest,route})
 else if(view==='summary6'){
  main.innerHTML=wheelSummary6(state.history,clusters,C,patterns50(state.history).fired,stamp)
  $('#print6').onclick=()=>window.print()
 }
 else if(view==='demo6'){
  const demo={id:'kotodes',d:{anx:['Szorongás',56,0,100],avo:['Elkerülés',24,0,100]}}
  main.innerHTML='<section class="pane"><small>FIKTÍV PÉLDA · NEM KERÜL AZ ELŐZMÉNYEKBE</small><h1>Mintaprofil</h1><a href="#portrait">← Saját térkép</a>'+scaleMap6(demo,{d:{anx:['Szorongás',61,0,100],avo:['Elkerülés',38,0,100]}})+Object.entries(demo.d).map(([key,final])=>scoreFold('kotodes',{key,name:final[0],value:final[1]},{final})).join('')+'</section>'
  bindMap6(main)
 }
 else if(['patterns','books','paths','partners','training','focus'].includes(view))studio50({view,id,main,state,save,esc,C,notice,route})
 else if(view==='read'&&valid)readPage(main,id,location.hash.split('/')[2],C)
 else if(view==='today')today()
 else if(view==='more')more()
 else if(view==='growth')progressPage()
 else if(view==='portrait')portrait()
 else if(view==='card')cardView()
 else if(view==='series')seriesView(location.hash.split('/'))
 else if(view==='checkin')checkinView()
 else if(view==='reminders')remindersView()
 else if(view==='audit')panel(auditPage(auditPublic))
 else if(view==='quality')quality()
 else if(view==='exercise')life().exercise(id)
 else if(view==='timeline')life().timelinePage()
 else if(view==='periods')life().periods()
 else if(view==='duo')duo()
 else if(view==='day'||view==='wheel')life().logPage(view,id)
 else if(view==='practice')practice(id)
 else if(view==='center')center(id)
 else if(view==='overview')synthesis(id)
 else if(view==='compare')pairView(id)
 else if(view==='program')journey(id)
 else if(view==='month')monthly(id)
 else if(view==='profile')profile(id)
 else if(view==='library')library()
 else if(view==='reports')reports()
 else if(view==='map')atlas(topics[Number(id)]||C[state.history[0]?.id]?.cat||topics[11])
 else if(view==='info'&&valid)info(id)
 else if(view==='review'&&valid)review(id,location.hash.split('/')[2])
 else if(view==='preview'&&valid)previewTest(id)
 else if(view==='test'&&valid)question(id)
 else if(view==='result'&&r)result(r)
 else if(view==='notes')notes(valid||id==='overview'||id==='week'||id==='course'?id:null)
 else if(view==='settings')settings()
 else if(view==='therapist')therapistView({main,parts:location.hash.slice(1).split('/'),tests,ensureTest,C,crisisKinds,crisisBlock,notice}).catch(e=>panel('<p>A terapeutamód nem nyitható meg: '+esc(e.message)+'</p><a href="#settings">← Beállítások</a>'))
 else if(view==='paths')routes()
 else if(view==='history')panel('<div class="row"><h2>Eredményeim</h2><a class="tag" href="#compare">Összehasonlítás →</a><a class="tag" href="#reports">Riport készítése →</a></div>'+Object.keys(state.drafts).map(card).join('')+(state.history.map(x=>`<a href="#result/${x.time}" class="card sp"><small>${stamp(x.time)}</small><h3>${esc(C[x.id].title)}</h3>${clean(x.h)} →</a>`).join('')||'<p>Itt találod majd a befejezett méréseidet.</p><a class="btn" href="#home">Tesztet választok</a>'))
 else home()
 main.focus();scrollTo(0,0)
}
readingHooks(main,()=>location.hash.startsWith('#result/')?state.history.find(x=>x.time===+location.hash.split('/')[1]):completedPreview())
offline()
open().then(()=>window.onhashchange=route)
