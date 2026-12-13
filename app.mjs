import {seal,unpack,mergeProfile} from './backup.mjs'
import {tests} from './bank.mjs'
import {catalog as C} from './catalog.mjs'
const $=s=>document.querySelector(s), main=$('main'),statusLine=$('#status')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const clean=x=>esc(String(x||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&'))
const stamp=t=>new Date(t).toLocaleString('hu-HU',{dateStyle:'medium',timeStyle:'short'})
const ids=Object.keys(C),empty=()=>({drafts:{},history:[],notes:[],goals:[],favorites:[]})
let state=empty(),db,query='',category='',short=false
function failed(){db=null;statusLine.textContent='Átmeneti mód · Frissítés előtt exportáld az adataidat'}
async function open(){
 try{
  db=await new Promise((ok,no)=>{
   const r=indexedDB.open('psyche-v1',1)
   r.onupgradeneeded=()=>r.result.createObjectStore('local')
   r.onsuccess=()=>ok(r.result)
   r.onerror=no
  })
  state=await new Promise((ok,no)=>{
   const r=db.transaction('local').objectStore('local').get('profile')
   r.onsuccess=()=>ok(r.result||empty())
   r.onerror=no
  })
  state.goals??=[];state.favorites??=[]
  statusLine.textContent='Helyi mentés ezen az eszközön'
 }catch{failed()}
 route()
}
function save(){
 if(!db)return
 try{
  const tx=db.transaction('local','readwrite')
  tx.onabort=failed
  tx.objectStore('local').put(state,'profile')
 }catch{failed()}
}
const paths=[
 ['Hogy vagyok most?','Jóllét, stressz és feltöltődés',['who5','pss','brs']],
 ['Mi mozgat?','Személyiség, értékek és célok',['bf','pvq','grit']],
 ['Hogyan kapcsolódom?','Kötődés, közelség és szükségletek',['ecr','ucla','bpns']],
 ['Mit jelez a testem?','Testérzetek, alvás és figyelem',['maia2','sci','maas']]
]
function card(id){
 const m=C[id],d=state.drafts[id]
 return `<a class="card" href="#info/${id}"><span class="tag">${esc(m.cat)}</span><h3>${esc(m.title)}</h3><p>${clean(m.what)}</p><div class="row"><small>${m.count} kérdés · ${m.min} perc</small>${d?Object.keys(d.a).length+' megválaszolva':state.history.some(x=>x.id===id)?'Ismétlés':'Megnézem'} →</div></a>`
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
function filter(){
 const found=ids.filter(id=>{
  const m=C[id],hit=tabFilter==='all'||(tabFilter==='star'&&state.favorites.includes(id))||(tabFilter==='draft'&&started(id))||(tabFilter==='fresh'&&!latest(id)&&!started(id))||(tabFilter==='done'&&latest(id))
  return hit&&(!category||m.cat===category)&&(!short||m.min<=5)&&norm([id,m.title,m.cat,m.what,m.n].join(' ')).includes(norm(query.trim()))
 })
 if(sortBy==='time')found.sort((a,b)=>C[a].min-C[b].min)
 if(sortBy==='name')found.sort((a,b)=>C[a].title.localeCompare(C[b].title,'hu'))
 if(sortBy==='recent')found.sort((a,b)=>Math.max(state.drafts[b]?.updated||0,latest(b)?.time||0)-Math.max(state.drafts[a]?.updated||0,latest(a)?.time||0))
 $('#count').textContent=found.length+' / '+ids.length+' teszt'
 $('#statusBar').innerHTML=filters().map(([key,title,n])=>`<button data-status="${key}" aria-pressed="${key===tabFilter}">${title} <small>${n}</small></button>`).join('')
 $('#list').innerHTML=found.map(id=>`<div class="tile">${card(id)}${bookmark(id)}</div>`).join('')||'<p>Nincs találat. Válassz másik szűrőt vagy jelölj meg egy tesztet a csillaggal.</p>'
}
function continuation(){
 const items=ids.filter(started).sort((a,b)=>(state.drafts[b].updated||0)-(state.drafts[a].updated||0))
 if(!items.length)return ''
 return `<section class="continue"><div class="row"><h3>Innen folytathatod</h3><a href="#history" class="tag">Összes →</a></div><div class="grid">${items.slice(0,3).map(k=>`<article class="card"><small>${answered(k)} / ${C[k].count} válasz</small><h3>${esc(C[k].title)}</h3><progress max="${C[k].count}" value="${answered(k)}"></progress><div class="row"><a href="#test/${k}">Folytatás →</a><a href="#preview/${k}">${answered(k)===C[k].count?'Eredmény':'Részeredmény'}</a></div></article>`).join('')}</div></section>`
}
function pairView(id){
 const available=ids.filter(k=>state.history.filter(r=>r.id===k).length>1)
 if(!available.length){panel('<h2>Mérések összehasonlítása</h2><p>Ugyanazt a kérdőívet legalább kétszer kell kitöltened. A korábbi mérésed megmarad.</p><a class="btn" href="#history">Eredményeim</a>');return}
 if(!available.includes(id))id=available[0]
 const list=state.history.filter(r=>r.id===id)
 const options=list.map((r,j)=>`<option value="${j}">${list.length-j}. mérés · ${stamp(r.time)}</option>`).join('')
 panel(`<span class="tag">ÖSSZEHASONLÍTÁS</span><h2>${esc(C[id].title)}</h2>
 <div class="pairFields"><label>Kérdőív<select id="pairTest">${available.map(k=>`<option value="${k}" ${k===id?'selected':''}>${esc(C[k].title)}</option>`).join('')}</select></label><label>Első mérés<select id="first">${options}</select></label><label>Második mérés<select id="second">${options}</select></label></div>
 <div id="differences" aria-live="polite"></div><p>A változás az adott skála pontjaiban értendő. Önmagában nem bizonyít javulást vagy romlást.</p><div class="tools"><button id="pairPrint">Nyomtatás / PDF</button><a href="#history">Eredményeim</a></div>`)
 $('#pairTest').onchange=e=>location.hash='compare/'+e.target.value
 $('#first').value='1'
 function draw(){
  const a=list[+$('#first').value],b=list[+$('#second').value]
  const common=Object.keys(a.d).filter(k=>a.d[k][2]===b.d[k]?.[2]&&a.d[k][3]===b.d[k]?.[3]&&a.d[k][0]===b.d[k]?.[0])
  $('#pairPrint').disabled=a===b||!common.length
  $('#differences').innerHTML=a===b?'<p>Válassz két különböző mérést.</p>':!common.length?'<p>Nincs közös skála.</p>':`<p>${stamp(a.time)} → ${stamp(b.time)}</p>`+common.map(k=>{
   const [label,v,lo,hi]=a.d[k],w=b.d[k][1],delta=w-v
   return `<article class="axis"><div class="row"><strong>${clean(label)}</strong><span class="tag">${delta>0?'+':''}${fmt(delta)} pont</span></div><small>Első · ${fmt(v)}</small><progress max="${hi-lo}" value="${v-lo}"></progress><small>Második · ${fmt(w)}</small><progress max="${hi-lo}" value="${w-lo}"></progress><small>Skála · ${lo}–${hi}</small></article>`
  }).join('')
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
function appearance(dark){
 document.body.classList.toggle('dark',dark)
 $('#mode').textContent=dark?'☀ Világos':'☾ Sötét'
 $('#mode').setAttribute('aria-pressed',String(dark))
}
let night=matchMedia('(prefers-color-scheme: dark)').matches
try{night=JSON.parse(localStorage.getItem('psyche-mode')??'null')??night}catch{}
appearance(night)
$('#mode').onclick=()=>{
 night=!night;appearance(night)
 try{localStorage.setItem('psyche-mode',JSON.stringify(night))}catch{}
}
function dashboard(done){
 const unfinished=Object.keys(state.drafts).filter(id=>ids.includes(id)&&started(id))
 return `<div class="summary"><a href="#profile"><b>${state.goals.filter(g=>!g.done).length}</b>Aktív cél · Profil ↗</a>
 <a href="#map"><b>${new Set([...done].map(id=>C[id].cat)).size} / 17</b>Felfedezett témák ↗</a>
 <a href="#history"><b>${state.history.length}</b>Elkészült mérés ↗</a>
 <a href="#history"><b>${unfinished.length}</b>Folyamatban ↗</a>
 <a href="#notes"><b>${state.notes.length}</b>Naplóbejegyzés ↗</a></div>
 ${state.history.length?`<details class="entry"><summary>Legutóbbi méréseim megjelenítése</summary>${state.history.slice(0,3).map(x=>`<a class="row sp" href="#result/${x.time}">${esc(C[x.id].title)}<small>${stamp(x.time)} →</small></a>`).join('')}</details>`:''}`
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
 const next=Object.keys(state.drafts).filter(started).sort((a,b)=>(state.drafts[b].updated||0)-(state.drafts[a].updated||0))[0], done=new Set(state.history.map(r=>r.id))
 const link=state.history.length?related(state.history[0].id):null
 const pick=next||(link&&!done.has(link)&&!optionalTests.includes(link)?link:null)||paths.flatMap(p=>p[2]).find(id=>!done.has(id)&&!optionalTests.includes(id))||'who5'
 main.innerHTML=`<section class="hero"><svg viewBox="-200 -200 400 400" aria-hidden="true">
 ${Array.from({length:36},(_,i)=>'<ellipse rx="87" ry="157" fill="none" stroke="#f8d5a5" stroke-width=".7" opacity=".58" transform="rotate('+i*5+') translate(0 -14)"/>').join('')}
 <circle r="41" fill="#ffe1ae"/><circle cx="142" cy="-108" r="7" fill="#fff"/><circle r="179" fill="none" stroke="white" opacity=".24"/></svg>
 <article><span class="tag">PSYCHE 3.5 · ÖNISMERETI TÉRKÉP · ${done.size} / 59</span>
 <h1>${next?'Folytasd ott, ahol abbahagytad.':done.size?'Merre indulnál tovább?':'Hogy vagy most, igazán?'}</h1>
 <p>${clean(C[pick].what)}</p><a class="btn" href="#${next?'test':'info'}/${pick}">${next?'Folytatás · ':''}${esc(C[pick].n)} · ${C[pick].min} perc →</a><button id="browse">Tesztkönyvtár ↓</button></article></section>
 <a class="overviewLink" href="#center">Saját központ · Időkeret, ajánlások és célok →</a><a class="tag" href="#overview">Személyes összkép · ${clusters.length} interaktív tématérkép és mérési előzmények →</a>${dashboard(done)}${continuation()}<div class="portals"><a href="#program"><small>01 / GYAKORLÁS</small><h3>30 napos programok →</h3></a><a href="#month"><small>02 / VISSZATEKINTÉS</small><h3>Havi összegzés →</h3></a></div>${weekly()}<div class="row" id="shelf"><h2>Tesztkönyvtár</h2><small id="count"></small></div>
 <div id="statusBar" class="tools"></div><div class="tools"><input type="search" aria-label="Keresés" placeholder="Keresés témára vagy tesztre…" value="${esc(query)}">
 <select aria-label="Témakör"><option value="">Minden témakör</option>${[...new Set(ids.map(id=>C[id].cat))].map(x=>'<option '+(x===category?'selected':'')+'>'+esc(x)+'</option>').join('')}</select>
 <select id="sortBy" aria-label="Rendezés"><option value="default">Alap sorrend</option><option value="time">Legrövidebb elöl</option><option value="recent">Legutóbbi elöl</option><option value="name">Név szerint</option></select><button aria-pressed="${short}" class="${short?'chosen':''}" id="quick">Legfeljebb 5 perc</button><button id="clear">Alaphelyzet</button></div><div class="grid" id="list"></div>`
 $('input').oninput=e=>{query=e.target.value;filter()}
 $('select').onchange=e=>{category=e.target.value;filter()}
 $('#browse').onclick=()=>$('#shelf').scrollIntoView()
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
 <small>${m.count} kérdés · kb. ${m.min} perc</small><p>${clean(m.what)}</p>${versionNote(m)}${sourceNote(id)}<p>${clean(m.who)} ${clean(m.period)}</p>
 <p>${clean(t.header?.intro)}</p><div class="warn">${clean(m.limit)}<br>Mire nem alkalmas? ${clean(m.notFor)}</div>
 <details><summary>Forrás és változat</summary>${clean(m.ver)}</details>
 <a class="btn" href="#test/${id}">${d?'Folytatás · '+Object.keys(d.a).length+' / '+m.count:'Kezdés'} →</a>
 ${d?'<button id="reset">Újrakezdés</button>':''}`)
 $('[data-star]').onclick=e=>updateStar(e.currentTarget)
 if(d)$('#reset').onclick=()=>{if(confirm('Törlöd a félbehagyott válaszokat?')){delete state.drafts[id];save();info(id)}}
}
const support='<p class="warn">Ha önsértéssel kapcsolatos gondolataid vannak, kérj még ma segítséget egy megbízható embertől vagy szakembertől. Közvetlen veszélyben hívd a helyi segélyhívót.</p>'
import {partial} from './partial.mjs'
let automatic=true
try{automatic=localStorage.getItem('psyche-auto')!=='off'}catch{}
function previewNote(id,sum){
 const reasons={pvq:'Az érték a már megválaszolt tételek átlagához viszonyított különbség. Minden új válasz módosíthatja.',kotodes:'Az első két tengely válaszainak átlagát 0–100 közé alakítjuk. A többi rész nem módosítja ezt a két számot.',tfeq:'Az eddigi válaszok skálánkénti átlaga 0–100 közé átszámítva.',pulse:'A jóllét négyszeres összeg, a kiégés átlag, a többi skála összeg.',kolbe:'A megválaszolt tételek átlaga az 1–10-es skálára átszámítva.',who5:'A már megadott válaszok pontösszege négyszeres szorzóval.',lotr:'Csak a pontozott állítások kerülnek az összegbe.',phq9:'Az első kilenc kérdés pontösszege. A kiegészítő kérdés nem növeli a pontszámot.'}
 const average=['ecr','smi','des','gott','brs','maas','bas','bscs','maia2','ysq','sisses','las','tki','grit','uwes','scs','obgy','bpns','cbi'].includes(id)
 return '<p>'+(reasons[id]||(average?'A megválaszolt tételek átlaga skálánként.':'A már megszerzett pontok összege skálánként.'))+'</p>'
}
function previewTest(id){
 const t=tests[id],d=state.drafts[id]
 if(!d){location.replace('#info/'+id);return}
 const {answers,groups,counts,sum}=partial(t,d.a),left=t.items.length-answers.length
 const full=left===0?t.evaluate(Object.fromEntries(t.items.map(i=>[i.n,t.options(i)[d.a[i.n]].v]))):null
 const risk=id==='phq9'&&d.a[9]>0
 panel(`<div class="row"><a class="tag" href="#test/${id}">← Vissza a kérdésekhez</a><small>${answers.length} / ${t.items.length} válasz</small></div>
 <h2>${full?'Eredmény áttekintése':'Részeredmény'}</h2><strong>${esc(C[id].title)}</strong>
 <progress value="${answers.length}" max="${t.items.length}"></progress>
 ${risk?support:''}
 <div class="reviewnotice"><a class="tag" href="#review/${id}">Válaszok áttekintése · ${d.flags?.length||0} jelölt →</a>${d.flags?.length?'<p>Mentés előtt nézd át a jelölt kérdéseket. A jelölések a véglegesítéskor törlődnek.</p>':''}</div>
 ${full?`<p>${clean(full.h)}</p><p>Mentés után a pontszámok az előzményekbe kerülnek, a tételes válaszokat töröljük.</p><button class="btn" id="finish">Eredmény mentése és megnyitása</button>`:`<p>${left} válasz hiányzik. Az előnézet nem kerül a mérési előzményekbe.</p><button id="resume" class="btn">Folytatás az első üres kérdéstől →</button>`}
 ${full?Object.values(full.d).map(([name,v,lo,hi])=>`<div class="axis"><div class="row"><b>${clean(name)}</b><strong>${fmt(v)}</strong></div><progress value="${v-lo}" max="${hi-lo}"></progress><small>Skála · ${lo}–${hi}</small></div>`).join(''):
 id==='imago'&&answers.length?imagoPreview(t,d.a):groups.length?`<h3>Eddigi skálaértékek</h3>${previewNote(id,sum)}<p>A tartomány a még lehetséges legalacsonyabb és legmagasabb végértéket jelzi, kerekítve. Az üres válaszok nem számítanak bele az eddigi értékbe.</p>
 ${groups.map(g=>`<div class="partialrow"><span class="tag">${g.n===g.total?'Kész':'Folyamatban'} · ${g.n}/${g.total}</span><div class="row"><b>${clean(g.name)}</b><strong>${fmt(g.value)}</strong></div>${g.n<g.total?`<small>Lehetséges végérték · ${fmt(g.low)} – ${fmt(g.high)}</small>`:''}</div>`).join('')}`:
 `<p>${answers.length?'A megválaszolt tételek még nem adnak külön skálaértéket. Az alábbi számok a kiválasztott válaszok gyakoriságát mutatják.':'Az első válasz után itt követheted az eredményed.'}</p>`}
 ${counts.length?`<details ${!groups.length&&!full?'open':''}><summary>Válaszok eloszlása</summary>${counts.map(([label,n])=>`<div class="scoreline"><span>${clean(label)}</span><strong>${n} ×</strong></div>`).join('')}</details>
 <details><summary>Válaszok átnézése és módosítása</summary>${answers.map(x=>`<button class="reviewitem" data-edit="${x.n}">${x.n}. ${clean(x.text)}<br><span class="tag">${clean(x.label)} · Módosítás</span></button>`).join('')}</details>`:''}
 <p>${clean(C[id].limit)}</p><a class="tag" href="#test/${id}">← Vissza a kitöltéshez</a>`)
 const back=pos=>{d.pos=pos;save();location.hash='test/'+id}
 if(left)$('#resume').onclick=()=>back(t.items.findIndex(i=>d.a[i.n]==null))
 main.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>back(+b.dataset.edit-1))
 if(full)$('#finish').onclick=e=>{
  e.currentTarget.disabled=true
  const time=Date.now()
  state.history.unshift({time,id,h:full.h,d:full.d,safety:risk})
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
 if(!rows.length)return t.id==='imago'?imagoPreview(t,d.a):'Nincs még pontozható válasz.'
 return rows.map(g=>`<div class="row"><span>${clean(g.name)} · ${g.n}/${g.total}</span><b>${fmt(g.value)}</b></div>`).join('')+`<small>Előzetes értékek · ${completed.length} lezárt skála. <a href="#preview/${t.id}">Összes részlet →</a></small>`
}
function question(id){
 const [, ,source,mode]=location.hash.split('/')
 const returnToReview=source==='review'&&['flag','gap','done','all'].includes(mode)
 const overview='review/'+id+'/'+(returnToReview?mode:'all')
 const t=tests[id],m=C[id],d=state.drafts[id]??={a:{},pos:0},i=t.items[d.pos],opts=t.options(i),last=d.pos===m.count-1
 const missing=t.items.findIndex(x=>d.a[x.n]==null)
 const selected=d.a[i.n],safety=id==='phq9'&&d.a[9]>0
 panel(`<div class="row"><a href="#info/${id}" class="tag">← Szünet</a><small>${esc(m.n)} · ${i.n} / ${m.count}</small></div>
 <progress value="${Object.keys(d.a).length}" max="${m.count}"></progress>
 <div class="row quiztools"><label><input id="auto" type="checkbox" ${automatic?'checked':''}> Automatikus továbblépés</label><a class="tag" href="#preview/${id}">${missing<0?'Eredmény':'Részeredmény'} ↗</a></div>
 <details id="liveScores" ${liveTests.has(id)?'open':''}><summary>Élő részpontok</summary><div aria-live="polite"></div></details>
 <details id="jump"><summary>Kérdések · ${m.count-Object.keys(d.a).length} megválaszolatlan</summary><p>A színes gombok a megválaszolt kérdéseket jelölik.</p><div class="jumpgrid"></div>${missing>=0?'<button id="gap">Első üres kérdés →</button>':''}</details>
 <p>${clean(i.sec.title||m.period)}</p>${i.sec.desc?'<p>'+clean(i.sec.desc)+'</p>':''}
 <div class="row markbar"><button id="mark" aria-pressed="${!!d.flags?.includes(i.n)}">${flagLabel(d,i.n)}</button><a class="tag" id="reviewLink" href="#${returnToReview?overview:'review/'+id}">Áttekintés · ${d.flags?.length||0} jelölt</a></div>
 <h3>${clean(i.t)}</h3>
 ${opts.map((o,j)=>`<button class="option ${selected===j?'chosen':''}" aria-pressed="${selected===j}" data-opt="${j}"><b>${j+1}</b> ${clean(o.l)}</button>`).join('')}
 ${safety?support:''}
 <div class="row sp"><button id="prev" ${d.pos?'':'disabled'}>← Előző</button><button class="btn" id="next" ${selected==null?'disabled':''}>${returnToReview?'Vissza az áttekintéshez':missing<0?'Kiértékelés':last?'Hiányzó válasz →':'Tovább →'}</button></div>`)
 const move=pos=>{d.pos=pos;d.updated=Date.now();save();question(id);main.focus();scrollTo(0,0)}
 $('#auto').onchange=e=>{automatic=e.target.checked;try{localStorage.setItem('psyche-auto',automatic?'on':'off')}catch{}}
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
  d.updated=Date.now();d.a[i.n]=Number(b.dataset.opt)
  if(automatic&&!(id==='phq9'&&i.n===9&&d.a[9]>0)){
   if(returnToReview){save();location.replace('#'+overview);return}
   const gap=t.items.findIndex(x=>d.a[x.n]==null)
   if(gap<0){save();location.hash='preview/'+id;return}
   const after=t.items.findIndex((x,n)=>n>d.pos&&d.a[x.n]==null)
   move(after<0?gap:after)
   main.querySelectorAll('[data-opt]').forEach(x=>{x.disabled=true;setTimeout(()=>{x.disabled=false},220)})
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
function trend(r,k){
 const [name,v,lo,hi]=r.d[k]
 const series=state.history.filter(x=>x.id===r.id&&x.time<=r.time&&x.d[k]?.[2]===lo&&x.d[k]?.[3]===hi).slice(0,12).reverse()
 const prev=series.at(-2),delta=prev?v-prev.d[k][1]:0
 const points=series.map((x,i)=>[35+i*410/Math.max(1,series.length-1),124-100*(x.d[k][1]-lo)/(hi-lo)])
 return `<div class="trend"><small>${clean(name)} · ${series.length} mérés</small><h3>${fmt(v)} <small> / ${hi}</small></h3>
 ${prev?`<svg viewBox="0 0 480 150" role="img" aria-label="Az utolsó mérések sorrendben">
 ${[24,74,124].map(y=>'<path stroke="#d7d9ed" stroke-dasharray="3 5" d="M35 '+y+'H445"/>').join('')}
 <text x="1" y="28">${hi}</text><text x="1" y="128">${lo}</text>
 <polyline fill="none" stroke="#5356ab" stroke-width="3" points="${points.join(' ')}"/>
 ${points.map(([x,y],i)=>`<a href="#result/${series[i].time}"><title>${stamp(series[i].time)}</title><circle cx="${x}" cy="${y}" r="6" fill="#284376"/><text text-anchor="middle" x="${x}" y="${y-10}">${fmt(series[i].d[k][1])}</text></a>`).join('')}</svg>
 <b>${delta===0?'Az előző értékkel megegyezik.':(delta>0?'+':'')+fmt(delta)+' pont az előző méréshez képest.'}</b><p>A pontok a kitöltések sorrendjét mutatják, az időközök eltérhetnek. A különbségből önmagában nem következik javulás vagy romlás.</p>
 <details><summary>Dátumok és értékek</summary>${series.map(x=>`<a class="row" href="#result/${x.time}">${stamp(x.time)}<b>${fmt(x.d[k][1])}</b></a>`).join('')}</details>`:'<p>Ez az első összehasonlítható mérés. Ismétlés után itt láthatod az értékek alakulását.</p>'}</div>`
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
function result(r){
 const m=C[r.id],old=state.history.find(x=>x.id===r.id&&x.time<r.time)
 const num=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
 panel(`<a href="#history" class="tag">← Eredményeim</a><h2>${esc(m.title)}</h2><small>${stamp(r.time)}</small>
 ${old?`<a class="tag" href="#compare/${r.id}"> · Összehasonlítás →</a>`:''}${r.safety?support:''}<h3>${clean(r.h||'Skálaértékek')}</h3>
 ${Object.keys(r.d).length?`<label class="tag">Méréstörténet <select id="metric">${Object.entries(r.d).map(([k,[name]])=>'<option value="'+esc(k)+'">'+clean(name)+'</option>').join('')}</select></label><label> Időszak <select id="windowDays"><option value="0">Összes mérés</option><option value="30">30 nap</option><option value="90">90 nap</option><option value="365">365 nap</option></select></label><div id="trend"></div>`:'<p>Ehhez a kitöltéshez nincs kiemelt skálaérték.</p>'}
 ${Object.entries(r.d).map(([k,[name,v,lo,hi]])=>`<div class="sp"><div class="row"><strong>${clean(name)}</strong><b>${num(v)}</b></div><progress max="${hi-lo}" value="${v-lo}"></progress><small>Skála · ${lo} – ${hi} ${old?.d[k]?' · Előző mérés: '+num(old.d[k][1]):''}</small></div>`).join('')}
 <a class="tag" href="#profile/${r.id}">Kapcsolódási térkép és saját célok →</a>${r.id==='gq6'&&r.d.total?`<p>Hat tétel átlaga · ${fmt(r.d.total[1]/6)} / 7</p>`:''}${sourceNote(r.id)}${explorer(r)}${personalReading(r)}${relatedMap(r.id)}${journalGuide(r.id)}${insight(r)}
 <div class="tools"><button id="print">Nyomtatás / PDF</button><a href="#info/${r.id}">Új mérés</a></div>`)
 if($('#metric')){
  const show=()=>$('#trend').innerHTML=evolution(r,$('#metric').value,+$('#windowDays').value)+($('#windowDays').value==='0'?comparison(r,$('#metric').value):'')
  $('#windowDays').onchange=$('#metric').onchange=show
  show()
 }
 bindExplorer(r)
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
 const pos=location.hash.split('/')[2],prompt=day?practicePrompt(id,+track.at(-1)):id==='overview'&&validTheme(pos)?clusters[+pos][3]:course?daily(+track,+index):id==='week'&&/^[0-6]$/.test(pos)?weekData()[Number(pos)].prompt:id==='bf'&&/^trait-[OCEAN]$/.test(pos)?traits[pos.at(-1)][1]:ids.includes(id)&&/^\d+$/.test(pos)?guide[id][Number(pos)]:null
 const m=ids.includes(id)?C[id]:null
 panel(`<span class="tag">SAJÁT JEGYZETEK</span><h2>Napló</h2><p>${clean(prompt||m?.q||'Mi az, amit ma észrevettél magadon?')}</p>
 ${day?`<a class="tag" href="#practice/${id}">← Saját program</a>`:''}${course?`<a href="#program/${track}" class="tag">← Program</a>${earlier.map(x=>`<details><summary>${stamp(x.time)} · Korábbi válasz</summary><p class="note">${esc(x.text)}</p></details>`).join('')}`:''}
 <textarea aria-label="Bejegyzés" maxlength="8000"></textarea><button class="btn" id="add">Mentés</button>
 ${state.notes.map((n,j)=>`<div class="sp"><small>${stamp(n.time)} · ${esc(C[n.id]?.title||'Reflexió')}</small><p class="note">${esc(n.text)}</p><button data-remove="${j}">Törlés</button></div>`).join('')}`)
 $('#add').onclick=()=>{const text=$('textarea').value.trim();if(text){state.notes.unshift({id:m?id:null,text:prompt?prompt+"\n\n"+text:text,time:Date.now()});save();if(day)location.hash='practice/'+id;else if(course)location.hash='program/'+track;else notes(id)}}
 main.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{if(confirm('Törlöd ezt a bejegyzést?')){state.notes.splice(+b.dataset.remove,1);save();notes(id)}})
}
function backupControls(){
 const message=$('#msg'),pass=$('#pass'),file=$('#backupFile'),apply=$('#apply'),preview=$('#preview')
 let pending=null
 const reset=()=>{pending=null;apply.hidden=true;preview.textContent='';message.textContent=''}
 file.onchange=pass.oninput=reset
 $('#lock').onclick=async e=>{
  const b=e.currentTarget
  reset()
  if(pass.value.length<12){message.textContent='Legalább 12 karakteres jelszót adj meg.';return}
  if(pass.value!==$('#repeat').value){message.textContent='A két jelszó eltér.';return}
  b.disabled=true
  try{
   const data=await seal(structuredClone(state),pass.value)
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
   a.download='psyche-'+new Date().toISOString().slice(0,10)+'.locked.json';a.click()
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
   const data=await unpack(JSON.parse(await f.text()),pass.value)
   if(!db)throw Error()
   pending=mergeProfile(state,data)
   const count=x=>x.favorites.length+x.goals.length+x.history.length+x.notes.length+Object.keys(x.drafts).length
   const added=count(pending)-count(state)
   preview.textContent=`Új kedvenc: ${pending.favorites.length-state.favorites.length} · Új cél: ${pending.goals.length-state.goals.length} · Új mérés: ${pending.history.length-state.history.length} · Új jegyzet: ${pending.notes.length-state.notes.length} · Új piszkozat: ${Object.keys(pending.drafts).length-Object.keys(state.drafts).length} · Kihagyva: ${count(data)-added}`
   apply.hidden=!added
   message.textContent=added?'Ellenőrizd az összesítést, majd kattints a hozzáadásra.':'Nincs új adat a mentésben.'
  }catch{message.textContent=db?'Hibás jelszó vagy érvénytelen mentés. A riport nem tölthető vissza.':'A helyi tárhely nem érhető el.'}
  finally{pass.value=$('#repeat').value='';b.disabled=pass.disabled=file.disabled=false}
 }
 apply.onclick=()=>{
  if(!pending||!db)return
  const next=pending
  reset()
  const tx=db.transaction('local','readwrite')
  tx.onabort=()=>message.textContent='A mentés sikertelen, az adatok változatlanok.'
  tx.oncomplete=()=>{state=next;file.value='';message.textContent='A helyi mentés frissült.'}
  tx.objectStore('local').put(next,'profile')
 }
}
function settings(){
 panel(`<h2>Saját adatok</h2><p>A PSYCHE ezen a böngészőn tárolja a félbehagyott válaszokat, a kész mérések pontszámait, a célokat és a naplót. A kitöltés végén a tételes válaszokat eldobja. A régi oldal mentéseihez nem nyúl.</p>
 <p>A böngésző helyi adatai és a sima JSON-fájl titkosítatlanok. A jelszó csak a titkosított mentési fájlt védi. Az ugyanazon webhelyen futó alkalmazások hozzáférhetnek a helyi tárhoz. Kerüld a megosztott eszközöket és az egyidejű szerkesztést több lapon.</p>
 <h3>Teljes biztonsági mentés</h3><p>Jelszó nélkül a védett fájlt nem lehet visszaállítani. A jelszót külön őrizd meg.</p><div class="vault"><label>Jelszó a mentéshez vagy megnyitáshoz<input id="pass" type="password" autocomplete="off" placeholder="Legalább 12 karakter"></label><label>Jelszó újra · csak új mentéshez<input id="repeat" type="password" autocomplete="off"></label><button class="btn" id="lock">Titkosított másolat letöltése</button></div><h3>Visszatöltés</h3><p>PSYCHE teljes mentést válassz. Azonos időpontú méréseknél és jegyzeteknél, illetve azonos teszt piszkozatánál a helyi változat marad meg. A többi PSYCHE-lapot előbb zárd be.</p><div class="vault"><input id="backupFile" type="file" accept=".json" aria-label="PSYCHE-mentés"><button id="inspect">Fájl ellenőrzése</button><strong id="preview"></strong><button hidden class="btn" id="apply">Új adatok hozzáadása</button></div><div class="tools"><button id="export" class="btn">Sima JSON letöltése</button><button id="erase">PSYCHE-adatok törlése</button></div><p id="msg" role="status"></p>`)
 backupControls()
 $('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'}));a.download='psyche.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 $('#erase').onclick=()=>{if(confirm('Végleg törlöd az összes PSYCHE-mérést, félbehagyott választ és jegyzetet?')){state=empty();rememberHub(null);save();settings();$('#msg').textContent='A munkamenetet kiürítettük.'}}
}
function library(){
 main.innerHTML=`<span class="tag">MÓDSZERTAN · 59 ADATLAP</span><h1>Tudástár</h1>
 <div class="grid">
 <article class="card"><h3>Mit jelent a pontszám?</h3><p>A skála két széle a lehetséges értékeket mutatja. A 60 pont egy 100-as skálán nem jelenti azt, hogy az emberek 60 százalékánál magasabb az eredményed.</p></article>
 <article class="card"><h3>Mit érdemes összevetni?</h3><p>Válaszd ugyanazt a kérdőívet és alskálát. Jegyezd fel, milyen időszakra gondoltál. Egy mozgalmas hét után más válaszok juthatnak eszedbe.</p></article>
 <article class="card"><h3>Honnan van a kérdőív?</h3><p>Az adatlapok a kiinduló projekt forrásmegjelöléseit őrzik. Az eredeti skálától eltérhet a magyar változat. A saját fordítás önmagában nem igazolja a mérés pontosságát.</p></article>
 </div><div class="tools"><input type="search" id="lookup" aria-label="Keresés a tudástárban" placeholder="Név, fogalom, szerző vagy év…"><select id="topic" aria-label="Téma"><option value="">Minden témakör</option>${topics.map(t=>'<option>'+esc(t)+'</option>').join('')}</select><span id="matches" role="status"></span></div><section id="entries"></section>`
 function refresh(){
  const q=norm($('#lookup').value.trim()),cat=$('#topic').value
  const list=ids.filter(id=>(!cat||C[id].cat===cat)&&norm([id,...Object.values(C[id])].join(' ')).includes(q))
  $('#matches').textContent=list.length+' adatlap'
  $('#entries').innerHTML=list.map(id=>{
   const m=C[id]
   return `<details class="entry"><summary>${esc(m.title)}<small>${esc(m.cat)}</small></summary><p>${clean(m.what)}</p>
   ${versionNote(m)}${sourceNote(id)}<dl>${[['Kinek szól?',m.who],['Időszak',m.period],['Változat és forrás',m.ver],['Értelmezési korlát',m.limit],['Mire nem alkalmas?',m.notFor],['Önreflexió',m.q]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+clean(v)+'</dd>').join('')}</dl>
   <div class="tools"><a class="btn" href="#info/${id}">Kérdőív · ${m.min} perc</a><a href="#map/${topics.indexOf(m.cat)}">Tématérkép →</a></div></details>`
  }).join('')||'<p>Nincs találat. Próbálkozz rövidebb kereséssel.</p>'
 }
 $('#lookup').oninput=refresh
 $('#topic').onchange=refresh
 refresh()
}
import {seriesFor,measures,reportPages,chooseStep,optionalTests} from './analysis.mjs'
const clusters=[
 ['Feltöltődés','Mikor marad energiám a nap végére?',['who5','pss','brs','sci','cbi'],'Gondolj egy sűrű hétre. Hogyan alakult a pihenésed és a közérzeted ugyanezeken a napokon?'],
 ['Kapcsolatok','Mi segít közel maradni másokhoz?',['ecr','kotodes','ucla','bpns','tki'],'Melyik helyzetben volt könnyű támogatást kérni, és mikor maradtál inkább egyedül a feladattal?'],
 ['Önbizalom','Hogyan állok magam mellett?',['rses','gse','scs','bfne','obgy'],'Egy nehéz feladatnál mit gondoltál a képességeidről, és hogyan szóltál magadhoz utána?'],
 ['Irány és cél','Mihez igazítom a döntéseimet?',['bf','pvq','grit','mlq','uwes'],'Írj le egy döntést, amelyben a személyes értékeid és a kitartásod is szerepet kapott.'],
 ['Figyelem','Mit veszek észre magamon?',['maia2','maas','ders','tas'],'Melyik testi jelzésre figyeltél fel utoljára, és mit tettél utána?'],
 ['Belső minták','Hogyan reagálok nehéz helyzetekben?',['ysq','smi','des','phq9','gad7'],'Mi történt legutóbb, amikor egy ismerős reakciódat vetted észre? Mi segített abban a pillanatban?'],
 ['Párbeszéd','Hogyan mutatom ki, hogy fontos vagy nekem?',['love','apo','imago','las','gott'],'Mikor érezted utoljára, hogy megértettétek egymást? Mit tettetek ezért mindketten?'],
 ['Intimitás','Mikor érzem magam biztonságban a közelségben?',['ssss','sisses','sdi','nsss','saq'],'Milyen körülmények között tudsz szabadon beszélni a vágyaidról és a határaidról?'],
 ['Testélmény','Hogyan viszonyulok a testem jelzéseihez?',['bas','tfeq','iief','pedt'],'Mikor tudtál legutóbb elvárások nélkül figyelni arra, amit a tested jelzett?'],
 ['Erősségek','Hogyan fogok hozzá egy kihíváshoz?',['via','fti','ft','kolbe','saps'],'Melyik erősségedre támaszkodtál egy friss feladatban? Mikor érezted késznek a munkát?'],
 ['Napi ritmus','Mikor tudok a legjobban figyelni?',['meq','ess','ips','asrs'],'Melyik napszakban indult a legkönnyebben a munka, és mi segített elkezdeni?'],
 ['Életminőség','Mi ad most örömet a hétköznapokban?',['pulse','swls','lotr','gq6'],'Melyik apró eseményre emlékszel szívesen ebből a hónapból? Mit ismételnél meg belőle?'],
 ['Szokások','Mi alakítja a mindennapi szokásaimat?',['sas','audit','bscs'],'Mikor választottál tudatosan mást a megszokott reakciód helyett? Mi könnyítette meg a döntést?']
]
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
 ${row?.safety?support:''}${row?`<h3>${clean(row.h||'Skálaértékek')}</h3>${timeline(row)}<p>${clean(C[id].limit)}</p><a class="tag" href="#result/${row.time}">Részletes eredmény →</a>`:`<a class="btn" href="#info/${id}">${started(id)?'Folytatás':'Kitöltés'} · ${C[id].min} perc</a>`}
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
function reportBook(payload){
 const pages=reportPages(payload)
 const rows=payload.map(x=>({id:x.id,time:Date.parse(x.date),d:Object.fromEntries(x.scales.map(s=>[s.key,[s.name,s.value,s.min,s.max]]))}))
 return pages.map(({x,part,blocks,scales},i)=>{
 const anchor=rows.find(r=>r.time===Date.parse(x.date))
 const values=scales.map(s=>({s,points:seriesFor(rows,x.id,s.key,anchor)}))
 const chart=values.find(v=>v.points.length>1)
 return `<article class="paper"><div class="row"><strong>Ψ PSYCHE · Személyes riport</strong><small>${i+1} / ${pages.length} · ${payload.length} kijelölt mérés</small></div>
 <h2>${esc(x.title)}</h2><small>${stamp(x.date)} · ${clean(C[x.id].ver)} ${blocks>1?' · '+part+'/'+blocks+'. rész':''}</small>
 <p>${clean(x.summary)}</p>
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
 <div id="choices"></div>
 <div class="tools"><span id="selected" role="status"></span><button class="btn" id="pdf">Nyomtatás / PDF</button><button id="json">Kijelöltek JSON-fájlba</button></div></div><div id="report"></div>`
 const picked=new Set()
 let payload=[]
 function preview(){
  payload=rows.filter(x=>picked.has(x.time)).map(x=>({id:x.id,title:C[x.id].title,date:new Date(x.time).toISOString(),summary:x.h||'',scales:Object.entries(x.d).map(([key,[name,value,min,max]])=>({key,name,value,min,max}))}))
  $('#selected').textContent=payload.length+' mérés kijelölve'
  $('#pdf').disabled=$('#json').disabled=!payload.length
  $('#report').innerHTML=payload.length?reportBook(payload):'<p>Jelölj ki egy mérést az előnézethez.</p>'
 }
 function choices(){
  const id=$('#scope').value
  const visible=rows.filter(r=>!id||id===r.id)
  $('#choices').innerHTML=visible.map(r=>`<label><input type="checkbox" value="${r.time}" ${picked.has(r.time)?'checked':''}><span>${esc(C[r.id].title)}</span><small>${stamp(r.time)}</small></label>`).join('')
  $('#recent').onclick=()=>{picked.clear();visible.filter(r=>latest(r.id)===r).forEach(r=>picked.add(r.time));choices()}
  preview()
 }
 $('#scope').onchange=()=>{picked.clear();choices()}
 $('#none').onclick=()=>{picked.clear();choices()}
 $('#choices').onchange=e=>{const b=e.target;b.checked?picked.add(+b.value):picked.delete(+b.value);preview()}
 $('#pdf').onclick=()=>window.print()
 $('#json').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,measurements:payload},null,2)],{type:'application/json'}))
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
const hubKey='psyche-center-v1'
function hubPrefs(raw,minutes,fallback){
 let prefs
 try{prefs=JSON.parse(localStorage.getItem(hubKey))}catch{}
 const duration=v=>['0','5','10','20','30'].includes(v)
 return {index:validTheme(raw)?Number(raw):validTheme(prefs?.theme)?Number(prefs.theme):fallback,
  budget:duration(minutes)?minutes:duration(prefs?.budget)?prefs.budget:'0'}
}
function rememberHub(theme,budget){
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
 main.innerHTML=`<section class="hubHero"><div><small>Ψ &nbsp; PSYCHE 3.5 &nbsp; / &nbsp; SAJÁT KÖZPONT</small>
 <h1>${done.length?'Hol tartok most?':'Mivel kezdjem?'}</h1>
 <p>${state.history.length} mérés · ${drafts.length} folyamatban · ${goals.length} aktív cél</p>
 <a href="#overview/${index}">Összkép ↗</a> &nbsp; <a href="#reports">Riportok ↗</a> &nbsp; <a href="#month">Havi áttekintés ↗</a></div>
 <div class="dial" style="--pct:${100*done.length/ids.length}%"><div><strong>${done.length} / ${ids.length}</strong><span>kitöltött teszt</span></div></div></section>
 ${practiceLink(row?.id||list[0])}<div class="hubGrid"><section class="pane"><small>01 &nbsp; / &nbsp; SAJÁT ÚTVONAL</small><h2>${question}</h2>
 <div class="tools"><label>Téma<select id="hubTheme">${clusters.map(([n],i)=>`<option value="${i}" ${index===i?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>Időkeret<select id="budget"><option value="0">Korlátlan</option>${[5,10,20,30].map(t=>'<option value="'+t+'">'+t+' perc</option>').join('')}</select></label></div>
 <div class="tools"><button id="hubReset">Automatikus beállítások visszaállítása</button><small role="status" id="hubStatus">A téma és az időkeret módosítását ezen az eszközön mentjük.</small></div>
 ${list.some(k=>optionalTests.includes(k))?'<label class="optTests"><input type="checkbox" id="optionalTests"> Szűrők és érzékeny kérdőívek is szerepelhetnek az ajánlásban</label>':''}
 <div id="nextSteps" aria-live="polite"></div></section>
 <section class="pane"><small>02 &nbsp; / &nbsp; ${title.toUpperCase()} · ${count}/${list.length}</small>
 ${row?`<h2>${esc(C[row.id].title)}</h2><small>${stamp(row.time)}</small>${row.safety?support:''}${timeline(row)}<a class="tag" href="#result/${row.time}">Eredmény és értelmezés →</a>`:`<h2>Az első mérés előtt</h2><p>${reflection}</p><a class="tag" href="#overview/${index}">Tématérkép →</a>`}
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
  if(!ok)statusLine.textContent='A témaválasztást nem sikerült menteni.'
 }
 $('#hubReset').onclick=()=>{
  if(!rememberHub(null)){ $('#hubStatus').textContent='Nem sikerült törölni a beállítást.';return }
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
 return practiceLabels.map((_,i)=>state.notes.find(n=>n.id===id&&n.text.startsWith('7 nap · '+C[id].n+' · '+(i+1)+'. nap · ')))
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
function route(){
 const [view,id]=location.hash.slice(1).split('/')
 const valid=ids.includes(id),r=state.history.find(x=>String(x.time)===id)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(view==='result'?'history':view||'home')))
 if(view==='practice')practice(id)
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
 else if(view==='paths')routes()
 else if(view==='history')panel('<div class="row"><h2>Eredményeim</h2><a class="tag" href="#compare">Összehasonlítás →</a><a class="tag" href="#reports">Riport készítése →</a></div>'+Object.keys(state.drafts).map(card).join('')+(state.history.map(x=>`<a href="#result/${x.time}" class="card sp"><small>${stamp(x.time)}</small><h3>${esc(C[x.id].title)}</h3>${clean(x.h)} →</a>`).join('')||'<p>Itt találod majd a befejezett méréseidet.</p><a class="btn" href="#home">Tesztet választok</a>'))
 else home()
 main.focus();scrollTo(0,0)
}
offline()
open().then(()=>window.onhashchange=route)
