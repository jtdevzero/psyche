let responses={}
import {makeTest,H} from '../engine.mjs'

{


/* funkcio hub — a kézzel írt funkcio.html-ből átköltöztetve. A pontozó és az eredményoldal-kód változatlan. */

/* ═══════════ 1. IIEF-15 — EREKCIÓS FUNKCIÓ ═══════════ */
(function(){

// Skálák tételenként
const SCALES = {
  freq5:[{v:0,l:'nem próbáltam'},{v:1,l:'szinte soha'},{v:2,l:'ritkán'},{v:3,l:'körülbelül fele'},{v:4,l:'többször'},{v:5,l:'majdnem mindig'}],
  diff5:[{v:0,l:'nem próbáltam'},{v:1,l:'rendkívül nehéz'},{v:2,l:'nagyon nehéz'},{v:3,l:'nehéz'},{v:4,l:'kissé nehéz'},{v:5,l:'nem nehéz'}],
  conf5:[{v:1,l:'nagyon alacsony'},{v:2,l:'alacsony'},{v:3,l:'közepes'},{v:4,l:'magas'},{v:5,l:'nagyon magas'}],
  attempt:[{v:0,l:'nem próbáltam'},{v:1,l:'1–2 alkalom'},{v:2,l:'3–4 alkalom'},{v:3,l:'5–6 alkalom'},{v:4,l:'7–10 alkalom'},{v:5,l:'11+ alkalom'}],
  satis5:[{v:0,l:'nem próbáltam'},{v:1,l:'szinte soha'},{v:2,l:'néha'},{v:3,l:'körülbelül fele'},{v:4,l:'többször'},{v:5,l:'majdnem mindig'}],
  enjoy5:[{v:0,l:'nem volt közösülés'},{v:1,l:'nem élveztem'},{v:2,l:'nem élveztem különösebben'},{v:3,l:'közepesen'},{v:4,l:'nagyon élveztem'},{v:5,l:'rendkívül élveztem'}],
  desirefreq5:[{v:1,l:'szinte soha'},{v:2,l:'ritkán'},{v:3,l:'körülbelül fele'},{v:4,l:'többször'},{v:5,l:'majdnem mindig'}],
  desirelevel5:[{v:1,l:'nagyon alacsony'},{v:2,l:'alacsony'},{v:3,l:'közepes'},{v:4,l:'magas'},{v:5,l:'nagyon magas'}],
  satisov5:[{v:1,l:'nagyon elégedetlen'},{v:2,l:'elégedetlen'},{v:3,l:'közepesen elégedett'},{v:4,l:'elégedett'},{v:5,l:'nagyon elégedett'}]
};
// 15 item
const ITEMS = [
  {n:1, dom:'EF', scale:'freq5', context:'Az elmúlt 4 hétben...', t:'Milyen gyakran tudtál merevedést elérni szexuális aktivitás közben?'},
  {n:2, dom:'EF', scale:'freq5', context:'Az elmúlt 4 hétben szexuális stimuláció esetén...', t:'Merevedéseid milyen gyakran voltak elegendőek a behatoláshoz?'},
  {n:3, dom:'EF', scale:'freq5', context:'Az elmúlt 4 hétben, amikor behatolást próbáltál...', t:'Milyen gyakran tudtál behatolni?'},
  {n:4, dom:'EF', scale:'freq5', context:'Az elmúlt 4 hétben közösülés közben...', t:'Milyen gyakran tudtad fenntartani a merevedést a behatolás után?'},
  {n:5, dom:'EF', scale:'diff5', context:'Az elmúlt 4 hétben közösülés közben...', t:'Mennyire volt nehéz fenntartani a merevedést a közösülés befejezéséig?'},
  {n:6, dom:'IS', scale:'attempt', context:'Az elmúlt 4 hétben...', t:'Hányszor kíséreltél meg szexuális közösülést?'},
  {n:7, dom:'IS', scale:'satis5', context:'Az elmúlt 4 hétben, amikor közösülést próbáltál...', t:'Milyen gyakran volt kielégítő számodra?'},
  {n:8, dom:'IS', scale:'enjoy5', context:'Az elmúlt 4 hétben...', t:'Mennyire élvezted a szexuális közösülést?'},
  {n:9, dom:'OF', scale:'freq5', context:'Az elmúlt 4 hétben szexuális stimuláció vagy közösülés közben...', t:'Milyen gyakran ejakuláltál?'},
  {n:10, dom:'OF', scale:'freq5', context:'Az elmúlt 4 hétben szexuális stimuláció vagy közösülés közben...', t:'Milyen gyakran volt orgazmusod (ejakulációval vagy anélkül)?'},
  {n:11, dom:'SD', scale:'desirefreq5', context:'Az elmúlt 4 hétben...', t:'Milyen gyakran éreztél szexuális vágyat?'},
  {n:12, dom:'SD', scale:'desirelevel5', context:'Az elmúlt 4 hétben...', t:'Hogyan jellemeznéd a szexuális vágyad szintjét?'},
  {n:13, dom:'OS', scale:'satisov5', context:'Az elmúlt 4 hétben...', t:'Mennyire voltál elégedett a szexuális életeddel összességében?'},
  {n:14, dom:'OS', scale:'satisov5', context:'Az elmúlt 4 hétben...', t:'Mennyire voltál elégedett a partneri szexuális kapcsolatoddal?'},
  {n:15, dom:'EF', scale:'conf5', context:'Az elmúlt 4 hétben...', t:'Mennyire voltál biztos abban, hogy meg tudod szerezni és fenntartani a merevedést?'}
];
const TOTAL = ITEMS.length;

function scoreDomain(dom){return ITEMS.filter(it=>it.dom===dom).reduce((s,it)=>s+(responses[it.n]||0),0);}
const DOMAINS = {
  EF:{name:'Erekciós Funkció',en:'Erectile Function',max:30,items:6},
  OF:{name:'Orgazmusfunkció',en:'Orgasmic Function',max:10,items:2},
  SD:{name:'Szexuális Vágy',en:'Sexual Desire',max:10,items:2},
  IS:{name:'Közösülési Elégedettség',en:'Intercourse Satisfaction',max:15,items:3},
  OS:{name:'Általános Elégedettség',en:'Overall Satisfaction',max:10,items:2}
};
// EF classification (Cappelleri 1999)
function efBand(score){
  if(score>=26)return{key:'none',label:'Nincs ED',color:'#065f46',desc:'26–30 · Erekciós funkció normál tartományban'};
  if(score>=22)return{key:'mild',label:'Enyhe ED',color:'#84cc16',desc:'22–25 · Enyhe erekciós zavar'};
  if(score>=17)return{key:'mildmod',label:'Enyhe-közepes ED',color:'#b8912e',desc:'17–21 · Enyhe-közepes erekciós zavar'};
  if(score>=11)return{key:'mod',label:'Közepes ED',color:'#c97a4a',desc:'11–16 · Közepes erekciós zavar'};
  return{key:'severe',label:'Súlyos ED',color:'#7c2d3c',desc:'6–10 · Súlyos erekciós zavar'};
}
function subBand(dom, score){
  const meta = DOMAINS[dom], pct = score/meta.max;
  if(pct>=0.8)return{key:'high',label:'Magas',color:'#065f46'};
  if(pct>=0.6)return{key:'good',label:'Jó',color:'#84cc16'};
  if(pct>=0.4)return{key:'mid',label:'Közepes',color:'#b8912e'};
  if(pct>=0.2)return{key:'low',label:'Alacsony',color:'#c97a4a'};
  return{key:'verylow',label:'Nagyon alacsony',color:'#7c2d3c'};
}
function __run(){
  const scores={};
  ['EF','OF','SD','IS','OS'].forEach(d=>{scores[d]=scoreDomain(d);});
  return {oni:{n:'IIEF-15',h:'Erekciós funkció: '+efBand(scores.EF).label,d:Object.fromEntries(['EF','OF','SD','IS','OS'].map(k=>[k,[DOMAINS[k].name,scores[k],0,DOMAINS[k].max]]))}};
}
makeTest({
  id:"iief",key:"iief-responses-v1",name:"IIEF-15",c1:"#2563eb",c2:"#10b981",
  tab:"Erekciós funkció",tabSub:"IIEF-15 · 15 item",scale:[],
  header:{"status": "valid", "statusText": "Validált eszköz alapján · helyi fordítás nem validált, tételenként még nem ellenőrzött", "eyebrow": "International Index of Erectile Function · Rosen et al. (1997)", "title": "Erekciós <em>funkció</em>", "lead": "Az IIEF-15 a férfi szexuális válaszrendszer 5 dimenzióját méri: <em>erekció</em>, <em>orgazmus</em>, <em>vágy</em>, <em>közösülési elégedettség</em>, <em>általános elégedettség</em>. Az elmúlt 4 hetes időszakra kérdez rá. A klinikai gyakorlatban ez a legelterjedtebb önbevallott szexuális funkcionális műszer.", "intro": "<p><strong>Kitöltés:</strong> Válaszaid az <em>elmúlt 4 hét</em> tapasztalataira vonatkozzanak. A skálák tételenként változnak — figyeld a válaszlehetőségek szövegét.</p>"},
  sections:[{title:'',desc:'',items:ITEMS.map(it=>({s:it.dom,tag:it.dom,scale:SCALES[it.scale],t:(it.context?'<span class="q-context">'+it.context+'</span>':'')+it.t}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

/* ═══════════ 2. PEDT — IDŐZÍTÉS ═══════════ */
(function(){

const LIKERT = [{v:0,l:'egyáltalán nem'},{v:1,l:'kissé'},{v:2,l:'közepesen'},{v:3,l:'nagyon'},{v:4,l:'rendkívül'}];
const ITEMS = [
  {n:1, t:'Nehéznek találod-e késleltetni az ejakulációt?'},
  {n:2, t:'Előbb ejakulálsz, mint szeretnéd?'},
  {n:3, t:'Nagyon kis stimulációra ejakulálsz?'},
  {n:4, t:'Frusztráltnak érzed magad az ejakuláció időzítése miatt?'},
  {n:5, t:'Mennyire aggódsz amiatt, hogy a partneredet nem elégíted ki szexuálisan, mert túl gyorsan ejakulálsz?'}
];
const TOTAL=ITEMS.length;

function scoreTotal(){return ITEMS.reduce((s,it)=>s+(responses[it.n]||0),0);}
function band(score){
  if(score<=8)return{key:'none',label:'Alacsony pontszám',color:'#065f46',desc:'Alacsony szűrőtartomány, nem diagnózis'};
  if(score<=10)return{key:'possible',label:'Átmeneti pontszám',color:'#b8912e',desc:'Határeset — érdemes klinikai konzultáció'};
  return{key:'yes',label:'Magas pontszám',color:'#7c2d3c',desc:'Magas szűrőtartomány, nem diagnózis — érdemes szakemberrel megbeszélni'};
}
function __run(){
  const s=scoreTotal();
  const b=band(s);
  return {oni:{n:'PEDT',h:b.label,d:{total:['PEDT összpontszám',s,0,20]}}};
}
makeTest({
  id:"pedt",key:"pedt-responses-v1",name:"PEDT",c1:"#d4a017",c2:"#e11d48",
  tab:"Időzítés",tabSub:"PEDT · 5 item",scale:LIKERT,
  header:{"status": "valid", "statusText": "Validált eszköz alapján · helyi fordítás nem validált, tételenként még nem ellenőrzött", "eyebrow": "Premature Ejaculation Diagnostic Tool · Symonds et al. (2007)", "title": "Ejakuláció <em>időzítése</em>", "lead": "A PEDT egy 5 tételes gyors szűrőeszköz a korai magömlésre. Nem a \"hány perc\" a kérdés — hanem a <em>kontroll</em>, a <em>frusztráció</em>, az <em>ingerküszöb</em> és a <em>distressz</em>. A gyors idő magában nem probléma, ha kontroll van; és a hosszú idő is lehet probléma, ha a kontroll hiányzik.", "intro": "<p><strong>Kitöltés:</strong> Az utóbbi hónapok szexuális tapasztalataira gondolj. A partneri szex, nem az önkielégítés a fókusz.</p>"},
  sections:[{title:'',desc:'',items:ITEMS.map(it=>({t:it.t}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

/* ═══════════ 3. SDI-2 — VÁGY-TÉRKÉP ═══════════ */
(function(){

// SDI-2: 14 item, két alskála
// Dyadic (1-8): partneri vágy
// Solitary (9-14): szóló vágy
// Skálák változnak: frekvencia (0-8) és intenzitás (0-8)
const FREQ = [{v:0,l:'nincs'},{v:1,l:'havi 1'},{v:2,l:'havi 2'},{v:3,l:'heti 1'},{v:4,l:'heti 2'},{v:5,l:'heti 3-4'},{v:6,l:'heti 5-6'},{v:7,l:'napi 1'},{v:8,l:'napi több'}];
const INTEN = [{v:0,l:'nincs'},{v:1,l:'nagyon gyenge'},{v:2,l:'gyenge'},{v:3,l:'kissé gyenge'},{v:4,l:'közepes'},{v:5,l:'kissé erős'},{v:6,l:'erős'},{v:7,l:'nagyon erős'},{v:8,l:'rendkívül'}];
const ITEMS = [
  // Dyadic (partneri)
  {n:1, sub:'D', scale:FREQ, t:'Az elmúlt hónapban milyen gyakran szerettél volna partneri szexuális aktivitásba kezdeni (pl. csók, érintés, közösülés)?'},
  {n:2, sub:'D', scale:FREQ, t:'Az elmúlt hónapban milyen gyakran volt szexuális vágyad, ha vonzó személyt láttál?'},
  {n:3, sub:'D', scale:FREQ, t:'Amikor egy szexuálisan vonzó személlyel beszélgetsz, milyen gyakran érzel vágyat?'},
  {n:4, sub:'D', scale:FREQ, t:'Milyen gyakran fantáziálsz partneri szexuális helyzetről?'},
  {n:5, sub:'D', scale:FREQ, t:'Milyen gyakran érzel vágyat, hogy egy partnerrel szexuális aktivitásba kezdj?'},
  {n:6, sub:'D', scale:FREQ, t:'Milyen gyakran érzel vágyat egy vonzó személyre?'},
  {n:7, sub:'D', scale:FREQ, t:'Milyen gyakran ébred fel benned szexuális vágy, ha egy partneri kapcsolatra gondolsz?'},
  {n:8, sub:'D', scale:INTEN, t:'Amikor először találkozol egy vonzó személlyel, mennyire erős szexuális vágyat érzel?'},
  // Solitary (szóló)
  {n:9, sub:'S', scale:FREQ, t:'Milyen gyakran szerettél volna önkielégítéssel szexuális örömöt szerezni?'},
  {n:10, sub:'S', scale:FREQ, t:'Milyen gyakran volt szexuális vágyad partner nélkül?'},
  {n:11, sub:'S', scale:FREQ, t:'Milyen gyakran szerettél volna egyedül szexuálisan aktív lenni?'},
  {n:12, sub:'S', scale:FREQ, t:'Milyen gyakran fantáziálsz önkielégítésről?'},
  {n:13, sub:'S', scale:FREQ, t:'Milyen gyakran gondolsz szexuális örömre a nap folyamán, amikor senki nincs veled?'},
  {n:14, sub:'S', scale:INTEN, t:'Amikor egyedül vagy, mennyire erős szexuális vágyat érzel átlagosan?'}
];
const TOTAL=ITEMS.length;

function scoreSub(sub){return ITEMS.filter(it=>it.sub===sub).reduce((s,it)=>s+(responses[it.n]||0),0);}
/* Nincs magyar mintán normázott referencia: a válaszskála saját tartományán belüli helyet írjuk le, nem populációs átlagot. */
const SDI_MAX = {D:64,S:48};
function band(sub, score){
  const p=score/SDI_MAX[sub];
  if(p<0.2)return{key:'verylow',label:'Nagyon alacsony',color:'#7c2d3c',desc:'a skála legalsó ötöde'};
  if(p<0.4)return{key:'low',label:'Alacsony',color:'#c97a4a',desc:'a skála alsó része'};
  if(p<0.6)return{key:'mid',label:'Közepes',color:'#b8912e',desc:'a skála középső része'};
  if(p<0.8)return{key:'high',label:'Magas',color:'#84cc16',desc:'a skála felső része'};
  return{key:'veryhigh',label:'Nagyon magas',color:'#065f46',desc:'a skála legfelső ötöde'};
}
function __run(){
  const scores={D:scoreSub('D'),S:scoreSub('S')};
  return {oni:{n:'SDI-2',h:'Partneri vágy: '+band('D',scores.D).label,d:{D:['Partneri vágy',scores.D,0,64],S:['Szóló vágy',scores.S,0,48]}}};
}
makeTest({
  id:"sdi",key:"sdi-2-responses-v1",name:"SDI-2",c1:"#e11d48",c2:"#7c3aed",
  tab:"Vágy-térkép",tabSub:"SDI-2 · 14 item",scale:[],
  header:{"status": "valid", "statusText": "Validált eszköz alapján · helyi fordítás nem validált, tételenként még nem ellenőrzött", "eyebrow": "Sexual Desire Inventory — 2 · Spector, Carey & Steinberg (1996)", "title": "Vágy <em>térképe</em>", "lead": "Az SDI-2 két, <strong>egymástól független</strong> vágy-dimenziót mér: <em>dyadic</em> (partneri, együttes) és <em>solitary</em> (szóló, önmagára irányuló) szexuális vágyat. A kettő gyakran <em>eltér</em> — nem hibás profil, hanem információ arról, hogy a rendszered milyen kontextusban aktivizálódik.", "intro": "<p><strong>Kitöltés:</strong> A frekvencia-kérdéseknél gondolj az utóbbi hónapra. Ha \"nem érzel vágyat\", az legitim válasz — nem elvárás, hogy gyakori legyen.</p>"},
  sections:[{title:'',desc:'',items:ITEMS.map(it=>({s:it.sub,tag:it.sub==='D'?'partneri':'szóló',scale:it.scale,t:it.t}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

/* ═══════════ 4. DES-II — DISSZOCIÁCIÓ ═══════════ */
(function(){

// DES-II: 28 item, 0-100 skálán 10-es lépésekben
const SCALE = [0,10,20,30,40,50,60,70,80,90,100].map(v=>({v,l:v+'%'}));
// Subscale assignments (Carlson & Putnam 1993):
// Absorption: items 2,14,15,16,17,18,20,21,23 (9)
// Amnesia: 3,4,5,6,8,10,25,26 (8)
// Depersonalization/Derealization: 7,11,12,13,22,27 (6)
// Nem-besorolt (total-only): 1,9,19,24,28
const ITEMS = [
  {n:1, t:'Néha úgy vezetsz autót, hogy közben rájössz, nem emlékszel arra, hogy hova mentél éppen (kirekesztve az alkohol vagy drog hatását).'},
  {n:2, sub:'ABS', t:'Néha, amikor valakit hallgatsz beszélni, hirtelen rájössz, hogy nem hallottad, mit mondott, vagy annak egy részét.'},
  {n:3, sub:'AMN', t:'Néha az az érzésed, hogy egy helyen vagy, de nem emlékszel, hogyan kerültél oda.'},
  {n:4, sub:'AMN', t:'Néha olyan ruhákat találsz magadon, amelyekre nem emlékszel, hogy felvetted volna.'},
  {n:5, sub:'AMN', t:'Néha új tárgyakat találsz a holmid között, amelyeket nem emlékszel, hogy megvettél volna.'},
  {n:6, sub:'AMN', t:'Néha idegenek találkoznak veled, és úgy szólítanak, mintha ismernék, és más néven, vagy azt mondják, hogy már láttak korábban.'},
  {n:7, sub:'DPD', t:'Néha úgy érzed, hogy a testeden kívülről állsz és nézed magadat, mintha egy másik személyt figyelnél.'},
  {n:8, sub:'AMN', t:'Néha azt mondják neked, hogy nem ismersz fel barátokat vagy családtagokat.'},
  {n:9, t:'Néha nem tudsz visszaemlékezni fontos életeseményekre (pl. esküvő, érettségi).'},
  {n:10, sub:'AMN', t:'Néha valamit hazudtál, és nem vagy biztos benne, hogy hazudtál-e, vagy valóban megtörtént.'},
  {n:11, sub:'DPD', t:'Néha úgy nézel a tükörbe, és nem ismersz magadra.'},
  {n:12, sub:'DPD', t:'Néha az az érzésed, hogy a körülötted lévő emberek, tárgyak és a világ nem valóságosak.'},
  {n:13, sub:'DPD', t:'Néha az az érzésed, hogy a tested nem hozzád tartozik.'},
  {n:14, sub:'ABS', t:'Néha eszedbe jut egy múltbeli esemény, olyan élénken, mintha most történne veled.'},
  {n:15, sub:'ABS', t:'Néha nem tudod eldönteni, hogy egy emléked ténylegesen megtörtént, vagy csak álmodtad.'},
  {n:16, sub:'ABS', t:'Néha egy ismerős helyen vagy, és mégis szokatlannak és idegennek tűnik.'},
  {n:17, sub:'ABS', t:'Néha annyira belemerülsz egy tévéműsor vagy filmbe, hogy nem veszed észre, mi történik körülötted.'},
  {n:18, sub:'ABS', t:'Néha annyira belemerülsz egy fantáziába vagy álmodozásba, hogy úgy érzed, valóban átéled.'},
  {n:19, t:'Néha észreveszed, hogy nem érzed a fájdalmat.'},
  {n:20, sub:'ABS', t:'Néha úgy ülsz és bámulsz a semmibe, és semmit sem gondolsz, mert az idő elrepül és nem tudod, mennyi idő telt el.'},
  {n:21, sub:'ABS', t:'Néha egyedül vagy és úgy beszélsz magaddal, mintha egy másik személy lennél.'},
  {n:22, sub:'DPD', t:'Néha úgy találod, hogy egy adott szituációban valami olyat csinálsz, mintha valaki más lennél — és nem tudod, miért.'},
  {n:23, sub:'ABS', t:'Néha olyan dolgokat, amelyek általában nehezek, olyan könnyen csinálod, mintha nem is te tennéd.'},
  {n:24, t:'Néha nem tudsz visszaemlékezni arra, hogy megcsináltál-e valamit, vagy csak elgondoltad, hogy megcsinálod (pl. lezártad-e az ajtót, elküldtél-e egy levelet).'},
  {n:25, sub:'AMN', t:'Néha bizonyítékot találsz arra, hogy valamit megcsináltál, de nem emlékszel rá.'},
  {n:26, sub:'AMN', t:'Néha jegyzeteket vagy rajzokat találsz a holmid között, amelyekről nem emlékszel, hogy csináltad volna őket.'},
  {n:27, sub:'DPD', t:'Néha hangokat hallasz a fejedben, amelyek azt mondják, mit tegyél, vagy megjegyzéseket tesznek arra, amit teszel.'},
  {n:28, t:'Néha úgy érzed, hogy egy köd, függöny, vagy üvegtábla van közted és a világ között.'}
];
const TOTAL=ITEMS.length;

function scoreTotal(){
  const vals=Object.values(responses);
  if(!vals.length)return 0;
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}
function scoreSub(sub){
  const items=ITEMS.filter(it=>it.sub===sub);
  const vals=items.map(it=>responses[it.n]).filter(v=>v!=null);
  if(!vals.length)return 0;
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}
function totalBand(score){
  if(score<15)return{key:'typical',label:'Tipikus',color:'#065f46',desc:'Tájékozódó sáv (a 15 helyi megegyezés, nem publikált határérték) — enyhe disszociatív élmények széles körben előfordulnak'};
  if(score<30)return{key:'elevated',label:'Emelt',color:'#b8912e',desc:'Tájékozódó sáv — érdemes megfigyelni, ha zavar vagy distresszt okoz'};
  return{key:'clinical',label:'Klinikailag jelentős',color:'#7c2d3c',desc:'A 30-as szűrőértéket publikált vizsgálat használta (Carlson és mtsai, 1993); a helyi fordítás nem validált, az eredmény nem diagnózis — szakmai konzultáció javasolt'};
}
function subBand(score){
  if(score<15)return{key:'low',label:'Alacsony',color:'#065f46'};
  if(score<30)return{key:'mid',label:'Közepes',color:'#b8912e'};
  return{key:'high',label:'Magas',color:'#7c2d3c'};
}
const SUB_META = {
  ABS:{name:'Abszorpció',en:'Absorption / Imaginative Involvement',items:9,desc:'Belemerülés, "elveszés" fantáziában, filmben, gondolatban. A legenyhébb és legelterjedtebb disszociáció-forma; sokszor együtt jár kreativitással.'},
  AMN:{name:'Amnézia',en:'Dissociative Amnesia',items:8,desc:'Memóriakiesések a mindennapi élet eseményeire (nem betegségre visszavezethető). Ez a legspecifikusabb trauma-kapcsolt tünet.'},
  DPD:{name:'Depersonalizáció / Derealizáció',en:'Depersonalization / Derealization',items:6,desc:'Kívülről szemlélni magad, vagy a világ "nem valóságos" élménye. Szorongáshoz és trauma-történethez gyakran társul.'}
};
function __run(){
  const total=scoreTotal();
  const subs={ABS:scoreSub('ABS'),AMN:scoreSub('AMN'),DPD:scoreSub('DPD')};
  return {oni:{n:'DES-II',h:totalBand(total).label,d:{total:['DES-II átlag',total,0,100],ABS:[SUB_META.ABS.name,subs.ABS,0,100],AMN:[SUB_META.AMN.name,subs.AMN,0,100],DPD:[SUB_META.DPD.name,subs.DPD,0,100]}}};
}
makeTest({
  id:"des",key:"des-2-responses-v1",name:"DES-II",c1:"#7c3aed",c2:"#2563eb",
  tab:"Disszociáció",tabSub:"DES-II · 28 item",scale:typeof SCALE!=="undefined"?SCALE:[],
  header:{"status": "valid", "statusText": "Validált eszköz alapján · helyi fordítás nem validált, tételenként még nem ellenőrzött", "eyebrow": "Dissociative Experiences Scale II · Carlson & Putnam (1993)", "title": "Disszociatív <em>élmények</em>", "lead": "A DES-II 28 típusú disszociatív élményt mér: <em>amnézia</em> (memóriakiesések), <em>deperszonalizáció/derealizáció</em> (magadtól vagy a világtól való elszakadás érzése), és <em>abszorpció</em> (belemerülés, \"elveszés\"). A skála <strong>0-100%</strong>: az idő hány százalékában tapasztalod az adott élményt.", "intro": "<p><strong>Kitöltés:</strong> Minden állításnál válaszd ki azt a százalékot, amilyen gyakorisággal a leírt élmény megtörténik veled — kizárva az alkohol vagy drog hatása alatti időszakokat. 0% = soha, 100% = mindig.</p>"},
  sections:[{title:'',desc:'',items:ITEMS.map(it=>Object.assign({t:it.t},it.sub?{s:it.sub,tag:it.sub}:{}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

}
