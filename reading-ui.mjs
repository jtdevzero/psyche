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
 if(id==='imago')return '<p>Ez a pont a szükségletre adott saját jelölésed erősségét mutatja 0–3 között. Azonos pontoknál a tételsorrend dönt a megjelenítésről.</p>'+general(book)
 const sc=book.skalak?.[alias(id,key)]
 if(!sc)return paras(supplements[key])+(withGeneral?general(book):'')
 const labels={lo:'Alacsonyabb érték',mid:'Köztes érték',hi:'Magasabb érték',...book.szint}
 const gradeKey=d?grade(sc,d):null
 return `${d?`<small>${sc.cut?'Az eredeti értékelési határok alapján':'A lehetséges ponttartomány harmadai alapján'} · Nincs népességi rangsorolás</small>`: '<p>A leírások az értékek lehetséges jelentését mutatják. A hiányos skálához nem rendelünk végleges szintet.</p>'}
 ${['lo','mid','hi'].filter(l=>sc[l]).map(l=>section(rxText(labels[l])+(l===gradeKey?' · A mérésed sávja':''),paras(sc[l])+paras(l==='lo'?sc.tipLo:l==='hi'?sc.tipHi:null),l===gradeKey||(!d&&l==='mid'))).join('')}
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
 const meta=final?'Skála · '+final[2]+'–'+final[3]:(complete?'Kész':'Folyamatban')+' · '+g.n+'/'+g.total+' válasz'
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
   const parts=Object.entries(labels).map(([k,name])=>section(rxText(name),scaleText(book,id,k,null,false))).join('')
   content=general(book)+(parts?'<h3>A skálák értelmezése</h3>'+parts:'')
  }
  main.innerHTML=`<section class="pane readArticle"><a href="#library" class="tag">← Tudástár</a><h1>${rxText(catalog[id].title)}</h1>${content}<a href="#info/${id}" class="btn">Kérdőív megnyitása →</a></section>`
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
 "imago": {},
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
