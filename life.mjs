import {stateView} from './src/ui/states.mjs'
import {dlg} from './src/core/i18n.mjs'
export function rangeDays(log,first,last){
 return Object.entries(log).filter(([k])=>k.startsWith('day-')&&k.slice(4)>=first&&k.slice(4)<=last)
}
export function connection(rows,a,b){
 if(rows.length<14||a===b)return null
 const avg=averages(rows)
 let xy=0,xx=0,yy=0
 for(const [,r] of rows){
  const x=r.values[a]-avg[a],y=r.values[b]-avg[b]
  xy+=x*y;xx+=x*x;yy+=y*y
 }
 return xx&&yy?xy/Math.sqrt(xx*yy):null
}
export const dayLabels=['Hangulat','Energia','Stressz','Alvásminőség','Motiváció','Koncentráció','Kapcsolódás']
export const wheelLabels=['Egészség','Kapcsolatok','Munka','Pihenés','Tanulás','Pénzügyek','Otthon','Öröm']
export const exercises=[
 ['Értékkártyák','Válassz három számodra fontos értéket. Melyiket képviselte a legutóbbi döntésed?', 'Szabadság|Biztonság|Család|Kíváncsiság|Őszinteség|Egyensúly|Alkotás|Hűség|Igazságosság|Kaland|Tanulás|Gondoskodás'],
 ['Érzelemkerék','Mi váltotta ki a kiválasztott érzéseket? Hol vetted észre őket először?', 'Öröm|Bizalom|Félelem|Meglepetés|Szomorúság|Undor|Harag|Várakozás'],
 ['Döntési konfliktus','Írd le a két lehetőséget. Mit nyernél velük, miről mondanál le, és melyik döntést könnyebb visszavonni?'],
 ['Belső kritikus','Milyen mondatot ismételgetsz magadban? Hogyan fogalmaznád át egy barátodnak?'],
 ['Energiamérleg','Mi töltött fel ma? Mi merített ki? Miből szeretnél holnap tíz perccel többet?'],
 ['Kapcsolati háló','Kitől tudsz segítséget kérni, és kinek tudsz adni? Használhatsz kezdőbetűket.'],
 ['Komfortzóna','Milyen biztonságos, apró újdonságot próbálnál ki? Mikor állnál meg?'],
 ['Fordulópont','Mi változott az adott napon? Mit tanultál ebből, amit most is használsz?'],
 ['Ideális hét','Miben különbözik egy ideális hét a mostanitól? Válassz egy megvalósítható változást.'],
 ['Személyes határok','Milyen kérésre mondanál most nemet? Írd le egy tiszteletteljes mondatban.'],
 ['Szokástérkép','Mi történt közvetlenül egy megszokott cselekvés előtt és utána? Mit próbálnál ki helyette?'],
 ['Pénzügyi döntés','Mi volt a legutóbbi vásárlásod célja? Mi befolyásolt az időzítésben?'],
 ['Digitális figyelem','Mikor nyitod meg automatikusan a telefonodat? Milyen értesítést nélkülöznél?'],
 ['Tanulási napló','Mit értettél meg ma? Milyen példán tudnád elmagyarázni?'],
 ['Munka és magánélet','Mi jelezte a munkanap végét? Milyen lezáró szokást próbálnál ki?'],
 ['Támogatás','Mi segítene a legtöbbet ezen a héten? Írj meg egy kérést saját használatra.'],
 ['Hála','Mi az az apróság, aminek ma örültél? Miért volt fontos?'],
 ['Bátorság','Mikor tettél meg valamit a bizonytalanságod ellenére? Mi könnyítette meg?'],
 ['Megküzdés','Mi tartozik most a befolyásod alá? Mi az első lépés, amit szívesen megtennél?'],
 ['Saját kérdéssor','Adj meg soronként egy saját kérdést, legfeljebb tízet. A válaszok a saját megfigyeléseidet szolgálják.']
]
export function localDay(t=new Date()){
 const d=new Date(t);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)
}
export function pastDay(n){const d=new Date();d.setDate(d.getDate()-n);return localDay(d)}
export function surveyRows(log={},days=30){
 return Object.entries(log).filter(([k])=>k.startsWith('day-')&&k.slice(4)>=pastDay(days-1)&&k.slice(4)<=localDay()).sort(([a],[b])=>a.localeCompare(b))
}
export function averages(rows){
 return dayLabels.map((_,i)=>rows.length?rows.reduce((a,[,x])=>a+x.values[i],0)/rows.length:null)
}
export function lifeViews({state,main,$,esc,fmt,save,stamp,notice,art}){
 state.log??={}
 const log=state.log
 const dateInput=(date)=>`<label>Nap<input type="date" min="1900-01-01" max="${localDay()}" id="logDate" value="${date}"></label>`
 function logPage(mode,raw){
  const wheel=mode==='wheel',labels=wheel?wheelLabels:dayLabels
  const date=/^\d{4}-\d\d-\d\d$/.test(raw)&&raw<=localDay()&&raw>='1900-01-01'&&Number.isFinite(Date.parse(raw))?raw:localDay()
  const key=mode+'-'+date,old=log[key],values=old?.values.slice()||labels.map(()=>5)
  main.innerHTML=`<div class="row"><h1>${wheel?'Életkerék':'Hogy vagy ma?'}</h1>${dateInput(date)}</div>
  <div class="hubGrid"><section class="pane"><p>0 · ${wheel?'egyáltalán nem vagyok elégedett':'nagyon alacsony'} &nbsp; 10 · ${wheel?'teljesen elégedett vagyok':'nagyon magas'}</p>
  ${labels.map((l,i)=>`<label class="meter">${l}<input data-meter="${i}" type="range" min="0" max="10" value="${values[i]}"><output>${values[i]}</output></label>`).join('')}
  <label>Rövid megjegyzés<textarea maxlength="1500" id="logText">${esc(old?.text)}</textarea></label>
  <div class="tools"><button id="keep" class="btn">${old?'Módosítás mentése':'Mentés'}</button>${old?'<button id="forget">Törlés</button>':''}<a href="#timeline" class="tag">Idővonal →</a></div><p role="status" id="kept"></p></section>
  <section class="pane"><div id="dayPicture"></div><p>${wheel?'Válassz egy területet, ahol egy apró változás is számítana.':'A magas stresszérték nagyobb megélt stresszt jelez. A skálák saját megfigyelésre szolgálnak.'}</p>
  <a class="tag" href="#${wheel?'exercise/8':'wheel'}">${wheel?'Ideális hét gyakorlat':'Életkerék'} →</a>
  ${wheel?Object.keys(log).filter(k=>k.startsWith('wheel-')).sort().reverse().map(k=>`<a class="hubLine" href="#wheel/${k.slice(6)}">${k.slice(6)} · Korábbi életkerék</a>`).join(''):summary(7)}</section></div>`
  function draw(){
   $('#dayPicture').innerHTML=wheel?`<svg class="spider" viewBox="-145 -145 290 290" role="img" aria-label="Elégedettség nyolc életterületen">${values.map((v,i)=>{
    const a=i*Math.PI/4,b=a+Math.PI/4-.028,r=v*10
    return `<path fill="hsl(${164+i*15} 42% 46%)" d="M0 0 L${r*Math.cos(a)} ${r*Math.sin(a)} A${r} ${r} 0 0 1 ${r*Math.cos(b)} ${r*Math.sin(b)}Z"/><text x="${114*Math.cos(a+.38)}" y="${114*Math.sin(a+.38)}" text-anchor="middle" fill="currentColor" font-size="9">${labels[i]}</text>`
   }).join('')}${[25,50,75,100].map(r=>'<circle r="'+r+'" fill="none" stroke="currentColor" opacity=".22"/>').join('')}</svg>`:art(4)
  }
  draw()
  main.querySelectorAll('[data-meter]').forEach(el=>el.oninput=()=>{values[+el.dataset.meter]=+el.value;el.nextElementSibling.value=el.value;draw()})
  $('#logDate').onchange=e=>{if(e.target.value&&e.target.validity.valid)location.hash=mode+'/'+e.target.value}
  $('#keep').onclick=async()=>{log[key]={values:values.slice(),time:Date.now(),text:$('#logText').value};const ok=await save();if(!$('#kept'))return;logPage(mode,date);$('#kept').textContent=ok?'Mentve · '+date:'Ebben a munkamenetben elérhető.'}
  if(old)$('#forget').onclick=()=>{if(confirm(dlg('Törlöd ezt a napot?'))){delete log[key];save();logPage(mode,date)}}
 }
 function summary(n){
  const rows=surveyRows(log,n),avg=averages(rows)
  return `<h3>${n} nap · ${rows.length} bejegyzés</h3>${rows.length?dayLabels.map((l,i)=>`<div class="meter">${l}<meter min="0" max="10" value="${avg[i]}"></meter><b>${fmt(avg[i])}</b></div>`).join('')+'<small>Átlagok csak a rögzített napokból, 0–10 között.</small>':'<p>Még nincs bejegyzés ebben az időszakban.</p>'}`
 }
 function periods(){
  const dates=[pastDay(13),pastDay(7),pastDay(6),localDay()]
  main.innerHTML=`<h1>Időszakok összevetése</h1><p>A napi állapotok átlagai. A hiányzó napokat kihagyjuk. A különbség a második időszak átlaga mínusz az elsőé.</p>
  <div class="hubGrid">${['Első','Második'].map((l,i)=>`<section class="pane"><h3>${l} időszak</h3><div class="tools">${['Kezdet','Vége'].map((n,j)=>`<label>${n}<input data-period="${2*i+j}" type="date" max="${localDay()}" value="${dates[2*i+j]}"></label>`).join('')}</div></section>`).join('')}</div>
  <div id="periodTable" class="pane sp" aria-live="polite"></div>
  <section class="pane sp"><h3>Együttjárás · utolsó 30 nap</h3><p>Legalább 14 közös nap és mindkét mutatónál változó érték kell. Az együttjárásból nem következik oksági kapcsolat.</p><div class="tools">${[0,1].map((j)=>`<select id="corr${j}" aria-label="${j+1}. mutató">${dayLabels.map((n,i)=>`<option value="${i}" ${i===(j?3:1)?'selected':''}>${n}</option>`).join('')}</select>`).join('')}</div><p id="assoc" role="status"></p></section>
  <div class="tools"><button id="periodPrint">PDF / nyomtatás</button><a href="#timeline">Idővonal →</a></div>`
  function draw(){
   const [a,b,c,d]=dates
   if(!dates.every(Boolean)||a>b||c>d||b>localDay()||d>localDay()){$('#periodTable').textContent='Ellenőrizd az időszakok kezdetét és végét.';return}
   const x=rangeDays(log,a,b),y=rangeDays(log,c,d),u=averages(x),v=averages(y)
   $('#periodTable').innerHTML=`<p>${a} – ${b} · ${x.length} nap<br>${c} – ${d} · ${y.length} nap</p>${a<=d&&c<=b?'<p>Az időszakok átfedik egymást.</p>':''}${x.length&&y.length?dayLabels.map((n,i)=>`<div class="hubLine"><span>${n}</span><b>${fmt(u[i])} → ${fmt(v[i])} (${fmt(v[i]-u[i])})</b></div>`).join(''):'Mindkét időszakra kell bejegyzés.'}`
  }
  function corr(){
   const rows=surveyRows(log),a=+$('#corr0').value,b=+$('#corr1').value,v=connection(rows,a,b)
   $('#assoc').textContent=dayLabels[a]+' és '+dayLabels[b]+' · '+rows.length+' nap · '+(v==null?'Nincs értelmezhető összevetés.':'Pearson-féle korreláció '+fmt(v)+' (−1 és +1 között).')
  }
  main.querySelectorAll('[data-period]').forEach(x=>x.onchange=()=>{dates[+x.dataset.period]=x.value;draw()})
  $('#corr0').onchange=$('#corr1').onchange=corr
  $('#periodPrint').onclick=()=>window.print();draw();corr()
 }
 function timelinePage(){
  main.innerHTML=`<h1>Saját idővonal</h1><div class="tools"><a class="btn" href="#day">Napi állapot</a><a href="#wheel">Életkerék</a><a href="#exercise/7">Életesemény</a><a href="#periods">Időszakok összevetése</a><a href="#month">Havi összegzés</a><button id="printLog">Összesítés PDF-be</button></div>
  <div class="hubGrid"><section class="pane">${summary(7)}</section><section class="pane">${summary(30)}</section></div>
  <section class="pane sp"><h3>Az elmúlt 28 nap</h3><select aria-label="Hőtérkép mutatója" id="heatSelect">${dayLabels.map((l,i)=>'<option value="'+i+'">'+l+'</option>').join('')}</select><div id="heat"></div><small>Balról jobbra halad az idő. A gondolatjel hiányzó napot jelöl.</small></section>
  <div class="screen"><h2>Események</h2><input id="findLog" type="search" placeholder="Keresés szó vagy #címke szerint" aria-label="Keresés az idővonalon"><div id="events"></div></div>`
  $('#printLog').onclick=()=>window.print()
  const draw=()=>$('#heat').innerHTML=Array.from({length:28},(_,i)=>{
   const date=pastDay(27-i),v=log['day-'+date]?.values[+$('#heatSelect').value]
   return `<a href="#day/${date}" style="background:rgba(38,155,140,${v==null?0:.1+.055*v})"><small>${date.slice(5)}</small><b>${v??'–'}</b></a>`
  }).join('')
  $('#heatSelect').onchange=draw;draw()
  const items=[...Object.entries(log).filter(([k])=>!k.startsWith("custom-")&&!k.startsWith("checkin-")&&!k.startsWith("route-")).map(([k,x])=>{
   const [type,id]=k.split('-'),date=k.slice(type.length+1),isEx=type==='exercise'
   return [isEx?x.time:new Date(date+'T12:00:00').getTime(),isEx?exercises[+id]?.[0]:type==='wheel'?'Életkerék':'Napi állapot',x.text,isEx?'exercise/'+id:type+'/'+date]
  }),...state.notes.map(n=>[n.time,'Napló',n.text,'notes']),...state.history.map(r=>[r.time,'Mérés',r.h||r.id,'result/'+r.time]),...state.goals.map(g=>[g.time,'Cél',g.text,'profile/'+g.id])].sort((a,b)=>b[0]-a[0])
  const filter=()=>$('#events').innerHTML=items.filter(x=>x.join(' ').toLowerCase().includes($('#findLog').value.toLowerCase())).map(([t,n,txt,url])=>`<a class="hubLine" href="#${esc(url)}"><span><small>${stamp(t)} · ${esc(n)}</small><br>${esc(txt.slice(0,180))}</span>↗</a>`).join('')||stateView(items.length?'match':'timeline')
  $('#findLog').oninput=filter;filter()
 }
 function exercise(raw){
  if(!/^(?:[0-9]|1[0-9])$/.test(raw)){
   main.innerHTML='<h1>Önismereti műhely</h1><p>20 saját gyakorlat, pontozás nélkül. Válassz egy számodra érdekes témát.</p><div class="grid">'+exercises.map(([n,q],i)=>`<a class="card" href="#exercise/${i}">${art(i)}<h3>${n}</h3><p>${q}</p></a>`).join('')+'</div>';return
  }
  const i=+raw,[name,prompt,list]=exercises[i],prefix='exercise-'+i+'-',custom=i===19
  const entries=Object.entries(log).filter(([k])=>k.startsWith(prefix)).sort((a,b)=>b[1].time-a[1].time)
  const options=list?.split('|')||[]
  main.innerHTML=`<a href="#exercise" class="tag">← Műhely</a><h1>${name}</h1><div class="hubGrid"><section class="pane"><p>${prompt}</p>
   ${list?`<div class="${i===1?'feel':'tools'}">${options.map((l,j)=>`<label style="--t:${j*43}"><input type="checkbox" value="${j}">${l}</label>`).join('')}</div>`:''}
   ${custom?'<textarea id="qs" maxlength="800" aria-label="Kérdések"></textarea><button id="generate">Kérdéssor indítása</button><div id="own"></div>':''}
   <label>Feljegyzés<textarea id="reflection" maxlength="2000" placeholder="Saját megfigyelés, #címke"></textarea></label>
   ${i===7?dateInput(localDay()):''}<button class="btn" id="record">Rögzítés</button><p role="status" id="feedback"></p></section>
   <section class="pane">${art(i)}<h3>Korábbi bejegyzések</h3>${entries.map(([key,x])=>`<details><summary>${stamp(x.time)}</summary><p class="note">${esc(x.text)}</p><button data-forget="${key}">Törlés</button></details>`).join('')||'Az első bejegyzésed itt jelenik meg.'}</section></div>`
  if(custom){
   $('#generate').onclick=()=>$('#own').innerHTML=$('#qs').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,10).map(q=>`<label>${esc(q)}<input maxlength="400" data-q="${esc(q)}"></label>`).join('')
  }
  $('#record').onclick=()=>{
   const selected=[...main.querySelectorAll('input:checked')].map(e=>options[+e.value])
   if(i===0&&selected.length!==3){$('#feedback').textContent='Pontosan három értéket jelölj meg.';return}
   const answers=[...main.querySelectorAll('[data-q]')].map(e=>e.dataset.q+' — '+e.value)
   if(custom&&!answers.length){$('#feedback').textContent='Előbb indítsd el a kérdéssort.';return}
   const text=[selected.join(', '),...answers,$('#reflection').value].filter(Boolean).join('\n').trim()
   if(!text){$('#feedback').textContent='Írj legalább egy gondolatot.';return}
   if(i===7&&(!$('#logDate').validity.valid||!$('#logDate').value))return
   log[prefix+Date.now()]={time:i===7?new Date($('#logDate').value+'T12:00:00').getTime():Date.now(),values:[],text}
   save();exercise(raw)
  }
  main.querySelectorAll('[data-forget]').forEach(b=>b.onclick=()=>{if(confirm(dlg('Törlöd a feljegyzést?'))){delete log[b.dataset.forget];save();exercise(raw)}})
 }
 return {exercise,logPage,timelinePage,periods}
}
