import {VERSION} from './src/core/format.mjs'
import {essays10,story10,abandonment10,trust10} from './essays10.mjs'
import {loadReading} from './reading-index.mjs'
import {catalog} from './catalog.mjs'
import {stateView} from './src/ui/states.mjs'
import {scaleLabels,fieldScenes} from './examples8.mjs'
import {cases8} from './cases8.mjs'
import {schemaCases8,compare81} from './schema8.mjs'
import {probes8,schemaProbes8} from './questions8.mjs'
import {sources8,concepts8} from './glossary8.mjs'
import {hasChapter,getChapter,huChapter,chapterSlugs,isChapterLoaded,loadChapter,renderSections,renderSources,renderRelated,visibleAt,levelWords,levelMinutes,chapterStatusNote,layerLegend,exerciseCount} from './src/features/chapter.mjs'
import {figRuler,figSeries,figRadar} from './src/ui/figures.mjs'
import {TABS,PATHS,glossaryFor,buildIndex,searchIndex,queryWords,snippet} from './src/features/reader.mjs'
import {readProgress,setProgress,progressSummary} from './src/core/progress.mjs'
export const lessons9=[
['Védekezés','Mit próbálok megóvni?','dynamic','Egy elutasított pályázat után könnyű azt mondani, hogy soha nem is érdekelt az állás. A magyarázat akár igaz is lehet. A racionalizálás lehetősége akkor érdekes, ha a jól hangzó indok mellett eltűnik valami, ami előtte fontos volt.','Projekciónak nevezik a saját belső tartalom másnak tulajdonítását. Az „ő irigy rám” mondat önmagában ezt nem bizonyítja. Az elfojtás elméleti fogalma tudattalan folyamatra utal. Más, amikor tudatosan későbbre hagysz egy nehéz témát. Emlékezetkiesésből egyikre sem lehet következtetni.','A csalódás tompítása időt adhat. Ha minden kritikát azonnal félresöprök, a tanuláshoz szükséges részleteket is elveszíthetem.','A párod csalódottnak lát, de te rögtön felsorolod, miért jobb így. Mi változna, ha az indokok előtt az érzést is megneveznéd?','Elutasították az ötleted. A kollégád megkérdezi, mit gondolsz a döntésről.','Úgyis rossz projekt lett volna.','Ez rövidre zárja a beszélgetést. Ha valóban volt gond a projekttel, nevezz meg egy konkrétumot.','Csalódott vagyok. Holnap rákérdezek, mi hiányzott.','Időt hagysz az érzésre és nyitva tartasz egy tanulási lehetőséget. A visszajelzést utána is mérlegelheted.','Nem szeretném most megbeszélni.','Jogos lehet a magánszféra védelme. Ha később mégis beszélnél róla, jelezd, mikor.','Írd két oszlopba, amit a döntés előtt reméltél, és ahogyan utólag magyaráztad.','Melyik mondatodban férne meg egyszerre csalódás és megkönnyebbülés?'],
['Kötődés','Mi történik közöttünk, amikor távolodunk?','attach','Egy elmaradt válasz kétféle bizonytalanságot is kelthet. Az egyik fél azt kérdezi, fontos-e még. A másik azt, lesz-e elég ideje megnyugodni. Ugyanaz az ember más helyzetben másik szerepbe kerülhet.','Kövesd a kölcsönhatást. Egy újabb üzenet a küldőnek kapcsolatkeresés, a fogadónak sürgetés lehet. Ha ettől még távolabb húzódik, a csend tovább növelheti a bizonytalanságot. A kölcsönhatás leírása nem teszi egyenlővé a felelősséget bántó viselkedés esetén.','A közelség keresése segíthet helyreállítani a kapcsolatot. A tér igénye segíthet lehiggadni. A közös időpont hidat adhat a kettő között.','A társad szünetet kér vita közben. Más érzés, ha tudod, hogy vacsora után visszatértek rá?','Egy közös munka után a társad azt írja, hogy most egyedül lenne. Nincs megbeszélve a folytatás.','Azonnal tisztázzuk, különben nem tudok figyelni.','Világossá teszed a sürgető igényt, de kevés mozgástér marad. Mi az, ami tényleg nem várhat?','Rendben, este hétkor rákérdezhetek, hogy vagy?','Van kapaszkodó, és a másik módosíthatja az időpontot. A visszatérés betartása külön megfigyelés.','Akkor én sem fogok keresni.','Átmenetileg védhet az újabb csalódástól. A másik viszont nem feltétlenül tudja, hogy vársz rá.','Írd le, mire lenne szükséged a szünet előtt, alatt és után.','Melyik kérés hagy mindkét félnek valódi választási lehetőséget?'],
['Korai tapasztalatok','Régi szabály vagy mai körülmény?','origins81','A „csak akkor kérhetek, ha már mindent megpróbáltam” szabály egy időben segíthetett eligazodni. A jelenben érdemes külön megfigyelni, hogy valóban nincs segítség, vagy előre erre számítasz.','A gyermekkori tapasztalatokat vizsgáló kutatások csoportszintű összefüggései nem rekonstruálják egy ember múltját. Csak olyan emlékkel dolgozz, amely magától hozzáférhető és elég biztonságos. A jelenből vett példa önmagában is elég.','Az önállóság erőforrás. Akkor lehet költséges, ha kimerülésig kell várnod ahhoz, hogy elfogadható legyen a segítség.','Otthon automatikusan átveszed a szervezést. Tudja-e a másik, melyik feladatot adnád át szívesen?','Egy túlterhelt héten egy kolléga felajánlja, hogy átvesz egy részfeladatot.','Majd megoldom egyedül.','Megmarad a kontroll. Nézd meg, valóban kevesebb munka-e egyedül befejezni, mint átadni egy darabot.','Átnéznéd holnap délig az első oldalt?','Egyértelmű a feladat és a határidő. A visszajelzésből kiderülhet, mennyire működik most az együttműködés.','Vedd át az egészet.','Nagy teher kerülhet le rólad. Tisztázzátok, erre szólt-e az ajánlat, és ki felel a végső változatért.','Fejezd be a mondatot egy régi és egy mai változatban. „Akkor kérhetek segítséget, ha…”','Ki mellett működik másképp ez a szabály?'],
['Személyiség','Mikor válik egy erősség költségessé?','traits','A gyakori viselkedés és a pillanatnyi döntés eltérhet. Lehetsz rendszerint alapos, miközben sürgős helyzetben gyorsan döntesz. Érdemes összevetni a határidőt, a tétet és a rendelkezésre álló információt.','A vakfoltot konkrét eltéréseken keresd. Te gondosságot látsz az újabb ellenőrzésben, a társad késést tapasztal. A szándék és a hatás egyszerre lehet valós. Egyetlen visszajelzésből ne alkoss állandó jellemrajzot.','Az alaposság kiszűrheti a hibákat. Ha nincs közös befejezési feltétel, felemésztheti a javításra szánt időt.','Közös utazás előtt részletes tervet készítesz. Melyik rész ad mindkettőtöknek biztonságot, és hol lenne jó szabadon dönteni?','Egy belső vázlatot várnak tőled. A lényeg kész, az ábrákon még javítanál.','Minden részletet újra ellenőrzök.','Nagy tétű anyagnál indokolt lehet. Belső vázlatnál a késői visszajelzés lehet a nagyobb költség.','Elküldöm vázlatként, jelzem a két nyitott pontot.','A többiek időben reagálhatnak. Mondd meg azt is, mely számok ellenőrzöttek már.','Átadom magyarázat nélkül.','Gyors, de könnyen véglegesnek tekinthetik. Mi az az egy mondat, ami ezt megelőzné?','Kérj egy konkrét példát arra, mikor segített és mikor lassított ugyanaz a szokásod.','Milyen jelből tudod legközelebb, hogy érdemes váltani?'],
['Érzelemszabályozás','Mi fér el az érzés és a válasz között?','regulation','Különítsd el az eseményt, a testi változást, az érzés nevét és a cselekvési késztetést. Az, hogy valaki félbeszakít, megfigyelhető. A „semmibe vesz” már értelmezés. A kettő közötti különbség új válaszokat tehet elérhetővé.','Ha bizonytalan vagy az érzés nevében, próbálj két lehetőséget. A düh egy határ jelzését, a zavar tisztázást tehet fontossá. Ugyanaz a testi jel többféle állapotot kísérhet, önmagában nem dönti el, melyik van jelen.','A gyors reakció időben jelezhet problémát. Egy rövid szünet annak eldöntésében segíthet, mit érdemes ténylegesen kimondani.','Fáradtan érsz haza, és egy hétköznapi kérdés számonkérésnek hangzik. Mit hallottál szó szerint?','Egy megbeszélésen kétszer félbeszakítanak. Észreveszed, hogy egyre gyorsabban beszélsz.','Felemelem a hangom.','Lehet, hogy visszakapod a szót, de a hangerőre terelődhet a figyelem. Mi a legfontosabb befejezendő mondat?','Szeretném befejezni ezt a gondolatot, aztán meghallgatlak.','Megnevezed a kívánt változást. Ha megint félbeszakítanak, kérhetsz segítséget a moderátortól.','Most inkább leírom és később visszatérek rá.','Ez működhet, ha később is van döntési tér. Mikorra kell eljutnia az információnak a többiekhez?','Egy enyhe feszültségnél jegyezz fel egy testi jelet, két lehetséges érzést és egy szándékosan választott választ.','Mi változott az érzés erősségében, és mi változott a helyzetben?'],
['Határok','Hogyan fogalmazzak világos kérést?','mind','A megfigyelés, a kérés és a saját határ külön mondatba fér. „Ma kétszer változott a kezdés. Meg tudjuk erősíteni a holnapit? Ha délutánig nincs időpont, másik napot választok.” Az utolsó mondat a saját döntésedről szól.','A másik szándékát nem mindig ismered. Kérdezz rá, és külön figyeld, hogy a megállapodás a gyakorlatban működik-e. Fenyegetés vagy kényszer esetén hagyd ki a konfrontációt, és helyezd előre a biztonságot.','A rugalmasság segíthet együttműködni. Ha az alkalmazkodás költsége mindig ugyanarra az emberre jut, a megállapodás felülvizsgálatra szorulhat.','Megbeszélt közös idő helyett a párod más programot szervez. Melyik fáj inkább, az elmaradt este vagy az egyeztetés hiánya?','Zárás előtt újabb feladatot kapsz. Két korábbi vállalásod határideje ma jár le.','Megoldom ma mindhármat.','Lehet, hogy most belefér. Gondold végig, melyik vállalás minősége vagy a saját pihenésed kerül veszélybe.','Ma kettő fér bele. Melyiket tegyük holnapra?','A másik fél látja a döntés következményét. Érdemes írásban is rögzíteni az új sorrendet.','Ez most nem fér bele.','Rövid és világos határ. Ha van mozgástér, hozzáadhatod, hogy mikor tudsz visszatérni rá.','Fogalmazz meg egy kérést úgy, hogy a másik nemet is mondhasson. Írd mellé, mit teszel ebben az esetben.','A válasz után mindketten ugyanúgy értettétek a következő lépést?']
]
const e9=x=>String(x??'').replace(/<[^>]*>/g,' ').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link9=(url,text)=>'<a class="pill9" href="#'+url+'">'+e9(text)+' ↗</a>'
const source9=k=>{
 const [author,type,url]=sources8[k]
 return '<a class="ref9" target="_blank" rel="noopener noreferrer" href="'+(url.startsWith('https:')?url:'https://pubmed.ncbi.nlm.nih.gov/'+url+'/')+'">'+e9(type)+' · '+e9(author)+' ↗</a>'
}
const titles9=['Mit jelent?','Milyen előzmények jöhetnek szóba?','Szükséglet és erőforrás','Kiváltó helyzet','Belső mondat','Közeli kapcsolatban','Munkahelyen','Védekezés és alkalmazkodás','Mi tarthatja fenn?','Mikor lehet előny?','Mit érdemes különválasztani?','Egy másik lehetőség','Hogyan mondhatom el?','Saját gyakorlat','Források és korlátok']
const topic9=id=>[['des','scs','saps','rses','bfne'],['kotodes','ecr','love','las','imago','ucla','sisses','sdi','nsss','saq','ssss','iief','pedt'],['ysq','smi','bpns'],['bf','via','pvq','fti','grit','gse','kolbe','mlq','lotr','swls','gq6'],[],['tki','gott','apo','uwes','cbi']].findIndex(x=>x.includes(id))
const heading9=(n,name,subtitle)=>'<section class="banner9"><div><small>PSYCHE / '+n+'</small><h1>'+e9(name)+'</h1><p>'+e9(subtitle)+'</p></div>'+art9(n.length)+'</section>'
function art9(n){
 return '<svg class="art9" viewBox="0 0 300 230" aria-hidden="true"><circle cx="150" cy="115" r="95" fill="#69dcc5" opacity=".09"/>'+Array.from({length:24},(_,i)=>'<ellipse cx="150" cy="115" rx="'+(46+i*1.6)+'" ry="104" fill="none" stroke="'+(i%3?'#8ce7d7':'#ffc697')+'" stroke-width=".95" opacity=".72" transform="rotate('+(i*(5+n%5))+' 150 115)"/>').join('')+'<circle cx="150" cy="115" r="12" fill="#ffce91"/><circle cx="235" cy="56" r="6" fill="#fff"/></svg>'
}
export function gateway9(){
 return '<a class="gate9" href="#studio9"><span><small>PSYCHE '+VERSION+' · ÖNISMERETI MŰHELY</small><b>Mi történik bennem?</b>Hat témakör, döntési helyzetek és saját gyakorlási terv</span>'+art9(3)+'<strong>↗</strong></a>'
}
const nav9=()=>'<div class="rail9">'+link9('library10','Olvasó')+link9('studio9','Műhely')+link9('insight9','Összkép')+link9('plan9','Gyakorlási terv')+link9('lexicon','Enciklopédia')+'</div>'
export function chapter9(id,key){
 const slug=id+'.'+key
 if(!Object.hasOwn(fieldScenes,slug))return ''
 // a Markdown-fejezet szövege lustán töltődik (loadChapter); betöltés nélkül a régi, beépített olvasónézet a tartalék
 if(hasChapter(slug)&&isChapterLoaded(slug))return mdChapter9(id,key)
 const topic=topic9(id)<0?4:topic9(id),l=lessons9[topic],c=catalog[id]
 const [src,event,thought,feeling,response,effect,other,focus]=schemaCases8[slug]||cases8[id]
 const [scene,phrase,task]=fieldScenes[slug],ys=id==='ysq'?compare81[key]:null
 const probe=probes8[slug]||schemaProbes8[slug],scope=schemaCases8[slug]?'Skálapélda':'Kérdőívpélda'
 const entries=[
 ['Kérdőív',c.what+' A következő magyarázatok lehetséges olvasatok. Egy múltbeli esemény vagy személyes ok nem következik az értékből.'], [ys?'Séma':'Témakör',ys?ys[1]:l[4]+' Mióta ismerős ez a helyzet, és mikor alakult másképp?'],
 ['Önreflexió',probe+' Milyen igényedet vagy értékedet szeretnéd itt megőrizni?'],
 ['Skálapélda',scene],[scope,event+' „'+thought+'” '+feeling],['Témakör',l[6]],['Témakör',l[7]+' Egy lehetséges válasz: „'+l[10]+'” '+l[11]],
 [scope,response+' Mitől óvhat ez a reakció rövid távon? Van egyszerűbb magyarázat, például időhiány vagy fáradtság?'],
 [scope,effect+' Mi történne, ha legközelebb egyetlen ponton változtatnál?'],['Témakör',l[5]],
 [ys?'Séma':'Kérdőív',ys?ys[2]:focus+' Milyen ellenpéldát találsz a saját hetedből?'],
 [scope,ys?ys[3]:other],['Skálapélda','„'+phrase+'”'],['Skálagyakorlat',task+' '+(ys?ys[4]:probe)],
 ['Kérdőív',c.ver+' '+c.limit+' A témakör példái fiktívek. A hivatkozások háttéranyagok, nem igazolják a helyi tesztváltozatot.']]
 return heading9('OLVASÓ · 15 RÉSZ',scaleLabels[id][key],c.n)+'<div class="rail9">'+link9('read/'+id+'/'+key,'Eredeti skálaleírás')+link9('lesson9/'+topic,l[0])+link9('work8/'+id+'/'+key,'Saját helyzet')+'</div>'+intro10(id,key)+'<div class="reader9">'+entries.map(([kind,body],i)=>'<details '+(i===0?'open':'')+'><summary><b>'+String(i+1).padStart(2,'0')+'</b>'+titles9[i]+'</summary><small>'+kind+'</small><p>'+e9(body)+'</p>'+(i===14?[...new Set([src,l[2]])].map(source9).join(''):i===10&&ys?link9('chapter9/ysq/'+ys[0],scaleLabels.ysq[ys[0]]):i===13?link9('work8/'+id+'/'+key,'Megfigyelés leírása'):'')+'</details>').join('')+'</div>'
}
function lesson9(i){
 const l=lessons9[i]
 return heading9('0'+(i+1)+' · '+l[0],l[1],l[3])+'<div class="split9"><article class="sheet9"><h2>Mit érdemes észrevenni?</h2><p>'+l[4]+'</p><p>'+l[5]+'</p><h3>Közeli kapcsolatban</h3><p>'+l[6]+'</p>'+source9(l[2])+'</article><section class="sheet9"><small>FIKTÍV HELYZET · PRÓBÁLD KI</small><h2>Mit választanál?</h2><p>'+l[7]+'</p>'+[8,10,12].map((j,k)=>'<button class="choice9" aria-pressed="false" data-option9="'+j+'">'+String.fromCharCode(65+k)+' · '+l[j]+'</button>').join('')+'<div role="status" id="feedback9"></div></section></div><section class="sheet9"><h2>Vidd magaddal</h2><p>'+l[14]+'</p><p>'+l[15]+'</p>'+link9('plan9/'+i+'/30','Terv ehhez a témához')+link9('lesson9/'+((i+1)%6),'Következő téma')+'</section>'
}
const prompts9=[
 'Írj le egy helyzetet értelmezés nélkül.','Mit vártál előre? Mi történt ténylegesen?','Mi volt az első jel, amit észrevettél?','Mit szerettél volna abban a pillanatban?','Keress egy kivételt. Mi volt akkor más?',
 'Mi segített a megszokott reakcióban?','Mi volt az ára később?','Mi lehet egy másik magyarázat?','Mi függött a körülményektől?','Fogalmazd meg, mi az, amit még nem tudsz.',
 'Válassz egy apró, visszafordítható változtatást.','Próbáld el egy mondatban.','Milyen feltétel mellett biztonságos kipróbálni?','Mi segítene megállni, ha túl sok lenne?','Próbáld ki, vagy képzeld el egy kis tétű helyzetben.',
 'Mit vettél észre közvetlenül utána?','Miben tért el a hatás a szándékodtól?','Mire lenne szükséged egy újabb próbához?','Milyen visszajelzést kérnél?','Melyik lépésen változtatnál?',
 'Melyik saját erősséged segített?','Melyik erőforrás hiányzott?','Fogalmazz meg egy határt.','Írd le, mire mondanál igent.','Mikor lenne célszerű inkább pihenni?',
 'Mi ismétlődött legalább kétszer?','Mi mond ellent az első értelmezésednek?','Mit tartanál meg egy nehéz héten is?','Mi legyen az emlékeztető jeled?','Nézd vissza az első napot. Mi változott, mit hagynál el?']
const phases9=['Saját reakció egy ismerős helyzetben','Ugyanez egy másik kapcsolatban vagy közegben','Önálló alkalmazás egy új helyzetben']
export function day9(i,d){
 const l=lessons9[i],p=Math.floor((d-1)/30),j=(d-1)%30
 return [phases9[p], [l[7],l[6],l[14],l[15],l[5],l[1]][Math.floor(j/5)],prompts9[j]]
}
function plan9(main,state,save,i,key){
 const len=[30,60,90].includes(+key)?+key:30,l=lessons9[i]
 const tag=d=>'[PSYCHE 9 · '+l[0]+' · '+d+'. nap] '
 const done=new Map()
 for(const n of state.notes){if(n.id!==null||!n.text.startsWith('[PSYCHE 9 · '))continue
 const d=Number(n.text.match(/ · (\d+)\. nap\]/)?.[1])
 if(n.text.startsWith(tag(d))&&!done.has(d))done.set(d,n.text.slice(tag(d).length))}
 const days=Array.from({length:len},(_,j)=>j+1)
 function show(d){
 const [phase,context,task]=day9(i,d),count=days.filter(n=>done.has(n)).length
 main.innerHTML=nav9()+heading9('GYAKORLÁS',l[0],l[1])+'<section class="sheet9"><label>Témakör <select id="path9">'+lessons9.map(([title],n)=>'<option value="'+n+'" '+(n===i?'selected':'')+'>'+title+'</option>').join('')+'</select></label><div class="rail9">'+[30,60,90].map(n=>'<a class="pill9" aria-current="'+(n===len?'page':'false')+'" href="#plan9/'+i+'/'+n+'">'+n+' nap</a>').join('')+'</div><p>A hosszabb terv folytatja a rövidebbet. Saját tempóban haladhatsz. A mentett válaszok a helyi naplóban jelennek meg.</p><progress max="'+len+'" value="'+count+'"></progress> '+count+' / '+len+' nap<div class="dates9">'+days.map(n=>'<button data-day9="'+n+'" aria-current="'+(d===n?'step':'false')+'">'+n+(done.has(n)?' ✓':'')+'</button>').join('')+'</div></section><form id="task9" class="sheet9"><small>'+d+'. NAP · '+phase+'</small><p>'+context+'</p><h2>'+task+'</h2>'+(done.has(d)?'<p>Legutóbb · '+e9(done.get(d))+'</p>':'')+'<label>Saját megfigyelés<textarea required maxlength="1600" rows="3"></textarea></label><button class="btn">Mentés a naplóba</button> '+link9('journal6','Napló')+'<p role="status"></p></form>'
 main.querySelector('#path9').onchange=e=>location.hash='plan9/'+e.target.value+'/'+len
 main.querySelectorAll('[data-day9]').forEach(b=>b.onclick=()=>{show(+b.dataset.day9);main.querySelector('textarea').focus()})
 main.querySelector('form').onsubmit=e=>{
 e.preventDefault();const text=main.querySelector('textarea').value.trim()
 if(!text){main.querySelector('form [role=status]').textContent='Írj egy rövid megfigyelést.';return}
 state.notes.unshift({id:null,text:tag(d)+text,time:Date.now()});save();done.set(d,text)
 show(days.find(n=>!done.has(n))||d)
 main.querySelector('form [role=status]').textContent='A(z) '+d+'. nap bejegyzése mentve.'+(days.every(n=>done.has(n))?' A terv végére értél.':'')
 }
 }
 show(days.find(n=>!done.has(n))||len)
}
export function insight9(history,groups){
 const latest=new Map()
 for(const r of history)if(!latest.has(r.id)||latest.get(r.id).time<r.time)latest.set(r.id,r)
 const covered=new Set(groups.flatMap(g=>g[2]))
 const sets=[...groups,['További nézőpontok','Mi egészíti ki az eddigi képet?',Object.keys(catalog).filter(id=>!covered.has(id)),'Milyen körülmények között töltötted ki ezeket a teszteket?']]
 const blocks=sets.map(([title,q,ids,prompt])=>{
 const records=ids.filter(id=>latest.has(id))
 if(!records.length)return ''
 return '<article class="sheet9"><small>'+title+' · '+records.length+' mérés</small><h2>'+q+'</h2>'+records.map(id=>{
 const r=latest.get(id),prev=history.filter(h=>h.id===id&&h.time<r.time).sort((a,b)=>b.time-a.time)[0]
 return '<details class="result9"><summary>'+e9(catalog[id].n)+' · '+new Date(r.time).toLocaleDateString('hu-HU')+'</summary>'+Object.entries(r.d||{}).map(([k,v])=>{
 const old=prev?.d?.[k],same=old&&old[0]===v[0]&&old[2]===v[2]&&old[3]===v[3]&&prev.revision===r.revision
 return '<p>'+e9(v[0])+' · <b>'+e9(v[1])+'</b> ('+e9(v[2])+'–'+e9(v[3])+')'+(same?' · korábban '+e9(old[1])+' ('+new Date(prev.time).toLocaleDateString('hu-HU')+')':'')+'</p>'+(Object.hasOwn(fieldScenes,id+'.'+k)?link9('chapter9/'+id+'/'+k,'Fejezet'):'')
 }).join('')+link9('read/'+id,'Értelmezés')+'</details>'
 }).join('')+'<p>'+prompt+'</p>'+(records.length>1?'<p>'+e9(catalog[records[0]].n)+' és '+e9(catalog[records[1]].n)+' · Keress egy helyzetet, amelyben mindkét szempont megjelent, majd egyet, amelyben különváltak.</p>':ids.find(k=>!latest.has(k))?link9('info/'+ids.find(k=>!latest.has(k)),'Másik nézőpont'):'')+'</article>'
 }).filter(Boolean)
 return heading9('SZEMÉLYES ÖSSZKÉP',latest.size+' kérdőív · '+blocks.length+' témakör','A legutóbbi teljes méréseid saját skálájukon. A közös téma önmagában nem bizonyít kapcsolatot. A kitöltés ideje és a kérdezett időszak is eltérhet.')+(blocks.length?'<div class="split9">'+blocks.join('')+'</div>':'<section class="sheet9"><h2>Az első mentett mérés után itt látod az eredményed.</h2>'+link9('home','Kérdőívek')+link9('demo6','Mintaprofil')+'</section>')+link9('patterns','Tesztek közötti jelzések')+link9('portrait','Teljes térkép')
}
export function render9({main,state,save,view,id,groups}){
 const key=location.hash.split('/')[2],i=/^[0-5]$/.test(id)?+id:0
 if(view==='library10')return library10(main,state)
 if(view==='plan9')return plan9(main,state,save,i,key)
 // a fejezet szövege kérdőívenként külön modul: első megnyitáskor betöltjük, utána újrarajzolunk
 if(view==='chapter9'&&Object.hasOwn(fieldScenes,id+'.'+key)&&hasChapter(id+'.'+key)&&!isChapterLoaded(id+'.'+key)){
  const hash=location.hash
  main.innerHTML=nav9()+heading9('OLVASÓ',scaleLabels[id][key],catalog[id].n)+'<section class="sheet9" role="status" aria-live="polite"><p>A fejezet betöltése folyamatban…</p></section>'
  loadChapter(id+'.'+key).then(()=>{if(location.hash===hash)render9({main,state,save,view,id,groups})}).catch(()=>{if(location.hash===hash)main.innerHTML=nav9()+heading9('OLVASÓ',scaleLabels[id][key],catalog[id].n)+'<section class="sheet9">'+stateView('packMissing')+'</section>'})
  return
 }
 const page=view==='chapter9'?chapter9(id,key):view==='insight9'?insight9(state.history,groups):view==='lesson9'?lesson9(i):''
 main.innerHTML=nav9()+(page||heading9('MŰHELY','Mi történik bennem?','Válassz egy élethelyzetet. Próbálj ki több választ, majd figyeld meg, mi változik egy saját példádban.')+'<div class="grid9">'+lessons9.map(([title,q],n)=>'<a href="#lesson9/'+n+'" class="tile9"><small>0'+(n+1)+' · '+title+'</small>'+symbol9(n)+'<h2>'+q+'</h2><b>Eset megnyitása ↗</b></a>').join('')+'</div>'+link9('library10','A 248 skála fejezetei'))
 if(view==='chapter9')enrich9(main,id,key,state.history,state,save)
 main.querySelectorAll('[data-option9]').forEach(b=>b.onclick=()=>{
 main.querySelectorAll('[data-option9]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
 main.querySelector('#feedback9').textContent=lessons9[i][Number(b.dataset.option9)+1]
 })
}

function symbol9(n){
 const draw=(m,fn)=>Array.from({length:m},(_,j)=>fn(j)).join('')
 const stroke=i=>' fill="none" stroke="'+(i%4?'#95e8de':'#ffce99')+'" stroke-width="1.5"'
 const dot=(x,y,r=8)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ffcf96"/>'
 const curve=(i,d)=>'<path d="'+d+'"'+stroke(i)+'/>'
 const ring=(x,y,r,i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+stroke(i)+'/>'
 const motifs=[
 draw(12,i=>curve(i,'M150 '+(15+7*i)+' Q195 '+(41+6*i)+' '+(244-8*i)+' '+(45+6*i)+' Q'+(246-7*i)+' 156 150 '+(216-9*i)+' Q'+(54+7*i)+' 156 '+(56+8*i)+' '+(45+6*i)+' Q105 '+(41+6*i)+' 150 '+(15+7*i)))+dot(150,110),
 draw(10,i=>ring(103,115,29+6*i,i)+ring(197,115,29+6*i,i+1))+dot(103,115)+dot(197,115),
 draw(12,i=>curve(i,'M150 203 Q150 '+(157-i*8)+' '+(48+i*18)+' '+(103-Math.sin(i*Math.PI/11)*70))+dot(48+i*18,103-Math.sin(i*Math.PI/11)*70,5))+dot(150,203),
 draw(12,i=>'<ellipse cx="150" cy="73" rx="26" ry="60" transform="rotate('+i*30+' 150 115)"'+stroke(i)+'/>')+dot(150,115),
 draw(15,i=>curve(i,'M15 '+(66+i*7)+' C110 '+(-70+16*i)+' 168 '+(288-i*13)+' 285 '+(65+i*7)))+dot(150,115),
 draw(11,i=>curve(i,'M'+(28+i*10)+' 190 V95 Q'+(28+i*10)+' '+(18+i*6)+' 144 '+(18+i*6))+curve(i,'M'+(272-i*10)+' 40 V135 Q'+(272-i*10)+' '+(212-i*6)+' 156 '+(212-i*6)))+dot(150,115)]
 return '<svg class="art9" viewBox="0 0 300 230" aria-hidden="true">'+motifs[n]+'</svg>'
}
// Markdown-alapú fejezet (content/scales): Röviden / Részletesen / Mélyebben egy oldalon, tartalomjegyzékkel
function mdChapter9(id,key){
 const slug=id+'.'+key,ch=getChapter(slug),c=catalog[id],topic=topic9(id)<0?4:topic9(id),l=lessons9[topic]
 const gloss=glossaryFor(huChapter(slug))
 return heading9('OLVASÓ · '+ch.tier+'-SZINT',scaleLabels[id][key],c.n)+'<div class="rail9">'+link9('read/'+id+'/'+key,'Eredeti skálaleírás')+link9('lesson9/'+topic,l[0])+link9('work8/'+id+'/'+key,'Saját helyzet')+'<button type="button" class="pill9" id="print10">Nyomtatás</button></div>'+
 '<section class="intro10"><small>SAJÁT SZEMPONT · '+e9(scaleLabels[id][key])+'</small><p>'+e9(essays10[slug])+'</p><div class="rail9">'+['Röviden','Részletesen','Mélyebben'].map((t,n)=>'<button class="pill9" data-depth10="'+n+'" aria-pressed="false">'+t+'</button>').join('')+'<small id="count10" role="status"></small></div></section>'+
 '<div class="prog10"><progress id="pbar10" max="1" value="0" aria-labelledby="ptxt10"></progress><p id="ptxt10" role="status"></p><button type="button" class="pill9" id="resume10">Folytatás az első el nem olvasott résznél</button><p id="tabnote10" class="tabnote10" role="status"></p></div>'+
 '<div class="tabs10" role="tablist" aria-label="A fejezet részei">'+TABS.map(([k,t])=>'<button type="button" role="tab" class="tab10" id="tab10-'+k+'" data-tab10="'+k+'" aria-selected="false" aria-controls="md10" tabindex="-1">'+t+' <small class="tabn10" data-n10="'+k+'"></small></button>').join('')+'</div>'+
 layerLegend()+
 '<details class="sheet9" id="toc10"><summary></summary><div></div></details><article class="deep10 md10root" id="md10" role="tabpanel" aria-labelledby="tab10-u">'+renderSections(ch)+renderSources(ch)+renderRelated(ch,r=>{const [a,b]=r.split('.');return scaleLabels[a][b]})+'</article>'+
 (gloss.length?'<details class="sheet9 gloss10"><summary>Szószedet ehhez a fejezethez</summary><dl>'+gloss.map(g=>{const [src,title,desc]=concepts8[g.i];return '<dt><a href="#concept8/'+g.i+'">'+e9(title)+' ↗</a></dt><dd>'+e9(desc)+'</dd>'}).join('')+'</dl><p><small>A fogalmak a tudástárból valók, a fejezet szövegében előforduló kifejezések alapján kerültek ide.</small></p></details>':'')+
 '<p class="boundary">'+e9(chapterStatusNote(ch))+' A példák szerkesztett, fiktív helyzetek. Az eredményből nem állítható fel diagnózis.</p>'
}
function bindMd9(main,id,key,history,state,save){
 const slug=id+'.'+key,ch=getChapter(slug),root=main.querySelector('#md10')
 const bf=root.querySelector('.fig-bands'),figData=bf?{lo:+bf.dataset.lo,hi:+bf.dataset.hi,tos:[...bf.children].map(li=>+li.dataset.to)}:null
 root.insertAdjacentHTML('beforebegin',personal10(history,id,key,figData))
 root.querySelectorAll('.figt-template [data-tpl-save]').forEach(btn=>{btn.onclick=()=>{
  const form=btn.closest('form'),note=form.querySelector('[data-tpl-note]'),parts=[]
  form.querySelectorAll('textarea').forEach(t=>{const v=t.value.trim();if(v)parts.push(t.dataset.f+': '+v)})
  if(!parts.length){note.textContent='Írj legalább egy mezőbe.';return}
  if(!Array.isArray(state.notes))state.notes=[]
  state.notes.unshift({id:null,text:form.dataset.tpl+'\n\n'+parts.join('\n\n'),time:Date.now()});save()
  form.querySelectorAll('textarea').forEach(t=>{t.value=''});note.textContent='Elmentve a jegyzeteid közé.'
 }})
 const toc=main.querySelector('#toc10'),buttons=main.querySelectorAll('[data-depth10]'),tabs=[...main.querySelectorAll('[data-tab10]')]
 const secs=[...root.querySelectorAll(':scope > section')],mains=secs.filter(el=>el.dataset.i!=null),note=main.querySelector('#tabnote10')
 const exTotal=exerciseCount(ch)
 let depth=1,tab='u'
 const level=n=>el=>n>=2||(n===1&&el.dataset.level!=='x')||(n===0&&el.dataset.level==='r')
 // haladás: a profil `log` objektumában (read-<fejezet>), így a mentésbe és a visszaállításba is beleesik
 function paint(){
  const p=readProgress(state?.log,slug)
  root.querySelectorAll('[data-read10]').forEach(b=>{const on=p.s.has(+b.dataset.read10);b.setAttribute('aria-pressed',String(on));b.closest('section').classList.toggle('done10',on)})
  root.querySelectorAll('[data-ex10]').forEach(b=>{const on=p.e.has(+b.dataset.ex10);b.setAttribute('aria-pressed',String(on));b.closest('.ex10').classList.toggle('done10',on)})
  for(const [k] of TABS){
   const total=k==='p'?exTotal:mains.filter(el=>el.dataset.group===k).length
   const done=k==='p'?[...p.e].filter(i=>i<exTotal).length:mains.filter(el=>el.dataset.group===k&&p.s.has(+el.dataset.i)).length
   main.querySelector('[data-n10="'+k+'"]').textContent=done+'/'+total
  }
  const sec=[...p.s].filter(i=>i<mains.length).length,ex=[...p.e].filter(i=>i<exTotal).length
  const bar=main.querySelector('#pbar10');bar.max=mains.length+exTotal;bar.value=sec+ex
  main.querySelector('#ptxt10').textContent=sec+'/'+mains.length+' rész elolvasva · '+ex+'/'+exTotal+' gyakorlat kipróbálva'
 }
 function show(){
  secs.forEach(el=>{el.hidden=!level(depth)(el);el.classList.toggle('tabhid10',!!el.dataset.group&&el.dataset.group!==tab)})
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===depth)))
  tabs.forEach(b=>{const on=b.dataset.tab10===tab;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1})
  root.setAttribute('aria-labelledby','tab10-'+tab)
  const heads=secs.filter(el=>!el.hidden)
  toc.querySelector('summary').textContent='Tartalomjegyzék · '+heads.length+' rész'
  const box=toc.querySelector('div');box.textContent=''
  heads.forEach((el,i)=>{const h=el.querySelector('h2'),b=document.createElement('button');b.className='choice9';b.textContent=(i+1)+'. '+h.textContent;b.onclick=()=>jump(el);box.append(b)})
  const shown=secs.filter(el=>!el.hidden&&!el.classList.contains('tabhid10')),w=shown.reduce((n,el)=>n+(el.dataset.i!=null?ch.sections[+el.dataset.i].words:0),0)
  main.querySelector('#count10').textContent=w.toLocaleString('hu-HU')+' szó · kb. '+Math.max(1,Math.ceil(w/200))+' perc olvasás'
 }
 function jump(el){
  const g=el.dataset.group
  if(g&&g!==tab){tab=g;show()}
  const h=el.querySelector('h2');h.focus({preventScroll:true});h.scrollIntoView({block:'start'});window.scrollBy(0,-95)
 }
 function setDepth(n){depth=n;note.textContent='';if(n<2&&tab!=='u')tab='u';show()}
 function setTab(k,focus){
  note.textContent=''
  if(k!=='u'&&depth<2){depth=2;note.textContent='A Mélyebben szintre váltottunk, mert ez a rész ott található.'}
  tab=k;show();if(focus)main.querySelector('#tab10-'+k).focus()
 }
 buttons.forEach((b,j)=>b.onclick=()=>setDepth(j))
 tabs.forEach((b,j)=>{
  b.onclick=()=>setTab(b.dataset.tab10)
  b.onkeydown=e=>{
   const to={ArrowRight:(j+1)%tabs.length,ArrowLeft:(j+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key]
   if(to!=null){e.preventDefault();setTab(tabs[to].dataset.tab10,true)}
  }
 })
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-read10],[data-ex10]');if(!b||!root.contains(b))return
  const kind=b.dataset.read10!=null?'s':'e',i=+(b.dataset.read10??b.dataset.ex10),on=b.getAttribute('aria-pressed')!=='true'
  // új objektum: a tároló a betöltött napló-objektumot az előző mentéssel hasonlítja össze, helyben módosítva a változás kimaradna
  state.log={...state.log};setProgress(state.log,slug,kind,i,on);paint();save?.()
 })
 main.querySelector('#resume10').onclick=()=>{
  const p=readProgress(state?.log,slug),next=mains.find(el=>!el.hidden&&!p.s.has(+el.dataset.i))
  if(next){note.textContent='';jump(next)}else note.textContent='A most megnyitható részek mind elolvasva. A Mélyebben szinten több rész is van.'
 }
 main.querySelector('#print10').onclick=()=>window.print()
 const part=location.hash.split('/'),at=/^s(\d+)$/.exec(part[4]||'')
 const start=part[3]==='deep'||part[3]==='life'||part[3]==='practice'?2:part[3]==='quick'?0:1
 depth=start;tab=part[3]==='life'?'l':part[3]==='practice'?'p':'u'
 paint();show()
 // a router a render végén a főelemre fókuszál és a tetejére görget: az ugrás ez után fut
 if(at&&mains[+at[1]]){depth=2;show();setTimeout(()=>{if(root.isConnected)jump(mains[+at[1]])},60)}
}
// Az olvasó kiegészítő szövegei a kérdőív-olvasmányból: [szakaszindex, felirat, bekezdések]. Tiszta függvény, az audit is ezt használja.
export function readingAdds9(book,id,key){
 const out=[]
 const add=(i,title,values)=>{
 const lines=[].concat(values||[]).filter(x=>typeof x==='string'&&x.trim())
 if(lines.length)out.push([i,title,lines])
 }
 const x=book?.deep?.[key]
 if(x){
 add(8,'A kör fennmaradása',x.fennmarad);add(11,'Lépésenként',x.lepesek);add(13,'További kérdések',x.kerdesek)
 add(0,'Séma',x.mitJelent);add(1,'Lehetséges háttér',x.gyoker);add(2,'Szükséglet',x.szukseglet);add(3,'Helyzetek',book.links?.[key]?.triggerek);add(5,'Kapcsolatok és munka',x.kapcsolat)
 for(const [k,t] of [['megadas','Megadás'],['elkerules','Elkerülés'],['tulkomp','Túlkompenzálás']])add(7,t,x.megkuzdes?.[k])
 }else if(book){
 const sc=book.skalak?.[id==='kotodes'?({anx:'anxiety',avo:'avoidance'}[key]||key):key]
 add(0,'Kérdőív · háttér',book.bevezeto)
 for(const [k,t] of [['lo','Alacsonyabb'],['mid','Köztes'],['hi','Magasabb']])add(0,t+' érték · általános leírás',sc?.[k])
 add(1,'Kérdőív · lehetséges előzmények',book.gyoker)
 add(3,'Kérdőív · mindennapok',book.mindennap)
 add(8,'Kérdőív · fennmaradás',book.fennmarad)
 add(11,'Kérdőív · további lépések',book.lepesek)
 add(13,'Kérdőív · önreflexió',book.kerdesek)
 }
 return out
}
function enrich9(main,id,key,history,state,save){
 if(hasChapter(id+'.'+key)&&isChapterLoaded(id+'.'+key))return bindMd9(main,id,key,history,state,save)
 const target=main.querySelector('.reader9')
 if(!target)return
 target.insertAdjacentHTML('beforebegin',personal10(history,id,key))
 const recount=bind10(main,id,key,target)
 loadReading(id).then(book=>{
 if(!target.isConnected||!book)return
 const sections=target.querySelectorAll('details')
 for(const [i,title,lines] of readingAdds9(book,id,key))sections[i].insertAdjacentHTML('beforeend','<small>'+title+'</small>'+lines.map(x=>'<p>'+e9(x)+'</p>').join(''))
 recount()
 }).catch(()=>{target.insertAdjacentHTML('afterbegin',stateView('packMissing'))})
}


export function intro10(id,key){
 const slug=id+'.'+key
 if(!Object.hasOwn(essays10,slug))return ''
 const [scene,phrase,task]=fieldScenes[slug]
 return '<section class="intro10"><small>SAJÁT SZEMPONT · '+e9(scaleLabels[id][key])+'</small><p>'+e9(essays10[slug])+'</p><div class="rail9">'+['Röviden','Részletesen','Mélyebben'].map((t,n)=>'<button class="pill9" data-depth10="'+n+'" aria-pressed="'+(n===1)+'">'+t+'</button>').join('')+'<small id="count10" role="status"></small><div id="short10" hidden><h2>Egy hétköznapi példa</h2><p>'+e9(scene)+'</p><blockquote>'+e9(phrase)+'</blockquote><p>'+e9(task)+'</p></div></section>'
}
function bind10(main,id,key,target){
 const slug=id+'.'+key,deep=document.createElement('article')
 deep.className='deep10';deep.hidden=true
 const parts=({'ysq.ed':story10,'ysq.ab':abandonment10,'ysq.ma':trust10})[slug]?.split('\n#')||[]
 const ctx=Object.entries(essays10).filter(([k])=>k!==slug&&k.startsWith(id+'.'))
 const pairs={ecr:'kotodes',kotodes:'ecr',smi:'ysq',ysq:'smi',scs:'rses',rses:'scs',phq9:'who5',gad7:'pss',pss:'gad7',iief:'sdi',sdi:'nsss',tki:'gott',gott:'tki',uwes:'cbi',cbi:'uwes',sci:'ess',ess:'sci',tas:'ders',ders:'tas',maia2:'maas',maas:'maia2',saps:'grit',grit:'saps',ucla:'bpns',bpns:'ucla'}
 const near=pairs[id]
 const other=near?Object.keys(essays10).find(k=>k.startsWith(near+'.')):null
 const choices=ctx.slice(0,2).map(([k])=>k)
 if(other)choices.push(other)

 deep.innerHTML=parts.map(part=>{const [h,...ps]=part.split('\n');return '<section><h2>'+e9(h)+'</h2>'+ps.map(p=>'<p>'+e9(p)+'</p>').join('')+'</section>'}).join('')+'<section><small>ÖNREFLEXIÓ · FIKTÍV HELYZET</small><h2>Mit látnál kívülről?</h2><p>'+e9(fieldScenes[slug][0])+'</p><p>'+e9(probes8[slug]||schemaProbes8[slug])+'</p><p>Írd le, mit látna egy jelenlévő, majd azt, ami csak belülről érzékelhető. Melyik részletet lenne érdemes megkérdezni a másiktól, mielőtt következtetést vonsz le?</p>'+link9('work8/'+id+'/'+key,'Feldolgozás a naplóban')+'</section>'+(choices.length?'<section><h2>Másik nézőpont ugyanarra a helyzetre</h2><p>Olvasd el a kapcsolódó szempontokat. Melyik segít pontosabban megfogalmazni, amit átéltél? A párosítás szerkesztői javaslat, nem mért összefüggés.</p>'+choices.map(k=>{const [a,b]=k.split('.');return '<h3>'+e9(scaleLabels[a][b])+'</h3><p>'+e9(essays10[k])+'</p>'+link9('chapter9/'+a+'/'+b,catalog[a].n)}).join('')+'</section>':'')
 if(parts.length){
 const toc=document.createElement('details')
 toc.className='sheet9'
 toc.innerHTML='<summary>Tartalomjegyzék · '+parts.length+' rész</summary>'
 const back=document.createElement('button')
 back.className='pill9';back.textContent='Vissza a tartalomjegyzékhez ↑'
 back.onclick=()=>{toc.open=true;toc.querySelector('summary').focus();toc.scrollIntoView({block:'center'})}
 parts.forEach((part,i)=>{
 const heading=deep.children[i].querySelector('h2')
 heading.tabIndex=-1
 const b=document.createElement('button')
 b.className='choice9';b.textContent=(i+1)+'. '+part.split('\n')[0]
 b.onclick=()=>{heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'});window.scrollBy(0,-95)}
 toc.append(b);deep.children[i].append(back.cloneNode(true))
 deep.children[i].lastChild.onclick=back.onclick
 })
 deep.prepend(toc)
 }
 target.before(deep)
 const buttons=main.querySelectorAll('[data-depth10]'),short=main.querySelector('#short10')
 let level=1
 function count(){
 const extract=el=>Array.from(el.querySelectorAll('p,blockquote,h2,h3,summary')).map(p=>p.textContent).join(' ').trim().split(/\s+/).filter(Boolean).length
 const n=essays10[slug].split(/\s+/).length+(level===0?extract(short):extract(target)+(level===2?extract(deep):0))
 main.querySelector('#count10').textContent='Kb. '+n.toLocaleString('hu-HU')+' szó · '+Math.ceil(n/200)+' perc'+(level?' az összes részt elolvasva':'')
 }
 function set(n){
 level=n;short.hidden=n!==0;target.hidden=n===0;deep.hidden=n!==2
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)))
 target.querySelectorAll('details').forEach((el,j)=>el.open=n===2||j===0)
 count()
 }
 buttons.forEach((b,j)=>b.onclick=()=>set(j))
 set(location.hash.split('/')[3]==='deep'?2:location.hash.split('/')[3]==='quick'?0:1)
 return count
}

function library10(main,state){
 const sum=progressSummary(state?.log),prog=new Map(sum.rows.map(r=>[r.slug,r]))
 const label=slug=>{const [a,b]=slug.split('.');return scaleLabels[a]?.[b]||slug}
 const href=slug=>'#chapter9/'+slug.split('.').join('/')
 const mark=slug=>{const r=prog.get(slug);const ch=getChapter(slug);return r?' <small class="rdn10">'+r.s.size+(ch?'/'+ch.sections.length:' rész')+'</small>':''}
 const last=sum.last&&hasChapter(sum.last)?'<section class="sheet9 cont10"><small>FOLYTATÁS</small><p>'+'<a class="pill9" href="'+href(sum.last)+'">'+e9(label(sum.last))+' ↗</a>'+mark(sum.last)+'</p></section>':''
 const paths='<section class="sheet9 paths10"><small>HOL KEZDJEM?</small><h2>Hat útvonal</h2><p>Szerkesztői javaslat a témák közötti eligazodáshoz. A sorrend nem kötelező, és nem kezelési ajánlás.</p><div class="split9">'+PATHS.map(([pid,title,blurb,slugs])=>{
  const have=slugs.filter(hasChapter),started=have.filter(x=>prog.has(x)).length
  return '<details class="result9" data-path10="'+e9(pid)+'"><summary>'+e9(title)+' <small class="rdn10">'+started+'/'+have.length+'</small></summary><p>'+e9(blurb)+'</p><ol class="path10">'+have.map(x=>'<li><a class="pill9" href="'+href(x)+'">'+e9(label(x))+' ↗</a>'+mark(x)+'</li>').join('')+'</ol></details>'
 }).join('')+'</div></section>'
 main.innerHTML=nav9()+heading9('OLVASÓ · 256 FEJEZET','Pszichológiai olvasó','Válassz témát kitöltés nélkül. Minden fejezetben külön jelölést kap a skála, a kérdőív és a tágabb témakör.')+last+paths+'<section class="sheet9"><label>Keresés a címekben és a bevezetőkben<input id="filter10" type="search" placeholder="Például érzelmi depriváció"></label><p role="status" id="matches10"></p><div id="list10"></div></section>'+
 '<section class="sheet9 ft10box"><label>Keresés a fejezetek teljes szövegében<input id="fulltext10" type="search" placeholder="Például rágódás"></label><p><small>Helyben keres, hálózat nélkül is. Minden szónak ugyanabban a részben kell szerepelnie.</small></p><p role="status" id="ftcount10"></p><ul id="ftres10" class="ftres10"></ul></section>'
 const norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 function display(){
 const words=norm(main.querySelector('#filter10').value).split(/\s+/)
 let total=0
 main.querySelector('#list10').innerHTML=Object.entries(scaleLabels).map(([id,labels])=>{
 const cards=Object.entries(labels).filter(([k,label])=>words.every(w=>norm(label+' '+id+' '+catalog[id].n+' '+essays10[id+'.'+k]).includes(w)))
 total+=cards.length
 return cards.length?'<details class="result9" '+(words[0]?'open':'')+'><summary>'+e9(catalog[id].n)+' · '+cards.length+'</summary>'+cards.map(([k,label])=>link9('chapter9/'+id+'/'+k,label)+(hasChapter(id+'.'+k)?mark(id+'.'+k):'')).join('')+'</details>':''
 }).join('')
 main.querySelector('#matches10').textContent=total+' fejezet'
 }
 main.querySelector('#filter10').oninput=display;display()
 // teljes szövegű keresés: az index az első kereséskor készül, az éppen beállított nyelvű fejezetekből
 let index=null,timer
 const box=main.querySelector('#fulltext10'),out=main.querySelector('#ftres10'),cnt=main.querySelector('#ftcount10')
 let token=0
 async function run(){
  const ws=queryWords(box.value),mine=++token
  if(!ws.length){out.textContent='';cnt.textContent='';return}
  if(!index){
   // a fejezetek lusta csomagokban vannak: az első kereséskor mind betöltődik (offline a service worker előre töltött csomagjaiból)
   cnt.textContent='Keresési jegyzék készítése…'
   try{await Promise.all(chapterSlugs().map(loadChapter))}catch{cnt.textContent='A fejezetek nem töltődtek be. Ellenőrizd a kapcsolatot.';return}
   index=buildIndex(Object.fromEntries(chapterSlugs().map(x=>[x,getChapter(x)])))
  }
  if(mine!==token)return
  const res=searchIndex(index,box.value,25)
  cnt.textContent=res.length?res.length+' fejezet':'Nincs találat.'
  out.innerHTML=res.map(r=>{
   const [pre,hit,post]=snippet(r.text,r.at,ws[0].length)
   return '<li class="ft10"><a href="'+href(r.slug)+'/deep/s'+r.i+'">'+e9(label(r.slug))+' ↗</a> <small>'+e9(r.h)+'</small><p>'+e9(pre)+'<mark>'+e9(hit)+'</mark>'+e9(post)+'</p></li>'
  }).join('')
 }
 box.oninput=()=>{clearTimeout(timer);timer=setTimeout(run,150)}
}
export function personal10(history,id,key,fig){
 const rows=history.filter(r=>r.id===id&&Object.hasOwn(r.d||{},key)&&Array.isArray(r.d[key])).sort((a,b)=>b.time-a.time)
 if(!rows.length)return ''
 const r=rows[0],v=r.d[key],prev=rows[1],old=prev?.d[key],probe=probes8[id+'.'+key]||schemaProbes8[id+'.'+key]
 const comparable=old&&r.revision===prev.revision&&[0,2,3].every(j=>old[j]===v[j])&&[old[1],v[1]].every(Number.isFinite)
 const date=m=>new Date(m.time).toLocaleDateString('hu-HU')
 const score=m=>e9(m.d[key][1]).replace('.',',')
 const diff=comparable?Math.round((v[1]-old[1])*100)/100:0
 const prompt=!comparable?'Melyik közelmúltbeli esemény jutott eszedbe a kitöltéskor? Keress egy eltérő példát is.':diff===0?'Az érték változatlan. Miben különbözött mégis a két időszak?':'Mi változott a két kitöltés körülményeiben? A különbség önmagában nem igazol tartós változást.'
 return '<details class="sheet9 personal10"><summary>Saját eredményem megjelenítése</summary><h3>'+e9(v[0])+'</h3><p>'+date(r)+' · <b>'+score(r)+'</b> · tartomány '+e9(v[2])+'–'+e9(v[3])+'</p>'+(comparable?'<p>'+date(prev)+' · '+score(prev)+' · eltérés '+(diff>0?'+':'')+diff.toLocaleString('hu-HU')+'</p>':'')+'<p>'+prompt+'</p><p>'+e9(probe)+'</p>'+figRuler(v,fig)+figSeries(history,id,key)+figRadar(history,id)+link9('work8/'+id+'/'+key,'Válasz a naplóban')+link9('history','Teljes eredmények')+'</details>'
}