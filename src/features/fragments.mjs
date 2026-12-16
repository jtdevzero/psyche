// Kis, önálló nézetrészek az app.mjs-ből: jelzések, előnézeti magyarázatok, kiegészítő mutatók, naplóvezető, két nézőpont. Állapotot nem érnek el, paraméterből dolgoznak.
import {$,main} from '../core/dom.mjs'
import {esc,clean} from '../core/format.mjs'
import {references} from './tables.mjs'
import {guide} from '../../guide.mjs'
export function versionNote(m){
 const flags=[]
 if(/saját fordítás/i.test(m.ver))flags.push('Saját fordítás')
 if(/még nem ellenőrzött/i.test(m.ver))flags.push('Tételes ellenőrzés szükséges')
 if(/nincs dokumentálva/i.test(m.ver))flags.push('Hiányzó tételforrás')
 return flags.length?'<p class="flag">'+flags.join(' · ')+'</p>':''
}
export function previewNote(id,sum){
 const reasons={pvq:'Az érték a már megválaszolt tételek átlagához viszonyított különbség. Minden új válasz módosíthatja.',kotodes:'Az első két tengely válaszainak átlagát 0–100 közé alakítjuk. A többi rész nem módosítja ezt a két számot.',tfeq:'Az eddigi válaszok skálánkénti átlaga 0–100 közé átszámítva.',pulse:'A jóllét négyszeres összeg, a kiégés átlag, a többi skála összeg.',kolbe:'A megválaszolt tételek átlaga az 1–10-es skálára átszámítva.',who5:'A már megadott válaszok pontösszege négyszeres szorzóval.',lotr:'Csak a pontozott állítások kerülnek az összegbe.',phq9:'Az első kilenc kérdés pontösszege. A kiegészítő kérdés nem növeli a pontszámot.'}
 const average=['ecr','smi','des','gott','brs','maas','bas','bscs','maia2','ysq','sisses','las','tki','grit','uwes','scs','obgy','bpns','cbi','ecrrs','sccs'].includes(id)
 return '<p>'+(reasons[id]||(average?'A megválaszolt tételek átlaga skálánként.':'A már megszerzett pontok összege skálánként.'))+'</p>'
}
export function ysqHigh(r){
 if(r.id!=='ysq'||!r.ext?.high)return ''
 const rows=Object.entries(r.ext.high).filter(([k,[n]])=>r.d[k]&&n>0).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1])
 return `<h3>Kiegészítő mutató: az 5–6-os válaszok</h3><p>Az átlag mellett az is számít, hány tételre válaszoltál 5-tel vagy 6-tal. Ez kiegészítő mutató, nem határérték és nem diagnózis. Csak azokat a sémákat soroljuk fel, ahol volt ilyen válasz.</p>${rows.length?`<table><thead><tr><th>Séma</th><th>5–6-os válasz</th><th>Arány</th></tr></thead><tbody>${rows.map(([k,[n,m]])=>`<tr><td>${clean(r.d[k][0])}</td><td>${n} / ${m}</td><td>${Math.round(n/m*100)}%</td></tr>`).join('')}</tbody></table>`:'<p>Egyetlen tételre sem válaszoltál 5-tel vagy 6-tal.</p>'}`
}
export function imagoPreview(t,a){
 const ranked=t.items.filter(i=>a[i.n]!=null).map(i=>({i,v:t.options(i)[a[i.n]].v})).sort((x,y)=>y.v-x.v)
 if(!ranked.length)return ''
 return '<h3>Az eddigi legerősebb jelölések</h3><p>Az egyes válaszaid intenzitása 0–3 között. Az azonos értékek sorrendje a kérdések sorrendjét követi.</p>'+['NEED','POS','NEG','WND'].map(k=>{
 const list=ranked.filter(x=>x.i.s===k&&x.v>0).slice(0,5)
 return list.length?`<h3>${({NEED:'Szükségletek',POS:'Pozitív tulajdonságok',NEG:'Negatív tulajdonságok',WND:'Sérelmek'})[k]}</h3>`+list.map(x=>`<div class="partialrow"><b>${x.v} / 3</b> · ${clean(x.i.t)}</div>`).join(''):''
 }).join('')
}
export function sourceNote(id){
 const ref=references[id]
 return ref?`<details class="source"><summary>Forrásellenőrzés · a magyar változatról</summary><p>${ref[0]}</p>${ref.slice(1).map(([name,url])=>`<a class="tag" href="${url}" rel="noreferrer" target="_blank">${name} ↗</a>`).join('<br>')}</details>`:''
}
export function journalGuide(id){
 return `<section class="questions"><h3>Gondold tovább</h3><p>Válassz egy kérdést a naplózáshoz.</p>${guide[id].map((q,i)=>`<a href="#notes/${id}/${i}"><strong>0${i+1}</strong><span>${clean(q)}</span> ↗</a>`).join('')}</section>`
}
export function links4(list){
 return '<div class="grid">'+list.map(([hash,name,desc],i)=>`<a href="#${hash}" class="card"><small>0${i+1} ↗</small><h3>${name}</h3><p>${desc}</p></a>`).join('')+'</div>'
}
export function dimensions(r){
 return Object.entries(r.d).filter(([,d])=>d[3]>d[2])
}
export function duo(){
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
