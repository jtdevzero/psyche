import {shelf50,pairTests,shape50,areas50,ex50,preset50} from './resource6.mjs'
function rules50(ctx){
const store = ctx.store || {};
const last=id=>{const h=store[id];return h&&h.length?h[h.length-1]:null};
const cur=id=>{const r=last(id);return r&&(!ctx.isCur||ctx.isCur(id,r))?r:null};
let TRACK=null;
const val=(id,k)=>{const r=cur(id);if(TRACK&&r&&r.d&&r.d[k])TRACK.push([id,k]);return r&&r.d&&r.d[k]?r.d[k][1]:null};
const avgAll=id=>{const r=cur(id);if(TRACK&&r)TRACK.push([id,'*']);if(!r||!r.d)return null;const v=Object.values(r.d).map(x=>x[1]).filter(x=>typeof x==='number');return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};

/* ── Minták: legalább `min` jelzés kell ugyanabba az irányba ── */
const S=(test,label,fn)=>({test,label,fn});
const RULES=[
 {id:'anx',title:'Szorongó kötődési minta',acc:'#fb7185',min:2,
  sig:[S('ecr','ECR-R szorongás ≥ 4,5',()=>val('ecr','anx')>=4.5),S('kotodes','Mélytérkép: szorongás ≥ 50',()=>val('kotodes','anx')>=50),S('las','Mania (birtokló szeretet) ≥ 3',()=>val('las','mania')>=3),S('smi','Sebezhető gyermek mód ≥ 4',()=>val('smi','vuln')>=4),S('ysq','Elhagyatottság séma ≥ 4,5',()=>val('ysq','ab')>=4.5)],
  text:'Ezek az eredmények arra utalhatnak, hogy a kötődési rendszered érzékenyen reagál a másik elérhetőségére: távolság vagy bizonytalanság esetén gyorsabban jelenhet meg a nyugtalanság, a megerősítés keresése, a jelek figyelése.',
  q:'Felismersz magadon ilyen helyzetet az elmúlt hónapokból? Mi váltotta ki, és mi segített megnyugodni?',
  action:'Figyeld meg a következő „riasztásnál”, mi a kiváltó, és mit csinálsz utána (üzenet, ellenőrzés, visszahúzódás). Ezt a láncot érdemes terápiában vagy egy megbízható emberrel átbeszélni.'},
 {id:'avo',title:'Elkerülő kötődési minta',acc:'#60a5fa',min:2,
  sig:[S('ecr','ECR-R elkerülés ≥ 4,5',()=>val('ecr','avd')>=4.5),S('kotodes','Mélytérkép: elkerülés ≥ 50',()=>val('kotodes','avo')>=50),S('las','Ludus (játékos szeretet) ≥ 3',()=>val('las','ludus')>=3),S('smi','Elszakadó védő mód ≥ 4',()=>val('smi','detached')>=4),S('ysq','Érzelmi gátoltság séma ≥ 4,5',()=>val('ysq','ei')>=4.5)],
  text:'Ezek az eredmények arra utalhatnak, hogy a közelség nálad könnyebben élhető meg nyomásként, és a biztonságot inkább az önállóság és a kontroll adja. Ez a mélyebb érzelmi bevonódást nehezítheti.',
  q:'Van olyan kapcsolati helyzet, amikor érezted, hogy hátrébb lépsz, miközben valójában közelebb szerettél volna kerülni?',
  action:'Nézd meg, mikor húzódsz vissza: melyik helyzet után, milyen testi jelzéssel. A visszahúzódás előtti pillanat az, ahol választásod van.'},
 {id:'withdraw',title:'Kivonulás konfliktusban',acc:'#94a3b8',min:2,
  sig:[S('tki','Elkerülő konfliktusmód ≥ 3,5',()=>val('tki','avoid')>=3.5),S('gott','Falazás ≥ 3,5',()=>val('gott','stone')>=3.5),S('ecr','ECR-R elkerülés ≥ 4,5',()=>val('ecr','avd')>=4.5),S('ysq','Érzelmi gátoltság ≥ 4,5',()=>val('ysq','ei')>=4.5)],
  text:'Lehetséges, hogy feszült helyzetben hajlamos vagy lekapcsolni vagy kilépni. Ez sokszor nem tudatos döntés, hanem túlterhelődés. A másik fél viszont elutasításként élheti meg.',
  q:'Mi történik a testedben közvetlenül azelőtt, hogy egy vitából kivonulsz?',
  action:'Vezess be egy <b>bejelentett szünetet</b>: „Most túl sok, 20 perc múlva visszajövök.” A kivonulás így nem büntetésnek, hanem szabályozásnak látszik.'},
 {id:'finish',title:'Indít, de nem zár le',acc:'#fbbf24',min:2,
  sig:[S('kolbe','Gyorsindító ≥ 7',()=>val('kolbe','qs')>=7),S('kolbe','Rendszerező ≤ 4',()=>val('kolbe','ft')!==null&&val('kolbe','ft')<=4),S('bf','Lelkiismeretesség ≤ 36/60',()=>val('bf','C')!==null&&val('bf','C')<=36),S('ft','Kötelességtudó vagy Lázadó tendencia',()=>{const r=last('ft');return r&&r.x&&(r.x.primary==='O'||r.x.primary==='R')}),S('ysq','Elégtelen önkontroll séma ≥ 4,5',()=>val('ysq','is')>=4.5),S('fti','Felfedező temperamentum ≥ 38',()=>val('fti','exp')>=38),S('ips','IPS halogatás ≥ 28',()=>val('ips','total')>=28)],
  text:'Ezek a jelzések olyan mintára utalhatnak, amelyben az indítás energiája erős, a lezáráshoz szükséges struktúra gyengébb. Ilyenkor a további tervezés kevésbé segít, mint egy külső lezárási pont.',
  q:'Melyik az a 2–3 elkezdett dolog, amit most lezárhatnál, mielőtt újat kezdesz?',
  action:'A befejezést ne akaraterőre bízd: <b>külső lezárási pont</b> kell (határidő valakinek, fizetett vállalás, heti beszámoló), vagy egy Rendszerező alkatú partner. Új projekt csak egy régi lezárása után.'},
 {id:'paralysis',title:'Elemzési bénultság',acc:'#818cf8',min:2,
  sig:[S('kolbe','Tényfeltáró ≥ 7',()=>val('kolbe','ff')>=7),S('kolbe','Gyorsindító ≤ 4',()=>val('kolbe','qs')!==null&&val('kolbe','qs')<=4),S('ft','Kérdező tendencia',()=>{const r=last('ft');return r&&r.x&&r.x.primary==='Q'}),S('ysq','Könyörtelen mércék ≥ 4,5',()=>val('ysq','us')>=4.5),S('ips','IPS halogatás ≥ 28',()=>val('ips','total')>=28)],
  text:'Lehetséges, hogy a döntés előtti információgyűjtés biztonságot ad neked, de időnként a döntést helyettesíti.',
  q:'Melyik döntést halasztod most azzal, hogy még utánanézel valaminek?',
  action:'Minden döntésnél írd fel előre: <b>meddig gyűjtök, és milyen információ változtatná meg a döntést?</b> Ha a határidő lejárt, a legjobb elérhető opció mellett döntesz.'},
 {id:'autonomy',tone:'jelleg',title:'Autonómia a motor',acc:'#a78bfa',min:2,
  sig:[S('pvq','Önirányítás vezérérték (centrált ≥ 0,5)',()=>val('pvq','SD')>=0.5),S('ft','Lázadó vagy Kérdező tendencia',()=>{const r=last('ft');return r&&r.x&&(r.x.primary==='R'||r.x.primary==='Q')}),S('pvq','Konformitás alacsony (≤ −0,5)',()=>val('pvq','CO')!==null&&val('pvq','CO')<=-0.5),S('kolbe','Gyorsindító ≥ 7',()=>val('kolbe','qs')>=7)],
  text:'Ezek a jelzések arra utalhatnak, hogy a választás szabadsága és a saját út nálad energiaforrás, a kívülről ráerőltetett keretek pedig lemeríthetnek, akkor is, ha észszerűek.',
  q:'Hol érzed most kötelezőnek azt, amit akár saját választásként is felépíthetnél?',
  action:'A szükséges struktúrát <b>saját választásként</b> építsd fel: te döntöd el a szabályt, a határidőt, a formát. Munkában ott teremts értéket, ahol te határozod meg a hogyant.'},
 {id:'drive',title:'Teljesítmény-hajtás',acc:'#f59e0b',min:2,
  sig:[S('pvq','Teljesítmény érték (centrált ≥ 0,5)',()=>val('pvq','AC')>=0.5),S('ysq','Könyörtelen mércék ≥ 4,5',()=>val('ysq','us')>=4.5),S('smi','Követelő szülő mód ≥ 4',()=>val('smi','demanding')>=4),S('bf','Lelkiismeretesség ≥ 44/60',()=>val('bf','C')>=44),S('tki','Versengő konfliktusmód ≥ 3,5',()=>val('tki','comp')>=3.5),S('scs','Önítélkezés ≥ 3,5',()=>val('scs','SJ')>=3.5)],
  text:'A siker és a mérce nálad valószínűleg központi szerepű. Ez hajtóerő lehet, de ha a belső követelő hang túl erős, az eredmény ritkán érződik elégnek.',
  q:'Mikor pihentél utoljára bűntudat nélkül?',
  action:'Tegyél különbséget <b>vágy és kényszer</b> között: „Ezt azért csinálom, mert akarom, vagy mert különben nem vagyok elég?” Ahol a második, ott a mérce nem motivál, hanem büntet.'},
 {id:'emo',title:'Erős érzelmi reaktivitás',acc:'#fb7185',min:2,
  sig:[S('bf','Neuroticizmus ≥ 40/60',()=>val('bf','N')>=40),S('smi','Sebezhető gyermek ≥ 4',()=>val('smi','vuln')>=4),S('smi','Dühös gyermek ≥ 4',()=>val('smi','angry')>=4),S('ecr','ECR-R szorongás ≥ 4,5',()=>val('ecr','anx')>=4.5),S('gott','Elárasztás/falazás ≥ 3,5',()=>val('gott','stone')>=3.5),S('ders','DERS-SF összpontszám ≥ 54',()=>val('ders','total')>=54),S('ders','DERS impulzuskontroll ≥ 10',()=>val('ders','impulse')>=10)],
  text:'Ezek a jelzések arra utalhatnak, hogy az érzelmek nálad gyorsan és erősen jönnek, és nehezebben csillapodnak. Ez érzékenység, nem jellemhiba, és szabályozással jól kezelhető.',
  q:'Melyik az a helyzet, amelyben a leggyorsabban „felmegy” benned valami?',
  action:'A kulcs a <b>szabályozás a reakció előtt</b>: légzés, mozgás, szünet. Érdemes egy légzéstechnikát addig gyakorolni, amíg automatikus nem lesz.'},
 {id:'soothe',title:'Öncsillapító megküzdés',acc:'#2dd4bf',min:2,
  sig:[S('smi','Elterelő öncsillapító mód ≥ 4',()=>val('smi','soother')>=4),S('ysq','Elégtelen önkontroll ≥ 4,5',()=>val('ysq','is')>=4.5),S('smi','Impulzív gyermek ≥ 4',()=>val('smi','impulsive')>=4),S('bf','Neuroticizmus ≥ 40/60',()=>val('bf','N')>=40),S('tfeq','Érzelmi evés ≥ 50/100',()=>val('tfeq','EE')>=50),S('ders','DERS korlátozott stratégiák ≥ 10',()=>val('ders','strat')>=10)],
  text:'Lehetséges, hogy feszültség alatt gyors csillapításhoz nyúlsz (evés, görgetés, munka, stimuláció), ami rövid távon működik, de nem oldja meg azt, ami a feszültséget okozta.',
  q:'Mi az a csillapító, amihez a leggyakrabban nyúlsz, és mit érzel közvetlenül előtte?',
  action:'Nem tiltás kell, hanem <b>köztes lépés</b>: mielőtt a megszokott csillapítóhoz nyúlsz, 2 perc: „Mit érzek most, és mire lenne valójában szükségem?”'},
 {id:'access',title:'Nehéz hozzáférés az érzésekhez',acc:'#818cf8',min:2,
  sig:[S('tas','TAS-20 ≥ 61',()=>val('tas','total')>=61),S('maia2','MAIA-2 átlag ≤ 2,5',()=>{const a=avgAll('maia2');return a!==null&&a<=2.5}),S('ysq','Érzelmi gátoltság ≥ 4,5',()=>val('ysq','ei')>=4.5),S('smi','Elszakadó védő ≥ 4',()=>val('smi','detached')>=4),S('ders','DERS tisztánlátás ≥ 10',()=>val('ders','clarity')>=10),S('ders','DERS tudatosság ≥ 10',()=>val('ders','aware')>=10)],
  text:'Ezek az eredmények arra utalhatnak, hogy az érzések felismerése, megnevezése vagy a testi jelzések észlelése nehezebben megy. Ilyenkor az érzelmek inkább feszültségként vagy fáradtságként jelenhetnek meg.',
  q:'Tegnap milyen érzéseid voltak? Hány szóval tudnád megnevezni őket?',
  action:'Napi 2×1 perc <b>testi check-in</b>: hol érzel feszültséget, milyen a légzésed, milyen szó írja le. Az interocepció edzhető.'},
 {id:'giver',title:'Önfeláldozó minta',acc:'#34d399',min:2,
  sig:[S('las','Agape ≥ 4',()=>val('las','agape')>=4),S('tki','Alkalmazkodó konfliktusmód ≥ 3,5',()=>val('tki','acc')>=3.5),S('ysq','Önfeláldozás séma ≥ 4,5',()=>val('ysq','ss')>=4.5),S('smi','Alávető mód ≥ 4',()=>val('smi','compliant')>=4),S('ft','Kötelességtudó tendencia',()=>{const r=last('ft');return r&&r.x&&r.x.primary==='O'})],
  text:'Ezek a jelzések arra utalhatnak, hogy mások igényei gyakran megelőzik a sajátjaidat. Ha ez tartós, felgyűlhet a neheztelés.',
  q:'Mi az a saját igényed, amit mostanában nem mondtál ki?',
  action:'Hetente egy <b>kimondott saját igény</b>, kompromisszum nélkül. Figyeld, milyen érzés, és mi történik a kapcsolatban.'},
 {id:'spectator',title:'Megfigyelő mód az intimitásban',acc:'#fb7185',min:2,
  sig:[S('sisses','SIS1 (teljesítménygátlás) ≥ 3',()=>val('sisses','sis1')>=3),S('saq','Szexuális monitorozás ≥ 32',()=>val('saq','SM')>=32),S('nsss','Szexuális elégedettség ≤ 60',()=>val('nsss','total')!==null&&val('nsss','total')<=60),S('pedt','PEDT ≥ 9',()=>val('pedt','total')>=9)],
  text:'Lehetséges, hogy intim helyzetben a figyelmed egy része kívülről figyeli, hogyan teljesítesz. Ezt a „spectator mode” mintát a kutatások a teljesítményszorongással hozzák összefüggésbe.',
  q:'Mire figyelsz leginkább intim helyzetben: az érzeteidre, vagy arra, hogyan alakul?',
  action:'A figyelem visszahozása <b>az érzetekbe</b> (sensate focus): teljesítménycél nélküli érintés, a jelen pillanat érzeteire fókuszálva. Tartós panasznál szexuálterapeuta.'},
 {id:'harsh',title:'Éles kommunikáció vitában',acc:'#f97316',min:2,
  sig:[S('gott','Kritika ≥ 3,5',()=>val('gott','crit')>=3.5),S('gott','Megvetés ≥ 3',()=>val('gott','cont')>=3),S('tki','Versengő konfliktusmód ≥ 3,5',()=>val('tki','comp')>=3.5),S('smi','Támadó mód ≥ 4',()=>val('smi','bully')>=4)],
  text:'Ezek a jelzések arra utalhatnak, hogy vitában élesebben fogalmazol, mint szeretnéd: a konkrét viselkedés helyett a személyt minősíted. Gottman kutatásaiban ez a kapcsolati romlás egyik erős előrejelzője volt.',
  q:'Melyik mondatod szokott a legtöbb bajt okozni egy vitában?',
  action:'<b>Szelíd indítás</b>: „Én ___ érzek, amikor ___ történik. Azt szeretném, ha ___.” Egy hétig minden panaszt így fogalmazz meg.'},
 {id:'shame',title:'Büntető belső hang',acc:'#fb7185',min:2,
  sig:[S('scs','Önegyüttérzés ≤ 2,5',()=>val('scs','total')!==null&&val('scs','total')<=2.5),S('ysq','Büntető készenlét séma ≥ 4,5',()=>val('ysq','pu')>=4.5),S('smi','Büntető szülő mód ≥ 4',()=>val('smi','punitive')>=4),S('ders','Érzelmek el nem fogadása ≥ 10',()=>val('ders','nonacc')>=10),S('scs','Önítélkezés ≥ 3,5',()=>val('scs','SJ')>=3.5)],
  text:'Lehetséges, hogy hibázás vagy nehéz érzés után a belső hangod inkább büntet, mint támogat. A kutatások szerint ez nem növeli a motivációt, inkább a kudarctól való félelmet és az elkerülést erősíti.',
  q:'Hogyan beszélsz magadban magadhoz, amikor elrontasz valamit? Így beszélnél egy barátoddal is?',
  action:'Kudarc után <b>három mondat</b>: „Ez most nehéz. Ezt más is átéli. Mit mondanék egy barátomnak?” Az önegyüttérzés a kutatásokban több újrapróbálkozással jár, nem kevesebbel.'},
 {id:'emoproc',title:'Érzelmi halogatás',acc:'#f59e0b',min:2,
  sig:[S('ips','IPS halogatás ≥ 28',()=>val('ips','total')>=28),S('ders','DERS célirányos működés ≥ 10',()=>val('ders','goals')>=10),S('ders','DERS korlátozott stratégiák ≥ 10',()=>val('ders','strat')>=10),S('scs','Túlazonosulás ≥ 3,5',()=>val('scs','OI')>=3.5)],
  text:'Ezek a jelzések arra utalhatnak, hogy a halogatás mögött nem (csak) időbeosztás áll, hanem az, hogy a feladat kellemetlen érzést kelt, és az elkerülés azonnal csillapít.',
  q:'Melyik feladatot halogatod most, és milyen érzést kelt benned, ha rágondolsz?',
  action:'A feladat előtt nevezd meg az érzést, amit kelt, és tedd <b>nevetségesen kicsivé</b> az első lépést (2 perc, egy mondat, egy fájl megnyitása). Az érzés a kezdés után sokszor gyengül.'},
 {id:'bids',title:'Minőségi idő-igény, gyenge felé fordulás',acc:'#fbbf24',min:2,
  sig:[S('love','Első szeretetnyelv: Minőségi idő',()=>{const r=last('love');if(!r)return false;const top=Object.entries(r.d).sort((a,b)=>b[1][1]-a[1][1])[0];return top&&top[0]==='B'}),S('gott','Egymás felé fordulás ≤ 3',()=>val('gott','turn')!==null&&val('gott','turn')<=3)],
  text:'A figyelem és a közös jelenlét a legfontosabb szeretetnyelved, miközben az eredmények szerint a kapcsolatban az apró kapcsolódási kísérletekre adott válasz gyengébb. Ez hiányérzethez vezethet.',
  q:'Mikor érezted utoljára, hogy a párod teljes figyelme veled van?',
  action:'Egy hétig figyeld és számold a saját és a párod <b>apró jelzéseit</b> (megjegyzés, kérdés, érintés), és hogy mennyire fordultok egymás felé.'},
 {id:'execadhd',title:'Figyelmi és végrehajtási nehézség',acc:'#f97316',min:2,
  sig:[S('asrs','ASRS A rész ≥ 4/6',()=>val('asrs','partA')>=4),S('ips','IPS halogatás ≥ 28',()=>val('ips','total')>=28),S('bf','Lelkiismeretesség ≤ 36/60',()=>val('bf','C')!==null&&val('bf','C')<=36),S('ysq','Elégtelen önkontroll ≥ 4,5',()=>val('ysq','is')>=4.5),S('ders','DERS impulzuskontroll ≥ 10',()=>val('ders','impulse')>=10)],
  text:'Ezek a jelzések arra utalhatnak, hogy a nehézség nem (csak) akarat vagy motiváció kérdése: a figyelem, a kezdés és a befejezés szabályozása is érintett lehet. Ez lehet ADHD, de alváshiány, szorongás vagy depresszió is okozhatja. A szűrők nem diagnosztizálnak.',
  q:'Mióta jellemző rád ez a működés? Volt-e már gyerekkorban is?',
  action:'Ha az ASRS szűrő pozitív, érdemes <b>szakmai kivizsgálást</b> kérni (pszichiáter, klinikai szakpszichológus). Addig is: külső struktúra (naptár, határidő, közös munka) az akaraterő helyett.'},
 {id:'mood',title:'Hangulati terhelés',acc:'#60a5fa',min:2,
  sig:[S('phq9','PHQ-9 ≥ 10',()=>val('phq9','total')>=10),S('gad7','GAD-7 ≥ 10',()=>val('gad7','total')>=10),S('bf','Neuroticizmus ≥ 40/60',()=>val('bf','N')>=40),S('ders','DERS-SF összpontszám ≥ 54',()=>val('ders','total')>=54),S('scs','Önegyüttérzés ≤ 2,5',()=>val('scs','total')!==null&&val('scs','total')<=2.5)],
  text:'Ezek az eredmények együtt arra utalhatnak, hogy most nagyobb érzelmi terhelés alatt vagy. Ilyenkor a többi teszt eredménye is sötétebbnek tűnhet, mint egy nyugodtabb időszakban.',
  q:'Mi változott az utóbbi hetekben, ami ehhez hozzájárulhatott?',
  action:'Ha ez hetek óta tart, beszélj róla <b>szakemberrel</b>. Addig is: alvás, napi mozgás és legalább egy beszélgetés valakivel, akiben megbízol. Ha nagyon nehéz: Lelki Elsősegély Telefonszolgálat, 116-123.'},
 {id:'selfworth',title:'Törékeny önértékelés',acc:'#be123c',min:2,
  sig:[S('rses','Önértékelés (RSES) ≤ 14',()=>val('rses','total')!==null&&val('rses','total')<=14),S('bfne','Ítélettől való félelem (BFNE-II) ≥ 33',()=>val('bfne','total')>=33),S('scs','Önegyüttérzés ≤ 2,5',()=>val('scs','total')!==null&&val('scs','total')<=2.5),S('ysq','Csökkentértékűség/szégyen séma ≥ 4,5',()=>val('ysq','ds')>=4.5),S('obgy','Hibák kezelése ≤ 2,5',()=>val('obgy','HI')!==null&&val('obgy','HI')<=2.5)],
  text:'Ezek az eredmények együtt arra utalhatnak, hogy az önértékelésed most erősen függ attól, hogyan teljesítesz, és mit gondolnak rólad mások. Egy hiba vagy kritika ilyenkor nem egy helyzetről, hanem rólad szóló ítéletnek érződik.',
  q:'Mi az a mondat, amit egy hiba után a leggyakrabban mondasz magadnak?',
  action:'Válassz egy kis tétű helyzetet, ahol szándékosan nem tökéletesen csinálsz valamit (pl. elküldesz egy levelet háromszori átolvasás nélkül), és jegyezd fel, mi történt valójában. A változás itt a <b>tapasztalatból</b> jön, nem a meggyőzésből.'},
 {id:'depletion',title:'Kimerülés-közeli állapot',acc:'#e11d48',min:2,
  sig:[S('who5','WHO-5 jóllét ≤ 48',()=>val('who5','total')!==null&&val('who5','total')<=48),S('pss','PSS-10 ≥ 27',()=>val('pss','total')>=27),S('cbi','Személyes kiégés ≥ 50',()=>val('cbi','P')>=50),S('cbi','Munkához kötött kiégés ≥ 50',()=>val('cbi','W')>=50),S('brs','Reziliencia < 3,00',()=>val('brs','total')!==null&&val('brs','total')<3),S('phq9','PHQ-9 ≥ 10',()=>val('phq9','total')>=10)],
  text:'Ezek az eredmények együtt arra utalhatnak, hogy most többet adsz ki, mint amennyi visszatöltődik: a terhelés magas, a jóllét és a helyrejövés lassul. Ilyenkor a többi teszt eredménye is rosszabbnak látszhat, mint egy pihentebb időszakban.',
  q:'Mi az az egy dolog, amit a következő két hétben elhagyhatnál vagy átadhatnál?',
  action:'Most ne új szokást vegyél fel, hanem <b>terhet tegyél le</b>: egy vállalást, egy esti munkaórát, egy kötelességből tartott programot. Két hét múlva töltsd ki újra a WHO-5-öt. Ha a jóllét 28 alá esik, vagy hetek óta így van, beszélj róla orvossal vagy pszichológussal.'},
 {id:'disconnect',title:'Elszigeteltség és értelemhiány',acc:'#7c3aed',min:2,
  sig:[S('ucla','UCLA-3 magányosság ≥ 6',()=>val('ucla','total')>=6),S('mlq','Az értelem jelenléte ≤ 20',()=>val('mlq','P')!==null&&val('mlq','P')<=20),S('who5','WHO-5 jóllét ≤ 48',()=>val('who5','total')!==null&&val('who5','total')<=48),S('ecr','ECR-R elkerülés ≥ 4,5',()=>val('ecr','avd')>=4.5),S('phq9','PHQ-9 ≥ 10',()=>val('phq9','total')>=10)],
  text:'Ezek az eredmények arra utalhatnak, hogy most kevés olyan kapcsolódás van az életedben, amely megtart és értelmet ad. A kettő gyakran együtt jár: a jelentés nagy része a kapcsolatokból jön.',
  q:'Ki az az egy ember, akivel szívesen beszélnél, de régóta nem kerested?',
  action:'Ezen a héten keress meg <b>egy embert</b>, és beszélgess vele legalább fél órát, nem üzenetben. Írd le utána, mi változott a napodban.'},
 {id:'sleepbrake',title:'Az alvás mint fő fék',acc:'#2563eb',min:2,
  sig:[S('sci','SCI ≤ 16 (valószínű álmatlanság)',()=>val('sci','total')!==null&&val('sci','total')<=16),S('ess','Epworth ≥ 11',()=>val('ess','total')>=11),S('who5','WHO-5 jóllét ≤ 48',()=>val('who5','total')!==null&&val('who5','total')<=48),S('cbi','Személyes kiégés ≥ 50',()=>val('cbi','P')>=50),S('maas','MAAS ≤ 3',()=>val('maas','total')!==null&&val('maas','total')<=3)],
  text:'Ezek az eredmények arra utalhatnak, hogy az alvásod most a jóllét egyik fő fékje. Rossz alvás mellett a hangulat, a figyelem és a terhelhetőség is gyengébb, ezért itt a legnagyobb a nyereség.',
  q:'Mikor aludtál utoljára egy hétig rendesen, és milyen volt akkor a közérzeted?',
  action:'Két hétig csak az alvásra fókuszálj: <b>rögzített kelési idő</b>, ágy csak alvásra, este képernyő nélküli fél óra. Utána töltsd ki újra az SCI-t és a WHO-5-öt. Ha horkolsz, vagy az álmosság 16 felett van, beszélj orvossal.'},
 {id:'perfburn',title:'Teljesítménykényszer',acc:'#e11d48',min:2,
  sig:[S('saps','SAPS diszkrepancia ≥ 16',()=>val('saps','D')>=16),S('ysq','Könyörtelen mércék séma ≥ 4,5',()=>val('ysq','us')>=4.5),S('cbi','Munkához kötött kiégés ≥ 50',()=>val('cbi','W')>=50),S('scs','Önegyüttérzés ≤ 2,5',()=>val('scs','total')!==null&&val('scs','total')<=2.5),S('ips','IPS halogatás ≥ 28',()=>val('ips','total')>=28)],
  text:'Ezek az eredmények arra utalhatnak, hogy a magas mérce nálad most inkább hajszol, mint hajt: a teljesítmény sosem elég, ami kimerít, és paradox módon halogatáshoz is vezethet.',
  q:'Kinek a mércéjének akarsz igazán megfelelni?',
  action:'Egy hétig minden feladatnál írd le előre, <b>mikor lesz elég jó</b>, és ott állj meg. Jegyezd fel, mi történt valójában: volt-e bármilyen következménye a 90%-nak?'},
 {id:'resources',title:'Erős erőforrás-háló',acc:'#10b981',min:3,
  sig:[S('swls','Élettel való elégedettség ≥ 26',()=>val('swls','total')>=26),S('lotr','Optimizmus ≥ 19',()=>val('lotr','total')>=19),S('gq6','Hála ≥ 39',()=>val('gq6','total')>=39),S('brs','Reziliencia > 4,3',()=>val('brs','total')>4.3),S('ucla','Magányosság ≤ 3',()=>val('ucla','total')!==null&&val('ucla','total')<=3),S('bpns','Kapcsolódás-kielégülés ≥ 4',()=>val('bpns','RS')>=4)],
  text:'Ezek az eredmények arra utalnak, hogy erős belső és külső erőforrásaid vannak: elégedett vagy az életeddel, jóra számítasz, és vannak megtartó kapcsolataid. Ez nehéz időszakokban is jó alap.',
  q:'Mi az, ami a legtöbbet ad ezekből az erőforrásokból, és hogyan tudnád megtartani?',
  action:'Írd le azt a három dolgot (ember, szokás, hely), ami a legtöbbet tölt, és tegyél azért, hogy a következő nehéz időszakban is jelen legyenek. Az erőforrásokat jó időben érdemes gondozni.'},
 {id:'coping',title:'Feszültségoldás szokásokkal',acc:'#d4a017',min:2,
  sig:[S('audit','AUDIT ≥ 8',()=>val('audit','total')>=8),S('sas','Telefonhasználat (SAS-SV) ≥ 31',()=>val('sas','total')>=31),S('bscs','Önkontroll < 2,67',()=>val('bscs','total')!==null&&val('bscs','total')<2.67),S('pss','PSS-10 ≥ 27',()=>val('pss','total')>=27),S('ders','DERS impulzuskontroll ≥ 10',()=>val('ders','impulse')>=10)],
  text:'Ezek az eredmények arra utalhatnak, hogy a feszültség oldásában most nagy szerepe van egy-egy gyors szokásnak (ital, telefon, más késztetés). Ezek rövid távon működnek, hosszabb távon viszont fenntartják a terhelést.',
  q:'Milyen érzés előzi meg leggyakrabban ezt a szokást?',
  action:'Egy hétig figyeld meg és írd fel, mi előzi meg a szokást (fáradtság, stressz, unalom, magány). Keress arra a helyzetre <b>egy másik, legalább részben működő megoldást</b>, és tedd a régit kicsit nehezebbé.'}
];

function evalRules(){
  const fired=[],locked=[];
  RULES.forEach(r=>{
    const avail=r.sig.filter(s=>cur(s.test));
    const hits=avail.filter(s=>{TRACK=[];let h=false;try{h=!!s.fn()}catch(e){}s.used=TRACK;TRACK=null;return h});
    const hitTests=new Set(hits.map(s=>s.test)),availTests=new Set(avail.map(s=>s.test));
    if(hitTests.size>=r.min)fired.push({r,avail,hits,nT:hitTests.size,aT:availTests.size});
    else if(availTests.size<r.min)locked.push(r);
  });
  return {fired,locked};
}

/* Változás iránya skálánként: +1 = magasabb kedvezőbb, -1 = magasabb kedvezőtlenebb, 0 = semleges (alapértelmezett) */
const DIR={ecr:{anx:-1,avd:-1},kotodes:{anxiety:-1,avoidance:-1,earned:1},tas:'-',des:'-',ysq:'-',ips:'-',ders:'-',pedt:'-',maia2:'+',nsss:'+',
  smi:{happy:1,healthy:1,wise:1,vuln:-1,angry:-1,impulsive:-1,compliant:-1,detached:-1,soother:-1,grandiose:-1,bully:-1,punitive:-1,demanding:-1},
  gott:{maps:1,fond:1,turn:1,repair:1,strength:1,crit:-1,cont:-1,def:-1,stone:-1,risk:-1},
  scs:{total:1,SK:1,CH:1,MI:1,SJ:-1,IS:-1,OI:-1},bf:{N:-1},iief:'+',asrs:'-',phq9:'-',gad7:'-',rses:'+',gse:'+',bfne:'-',obgy:'+',who5:'+',pss:'-',cbi:'-',brs:'+',ucla:'-',mlq:{P:1,S:0},maas:'+',sci:'+',ess:'-',bas:'+',uwes:'+',grit:'+',saps:{S:0,D:-1},pulse:{who5:1,pss4:-1,cbiP:-1,ucla:-1,sleep:1},swls:'+',lotr:'+',gq6:'+',bpns:{AS:1,AF:-1,RS:1,RF:-1,CS:1,CF:-1},audit:'-',sas:'-',bscs:'+'};
function dirOf(id,k){const d=DIR[id];if(!d)return 0;if(d==='+')return 1;if(d==='-')return -1;return d[k]||0;}
return {RULES:RULES,evalRules:evalRules,val:val,avgAll:avgAll,cur:cur,last:last,DIR:DIR,dirOf:dirOf};
};


function insights50(M,Q,esc){const out=[]; const topKey=r=>r&&r.d?Object.entries(r.d).sort((a,b)=>b[1][1]-a[1][1])[0]:null;
  const N='A párod';
  // szeretetnyelv
  if(M.love&&Q.love){const a=topKey(M.love),b=topKey(Q.love);
    out.push(a[0]===b[0]?{t:'Közös első szeretetnyelv: '+a[1][0],c:'#34d399',x:'Mindkettőtöknek ugyanaz a legfontosabb. Ami a másiknak jólesik, azt ösztönösen is adjátok. A kockázat a vakfolt: azokra a nyelvekre, amelyek egyikőtöknél sem erősek, ritkán figyeltek.'}
      :{t:'Eltérő első szeretetnyelv',c:'#fbbf24',x:`A te első nyelved: <strong>${esc(a[1][0])}</strong>. ${esc(N)} első nyelve: <strong>${esc(b[1][0])}</strong>. Az ember jellemzően azt adja, amit ő szeretne kapni, ezért könnyen előfordul, hogy mindketten sokat adtok, mégis hiányérzetetek van. Hetente egy tudatos gesztus a <em>másik</em> nyelvén.`});}
  if(M.apo&&Q.apo){const a=topKey(M.apo),b=topKey(Q.apo);
    if(a[0]!==b[0])out.push({t:'Eltérő bocsánatkérési nyelv',c:'#fbbf24',x:`Neked a <strong>${esc(a[1][0])}</strong> kell ahhoz, hogy elhidd a bocsánatkérést, ${esc(N)} számára a <strong>${esc(b[1][0])}</strong>. Vita után kérdezzétek meg: „Mi kell ahhoz, hogy ez lezáruljon neked?”`});}
  // kötődés
  const kind=(Rr,id)=>{if(!Rr)return null;if(id==='ecr'){const an=Rr.d.anx[1],av=Rr.d.avd[1];return an>=4.5&&av>=4.5?'fearful':an>=4.5?'anx':av>=4.5?'avo':'sec';}const an=Rr.d.anx[1],av=Rr.d.avo[1];return an>=50&&av>=50?'fearful':an>=50?'anx':av>=50?'avo':'sec';};
  const src=(M.ecr&&Q.ecr)?'ecr':(M.kotodes&&Q.kotodes)?'kotodes':null;
  if(src){const a=kind(M[src],src),b=kind(Q[src],src);
    if((a==='anx'&&b==='avo')||(a==='avo'&&b==='anx'))out.push({t:'Szorongó–elkerülő csapda',c:'#fb7185',x:`Az egyikőtök kötődési rendszere a közelséget keresi, amikor bizonytalan, a másiké a távolságot. Ebből könnyen kialakulhat egy „üldöző–menekülő” kör: minél jobban közeledik az egyik, annál jobban húzódhat a másik. Hogy nálatok így van-e, azt csak ti tudjátok megmondani. A megoldás nem az, hogy valaki „nyer”, hanem hogy <strong>kimondjátok a mintát</strong>, amikor elindul („Most megint üldözlek / menekülök”).`});
    else if(a==='sec'&&b==='sec')out.push({t:'Két biztonságos kötődés',c:'#34d399',x:'Mindketten viszonylag nyugodtan kezelitek a közelséget és a távolságot. Ez stabil alap lehet: a konfliktusok kevésbé kapcsolnak be riasztást.'});
    else if(a==='sec'||b==='sec')out.push({t:'Egy biztonságos „horgony”',c:'#60a5fa',x:'Egyikőtök biztonságos kötődése stabilizáló hatású lehet a másikra. Egyes kutatások szerint egy biztonságos partner mellett a bizonytalan kötődés idővel oldódhat.'});
    else if(a==='anx'&&b==='anx')out.push({t:'Két szorongó kötődés',c:'#fbbf24',x:'Mindketten érzékenyen reagáltok a távolságra. Erős közelség, de könnyen felpörgő konfliktusok. A lassítás, a bejelentett szünet és a rendszeres megerősítés sokat segít.'});
    else if(a==='avo'&&b==='avo')out.push({t:'Két elkerülő kötődés',c:'#fbbf24',x:'Mindkettőtöknek fontos az önállóság. Kevés a dráma, de a mélyebb érzelmi bevonódás könnyen elmarad. Érdemes tudatosan időt adni a sebezhető beszélgetéseknek.'});}
  // konfliktus
  if(M.tki&&Q.tki){const a=M.tki.d,b=Q.tki.d;
    if(a.avoid[1]>=3.5&&b.avoid[1]>=3.5)out.push({t:'Mindketten kerülitek a konfliktust',c:'#94a3b8',x:'Kevés lehet a vita. Érdemes megnéznetek, maradnak-e nálatok kimondatlan ügyek, amelyek később egyszerre jönnek elő. Egy rögzített heti „mi foglalkoztat?” beszélgetés sokat segít.'});
    if((a.comp[1]>=3.5&&b.acc[1]>=3.5)||(b.comp[1]>=3.5&&a.acc[1]>=3.5))out.push({t:'Versengő + alkalmazkodó páros',c:'#f97316',x:'Az egyikőtök érvényesít, a másik enged. Ez a kombináció gördülékeny lehet, de érdemes megnéznetek, gyűlik-e az engedő félben kimondatlan neheztelés. Figyeljetek arra, hogy a döntésekben a kevésbé hangos fél igénye is kimondásra kerüljön.'});
    if(a.comp[1]>=3.5&&b.comp[1]>=3.5)out.push({t:'Két versengő',c:'#fb7185',x:'Ez a kombináció felvetheti, hogy vitában mindketten nyerni szeretnétek; érdemes megnéznetek, előfordul-e, hogy a vita elszabadul. Egyeztessetek előre egy „stop” jelet, és a vita után egy nyugodt visszatérést.'});}
  // Gottman
  if(M.gott&&Q.gott){const a=M.gott.d,b=Q.gott.d;
    if(a.cont[1]>=3||b.cont[1]>=3)out.push({t:'Megvetés-jelzés',c:'#fb7185',x:'Legalább egyikőtök ≥3-ra értékelte a saját megvető viselkedését. Gottman kutatásaiban a megvetés a szétválás egyik legerősebb előrejelzője volt, de egy önbevallásos pontszám ezt önmagában nem jelzi előre. Ellensúlyként a rendszeres, kimondott megbecsülés segíthet.',q:'Mikor érezted utoljára, hogy a másik lekezel vagy lenéz, és mit éreztél akkor?'});
    const gaps=['maps','fond','turn','repair'].map(k=>({k,l:a[k][0],g:Math.abs(a[k][1]-b[k][1])})).filter(x=>x.g>=1.2).sort((x,y)=>y.g-x.g);
    if(gaps.length)out.push({t:'Eltérően látjátok a kapcsolatot',c:'#60a5fa',x:`A legnagyobb különbség: <strong>${esc(gaps[0].l)}</strong> (${gaps[0].g.toFixed(1)} pont). Ha az egyikőtök jóval erősebbnek érzi a kapcsolat egy alapját, mint a másik, az egy ki nem mondott hiányt jelezhet.`,q:`Mi hiányzik neked ezen a területen, és mi az, ami működik?`});}
  // LAS
  if(M.las&&Q.las){const a=M.las.d,b=Q.las.d;
    if((a.ludus[1]>=3&&b.mania[1]>=3)||(b.ludus[1]>=3&&a.mania[1]>=3))out.push({t:'Ludus–Mania feszültség',c:'#a78bfa',x:'Az egyikőtök szerelmi stílusában erős a birtoklás és a megerősítés iránti igény, a másikéban a könnyedség és a kötetlenség. Ez üldöző–menekülő dinamikát erősíthet.'});
    const shared=['eros','storge','pragma','agape'].filter(k=>a[k][1]>=4&&b[k][1]>=4).map(k=>a[k][0]);
    if(shared.length)out.push({t:'Közös szeretetstílus',c:'#34d399',x:'Mindkettőtöknél erős: <strong>'+shared.map(esc).join(', ')+'</strong>. Több kutatás szerint a hasonló stílus az elégedettséggel jár együtt.'});}
  // Fisher
  if(M.fti&&Q.fti){const a=topKey(M.fti),b=topKey(Q.fti);const pair=[a[0],b[0]].sort().join('-');
    const txt={'exp-exp':'Két Felfedező: Fisher adatai szerint gyakori és vonzó párosítás, közös kaland és újdonság. Kockázat: kevés a struktúra és a stabilitás.','bld-bld':'Két Építő: közös értékek, kiszámíthatóság. Fisher adatai szerint gyakori párosítás. Kockázat: rutin, változással szembeni közös ellenállás.','dir-neg':'Irányító és Közvetítő: Fisher hipotézise szerint kiegészítő párosítás. Az egyik a határozottságot és a fókuszt, a másik az empátiát és a nagy képet hozza.'};
    out.push({t:'Temperamentum: '+a[1][0]+' + '+b[1][0],c:'#a78bfa',x:txt[pair]||'Fisher hipotézise ezt a párosítást nem emeli ki külön. Az eltérő temperamentumok különböző ritmust és döntési stílust jelentenek, érdemes kimondani, kinek mi a természetes.'});}
  // PVQ
  if(M.pvq&&Q.pvq){const a=M.pvq.d,b=Q.pvq.d;const ks=Object.keys(a).filter(k=>!k.startsWith('ho_')&&b[k]);
    const diffs=ks.map(k=>({l:a[k][0],d:a[k][1]-b[k][1]})).filter(x=>Math.abs(x.d)>=1).sort((x,y)=>Math.abs(y.d)-Math.abs(x.d));
    const common=ks.filter(k=>a[k][1]>=0.5&&b[k][1]>=0.5).map(k=>a[k][0]);
    out.push({t:'Értékek',c:'#fbbf24',x:(common.length?'Közös vezérértékek: <strong>'+common.map(esc).join(', ')+'</strong>. ':'Nincs közös, mindkettőtöknél kiemelt érték. ')+(diffs.length?'A legnagyobb eltérés: <strong>'+diffs.slice(0,2).map(x=>esc(x.l)+' ('+(x.d>0?'neked':'neki')+' fontosabb)').join(', ')+'</strong>. Ha vannak visszatérő vitáitok, érdemes megnézni, ezen a ponton futnak-e.':'Nincs jelentős értékbeli eltérés.')});}
  // MEQ
  if(M.meq&&Q.meq){const d=Math.abs(M.meq.d.total[1]-Q.meq.d.total[1]);if(d>=15)out.push({t:'Eltérő kronotípus',c:'#818cf8',x:`${d} pont különbség a MEQ-skálán. Az egyikőtök reggel, a másik este van a csúcson. A közös idő, a fontos beszélgetések és a vitás ügyek időzítése számít: ne a másik mélypontjára essenek.`});}
  // Négy tendencia
  if(M.ft&&Q.ft&&M.ft.x&&Q.ft.x){const a=M.ft.x.primary,b=Q.ft.x.primary,NM={U:'Megfelelő',Q:'Kérdező',O:'Kötelességtudó',R:'Lázadó'};
    const k=[a,b].sort().join('');const t={'OR':'A Lázadó félnek a kérés elvárásként hat, és ellenállást vált ki. A Kötelességtudó fél ezt könnyen elutasításként éli meg. Kérés helyett választást adjatok.','QU':'A Megfelelő fél a szabályból indul ki, a Kérdező az indoklásból. A „mert így beszéltük meg” nem elég, a „miért” kimondása sok súrlódást megelőz.','OO':'Két Kötelességtudó: mindketten a másik elvárásaihoz igazodtok, és a közös saját célok (pl. közös sport, spórolás) könnyen elsikkadnak. Külső elszámoltathatóság kell.','RR':'Két Lázadó: sok szabadság, kevés rutin. A közös ügyekhez a „kötelező” helyett közös identitás működik („mi olyanok vagyunk, akik…”).'};
    out.push({t:'Tendenciák: '+NM[a]+' + '+NM[b],c:'#60a5fa',x:t[k]||'Ezt a kombinációt érdemes egyszer végigbeszélni: mi motivál téged, és mi a másikat, amikor egy közös vállalást kell tartani.'});}
  // Big Five
  if(M.bf&&Q.bf){const a=M.bf.d,b=Q.bf.d,g=k=>a[k]&&b[k]?a[k][1]-b[k][1]:0;
    if(a.N&&b.N&&a.N[1]>=40&&b.N[1]>=40)out.push({t:'Két érzékeny idegrendszer',c:'#fb7185',x:'Mindkettőtöknél magas a neuroticizmus: a stressz, a szorongás és a sértettség gyorsan és erősen jön. Mély átélés, de a feszült időszakokban könnyen egymásra rezonáltok, és a vita gyorsan felpörög.'});
    if(Math.abs(g('E'))>=12)out.push({t:'Eltérő társas energia',c:'#fbbf24',x:`Az extraverzióban ${Math.abs(g('E'))} pont a különbség. Az egyikőtöknek a társaság tölt, a másiknak a csend. Ez a hétvégék, a közös programok és a baráti kör körül hoz súrlódást, ha nem mondjátok ki.`});
    if(Math.abs(g('C'))>=12)out.push({t:'Eltérő struktúraigény',c:'#fbbf24',x:`A lelkiismeretességben ${Math.abs(g('C'))} pont a különbség. Az egyikőtök tervez és rendet tart, a másik rugalmasabb. Ez a háztartás, a pénz és a határidők körül hoz feszültséget: az egyik „kontrollálónak”, a másik „megbízhatatlannak” láthatja a másikat.`});
    if(Math.abs(g('O'))>=15)out.push({t:'Eltérő újdonságigény',c:'#60a5fa',x:`A nyitottságban ${Math.abs(g('O'))} pont a különbség. Az egyikőtök az újdonságot, a változatosságot keresi, a másik a bevált, ismerős dolgokat.`});
    if(a.A&&b.A&&a.A[1]<=30&&b.A[1]<=30)out.push({t:'Két kritikus alkat',c:'#f97316',x:'Mindkettőtöknél alacsony a barátságosság: egyenesek, kritikusak, nehezen engedők vagytok. Ez őszinteséget ad, de a vitákban kevés a puhaság, és könnyen kemény szavak hangzanak el.'});
    if(a.A&&b.A&&a.A[1]>=44&&b.A[1]>=44)out.push({t:'Két alkalmazkodó alkat',c:'#34d399',x:'Mindkettőtöknél magas a barátságosság: kedvesek, együttműködők, konfliktuskerülők vagytok. Békés légkör, de a kimondatlan igények könnyen felgyűlnek.'});
  }
  return out}

function adapt50(r){
 if(r.id!=='ft')return r
 const primary=['U','Q','O','R'].filter(k=>r.d[k]).sort((a,b)=>r.d[b][1]-r.d[a][1])[0]
 return {...r,x:{primary}}
}
export function trace50(s,history,esc){
 const row=history.find(x=>x.id===s.test)
 if(!row)return ''
 const num=n=>typeof n==='number'?n.toLocaleString('hu-HU',{maximumFractionDigits:2}):'–'
 const when=new Date(row.time).toLocaleDateString('hu-HU')
 const vals=[...new Set((s.used||[]).map(([,k])=>k))].map(k=>k==='*'?'összes skála átlaga':(row.d?.[k]?esc(row.d[k][0])+': '+num(row.d[k][1])+' ('+num(row.d[k][2])+'–'+num(row.d[k][3])+')':null)).filter(Boolean)
 return 'Mért érték · '+(vals.length?vals.join('; ')+' · ':'')+esc(when)
}
// 10.95 · Eltérő irányú jelzések: két mérés ugyanarra a témára eltérően jelez (az egyik átlépi a küszöböt, a másik nem). A küszöbök a meglévő mintaszabályokéi (új küszöb nincs); a jelzés nem hiba és nem ellentmondás, csak átgondolásra szóló kérdés.
const TEN=[
 {id:'att-anx',title:'Kötődési szorongás: két mérés eltérő irányt mutat',a:['ecr','anx',v=>v>=4.5,'ECR-R szorongás ≥ 4,5'],b:['kotodes','anx',v=>v>=50,'Mélytérkép: szorongás ≥ 50'],q:'Melyik kapcsolati helyzetre gondoltál az egyik, és melyikre a másik kitöltésnél?'},
 {id:'att-avo',title:'Kötődési elkerülés: két mérés eltérő irányt mutat',a:['ecr','avd',v=>v>=4.5,'ECR-R elkerülés ≥ 4,5'],b:['kotodes','avo',v=>v>=50,'Mélytérkép: elkerülés ≥ 50'],q:'Közeli vagy távolabbi kapcsolatokra gondoltál kitöltéskor?'},
 {id:'wb-stress',title:'Jóllét és stressz: eltérő irányú jelzés',a:['who5','total',v=>v<=48,'WHO-5 jóllét ≤ 48'],b:['pss','total',v=>v>=27,'PSS-10 ≥ 27'],q:'Az utolsó két hétre és az utolsó hónapra ugyanúgy emlékszel? Mi változott közben?'},
 {id:'lonely-wb',title:'Magány és jóllét: eltérő irányú jelzés',a:['ucla','total',v=>v>=6,'UCLA-3 magányosság ≥ 6'],b:['who5','total',v=>v<=48,'WHO-5 jóllét ≤ 48'],q:'Van olyan kapcsolatod, amelyik a magány érzése mellett is tart? Mi hiányzik ebből?'}
]
export function tension50(history){
 const row=id=>history.find(r=>r.id===id)
 const out=[]
 for(const t of TEN){
  const ra=row(t.a[0]),rb=row(t.b[0]);if(!ra||!rb)continue
  const va=ra.d?.[t.a[1]]?.[1],vb=rb.d?.[t.b[1]]?.[1];if(typeof va!=='number'||typeof vb!=='number')continue
  const fa=t.a[2](va),fb=t.b[2](vb);if(fa===fb)continue
  out.push({t,sides:[{test:t.a[0],key:t.a[1],label:t.a[3],value:va,fired:fa,row:ra},{test:t.b[0],key:t.b[1],label:t.b[3],value:vb,fired:fb,row:rb}]})
 }
 return out
}
export function tensionHtml50(list,esc){
 if(!list.length)return ''
 const num=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
 return '<h2>Eltérő irányú jelzések</h2><p>Itt két mérésed ugyanarra a témára eltérően jelez: az egyik átlépi a szabály küszöbét, a másik nem. Ez nem hiba és nem ellentmondás a személyedben: a kérdőívek más szempontot mérnek, más időszakra kérdeznek, és más a küszöbük. Nem diagnózis és nem ok.</p>'+
  list.map(({t,sides})=>'<article class="scene43"><h3>'+esc(t.title)+'</h3>'+sides.map(x=>'<p>'+esc(x.label)+' · '+(x.fired?'küszöb átlépve':'küszöb alatt')+'<br><small>Mért érték · '+esc(x.row.d[x.key][0])+': '+num(x.value)+' ('+num(x.row.d[x.key][2])+'–'+num(x.row.d[x.key][3])+') · '+esc(new Date(x.row.time).toLocaleDateString('hu-HU'))+'</small></p>').join('')+'<b>'+esc(t.q)+'</b></article>').join('')
}
export function patterns50(history){
 const store={}
 for(const r of history)if(!Object.hasOwn(store,r.id))store[r.id]=[adapt50(r)]
 const api=rules50({store})
 return {...api.evalRules(),all:api.RULES}
}
export function pairData50(history){
 const data={}
 for(const [id] of pairTests){
  const row=history.find(r=>r.id===id)
  if(row)data[id]=Object.fromEntries(Object.keys(shape50[id]).map(k=>[k,row.d[k]?.[1]]))
 }
 return data
}
export function pairRead50(file){
 if(file?.format!=='psyche-pair-1'||!file.data||!Object.keys(file.data).length)throw Error()
 const out={}
 for(const [id,scores] of Object.entries(file.data)){
  if(!Object.hasOwn(shape50,id))throw Error()
  const d={}
  for(const [k,[label,,lo,hi]] of Object.entries(shape50[id])){
   const n=scores?.[k]
   if(!Number.isFinite(n)||n<lo-0.001||n>hi+0.001)throw Error()
   d[k]=[label,n,lo,hi]
  }
  out[id]=adapt50({id,d})
 }
 return out
}
export function pairInsights50(m,p,esc){return insights50(m,p,esc)}
export function studio50({view,id,main,state,save,esc,C,notice,route}){
 const q=s=>main.querySelector(s),on=(s,fn)=>main.querySelectorAll(s).forEach(el=>el.onclick=()=>fn(el))
 const link=(hash,title)=>'<a class="readChip" href="#'+esc(hash)+'">'+esc(title)+'</a>'
 const testsFor=list=>[...new Set(list||[])].filter(k=>Object.hasOwn(C,k)).map(k=>link('info/'+k,C[k].n)).join(' ')
 const fold=(title,body)=>'<details class="chapter"><summary>'+esc(title)+'</summary>'+body+'</details>'
 const tabs={patterns:'Mintázatok',books:'Könyvajánló',paths:'Olvasási utak',partners:'Páros összevetés',training:'Önbizalom',focus:'Fókusz'}
 const open=(title,desc,body)=>{main.innerHTML='<nav class="tabs50">'+Object.entries(tabs).map(([k,v])=>'<a href="#'+k+'" aria-current="'+(view===k?'page':'false')+'">'+v+'</a>').join('')+'</nav><section class="pane studio50"><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>'+body+'</section>'}
 const prefs=state.studio||{books:[],steps:[],ladder:[],focus:[]}
 const commit=()=>{state.studio=prefs;save()}
 const note=(prompt,tag)=>'<form class="note50"><label>'+esc(prompt)+'<textarea required maxlength="2500" rows="3"></textarea></label><button class="btn">Naplóba mentem</button><small role="status"></small><input type="hidden" value="'+esc(tag)+'"></form>'
 function wireNotes(){main.querySelectorAll('.note50').forEach(f=>f.onsubmit=e=>{
  e.preventDefault();const box=f.querySelector('textarea');if(!box.value.trim())return
  state.notes.unshift({time:Date.now(),id:null,text:f.querySelector('input').value+' · '+f.querySelector('label').textContent+'\n\n'+box.value.trim()})
  commit();box.value='';f.querySelector('small').textContent=' Hozzáadva a naplóhoz.'
 })}
 const toggle=(list,key)=>list.includes(key)?list.splice(list.indexOf(key),1):list.push(key)
 const patterns=patterns50(state.history)
 if(view==='patterns'){
  const {fired,locked,all}=patterns
  const rest=all.filter(r=>!fired.some(f=>f.r===r))
  open('Visszatérő mintázatok','A legutóbbi mentett eredményekből dolgozunk. Egy teszt mintánként egyszer számít. A jelzések önreflexióra szolgálnak, nem diagnózisok.',
   '<div class="summary50"><b>'+fired.length+' jelzett minta</b> · '+locked.length+' még nem értékelhető · '+(25-locked.length-fired.length)+' nem érte el a küszöböt</div>'+
   (fired.length?'<h2>Kapcsolódó mérések</h2><p>A vonalak a jelzést adó kérdőíveket kötik össze a mintával. Kattints a mérésre az eredményhez. A kapcsolat tematikus: azt jelzi, hogy a kérdőívek ugyanarra a mintára utalnak, nem bizonyított statisztikai összefüggést.</p>'+fired.map(({r,hits})=>'<div class="branch6"><b>'+esc(r.title)+'</b><div>'+[...new Set(hits.map(s=>s.test))].map(k=>link('result/'+state.history.find(x=>x.id===k).time,C[k].n)).join('')+'</div></div>').join(''):'')+
   fired.map(({r,hits,nT})=>'<article class="scene43"><small>'+nT+' különböző kérdőív</small><h2>'+esc(r.title)+'</h2><p>'+esc(r.text)+'</p>'+fold('Mi alapján?','<p>Minden sor egy mentett mérésedből jön: a szabály küszöbe, a mért érték és a mérés dátuma. A jelzés a küszöb átlépését mutatja, nem diagnózist és nem okot.</p>'+hits.map(s=>'<p>'+esc(s.label)+'<br><small>'+trace50(s,state.history,esc)+'</small> '+link('result/'+state.history.find(x=>x.id===s.test).time,'Eredmény')+'</p>').join(''))+'<h3>Következő lépés</h3><p>'+esc(r.action)+'</p>'+note(r.q,r.title)+link('focus/'+r.id,'Fókuszba teszem')+'</article>').join('')+
   tensionHtml50(tension50(state.history),esc)+
   '<h2>További minták</h2>'+rest.map(r=>fold(r.title+' · '+(locked.includes(r)?'hiányzó mérések':'küszöb alatt'),'<p>Legalább '+r.min+' különböző teszt jelzése szükséges.</p>'+testsFor(r.sig.map(s=>s.test)))).join(''))
 }
 if(view==='books'){
  const {items,cats,meta}=shelf50
  open('Önismereti könyvtár','184 forrás és gyakorlat. A besorolások az eredeti gyűjteményből származnak.',
   '<div class="tools"><input type="search" aria-label="Keresés" placeholder="Cím, szerző, témakör"><select aria-label="Kategória"><option value="">Minden kategória</option>'+cats.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.title)+'</option>').join('')+'</select><label><input type="checkbox"> Olvasólistám</label></div><p role="status" id="bookCount"></p><div id="bookList"></div>')
  const search=q('input'),cat=q('select'),only=q('[type=checkbox]')
  search.value=items.find(b=>b.id===id)?.ti||''
  function render(){
   const list=items.filter(b=>(!only.checked||prefs.books.includes(b.id))&&(!cat.value||cat.value===b.c||cat.value===b.c2)&&[b.ti,b.hu,b.a,b.w,...(b.tg||[])].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))
   q('#bookCount').textContent=list.length+' találat · '+prefs.books.length+' a listádon'
   q('#bookList').innerHTML=list.map(b=>fold((b.hu||b.ti)+(b.a?' · '+b.a:''),'<p>'+esc([b.ti,b.y,b.time].filter(Boolean).join(' · '))+'</p><p>'+esc(b.w)+'</p><small>'+esc(meta.ev[b.ev]?.[0])+'</small>'+(b.how||[]).map(t=>'<p>'+esc(t)+'</p>').join('')+'<p>'+testsFor(b.ts)+'</p>'+(/^https?:\/\/|^tel:\+?[0-9]+$/.test(b.u)?'<a rel="noopener noreferrer" target="_blank" href="'+esc(b.u)+'">Forrás megnyitása ↗</a> ':'')+(b.site==='edzes.html'?link('training','Önbizalom-edzés'):'')+'<button data-bookmark50="'+esc(b.id)+'">'+(prefs.books.includes(b.id)?'Leveszem a listáról':'Olvasólistára')+'</button>')).join('')
   if(list.length===1)q('#bookList details').open=true
   on('[data-bookmark50]',b=>{toggle(prefs.books,b.dataset.bookmark50);commit();b.textContent=prefs.books.includes(b.dataset.bookmark50)?'Leveszem a listáról':'Olvasólistára';if(only.checked)render();else q('#bookCount').textContent=list.length+' találat · '+prefs.books.length+' a listádon'})
  }
  search.oninput=cat.onchange=only.onchange=render;render()
 }
 if(view==='paths'){
  open('Olvasási útvonalak','Haladj a saját tempódban. A pipák a profilodban maradnak.',shelf50.paths.map(p=>fold(p.ti+' · '+p.em,'<p>'+esc(p.goal)+'</p>'+testsFor(p.ts)+p.steps.map((s,i)=>{
   const key=p.id+'-'+i
   return '<article class="scene43"><label><input type="checkbox" data-step50="'+key+'" '+(prefs.steps.includes(key)?'checked':'')+'> '+esc(s.w+' · '+s.t)+'</label><p>'+esc(s.d)+'</p>'+(s.i||[]).map(k=>link('books/'+k,shelf50.items.find(b=>b.id===k)?.ti||k)).join(' ')+'</article>'
  }).join(''))).join(''))
  on('[data-step50]',b=>{toggle(prefs.steps,b.dataset.step50);commit()})
 }

 if(view==='partners'){
  const own=pairData50(state.history)
  open('Páros összevetés','A fájl csak a kijelölt tesztek legutóbbi skálapontjait tartalmazza. Titkosítatlan, ezért csak a partnereddel oszd meg. A betöltött pontok nem kerülnek a profilodba.',
   '<h2>1. Saját eredményeim</h2>'+pairTests.map(([k,n])=>own[k]?'<p><label><input type="checkbox" value="'+k+'"> '+esc(n)+'</label></p>':link('info/'+k,n)).join(' ')+'<p><button id="send50">Kijelöltek letöltése</button></p><h2>2. Partnerem eredményei</h2><label><input type="checkbox" id="consent50"> Mindketten hozzájárulunk az összevetéshez.</label><p><input type="file" accept=".json" aria-label="PSYCHE páros fájl"></p><button id="load50">Összevetés</button> <button id="clear50">Partner adatainak törlése</button><div id="output50" role="status"></div>')
  const output=q('#output50'),file=q('[type=file]'),consent=q('#consent50')
  function selected(){return Object.fromEntries([...main.querySelectorAll('input[value]:checked')].map(b=>[b.value,own[b.value]]))}
  const clear=()=>{output.textContent='';file.value='';consent.checked=false}
  q('#clear50').onclick=clear
  main.querySelectorAll('input').forEach(el=>el.onchange=()=>output.textContent='')
  q('#send50').onclick=()=>{
   const data=selected()
   if(!Object.keys(data).length){output.textContent='Jelölj ki legalább egy eredményt.';return}
   download50('psyche-par.json','application/json',JSON.stringify({format:'psyche-pair-1',data}))
  }
  q('#load50').onclick=async()=>{
   const f=file.files[0];output.textContent=''
   if(!consent.checked||!f||!Object.keys(selected()).length){output.textContent='Szükséges a saját teszt kijelölése, a közös hozzájárulás és a partner fájlja.';return}
   try{
    if(f.size>80000)throw Error()
    const raw=await f.text()
    if(!consent.checked||file.files[0]!==f||!output.isConnected)return
    const m=pairRead50({format:'psyche-pair-1',data:selected()}),p=pairRead50(JSON.parse(raw))
    const both=pairTests.filter(([k])=>m[k]&&p[k])
    if(!both.length){output.textContent='Nincs közös kijelölt kérdőív.';return}
    output.innerHTML='<h2>Két nézőpont</h2><p>A különbségek beszélgetésindítók. Melyik helyzetben látjátok ezt másképp?</p>'+both.map(([k,n])=>fold(n,Object.entries(m[k].d).map(([key,[label,v,lo,hi]])=>'<p><b>'+esc(label)+'</b><br>Én · '+v.toLocaleString('hu-HU')+' <meter min="'+lo+'" max="'+hi+'" value="'+v+'"></meter><br>Párom · '+p[k].d[key][1].toLocaleString('hu-HU')+' <meter min="'+lo+'" max="'+hi+'" value="'+p[k].d[key][1]+'"></meter></p>').join(''))).join('')+insights50(m,p,esc).map(x=>'<article class="scene43"><h3>'+esc(x.t)+'</h3><p>'+x.x+'</p></article>').join('')
   }catch{output.textContent='Érvénytelen fájl. PSYCHE 5.0 páros exportot válassz.'}
  }
 }
 if(view==='training'){
  const date=new Date().toISOString().slice(0,10)
  const plan=[...ex50].sort((a,b)=>score(b)-score(a))
  function score(x){return x.tags.filter(t=>state.history.some(r=>r.id===t)).length}
  const daily=plan[Math.floor(Date.now()/86400000)%plan.length]
  const exercise=x=>'<p>'+esc(x.p)+'</p><p>'+esc(x.why)+'</p>'+note('Mit próbáltál ki és mit tapasztaltál?',x.t)
  open('Önbizalom-edzés','A kitöltött tesztekhez kapcsolódó gyakorlatok előrébb kerülnek. Válassz kis, biztonságos lépést.',
   '<article class="scene43"><small>Mai gyakorlat · '+daily.m+' perc</small><h2>'+esc(daily.t)+'</h2>'+exercise(daily)+'</article><h2>Bátorságlétra</h2><form id="ladder50"><input placeholder="Saját lépés" required maxlength="200" list="ideas50" aria-label="Saját lépés"><datalist id="ideas50">'+Object.values(preset50).flat().map(x=>'<option value="'+esc(x)+'">').join('')+'</datalist><label>Nehézség <input type="number" min="1" max="10" value="3" required></label><button>Felveszem</button></form>'+
   prefs.ladder.map(({text,level,done},i)=>'<p><label><input type="checkbox" data-done50="'+i+'" '+(done?'checked':'')+'> '+level+'/10 · '+esc(text)+'</label> <button data-remove50="'+i+'">Törlés</button></p>').join('')+
   '<h2>Gyakorlatok</h2>'+plan.map(x=>fold(x.t+' · '+x.m+' perc',exercise(x))).join('')+'<h2>Naplóm</h2>'+state.notes.filter(n=>plan.some(x=>n.text.startsWith(x.t+' · '))).map(n=>fold(new Date(n.time).toLocaleDateString('hu-HU'),'<p class="note">'+esc(n.text)+'</p>')).join(''))
  q('#ladder50').onsubmit=e=>{e.preventDefault();const [t,n]=e.target.elements;if(!t.value.trim())return;prefs.ladder.push({text:t.value.trim(),level:+n.value,done:false});prefs.ladder.sort((a,b)=>a.level-b.level);commit();route()}
  on('[data-done50]',b=>{prefs.ladder[b.dataset.done50].done=b.checked;commit()})
  on('[data-remove50]',b=>{prefs.ladder.splice(+b.dataset.remove50,1);commit();route()})
 }
 if(view==='focus'){
  const item=patterns.fired.find(x=>x.r.id===id)?.r
  const active=prefs.focus.filter(x=>!x.done)
  open('Heti fókusz','Egyszerre legfeljebb három vállalást kövess. A naptárfájl csak egy semleges emlékeztetőt tartalmaz.',
   (active.length<3?'<form id="add50"><input required maxlength="600" aria-label="Vállalás" placeholder="Mit próbálok ki?" value="'+esc(item?.action||'')+'"><button>Felveszem</button></form>':'<p>Új vállaláshoz zárj le egy kört.</p>')+
   prefs.focus.map((x,i)=>x.done?'':'<article class="scene43"><p>'+esc(x.text)+'</p><button data-close50="'+i+'">Kör lezárása</button> <button data-ics50="'+i+'">Naptárba · egy hét múlva</button></article>').join('')+
   note('Mi változott a héten? Mit folytatnál másképp?','Heti fókusz')+
   '<h2>Lezárt körök</h2>'+prefs.focus.filter(x=>x.done).map(x=>'<p>'+esc(x.text)+'</p>').join('')+
   patterns.fired.map(({r})=>link('focus/'+r.id,r.title)).join(' '))
  if(q('#add50'))q('#add50').onsubmit=e=>{e.preventDefault();let text=e.target.elements[0].value.trim();if(!text||active.length>=3)return;prefs.focus.push({text,done:false});commit();if(id)location.hash='focus';else route()}
  on('[data-close50]',b=>{prefs.focus[b.dataset.close50].done=true;commit();route()})
  on('[data-ics50]',()=>{let d=new Date();d.setDate(d.getDate()+7);d.setHours(18,0,0,0)
   const stamp=t=>t.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
   download50('heti.ics','text/calendar',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//PSYCHE//HU','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@psyche','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(d),'DURATION:PT15M','SUMMARY:Heti visszatekintés','END:VEVENT','END:VCALENDAR',''].join('\r\n'))})
 }
 wireNotes()
}
function download50(name,type,text){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
