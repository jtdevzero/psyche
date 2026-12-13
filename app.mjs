import {tests} from './bank.mjs'
import {catalog as C} from './catalog.mjs'
const $=s=>document.querySelector(s), main=$('main'),statusLine=$('#status')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const clean=x=>esc(String(x||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&'))
const stamp=t=>new Date(t).toLocaleString('hu-HU',{dateStyle:'medium',timeStyle:'short'})
const ids=Object.keys(C),empty=()=>({drafts:{},history:[],notes:[]})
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
function filter(){
 const found=ids.filter(id=>{const m=C[id];return (!category||m.cat===category)&&(!short||m.min<=5)&&norm([id,m.title,m.cat,m.what,m.n].join(' ')).includes(norm(query.trim()))})
 $('#count').textContent=found.length+' / '+ids.length+' teszt'
 $('#list').innerHTML=found.map(card).join('')||'<p>Nincs találat. Próbálj rövidebb kifejezést vagy töröld a szűrőket.</p>'
}
function home(){
 const next=Object.keys(state.drafts).at(-1), done=new Set(state.history.map(r=>r.id))
 const pick=next||paths.flatMap(p=>p[2]).find(id=>!done.has(id))||'who5'
 main.innerHTML=`<section class="hero"><svg viewBox="-200 -200 400 400" aria-hidden="true">
 ${Array.from({length:36},(_,i)=>'<ellipse rx="87" ry="157" fill="none" stroke="#f8d5a5" stroke-width=".7" opacity=".58" transform="rotate('+i*5+') translate(0 -14)"/>').join('')}
 <circle r="41" fill="#ffe1ae"/><circle cx="142" cy="-108" r="7" fill="#fff"/><circle r="179" fill="none" stroke="white" opacity=".24"/></svg>
 <article><span class="tag">ÖNISMERETI TÉRKÉP · ${done.size} / 59</span>
 <h1>${next?'Folytasd ott, ahol abbahagytad.':done.size?'Merre indulnál tovább?':'Hogy vagy most, igazán?'}</h1>
 <p>${clean(C[pick].what)}</p><a class="btn" href="#info/${pick}">${next?'Folytatás · ':''}${esc(C[pick].n)} · ${C[pick].min} perc →</a></article></section>
 <div class="row"><h2>Tesztkönyvtár</h2><small id="count"></small></div>
 <div class="tools"><input type="search" aria-label="Keresés" placeholder="Keresés témára vagy tesztre…" value="${esc(query)}">
 <select aria-label="Témakör"><option value="">Minden témakör</option>${[...new Set(ids.map(id=>C[id].cat))].map(x=>'<option '+(x===category?'selected':'')+'>'+esc(x)+'</option>').join('')}</select>
 <button aria-pressed="${short}" class="${short?'chosen':''}" id="quick">Legfeljebb 5 perc</button><button id="clear">Alaphelyzet</button></div><div class="grid" id="list"></div>`
 $('input').oninput=e=>{query=e.target.value;filter()}
 $('select').onchange=e=>{category=e.target.value;filter()}
 $('#quick').onclick=()=>{short=!short;home()}
 $('#clear').onclick=()=>{query=category='';short=false;home()}
 filter()
}
function panel(html){main.innerHTML='<section class="panel">'+html+'</section>'}
function info(id){
 const m=C[id],d=state.drafts[id],t=tests[id]
 panel(`<a class="tag" href="#home">← Tesztkönyvtár</a><h2>${esc(m.title)}</h2>
 <small>${m.count} kérdés · kb. ${m.min} perc</small><p>${clean(m.what)}</p><p>${clean(m.who)} ${clean(m.period)}</p>
 <p>${clean(t.header?.intro)}</p><div class="warn">${clean(m.limit)}<br>Mire nem alkalmas? ${clean(m.notFor)}</div>
 <details><summary>Forrás és változat</summary>${clean(m.ver)}</details>
 <a class="btn" href="#test/${id}">${d?'Folytatás · '+Object.keys(d.a).length+' / '+m.count:'Kezdés'} →</a>
 ${d?'<button id="reset">Újrakezdés</button>':''}`)
 if(d)$('#reset').onclick=()=>{if(confirm('Törlöd a félbehagyott válaszokat?')){delete state.drafts[id];save();info(id)}}
}
const support='<p class="warn">Ha önsértéssel kapcsolatos gondolataid vannak, kérj még ma segítséget egy megbízható embertől vagy szakembertől. Közvetlen veszélyben hívd a helyi segélyhívót.</p>'
function question(id){
 const t=tests[id],m=C[id],d=state.drafts[id]??={a:{},pos:0},i=t.items[d.pos],opts=t.options(i),last=d.pos===m.count-1
 const selected=d.a[i.n],safety=id==='phq9'&&d.a[9]>0
 panel(`<div class="row"><a href="#info/${id}" class="tag">← Szünet</a><small>${esc(m.n)} · ${i.n} / ${m.count}</small></div>
 <progress value="${Object.keys(d.a).length}" max="${m.count}"></progress>
 <p>${clean(m.period)} · ${clean(i.sec.title)}</p>${i.sec.desc?'<p>'+clean(i.sec.desc)+'</p>':''}
 <h3>${clean(i.t)}</h3>
 ${opts.map((o,j)=>`<button class="option ${selected===j?'chosen':''}" aria-pressed="${selected===j}" data-opt="${j}"><b>${j+1}</b> ${clean(o.l)}</button>`).join('')}
 ${safety?support:''}
 <div class="row sp"><button id="prev" ${d.pos?'':'disabled'}>← Előző</button><button class="btn" id="next" ${selected==null?'disabled':''}>${last?'Kiértékelés':'Tovább →'}</button></div>`)
 main.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
  d.a[i.n]=Number(b.dataset.opt);save();question(id);$('#next').focus({preventScroll:true})
 })
 $('#prev').onclick=()=>{d.pos--;save();question(id);main.focus()}
 $('#next').onclick=()=>{
  if(!last){d.pos++;save();question(id);main.focus();scrollTo(0,0);return}
  const answers=Object.fromEntries(t.items.map(x=>[x.n,t.options(x)[d.a[x.n]].v]))
  const r=t.evaluate(answers),time=Date.now()
  state.history.unshift({time,id,h:r.h,d:r.d,safety})
  delete state.drafts[id];save();location.hash='result/'+time
 }
}
function result(r){
 const m=C[r.id],old=state.history.find(x=>x.id===r.id&&x.time<r.time)
 const num=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
 panel(`<a href="#history" class="tag">← Eredményeim</a><h2>${esc(m.title)}</h2><small>${stamp(r.time)}</small>
 ${r.safety?support:''}<h3>${clean(r.h||'Skálaértékek')}</h3>
 ${Object.entries(r.d).map(([k,[name,v,lo,hi]])=>`<div class="sp"><div class="row"><strong>${clean(name)}</strong><b>${num(v)}</b></div><progress max="${hi-lo}" value="${v-lo}"></progress><small>Skála · ${lo} – ${hi} ${old?.d[k]?' · Előző mérés: '+num(old.d[k][1]):''}</small></div>`).join('')}
 <p>${clean(m.limit)} ${clean(m.notFor?'A mérés erre nem alkalmas: '+m.notFor:'')}</p>
 <h3>${clean(m.q)}</h3><div class="tools"><a class="btn" href="#notes/${r.id}">Írok róla</a><button id="print">Nyomtatás / PDF</button><a href="#info/${r.id}">Új mérés</a></div>
 ${m.next&&C[m.next[0]]?'<p>Kapcsolódó kérdőív</p>'+card(m.next[0]):''}`)
 $('#print').onclick=()=>window.print()
}
function notes(id){
 const m=C[id]
 panel(`<span class="tag">SAJÁT JEGYZETEK</span><h2>Napló</h2><p>${clean(m?.q||'Mi az, amit ma észrevettél magadon?')}</p>
 <textarea aria-label="Bejegyzés" maxlength="8000"></textarea><button class="btn" id="add">Mentés</button>
 ${state.notes.map((n,j)=>`<div class="sp"><small>${stamp(n.time)} · ${esc(C[n.id]?.title||'Reflexió')}</small><p class="note">${esc(n.text)}</p><button data-remove="${j}">Törlés</button></div>`).join('')}`)
 $('#add').onclick=()=>{const text=$('textarea').value.trim();if(text){state.notes.unshift({id:m?id:null,text,time:Date.now()});save();notes(id)}}
 main.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{if(confirm('Törlöd ezt a bejegyzést?')){state.notes.splice(+b.dataset.remove,1);save();notes(id)}})
}
function settings(){
 panel(`<h2>Saját adatok</h2><p>A PSYCHE ezen a böngészőn tárolja a félbehagyott válaszokat, a kész mérések pontszámait és a naplót. A kitöltés végén a tételes válaszokat eldobja. A régi oldal mentéseihez nem nyúl.</p>
 <p>A helyi adatok és az exportált fájl titkosítatlanok. Az ugyanazon webhelyen futó alkalmazások hozzáférhetnek a helyi tárhoz. Kerüld a megosztott eszközöket és az egyidejű szerkesztést több lapon.</p>
 <div class="tools"><button id="export" class="btn">JSON letöltése</button><button id="erase">PSYCHE-adatok törlése</button></div><p id="msg" role="status"></p>`)
 $('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'}));a.download='psyche.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 $('#erase').onclick=()=>{if(confirm('Végleg törlöd az összes PSYCHE-mérést, félbehagyott választ és jegyzetet?')){state=empty();save();$('#msg').textContent='A munkamenetet kiürítettük.'}}
}
function route(){
 const [view,id]=location.hash.slice(1).split('/')
 const valid=ids.includes(id),r=state.history.find(x=>String(x.time)===id)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(view==='result'?'history':view||'home')))
 if(view==='info'&&valid)info(id)
 else if(view==='test'&&valid)question(id)
 else if(view==='result'&&r)result(r)
 else if(view==='notes')notes(valid?id:null)
 else if(view==='settings')settings()
 else if(view==='paths')main.innerHTML='<h1>Önismereti utak</h1>'+paths.map(([name,desc,list])=>`<section class="sp"><h2>${name}</h2><p>${desc} · ${list.reduce((s,id)=>s+C[id].min,0)} perc</p><div class="grid">${list.map(card).join('')}</div></section>`).join('')
 else if(view==='history')panel('<h2>Eredményeim</h2>'+Object.keys(state.drafts).map(card).join('')+(state.history.map(x=>`<a href="#result/${x.time}" class="card sp"><small>${stamp(x.time)}</small><h3>${esc(C[x.id].title)}</h3>${clean(x.h)} →</a>`).join('')||'<p>Itt találod majd a befejezett méréseidet.</p><a class="btn" href="#home">Tesztet választok</a>'))
 else home()
 main.focus();scrollTo(0,0)
}
open().then(()=>window.onhashchange=route)
