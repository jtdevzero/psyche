import {essays10} from './essays10.mjs'
import {catalog} from './catalog.mjs'
import {sources8,concepts8} from './glossary8.mjs'
import {cases8} from './cases8.mjs'
import {schemaCases8,compare81} from './schema8.mjs'
function contrast81(key){
 const [other,origin,difference,trial,review]=compare81[key]
 const label=html8(scaleLabels.ysq[other])
 return '<details class="walk8"><summary>Mi a különbség? Összevetés ezzel a sémával · '+label+'</summary><p>'+html8(difference)+'</p><p>Mindkettő ismerős lehet. Keress egy helyzetet is, ahol egyik magyarázat sem illik.</p>'+list8('read/ysq/'+other,label+' →')+'</details>'+
 '<details class="walk8"><summary>Honnan lehet ismerős?</summary><p>'+html8(origin)+'</p><p>Ha a kérdés előfeltevése nem illik rád, nyugodtan hagyd ki. Mi szól amellett, hogy a jelenlegi körülmények önmagukban is magyarázzák a reakciódat?</p><p>A kutatások csoportokban vizsgáltak összefüggéseket. Egy pontszámból nem állapítható meg a személyes előzmény.</p>'+ref8('origins81')+'</details>'+
 '<details class="walk8"><summary>Próbáld ki egy hétköznapi helyzetben</summary><h4>Előtte</h4><p>Mit vársz, mi fog történni? Válassz kis tétű, biztonságos alkalmat, és hagyd abba, ha kényelmetlen.</p><h4>Egy konkrét lépés</h4><p>'+html8(trial)+'</p><h4>Utána</h4><p>'+html8(review)+'</p>'+list8('work8/ysq/'+key,'Saját megfigyelés leírása →')+'</details>'
}
import {probes8,schemaProbes8} from './questions8.mjs'
import {scaleLabels,fieldScenes} from './examples8.mjs'

const html8=x=>String(x??'').replace(/<[^>]*>/g,' ').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list8=(href,label)=>'<a class="readChip" href="#'+href+'">'+html8(label)+'</a>'
const ref8=k=>{
 const [author,type,src]=sources8[k]
 const url=src.startsWith('https:')?src:'https://pubmed.ncbi.nlm.nih.gov/'+src+'/'
 return '<p class="ref8"><small>'+html8(type)+'</small><br><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+html8(author)+' ↗</a></p>'
}
export const lenses8={
 schema:['Sématerápia','Milyen visszatérő jelentést kap a helyzet?','Ha az első gondolatod igaz lenne, milyen támogatás vagy határ hiányozna? Figyeld meg azt is, mikor nem jelenik meg ez a várakozás.','schema'],
 attach:['Kötődéselmélet','Hogyan változik a közelség iránti igényed?','Különítsd el a kapcsolatban tapasztalt tényleges viselkedést és a várakozásodat. Miből ismernéd fel az elérhető támogatást?','attach'],
 cbt:['Kognitív viselkedéses nézőpont','Mi a megfigyelés, és mit tettél hozzá gondolatban?','Keress egy részletet, amely alátámasztja az értelmezésedet, és egy másikat, amely árnyalja. Fogalmazz olyan mondatot, amely mindkettőt tartalmazza.','cbt'],
 act:['Elfogadás és elköteleződés','Milyen ember szeretnél lenni ebben a pillanatban?','Nevezd meg az érzést, majd válassz egy megvalósítható lépést a fontos értéked felé. Nem kell megvárnod, hogy minden bizonytalanság eltűnjön.','act'],
 dynamic:['Pszichodinamikus nézőpont','Ismerős valahonnan ez a kapcsolati szerep?','Keress hasonlóságot és különbséget egy másik, jól felidézhető helyzettel. Ne próbálj hiányzó emlékeket kikövetkeztetni. A hasonlóság lehetséges értelmezés, nem bizonyított eredet.','dynamic'],
 mind:['Mentalizáció','Mennyire vagy biztos a másik szándékában?','Írd le a saját élményedet, majd két elképzelhető nézőpontot a másik oldalról. Ha biztonságos, kérdezz rá, mit élt át ő.','mind'],
 positive:['Erőforrások','Mi segített már korábban hasonló helyzetben?','Válassz egy saját készséget, egy támogató embert és egy körülményt, amely könnyített a helyzeten. Melyiket tudnád újra elérni?','positive']
}
const frameworks8={
 schema:['schema','dynamic','cbt','mind','attach','act','positive'],mode:['schema','mind','dynamic','act'],attach:['attach','mind','dynamic','cbt'],social:['attach','mind','positive'],sexuality:['mind','act'],mind:['mind','attach','cbt'],dynamic:['dynamic','mind','schema'],plan:['act','cbt','positive'],emotion:['cbt','act','mind'],positive:['positive','act'],needs:['act','positive','mind'],traits:['positive','act'],compassion:['cbt','act','positive']
}
const perspectives8=src=>(frameworks8[src]||['cbt','act']).map(k=>{
 const [name,title,body,source]=lenses8[k]
 return '<details class="lens8"><summary>'+name+'</summary><h4>'+title+'</h4><p>'+body+'</p>'+ref8(source)+'</details>'
}).join('')
export const stages8=['Mi történt?','Belső mondat','Érzés és testi élmény','Mit teszek?','Mi következhet ebből?','Hol lehet változtatni?']
export const guide8=['Mi az a részlet, amelyet két jelenlévő is ugyanúgy írna le?','Mi szól a gondolat mellett és mi árnyalja?','Milyen érzést tudsz megnevezni? Van olyan testi jel, amelyet észrevettél?','Milyen célt szolgált a reakció abban a pillanatban?','Mi lett könnyebb rögtön, és mi maradt megoldatlan később?','Mi az a legkisebb másik válasz, amely kényelmes és biztonságos lenne?']
export const articleCount8=Object.keys(cases8).length+Object.keys(fieldScenes).length+concepts8.length
const casesFor8=(id,key)=>schemaCases8[id+'.'+key]||cases8[id]
const questionsFor8=(id,key)=>probes8[id+'.'+key]||schemaProbes8[id+'.'+key]
export function bookDepth8(id){
 const [src,event,thought,feeling,response,effect,other,focus]=cases8[id]
 return '<aside class="bookDepth8"><h4>Értelmezési támpont</h4><p>'+html8(focus)+'</p><details open><summary>Fiktív példa a kérdőív témájához</summary><p>'+html8(event)+' „'+html8(thought)+'” '+html8(feeling)+' '+html8(response)+' '+html8(effect)+'</p><p><strong>Másik lehetőség</strong> · '+html8(other)+'</p></details><small>Elméleti háttér · '+html8(sources8[src][0])+' · saját példa, nem személyes következtetés</small></aside>'
}
export function depth8(id,key){
 const slug=id+'.'+key
 if(!Object.hasOwn(fieldScenes,slug))return ''
 const [src,event,thought,feeling,response,effect,other,focus]=casesFor8(id,key)
 const specific=!!schemaCases8[slug]
 const title=specific?scaleLabels[id][key]:catalog[id].n
 const jump='work8/'+id+'/'+key
 const excerpt=concepts8.map(([k,name],i)=>k===src?list8('concept8/'+i,name):'').filter(Boolean).slice(0,4).join('')
 return '<section class="study8"><small>PSZICHOLÓGIAI HÁTTÉR · '+html8(title)+'</small><h3>Mit érdemes különválasztani?</h3><p>'+html8(focus)+'</p>'+
 (id==='ysq'?'<p>A hivatkozott sémamodell 18 sémát ír le. Ez a kérdőív a társas nemkívánatosságot külön kezeli, így 19 skálát mutat.</p>':'')+
 '<p>'+html8(essays10[slug])+'</p>'+list8('chapter9/'+id+'/'+key,'Részletes fejezet · 15 rész')+
 '<p class="question8">'+html8(questionsFor8(id,key))+'</p>'+
 (id==='ysq'?contrast81(key):'')+
 '<details class="walk8"><summary>Élethelyzet lépésről lépésre</summary><p>Fiktív példa '+(specific?'ehhez a skálához':'a teljes kérdőív témájához')+'. Nyisd le a pontokat a saját kérdéseidhez.</p><ol class="flow8">'+[event,thought,feeling,response,effect,other].map((v,i)=>'<li><details><summary><b>'+stages8[i]+'</b><span>'+html8(v)+'</span></summary><p>'+guide8[i]+'</p></details></li>').join('')+'</ol><p>Ha a következményt az eredeti gondolat bizonyítékának tekintjük, a kör újraindulhat. Az utolsó pont egy lehetséges elágazás.</p></details>'+
 (slug==='ysq.ed'?'<details class="walk8"><summary>Munkahelyi példa · amikor a tanács kevés</summary><p>Egy nehéz ügyfélhívás után a vezetőd csak a megoldási időre kérdez rá. Megfordulhat benned, hogy senkit sem érdekel, mennyire megterhelő volt. Röviden válaszolsz, majd egyedül viszed tovább a következő ügyet. A vezetőd közben azt hiheti, hogy már túl vagy rajta.</p><p>Lehetséges kérés: „A számokat elküldöm. Előtte lenne tíz perced átbeszélni, hogyan érintett a hívás?” Ha a vezető nem elérhető, másik kolléga vagy előre egyeztetett megbeszélés is szóba jöhet.</p><p>Más kérdés, hogy előre számítasz-e a támogatás hiányára, és hogy a környezeted valóban biztosítja-e. A kettő egyszerre is igaz lehet.</p></details>':'')+
 '<details class="walk8"><summary>Többféle nézőpont</summary><p>Válassz egy kérdést, amely most illik a helyzetedhez. Ezek gondolkodási keretek, nem bizonyítékok arra, hogy mi okozta a tapasztalatodat.</p>'+perspectives8(src)+'</details>'+
 '<details class="walk8"><summary>Fogalmak, forrás és korlátok</summary>'+excerpt+ref8(src)+(id==='smi'?ref8('smi'):'')+'<p>'+html8(catalog[id].ver)+'</p><p>'+html8(catalog[id].limit)+'</p><p>A hivatkozás a témához ad hátteret. A példák és a kérdések saját szerkesztésűek. A magyar változat független szaklektorálása nyitott.</p></details>'+
 '<div class="tools">'+list8(jump,'Saját helyzetem feldolgozása →')+list8('lexicon','Enciklopédia')+'</div></section>'
}
const fold8=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
export function index8(){
 return [
 ...concepts8.map(([src,title,desc,q],i)=>['Fogalom',title,desc,'concept8/'+i,src,q]),
 ...Object.entries(cases8).map(([id,[src,,,,,,,focus]])=>['Kérdőív',catalog[id].title,focus,'read/'+id,src,catalog[id].what]),
 ...Object.entries(fieldScenes).map(([slug,scene])=>{const [id,key]=slug.split('.');return ['Skála',scaleLabels[id][key]+' · '+catalog[id].n,questionsFor8(id,key),'read/'+id+'/'+key,casesFor8(id,key)[0],scene[0]]})]
}
export function content8({main,view,id,key,state,save}){
 const top='<div class="tabs50">'+list8('library','Tudástár')+list8('lexicon','Enciklopédia')+list8('sources8','Szakirodalom')+list8('journal6','Idővonal')+'</div>'
 const q=s=>main.querySelector(s)
 if(view==='sources8'){
  main.innerHTML=top+'<section class="pane"><h1>Szakirodalmi háttér</h1><p>A forrás típusa megmutatja, milyen kérdésben használható. Egy modell a fogalmakat rendezi, a mérőeszköz-vizsgálat egy adott változatot és mintát ír le. Az áttekintések eredményeiből nem vezethető le egy ember története.</p><p>Az önreflexiós példák saját szövegek. A forráslista nem igazolja a fordítások érvényességét vagy a felhasználási jogokat. Független lektorálás még nem történt.</p>'+Object.keys(sources8).map(ref8).join('')+'</section>';return
 }
 if(view==='concept8'&&/^\d+$/.test(id)&&concepts8[+id]){
  const [src,title,desc,question]=concepts8[+id]
  const related=Object.entries(cases8).filter(([,v])=>v[0]===src).map(([k])=>list8('read/'+k,catalog[k].n)).join('')
  main.innerHTML=top+'<article class="pane"><small>FOGALOM · '+html8(sources8[src][1])+'</small><h1>'+html8(title)+'</h1><p>'+html8(desc)+'</p><blockquote class="question8">'+html8(question)+'</blockquote>'+ref8(src)+'<p>A kérdés saját önreflexiós példa. Független szaklektorálás még nem történt.</p><h3>Tovább olvasnék</h3>'+related+concepts8.map(([s,t],i)=>s===src&&i!==+id?list8('concept8/'+i,t):'').join('')+'</article>';return
 }
 if(view==='work8'&&Object.hasOwn(fieldScenes,id+'.'+key)){
  const title=scaleLabels[id][key]+' · '+catalog[id].n
  main.innerHTML=top+'<section class="pane"><small>SAJÁT HELYZET · '+html8(title)+'</small><h1>Hol változhat a történet?</h1><p>'+html8(questionsFor8(id,key))+'</p><p>Válassz egy hétköznapi, elviselhető helyzetet. Bármelyik lépést kihagyhatod. Mentésig a szöveg csak itt látszik, az oldal elhagyásakor elvész.</p><form id="work8">'+guide8.map((t,i)=>'<label class="workRow8"><b>'+(i+1)+' · '+stages8[i]+'</b>'+t+'<textarea rows="2" maxlength="800" name="step'+i+'"></textarea></label>').join('')+'<button class="btn">Mentés a saját naplóba</button><p role="status"></p></form>'+list8('read/'+id+'/'+key,'Vissza az értelmezéshez')+'</section>'
  q('#work8').onsubmit=e=>{
   e.preventDefault()
   const lines=[...main.querySelectorAll('textarea')].map((box,i)=>box.value.trim()?stages8[i]+' · '+box.value.trim():'').filter(Boolean)
   if(!lines.length){q('#work8 [role=status]').textContent='Írj legalább egy választ a mentéshez.';return}
   state.notes.unshift({id,time:Date.now(),text:title+'\n'+lines.join('\n\n')});save();location.hash='journal6'
  };return
 }
 const list=index8()
 main.innerHTML=top+'<section class="pane"><small>PSYCHE / 08</small><h1>Pszichológiai enciklopédia</h1><p>'+concepts8.length+' fogalom, '+Object.keys(cases8).length+' kérdőív és '+Object.keys(fieldScenes).length+' skála. Kitöltés nélkül is olvasható.</p><div class="search8"><label>Keresés<input type="search" placeholder="pl. megküzdés, bizalom, YSQ"></label><label>Típus<select><option value="">Mindegyik</option><option value="Fogalom">Fogalom</option><option value="Kérdőív">Kérdőív</option><option value="Skála">Skála</option></select></label></div><p role="status" id="count8"></p><div id="hits8" class="grid"></div><button id="more8">További találatok</button></section>'
 let limit=24
 function render(){
  const terms=fold8(q('input').value).split(/\s+/).filter(Boolean),type=q('select').value
  const hits=list.filter(r=>(!type||type===r[0])&&terms.every(t=>fold8(r.join(' ')).includes(t)))
  q('#count8').textContent=hits.length+' találat · '+Math.min(hits.length,limit)+' megjelenítve'
  q('#hits8').innerHTML=hits.slice(0,limit).map(([kind,title,desc,path])=>'<a class="card" href="#'+path+'"><small>'+kind+' ↗</small><h3>'+html8(title)+'</h3><p>'+html8(desc)+'</p></a>').join('')||'<p>Próbálj rövidebb kifejezést vagy másik típust.</p>'
  q('#more8').hidden=limit>=hits.length
 }
 q('input').oninput=q('select').onchange=()=>{limit=24;render()};q('#more8').onclick=()=>{limit+=24;render()};render()
}
 
 
