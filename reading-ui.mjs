import {scaleLabels,fieldScenes} from './examples8.mjs'
import {depth8} from './depth8.mjs'
import {loadSources} from './src/core/sources.mjs'
import {bandReadings,attachmentReport} from './bands.mjs'
import {readings,loadReading} from './reading-index.mjs'
const rxText=x=>String(x??'').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const rxFmt=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
const rich=t=>rxText(String(t??'').replace(/<strong>/gi,'⟦b⟧').replace(/<\/strong>/gi,'⟦/b⟧')).replaceAll('⟦b⟧','<strong>').replaceAll('⟦/b⟧','</strong>')
const asList=a=>[].concat(a||[]).filter(Boolean)
const paras=a=>asList(a).map(t=>'<p>'+rich(t)+'</p>').join('')
const steps=a=>'<ol>'+asList(a).map(t=>'<li>'+rich(t)+'</li>').join('')+'</ol>'
const section=(label,content,open=false)=>content?`<details class="chapter" ${open?'open':''}><summary>${label}</summary><div>${content}</div></details>`:''
const alias=(id,k)=>id==='kotodes'?({anx:'anxiety',avo:'avoidance'}[k]||k):k
const supplements={
 assert:'Önérvényesítés. Azt a szempontot emeli ki, mennyire törekszel saját érdekeid képviseletére konfliktusban. Mi segít kimondani egy kérést anélkül, hogy lezárnád a beszélgetést?',
 coop:'Együttműködés. Arra irányítja a figyelmet, mennyire adsz teret a másik szempontjainak. Mikor sikerült mindkettőtök igényeit megfogalmazni?',
 ho_OC:'A változásra való nyitottság az önálló döntések és az újdonság keresésének közös irányát mutatja.',
 ho_SE:'Az önérvényesítés a teljesítmény és a befolyás fontosságát fogja össze. Milyen célra használod a befolyásodat?',
 ho_CO:'A megőrzés a biztonság, a hagyományok és a szabályok szerepét foglalja össze. Mikor jelent számodra értéket a kiszámíthatóság?',
 ho_ST:'Az önmeghaladás más emberek és a tágabb világ jóllétének fontosságát kapcsolja össze. Kinek a szempontját vetted figyelembe egy döntésnél?'
}
function grade(sc,d){
 const v=d[1],p=(v-d[2])/(d[3]-d[2])
 return sc.cut?v>=sc.cut[1]?'hi':v<=sc.cut[0]?'lo':'mid':p>=.6667?'hi':p<=.3333?'lo':'mid'
}
function ysqText(book,key){
 const x=book.deep[key],meta=book.meta[key],co=book.links[key],ex=book.extra[key]
 if(!x||!meta)return ''
 const c=x.megkuzdes
 return `<div class="readIntro"><small>${rxText(book.domains.find(d=>d.key===meta.domain)?.name)} · ${meta.start}–${meta.end}. tétel</small>
 <blockquote>${rich(x.mag)}</blockquote><small>A séma lehetséges belső mondata</small></div>
 <div class="readShortcuts"><button data-chapter="0">Jelentés</button><button data-chapter="2">Eredet</button><button data-chapter="4">Megküzdés</button><button data-chapter="8">Gyakorlatok</button></div><p class="boundary">Az alábbiak a séma általános leírásai. A válaszokból önmagukban nem derül ki, mi történt veled vagy hogyan alakultak a családi kapcsolataid.</p>
 ${sceneCard('ysq',key)}
 ${section('Mit jelent?',paras(x.mitJelent),true)}
 ${section('Milyen szükséglet kapcsolódhat hozzá?',paras(x.szukseglet))}
 ${section('Honnan eredhet?',paras(x.gyoker))}
 ${section('Mi hozhatja elő?',paras(co?.triggerek))}
 ${section('Három megküzdési mód',[['Megadás',c.megadas],['Elkerülés',c.elkerules],['Túlkompenzálás',c.tulkomp]].map(([label,t])=>'<h4>'+label+'</h4>'+paras(t)).join(''))}
 ${section('Kapcsolatokban és munkában',paras(x.kapcsolat))}
 ${section('Mi tarthatja fenn?',paras(x.fennmarad))}
 ${section('Kapcsolódó sémák',paras(co?.leiras)+(co?.kapcsolatok||[]).filter(k=>book.meta[k]).map(k=>`<a class="readChip" href="#read/ysq/${k}">${rxText(book.meta[k].title)} ↗</a>`).join(''))}
 ${section('Mit próbálhatsz ki?',steps(x.lepesek)+paras(ex?.technikak))}
 ${section('Kérdések magadhoz',steps(x.kerdesek)+'<a href="#notes/ysq" class="tag">Napló megnyitása →</a>')}
 ${section('Az eredeti oldal könyv- és podcastajánlói',paras(ex?.konyvek)+paras(ex?.podcast))}`
}
export function scaleTerms(id){return Object.values(scaleLabels[id]||{}).join(' ')}
function general(book,record){
 let pattern=[]
 if(record&&book.profil){
  const levels={},d={}
  for(const [k,v] of Object.entries(record.d)){
   const key=alias(record.id,k)
   d[key]=v
   if(book.skalak?.[key])levels[key]=grade(book.skalak[key],v)
  }
  try{pattern=book.profil({...record,d},levels)}catch{pattern=[]}
 }
 const tabs=[['Háttér','Milyen tapasztalatok'],['Hétköznapok','Hogyan jelenhet'],['Gyakorlatok','Gyakorlati lépések'],['Kérdések','Önreflexiós kérdések']]
 return `<div class="readShortcuts">${tabs.map(([label,needle])=>'<button data-needle="'+needle+'">'+label+'</button>').join('')}</div>
 ${record?.id==='imago'&&!record.x?'<p class="boundary">A három részletes rangsor nem szerepel ebben a mentésben. Alább az általános útmutatót olvashatod.</p>':''}
 ${attachmentReport(record).map(([title,html],i)=>section(title,html,i===0)).join('')}
 <h3>${rxText(book.cim||'Értelmezési útmutató')}</h3>${paras(book.bevezeto)}
 ${section(record?.id==='imago'?'Saját Imágó-portré':'A skálák együtt',paras(pattern),true)}
 ${section('Milyen tapasztalatok befolyásolhatják?',paras(book.gyoker))}
 ${section('Hogyan jelenhet meg a hétköznapokban?',paras(book.mindennap))}
 ${section('Mi tarthatja fenn?',paras(book.fennmarad))}
 ${book.lepesek?.length?section('Gyakorlati lépések',steps(book.lepesek)):''}
 ${book.kerdesek?.length?section('Önreflexiós kérdések',steps(book.kerdesek)):''}
 ${paras(book.megjegyzes)}`
}
function scaleText(book,id,key,d,withGeneral){
 if(id==='ysq')return ysqText(book,key)
 if(id==='imago')return '<p>Ez a pont a szükségletre adott saját jelölésed erősségét mutatja 0–3 között. Azonos pontoknál a tételsorrend dönt a megjelenítésről.</p>'+sceneCard(id,key)+(withGeneral?general(book):'')
 const sc=book.skalak?.[alias(id,key)]
 const bands=bandReadings(id,key,d?.[1])
 if(bands){
  const intro=d?'A kiemelt sáv a teljes válaszsor eredményét mutatja.':'Az összes sávot megnézheted. Személyes besorolás a teljes kitöltés után jelenik meg.'
  return '<div class="bandGuide"><p>'+intro+' A határok a kérdőív saját skálájára vonatkoznak. Az értelmezés önismereti támpont, nem diagnózis.</p>'+
    bands.map(b=>section(rxText(b.range+' · '+b.label)+(b.active?' · A mérésed sávja':''),'<p>'+rich(b.text)+'</p>',b.active)).join('')+'</div>'+
    (sc?section('További magyarázatok és ötletek',['lo','mid','hi'].map((l,i)=>sc[l]?'<h4>'+['Alacsonyabb érték','Köztes érték','Magasabb érték'][i]+'</h4>'+paras(sc[l])+paras(i===0?sc.tipLo:i===2?sc.tipHi:null):'').join('')):'')+
    sceneCard(id,key)+(withGeneral?general(book):'')
 }
 if(!sc)return paras(supplements[key])+sceneCard(id,key)+(withGeneral?general(book):'')
 const labels={lo:'Alacsonyabb érték',mid:'Köztes érték',hi:'Magasabb érték',...book.szint}
 const gradeKey=d?grade(sc,d):null
 return `${d?`<small>${sc.cut?'Az eredeti értékelési határok alapján':'A lehetséges ponttartomány harmadai alapján'} · Nincs népességi rangsorolás</small>`: '<p>A leírások az értékek lehetséges jelentését mutatják. A hiányos skálához nem rendelünk végleges szintet.</p>'}
 ${['lo','mid','hi'].filter(l=>sc[l]).map(l=>section(rxText(labels[l])+(l===gradeKey?' · A mérésed sávja':''),paras(sc[l])+paras(l==='lo'?sc.tipLo:l==='hi'?sc.tipHi:null),l===gradeKey||(!d&&l==='mid'))).join('')}
 ${sceneCard(id,key)}
 ${withGeneral?general(book):''}`
}
function breakdown(g,t,draft){
 if(t.id!=='ysq'){
  if(!g.parts?.length)return ''
  const sum=g.parts.reduce((n,[,v])=>n+v,0),avg=sum/g.parts.length
  const formula=g.method==='center'?rxFmt(avg)+' − '+rxFmt(g.all)+' (összes válasz átlaga)':g.method==='mean'?rxFmt(sum)+' ÷ '+g.parts.length+(Math.abs(avg-g.value)>.001?' → '+rxFmt(avg)+' · átszámítva':''):g.parts.length+' tétel pontösszege'
  const details=g.parts.map(([n,v])=>{const i=t.items[n-1],choice=t.options(i)[draft.a[n]]
   return '<p><b>'+n+'. '+rxText(i.t)+'</b><br>'+rxText(choice.l)+' · <span>'+rxFmt(v)+' pont</span></p>'
  }).join('')
  return '<div class="arithmetic"><b>Hogyan jött ki az érték?</b><p>'+formula+' = '+rxFmt(g.value)+'</p>'+section('Mely válaszok számítanak bele?',details+'<small>A pontok a teszt saját pontozását követik, ideértve a fordított tételeket is. A megjelenített számokat kerekítjük.</small>')+'</div>'
 }
 const items=t.items.filter(i=>i.s===g.key&&draft.a[i.n]!=null)
 const nums=items.map(i=>t.options(i)[draft.a[i.n]].v)
 const total=nums.reduce((a,b)=>a+b,0)
 return `<div class="arithmetic"><b>Hogyan jött ki a ${rxFmt(g.value)}?</b>
 <p>${nums.length<=12?'('+nums.join(' + ')+')':total+' pont'} ÷ ${items.length} = ${rxFmt(g.value)}</p>
 ${section('Mely válaszok számítanak bele?',items.map((i,j)=>`<p><b>${i.n}. ${rxText(i.t)}</b><br>${nums[j]} · ${rxText(t.options(i)[draft.a[i.n]].l)}</p>`).join(''))}
 ${g.n<g.total?`<p>A hátralévő ${g.total-g.n} válasz még módosítja az átlagot. Ha mindegyikre 1-et jelölsz, ${rxFmt(g.low)}, ha mindegyikre 6-ot, ${rxFmt(g.high)} lesz.</p>`:''}</div>`
}
export function scoreFold(id,g,opts={}){
 const {t,draft,final,old}=opts
 const key=g.key,v=g.value,complete=!!final||g.n===g.total
 const meta=final?'Pontszám · '+final[2]+'–'+final[3] :(complete?'Kitöltöttség · kész':'Kitöltöttség')+' · '+g.n+'/'+g.total+' válasz'
 const fraction=final?(v-final[2])/(final[3]-final[2]):g.n/g.total
 const prior=final&&old?.d[key]
 return `<details class="readCard" data-book="${rxText(id)}" data-scale="${rxText(key)}" ${final?'data-final="'+[v,final[2],final[3]].join(',')+'"':''}>
 <summary><span class="readStat">${meta}</span><b>${rxText(g.name)}</b><strong>${rxFmt(v)}</strong>
 <span class="readLine"><i style="width:${Math.min(100,Math.max(0,100*fraction))}%"></i></span>
 <span class="readAction">${complete?'':'Lehetséges végérték · '+rxFmt(g.low)+'–'+rxFmt(g.high)+'<br>'}<span>Mit jelent? ${id==='ysq'?'Honnan eredhet?':'Értelmezés'}</span></span></summary>
 <div class="readInside">${prior&&[0,2,3].every(i=>prior[i]===final[i])?'<p>Előző mérés · '+rxFmt(prior[1])+'</p>':''}
 ${t&&draft?breakdown(g,t,draft):''}
 ${id==='ysq'&&final?'<p>A skálaátlag '+rxFmt(v)+' a hatfokú skálán. A magasabb átlag az állításokkal való erősebb egyetértést tükrözi.</p>':''}
 <div class="readBody"></div></div></details>`
}
export function bookFold(id){
 return `<details class="readCard bookFold" data-book="${rxText(id)}"><summary><b>Részletes értelmezés</b><span class="readAction">Háttér, élethelyzetek és gyakorlati lépések</span></summary><div class="readInside"><div class="readBody"></div></div></details>`
}
export function readingHooks(main,getResult){
 main.addEventListener('click',e=>{
  const jump=e.target.closest('[data-chapter],[data-needle]')
  if(!jump)return
  const body=jump.closest('.readBody,.readArticle')
  const all=[...body.querySelectorAll(':scope > .chapter')]
  const target=jump.dataset.needle?all.find(x=>x.querySelector('summary').textContent.startsWith(jump.dataset.needle)):all[+jump.dataset.chapter]
  if(target){target.open=true;target.querySelector('summary').focus({preventScroll:true});target.scrollIntoView({block:'start'})}
 })
 main.addEventListener('toggle',async e=>{
  const el=e.target
  if(!el.open||!el.matches('details[data-book]'))return
  const body=el.querySelector('.readBody')
  if(!body||body.dataset.loaded)return
  body.textContent='Értelmezés betöltése…'
  try{
   const {book:id,scale:key,final}=el.dataset
   const book=await loadReading(id);await loadSources()
   const record=getResult()
   if(!el.isConnected)return
   body.innerHTML=key?scaleText(book,id,key,final?['',...final.split(',').map(Number)]:null,!final):general(book,record?.id===id?record:null)
   body.dataset.loaded='1'
  }catch{body.textContent='A magyarázat nem töltődött be. Zárd össze, majd nyisd meg újra.'}
 },true)
}
export async function readPage(main,id,key,catalog){
 const hash=location.hash
 main.innerHTML='<p>Betöltés…</p>'
 try{
  const book=await loadReading(id);await loadSources()
  if(hash!==location.hash||!book)return
  let content
  if(id==='ysq'){
   const k=Object.hasOwn(book.meta,key)?key:'ed'
   content=`<div class="schemaPicker" role="navigation" aria-label="Sémák">${Object.entries(book.meta).map(([code,m])=>`<a class="readChip" aria-current="${code===k?'page':'false'}" href="#read/ysq/${code}">${rxText(m.title)}</a>`).join('')}</div><h2>${rxText(book.meta[k].title)}</h2>${ysqText(book,k)}`
   }else{
   const labels=scaleLabels[id]||{}
   const parts=Object.entries(labels).map(([k,name])=>section(rxText(name),scaleText(book,id,k,null,false),k===key)).join('')
   content=general(book)+(parts?'<h3>A skálák értelmezése</h3>'+parts:'')
  }
  main.innerHTML=`<section class="pane readArticle"><a href="#library" class="tag">← Tudástár</a><h1>${rxText(catalog[id].title)}</h1>${content}<a href="#info/${id}" class="btn">Kérdőív megnyitása →</a></section>`
  if(key&&id!=='ysq'){
   const target=Array.from(main.querySelectorAll('[data-example]')).find(el=>el.dataset.example===id+'.'+key)
   target?.closest('details')?.querySelector('summary')?.scrollIntoView({block:'start'})
  }
 }catch{if(hash===location.hash)main.textContent='Nem sikerült betölteni az értelmezést.'}
}

export function scenarioPrompt(id,key){
 const scene=fieldScenes[id+'.'+key],name=scaleLabels[id]?.[key]
 return scene&&name?name+' · '+scene[2]:''
}
function sceneCard(id,key){
 const scene=fieldScenes[id+'.'+key]
 if(!scene)return ''
 const [event,phrase,exercise]=scene.map(rxText)
 return depth8(id,key)+`<section class="scene43" data-example="${rxText(id+'.'+key)}"><small>Hétköznapi példa · illusztráció</small><p>${event}</p><strong>Így is elindulhat a beszélgetés</strong><blockquote>„${phrase}”</blockquote><strong>Próbáld ki</strong><p>${exercise}</p><a href="#notes/${encodeURIComponent(id)}/scale/${encodeURIComponent(key)}">Naplózom a gyakorlatot →</a></section>`
}
