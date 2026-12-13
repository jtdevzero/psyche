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
   return '<p><b>'+n+'. '+rxText(i.t)+'</b><br>'+rxText(choice.l)+' · '+rxFmt(v)+' pont</p>'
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
   const book=await loadReading(id)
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
  const book=await loadReading(id)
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
   target?.closest('details')?.querySelector('summary')?.scrollIntoView({block:'center'})
  }
 }catch{if(hash===location.hash)main.textContent='Nem sikerült betölteni az értelmezést.'}
}

const scaleLabels={
 "ecr": {
  "anx": "Kötődési szorongás",
  "avd": "Kötődési elkerülés"
 },
 "smi": {
  "vuln": "Sebezhető gyermek",
  "angry": "Dühös gyermek",
  "impulsive": "Impulzív gyermek",
  "happy": "Boldog gyermek",
  "compliant": "Alávető",
  "detached": "Elszakadó védő",
  "soother": "Elterelő öncsillapító",
  "grandiose": "Túlkompenzáló önfelfújó",
  "bully": "Támadó",
  "punitive": "Büntető szülő",
  "demanding": "Követelő szülő",
  "healthy": "Egészséges felnőtt",
  "wise": "Bölcs felnőtt"
 },
 "tas": {
  "total": "TAS-20 összpontszám",
  "DIF": "Érzelmek azonosításának nehézsége",
  "DDF": "Érzelmek leírásának nehézsége",
  "EOT": "Kifelé irányuló gondolkodás"
 },
 "iief": {
  "EF": "Erekciós Funkció",
  "OF": "Orgazmusfunkció",
  "SD": "Szexuális Vágy",
  "IS": "Közösülési Elégedettség",
  "OS": "Általános Elégedettség"
 },
 "pedt": {
  "total": "PEDT összpontszám"
 },
 "sdi": {
  "D": "Partneri vágy",
  "S": "Szóló vágy"
 },
 "des": {
  "total": "DES-II átlag",
  "ABS": "Abszorpció",
  "AMN": "Amnézia",
  "DPD": "Depersonalizáció / Derealizáció"
 },
 "ssss": {
  "PL": "Szenvedélyes-Szerető",
  "PI": "Erős-Független",
  "OD": "Nyitott-Direkt"
 },
 "nsss": {
  "total": "Szexuális elégedettség",
  "EGO": "Ego-fókuszú",
  "PA": "Partner- és aktivitásfókuszú"
 },
 "saq": {
  "SC": "Szexuális Tudatosság",
  "SM": "Szexuális Monitorozás",
  "SA": "Vonzerő-Tudatosság",
  "AS": "Szexuális Asszertivitás"
 },
 "love": {
  "A": "Elismerő szavak",
  "B": "Minőségi idő",
  "C": "Ajándék elfogadása",
  "D": "Szolgálat",
  "E": "Fizikai érintés"
 },
 "apo": {
  "R": "Sajnálat kifejezése",
  "A": "Felelősség vállalása",
  "M": "Jóvátétel",
  "P": "Őszinte megbánás",
  "F": "Bocsánat kérése"
 },
 "imago": {"n48":"Biztonságérzet","n49":"Feltétel nélküli szeretet","n50":"Elfogadás","n51":"Meghallgatás","n52":"Autonómia","n53":"Játékosság","n54":"Érzelmi közelség","n55":"Fizikai érintés","n56":"Elismerés","n57":"Vezetés"},
 "bf": {
  "O": "Nyitottság",
  "C": "Lelkiismeretesség",
  "E": "Extraverzió",
  "A": "Barátságosság",
  "N": "Neuroticizmus"
 },
 "via": {
  "creativity": "Kreativitás",
  "curiosity": "Kíváncsiság",
  "judgment": "Ítélőképesség",
  "learning": "Tanulás szeretete",
  "perspective": "Bölcsesség / perspektíva",
  "bravery": "Bátorság",
  "perseverance": "Kitartás",
  "honesty": "Őszinteség",
  "zest": "Lelkesedés",
  "love": "Szeretet",
  "kindness": "Kedvesség",
  "social_iq": "Szociális intelligencia",
  "teamwork": "Csapatmunka",
  "fairness": "Igazságosság",
  "leadership": "Vezetői készség",
  "forgiveness": "Megbocsátás",
  "humility": "Alázat",
  "prudence": "Óvatosság",
  "self_regulation": "Önszabályozás",
  "beauty": "Szépség értékelése",
  "gratitude": "Hála",
  "hope": "Remény",
  "humor": "Humor",
  "spirituality": "Spiritualitás"
 },
 "las": {
  "eros": "Eros (szenvedélyes)",
  "ludus": "Ludus (játékos)",
  "storge": "Storge (baráti)",
  "pragma": "Pragma (gyakorlatias)",
  "mania": "Mania (birtokló)",
  "agape": "Agape (önfeláldozó)"
 },
 "tki": {
  "comp": "Versengő",
  "coll": "Együttműködő",
  "compr": "Kompromisszumkereső",
  "avoid": "Elkerülő",
  "acc": "Alkalmazkodó",
  "assert": "Önérvényesítés-index",
  "coop": "Együttműködés-index"
 },
 "gott": {
  "strength": "Alapok átlaga",
  "risk": "Négy lovas átlaga",
  "maps": "Szeretet-térkép",
  "fond": "Megbecsülés és csodálat",
  "turn": "Egymás felé fordulás",
  "repair": "Javítási kísérletek",
  "crit": "Kritika",
  "cont": "Megvetés",
  "def": "Védekezés",
  "stone": "Falazás"
 },
 "fti": {
  "exp": "Felfedező",
  "bld": "Építő",
  "dir": "Irányító",
  "neg": "Közvetítő"
 },
 "pvq": {
  "SD": "Önirányítás",
  "ST": "Stimuláció",
  "HE": "Hedonizmus",
  "AC": "Teljesítmény",
  "PO": "Hatalom",
  "SE": "Biztonság",
  "CO": "Konformitás",
  "TR": "Hagyomány",
  "BE": "Jóindulat",
  "UN": "Univerzalizmus",
  "ho_OC": "Nyitottság a változásra",
  "ho_SE": "Önérvényesítés",
  "ho_CO": "Megőrzés",
  "ho_ST": "Önmeghaladás"
 },
 "ft": {
  "U": "Megfelelő",
  "Q": "Kérdező",
  "O": "Kötelességtudó",
  "R": "Lázadó"
 },
 "kolbe": {
  "ff": "Tényfeltáró",
  "ft": "Rendszerező",
  "qs": "Gyorsindító",
  "im": "Megvalósító"
 },
 "meq": {
  "total": "MEQ-pontszám"
 },
 "ips": {
  "total": "IPS összpontszám"
 },
 "ders": {
  "total": "DERS-SF összpontszám",
  "strat": "Korlátozott stratégiák",
  "nonacc": "Érzelmek el nem fogadása",
  "impulse": "Impulzuskontroll",
  "goals": "Célirányos működés",
  "aware": "Érzelmi tudatosság hiánya",
  "clarity": "Érzelmi tisztánlátás hiánya"
 },
 "scs": {
  "total": "Önegyüttérzés (átlag)",
  "SK": "Önkedvesség",
  "SJ": "Önítélkezés (nyers)",
  "CH": "Közös emberi tapasztalat",
  "IS": "Elszigeteltség (nyers)",
  "MI": "Tudatos jelenlét",
  "OI": "Túlazonosulás (nyers)"
 },
 "tfeq": {
  "EE": "Érzelmi evés",
  "UE": "Kontrollálatlan evés",
  "CR": "Kognitív visszafogás"
 },
 "asrs": {
  "partA": "A rész: jelzett tételek",
  "inatt": "Figyelmetlenség",
  "hyper": "Hiperaktivitás / impulzivitás",
  "partB": "B rész: gyakori tünetek"
 },
 "phq9": {
  "total": "PHQ-9 összpontszám"
 },
 "gad7": {
  "total": "GAD-7 összpontszám"
 },
 "rses": {
  "total": "Önértékelés (RSES)"
 },
 "gse": {
  "total": "Énhatékonyság (GSE)"
 },
 "bfne": {
  "total": "Ítélettől való félelem (BFNE-II)"
 },
 "obgy": {
  "total": "Gyakorlati önbizalom (átlag)",
  "KI": "Kiállás magamért",
  "HA": "Határok, nemet mondás",
  "KE": "Kezdeményezés, kockázat",
  "HI": "Hibák, kudarc kezelése",
  "LA": "Láthatóság, elismerés"
 },
 "pulse": {
  "who5": "Jóllét",
  "pss4": "Stressz",
  "cbiP": "Kimerültség",
  "ucla": "Magányosság",
  "sleep": "Alvás"
 },
 "who5": {
  "total": "Jóllét (WHO-5)"
 },
 "pss": {
  "total": "Észlelt stressz (PSS-10)",
  "H": "Tehetetlenség-érzés",
  "E": "Megküzdési bizalom hiánya"
 },
 "cbi": {
  "P": "Személyes kiégés",
  "W": "Munkához kötött kiégés"
 },
 "brs": {
  "total": "Reziliencia (BRS)"
 },
 "ucla": {
  "total": "Magányosság (UCLA-3)"
 },
 "mlq": {
  "P": "Az értelem jelenléte",
  "S": "Az értelem keresése"
 },
 "maas": {
  "total": "Tudatos jelenlét (MAAS)"
 },
 "sci": {
  "total": "Alvásminőség (SCI)"
 },
 "ess": {
  "total": "Nappali álmosság (Epworth)"
 },
 "bas": {
  "total": "Testkép (BAS-2)"
 },
 "uwes": {
  "total": "Munkahelyi bevonódás (UWES-9)",
  "VI": "Lendület",
  "DE": "Elkötelezettség",
  "AB": "Elmélyülés"
 },
 "grit": {
  "total": "Kitartás (Grit-S)",
  "CI": "Az érdeklődés állandósága",
  "PE": "Erőfeszítés kitartása"
 },
 "saps": {
  "S": "Magas mérce",
  "D": "Diszkrepancia (soha nem elég)"
 },
 "swls": {
  "total": "Élettel való elégedettség (SWLS)"
 },
 "lotr": {
  "total": "Optimizmus (LOT-R)"
 },
 "gq6": {
  "total": "Hála (GQ-6)"
 },
 "bpns": {
  "AS": "Autonómia – kielégülés",
  "AF": "Autonómia – frusztráció",
  "RS": "Kapcsolódás – kielégülés",
  "RF": "Kapcsolódás – frusztráció",
  "CS": "Kompetencia – kielégülés",
  "CF": "Kompetencia – frusztráció"
 },
 "audit": {
  "total": "AUDIT összpontszám",
  "C": "Fogyasztás",
  "D": "Kontroll elvesztése",
  "H": "Következmények"
 },
 "sas": {
  "total": "Problémás telefonhasználat (SAS-SV)"
 },
 "bscs": {
  "total": "Önkontroll (BSCS)"
 },
 "maia2": {
  "noticing": "Észrevevés",
  "not-distract": "Nem-elterelődés",
  "not-worry": "Nem-aggódás",
  "attention": "Figyelem-szabályozás",
  "emotional-aware": "Érzelmi tudatosság",
  "self-reg": "Önszabályozás",
  "body-listen": "Test-hallgatás",
  "trusting": "Bizalom"
 },
 "sisses": {
  "ses": "SES — Szexuális izgalom",
  "sis1": "SIS1 — Belső gátlás",
  "sis2": "SIS2 — Külső gátlás"
 },
 "ysq": {
  "ed": "Érzelmi Depriváció",
  "ab": "Elhagyatottság / Instabilitás",
  "ma": "Bizalmatlanság / Abúzus",
  "si": "Társas Izoláció",
  "ds": "Fogyatékosság / Szégyen",
  "su": "Társas Nemkívánatosság",
  "fa": "Teljesítmény Kudarc",
  "di": "Funkcionális Függőség",
  "vh": "Sérülékenység",
  "em": "Behálózottság",
  "sb": "Leigázottság",
  "ss": "Önfeláldozás",
  "ei": "Érzelmi Gátoltság",
  "us": "Könyörtelen Mércék",
  "et": "Feljogosítottság",
  "is": "Elégtelen Önkontroll",
  "as": "Elismerés Keresése",
  "np": "Negativizmus",
  "pu": "Büntető Készenlét"
 },
 "kotodes": {
  "anx": "Szorongás",
  "avo": "Elkerülés"
 }
}

const fieldScenes={
 "ecr.anx": [
  "Egy megválaszolatlan üzenet után újra meg újra ellenőrzöd a telefonod.",
  "Jólesne tudni, mikor tudunk ma beszélni.",
  "Írd külön, mit tudsz a késésről és mit feltételezel. Milyen más magyarázat fér még bele?"
 ],
 "ecr.avd": [
  "Egy nehéz nap után csendet szeretnél, a társad viszont rögtön beszélgetne.",
  "Most kérek húsz percet magamnak, utána visszatérhetünk rá?",
  "Egy szünet után kezdeményezd te a folytatást. Mennyit segített, hogy te választottad meg az időpontot?"
 ],
 "smi.vuln": [
  "Egy elmaradt meghívás után úgy érzed, nincs helyed a többiek között.",
  "Most elbizonytalanodtam. Meghallgatnál pár percig?",
  "Fogalmazd meg, milyen megnyugtató mondatra lett volna szükséged."
 ],
 "smi.angry": [
  "Harmadszor változik a közös terv, és már egy apró kérdésre is felcsattansz.",
  "Dühös vagyok, mert szeretnék én is beleszólni.",
  "Írd le a sérelmet, majd fordítsd át egy teljesíthető kérésre."
 ],
 "smi.impulsive": [
  "Egy feszültséggel teli üzenetre azonnal küldenéd a válaszod.",
  "Szeretném átgondolni, mielőtt reagálok.",
  "Írd piszkozatba az első választ. Mi változik benne tíz perc múlva?"
 ],
 "smi.happy": [
  "Egy rögtönzött játék közben megfeledkezel arról, hogy hasznosan kellene tölteni az idődet.",
  "Van kedved csak úgy játszani egyet?",
  "Hagyj tíz percet valaminek, amit önmagáért élvezel. Milyen társaságban könnyű felszabadulnod?"
 ],
 "smi.compliant": [
  "Rábólintasz a hétvégi programra, pedig inkább pihennél.",
  "Mielőtt döntünk, elmondanám, én minek örülnék.",
  "Egy kis tétű döntésnél először írd le a saját választásodat."
 ],
 "smi.detached": [
  "Egy érzékeny beszélgetésben hirtelen csak a gyakorlati részletekről tudsz beszélni.",
  "Most nehéz szavakat találnom, de fontos nekem, amit mondasz.",
  "Jegyezd fel, melyik mondatnál távolodtál el, és mi könnyítette volna meg a jelenlétet."
 ],
 "smi.soother": [
  "Kellemetlen beszélgetés után automatikusan elindítasz egy sorozatot.",
  "Kell egy kis kikapcsolódás, később még beszélnék erről.",
  "Figyeld meg a kikapcsolódás előtti és utáni érzést. Mi maradt meg belőle?"
 ],
 "smi.grandiose": [
  "Egy ötlet bírálatakor rögtön a korábbi sikereidet sorolod.",
  "Melyik részén változtatnál, ha te vinnéd tovább?",
  "Egy visszajelzésből keress egy használható részletet. Mi volt nehéz a meghallgatásában?"
 ],
 "smi.bully": [
  "Vitában észreveszed, hogy a hangerőddel próbálod lezárni a kérdést.",
  "Felemeltem a hangom. Megállok, és meghallgatom, amit mondani szerettél volna.",
  "Írd át az utasítást kérésre úgy, hogy a másik valóban mondhasson nemet."
 ],
 "smi.punitive": [
  "Egy elütés után egész este szidod magad.",
  "A hibámért vállalom a felelősséget. A javításban segítene egy konkrét észrevétel.",
  "Válaszd külön a hibát, a következményt és a helyrehozás módját."
 ],
 "smi.demanding": [
  "Kész a feladat, mégis újabb ellenőrzéseket találsz ki.",
  "Egyezzünk meg abban, mitől számít késznek.",
  "Írj előre két befejezési feltételt. Mikor kezdtél újabbakat hozzáadni?"
 ],
 "smi.healthy": [
  "Csalódott vagy egy lemondott program miatt, mégis tudsz másik időpontot keresni.",
  "Sajnálom, hogy elmarad, és szeretnék új időpontot találni.",
  "Egy döntésben nevezd meg a saját igényedet és a másik reális lehetőségét."
 ],
 "smi.wise": [
  "Két barátod ellentétes tanácsát hallva időt hagysz a mérlegelésre.",
  "Mindkettőtök szempontját értem. Még átgondolom, mi illik hozzám.",
  "Mit tanácsolnál ugyanerre a helyzetre fél év múlva visszanézve?"
 ],
 "tas.total": [
  "Részletesen elmeséled a napodat, de nehezen mondod meg, milyen volt átélni.",
  "Segít, ha egy konkrét pillanatról kérdezel.",
  "Írj három rövid sort az eseményről, a testi jelzésről és egy lehetséges érzésről."
 ],
 "tas.DIF": [
  "Egy találkozó előtt hasonló izgalmat és aggodalmat érzel.",
  "Még keresem, hogy inkább várom vagy tartok tőle.",
  "Próbálj ki két érzelemszót ugyanarra a pillanatra. Mi szól az egyik, mi a másik mellett?"
 ],
 "tas.DDF": [
  "Tudod, hogy bánt valami, de a kérdésre csak annyit felelsz, hogy semmi.",
  "Könnyebb lenne először leírnom.",
  "Fejezd be a mondatot kétféleképpen. Amikor ez történt, azt éreztem, hogy…"
 ],
 "tas.EOT": [
  "Egy vita után az időbeosztást javítanád, miközben a társad a csalódásáról beszélne.",
  "A megoldás előtt mesélnél arról, hogyan érintett?",
  "Egy tény mellé írj egy mondatot arról is, mit jelentett neked."
 ],
 "iief.EF": [
  "Egy együttlét emlékéből főleg az marad meg, mennyire figyelted a testi reakciódat.",
  "Jólesne, ha most nem lenne elvárásunk a folytatással kapcsolatban.",
  "Válaszd külön az észlelt változást és azt, amit jelentésként társítottál hozzá."
 ],
 "iief.OF": [
  "Egy intim helyzetet utólag csak a végkimenetele alapján értékelsz.",
  "Beszélhetünk arról is, mi esett jól közben?",
  "Írj le egy kellemes és egy feszültebb pillanatot. Miben különböztek?"
 ],
 "iief.SD": [
  "Egy túlterhelt héten ritkábban jut eszedbe a közelség kezdeményezése.",
  "A közelség most is fontos, csak más tempó esne jól.",
  "Mely körülmények között jelent meg spontán érdeklődés, és mikor hiányzott?"
 ],
 "iief.IS": [
  "A közös idő után másként értékelitek, mennyire volt jó az együttlét.",
  "Mi volt számodra kényelmes, és min változtatnál?",
  "Fogalmazz meg egy megtartandó dolgot és egy szabadon visszautasítható kérést."
 ],
 "iief.OS": [
  "Egyetlen nehezebb alkalom elhomályosítja az egész időszak jó élményeit.",
  "Ha az elmúlt heteket nézzük, mit éltünk meg jónak?",
  "Nézd meg, mennyire változik az összkép, ha több alkalmat idézel fel."
 ],
 "pedt.total": [
  "Aggódsz, hogy a közelség ritmusa megfelel-e mindkettőtöknek.",
  "Milyen tempó mellett éreznéd magad kényelmesen?",
  "Írd külön a saját élményedet és a másik feltételezett véleményét. Miről van tényleges visszajelzésed?"
 ],
 "sdi.D": [
  "A közös program után több kedved van az intimitáshoz, mint egy rohanós estén.",
  "Lenne kedved kettesben időt tölteni, kötött terv nélkül?",
  "Jegyezz fel két körülményt, amely segíti a kölcsönös közeledést."
 ],
 "sdi.S": [
  "Az egyedül megélt vágyad más ritmust követhet, mint a közös érdeklődés.",
  "Szeretném tiszteletben tartani mindkettőnk személyes terét.",
  "Mely érzéseidről szeretnél beszélni, és mit tartanál meg magadnak?"
 ],
 "des.total": [
  "Egy hosszú nap egyes szakaszai részletesen, mások homályosan maradnak meg.",
  "Most nehezen idézem fel a sorrendet.",
  "Csak a biztosan felidézhető részleteket jegyezd le. Mit tudsz, és mi maradt bizonytalan?"
 ],
 "des.ABS": [
  "Olvasás közben annyira belemerülsz a történetbe, hogy észre sem veszed az időt.",
  "Teljesen belemerültem. Megismételnéd, amit kérdeztél?",
  "Mikor volt örömteli az elmélyülés, és mikor zavart meg egy másik teendőt?"
 ],
 "des.AMN": [
  "Egy korábbi megbeszélésből hiányoznak részletek, amelyekre mások utalnak.",
  "Megnézhetnénk a közös jegyzetet?",
  "Vesd össze a felidézhető részt a meglévő feljegyzéssel. A hiányokat hagyd nyitva."
 ],
 "des.DPD": [
  "Egy ismerős helyen szokatlanul távolinak tűnik a környezeted.",
  "Most furcsán távolinak érzem a dolgokat. Maradnál velem?",
  "Ha kényelmes, jegyezd le a tapasztalat időpontját, tartamát és hatását a napodra."
 ],
 "ssss.PL": [
  "Egy kapcsolatban fontos számodra a gyengédség és az érzelmi ráhangolódás.",
  "Nekem sokat jelent, ha időt hagyunk az egymásra figyelésre.",
  "Miből veszed észre, hogy kölcsönös a meghittség?"
 ],
 "ssss.PI": [
  "Egy közös programnál magabiztosan jelzed, mi fér bele neked.",
  "Van saját elképzelésem, a tiédre is kíváncsi vagyok.",
  "Keress példát arra, amikor az önállóságod mellett teret adtál a másik választásának."
 ],
 "ssss.OD": [
  "Könnyebb számodra nyíltan beszélni a közelségről, mint a partnerednek.",
  "Most jó erről beszélgetni, vagy válasszunk másik időpontot?",
  "Írj egy beszélgetésindítót, amelyben a halasztás is elfogadható."
 ],
 "nsss.total": [
  "Egy bensőséges hétvége után elégedettebbnek érzed magad, mint máskor.",
  "Mi volt most más kettőnk között?",
  "Nézd külön a közös idő mennyiségét, minőségét és a saját komfortodat."
 ],
 "nsss.EGO": [
  "Utólag rájössz, hogy a másik élményéről sokat tudsz, a sajátodról keveset mondtál.",
  "Elmondanám, nekem mi esett jól.",
  "Mikor figyeltél legutóbb a saját élményedre értékelés nélkül?"
 ],
 "nsss.PA": [
  "A közös élményben különösen fontos a másik visszajelzése és kezdeményezése.",
  "Melyik közös pillanatot ismételnéd meg szívesen?",
  "Egy példán különítsd el a megfigyelt reakciót és annak értelmezését."
 ],
 "saq.SC": [
  "Csak utólag veszed észre, mi volt kényelmes egy intim helyzetben.",
  "Idő kell, hogy megérezzem, mi esne jól.",
  "Miből ismered fel magadban az igent, a bizonytalanságot és a nemet?"
 ],
 "saq.SM": [
  "Beszélgetés közben kívülről értékeled, milyen benyomást keltesz.",
  "Most sokat foglalkoztat, hogyan látsz engem.",
  "Mit vettél észre a saját élményedből, amikor kevésbé figyelted magad kívülről?"
 ],
 "saq.SA": [
  "Egy bók után változik, mennyire érzed vonzónak magad.",
  "Jólesett, amit mondtál. Szeretném megérteni, miért volt ennyire fontos.",
  "Mi segít abban, hogy külső visszajelzés nélkül is jól érezd magad?"
 ],
 "saq.AS": [
  "Egy bizonytalan helyzetben nehéz rögtön megfogalmazni a határodat.",
  "Most álljunk meg. Akkor folytassuk, ha mindketten szeretnénk.",
  "Írj le egy rövid mondatot, amellyel időt kérhetsz vagy visszavonhatod a beleegyezésedet."
 ],
 "love.A": [
  "Egy konkrét köszönet többet jelent, mint egy általános dicséret.",
  "Észrevettem, milyen türelmesen végighallgattál.",
  "Nevezd meg egy tett hatását is, amikor megköszönöd."
 ],
 "love.B": [
  "Egy rövid, zavartalan séta után közelebb érzed magad a társadhoz.",
  "Sétáljunk egyet telefon nélkül?",
  "Mitől lett valóban közös az utolsó együtt töltött félórátok?"
 ],
 "love.C": [
  "Egy apróságból érzed, hogy eszébe jutottál valakinek.",
  "Emlékeztél rá, hogy ezt szeretem.",
  "Idézz fel egy figyelmes gesztust. Milyen emléket hordozott?"
 ],
 "love.D": [
  "Egy átvállalt feladat után érzed igazán, hogy számíthatsz a másikra.",
  "Melyik teendőben könnyíthetnék ma rajtad?",
  "Segítség előtt kérdezd meg, minek lenne tényleg haszna."
 ],
 "love.E": [
  "Egy üdvözlő ölelés sokat jelenthet egy hosszú nap után.",
  "Most jólesne egy ölelés?",
  "Beszéljétek meg, mikor kellemes az érintés és mikor jobb a tér."
 ],
 "apo.R": [
  "A vita után főleg az hiányzik, hogy a másik értse, mi fájt.",
  "Sajnálom, hogy ezzel megbántottalak.",
  "Írd le a hatást magyarázkodás nélkül."
 ],
 "apo.A": [
  "Egy közös ügyben mindenki a körülményekre mutat.",
  "Az én feladatom volt szólni, és ezt elmulasztottam.",
  "Mi volt ténylegesen a te részed a történetben?"
 ],
 "apo.M": [
  "Az elmaradt segítséget egy későbbi konkrét tett pótolhatja.",
  "Mit tehetek most a helyrehozásért?",
  "Ajánlj fel két megvalósítható lehetőséget."
 ],
 "apo.P": [
  "Ugyanaz a késés újra vitát okoz.",
  "Legközelebb indulás előtt jelzek, ha csúszom.",
  "Milyen látható változás mutatná az elhatározásodat?"
 ],
 "apo.F": [
  "A bocsánatkérés után gyors lezárást várnál.",
  "Szeretném, ha meg tudnál bocsátani. Megértem, ha idő kell.",
  "Mi segít türelmesnek maradni, amíg a másik dönt?"
 ],
 "imago.n48": [
  "Váratlan tervváltozáskor fontos a kiszámíthatóság.",
  "Mikor tudjuk biztosan, hogyan alakul az este?",
  "Nevezz meg egy apró kapaszkodót változás idejére."
 ],
 "imago.n49": [
  "Egy hiba után attól tartasz, kevésbé leszel szerethető.",
  "Jólesne most egy kis megerősítés.",
  "Mikor maradt meg a közelség egy nézeteltérés ellenére?"
 ],
 "imago.n50": [
  "Egy szokatlan érdeklődésedet csak óvatosan mutatod meg.",
  "Meghallgatnád, nekem miért érdekes ez?",
  "Melyik társaságban könnyű önmagadat adni?"
 ],
 "imago.n51": [
  "Tanácsot kapsz, pedig előbb elmondanád a történetedet.",
  "Most elsősorban meghallgatást szeretnék.",
  "Miből tudod, hogy a másik megértett?"
 ],
 "imago.n52": [
  "Mások kész tervekkel érkeznek egy téged érintő döntéshez.",
  "Szeretném én eldönteni, melyik utat választom.",
  "Melyik részben kérsz tanácsot, és melyikben önállóságot?"
 ],
 "imago.n53": [
  "A szabadidődet is feladatokkal töltöd meg.",
  "Csináljunk valamit csak a móka kedvéért.",
  "Mikor engedtél utoljára teret a céltalan játéknak?"
 ],
 "imago.n54": [
  "A napi ügyek után kevés idő marad személyes dolgokra.",
  "Mi volt ma a legfontosabb élményed?",
  "Osszatok meg egy-egy érzést, ha mindketten nyitottak vagytok rá."
 ],
 "imago.n55": [
  "Nehéz nap után megnyugtató lehet a közelség.",
  "Megfoghatom a kezed?",
  "Milyen közelség kellemes mindkettőtöknek?"
 ],
 "imago.n56": [
  "Egy háttérben végzett munka észrevétlen marad.",
  "Jólesne visszajelzés arról, amit beletettem.",
  "Milyen konkrét erőfeszítésedet szeretnéd láthatóvá tenni?"
 ],
 "imago.n57": [
  "Új helyzetben jól jönne egy tapasztalt ember mintája.",
  "Megmutatnád az első lépést?",
  "Miben szeretnél iránymutatást, és mit próbálnál utána egyedül?"
 ],
 "bf.O": [
  "Új városban a mellékutcák érdekelnek, útitársad a bevált látványosságokat keresi.",
  "Mit szólnál egy tervezett és egy szabad órához?",
  "Próbálj ki egy másik megoldást egy megszokott feladatra. Mit nyertél, mit vesztettél?"
 ],
 "bf.C": [
  "Már napokkal előre beosztod a munkát, a társad később kezdene.",
  "Melyik köztes határidő adna mindkettőnknek elég mozgásteret?",
  "Vesd össze a tervedet a tényleges időigénnyel. Hol hagynál tartalékot?"
 ],
 "bf.E": [
  "Egy mozgalmas találkozó után még beszélgetnél, más inkább hazamenne.",
  "Te mennyi időre maradnál szívesen?",
  "Pontozd az energiádat egy négyszemközti és egy nagyobb találkozó előtt és után."
 ],
 "bf.A": [
  "A békesség kedvéért elfogadsz egy számodra kényelmetlen megoldást.",
  "Értem az érvedet, és van egy másik szempontom is.",
  "Idézz fel egy helyzetet, amikor kedves és határozott is tudtál lenni."
 ],
 "bf.N": [
  "Egy rövid, szokatlan hangú levél estig foglalkoztat.",
  "Jól értem, hogy változtatást kérsz, vagy csak pontosítasz?",
  "Válaszd külön az első érzelmi reakció erejét és azt, mennyi idő alatt csillapodott."
 ],
 "via.creativity": [
  "Elakadtok egy régi munkafolyamatban.",
  "Mi lenne, ha fordított sorrendben próbálnánk?",
  "Készíts három vázlatot, mielőtt bármelyiket értékelnéd."
 ],
 "via.curiosity": [
  "Egy kolléga máshogy oldja meg ugyanazt a feladatot.",
  "Miért éppen ezt az utat választottad?",
  "Tegyél fel egy nyitott kérdést, majd még egyet a válasz alapján."
 ],
 "via.judgment": [
  "Két beszámoló ellentmond egymásnak.",
  "Mi változtatná meg a véleményünket?",
  "Gyűjts egy adatot a kedvenc magyarázatod ellen is."
 ],
 "via.learning": [
  "Egy új téma miatt szívesen gyakorolsz munka után is.",
  "Elmagyarázhatom, mit értettem meg?",
  "Taníts meg egy fogalmat egy hétköznapi példával."
 ],
 "via.perspective": [
  "Egy barátod egyetlen kudarc alapján ítéli meg az egész évet.",
  "Mi mindent próbáltál még azóta?",
  "Meséld el ugyanazt a történetet egy nap és egy év távlatából."
 ],
 "via.bravery": [
  "Egy megbeszélésen te látod először a kényes problémát.",
  "Van egy aggályom, amit érdemes lenne megvizsgálni.",
  "Fogalmazd meg a legkisebb biztonságos lépést a megszólaláshoz."
 ],
 "via.perseverance": [
  "Az első sikertelen próbálkozás után újra nekifutsz.",
  "Melyik részen érdemes más módszert keresnünk?",
  "Döntsd el előre, mikor tartasz szünetet és értékeled újra a célt."
 ],
 "via.honesty": [
  "Észreveszed, hogy túl kedvező képet adtál a haladásról.",
  "Pontosítanám, mi készült el ténylegesen.",
  "Írd le a tényeket és külön a reményeidet."
 ],
 "via.zest": [
  "Lendületed másokat is bevon, de valaki lemarad.",
  "Milyen tempó lenne jó nektek?",
  "Figyeld meg, mi ad lendületet és mikor kell lassítanod."
 ],
 "via.love": [
  "Fontos hírt először egy közeli emberrel osztanál meg.",
  "Most neked is van időd beszélgetni?",
  "Melyik kapcsolatodban könnyű adni és elfogadni is a figyelmet?"
 ],
 "via.kindness": [
  "Segítenél valakinek, bár a napod már tele van.",
  "Húsz percet tudok most rászánni. Ez segítene?",
  "Válassz olyan gesztust, amely a saját keretedbe is belefér."
 ],
 "via.social_iq": [
  "Egy találkozón feltűnik, hogy valaki elcsendesedett.",
  "Szeretnél hozzátenni valamit, vagy inkább később beszéljünk?",
  "Ellenőrizd egy tapintatos kérdéssel az első benyomásodat."
 ],
 "via.teamwork": [
  "A látványos részt már kiosztották, a háttérmunka gazdátlan.",
  "Hogyan osszuk el a kevésbé látható feladatokat?",
  "Nevezz meg egy hozzájárulást, amely könnyen észrevétlen maradna."
 ],
 "via.fairness": [
  "Ugyanaz a szabály eltérően érinti a csapat tagjait.",
  "Kit hoz nehéz helyzetbe ez a döntés?",
  "Nézd végig a lehetőségeket egy kevésbé hallható résztvevő szemével."
 ],
 "via.leadership": [
  "Sok jó ötlet után senki nem tudja, ki kezdjen.",
  "Ki melyik következő lépést vállalja?",
  "Zárj egy egyeztetést közös céllal, felelőssel és időponttal."
 ],
 "via.forgiveness": [
  "Egy régi sérelem már ritkábban jut eszedbe, de a határod megmarad.",
  "Ezt el tudom engedni, a megállapodásunkra továbbra is szükségem van.",
  "Mi változhat benned akkor is, ha a kapcsolat nem változik?"
 ],
 "via.humility": [
  "Dicséretkor minden érdemet másoknak adnál.",
  "Köszönöm, én az előkészítésen dolgoztam.",
  "Nevezd meg a saját és mások hozzájárulását egy-egy mondatban."
 ],
 "via.prudence": [
  "Egy ajánlatra azonnali választ várnak.",
  "Mikorra van ténylegesen szükség a döntésemre?",
  "Jelölj ki egy információt, amelyet még ellenőriznél, és egy döntési időpontot."
 ],
 "via.self_regulation": [
  "Egy ingerült válasz már majdnem elkészült.",
  "Kis idő múlva nyugodtabban tudok válaszolni.",
  "Figyeld meg, milyen jelből veszed észre a reakció előtti pillanatot."
 ],
 "via.beauty": [
  "Egy ismerős utcán most tűnik fel a délutáni fény.",
  "Megmutathatom, mi fogott meg benne?",
  "Állj meg egy percre, és írj le három apró részletet."
 ],
 "via.gratitude": [
  "Valaki megkönnyítette a reggeledet.",
  "Azzal segítettél, hogy előre szóltál.",
  "Köszönd meg a konkrét tettet és mondd el a hatását."
 ],
 "via.hope": [
  "Egy terv meghiúsul, de a cél még fontos.",
  "Milyen más úton indulhatnánk el?",
  "Rajzolj két lehetséges útvonalat ugyanahhoz a célhoz."
 ],
 "via.humor": [
  "Egy tréfa oldhatja a feszültséget, de el is terelheti a figyelmet.",
  "Most jól jönne egy kis könnyedség, vagy maradjunk a témánál?",
  "Miből láttad, hogy a másik is élvezte a viccet?"
 ],
 "via.spirituality": [
  "Egy szokás vagy közösség tágabb értelmet ad a napodnak.",
  "Neked mi ad irányt nehéz helyzetben?",
  "Kapcsolj össze egy számodra fontos értéket egy mai cselekedettel."
 ],
 "las.eros": [
  "Egy új kapcsolatban a vonzalom gyorsan kialakul.",
  "Milyen tempóban szeretnél közelebb kerülni?",
  "Mit tudsz már a másik hétköznapjairól a vonzalmon túl?"
 ],
 "las.ludus": [
  "A könnyed ismerkedést eltérően értelmezitek.",
  "Én most ezt keresem. Te mire számítasz?",
  "Tisztázd, milyen vállalást értesz egy találkozás alatt."
 ],
 "las.storge": [
  "Egy barátságban lassan megváltozik a közelség.",
  "Te is érzel változást köztünk?",
  "Mely közös szokások adnak biztonságot?"
 ],
 "las.pragma": [
  "A közös jövőnél először a gyakorlati feltételeket mérlegeled.",
  "Milyen hétköznapot képzelsz el együtt?",
  "Válaszd külön az alapvető igényt és a rugalmas preferenciát."
 ],
 "las.mania": [
  "Egy bizonytalan üzenet után megnyugtatást keresel.",
  "Szeretném tisztázni, mire számíthatok.",
  "Írd le, mi az, amit biztosan tudsz, mielőtt következtetsz."
 ],
 "las.agape": [
  "A másik kedvéért sorozatosan átszervezed a napodat.",
  "Most nekem is szükségem lenne segítségre.",
  "Melyik vállalásod volt örömteli, és melyik járt lemondással?"
 ],
 "tki.comp": [
  "Szoros határidőnél gyorsan keresztülvinnéd az ötletedet.",
  "Ezt az irányt javaslom. Mi a legnagyobb kockázata?",
  "Milyen ellenvéleményt hallgattál meg döntés előtt?"
 ],
 "tki.coll": [
  "Különböző megoldásokat szeretnétek ugyanarra a problémára.",
  "Mi a legfontosabb számodra ebben?",
  "Találjatok egy harmadik megoldást a két alapigényre."
 ],
 "tki.compr": [
  "Mindketten engedtek, hogy időben döntsetek.",
  "Melyik részből tudunk kölcsönösen engedni?",
  "Egy hét múlva ellenőrizzétek, vállalható maradt-e az alku."
 ],
 "tki.avoid": [
  "A kényes beszélgetés többször elmarad.",
  "Holnap délután visszatérhetünk rá?",
  "Miben segít a halasztás, és mi az ára?"
 ],
 "tki.acc": [
  "A béke érdekében átengeded a döntést.",
  "Most legyen így, legközelebb én választanék.",
  "Mi alapján döntöd el, mikor fér bele az engedés?"
 ],
 "tki.assert": [
  "A saját igényed csak a vita végén kerül elő.",
  "Számomra ez a rész különösen fontos.",
  "Fogalmazd meg a kérésedet egyetlen világos mondatban."
 ],
 "tki.coop": [
  "Megoldás előtt a másik érveit próbálod pontosan érteni.",
  "Jól foglalom össze, amit szeretnél?",
  "Kérj javítást az összefoglalódra."
 ],
 "gott.strength": [
  "Sűrű hét után is marad köztetek néhány jó pillanat.",
  "Mit őrizzünk meg ebből a hétből?",
  "Nevezz meg egy apró, ismételhető közös szokást."
 ],
 "gott.risk": [
  "Többféle bántó fordulat követi egymást egy vitában.",
  "Megállhatunk, mielőtt tovább rontjuk?",
  "Az első fordulópontot keresd meg a hibás fél helyett."
 ],
 "gott.maps": [
  "A társadnak új feladata van, de keveset tudsz róla.",
  "Most mi foglalkoztat leginkább?",
  "Kérdezz rá egy korábban említett részletre."
 ],
 "gott.fond": [
  "A másik rendszeres segítsége természetessé vált.",
  "Sokat számított, hogy ezt ma elintézted.",
  "Nevezz meg egy tulajdonságot és egy konkrét példát rá."
 ],
 "gott.turn": [
  "A társad mutatna valamit, miközben dolgozol.",
  "Öt perc múlva szívesen megnézem veled.",
  "Térj vissza egy félbeszakadt kapcsolódási kísérlethez."
 ],
 "gott.repair": [
  "Egy vita közepén rájössz, hogy félreérthetően fogalmaztál.",
  "Újrakezdhetem ezt a mondatot?",
  "Melyik békülési jelzést ismeritek fel mindketten?"
 ],
 "gott.crit": [
  "Egy elfelejtett feladatból általános bírálat lesz.",
  "Ma elmaradt a bevásárlás. Hogyan oldjuk meg?",
  "Cseréld a mindig és soha szavakat pontos időpontra."
 ],
 "gott.cont": [
  "Egy szemforgatás után elakad a párbeszéd.",
  "Leereszkedően reagáltam, sajnálom.",
  "Milyen konkrét csalódást fejeznél ki gúny nélkül?"
 ],
 "gott.def": [
  "Egy panaszra rögtön ellenpéldával válaszolnál.",
  "Abban igazad van, hogy későn szóltam.",
  "Ismerd el a saját részedet, mielőtt elmondod a nézőpontodat."
 ],
 "gott.stone": [
  "Túl sok lesz a vita, és már nem válaszolsz.",
  "Szünetre van szükségem. Hatkor folytassuk?",
  "Állapodjatok meg egy visszatérési időben."
 ],
 "fti.exp": [
  "Közös kiránduláson letérnél a megszokott útról.",
  "Kipróbáljunk egy rövid kitérőt?",
  "Mennyi újdonság fér bele mindkettőtöknek?"
 ],
 "fti.bld": [
  "Biztonságot ad a visszatérő heti menetrend.",
  "Melyik közös pont maradjon biztos?",
  "Hagyj egy szabadon alakítható részt a tervben."
 ],
 "fti.dir": [
  "Egy félreértést gyors döntéssel zárnál le.",
  "Megoldást keressünk vagy előbb beszéljük át?",
  "Várd meg a másik igényét a javaslatod előtt."
 ],
 "fti.neg": [
  "Két különböző nézőpont között közvetítesz.",
  "Elmondhatom én is, mit szeretnék?",
  "Írd le a saját álláspontodat a közvetítés előtt."
 ],
 "pvq.SD": [
  "Szeretnéd magad kiválasztani a módszert.",
  "A célt egyeztessük, a megoldást rám bíznád?",
  "Melyik részben fontos az önálló döntés?"
 ],
 "pvq.ST": [
  "Egyhangúvá vált a hétvégi rutin.",
  "Válasszunk egy új helyet?",
  "Próbálj ki egy kis változtatást és figyeld meg a hatását."
 ],
 "pvq.HE": [
  "A teendők között mindig elmarad valami kellemes.",
  "Mikor férne bele egy közös pihenő?",
  "Tervezz be egy örömteli negyedórát külön teljesítményfeltétel nélkül."
 ],
 "pvq.AC": [
  "Egy kihívó feladatnál fontos a látható eredmény.",
  "Miből tudjuk, hogy jól sikerült?",
  "Határozd meg a siker egy saját és egy külső jelét."
 ],
 "pvq.PO": [
  "Egy csoporthelyzetben szívesen alakítod a döntést.",
  "Ki szeretne még beleszólni?",
  "Kinek a lehetőségeit érintette a legutóbbi döntésed?"
 ],
 "pvq.SE": [
  "Egy költözés előtt tartaléktervet készítesz.",
  "Mi adna neked biztonságot az átállásban?",
  "Válassz egy reális kockázatot és egy arányos előkészületet."
 ],
 "pvq.CO": [
  "Inkább követed a csoport szabályát, bár kérdésed van.",
  "Mi a célja ennek a szokásnak?",
  "Mikor segíti az együttélést az alkalmazkodás?"
 ],
 "pvq.TR": [
  "Egy családi ünnepet a megszokott módon tartanál meg.",
  "Melyik része fontos neked igazán?",
  "Válaszd külön a hagyomány jelentését és a formáját."
 ],
 "pvq.BE": [
  "Szívesen vállalsz feladatot egy közeli emberért.",
  "Miben lenne most jó segítséget kapnod?",
  "Kérdezd meg, mire van szüksége, mielőtt átvállalsz valamit."
 ],
 "pvq.UN": [
  "A döntés távolabbi következményei is érdekelnek.",
  "Kiket érint még a választásunk?",
  "Nézz meg egy hatást a közvetlen körödön kívül."
 ],
 "pvq.ho_OC": [
  "Egy új lehetőség miatt átalakítanád a megszokott rendet.",
  "Mit próbálhatunk ki egy hétre?",
  "Jelölj ki visszafordítható próbalépést."
 ],
 "pvq.ho_SE": [
  "Vonz egy szerep, ahol eredményt és befolyást érhetsz el.",
  "Milyen felelősség járna ezzel?",
  "Különítsd el az elismerés és a döntési jog vonzerejét."
 ],
 "pvq.ho_CO": [
  "Változáskor ragaszkodsz néhány régi kerethez.",
  "Mi maradjon állandó az új rendszerben?",
  "Melyik szabály őriz valóban fontos értéket?"
 ],
 "pvq.ho_ST": [
  "Saját kényelmed rovására is figyelembe veszel másokat.",
  "Kinek könnyítene ez a megoldás?",
  "Keress egy megoldást, amely a saját határaidat is tiszteli."
 ],
 "ft.U": [
  "A saját és mások határidőit egyformán komolyan veszed.",
  "Mit soroljunk előre, ha ütköznek?",
  "Készíts prioritási sorrendet két versengő vállaláshoz."
 ],
 "ft.Q": [
  "Indoklás nélkül nehéz elfogadnod egy kérést.",
  "Miért éppen most van erre szükség?",
  "Határozd meg, mennyi információ elég az induláshoz."
 ],
 "ft.O": [
  "Másoknak könnyebb betartanod egy ígéretet, mint magadnak.",
  "Rákérdeznél pénteken, hogy haladok?",
  "Egy saját célhoz válassz önkéntes beszámolási időpontot."
 ],
 "ft.R": [
  "Egy kötelező módszertől elmegy a kedved.",
  "Választhatok két megoldás közül?",
  "Fogalmazd át a feladatot a saját döntésed nyelvére."
 ],
 "kolbe.ff": [
  "Indulás előtt sok adatot gyűjtenél.",
  "Melyik három tény nélkül ne döntsünk?",
  "Írj le egy feltételt, amelynél befejezed a kutatást."
 ],
 "kolbe.ft": [
  "Egy új projekthez először rendszert építesz.",
  "Milyen sorrendben függnek össze a lépések?",
  "Rajzolj fel három egymásra épülő feladatot."
 ],
 "kolbe.qs": [
  "Szívesen tesztelnél egy ötletet már ma.",
  "Mi a legkisebb kipróbálható változat?",
  "Szabj időkeretet és egyértelmű leállási feltételt."
 ],
 "kolbe.im": [
  "Egy tárgy vagy makett segít megérteni a tervet.",
  "Megmutathatom egy egyszerű modellen?",
  "Készíts gyors kézzelfogható mintát. Mit tisztázott?"
 ],
 "meq.total": [
  "Máskor vagy éber, mint akivel együtt dolgozol.",
  "Melyik közös óránkban vagyunk mindketten frissek?",
  "Három napon át figyeld meg, mikor könnyű összpontosítanod."
 ],
 "ips.total": [
  "A fontos feladat helyett apró teendőket pipálsz ki.",
  "Megmutathatom később az első vázlatot?",
  "Mi az első két percben elvégezhető lépés?"
 ],
 "ders.total": [
  "Egy erős érzés után nehéz visszatérni a napi teendőkhöz.",
  "Most kell egy kis idő, hogy összeszedjem magam.",
  "Bontsd szét a történetet érzésre, késztetésre és cselekvésre."
 ],
 "ders.strat": [
  "Feszültségben csak egyetlen megoldás jut eszedbe.",
  "Mi segített nekem legutóbb hasonló helyzetben?",
  "Nyugodt pillanatban írj össze két elérhető lehetőséget."
 ],
 "ders.nonacc": [
  "Az aggodalom mellé szégyen társul, amiért aggódsz.",
  "Nehéz most elfogadnom, hogy ezt érzem.",
  "Írd le az első érzést és a róla alkotott ítéletet külön."
 ],
 "ders.impulse": [
  "Csalódáskor azonnal küldenél egy üzenetet.",
  "Átgondolom, hogyan fogalmazzak.",
  "Mi volt a legelső jel a késztetés előtt?"
 ],
 "ders.goals": [
  "Egy konfliktus után félbemarad a tanulás.",
  "A beszélgetés után tíz perc kell az átálláshoz.",
  "Válassz egy könnyű visszatérési pontot a feladathoz."
 ],
 "ders.aware": [
  "Csak este veszed észre, mennyire feszült voltál.",
  "Most állt össze bennem, hogyan hatott rám a nap.",
  "Melyik korábbi pillanatban tűnhetett volna fel a változás?"
 ],
 "ders.clarity": [
  "Egyszerre vagy dühös és csalódott.",
  "Több érzés van bennem, még rendezem őket.",
  "Melyik érzés milyen szükségletre utalhat?"
 ],
 "scs.total": [
  "Egy sikertelen próbálkozás után nehéz méltányosnak lenned magaddal.",
  "Most egy támogató mondat sokat segítene.",
  "Hogyan beszélnél egy barátoddal ugyanerről?"
 ],
 "scs.SK": [
  "Elfáradtál, de még számon kéred magadon a lassulást.",
  "Most rövidebb feladatot tudok vállalni.",
  "Írj egy kedves, mégis hiteles mondatot magadnak."
 ],
 "scs.SJ": [
  "Egy tévedésből az egész személyedre következtetsz.",
  "A konkrét hibáról szeretnék beszélni.",
  "Cseréld a minősítést egy ellenőrizhető tényre."
 ],
 "scs.CH": [
  "Egy kudarc után mások hasonló története megnyugtat.",
  "Te is találkoztál már ilyen nehézséggel?",
  "Mi az, amiben ez közös emberi tapasztalat?"
 ],
 "scs.IS": [
  "Nehéz helyzetben úgy tűnik, csak te küzdesz ezzel.",
  "Van most pár perced meghallgatni?",
  "Kinek tudnál biztonságosan elmondani egy kis részletet?"
 ],
 "scs.MI": [
  "Észreveszed a feszültséget anélkül, hogy azonnal reagálnál.",
  "Egy pillanatra megállnék.",
  "Írd le az érzést jelen időben, minősítés nélkül."
 ],
 "scs.OI": [
  "Egy rossz élmény az egész napról alkotott képedet meghatározza.",
  "Most főleg a kellemetlen rész jár a fejemben.",
  "Milyen másik mozzanat volt még jelen ugyanazon a napon?"
 ],
 "tfeq.EE": [
  "Egy nehéz beszélgetés után az evéshez is érzelmek kapcsolódnak.",
  "Szeretném elmondani, milyen volt ma a napom.",
  "Ítélet nélkül jegyezd fel, milyen érzés volt jelen az étkezés körül."
 ],
 "tfeq.UE": [
  "Egy rohanós nap végén nehéz követned, hogyan érzed magad evés közben.",
  "Jólesne most nyugodtan leülni együtt.",
  "Milyen körülmények között könnyebb észrevenni a saját jelzéseidet?"
 ],
 "tfeq.CR": [
  "Egy közös étkezésnél sok figyelmet visznek el a saját szabályaid.",
  "Kérlek, hagyjuk ki az ételek minősítését.",
  "Mely gondolatok segítettek kényelmesen jelen lenni, és melyek feszítettek?"
 ],
 "asrs.partA": [
  "Többféle helyzetre gondoltál ugyanazon kérdéssor közben.",
  "Melyik feladatnál vetted észre rajtam, hogy elakadtam?",
  "Írd le, melyik jelzés okozott tényleges nehézséget és milyen környezetben."
 ],
 "asrs.inatt": [
  "Egy megbeszélés végén nem világos, mi lett a következő lépés.",
  "Összefoglalhatom, miben maradtunk?",
  "Hasonlíts össze egy zajos és egy nyugodt feladathelyzetet."
 ],
 "asrs.hyper": [
  "Már válaszolnál, miközben a másik még beszél.",
  "Közbevágtam, kérlek, folytasd.",
  "Mikor volt könnyebb kivárnod a beszélgetés ritmusát?"
 ],
 "asrs.partB": [
  "A kisebb hétköznapi fennakadások eltérő mértékben zavarnak.",
  "Melyik közös teendőnknél lenne jó világosabb megállapodás?",
  "Válassz egy visszatérő helyzetet, és nevezd meg a gyakoriságát és a következményét külön."
 ],
 "phq9.total": [
  "A korábban kellemes közös programhoz most nehéz elindulni.",
  "Most rövidebb találkozó esne jól. Belefér neked?",
  "Az elmúlt két hétből melyik változást szeretnéd elmondani valakinek, akiben megbízol?"
 ],
 "gad7.total": [
  "Egy jövő heti esemény részleteit este is újra végiggondolod.",
  "Most jólesne, ha meghallgatnád, mi foglalkoztat.",
  "Írd le, mi az, amit ma tisztázhatsz, és mi az, amiről még nincs információd."
 ],
 "rses.total": [
  "Egy kritikus megjegyzés után nehéz felidézni, mi mindennel vagy elégedett magadban.",
  "Segítene, ha konkrétan a feladatról beszélnénk.",
  "Nevezz meg egy tulajdonságot, amely egy rosszabb napon is értékes számodra."
 ],
 "gse.total": [
  "Egy ismeretlen feladat előtt nem látod, hogyan fogsz hozzá.",
  "Megmutatnád az első lépést, a többit kipróbálnám?",
  "Melyik korábbi megoldásodból tudsz átvenni egy részletet?"
 ],
 "bfne.total": [
  "Egy társasági este után a saját mondataidat elemzed.",
  "Nem vagyok biztos benne, jól értettem-e a reakciódat.",
  "Írd le, mit láttál ténylegesen, és mit gondolsz a többiek véleményéről."
 ],
 "obgy.total": [
  "Ismerős körben könnyen megszólalsz, új társaságban inkább kivársz.",
  "Szeretnék én is hozzátenni valamit.",
  "Válassz egy helyzetet, amelyben már működik az önbizalmad. Mi vihető át belőle máshová?"
 ],
 "obgy.KI": [
  "Egy döntésben kimarad a szempontod.",
  "Mielőtt lezárjuk, egy dolgot még jeleznék.",
  "Gyakorold el egy mondatban a saját álláspontodat."
 ],
 "obgy.HA": [
  "Egy sürgős kérés ütközik egy korábbi vállalásoddal.",
  "Ezt ma nem tudom elvállalni.",
  "Mi az a határ, amit hosszú magyarázat nélkül is szeretnél jelezni?"
 ],
 "obgy.KE": [
  "Szívesen csatlakoznál egy projekthez, de meghívásra vársz.",
  "Van még lehetőség bekapcsolódni?",
  "Írj egy rövid érdeklődő üzenetet. Mit kockáztatsz reálisan?"
 ],
 "obgy.HI": [
  "Egy rosszul sikerült bemutató után halogatod a következőt.",
  "Melyik részt tartanád meg, és mit változtatnál?",
  "Válassz egy javítható részletet a következő alkalomra."
 ],
 "obgy.LA": [
  "Egy közös sikerből kimarad a saját munkád említése.",
  "A háttérelemzést én készítettem, szívesen bemutatom.",
  "Fogalmazd meg a hozzájárulásodat túlzás és lekicsinylés nélkül."
 ],
 "pulse.who5": [
  "A hónap legjobb napjain visszatérő közös elem a nyugodt reggel.",
  "Mikor volt mostanában igazán jó együtt lennünk?",
  "Melyik kellemes pillanatot volna könnyű megismételni?"
 ],
 "pulse.pss4": [
  "Több váratlan változás torlódott össze rövid idő alatt.",
  "Segítenél kijelölni, mi várhat?",
  "Mi volt előre látható, és mi ért meglepetésként?"
 ],
 "pulse.cbiP": [
  "A hónap végére az egyszerű teendők is nagyobb erőfeszítést kérnek.",
  "Ma kevesebb feladatot tudok átvenni.",
  "Melyik nap után érezted úgy, hogy sikerült feltöltődnöd?"
 ],
 "pulse.ucla": [
  "Sok emberrel beszéltél, mégis hiányzott egy személyes beszélgetés.",
  "Van kedved a héten kettesben találkozni?",
  "Milyen minőségű kapcsolódásra vágytál ebben a hónapban?"
 ],
 "pulse.sleep": [
  "A hétköznapok és a szabadnapok reggelei nagyon különböznek.",
  "Egyeztethetünk egy csendesebb esti időszakot?",
  "Milyen körülmények között ébredtél kipihentebben?"
 ],
 "who5.total": [
  "Egy közös séta után könnyebben érdeklődsz a környezeted iránt.",
  "Megismételnénk ezt a jövő héten?",
  "Nézd meg külön, mikor volt jelen jókedv, nyugalom és energia az elmúlt két hétben."
 ],
 "pss.total": [
  "Egy hét alatt több határidő és családi ügy fut össze.",
  "Beszéljük át, miből lehet most kevesebb.",
  "Melyik feladat súlyát növelte leginkább a kiszámíthatatlanság?"
 ],
 "pss.H": [
  "Mások döntéseire vársz, közben közeleg a határidő.",
  "Mikor kaphatok biztos választ?",
  "Írd össze, miben van közvetlen döntési lehetőséged."
 ],
 "pss.E": [
  "Egy váratlan nehézségnél hirtelen kevésnek tűnnek az eszközeid.",
  "Emlékszel, múltkor mi lendített át minket ezen?",
  "Milyen erőforrás állt rendelkezésedre akkor, amikor kézben tartottad az eseményeket?"
 ],
 "cbi.P": [
  "A szabadnapon a hétköznapi teendők is fárasztónak tűnnek.",
  "Most olyan programot választanék, ami kevés szervezést kíván.",
  "Mikor éreztél legutóbb valódi pihenést a kötelezettségek között?"
 ],
 "cbi.W": [
  "Már a munkanap gondolatára elfáradsz, más tevékenységre még marad energiád.",
  "Át tudjuk nézni a feladataim sorrendjét?",
  "Melyik munkafázis előtt és után a legnagyobb a különbség az energiádban?"
 ],
 "brs.total": [
  "Egy csalódás után fokozatosan tér vissza a megszokott ritmusod.",
  "Nekem most több idő kell, mielőtt újrakezdem.",
  "Mi volt az első apró jele annak, hogy visszatért a lendületed?"
 ],
 "ucla.total": [
  "Csoportban is érezheted úgy, hogy nincs kivel megosztanod a fontos dolgokat.",
  "Beszélhetnénk valamiről, ami most foglalkoztat?",
  "Melyik kapcsolódás adott legutóbb valódi közelségélményt?"
 ],
 "mlq.P": [
  "Egy hétköznapi feladatban is látod, miért számít.",
  "Nekem azért fontos ez, mert valakinek könnyebb lesz tőle.",
  "Nevezz meg egy mai tettet és a mögötte lévő értéket."
 ],
 "mlq.S": [
  "Egy fordulópont után újra mérlegeled a céljaidat.",
  "Kíváncsi vagyok, te hogyan választottál irányt.",
  "Írj le egy kérdést, amelyet még nyitva szeretnél hagyni."
 ],
 "maas.total": [
  "A megszokott út végén alig emlékszel a környezetre.",
  "Most félreteszem a telefonom, hogy rád figyeljek.",
  "Egy hétköznapi tevékenység közben figyelj meg egy hangot, egy színt és egy mozdulatot."
 ],
 "sci.total": [
  "Az ágyban töltött idő és a reggeli kipihentség nem mindig jár együtt.",
  "Mi zavarhatta meg tegnap az esti nyugalmat?",
  "Jegyezd fel külön az elalvás, az éjszakai ébredés és a reggeli közérzet tapasztalatát."
 ],
 "ess.total": [
  "Csendes olvasás közben másképp érzed magad, mint egy élénk beszélgetésben.",
  "Most nehéz ébren maradnom. Szünetet kérek.",
  "Mely nyugodt helyzetekben észleltél tényleges elbóbiskolást, és mikor csak fáradtságot?"
 ],
 "bas.total": [
  "Egy fénykép után könnyebb a külsődet értékelni, mint észrevenni a tested munkáját.",
  "Most szívesebben beszélnék arról, mit éltünk át együtt.",
  "Milyen hétköznapi élményt tett lehetővé ma a tested?"
 ],
 "uwes.total": [
  "Egy feladat egyszerre érdekel és fáraszt.",
  "Mi az, amiben szívesen merülnénk el közösen?",
  "Válaszd külön az energiát, a lelkesedést és a figyelmed mélységét."
 ],
 "uwes.VI": [
  "Nehéz feladat után is marad erőd egy újabb próbára.",
  "Most van lendületem a nehezebb részhez.",
  "Melyik napszakban és milyen feladatnál tér vissza az energiád?"
 ],
 "uwes.DE": [
  "Egy projekt személyesen is fontos célt szolgál.",
  "Miért érdemes ezt a munkát jól elvégezni?",
  "Nevezd meg, kinek és hogyan használ a munkád."
 ],
 "uwes.AB": [
  "Egy érdekes munkafolyamatban elveszíted az időérzékedet.",
  "Kérhetek egy zavartalan félórát?",
  "Milyen feltételek tették lehetővé az utolsó elmélyült munkaszakaszt?"
 ],
 "grit.total": [
  "Egy hosszú célon belül hol a lelkesedés, hol a rendszeresség ingadozik.",
  "Még mindig fontos nekünk ez a cél?",
  "Mi változott az eredeti célban, és mi a napi erőfeszítésben?"
 ],
 "grit.CI": [
  "Új ötletek vonják el a figyelmedet egy régi tervtől.",
  "Melyik új irány illik a hosszabb távú célunkhoz?",
  "Keresd meg a közös témát az utolsó három érdeklődési területed között."
 ],
 "grit.PE": [
  "Egy elakadás után más módszerrel folytatod a gyakorlást.",
  "Megnéznéd, hol akadtam el?",
  "Jegyezd fel, mikor segített az ismétlés és mikor a stratégiaváltás."
 ],
 "saps.S": [
  "Egy egyszerű feladathoz is magas minőségi célt választasz.",
  "Milyen minőségre van szükség ehhez a döntéshez?",
  "Határozd meg a megfelelő, a jó és a kivételes teljesítés ismérveit."
 ],
 "saps.D": [
  "A sikeres lezárás után is főleg a hiányosságokat látod.",
  "Megnézhetnénk az eredeti elvárásokat is?",
  "Hasonlítsd össze az előre rögzített célt az utólagos mércéddel."
 ],
 "swls.total": [
  "Egy nehéz hét hatására az egész életedet kedvezőtlenebbül látod.",
  "Ha az elmúlt évet nézzük, mire vagyunk büszkék?",
  "Mennyire tér el a mai hangulatod az életed egészéről alkotott véleményedtől?"
 ],
 "lotr.total": [
  "Ugyanarra a bizonytalan hírre többféle folytatást képzelsz el.",
  "Milyen kedvező és nehéz kimenetellel számoljunk?",
  "Írd le a várakozásodat, majd később vesd össze azzal, ami történt."
 ],
 "gq6.total": [
  "Egy apró segítség jelentősége csak este jut eszedbe.",
  "Köszönöm, hogy észrevetted, mire volt szükségem.",
  "Ki vagy mi járult hozzá egy jó pillanathoz ezen a héten?"
 ],
 "bpns.AS": [
  "A feladat keretei adottak, de a módszeredet szabadon választod.",
  "Szeretném a saját megoldásomat kipróbálni.",
  "Mely döntésedet érezted igazán a sajátodnak?"
 ],
 "bpns.AF": [
  "Egy vállalásra erős nyomás alatt mondtál igent.",
  "Időt kérek, mielőtt végleg válaszolok.",
  "Hol szerettél volna több választási lehetőséget?"
 ],
 "bpns.RS": [
  "Egy közös szokás erősíti az összetartozás érzését.",
  "Sokat jelent nekem ez a heti beszélgetés.",
  "Melyik apró gesztusból érezted, hogy számítasz?"
 ],
 "bpns.RF": [
  "Egy fontos döntésből kimaradtál.",
  "Szeretném érteni, hogyan született ez a döntés.",
  "Mitől érezted magad kívülállónak, és mire lenne most szükséged?"
 ],
 "bpns.CS": [
  "Egyre kevesebb segítséggel oldasz meg egy feladatot.",
  "Megmutathatom, mire jöttem rá?",
  "Mi az, ami ma már megy, pedig korábban nehéz volt?"
 ],
 "bpns.CF": [
  "Többszöri próbálkozás után sem kapsz használható visszajelzést.",
  "Pontosan melyik lépésen érdemes változtatnom?",
  "Válaszd külön a hiányzó információt, gyakorlást és támogatást."
 ],
 "audit.total": [
  "A társasági alkalmakról és azok következményeiről más emlékeid lehetnek.",
  "Szeretnék nyugodtan beszélni arról, amit észrevettem.",
  "Melyik válaszod kapcsán lenne hasznos további támogatást kérned?"
 ],
 "audit.C": [
  "Egy ünnepi hónap eltér a megszokott hetektől.",
  "Én most alkoholmentes italt kérek.",
  "Milyen gyakran és milyen helyzetekben került elő az alkohol az adott időszakban?"
 ],
 "audit.D": [
  "Másképp alakult egy este, mint ahogy előre tervezted.",
  "Segítene, ha a döntésemet tiszteletben tartanád.",
  "Mikor tért el a szándékod és a tényleges viselkedésed?"
 ],
 "audit.H": [
  "Egy esti programnak másnap is volt következménye.",
  "Szeretném megérteni, hogyan érintett téged az este.",
  "Mi volt a konkrét következmény, és kivel tudnád ezt biztonságosan átbeszélni?"
 ],
 "sas.total": [
  "Beszélgetés közben többször automatikusan a telefonodhoz nyúlsz.",
  "Tartsunk egy rövid képernyőmentes szünetet?",
  "Melyik pillanatban nyúltál a telefonhoz konkrét cél nélkül?"
 ],
 "bscs.total": [
  "Egy csábító lehetőség ütközik egy korábbi terved részletével.",
  "Segítene, ha most az eredeti megállapodásunknál maradnánk.",
  "Milyen környezeti változás könnyítené meg a választást?"
 ],
 "maia2.noticing": [
  "Hosszabb ülés közben feltűnik, hogy felhúztad a vállad.",
  "Szükségem lenne egy rövid mozgásszünetre.",
  "Melyik testi jelzést vetted észre ma először?"
 ],
 "maia2.not-distract": [
  "Egy kellemetlen érzet mellett azonnal elfoglalnád magad.",
  "Várj egy pillanatot, megnézem, mire van szükségem.",
  "Mikor segített a figyelem áthelyezése, és mikor maradt észrevétlen egy igény?"
 ],
 "maia2.not-worry": [
  "Egy szokatlan érzethez rögtön aggasztó magyarázat társul.",
  "Most külön próbálom választani az érzetet és az aggodalmamat.",
  "Mit észleltél közvetlenül, és milyen gondolat követte?"
 ],
 "maia2.attention": [
  "Egy beszélgetésben észreveszed a testtartásodat, majd visszafordulsz a másikhoz.",
  "Egy pillanatra elkalandoztam. Folytatnád?",
  "Figyeld meg, mennyire könnyű tudatosan váltanod a figyelmed tárgyát."
 ],
 "maia2.emotional-aware": [
  "Egy izgalmas hír hallatán előbb észleled a testi változást, mint az érzelmet.",
  "Érzem, hogy ez most erősen hat rám.",
  "Milyen érzések kísérhették ugyanazt a testi jelzést?"
 ],
 "maia2.self-reg": [
  "Egy nehéz beszélgetés előtt kényelmesebben elhelyezkedsz.",
  "Szükségem van egy pillanatra, mielőtt folytatjuk.",
  "Mi változott a feszültségedben, amikor kényelmesebb helyzetet találtál?"
 ],
 "maia2.body-listen": [
  "Egy új vállalás mérlegelésekor feltűnik, mennyire fáradt vagy.",
  "Átnézném a lehetőségeimet, mielőtt igent mondok.",
  "Hogyan illik a testi jelzésed a többi információhoz?"
 ],
 "maia2.trusting": [
  "Egy megszokott mozdulat közben otthonosan érzed magad a testedben.",
  "Most ez a tempó kényelmes nekem.",
  "Melyik helyzetben volt könnyű tiszteletben tartani a saját komfortodat?"
 ],
 "sisses.ses": [
  "Egy kellemes emlék vagy meghitt hangulat változtat a közelség iránti érdeklődéseden.",
  "Mi segít neked ráhangolódni a közös időre?",
  "Melyik körülmény támogatta a kölcsönös érdeklődést?"
 ],
 "sisses.sis1": [
  "Az önmagaddal szembeni elvárások elvonják a figyelmedet az élményről.",
  "Most jólesne elengedni az elvárásokat.",
  "Melyik belső mondat okozott feszültséget, és mi lenne helyette elfogadhatóbb?"
 ],
 "sisses.sis2": [
  "A zavartalan tér hiánya miatt nehezebb ellazulnod.",
  "Most nem érzem megfelelőnek a körülményeket. Halasszuk el.",
  "Milyen feltételeket szeretnél előre tisztázni a komfortodhoz?"
 ],
 "kotodes.anx": [
  "Egy megváltozott találkozási időpont miatt megerősítést keresel.",
  "Szeretném tudni, mikor számíthatok rád.",
  "Milyen jelzés adott korábban biztonságot hasonló bizonytalanságban?"
 ],
 "kotodes.avo": [
  "Egy személyes kérdésnél inkább egyedül gondolkodnál.",
  "Ezt most átgondolnám, este szívesen beszélek róla.",
  "Mikor segít az egyedüllét visszatérni a kapcsolódáshoz?"
 ],
 "ysq.ed": [
  "Betegen egyedül intézed a teendőket, mert arra számítasz, hogy úgysem érne rá senki.",
  "Jólesne, ha ma este felhívnál és meghallgatnál.",
  "Mire vágytál pontosan, és ebből mit tudhatott a másik? Fogalmazz meg egy konkrét kérést."
 ],
 "ysq.ab": [
  "Egy lemondott találkozóból arra következtetsz, hogy a kapcsolat bizonytalanná vált.",
  "Fontos nekem a közös idő. Mikor pótolhatnánk?",
  "Mi történt ténylegesen, és mitől tartottál, hogy történni fog?"
 ],
 "ysq.ma": [
  "Egy kedves ajánlat mögött rögtön valamilyen elvárást sejtesz.",
  "Mielőtt döntök, tisztázzuk, mit vársz cserébe.",
  "Melyik megfigyelés indokolja az óvatosságot, és milyen információ hiányzik még?"
 ],
 "ysq.si": [
  "Egy új társaságban csak azt veszed észre, mi különböztet meg a többiektől.",
  "Én is most vagyok itt először. Te hogyan találtál rá erre a csoportra?",
  "Keress egy közös érdeklődést úgy, hogy a különbségeket sem kell elrejtened."
 ],
 "ysq.ds": [
  "Egy apró hibádat titkolnád, mert félsz, hogy teljesen megváltozik rólad a másik véleménye.",
  "Nehéz erről beszélnem, mert tartok a megítéléstől.",
  "Ugyanezt a hibát mennyire tartanád meghatározónak egy barátodnál?"
 ],
 "ysq.su": [
  "Egy társasági esemény előtt a megjelenésedet vagy a beszédedet másokéhoz méred.",
  "Kicsit feszélyez ez a helyzet. Csatlakozhatok hozzátok?",
  "Mikor alakult ki jó beszélgetés akkor is, ha nem érezted magad magabiztosnak?"
 ],
 "ysq.fa": [
  "Egy álláshirdetésnél azonnal a hiányzó tapasztalataidat sorolod.",
  "Megnéznéd velem, mely feltételeknek felelek már meg?",
  "Írj minden követelmény mellé egy meglévő példát vagy egy tanulható lépést."
 ],
 "ysq.di": [
  "Egy kisebb döntés előtt is más jóváhagyását keresed.",
  "Először elmondanám a saját tervemet, aztán érdekel a véleményed.",
  "Melyik alacsony kockázatú döntést hoztad már meg sikeresen egyedül?"
 ],
 "ysq.vh": [
  "Egy szokatlan hír után a legsúlyosabb kimenetel köré szervezed a napodat.",
  "Segítenél különválasztani a biztos információt a feltételezéstől?",
  "Melyik előkészület arányos azzal, amit valóban tudsz?"
 ],
 "ysq.em": [
  "Egy hozzád közel álló ember kívánságát könnyebb megnevezned, mint a sajátodat.",
  "Fontos a véleményed, és szeretném a saját szempontomat is átgondolni.",
  "Írd le, mit választanál, ha senkit nem kellene meggyőznöd."
 ],
 "ysq.sb": [
  "Visszatartod a véleményedet, mert kellemetlen reakcióra számítasz.",
  "Más az elképzelésem. Elmondhatom én is?",
  "Milyen feltételek mellett éreznéd biztonságosnak a véleménykülönbséget?"
 ],
 "ysq.ss": [
  "Mások kérései után már nem marad idő a saját terveidre.",
  "Ebben ma fél órát tudok segíteni.",
  "A legutóbbi segítségnyújtásnál milyen saját szükségletedet tetted félre?"
 ],
 "ysq.ei": [
  "Egy örömhírt is visszafogottan osztasz meg, mert túlzásnak éreznéd a lelkesedést.",
  "Ez valójában nagyon sokat jelent nekem.",
  "Milyen érzést mutattál kifelé, és mit éltél át közben?"
 ],
 "ysq.us": [
  "Már teljesítetted az elvárást, mégis újabb részleteket javítasz.",
  "Melyik módosítás számít ténylegesen a végeredményhez?",
  "Hasonlítsd össze az utolsó javítás hasznát és az érte feladott időt."
 ],
 "ysq.et": [
  "Egy közös szabályt a saját sürgős ügyed miatt megkerülnél.",
  "Kérhetek kivételt? Megértem, ha ez most nem fér bele.",
  "Milyen hatással lenne a többiekre, ha mindenki ugyanígy járna el?"
 ],
 "ysq.is": [
  "Egy unalmas, fontos feladatot újra félbehagysz egy kellemesebb elfoglaltságért.",
  "Vállalok egy rövid részt, utána egyeztessünk.",
  "Mekkora az a feladatrész, amit a következő szünetig reálisan befejezhetsz?"
 ],
 "ysq.as": [
  "Egy választásnál előbb jut eszedbe, mit szólnak hozzá mások, mint hogy te mit szeretnél.",
  "Köszönöm a visszajelzést, most a saját szempontjaimat is mérlegelem.",
  "Mit választanál akkor, ha senki nem értesülne az eredményről?"
 ],
 "ysq.np": [
  "Jó hírt kapsz, de rögtön azt keresed, mi romolhat el.",
  "Beszéljünk a kockázatról is, de előbb örüljünk annak, ami sikerült.",
  "Nevezz meg egy valós nehézséget és egy ugyanolyan konkrét kedvező fejleményt."
 ],
 "ysq.pu": [
  "Egy hiba után a jóvátétel mellett is szükségesnek érzed a büntetést.",
  "Mi segítene abban, hogy ez legközelebb másképp történjen?",
  "Különítsd el a felelősségvállalást, a helyrehozást és a megszégyenítést."
 ]
}
export function scenarioPrompt(id,key){
 const scene=fieldScenes[id+'.'+key],name=scaleLabels[id]?.[key]
 return scene&&name?name+' · '+scene[2]:''
}
function sceneCard(id,key){
 const scene=fieldScenes[id+'.'+key]
 if(!scene)return ''
 const [event,phrase,exercise]=scene.map(rxText)
 return `<section class="scene43" data-example="${rxText(id+'.'+key)}"><small>Hétköznapi példa · illusztráció</small><p>${event}</p><strong>Így is elindulhat a beszélgetés</strong><blockquote>„${phrase}”</blockquote><strong>Próbáld ki</strong><p>${exercise}</p><a href="#notes/${encodeURIComponent(id)}/scale/${encodeURIComponent(key)}">Naplózom a gyakorlatot →</a></section>`
}
