let responses={}
import {makeTest,H} from '../engine.mjs'

{


/* terkepek hub — a kézzel írt terkepek.html-ből átköltöztetve. A pontozó és az eredményoldal-kód változatlan. */

/* ═══════════ 1. ECR-R — KÖTŐDÉS ═══════════ */
(function(){

const ITEMS = [
  {n:1, scale:'anx', t:'Attól félek, hogy elveszítem a partnerem szeretetét.'},
  {n:2, scale:'avd', t:'Jobb szeretem, ha nem mutatom meg a partneremnek, mit érzek mélyen.'},
  {n:3, scale:'anx', t:'Gyakran aggódom, hogy a partnerem nem akar majd velem maradni.'},
  {n:4, scale:'avd', t:'Kényelmes megosztani a magánéleti gondolataimat és érzéseimet a partneremmel.', rev:true},
  {n:5, scale:'anx', t:'Gyakran aggódom, hogy a partnerem valójában nem szeret.'},
  {n:6, scale:'avd', t:'Nehéz megengednem magamnak, hogy a partneremtől függjek.'},
  {n:7, scale:'anx', t:'Aggódom, hogy a partnereim nem törődnek velem annyira, mint én velük.'},
  {n:8, scale:'avd', t:'Nagyon kényelmes közel lennem a partneremhez.', rev:true},
  {n:9, scale:'anx', t:'Sokszor azt kívánom, bárcsak olyan erősek lennének a partnerem érzései irántam, mint az enyémek iránta.'},
  {n:10, scale:'avd', t:'Nem érzem magam kényelmesen, ha megnyílok a partnerem előtt.'},
  {n:11, scale:'anx', t:'Sokat aggódom a kapcsolataim miatt.'},
  {n:12, scale:'avd', t:'Jobb szeretem, ha nem vagyok túl közel a partneremhez.'},
  {n:13, scale:'anx', t:'Amikor a partnerem távol van, aggódom, hogy másvalaki iránt kezd érdeklődni.'},
  {n:14, scale:'avd', t:'Kényelmetlenül érzem magam, amikor a partnerem nagyon közel akar lenni hozzám.'},
  {n:15, scale:'anx', t:'Amikor kimutatom az érzelmeimet a partnerem felé, félek, hogy ő nem ugyanígy érez irántam.'},
  {n:16, scale:'avd', t:'Viszonylag könnyű nekem közel kerülni a partneremhez.', rev:true},
  {n:17, scale:'anx', t:'Ritkán aggódom, hogy a partnerem elhagyna.', rev:true},
  {n:18, scale:'avd', t:'Nem nehéz nekem közel kerülni a partneremhez.', rev:true},
  {n:19, scale:'anx', t:'A partnerem miatt kezdek kételkedni magamban.'},
  {n:20, scale:'avd', t:'Általában megbeszélem a problémáimat és aggodalmaimat a partneremmel.', rev:true},
  {n:21, scale:'anx', t:'Nem gyakran aggódom, hogy elhagynak.', rev:true},
  {n:22, scale:'avd', t:'Segít, ha nehéz időkben a partneremhez fordulhatok.', rev:true},
  {n:23, scale:'anx', t:'Úgy találom, hogy a partnereim nem akarnak olyan közel kerülni hozzám, mint amennyire én szeretném.'},
  {n:24, scale:'avd', t:'Nagyjából mindent elmondok a partneremnek.', rev:true},
  {n:25, scale:'anx', t:'Néha a partnereim hirtelen, minden látható ok nélkül megváltoztatják az érzéseiket irántam.'},
  {n:26, scale:'avd', t:'Megbeszélem a dolgokat a partneremmel.', rev:true},
  {n:27, scale:'anx', t:'A közelség iránti erős vágyam néha elriaszt embereket.'},
  {n:28, scale:'avd', t:'Ideges leszek, ha a partnerem túl közel kerül hozzám.'},
  {n:29, scale:'anx', t:'Attól félek, hogy ha a partnerem igazán megismer, nem fog tetszeni neki, aki valójában vagyok.'},
  {n:30, scale:'avd', t:'Kényelmes függeni a partneremtől.', rev:true},
  {n:31, scale:'anx', t:'Feldühít, hogy nem kapom meg a szeretetet és támogatást, amire szükségem van a partneremtől.'},
  {n:32, scale:'avd', t:'Könnyű nekem függeni a partneremtől.', rev:true},
  {n:33, scale:'anx', t:'Aggódom, hogy nem mérem meg magamat más emberekkel.'},
  {n:34, scale:'avd', t:'Könnyű nekem gyengéd lenni a partneremmel.', rev:true},
  {n:35, scale:'anx', t:'A partnerem csak akkor vesz észre, amikor mérges vagyok.'},
  {n:36, scale:'avd', t:'A partnerem tényleg megért engem és a szükségleteimet.', rev:true}
];
const TOTAL = ITEMS.length;
const LIKERT = [{v:1,l:'egyáltalán'},{v:2,l:'nem'},{v:3,l:'inkább nem'},{v:4,l:'semleges'},{v:5,l:'inkább igen'},{v:6,l:'igen'},{v:7,l:'teljesen'}];

function scoreScale(id){
  const items=ITEMS.filter(it=>it.scale===id);
  const vals=items.map(it=>{const raw=responses[it.n];if(raw==null)return null;return it.rev?(8-raw):raw;}).filter(v=>v!==null);
  if(!vals.length)return null;
  return {mean:vals.reduce((a,b)=>a+b,0)/vals.length, n:vals.length};
}
function bandFor(id, score){
  const LO=1,HI=7;
  /* Nincs magyar mintán normázott referencia, ezért a válaszskála saját tartományán belüli helyet írjuk le, nem populációs átlagot. */
  const p=(score-LO)/(HI-LO);
  let label,key,desc;
  if(p<0.2){label='Nagyon alacsony';key='very-low';desc='a válaszskála legalsó ötödében van'}
  else if(p<0.4){label='Alacsony';key='low';desc='a válaszskála alsó részén van'}
  else if(p<0.6){label='Közepes';key='mid';desc='a válaszskála középső részén van'}
  else if(p<0.8){label='Magas';key='high';desc='a válaszskála felső részén van'}
  else{label='Nagyon magas';key='very-high';desc='a válaszskála legfelső ötödében van'}
  return {label,key,desc,p};
}
function normalCDF(z){
  const t=1/(1+0.2316419*Math.abs(z));
  const d=0.3989423*Math.exp(-z*z/2);
  let p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));
  if(z>0)p=1-p;return p;
}
function attachmentStyle(anx,avd){
  const ha=anx>3.5, hv=avd>3.5;
  if(!ha&&!hv)return'secure';
  if(ha&&!hv)return'preoccupied';
  if(!ha&&hv)return'dismissive';
  return'fearful';
}
const STYLES={
  secure:{name:'Biztonságos (Secure)',color:'#065f46',short:'Alacsony szorongás + alacsony elkerülés',long:`<p><strong>A stabilitás profilja.</strong> Képes vagy megnyílni, függeni, és megtartani az önállóságodat is. A partner távolléte, konfliktus, csend nem sodor ki — a belső "biztonsági bázis" működik. Külföldi felnőtt mintákban nagyjából 55-60%.</p>`},
  preoccupied:{name:'Belefeledkező / szorongó (Preoccupied)',color:'#1e3a8a',short:'Magas szorongás + alacsony elkerülés',long:`<p><strong>A megközelítési profil.</strong> Mélyen érzelmi, könnyen megnyíló — de folyamatosan monitoros: "miért nem ír vissza", "már nem szeret". A kapcsolat hőmérője folyamatosan mérésre van kapcsolva. Fárasztó. Külföldi felnőtt mintákban nagyjából 15-20%.</p>`},
  dismissive:{name:'Elkerülő / elutasító (Dismissive-Avoidant)',color:'#b8912e',short:'Alacsony szorongás + magas elkerülés',long:`<p><strong>A távolítási profil.</strong> Önállóság magasra értékelve. A közeli megnyílás nehezen viselhető — a rendszer a közelség növekedésére deaktivációval reagál. "Egyedül boldogulok". A kapcsolat mélyülésével nő a menekülési vágy. Külföldi felnőtt mintákban nagyjából 20-25%.</p>`},
  fearful:{name:'Rettegő / dezorganizált (Fearful-Avoidant)',color:'#7c2d3c',short:'Magas szorongás + magas elkerülés',long:`<p><strong>A legkomplexebb profil.</strong> Két ellentétes vágy: erős szükséglet a közelségre ÉS erős menekülési késztetés attól. Közelítés-menekülés (approach-avoidance) feszültség. Sok esetben korai, nehéz kötődési tapasztalatokkal hozzák összefüggésbe, de a pontszám önmagában ezt nem mutatja meg. Külföldi felnőtt mintákban nagyjából 7-10%.</p>`}
};
function __run(){
  const scores = {anx:scoreScale('anx'), avd:scoreScale('avd')};
  const style = attachmentStyle(scores.anx.mean, scores.avd.mean);
  return {oni:{n:'ECR-R',h:STYLES[style].name,d:{anx:['Kötődési szorongás',scores.anx.mean,1,7],avd:['Kötődési elkerülés',scores.avd.mean,1,7]}}};
}
makeTest({
  id:"ecr",key:"ecr-r-responses-v1",name:"ECR-R",c1:"#e11d48",c2:"#2563eb",
  tab:"Kötődés",tabSub:"ECR-R · 36 állítás",scale:LIKERT,
  header:{"status": "valid", "statusText": "Validált eszköz alapján · helyi fordítás nem validált, tételenként még nem ellenőrzött", "eyebrow": "Experiences in Close Relationships — Revised · Fraley, Waller & Brennan (2000)", "title": "Ahogyan <em>kötődsz</em>", "lead": "Az ECR-R két, egymástól független dimenzió mentén térképezi a felnőttkori kötődési stílust: <em>szorongás</em> (mennyire félsz az elhagyástól) és <em>elkerülés</em> (mennyire tartod távol magad az érzelmi közelségtől). A négy klasszikus kötődési stílus e két tengely kombinációjából adódik.", "intro": "<p><strong>Kitöltési útmutató:</strong> Olvasd el az állításokat, és értékeld 1–7 skálán, mennyire igaz rád <em>általában</em> a közeli szerelmi/párkapcsolataidra vonatkozóan. 5 item fordított pontozású — a rendszer automatikusan kezeli.</p>"},
  sections:[{title:'',desc:'',items:ITEMS.map(it=>({t:it.t,domain:it.scale||it.sub,reverse:it.rev}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

/* ═══════════ 2. SMI — SÉMAMÓDOK ═══════════ */
(function(){

const MODES = [
  {id:'vuln',cat:'child',name:'Sebezhető gyermek',en:'Vulnerable Child',color:'#b8912e',bg:'#fef3c722',
    desc:'A "kicsi", aki fájdalmat, magányt, elutasítást él meg. A korai érzelmi sérülések elsődleges hordozója.',
    items:['Magányosnak érzem magam.','Úgy érzem, senki sem szeret igazán.','Szomorúnak és letörtnek érzem magam.','Védtelennek érzem magam.','Félek, hogy elhagynak, akik fontosak nekem.']},
  {id:'angry',cat:'child',name:'Dühös gyermek',en:'Angry Child',color:'#c97a4a',bg:'#fed7aa22',
    desc:'A "kicsi", aki tehetetlen dühöt fejez ki, amikor szükségletei nem teljesülnek.',
    items:['Nagyon haragszom, ha valaki megsért.','Igazságtalannak érzem azt, ami velem történik.','Felháborodom, ha nem azt kapom, amire szükségem van.','Belülről forr a düh, amit nehezen tudok kifejezni.','Amikor haragszom, elveszítem az önkontrollt.']},
  {id:'impulsive',cat:'child',name:'Impulzív gyermek',en:'Impulsive Child',color:'#d4a941',bg:'#fef9c322',
    desc:'A "kicsi", aki azonnal akarja, amit akar. Frusztrációtűrés alacsony.',
    items:['Türelmetlen vagyok, ha nem kapom meg azonnal, amit akarok.','Nehéz nemet mondanom magamnak.','Impulzív döntéseket hozok, amiket később megbánok.','Az unalmas dolgokat nem csinálom meg.','Azonnali kielégülést akarok, akkor is, ha hosszú távon árt.']},
  {id:'happy',cat:'child',name:'Boldog gyermek',en:'Happy Child',color:'#84cc16',bg:'#ecfccb22',
    desc:'A "kicsi", aki szabad, játékos. A jóllét közvetlen forrása.',
    items:['Boldognak érzem magam.','Játékosnak és spontánnak érzem magam.','Élvezem a kis dolgokat is.','Biztonságban érzem magam a világban.','Kíváncsi vagyok az életre.']},
  {id:'compliant',cat:'coping',name:'Alávető',en:'Compliant Surrenderer',color:'#94a3b8',bg:'#e2e8f022',
    desc:'A passzív alkalmazkodás stratégiája. "People-pleaser" viselkedés.',
    items:['Megpróbálom mások kedvében járni, akkor is, ha ez nekem árt.','Hagyom, hogy mások döntsenek helyettem.','Inkább elfojtom a haragomat, mint hogy konfliktus legyen.','Mások szükségletei mindig fontosabbak az enyémnél.','Nem merek nemet mondani, félek, hogy elutasítanak.']},
  {id:'detached',cat:'coping',name:'Elszakadó védő',en:'Detached Protector',color:'#7c2d3c',bg:'#fecdd322',
    desc:'Érzelmi falat épít. Disszociáció, "üresség", "minden rendben" álca.',
    items:['Érzelmileg távol érzem magam másoktól és magamtól.','Néha semmit sem érzek — mintha üres lennék.','Elzárom magam az érzéseimtől, amikor túl sok lesz.','Inkább egyedül vagyok, mint hogy másokra szoruljak.','Tagadom, hogy fáj, akkor is, ha fáj.']},
  {id:'soother',cat:'coping',name:'Elterelő öncsillapító',en:'Detached Self-Soother',color:'#9f1239',bg:'#fecdd333',
    desc:'A belső kényelmetlenséget külső eszközökkel csillapítja: evés, képernyő, alkohol.',
    items:['Az evésbe menekülök, ha rosszul érzem magam.','Órákat töltök képernyő előtt, hogy ne kelljen érezni.','Túldolgozom magam, hogy elkerüljem az érzéseimet.','Elveszek egy tevékenységben, hogy elmeneküljek magam elől.','Olyan dolgokat csinálok, amiket később megbánok, csak hogy ne érezzek.']},
  {id:'grandiose',cat:'coping',name:'Túlkompenzáló önfelfújó',en:'Self-Aggrandizer',color:'#a21caf',bg:'#f5d0fe22',
    desc:'A belső sebezhetőséget grandiozitással fedi. Kompenzatorikus struktúra.',
    items:['Jobb vagyok, mint a legtöbb ember.','Megérdemlem a különleges bánásmódot.','Lenézem a "gyengéket".','Mindent kontroll alatt akarok tartani.','Nem érdekel, mit gondolnak rólam mások.']},
  {id:'bully',cat:'coping',name:'Támadó',en:'Bully and Attack',color:'#7f1d1d',bg:'#fecaca22',
    desc:'A túlkompenzálás agresszív verziója: megfélemlítés, kontrolláló viselkedés.',
    items:['Megijesztem az embereket, hogy ne bántsanak.','Inkább én támadok először, mielőtt más tehetné.','Ha valaki megsért, bosszút állok.','Élvezem, ha mások félnek tőlem — kontrollt ad.','Fenyegető vagyok konfliktusban.']},
  {id:'punitive',cat:'parent',name:'Büntető szülő',en:'Punitive Parent',color:'#1e293b',bg:'#e2e8f033',
    desc:'A belső kritikus hang — önítélet, "haszontalan vagyok".',
    items:['Belülről szigorú, kritikus hangot hallok magammal szemben.','Úgy érzem, valami alapvetően rossz van bennem.','Bűnösnek érzem magam a hibáimért, akkor is, ha kicsik.','Megérdemlem a büntetést, ha rosszul csinálok valamit.','Szigorúbb vagyok magammal, mint bárki más lenne velem.']},
  {id:'demanding',cat:'parent',name:'Követelő szülő',en:'Demanding Parent',color:'#334155',bg:'#e2e8f033',
    desc:'A "sose elég jó" belső hang. Perfekcionizmus, teljesítmény-kényszer.',
    items:['Soha nem érzem, hogy elég jó lennék.','Mindig többet kellene tennem, mint amennyit teszek.','Nem engedhetem meg magamnak a pihenést, amíg nem végeztem a feladatokkal.','Az értékem a teljesítményemhez van kötve.','A "elég jó" nem elég — a tökéletest várom el magamtól.']},
  {id:'healthy',cat:'healthy',name:'Egészséges felnőtt',en:'Healthy Adult',color:'#065f46',bg:'#d1fae522',
    desc:'Az integráló, gondoskodó, határtartó rész.',
    items:['Tudom, mire van szükségem érzelmileg és fizikailag.','Vigyázok magamra egészségesen.','Tudok határt szabni, ha kell.','Reális elvárásokat támasztok magammal szemben.','Segítséget kérek, ha szükségem van rá.']},
  {id:'wise',cat:'healthy',name:'Bölcs felnőtt',en:'Wise Adult',color:'#047857',bg:'#d1fae533',
    desc:'A tudatos, reflexív, döntésképes rész. Integratív, nem érzelmi.',
    items:['Amikor felindult vagyok, tudom lassítani és átgondolni a helyzetet.','Meg tudom nevezni, mi zajlik bennem érzelmileg.','Együttérzek magammal a nehéz pillanatokban is.','Tudok kapcsolódni a fontos emberekhez érett módon.','A saját értékeim szerint hozom a döntéseimet, nem impulzívan.']}
];
let counter=1;
const ITEMS=[];
MODES.forEach(m=>{m.items.forEach(t=>{ITEMS.push({n:counter++,mode:m.id,t});});});
const TOTAL=ITEMS.length;

const LIKERT=[{v:1,l:'soha'},{v:2,l:'ritkán'},{v:3,l:'néha'},{v:4,l:'gyakran'},{v:5,l:'többnyire'},{v:6,l:'mindig'}];
const CATLABELS={child:'I · Gyermek',coping:'II · Koping',parent:'III · Szülő',healthy:'IV · Egészséges'};

function scoreMode(id){
  const items=ITEMS.filter(it=>it.mode===id);
  const vals=items.map(it=>responses[it.n]).filter(v=>v!=null);
  if(!vals.length)return null;
  return {mean:vals.reduce((a,b)=>a+b,0)/vals.length, n:vals.length};
}
function bandFor(score){
  if(score<2.0)return{key:'very-low',label:'Nagyon alacsony',desc:'ritkán aktív'};
  if(score<3.0)return{key:'low',label:'Alacsony',desc:'ritkán aktiválódik'};
  if(score<4.0)return{key:'mid',label:'Közepes',desc:'időnként aktív'};
  if(score<5.0)return{key:'high',label:'Magas',desc:'gyakran aktív'};
  return{key:'very-high',label:'Nagyon magas',desc:'domináns'};
}
function __run(){
  const scores={};
  MODES.forEach(m=>{scores[m.id]=scoreMode(m.id);});
  const sorted=Object.entries(scores).sort((a,b)=>b[1].mean-a[1].mean);
  var _top=MODES.filter(m=>scores[m.id]).sort((a,b)=>scores[b.id].mean-scores[a.id].mean)[0];return {oni:{n:'SMI',h:'Legaktívabb mód: '+_top.name,d:Object.fromEntries(MODES.filter(m=>scores[m.id]).map(m=>[m.id,[m.name,scores[m.id].mean,1,6]]))}};
}
makeTest({
  id:"smi",key:"smi-responses-v1",name:"SMI",c1:"#7c3aed",c2:"#d4a017",
  tab:"Belső lakás",tabSub:"SMI · 65 állítás",scale:LIKERT,
  header:{"status": "valid", "statusText": "Validált eszköz alapján · helyi fordítás nem validált, tételenként még nem ellenőrzött", "eyebrow": "Schema Mode Inventory · Young, Arntz & Atkinson (2007)", "title": "A belső <em>lakás</em>", "lead": "Egy <em>schema mode</em> egy pillanatnyi belső állapot: egy \"én\", aki most éppen a szobában van. Nem személyiségjegy — hangulat, amit egy helyzet aktivál. A 13 mode négy kategóriába rendeződik: gyermek-részek, koping-stratégiák, belső szülő-hangok, és az egészséges felnőtt.", "intro": "<p><strong>Kitöltési útmutató:</strong> Olvasd el az állításokat, és értékeld 1–6 skálán, mennyire jellemzőek rád <em>általában</em>, az utóbbi 6 hónapban. A magas pontszám azt jelenti, hogy az a mode gyakran aktív — nem \"rossz\", csak jelenlévő.</p>"},
  sections:MODES.map(m=>({title:'<em>'+m.name+'</em> · '+m.en,desc:CATLABELS[m.cat]+' — '+m.desc,items:ITEMS.filter(it=>it.mode===m.id).map(it=>({s:m.id,t:it.t}))})),
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

/* ═══════════ 3. TAS-20 — ÉRZELMI SZÓTÁR ═══════════ */
(function(){

const ITEMS = [
  {n:1, sub:'DIF', t:'Gyakran nem tudom, milyen érzést élek meg éppen.'},
  {n:2, sub:'DDF', t:'Nehéz megtalálnom a megfelelő szavakat az érzéseimre.'},
  {n:3, sub:'DIF', t:'Vannak testi érzéseim, amiket még az orvosok sem tudnak megmagyarázni.'},
  {n:4, sub:'DDF', t:'Könnyen le tudom írni az érzéseimet.', rev:true},
  {n:5, sub:'EOT', t:'Inkább elemezem a problémákat, mint hogy csak leírjam őket.', rev:true},
  {n:6, sub:'DIF', t:'Amikor felkavart állapotban vagyok, nem tudom, szomorú vagyok-e, dühös vagy megijedt.'},
  {n:7, sub:'DIF', t:'Gyakran zavarba jönnek a testemben keletkező érzések.'},
  {n:8, sub:'EOT', t:'Inkább hagyom, hogy a dolgok megtörténjenek, mint hogy megértsem, miért alakultak úgy, ahogy.'},
  {n:9, sub:'DIF', t:'Vannak érzéseim, amiket nem tudok pontosan azonosítani.'},
  {n:10, sub:'EOT', t:'Az érzelmekkel való kapcsolatban lenni fontos.', rev:true},
  {n:11, sub:'DDF', t:'Nehezen tudom leírni, mit érzek az emberekkel kapcsolatban.'},
  {n:12, sub:'DDF', t:'Azt mondják nekem, jobban le kellene írnom az érzéseimet.'},
  {n:13, sub:'DIF', t:'Nem tudom, mi zajlik bennem.'},
  {n:14, sub:'DIF', t:'Gyakran nem tudom, miért vagyok dühös.'},
  {n:15, sub:'EOT', t:'Inkább a mindennapi tevékenységeikről beszélgetek az emberekkel, mint az érzéseikről.'},
  {n:16, sub:'EOT', t:'Inkább "könnyed" szórakoztató műsorokat nézek, mint pszichológiai drámákat.'},
  {n:17, sub:'DDF', t:'Nehéz a legbelső érzéseimet megosztanom, még közeli barátokkal is.'},
  {n:18, sub:'EOT', t:'Csendes pillanatokban is közel tudom érezni magam valakihez.', rev:true},
  {n:19, sub:'EOT', t:'Az érzéseim vizsgálatát hasznosnak találom a személyes problémáim megoldásában.', rev:true},
  {n:20, sub:'EOT', t:'A rejtett jelentések keresése filmekben vagy színdarabokban elrontja számomra az élvezetet.'}
];
const TOTAL=ITEMS.length;
const LIKERT=[{v:1,l:'egyáltalán nem'},{v:2,l:'inkább nem'},{v:3,l:'semleges'},{v:4,l:'inkább igen'},{v:5,l:'teljesen'}];

function scoreItem(item){const raw=responses[item.n];if(raw==null)return null;return item.rev?(6-raw):raw;}
function scoreTotal(){return ITEMS.reduce((sum,it)=>sum+scoreItem(it),0);}
function scoreSub(id){return ITEMS.filter(it=>it.sub===id).reduce((sum,it)=>sum+scoreItem(it),0);}
function totalBand(score){
  if(score<=51)return{key:'none',label:'Alacsonyabb tartomány',color:'#065f46',desc:'Az érzelmek felismerése és megnevezése általában könnyen megy — helyi olvasási sáv, nem diagnózis'};
  if(score<=60)return{key:'possible',label:'Átmeneti tartomány',color:'#b8912e',desc:'Helyzettől függően nehezebb lehet az érzelmek felismerése és megnevezése — helyi olvasási sáv, nem diagnózis'};
  return{key:'yes',label:'Magasabb tartomány',color:'#7c2d3c',desc:'Gyakoribb nehézség az érzelmek felismerésében és megnevezésében — a 61-es határ a szakirodalomban használt érték, a helyi fordítás nem validált; nem diagnózis'};
}
function subBand(id, score){
  const cutoffs={DIF:{high:18,max:35},DDF:{high:13,max:25},EOT:{high:23,max:40}};
  const c=cutoffs[id];
  if(score<=c.high*0.7)return{key:'low',label:'Alacsony',color:'#065f46'};
  if(score<=c.high)return{key:'mid',label:'Közepes',color:'#b8912e'};
  return{key:'high',label:'Magas',color:'#7c2d3c'};
}
const SUB_META={
  DIF:{name:'Érzelmek azonosításának nehézsége',short:'DIF',en:'Difficulty Identifying Feelings',max:35},
  DDF:{name:'Érzelmek leírásának nehézsége',short:'DDF',en:'Difficulty Describing Feelings',max:25},
  EOT:{name:'Kifelé irányuló gondolkodás',short:'EOT',en:'Externally-Oriented Thinking',max:40}
};
function __run(){
  const total=scoreTotal();
  const scores={DIF:scoreSub('DIF'),DDF:scoreSub('DDF'),EOT:scoreSub('EOT')};
  return {oni:{n:'TAS-20',h:totalBand(total).label,d:{total:['TAS-20 összpontszám',total,20,100],DIF:[SUB_META.DIF.name,scores.DIF,7,35],DDF:[SUB_META.DDF.name,scores.DDF,5,25],EOT:[SUB_META.EOT.name,scores.EOT,8,40]}}};
}
makeTest({
  id:"tas",key:"tas-20-responses-v1",name:"TAS-20",c1:"#10b981",c2:"#2563eb",
  tab:"Érzelmi szótár",tabSub:"TAS-20 · 20 állítás",scale:LIKERT,
  header:{"status": "valid", "statusText": "Validált eszköz alapján · helyi fordítás nem validált, tételenként még nem ellenőrzött", "eyebrow": "Toronto Alexithymia Scale · Bagby, Parker & Taylor (1994)", "title": "Az érzelmi <em>szótár</em>", "lead": "Az <em>alexitímia</em> nem érzelemhiány. A rendszered ugyanúgy termel érzelmeket — csak a <strong>szótár</strong>, ami észlelhető, azonosítható, kimondható jelenségekké alakítja, hiányos. Az érzelem ott van; a szó, ami rá vonatkoznék, nincs.", "intro": "<p><strong>Kitöltési útmutató:</strong> Olvasd el az állításokat, és értékeld 1–5 skálán, mennyire igaz rád <em>általában</em>. Nem egy adott pillanatra — általánosan.</p>\n      <p>A 20 itemből 5 fordított pontozású. A rendszer kezeli.</p>\n      <div class=\"likert-row\">\n        <div><span>1</span> egyáltalán nem</div>\n        <div><span>2</span> inkább nem</div>\n        <div><span>3</span> semleges</div>\n        <div><span>4</span> inkább igen</div>\n        <div><span>5</span> teljesen</div>\n      </div>"},
  sections:[{title:'',desc:'',items:ITEMS.map(it=>({t:it.t,domain:it.scale||it.sub,reverse:it.rev}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

}
