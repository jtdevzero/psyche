// 10.65 · 14 napos „hol kezdjem” útvonal: napi apró lépések, haladás-követés. Lusta modul (globalThis.psycheUse.routeView), induláskor nem töltődik.
// Tárolás: a meglévő `state.log` objektum egy új, opcionális kulcsa: `route-ÉÉÉÉ-HH-NN` (a kezdőnap), text = útvonal-azonosító ('start'),
// values = 14 elem (0 = még nincs kész, 1 = kész). Pontszám, sorozat és szint nincs; a kimaradt nap nem büntetés, bármikor pótolható.
// Nem diagnózis és nem kúra: az útvonal ismerkedés a platformmal, a szöveg ezt kimondja.
import {esc} from '../core/format.mjs'
import {dlg} from '../core/i18n.mjs'
import {catalog} from '../../catalog.mjs'
import {cleanMeta66} from '../../backup.mjs'
// 10.96 · adaptív programkezelés: a bejegyzés opcionális `meta` mezője (szünet, napi cél, gyakorlat, időkeret, reflexió; lásd backup.mjs). A kulcs és a values változatlan.
export const ROUTE_LEN66=14
export const ROUTE_ID66='start'
// [cím, leírás, hash, gomb felirata]
export const ROUTE_DAYS66=[
 ['Három csúszka','Jelöld meg a hangulatodat, az energiádat és az alvásodat. Tíz másodperc az egész, és nincs rossz válasz.','checkin','Check-in kitöltése'],
 ['Egy rövid állapotkép','A WHO-5 öt kérdés, kb. egy perc. Arról szól, hogyan telt az elmúlt két hét; nem diagnózis, csak kiindulópont, amihez a végén viszonyíthatsz.','info/who5','WHO-5 megnyitása'],
 ['Egy mondat a mai napról','Írj egyetlen mondatot: mi volt ma a legnehezebb, és mi a legkönnyebb pillanat? Nem kell szépen fogalmazni.','notes','Napló megnyitása'],
 ['Napi állapot','Hét rövid csúszka a mai napodról. Ha tegnap kimaradt, nem baj, a mai nap önmagában is számít.','day','Napi állapot'],
 ['A terhelés képe','A PSS arról kérdez, mennyire érezted kontrollálhatatlannak az elmúlt hónapot. A pontszám nem ítélet, csak irány, amit a következő napokban érdemes szem előtt tartani.','info/pss','PSS megnyitása'],
 ['Pihenőnap','Ma nincs külön feladat. Ha van kedved, egy check-in elég; ha nincs, jelöld késznek, és pihenj.','checkin','Check-in, ha kedved van'],
 ['Visszanézés','Nézd meg az idővonalat: mit vettél észre az első héten? Melyik napok voltak könnyebbek, és mi volt bennük közös?','timeline','Idővonal megnyitása'],
 ['Energiamérleg','Mi töltött fel ma, és mi merített ki? Miből szeretnél holnap tíz perccel többet?','exercise/4','Gyakorlat megnyitása'],
 ['A személyiség fő dimenziói','A Big Five hosszabb mérés, ezért érdemes nyugodt órára hagyni. Keretet ad ahhoz, hogyan olvasd a többi eredményt.','info/bf','Big Five megnyitása'],
 ['Egy rövid fejezet','Válassz az Olvasóban egy fejezetet, ami felkeltette az érdeklődésedet, és olvasd el az elejét. Nem kell végigmenned rajta.','library10','Olvasó megnyitása'],
 ['Életkerék','Nyolc életterület, saját értékelés. Azt mutatja, hol érzed most a legnagyobb hiányt vagy a legtöbb örömöt, nem azt, hogy mennyit „érsz”.','wheel','Életkerék megnyitása'],
 ['Egy apró cél','Tűzz ki egy kicsi, ellenőrizhető célt, és add meg a határidejét. Inkább legyen szerény, mint túl nagy.','profile','Cél kitűzése'],
 ['Az eddigi térkép','Nézd át a Profilomat: mit mutatnak az eddigi mérések, és mi az, ami meglepett? A mintázatok feltételes magyarázatok, nem ítéletek.','portrait','Profilom megnyitása'],
 ['Zárás és újramérés','Ha szeretnéd, töltsd ki újra a WHO-5-öt, és nézd meg a két mérést egymás mellett. Két hét után egy újramérés nem bizonyítja, hogy a gyakorlatok okozták a változást, hiszen sok minden alakítja a hangulatot. Arra jó, hogy lásd, mi változott, és erről mit gondolsz.','compare/who5','Mérések összevetése']
]
// 10.90 · 7 és 30 napos változat. Nincs új szakmai tartalom: a 7 napos a 14 napos útvonal hét lépéséből áll, a 30 napos a 14 napos lépéseit
// ismétli és egészíti ki heti visszanézéssel. A szövegek szerkesztett átvételek (szakmai átnézésre várnak); a szabályok ugyanazok: nincs pontszám, sorozat, büntetés.
const D=ROUTE_DAYS66
const WEEK_LOOK=n=>['Visszanézés','Nézd meg az idővonalat: mit vettél észre '+n+'? Melyik napok voltak könnyebbek, és mi volt bennük közös?','timeline','Idővonal megnyitása']
export const ROUTE_DAYS7=[D[0],D[1],D[2],D[3],D[7],WEEK_LOOK('a héten'),D[11]]
export const ROUTE_DAYS30=[...D.slice(0,13),
 ['Zárás és újramérés (két hét)',D[13][1],D[13][2],D[13][3]],
 D[5],D[2],D[3],D[7],D[9],D[5],WEEK_LOOK('a harmadik héten'),D[0],D[2],D[3],
 ['Életkerék újra',D[10][1],D[10][2],D[10][3]],D[5],D[12],
 ['A cél áttekintése','Nézd meg az eddigi célodat: haladtál-e vele? Ha kell, módosítsd vagy válts egy kisebbre. Nem kell, hogy sikerüljön, a megfigyelés is számít.','profile','Célok megnyitása'],D[5],
 ['Zárás és újramérés','Ha szeretnéd, töltsd ki újra a WHO-5-öt, és nézd meg a mérést az elsővel egymás mellett. Egy hónap után egy újramérés nem bizonyítja, hogy a gyakorlatok okozták a változást, hiszen sok minden alakítja a hangulatot. Arra jó, hogy lásd, mi változott, és erről mit gondolsz.','compare/who5','Mérések összevetése']]
export const ROUTES66={7:{id:'start7',days:ROUTE_DAYS7,name:'7 napos',word:'hét'},14:{id:ROUTE_ID66,days:ROUTE_DAYS66,name:'14 napos',word:'tizennégy'},30:{id:'start30',days:ROUTE_DAYS30,name:'30 napos',word:'harminc'}}
// Helyi naptári nap ÉÉÉÉ-HH-NN alakban
export const dayStr66=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const dayNum66=k=>{const [y,m,d]=k.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/86400000)}
// 10.90 · J6: a 14 napos kulcs a régi alakú (`route-ÉÉÉÉ-HH-NN`), a 7 és 30 napos hossz-utótagot kap (`-7`, `-30`), így az azonos napon indított, eltérő hosszú programok nem ütköznek
export const routeKey66=(day,len=ROUTE_LEN66)=>'route-'+day+(len===ROUTE_LEN66?'':'-'+len)
export const routeDay66=key=>key.slice(6,16)
// A legutóbb indított útvonal: [kulcs, bejegyzés] vagy null; csak érvényes alakú bejegyzés számít
export function activeRoute66(log={}){
 const rows=Object.entries(log).filter(([k,x])=>/^route-\d{4}-\d\d-\d\d(?:-(?:7|30))?$/.test(k)&&Array.isArray(x?.values)&&Object.hasOwn(ROUTES66,x.values.length)&&(k.length===16||k.endsWith('-'+x.values.length))).sort(([a,x],[b,y])=>b.slice(0,16).localeCompare(a.slice(0,16))||(y.time||0)-(x.time||0))
 return rows[0]||null
}
// Az összes érvényes útvonal (legutóbb használt elöl); a kulcs és a bejegyzés
export function allRoutes66(log={}){
 return Object.entries(log).filter(([k,x])=>/^route-\d{4}-\d\d-\d\d(?:-(?:7|30))?$/.test(k)&&Array.isArray(x?.values)&&Object.hasOwn(ROUTES66,x.values.length)&&(k.length===16||k.endsWith('-'+x.values.length)))
  .sort(([a,x],[b,y])=>(y.time||0)-(x.time||0)||b.localeCompare(a))
}
// Egy másik útvonal folytatása: csak az időbélyeg frissül, a jelölések változatlanok
export function selectRoute66(log,key,now=Date.now()){
 const x=log[key];if(!x||!allRoutes66({[key]:x}).length)return false
 log[key]={...x,time:now,values:x.values.slice()};return true
}
export function startRoute66(log,day=dayStr66(),now=Date.now(),len=ROUTE_LEN66){
 if(!Object.hasOwn(ROUTES66,len))len=ROUTE_LEN66
 const key=routeKey66(day,len)
 // ugyanazon a napon, azonos hosszúsággal már futó útvonalat nem írunk felül (a jelölések és a napi beállítások megmaradnak): azt választjuk ki
 if(log[key]&&allRoutes66({[key]:log[key]}).length){selectRoute66(log,key,now);return key}
 log[key]={time:now,text:ROUTES66[len].id,values:Array(len).fill(0)}
 return key
}
export function toggleDay66(log,key,i,now=Date.now()){
 const x=log[key]
 if(!x||!Number.isInteger(i)||i<0||i>=x.values.length)return false
 const values=x.values.slice();values[i]=values[i]?0:1
 log[key]={...x,time:now,values}
 return true
}
// Hányadik napnál tartasz a kezdés óta (0-tól; a 13 fölött 13): a „mai” nap jelölésére, a kimaradtakat nem számolja le
// A meta szerint: szünet alatt a számolás a szünet kezdőnapjánál áll, a korábbi szünetek napjai kimaradnak (a kimaradt nap nem büntetés)
export const passed66=(key,today=dayStr66(),meta)=>{
 const end=meta?.paused&&dayNum66(meta.paused)<dayNum66(today)?meta.paused:today
 return Math.max(0,dayNum66(end)-dayNum66(routeDay66(key))-(meta?.skip||0))
}
export const elapsed66=(key,today=dayStr66(),len=ROUTE_LEN66,meta)=>Math.min(len-1,passed66(key,today,meta))
// A következő teendő: a mai napig esedékes legkorábbi nem kész nap, ha nincs, az első nem kész nap; kész útvonalnál null
export function nextDay66(x,elapsed){
 const open=x.values.map((v,i)=>v?-1:i).filter(i=>i>=0)
 return open.find(i=>i<=elapsed)??open[0]??null
}
// Szüneteltetés: a program nem számol le „elmaradt” napot; a folytatás onnan megy tovább. Más adatot nem érint.
export function pauseRoute66(log,key,today=dayStr66(),now=Date.now()){
 const x=log[key];if(!x||!allRoutes66({[key]:x}).length||x.meta?.paused||x.values.every(Boolean))return false
 log[key]={...x,time:now,meta:cleanMeta66({...x.meta,paused:today},x.values.length)};return true
}
export function resumeRoute66(log,key,today=dayStr66(),now=Date.now()){
 const x=log[key];if(!x||!x.meta?.paused)return false
 const {paused,skip=0,...rest}=x.meta,gap=Math.max(0,dayNum66(today)-dayNum66(paused))
 const meta=cleanMeta66({...rest,skip:skip+gap},x.values.length);const y={...x,time:now};delete y.meta
 log[key]=meta?{...y,meta}:y;return true
}
// Egy útvonal végleges törlése: csak ez a kulcs, más bejegyzés nem változik
export function deleteRoute66(log,key){
 if(!log||!Object.hasOwn(log,key)||!allRoutes66({[key]:log[key]}).length)return false
 delete log[key];return true
}
// Napi beállítás: cél, gyakorlat, időkeret, opcionális reflexió az adott napra (üres érték törli); a jelölések és a kulcs nem változnak
export function setDaily66(log,key,{goal,practice,min,day,refl}={},now=Date.now()){
 const x=log[key];if(!x||!allRoutes66({[key]:x}).length)return false
 const m={...x.meta},put=(k,v)=>{if(v==null||v==='')delete m[k];else m[k]=v}
 if(goal!==undefined)put('goal',String(goal).trim().slice(0,200))
 if(practice!==undefined)put('practice',String(practice).trim().slice(0,200))
 if(min!==undefined){const n=Math.round(+min);put('min',Number.isFinite(n)&&n>=1&&n<=600?n:null)}
 if(refl!==undefined&&Number.isInteger(day)&&day>=0&&day<x.values.length){
  const r={...m.refl},t=String(refl).trim().slice(0,1000)
  if(t)r[day]=t;else delete r[day]
  if(Object.keys(r).length)m.refl=r;else delete m.refl
 }
 const meta=cleanMeta66(m,x.values.length),y={...x,time:now};delete y.meta
 log[key]=meta?{...y,meta}:y;return true
}
// Egy útvonal exportja önálló mentésfájlként (a meglévő mentésformátum, csak ez az egy bejegyzés); az import visszaolvassa, a kész napok egyesülnek
export function exportRoute66(log,key){
 const x=log?.[key];if(!x||!allRoutes66({[key]:x}).length)return null
 return {version:1,drafts:{},history:[],notes:[],favorites:[],goals:[],log:{[key]:{...x,values:x.values.slice()}}}
}
function otherHtml66(log,activeKey){
 const others=allRoutes66(log).filter(([k])=>k!==activeKey)
 const starts=[7,14,30].map(n=>`<button type="button" class="rt66-new" data-len="${n}">${n} napos · új, ma</button>`).join('')
 return `<section class="rt66-others"><h2>Más útvonalak</h2>${others.length?'<ul>'+others.map(([k,x])=>`<li>${esc(routeDay66(k))} · ${x.values.length} napos · ${x.values.filter(Boolean).length} / ${x.values.length} kész <button type="button" class="rt66-pick" data-key="${esc(k)}">Folytatom</button></li>`).join('')+'</ul>':'<p>Több útvonal egymás mellett is futhat, a jelölések külön tárolódnak. Új útvonal nem törli a régit.</p>'}<div class="tools">${starts}</div></section>`
}
function planHtml66(x,R,day){
 const m=x.meta||{}
 return `<section class="rt66-plan"><h2>Napi beállítás</h2><p>Mind opcionális, üresen is hagyhatod. Csak nálad tárolódik, és a mentésbe is bekerül.</p>
 <form id="rt66plan" autocomplete="off"><label>Napi cél (rövid)<input type="text" id="rt66goal" maxlength="200" value="${esc(m.goal||'')}"></label>
 <label>Gyakorlat (válassz a lépések közül, vagy írj sajátot)<input type="text" id="rt66prac" maxlength="200" list="rt66pl" value="${esc(m.practice||'')}"></label>
 <datalist id="rt66pl">${[...new Set(R.days.map(d=>d[0]))].map(t=>`<option value="${esc(t)}"></option>`).join('')}</datalist>
 <label>Időkeret (perc)<input type="number" id="rt66min" min="1" max="600" inputmode="numeric" value="${m.min?esc(m.min):''}"></label>
 <label>Reflexió a(z) ${day+1}. naphoz (nem kötelező)<textarea id="rt66refl" rows="3" maxlength="1000">${esc(m.refl?.[day]||'')}</textarea></label>
 <input type="hidden" id="rt66rday" value="${day}">
 <div class="tools"><button type="submit" class="btn" id="rt66save">Beállítás mentése</button></div><p id="rt66msg" role="status"></p></form></section>`
}
export function routeHtml66(log,today=dayStr66()){
 const act=activeRoute66(log)
 if(!act)return `<section class="pane rt66"><span class="tag">ÚTVONAL</span><h1>Hol kezdjem?</h1>
 <p>Naponta egy apró lépés: egy-két perc, néha egy hosszabb mérés. Válassz hosszt: 7, 14 vagy 30 nap. Az útvonal ismerkedés a platformmal és önmagaddal, nem kúra és nem diagnózis.</p>
 <p>Nincs pontszám, sorozat vagy határidő. Ha kihagysz egy napot, a lépés ott marad, és bármikor pótolhatod.</p>
 <div class="tools"><button class="btn" id="rt66start7">7 napos · elindítom ma</button><button class="btn" id="rt66start">14 napos · elindítom ma</button><button class="btn" id="rt66start30">30 napos · elindítom ma</button></div>
 <p><a href="#start">Rövid útvonalak célhoz kötve →</a></p></section>`
 const [key,x]=act,LEN=x.values.length,R=ROUTES66[LEN],mt=x.meta||{},el=elapsed66(key,today,LEN,mt),next=nextDay66(x,el),done=x.values.filter(Boolean).length
 const nowDay=passed66(key,today,mt)
 return `<section class="pane rt66"><span class="tag">${R.name.toUpperCase()} ÚTVONAL · ${done} / ${LEN} KÉSZ</span><h1>Hol kezdjem?</h1>
 <p>Kezdés: ${esc(routeDay66(key))}. ${mt.paused?'A program szünetel '+esc(mt.paused)+' óta, ezalatt egy nap sem számít elmaradtnak. Ott folytatod, ahol abbahagytad: a(z) '+(el+1)+'. nap.':nowDay>=LEN?'A(z) '+R.word+' nap eltelt, de a hátralévő lépések bármikor megcsinálhatók.':'Ma a(z) '+(el+1)+'. nap.'} Ami kimaradt, nem baj: a lépés vár rád.</p>
 ${mt.paused?'<p class="rt66-paused" role="status"><b>Szüneteltetve</b></p>':''}
 <progress max="${LEN}" value="${done}" aria-label="Kész lépések"></progress>
 ${done===LEN?'<p role="status">Végigmentél az útvonalon. Nézd meg, mi változott, és mit viszel tovább a napjaidba.</p>':''}
 <ol class="rt66-list">${R.days.map(([t,d,h,b],i)=>{
  const m=/^info\/(.+)$/.exec(h),min=m&&catalog[m[1]]?.min
  return `<li class="rt66-day${x.values[i]?' rt66-done':''}${i===next?' rt66-next':''}"><div><b>${i+1}. nap · ${esc(t)}</b>${i===next?' <span class="tag">Következő</span>':''}<p>${esc(d)}</p>
  <a class="btn rt66-go" href="#${esc(h)}">${esc(b)}${min?' · kb. '+min+' perc':''} →</a></div>
  <label class="rt66-check"><input type="checkbox" data-i="${i}"${x.values[i]?' checked':''}> Kész</label></li>`}).join('')}</ol>
 ${planHtml66(x,R,next??el)}
 ${otherHtml66(log,key)}
 <div class="tools">${done<LEN?(mt.paused?'<button type="button" id="rt66resume">Folytatom</button>':'<button type="button" id="rt66pause">Szüneteltetem</button>'):''}<button type="button" id="rt66exp">Útvonal exportja (JSON)</button><button type="button" id="rt66del">Útvonal törlése</button><button id="rt66again">Újrakezdem ma</button><a href="#growth">← Fejlődés</a></div>
 <small>A kész jelölés csak nálad tárolódik, a mentésbe is bekerül. Egy újramérés nem bizonyítja, hogy az útvonal okozta a változást.</small></section>`
}
const useMod66=globalThis.psycheUse??={}
useMod66.routeView=({main,state,save})=>{
 const draw=()=>{
  main.innerHTML=routeHtml66(state.log||{})
  for(const [sel,len] of [['#rt66start',14],['#rt66start7',7],['#rt66start30',30]])main.querySelector(sel)?.addEventListener('click',()=>{state.log??={};startRoute66(state.log,undefined,undefined,len);save();draw()})
  main.querySelectorAll('.rt66-pick').forEach(b=>b.addEventListener('click',()=>{selectRoute66(state.log,b.dataset.key);save();draw()}))
  main.querySelectorAll('.rt66-new').forEach(b=>b.addEventListener('click',()=>{
   const len=+b.dataset.len,key=routeKey66(dayStr66(),len);state.log??={}
   if(state.log[key])selectRoute66(state.log,key) // a mai, azonos hosszú útvonal már létezik: folytatjuk, a jelölések nem törlődnek
   else startRoute66(state.log,undefined,undefined,len)
   save();draw()
  }))
  const cur=()=>activeRoute66(state.log||{})
  main.querySelector('#rt66pause')?.addEventListener('click',()=>{const a=cur();if(a&&pauseRoute66(state.log,a[0])){save();draw();main.querySelector('#rt66resume')?.focus()}})
  main.querySelector('#rt66resume')?.addEventListener('click',()=>{const a=cur();if(a&&resumeRoute66(state.log,a[0])){save();draw();main.querySelector('#rt66pause')?.focus()}})
  main.querySelector('#rt66del')?.addEventListener('click',()=>{
   const a=cur();if(!a)return
   if(!confirm(dlg('Véglegesen törlöd ezt a(z) {n} napos útvonalat ({day}), a jelöléseivel és a napi beállításaival együtt. Ez nem vonható vissza. Csak ez az útvonal törlődik, más adatod nem. Törlöd?',{n:a[1].values.length,day:routeDay66(a[0])})))return
   if(deleteRoute66(state.log,a[0])){save();draw()}
  })
  main.querySelector('#rt66exp')?.addEventListener('click',()=>{
   const a=cur(),data=a&&exportRoute66(state.log,a[0]);if(!data)return
   const el=document.createElement('a');el.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
   el.download='psyche-utvonal-'+routeDay66(a[0])+(a[1].values.length===ROUTE_LEN66?'':'-'+a[1].values.length)+'.json';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),3000)
  })
  main.querySelector('#rt66plan')?.addEventListener('submit',e=>{
   e.preventDefault();const a=cur();if(!a)return
   const v=id=>main.querySelector(id).value
   if(setDaily66(state.log,a[0],{goal:v('#rt66goal'),practice:v('#rt66prac'),min:v('#rt66min'),day:+v('#rt66rday'),refl:v('#rt66refl')})){save();draw();const m=main.querySelector('#rt66msg');if(m)m.textContent='A beállítás mentve.';main.querySelector('#rt66save')?.focus()}
  })
  main.querySelector('#rt66again')?.addEventListener('click',()=>{const cur=activeRoute66(state.log||{});state.log??={};const same=cur&&cur[0]===routeKey66(dayStr66(),cur[1].values.length);if(same){const m=main.querySelector('#rt66msg');if(m)m.textContent='Ma már ez az útvonal fut, ezért nem írom felül: a jelöléseid és a beállításaid megmaradtak. Új útvonalat másik hosszúsággal vagy holnap indíthatsz.';return};if(!confirm(dlg('Új útvonalat indítasz ma, az eddigi jelölések nem látszanak majd. Folytatod?')))return;startRoute66(state.log,undefined,undefined,cur?cur[1].values.length:14);save();draw()})
  main.querySelectorAll('.rt66-check input').forEach(c=>c.addEventListener('change',()=>{
   const act=activeRoute66(state.log||{});if(!act)return
   toggleDay66(state.log,act[0],+c.dataset.i);save();draw()
   main.querySelector('.rt66-check input[data-i="'+c.dataset.i+'"]')?.focus()
  }))
 }
 draw()
}
