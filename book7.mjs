import {bookDepth8} from './depth8.mjs'
import {catalog} from './catalog.mjs'
import {clean7,date7,source7,measures7,evidence7,nav7} from './model7.mjs'
import {hero6} from './atlas6.mjs'
const chapters7=[
 ['Az eddigi utam',[]],['Személyiség, értékek és önbizalom',[3,2]],['Érzelmek és testi jelzések',[4,8]],['Belső minták',[5]],['Kötődés',[1]],['Párbeszéd és intimitás',[6,7]],['Terhelés és regeneráció',[0,10]],['Erőforrások',[9,11]],['Szokások és változás',[12]],['Több mérés közös jelzései',[]],['Saját következő lépések',[]],['Mérési melléklet',[]]
]
export function volume7(m,masked=false){
 const details=[...m.now.values()]
 const visible=chapters7.map(([title,groups],i)=>({title,groups,i})).filter(c=>!c.groups.length||c.groups.some(g=>m.topics[g].done.length))
 const toc=visible.map(({title,i})=>'<button data-chapter7="'+i+'">'+String(i+1).padStart(2,'0')+'　'+title+'</button>').join('')
 const body=visible.map(({title,i,groups})=>{
  let content=''
  if(i===0)content='<p>'+details.length+' különböző kérdőív eredményeiből '+m.topics.filter(t=>t.done.length).length+' témához van adat. '+m.previous.size+' kérdőívhez korábbi mérés is tartozik.</p><p>A fejezetek a legutóbbi kitöltésből készültek. Az üres területeket kihagytuk. Az egyes skálák különböző tartományokat használnak. A sávok a saját minimumtól a maximumig tartanak. A vékony jel a korábbi összevethető érték.</p><p>Az eredmények önbeszámolókon alapulnak. A pontkülönbség önmagában nem igazol változást vagy diagnózist.</p>'
  for(const g of groups){
   const t=m.topics[g]
   if(!t.done.length)continue
   content+='<h3>'+clean7(t.question)+'</h3>'+t.done.map(k=>{
    const r=m.now.get(k),c=catalog[k]
    return '<article class="entry7" data-instrument="'+k+'"><h3>'+clean7(c.title)+'</h3><small>'+clean7(c.n)+(masked?'':' · '+date7(r.time))+'</small><p>'+clean7(c.what)+'</p><p><strong>'+clean7(r.h)+'</strong></p>'+measures7(r,m.previous.get(k))+bookDepth8(k)+'<p>'+clean7(c.limit)+'</p><p>'+clean7(c.q)+'</p>'+(masked?'':source7(r))+'</article>'
   }).join('')+'<blockquote>'+clean7(t.prompt)+'</blockquote>'
  }
  if(i===9)content=m.fired.length?'<p>Az alábbi jelzések akár eltérő időpontokból származnak. Mindegyikhez legalább két különböző kérdőív szükséges. A kapcsolat nem bizonyít ok-okozati viszonyt.</p>'+m.fired.map(f=>masked?'<article><h3>'+clean7(f.r.title)+'</h3><p>'+clean7(f.r.text)+'</p><p>'+f.hits.map(s=>clean7(s.label)).join(' · ')+'</p><p>'+clean7(f.r.q)+'</p></article>':evidence7(f,m)).join(''):'<p>A jelenlegi eredmények egyetlen többtesztes jelzés küszöbét sem érték el. A hiányzó mérések is befolyásolják ezt.</p>'
  if(i===10)content=(m.fired.length?m.fired.slice(0,3).map(f=>'<h3>'+clean7(f.r.title)+'</h3><p>'+clean7(f.r.action)+'</p>'):m.topics.filter(t=>t.done.length).slice(0,3).map(t=>'<h3>'+clean7(t.label)+'</h3><p>'+clean7(t.prompt)+'</p>')).join('')+'<blockquote>Mit próbálok ki a héten? Miből fogom észrevenni, ha segített?</blockquote>'
  if(i===11)content=details.map(r=>'<div class="ref7"><b>'+clean7(catalog[r.id].n)+'</b> · '+clean7(catalog[r.id].ver)+'<p>'+clean7(catalog[r.id].notFor)+'</p><small>PSYCHE · pontozás '+(r.revision||1)+'</small></div>').join('')
  return '<section class="leaf7" id="leaf7-'+i+'"><small>PSYCHE　 /　'+String(i+1).padStart(2,'0')+'</small><h2>'+title+'</h2>'+content+'</section>'
 }).join('')
 return '<article class="volume7"><section class="cover7"><small>PSYCHE　 /　08</small>'+hero6()+'<h1>Saját önismereti könyvem</h1><p>'+details.length+' kérdőív · '+visible.length+' fejezet · személyes példány</p></section><section class="leaf7 toc7"><h2>Tartalom</h2>'+toc+'</section>'+body+'</article>'
}
export function book7(m,main){
 main.innerHTML=nav7()+'<div class="tools"><button id="pdf7" class="btn">Nyomtatás / Mentés PDF-ként</button><label><input id="mask7" type="checkbox" checked> Mérési dátumok elrejtése</label></div><p class="screen">A könyv személyes eredményeket tartalmaz. A napló szövegét nem tesszük bele. Nyomtatáskor kapcsold ki a böngésző fejlécét és láblécét. A PDF külön, titkosítás nélküli fájl.</p><div id="preview7"></div>'
 const q=s=>main.querySelector(s)
 function draw(){
  q('#preview7').innerHTML=m.now.size?volume7(m,q('#mask7').checked):'<section class="pane"><h1>Saját önismereti könyvem</h1><p>Az első mentett eredmény után itt nyílik meg a könyved.</p><a class="btn" href="#home">Kérdőívet választok</a></section>'
  q('#pdf7').disabled=!m.now.size
  main.querySelectorAll('[data-chapter7]').forEach(b=>b.onclick=()=>q('#leaf7-'+b.dataset.chapter7).scrollIntoView({block:'start'}))
 }
 q('#mask7').onchange=draw;q('#pdf7').onclick=()=>window.print();draw()
}
