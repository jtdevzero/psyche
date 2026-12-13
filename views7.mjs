import {catalog} from './catalog.mjs'
import {clusters} from './atlas6.mjs'
import {topics7} from './topics7.mjs'
import {model7,network7,source7,clean7,measures7,evidence7,nav7,catalog7,date7} from './model7.mjs'
import {book7} from './book7.mjs'
export function applyTheme7(theme){
 const choice=['aurora','porcelain','obsidian'].includes(theme)?theme:'porcelain'
 document.body.dataset.theme=choice
 document.body.classList.toggle('dark',choice!=='porcelain')
 const button=document.querySelector('#mode')
 button.textContent=({aurora:'Aurora',porcelain:'Porcelain',obsidian:'Obsidian'})[choice]
 button.setAttribute('aria-label','Megjelenés · '+button.textContent+' · következő téma')
 button.removeAttribute('aria-pressed')
 document.querySelector('meta[name=theme-color]').content=({aurora:'#211c42',porcelain:'#f6f5ef',obsidian:'#0b1722'})[choice]
}
export function theme7(name){
 applyTheme7(name)
 try{localStorage.setItem('psyche-theme7',name)}catch{}
}
function lab7({id,main,state,save}){
 const idx=/^\d+$/.test(id)&&topics7[+id]?+id:0
 const [title,g,questions,prompt]=topics7[idx],choices=['Nem volt ilyen helyzet','Egyszer sem','Néha','Gyakran']
 const prefix='Önreflexió · '+title+'\n'
 const prior=state.notes.filter(n=>n.text.startsWith(prefix))
 main.innerHTML=nav7()+'<section class="pane"><small>ÖNREFLEXIÓ / 21 TÉMA</small><h1>'+title+'</h1><p>Saját készítésű, pontozás nélküli kérdések az elmúlt hétről. A válaszok csak akkor kerülnek a naplódba, ha kéred.</p><label>Témaválasztó <select id="labPick7">'+topics7.map(([n],i)=>'<option value="'+i+'" '+(idx===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label><form id="form7">'+questions.split('|').map((q,i)=>'<fieldset class="scene43"><legend>'+q+'</legend>'+choices.map((v,j)=>'<label class="choice6"><input required type="radio" name="i'+i+'" value="'+j+'"> '+v+'</label>').join('')+'</fieldset>').join('')+'<label>'+prompt+'<textarea rows="4" maxlength="1800" name="reflection" placeholder="Saját gondolat, opcionális"></textarea></label><button class="btn">Mentés a naplóba</button></form><p><a href="#network/'+g+'">Kapcsolódó térkép →</a></p>'+prior.map(n=>'<details class="chapter"><summary>'+date7(n.time)+'</summary><p class="note">'+clean7(n.text)+'</p></details>').join('')+'</section>'
 main.querySelector('#labPick7').onchange=e=>location.hash='lab7/'+e.target.value
 main.querySelector('#form7').onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(e.target)
  const text=prefix+questions.split('|').map((q,i)=>q+' · '+choices[+data.get('i'+i)]).join('\n')+'\n'+prompt+'\n'+data.get('reflection').trim()
  state.notes.unshift({time:Date.now(),id:null,text});save();location.hash='journal6'
 }
}
export function view7(ctx){
 const {main,view,id,state}=ctx
 if(view==='themes'){
  main.innerHTML=nav7()+'<section class="pane"><h1>Megjelenés</h1><p>A fejlécben bármikor válthatsz. A választás ezen a böngészőn marad.</p><div class="grid">'+[['porcelain','Porcelain','Elefántcsont és zsálya'],['obsidian','Obsidian','Éjkék és pezsgőarany'],['aurora','Aurora','Indigó és levendula']].map(([key,title,desc])=>'<button class="swatch7" data-palette="'+key+'" aria-pressed="'+(document.body.dataset.theme===key)+'"><strong>'+title+'</strong>'+desc+'</button>').join('')+'</div></section>'
  main.querySelectorAll('[data-palette]').forEach(b=>b.onclick=()=>{theme7(b.dataset.palette);main.querySelectorAll('[data-palette]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))})
  return
 }
 if(view==='lab7')return lab7(ctx)
 const m=model7(state.history)
 const index=/^\d+$/.test(id)&&m.topics[+id]?+id:m.topics.find(t=>t.done.length)?.i||0
 if(view==='book7')return book7(m,main)
 if(view==='network')return network7(m,index,main)
 if(view==='pairs7'){
  const group=m.topics[index]
  const pairs=catalog7.filter(p=>p.group===index)
  const active=pairs.filter(p=>m.now.has(p.id)&&m.now.has(p.peer))
  const card=(k)=>{
   const r=m.now.get(k)
   return '<div><h3>'+clean7(catalog[k].title)+'</h3><p>'+clean7(catalog[k].what)+'</p>'+(r?source7(r)+measures7(r,m.previous.get(k)):'<a class="readChip" href="#info/'+k+'">Kérdőív megnyitása →</a>')+'<p>'+clean7(catalog[k].q)+'</p></div>'
  }
  main.innerHTML=nav7()+'<section class="pane"><h1>Két nézőpont</h1><p>'+m.pairs.length+' / '+catalog7.length+' témán belüli tesztpárhoz van két eredmény. A párosítások önreflexiót segítenek. A különböző skálák számai nem hasonlíthatók össze közvetlenül.</p><select aria-label="Téma" id="pairTopic7">'+m.topics.map(t=>'<option value="'+t.i+'" '+(t.i===index?'selected':'')+'>'+t.label+'</option>').join('')+'</select><h2>'+group.question+'</h2>'+[...active,...pairs.filter(p=>!active.includes(p))].map(({id,peer})=>{
   const a=m.now.get(id),b=m.now.get(peer),distance=a&&b?Math.round(Math.abs(a.time-b.time)/86400000):null
   const shared=m.fired.filter(f=>[id,peer].every(k=>f.hits.some(s=>s.test===k)))
   return '<details class="chapter"><summary>'+clean7(catalog[id].n)+' × '+clean7(catalog[peer].n)+' · '+(distance===null?'hiányzó mérés':distance+' nap eltérés')+'</summary><div class="split7">'+card(id)+card(peer)+'</div>'+shared.map(f=>evidence7(f,m)).join('')+'<blockquote>'+group.prompt+'</blockquote><a href="#notes/overview/'+index+'">Válaszolok a naplóban →</a></details>'
  }).join('')+'</section>';return
 }
 const sorted=[...m.topics].sort((a,b)=>b.done.length-a.done.length)
 main.innerHTML=nav7()+'<section class="pane"><small>SAJÁT PROFIL / 07</small><h1>Hogyan működöm?</h1><div class="summary50">'+m.now.size+' különböző teszt · '+m.fired.length+' többtesztes jelzés · '+m.previous.size+' ismételt mérés</div><p>A profil a legutóbbi kitöltésekből épül. A jelzések lehetséges összefüggések, nem diagnózisok. A kérdőívek eltérő időszakokra vonatkozhatnak.</p>'+
 (m.now.size?'':'<p><a class="btn" href="#center">Kezdés egy ajánlott teszttel</a></p>')+
 '<div class="grid">'+sorted.map(t=>'<article class="card"><small>'+t.done.length+' / '+t.ids.length+' kitöltés</small><h2>'+t.label+'</h2><p>'+t.question+'</p>'+t.done.map(k=>source7(m.now.get(k))).join(' ')+(t.signals.length?'<p>'+t.signals.map(f=>clean7(f.r.title)).join(' · ')+'</p>':'')+'<div class="tools"><a href="#network/'+t.i+'">Háló →</a><a href="#pairs7/'+t.i+'">Összevetés →</a><a href="#plan6/'+t.i+'">Gyakorlás →</a></div></article>').join('')+'</div><h2>Mire épülnek a jelzések?</h2>'+(m.fired.map(f=>evidence7(f,m)).join('')||'<a href="#patterns">A 25 szabály és a szükséges mérések →</a>')+'</section>'
}
