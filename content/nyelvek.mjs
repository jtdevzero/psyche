let responses={}
import {makeTest,H} from '../engine.mjs'

{


/* nyelvek hub — a kézzel írt nyelvek.html-ből átköltöztetve. A pontozó és az eredményoldal-kód változatlan. */
/* közös diagram-segéd a régi oldalról (radar) */



/* ═══════════ 1. LOVE LANGUAGES ═══════════ */
(function(){

// 5 kategória:
// A = Words of Affirmation (elismerő szavak)
// B = Quality Time (minőségi idő)
// C = Receiving Gifts (ajándék)
// D = Acts of Service (szolgálat)
// E = Physical Touch (érintés)
// 30 pair × 2 option = 60 items, mindegyik kategória 12-szer szerepel
const PAIRS = [
  {n:1,  a:{c:'A',t:'Szeretem, ha a partnerem kedves szavakkal fejezi ki, hogy értékel.'}, b:{c:'E',t:'Szeretem, ha a partnerem megérint, például átölel vagy megfog kézen.'}},
  {n:2,  a:{c:'B',t:'Szeretem, ha csak együtt vagyunk, minden más nélkül.'},        b:{c:'D',t:'Szeretem, ha a partnerem segít nekem egy feladatban.'}},
  {n:3,  a:{c:'C',t:'Szeretem, ha a partnerem egy kis meglepetéssel lep meg.'},     b:{c:'B',t:'Szeretem, ha valóban meghallgat, amikor beszélek hozzá.'}},
  {n:4,  a:{c:'D',t:'Szeretem, ha a partnerem elvégez valamit, amit én is megtehetnék.'}, b:{c:'C',t:'Szeretem, ha a partnerem gondolt rám és hozott valamit.'}},
  {n:5,  a:{c:'E',t:'Szeretem, ha a partnerem megsimogatja a hátamat vagy kezembe fogja a kezem.'}, b:{c:'A',t:'Szeretem, ha kimondja, hogy szeret.'}},
  {n:6,  a:{c:'A',t:'Szeretem, ha kifejezetten dicsér valamiért, amit tettem.'}, b:{c:'B',t:'Szeretem, ha együtt csinálunk valamit, csak mi ketten.'}},
  {n:7,  a:{c:'C',t:'A megfontolt ajándék többet jelent nekem, mint sok más gesztus.'}, b:{c:'E',t:'A gyengéd érintés többet jelent nekem, mint sok más gesztus.'}},
  {n:8,  a:{c:'D',t:'Amikor a partnerem elvégez helyettem egy háztartási feladatot, szeretve érzem magam.'}, b:{c:'A',t:'Amikor bókol, szeretve érzem magam.'}},
  {n:9,  a:{c:'B',t:'Szeretem, amikor félreteszi a telefonját, és csak rám figyel.'}, b:{c:'C',t:'Szeretem, amikor egy apró ajándékkal kifejezi, hogy gondolt rám.'}},
  {n:10, a:{c:'A',t:'Az elismerő szavak, hogy jól végeztem valamit, sokat jelentenek nekem.'}, b:{c:'D',t:'Amikor a partnerem tesz értem valamit, amitől megkönnyíti a napom, sokat jelent.'}},
  {n:11, a:{c:'B',t:'Szeretek hosszan beszélgetni a partneremmel.'}, b:{c:'E',t:'Szeretem, ha a partnerem közel ül hozzám, és fizikai kapcsolatban vagyunk.'}},
  {n:12, a:{c:'E',t:'A gyengéd érintés a nap folyamán megerősít.'}, b:{c:'A',t:'A partnerem kedves szavai a nap folyamán megerősítenek.'}},
  {n:13, a:{c:'C',t:'Fontos nekem, hogy a partnerem megünnepeljen születésnapokat vagy évfordulókat egy ajándékkal.'}, b:{c:'D',t:'Fontos nekem, hogy a partnerem segítsen a heti terheim csökkentésében.'}},
  {n:14, a:{c:'A',t:'Szeretem hallani, hogy szép vagyok / jó vagyok / a partnerem büszke rám.'}, b:{c:'B',t:'Szeretem, ha egy egész estét együtt tölthetünk, csak mi ketten.'}},
  {n:15, a:{c:'D',t:'Ha a partnerem elvégez valamit, ami rám vár, felesleg nélkül érzem, hogy törődik.'}, b:{c:'C',t:'Ha egy váratlan, gondos ajándékot kapok, érzem, hogy törődik.'}},
  {n:16, a:{c:'E',t:'A csók, ölelés, hozzáérés hitelesíti, hogy szeret.'}, b:{c:'B',t:'A megosztott idő és a jelenlét hitelesíti, hogy szeret.'}},
  {n:17, a:{c:'C',t:'Egy ajándékkor a "gondoltál rám" számít igazán.'}, b:{c:'A',t:'Egy elismerő mondat, hogy "látom, mit teszel", számít igazán.'}},
  {n:18, a:{c:'A',t:'A dicséret és bátorítás energiát ad.'}, b:{c:'D',t:'Amikor a partnerem levesz rólam egy feladatot, energiát kapok.'}},
  {n:19, a:{c:'D',t:'A partnerem a szeretetét megmutatja azzal, hogy segít nekem konkrét dolgokban.'}, b:{c:'E',t:'A partnerem a szeretetét megmutatja azzal, hogy fizikailag közel van hozzám.'}},
  {n:20, a:{c:'B',t:'Az együtt töltött, megosztott idő az elsődleges szeretet-forrás.'}, b:{c:'A',t:'A kimondott elismerő szavak az elsődleges szeretet-forrás.'}},
  {n:21, a:{c:'E',t:'A rendszeres fizikai kontaktus (pl. napi ölelés) fontos nekem.'}, b:{c:'C',t:'A rendszeres apró figyelmességek (pl. hozott kávé) fontosak nekem.'}},
  {n:22, a:{c:'C',t:'Egy ajándékot, amit a partnerem gondosan kiválasztott, sokáig őrzök.'}, b:{c:'B',t:'Egy közös élményt, amit együtt éltünk át, sokáig őrzök.'}},
  {n:23, a:{c:'D',t:'Ha a partnerem elvégez egy szívességet nekem, ez fontos szeretet-jel.'}, b:{c:'B',t:'Ha a partnerem félreteszi a napját, hogy velem legyen, ez fontos szeretet-jel.'}},
  {n:24, a:{c:'C',t:'A partnerem apró figyelmességei (egy virág, egy kártya) hitelesítik a szeretetét.'}, b:{c:'D',t:'A partnerem gyakorlati segítsége (elvégzett feladat) hitelesíti a szeretetét.'}},
  {n:25, a:{c:'B',t:'A megosztott csendben ülés is szeretet-forma.'}, b:{c:'E',t:'A gyengéd érintés csend közben szeretet-forma.'}},
  {n:26, a:{c:'A',t:'Egy szeretem-üzenet írásban is sokat jelent.'}, b:{c:'C',t:'Egy meglepetés-tárgy vagy virág sokat jelent.'}},
  {n:27, a:{c:'E',t:'Amikor a partnerem hozzám bújik, elhiszem, hogy szeret.'}, b:{c:'D',t:'Amikor a partnerem tesz valamit értem, elhiszem, hogy szeret.'}},
  {n:28, a:{c:'A',t:'A szavak — ha őszinték — legmélyebbre hatnak.'}, b:{c:'E',t:'Az érintés — ha gyengéd — legmélyebbre hat.'}},
  {n:29, a:{c:'B',t:'Fontosabb nekem, hogy jelen legyünk együtt, mint hogy sokat beszéljünk.'}, b:{c:'C',t:'Fontosabb nekem, hogy a partnerem konkrétan mutassa a szeretetét tárgyakkal.'}},
  {n:30, a:{c:'D',t:'A "tettek beszélnek hangosabban a szavaknál" — nekem pont ez igaz.'}, b:{c:'E',t:'A test emlékezik — nekem a fizikai közelség beszél a leghangosabban.'}}
];
const TOTAL=PAIRS.length;

function scores(){
  const s={A:0,B:0,C:0,D:0,E:0};
  Object.values(responses).forEach(code=>{if(s[code]!==undefined)s[code]++;});
  return s;
}
const CATEGORIES = {
  A:{name:'Elismerő szavak',en:'Words of Affirmation',color:'#b8912e',desc:'A szeretet szavakkal — dicséret, bátorítás, "szeretlek", elismerés. Egy őszinte "büszke vagyok rád" több nálad, mint egy órányi együttlét szavak nélkül.'},
  B:{name:'Minőségi idő',en:'Quality Time',color:'#7c2d3c',desc:'Az osztatlan, jelenléttel töltött együttlét. A telefon félretéve, figyelem rád fókuszálva. Fontos: nem a mennyiség — a minőség.'},
  C:{name:'Ajándék elfogadása',en:'Receiving Gifts',color:'#065f46',desc:'Nem az ajándék értéke, hanem az, hogy a másik <em>gondolt rád</em>. Egy szedett virág, egy megjegyzett kedvenc dolgod. A tárgy a szeretet szimbóluma.'},
  D:{name:'Szolgálat',en:'Acts of Service',color:'#1e3a8a',desc:'"Tettek beszélnek hangosabban a szavaknál." A partner elvégez valamit, amivel megkönnyíti a napodat — mos, főz, elintéz. Ez a szeretet gyakorlati jele.'},
  E:{name:'Fizikai érintés',en:'Physical Touch',color:'#9f1239',desc:'A gyengéd kontaktus — ölelés, kézfogás, simogatás, csók. Nem szexuális elsősorban — jelenlét-érintés. A test emlékezik.'}
};
function __run(){
  const s=scores();
  const sorted=Object.entries(s).sort((a,b)=>b[1]-a[1]);
  let rankHtml='<h3>A te <em>nyelv-rangsorod</em></h3>';
  return {oni:{n:'Szeretetnyelvek',h:CATEGORIES[sorted[0][0]].name,d:Object.fromEntries(Object.keys(CATEGORIES).map(k=>[k,[CATEGORIES[k].name,s[k],0,12]]))}};
}
makeTest({
  id:"love",key:"love-responses-v1",name:"Szeretetnyelvek",c1:"#d4a017",c2:"#e11d48",
  tab:"Szeretetnyelv",tabSub:"Love Languages · 30 pár",scale:typeof SCALE!=="undefined"?SCALE:[],
  header:{"status": "model", "statusText": "Terápiás önreflexiós keret · nem mérőeszköz", "eyebrow": "The 5 Love Languages · Gary Chapman (1992)", "title": "A te szeretet-<em>nyelvedː</em>", "lead": "Chapman öt kategóriát ír le, ahogyan az emberek a szeretetet elsődlegesen <em>kapják</em> és megélik: elismerő szavak, minőségi idő, ajándék elfogadása, szolgálat és fizikai érintés. A saját elsődleges nyelved gyakran eltér a partneredétől — a párkapcsolati félreértések nagy része innen származik: mindketten \"adjátok a szeretetet\", csak épp más nyelven, mint amit a másik ért.", "intro": "<p><strong>Kitöltési útmutató:</strong> 30 páros. Mindegyiknél <em>válaszd ki azt az egyetlen opciót</em>, amelyet inkább szeretnél. Nem \"melyik igaz\" — melyiket kívánnád. Ha mindkettőt akarod, válaszd azt, amelyik erősebben szól hozzád.</p>\n      <p>Ne gondolkodj sokat — az első reakció a leghitelesebb.</p>"},
  sections:[{title:'',desc:'',items:PAIRS.map(p=>({t:'Melyik szólít meg jobban?',opts:[{t:p.a.t,v:p.a.c},{t:p.b.t,v:p.b.c}]}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

/* ═══════════ 2. APOLOGY LANGUAGES ═══════════ */
(function(){

// 5 kategória:
// R = Expressing Regret (sajnálat kifejezése)
// A = Accepting Responsibility (felelősség vállalása)
// M = Making Restitution (jóvátétel)
// P = Genuinely Repenting (őszinte megbánás — nem-ismétlés)
// F = Requesting Forgiveness (bocsánat kérése)
// 20 pair × 2 = 40 items, 8 minden kategóriában
const PAIRS = [
  {n:1, a:{c:'R',t:'"Sajnálom, hogy megbántottalak — látom, hogy fáj."'}, b:{c:'A',t:'"Igazad volt, hibáztam, nem kellett volna."'}},
  {n:2, a:{c:'M',t:'"Mit tehetek, hogy jóvátegyem?"'}, b:{c:'P',t:'"Ígérem, dolgozom rajta, hogy ez ne ismétlődjön."'}},
  {n:3, a:{c:'F',t:'"Kérlek, bocsáss meg."'}, b:{c:'R',t:'"Nagyon sajnálom, hogy ez történt."'}},
  {n:4, a:{c:'A',t:'"Elismerem: én tettem rosszul."'}, b:{c:'M',t:'"Szeretném helyrehozni — mondd, mit tegyek."'}},
  {n:5, a:{c:'P',t:'"Nem így akartam viselkedni; ez nem az én értékrendem."'}, b:{c:'F',t:'"Elfogadnád a bocsánatkérésemet?"'}},
  {n:6, a:{c:'R',t:'A "sajnálom" — ha érzelemmel mondja — sokat jelent nekem.'}, b:{c:'A',t:'A "hibáztam" — ha nyíltan kimondja — sokat jelent nekem.'}},
  {n:7, a:{c:'M',t:'Számomra a konkrét jóvátétel — egy tett — a bocsánatkérés lényege.'}, b:{c:'P',t:'Számomra az "nem fog újra megtörténni" ígéret — és a betartása — a bocsánatkérés lényege.'}},
  {n:8, a:{c:'F',t:'Akkor tudom lezárni, ha a partnerem konkrétan kéri, hogy bocsássak meg.'}, b:{c:'R',t:'Akkor tudom lezárni, ha érzem, hogy tényleg sajnálja.'}},
  {n:9, a:{c:'A',t:'A felelősség-elhárítás ("igen, de te is...") nálam megsemmisíti a bocsánatkérést.'}, b:{c:'M',t:'A gyakorlati jóvátétel hiánya ("csak sajnálom, de nem csinálok semmit") nálam megsemmisíti a bocsánatkérést.'}},
  {n:10, a:{c:'P',t:'Az ismétlődés — ha újra megcsinálja — nálam megsemmisíti a bocsánatkérést.'}, b:{c:'F',t:'A "kérlek, bocsáss meg" hiánya nálam megsemmisíti a bocsánatkérést.'}},
  {n:11, a:{c:'R',t:'Az érzelmi őszinteség — a "látom, mit tettem veled" — kulcs.'}, b:{c:'A',t:'A tulajdonosság — az "én voltam a hibás, nem a körülmény" — kulcs.'}},
  {n:12, a:{c:'M',t:'A cselekvő javítás — "mit tegyek?" — kulcs.'}, b:{c:'F',t:'A tényleges kérés — "megbocsátasz?" — kulcs.'}},
  {n:13, a:{c:'P',t:'A rendszer-szintű változás — "megnézem, mit tanulok belőle" — kulcs.'}, b:{c:'R',t:'A puszta megbánás-kifejezés — "annyira sajnálom" — kulcs.'}},
  {n:14, a:{c:'A',t:'Az "elismerem, hogy tévedtem" mondat átbillenti a helyzetet.'}, b:{c:'M',t:'A "megcsinálom, amit lehet" cselekvés átbillenti a helyzetet.'}},
  {n:15, a:{c:'F',t:'Csak a formális bocsánatkérés (a "kérlek, bocsáss meg" verbális aktus) zárja le a fejezetet.'}, b:{c:'P',t:'Csak az idő-alapú bizonyíték ("nem történt meg újra 3 hónapig") zárja le a fejezetet.'}},
  {n:16, a:{c:'R',t:'Amikor sír vagy megrendül, elhiszem, hogy fáj neki, amit tett.'}, b:{c:'A',t:'Amikor tisztán kimondja "hibás voltam", elhiszem, hogy elismerte.'}},
  {n:17, a:{c:'M',t:'A jóvátétel-tett többet ér, mint száz "sajnálom".'}, b:{c:'F',t:'A kérés — hogy megbocsássak — többet ér, mint száz "sajnálom".'}},
  {n:18, a:{c:'P',t:'Egy hosszan tartó viselkedés-változás — az igazi bocsánatkérés.'}, b:{c:'R',t:'Egy őszinte könnyes-szemű pillanat — az igazi bocsánatkérés.'}},
  {n:19, a:{c:'F',t:'"Megbocsátasz?" — ez az egyik legnehezebb és legfontosabb kérdés.'}, b:{c:'M',t:'"Mit csináljak?" — ez az egyik legnehezebb és legfontosabb kérdés.'}},
  {n:20, a:{c:'A',t:'Az önkritika — "látom, mit rontottam el" — a bocsánatkérés magja.'}, b:{c:'P',t:'A jövőre irányuló szándék — "megváltozom" — a bocsánatkérés magja.'}}
];
const TOTAL=PAIRS.length;

function scores(){
  const s={R:0,A:0,M:0,P:0,F:0};
  Object.values(responses).forEach(code=>{if(s[code]!==undefined)s[code]++;});
  return s;
}
const APO_CATS = {
  R:{name:'Sajnálat kifejezése',en:'Expressing Regret',color:'#7c2d3c',desc:'"Sajnálom, hogy fájdalmat okoztam." Az érzelmi kifejezés — a másik fájdalmának elismerése — a bocsánatkérés lényege. Számít, hogy meg is látja, mit tett.'},
  A:{name:'Felelősség vállalása',en:'Accepting Responsibility',color:'#b8912e',desc:'"Én tettem rosszul." Nincs mentegetőzés, nincs "de te is...". A tiszta önelismerés — hogy én voltam a hibás — a bocsánatkérés lényege.'},
  M:{name:'Jóvátétel',en:'Making Restitution',color:'#065f46',desc:'"Mit tehetek?" A gyakorlati javítás — egy konkrét tett — kell ahhoz, hogy elhiggyem: komolyan gondolja. A szó önmagában kevés.'},
  P:{name:'Őszinte megbánás',en:'Genuinely Repenting',color:'#1e3a8a',desc:'"Nem fog újra megtörténni." A jövőre irányuló szándék — és a betartása — teszi hitelessé. Az ismétlődés megsemmisíti a bocsánatkérést.'},
  F:{name:'Bocsánat kérése',en:'Requesting Forgiveness',color:'#9f1239',desc:'"Kérlek, bocsáss meg." A tényleges kérdés — a formális aktus — kell ahhoz, hogy le lehessen zárni. A kimondás számít.'}
};
function __run(){
  const s=scores();
  const sorted=Object.entries(s).sort((a,b)=>b[1]-a[1]);
  let rankHtml='<h3>A te <em>bocsánat-nyelv rangsorod</em></h3>';
  return {oni:{n:'Bocsánatkérési nyelvek',h:APO_CATS[sorted[0][0]].name,d:Object.fromEntries(Object.keys(APO_CATS).map(k=>[k,[APO_CATS[k].name,s[k],0,8]]))}};
}
makeTest({
  id:"apo",key:"apo-responses-v1",name:"Bocsánatkérési nyelvek",c1:"#2563eb",c2:"#10b981",
  tab:"Bocsánatkérés",tabSub:"Apology Languages · 20 pár",scale:typeof SCALE!=="undefined"?SCALE:[],
  header:{"status": "model", "statusText": "Terápiás önreflexiós keret · nem mérőeszköz", "eyebrow": "The 5 Languages of Apology · Chapman & Thomas (2006)", "title": "A te bocsánat-<em>nyelved</em>", "lead": "Amikor valaki megbántott, mi kell ahhoz, hogy a bocsánatkérése <em>őszintének</em> hangozzon? Chapman és Thomas öt kategóriát ír le: sajnálat kifejezése, felelősség vállalása, jóvátétel, őszinte megbánás, bocsánat kérése. Egy \"sajnálom\" különböző emberek számára különböző dolgot jelent — és ha a partnered nem a te nyelveden bocsánatot kér, még ha jó szándékkal is, a konfliktus nem oldódik meg.", "intro": "<p><strong>Kitöltési útmutató:</strong> 20 páros — mindegyiknél a bocsánatkérés két lehetséges formáját olvasod. <em>Válaszd ki azt, amelyik számodra jobban hitelesen hangzik</em> — amelyiktől úgy éreznéd, valóban rendbe akarja tenni a dolgot.</p>"},
  sections:[{title:'',desc:'',items:PAIRS.map(p=>({t:'Melyik hitelesebb bocsánatkérés számodra?',opts:[{t:p.a.t,v:p.a.c},{t:p.b.t,v:p.b.c}]}))}],
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

/* ═══════════ 3. IMAGO ═══════════ */
(function(){

// 4 szakasz, 57 item, 0-3 skála
const ITEMS = [
  // Part A: 20 negatív gondozó-vonás
  {n:1,  s:'NEG', t:'kritikus'},
  {n:2,  s:'NEG', t:'elutasító'},
  {n:3,  s:'NEG', t:'kontrolláló'},
  {n:4,  s:'NEG', t:'hideg / érzelmileg távoli'},
  {n:5,  s:'NEG', t:'kiszámíthatatlan'},
  {n:6,  s:'NEG', t:'ítélkező'},
  {n:7,  s:'NEG', t:'érzelmileg elérhetetlen'},
  {n:8,  s:'NEG', t:'domináns / erőszakos'},
  {n:9,  s:'NEG', t:'gyakran mérges'},
  {n:10, s:'NEG', t:'túlaggódó / szorongó'},
  {n:11, s:'NEG', t:'szigorú / merev'},
  {n:12, s:'NEG', t:'túl megengedő / határok nélkül'},
  {n:13, s:'NEG', t:'elhanyagoló'},
  {n:14, s:'NEG', t:'verbálisan bántó'},
  {n:15, s:'NEG', t:'manipulatív'},
  {n:16, s:'NEG', t:'közömbös / érdektelen'},
  {n:17, s:'NEG', t:'versengő velem'},
  {n:18, s:'NEG', t:'önös / saját magával foglalkozó'},
  {n:19, s:'NEG', t:'perfekcionista velem szemben'},
  {n:20, s:'NEG', t:'megszégyenítő'},
  // Part B: 12 pozitív gondozó-vonás
  {n:21, s:'POS', t:'szerető'},
  {n:22, s:'POS', t:'támogató'},
  {n:23, s:'POS', t:'érzelmileg jelenlévő'},
  {n:24, s:'POS', t:'védelmező'},
  {n:25, s:'POS', t:'elfogadó (feltétel nélkül)'},
  {n:26, s:'POS', t:'meleg / érintős'},
  {n:27, s:'POS', t:'játékos / humoros'},
  {n:28, s:'POS', t:'megbízható / kiszámítható'},
  {n:29, s:'POS', t:'bátorító / önbizalom-adó'},
  {n:30, s:'POS', t:'konzisztens / stabil'},
  {n:31, s:'POS', t:'együttérző'},
  {n:32, s:'POS', t:'érdeklődő irántam'},
  // Part C: 15 gyermekkori sérülés / frusztráció
  {n:33, s:'WND', t:'Elhagyatottnak / magányosnak éreztem magam.'},
  {n:34, s:'WND', t:'Nem éreztem, hogy elég vagyok — akármit is teszek.'},
  {n:35, s:'WND', t:'Túl sokat kritizáltak.'},
  {n:36, s:'WND', t:'Nem hallgattak meg, ha próbáltam elmondani, mit érzek.'},
  {n:37, s:'WND', t:'Túl sok elvárás volt rajtam — teljesítmény, jó viselkedés.'},
  {n:38, s:'WND', t:'Ítélkeztek felettem — sokszor mielőtt meghallgattak volna.'},
  {n:39, s:'WND', t:'Kontroll alatt tartottak — nem volt tér nekem magamnak.'},
  {n:40, s:'WND', t:'Nem éreztem biztonságban magam — érzelmileg vagy fizikailag.'},
  {n:41, s:'WND', t:'Érzelmi távolság volt köztem és a gondozóim között.'},
  {n:42, s:'WND', t:'Verbális bántalmazás — kiabálás, megszégyenítés, sértegetés — volt jelen.'},
  {n:43, s:'WND', t:'Alultámogatva éreztem magam a fejlődésemben.'},
  {n:44, s:'WND', t:'Nem érdekelte őket, mit érzek — csak a viselkedésem.'},
  {n:45, s:'WND', t:'Túl sokat kellett teljesítenem, hogy szeretve érezzem magam.'},
  {n:46, s:'WND', t:'Ott voltak fizikailag, de nem érzelmileg — "üres jelenlét".'},
  {n:47, s:'WND', t:'Egymással veszekedtek, én lettem a néma tanú vagy közvetítő.'},
  // Part D: 10 kielégítetlen szükséglet
  {n:48, s:'NEED', t:'Biztonság-érzet — a "minden rendben van" alapélmény.'},
  {n:49, s:'NEED', t:'Feltétel nélküli szeretet — akkor is szeretnek, ha "rossz vagyok".'},
  {n:50, s:'NEED', t:'Elfogadás — pontosan úgy, ahogy vagyok, változtatás-igény nélkül.'},
  {n:51, s:'NEED', t:'Meghallgatás — valóban, figyelemmel, ítélet nélkül.'},
  {n:52, s:'NEED', t:'Autonómia — hely és tér, hogy saját döntéseket hozzak.'},
  {n:53, s:'NEED', t:'Játékosság-tér — nem kellett mindig komolynak / hasznosnak lenni.'},
  {n:54, s:'NEED', t:'Érzelmi közelség — nyíltan megélt kapcsolódás.'},
  {n:55, s:'NEED', t:'Fizikai érintés — ölelés, közelség, testi biztonság.'},
  {n:56, s:'NEED', t:'Elismerés — látták és értékelték, amit tettem.'},
  {n:57, s:'NEED', t:'Vezetés — érezhetően felnőtt jelenlét, aki tudja a dolgát.'}
];
const TOTAL=ITEMS.length;
const SCALE=[{v:0,l:'nem'},{v:1,l:'kissé'},{v:2,l:'közepesen'},{v:3,l:'nagyon'}];

const SECTIONS = {
  NEG:{title:'I. rész — Negatív gondozó-vonások',desc:'Mennyire jellemezték a fő gondozó(i)dat ezek a vonások, amikor gyermek voltál? 0 = egyáltalán nem · 3 = erősen jellemző.'},
  POS:{title:'II. rész — Pozitív gondozó-vonások',desc:'Mennyire jellemezték a fő gondozó(i)dat ezek a vonások?'},
  WND:{title:'III. rész — Gyermekkori sérülések',desc:'Mennyire élted át ezt gyermekkorodban? 0 = egyáltalán nem · 3 = erősen.'},
  NEED:{title:'IV. rész — Kielégítetlen szükségletek',desc:'Mennyire maradt <em>kielégítetlen</em> ez az igényed gyermekkorodban? 0 = megkaptad · 3 = teljesen hiányzott.'}
};

function topN(sub, n){
  return ITEMS.filter(it=>it.s===sub).map(it=>({t:it.t,v:responses[it.n]||0,n:it.n})).sort((a,b)=>b.v-a.v).filter(x=>x.v>0).slice(0,n);
}
function __run(){
  const topNeg=topN('NEG',5);
  const topPos=topN('POS',5);
  const topWnd=topN('WND',5);
  const topNeed=topN('NEED',5);
  return {oni:{n:'Imágó',h:topNeed.length?'Legerősebben jelölt szükséglet · '+topNeed[0].t.split('—')[0].trim():'Nem jelöltél meg kiemelt szükségletet.',d:Object.fromEntries(topNeed.filter(x=>x.v>0).map(x=>['n'+x.n,['Szükséglet: '+x.t.split('—')[0].trim().slice(0,40),x.v,0,3]])),x:{need:topNeed.slice(0,3).map(x=>x.t),wound:topWnd.slice(0,3).map(x=>x.t),neg:topNeg.slice(0,3).map(x=>x.t)}}};
}
makeTest({
  id:"imago",key:"imago-responses-v1",name:"Imago",c1:"#7c3aed",c2:"#d4a017",
  tab:"Imago",tabSub:"Imago · 57 item",scale:typeof SCALE!=="undefined"?SCALE:[],
  header:{"status": "model", "statusText": "Terápiás önreflexiós keret · nem mérőeszköz", "eyebrow": "Imago Self-Assessment · Harville Hendrix (Getting the Love You Want, 1988)", "title": "Az <em>imagód</em>", "lead": "Az <em>imago</em> (Hendrix fogalma) az a belső \"profil\", amit a rendszered a gyermekkori gondozóid tulajdonságaiból, sebeidből és kielégítetlen szükségleteidből épített fel — és amit <strong>felnőttként partnerekben keres</strong>, hogy meggyógyítsa. Paradox: pont azt a fájdalom-mintázatot vonzod, amit gyógyítani szeretnél. Ez nem hiba a rendszerben — ez a rendszer.", "intro": "<p><strong>Kitöltési útmutató:</strong> 4 szakaszon vezet végig, összesen 57 item. Mindegyiknél 0–3 skálán értékeld, mennyire jellemző volt / jellemző rád. Végül automatikusan generál egy <em>imago-portrét</em> — mit \"keres\" a rendszered anélkül, hogy tudná.</p>"},
  sections:(()=>{const out=[];ITEMS.forEach(it=>{let sec=out[out.length-1];if(!sec||sec.key!==it.s){sec={key:it.s,title:SECTIONS[it.s].title,desc:SECTIONS[it.s].desc,items:[]};out.push(sec);}
    const trait=it.s==='NEG'||it.s==='POS';sec.items.push({s:it.s,t:trait?'Mennyire volt jellemző: <strong>'+it.t+'</strong>':it.t});});return out;})(),
  score(R){responses={};R.items.forEach(i=>{if(i.raw!==undefined)responses[i.n]=i.raw;});return __run();},
  sum(s){return s.oni;},
});
})();

}
