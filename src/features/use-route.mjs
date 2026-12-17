// 10.65 · 14 napos „hol kezdjem” útvonal: napi apró lépések, haladás-követés. Lusta modul (globalThis.psycheUse.routeView), induláskor nem töltődik.
// Tárolás: a meglévő `state.log` objektum egy új, opcionális kulcsa: `route-ÉÉÉÉ-HH-NN` (a kezdőnap), text = útvonal-azonosító ('start'),
// values = 14 elem (0 = még nincs kész, 1 = kész). Pontszám, sorozat és szint nincs; a kimaradt nap nem büntetés, bármikor pótolható.
// Nem diagnózis és nem kúra: az útvonal ismerkedés a platformmal, a szöveg ezt kimondja.
import {esc} from '../core/format.mjs'
import {catalog} from '../../catalog.mjs'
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
// Helyi naptári nap ÉÉÉÉ-HH-NN alakban
export const dayStr66=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const dayNum66=k=>{const [y,m,d]=k.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/86400000)}
export const routeKey66=day=>'route-'+day
// A legutóbb indított útvonal: [kulcs, bejegyzés] vagy null; csak érvényes alakú bejegyzés számít
export function activeRoute66(log={}){
 const rows=Object.entries(log).filter(([k,x])=>/^route-\d{4}-\d\d-\d\d$/.test(k)&&Array.isArray(x?.values)&&x.values.length===ROUTE_LEN66).sort(([a],[b])=>b.localeCompare(a))
 return rows[0]||null
}
export function startRoute66(log,day=dayStr66(),now=Date.now()){
 const key=routeKey66(day)
 log[key]={time:now,text:ROUTE_ID66,values:Array(ROUTE_LEN66).fill(0)}
 return key
}
export function toggleDay66(log,key,i,now=Date.now()){
 const x=log[key]
 if(!x||!Number.isInteger(i)||i<0||i>=ROUTE_LEN66)return false
 const values=x.values.slice();values[i]=values[i]?0:1
 log[key]={time:now,text:x.text,values}
 return true
}
// Hányadik napnál tartasz a kezdés óta (0-tól; a 13 fölött 13): a „mai” nap jelölésére, a kimaradtakat nem számolja le
export const elapsed66=(key,today=dayStr66())=>Math.max(0,Math.min(ROUTE_LEN66-1,dayNum66(today)-dayNum66(key.slice(6))))
// A következő teendő: a mai napig esedékes legkorábbi nem kész nap, ha nincs, az első nem kész nap; kész útvonalnál null
export function nextDay66(x,elapsed){
 const open=x.values.map((v,i)=>v?-1:i).filter(i=>i>=0)
 return open.find(i=>i<=elapsed)??open[0]??null
}
export function routeHtml66(log,today=dayStr66()){
 const act=activeRoute66(log)
 if(!act)return `<section class="pane rt66"><span class="tag">14 NAPOS ÚTVONAL</span><h1>Hol kezdjem?</h1>
 <p>Tizennégy nap, naponta egy apró lépés: egy-két perc, néha egy hosszabb mérés. Az útvonal ismerkedés a platformmal és önmagaddal, nem kúra és nem diagnózis.</p>
 <p>Nincs pontszám, sorozat vagy határidő. Ha kihagysz egy napot, a lépés ott marad, és bármikor pótolhatod.</p>
 <button class="btn" id="rt66start">Elindítom ma</button>
 <p><a href="#start">Rövid útvonalak célhoz kötve →</a></p></section>`
 const [key,x]=act,el=elapsed66(key,today),next=nextDay66(x,el),done=x.values.filter(Boolean).length
 const nowDay=dayNum66(today)-dayNum66(key.slice(6))
 return `<section class="pane rt66"><span class="tag">14 NAPOS ÚTVONAL · ${done} / ${ROUTE_LEN66} KÉSZ</span><h1>Hol kezdjem?</h1>
 <p>Kezdés: ${esc(key.slice(6))}. ${nowDay>=ROUTE_LEN66?'A tizennégy nap eltelt, de a hátralévő lépések bármikor megcsinálhatók.':'Ma a(z) '+(el+1)+'. nap.'} Ami kimaradt, nem baj: a lépés vár rád.</p>
 <progress max="${ROUTE_LEN66}" value="${done}" aria-label="Kész lépések"></progress>
 ${done===ROUTE_LEN66?'<p role="status">Végigmentél az útvonalon. Nézd meg, mi változott, és mit viszel tovább a napjaidba.</p>':''}
 <ol class="rt66-list">${ROUTE_DAYS66.map(([t,d,h,b],i)=>{
  const m=/^info\/(.+)$/.exec(h),min=m&&catalog[m[1]]?.min
  return `<li class="rt66-day${x.values[i]?' rt66-done':''}${i===next?' rt66-next':''}"><div><b>${i+1}. nap · ${esc(t)}</b>${i===next?' <span class="tag">Következő</span>':''}<p>${esc(d)}</p>
  <a class="btn rt66-go" href="#${esc(h)}">${esc(b)}${min?' · kb. '+min+' perc':''} →</a></div>
  <label class="rt66-check"><input type="checkbox" data-i="${i}"${x.values[i]?' checked':''}> Kész</label></li>`}).join('')}</ol>
 <div class="tools"><button id="rt66again">Újrakezdem ma</button><a href="#growth">← Fejlődés</a></div>
 <small>A kész jelölés csak nálad tárolódik, a mentésbe is bekerül. Egy újramérés nem bizonyítja, hogy az útvonal okozta a változást.</small></section>`
}
const useMod66=globalThis.psycheUse??={}
useMod66.routeView=({main,state,save})=>{
 const draw=()=>{
  main.innerHTML=routeHtml66(state.log||{})
  main.querySelector('#rt66start')?.addEventListener('click',()=>{state.log??={};startRoute66(state.log);save();draw()})
  main.querySelector('#rt66again')?.addEventListener('click',()=>{if(!confirm('Új útvonalat indítasz ma, az eddigi jelölések nem látszanak majd. Folytatod?'))return;state.log??={};startRoute66(state.log);save();draw()})
  main.querySelectorAll('.rt66-check input').forEach(c=>c.addEventListener('change',()=>{
   const act=activeRoute66(state.log||{});if(!act)return
   toggleDay66(state.log,act[0],+c.dataset.i);save();draw()
   main.querySelector('.rt66-check input[data-i="'+c.dataset.i+'"]')?.focus()
  }))
 }
 draw()
}
