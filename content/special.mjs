import {makeTest,H} from '../engine.mjs'
function domains(id,scale,sections,names,lo,hi,extra){
 makeTest({id,scale,sections,score:R=>R,sum:R=>({h:'Területenkénti átlag',d:Object.fromEntries(Object.entries(names).map(([k,n])=>[k,[n,R.mean(k),lo,hi]])),...(extra?{ext:extra(R)}:{})})})
}

{
const DOMAINS = [
  {
    id:'noticing',
    name:'Észrevevés',
    en:'Noticing',
    color:'#d68a8a',
    icon:'I',
    desc:'Mennyire veszed észre a kellemes, semleges és kellemetlen testi érzeteket. Az interocepció alapszintje — a kapu maga.',
    items:[
      {n:1, t:'Amikor feszült vagyok, észreveszem, hol helyezkedik el a feszültség a testemben.'},
      {n:2, t:'Észreveszem, amikor kényelmetlenül érzem magam a testemben.'},
      {n:3, t:'Észreveszem, a testem mely részén érzem magam kényelmesen.'},
      {n:4, t:'Észreveszem a légzésem változásait, például hogy lelassul vagy felgyorsul.'}
    ]
  },
  {
    id:'not-distract',
    name:'Nem-elterelődés',
    en:'Not-Distracting',
    color:'#c97a4a',
    icon:'II',
    desc:'Mennyire jellemző, hogy NEM tereled el magad a kényelmetlen testi érzéseket. A magasabb pontszám azt mutatja, képes vagy bent maradni a kellemetlennel.',
    items:[
      {n:5, t:'Nem veszek tudomást a fizikai feszültségről vagy kényelmetlenségről, amíg súlyosabbá nem válik.', reverse:true},
      {n:6, t:'Elterelem a figyelmemet a kényelmetlen érzésekről.', reverse:true},
      {n:7, t:'Amikor fájdalmat vagy kényelmetlenséget érzek, igyekszem erőből túllépni rajta.', reverse:true},
      {n:8, t:'Igyekszem nem tudomást venni a fájdalomról.', reverse:true},
      {n:9, t:'Úgy hessegetem el a kényelmetlen érzéseket, hogy valami másra összpontosítok.', reverse:true},
      {n:10, t:'Amikor kellemetlen testi érzéseim vannak, valami mással foglalom le magam, hogy ne kelljen érezni őket.', reverse:true}
    ]
  },
  {
    id:'not-worry',
    name:'Nem-aggódás',
    en:'Not-Worrying',
    color:'#d4a04a',
    icon:'III',
    desc:'Mennyire jellemző, hogy NEM aggódsz vagy szorongsz a testi érzések miatt. A magasabb érték érzelmi nyugalmat jelez a testi élményekkel kapcsolatban.',
    items:[
      {n:11, t:'Amikor fizikai fájdalmat érzek, felzaklatom magam.', reverse:true},
      {n:12, t:'Aggódni kezdek, hogy valami baj van, ha bármilyen kényelmetlenséget érzek.', reverse:true},
      {n:13, t:'Képes vagyok észrevenni egy kellemetlen testi érzést anélkül, hogy aggódnék miatta.'},
      {n:14, t:'Nyugodt tudok maradni és nem aggódom, amikor kényelmetlenséget vagy fájdalmat érzek.'},
      {n:15, t:'Amikor kényelmetlenséget vagy fájdalmat érzek, nem tudom kiverni a fejemből.', reverse:true}
    ]
  },
  {
    id:'attention',
    name:'Figyelem-szabályozás',
    en:'Attention Regulation',
    color:'#7a9b7e',
    icon:'IV',
    desc:'Mennyire vagy képes fenntartani és irányítani a figyelmet a testi érzéseken. Ez egy aktív, megtanulható készség — a meditáció és szomatikus gyakorlatok közvetlen célja.',
    items:[
      {n:16, t:'Figyelni tudok a légzésemre anélkül, hogy a körülöttem zajló dolgok elterelnék a figyelmemet.'},
      {n:17, t:'Akkor is tudatában tudok maradni a belső testi érzeteimnek, ha sok minden történik körülöttem.'},
      {n:18, t:'Amikor valakivel beszélgetek, figyelni tudok a testtartásomra.'},
      {n:19, t:'Ha elkalandozik a figyelmem, vissza tudom terelni a testemre.'},
      {n:20, t:'Át tudom irányítani a figyelmemet a gondolkodásról a testem érzékelésére.'},
      {n:21, t:'A testem egészére figyelni tudok akkor is, ha valamelyik részében fájdalmat vagy kényelmetlenséget érzek.'},
      {n:22, t:'Képes vagyok tudatosan a testem egészére összpontosítani.'}
    ]
  },
  {
    id:'emotional-aware',
    name:'Érzelmi tudatosság',
    en:'Emotional Awareness',
    color:'#b46343',
    icon:'V',
    desc:'Mennyire vagy tudatában az érzelmek és testi érzetek kapcsolatának. Ez az alexitímia ellentéte — a "test mint érzelmi térkép" képessége.',
    items:[
      {n:23, t:'Észreveszem, hogyan változik a testem, amikor dühös vagyok.'},
      {n:24, t:'Amikor valami nincs rendben az életemben, azt érzem a testemben.'},
      {n:25, t:'Észreveszem, hogy egy békés élmény után másképp érzem a testemet.'},
      {n:26, t:'Észreveszem, hogy a légzésem szabaddá és könnyeddé válik, amikor jól érzem magam.'},
      {n:27, t:'Észreveszem, hogyan változik a testem, amikor boldog vagy örömteli vagyok.'}
    ]
  },
  {
    id:'self-reg',
    name:'Önszabályozás',
    en:'Self-Regulation',
    color:'#6b8e9e',
    icon:'VI',
    desc:'Mennyire vagy képes a testi tudatosság révén szabályozni a belső állapotodat. Az önszabályozás itt nem akaratlagos kontrollt jelent, hanem a testtel való együttműködést.',
    items:[
      {n:28, t:'Amikor túlterheltnek érzem magam, megtalálom magamban a nyugodt pontot.'},
      {n:29, t:'Amikor a testemre irányítom a figyelmemet, nyugalmat érzek.'},
      {n:30, t:'A légzésemmel csökkenteni tudom a feszültséget.'},
      {n:31, t:'Amikor elmerülök a gondolataimban, meg tudom nyugtatni az elmémet azzal, hogy a testemre vagy a légzésemre összpontosítok.'}
    ]
  },
  {
    id:'body-listen',
    name:'Test-hallgatás',
    en:'Body Listening',
    color:'#9a7090',
    icon:'VII',
    desc:'Aktívan hallgatod-e a tested üzeneteit, és bízol-e abban, amit "mond". Ez a test mint információforrás elismerése — fontos jelzéseket küld, ha hallgatod.',
    items:[
      {n:32, t:'Figyelek arra, milyen információt ad a testem az érzelmi állapotomról.'},
      {n:33, t:'Amikor zaklatott vagyok, időt szánok arra, hogy megvizsgáljam, hogyan érzi magát a testem.'},
      {n:34, t:'Hallgatok a testemre, hogy segítsen eldönteni, mit tegyek.'}
    ]
  },
  {
    id:'trusting',
    name:'Bizalom',
    en:'Trusting',
    color:'#8b9a5b',
    icon:'VIII',
    desc:'Mennyire bízol a tested és tartod barátságos, biztonságos helynek. Ez a MAIA-2 egyik területe; betegség, fájdalom vagy nehéz tapasztalat után csökkenhet.',
    items:[
      {n:35, t:'Otthon érzem magam a testemben.'},
      {n:36, t:'Úgy érzem, a testem biztonságos hely.'},
      {n:37, t:'Megbízom a testi érzeteimben.'}
    ]
  }
];

// Lapos itemlistát csinálunk
const ITEMS = [];
DOMAINS.forEach(d=>{
  d.items.forEach(it=>{
    ITEMS.push({...it, domain:d.id, domainName:d.name, color:d.color, reverse:!!it.reverse});
  });
});
const TOTAL = ITEMS.length;

// LIKERT skála címkék
const LIKERT = [
  {v:0,l:'soha'},
  {v:1,l:'ritkán'},
  {v:2,l:'néha'},
  {v:3,l:'gyakran'},
  {v:4,l:'többnyire'},
  {v:5,l:'mindig'}
];

// ============ STATE ============

domains('maia2',LIKERT,DOMAINS.map(d=>({title:d.name,items:d.items.map(i=>({...i,s:d.id,r:i.reverse}))})),Object.fromEntries(DOMAINS.map(d=>[d.id,d.name])),0,5)
}

{
const SCALES = {
  ses:{
    id:'ses',
    name:'SES — Szexuális izgalom',
    short:'SES',
    en:'Sexual Excitation',
    color:'#e94e3a',
    n:15,
    desc:'Mennyire könnyen indul be a szexuális válaszrendszered különféle ingerekre. A "gáz pedál" érzékenysége. Magasabb pontszám = könnyebben aktiválódó rendszer.',
    role:'Excitatorikus rendszer (BAS — behavioral activation, dopaminerg háló)',
  },
  sis1:{
    id:'sis1',
    name:'SIS1 — Belső gátlás',
    short:'SIS1',
    en:'Inhibition due to threat of performance failure',
    color:'#3d8eb9',
    n:15,
    desc:'Belső, teljesítményhez kapcsolódó gátlás. A "mi lesz, ha nem megy" típusú aggodalom. Nem érték-alapú gátlás — automatikus, autonóm idegrendszeri reakció.',
    role:'Performance-anxiety gátló rendszer (BIS — behavioral inhibition, prefrontalis kontroll)',
  },
  sis2:{
    id:'sis2',
    name:'SIS2 — Külső gátlás',
    short:'SIS2',
    en:'Inhibition due to threat of performance consequences',
    color:'#1f5876',
    n:15,
    desc:'Külső következményekre érzékeny gátlás. Lebukás, nem-kívánt terhesség, érzelmi kockázat, ítélet. Védő funkciója van — csak a túl magas érték problémás.',
    role:'Consequence-anxiety gátló rendszer (kortiko-limbikus kockázat-feldolgozás)',
  }
};

// teljes itemlista — Janssen et al. (2002) men's 45-item változat
// magyar fordítás: házi fordítás, nem validált (a tételszámok eltérhetnek a közölt alskálákétól)

// magyar szöveg: helyi, nem validált; a tételek saját szövegezésűek, nem az eredeti Janssen-tételek fordításai

// magyar fordítás: helyi; az eredeti angol skála validált, a magyar szöveget hivatalos validációval nem vetették össze
const ITEMS = [
  // SES (14)
  {n:1, scale:'ses', t:'Amikor egy nagyon vonzó embert látok, már az is felizgat.'},
  {n:2, scale:'ses', t:'Felizgatok, ha egy szexi szerelmes jelenetet látok egy filmben.'},
  {n:3, scale:'ses', t:'Egy spontán helyzet a partneremmel könnyen felizgat.'},
  {n:4, scale:'ses', t:'Amikor egy nőt vonzónak találok, fizikai izgalmi reakcióm van.'},
  {n:5, scale:'ses', t:'Amikor egy nőt érdekesnek és intelligensnek találok, érzem a szexuális izgalmat.'},
  {n:6, scale:'ses', t:'Néha egy bizonyos hangulat, illat, vagy zene felizgat.'},
  {n:7, scale:'ses', t:'Egy szexi kép, video gyorsan beindít.'},
  {n:8, scale:'ses', t:'Amikor egy nő a fülembe suttog, izgalmi állapotba kerülök.'},
  {n:9, scale:'ses', t:'Erotikus fantáziáim szexuálisan felizgatnak.'},
  {n:10, scale:'ses', t:'Ha találkozok egy vonzó nővel, felizgatok.'},
  {n:11, scale:'ses', t:'Egy nőt csábítónak találok, ha bizonyos típusú ruhát visel.'},
  {n:12, scale:'ses', t:'Amikor a partneremmel hosszú ideje együtt vagyunk, és látom őt valami szexis dologban, felizgat.'},
  {n:13, scale:'ses', t:'Egy érintés egy érzékeny ponton hamar felizgat.'},
  {n:14, scale:'ses', t:'Egy spontán flörtből gyorsan eljutok a szexuális izgalomig.'},

  // SIS1 (14) — performance failure
  {n:15, scale:'sis1', t:'Ha attól tartok, hogy nem tudok merevedést tartani, ez tényleg problémát okoz.'},
  {n:16, scale:'sis1', t:'Ha a fejemben van, hogy esetleg nem áll fel, valóban gondom lesz vele.'},
  {n:17, scale:'sis1', t:'Ha egyszer korábbi partnerrel volt szexuális problémám, az aggaszt a következő alkalommal.'},
  {n:18, scale:'sis1', t:'Ha aggódom, hogy nem leszek elég jó az ágyban, az gátló hatású.'},
  {n:19, scale:'sis1', t:'Ha észreveszem, hogy a merevedésem gyengül, könnyen elveszítem teljesen.'},
  {n:20, scale:'sis1', t:'Ha észreveszem, hogy figyelnek/megítélnek szex közben, az csökkenti az izgalmamat.'},
  {n:21, scale:'sis1', t:'Ha a partnerem elégedetlen vagy kritikus, az erőteljesen csökkenti a vágyamat.'},
  {n:22, scale:'sis1', t:'Stresszes vagy fáradt állapotban szinte nincs szexuális vágyam.'},
  {n:23, scale:'sis1', t:'Ha úgy érzem, "muszáj" teljesítenem, az gátol.'},
  {n:24, scale:'sis1', t:'Ha a partnerem nem reagál pozitívan, gyorsan elveszítem az izgalmamat.'},
  {n:25, scale:'sis1', t:'Az új partner körüli idegesség könnyen blokkol szexuálisan.'},
  {n:26, scale:'sis1', t:'Ha úgy érzem, lassú vagyok / nem érem el az orgazmust, az tovább gátol.'},
  {n:27, scale:'sis1', t:'Ha bármilyen testi kényelmetlenség (fájdalom, fáradtság, hideg) van, az hamar elviszi a vágyat.'},
  {n:28, scale:'sis1', t:'Ha a fejemben sok más dolog van, nehezen kapcsolok rá szexuális helyzetekre.'},

  // SIS2 (11) — performance consequences
  {n:29, scale:'sis2', t:'Ha esély van rá, hogy meglepnek minket szex közben (pl. mások a közelben vannak), elveszítem az izgalmamat.'},
  {n:30, scale:'sis2', t:'Ha aggódok a nem kívánt terhesség miatt, elveszítem az izgalmamat.'},
  {n:31, scale:'sis2', t:'Ha aggódok egy nemi úton terjedő betegségtől, az csökkenti az izgalmamat.'},
  {n:32, scale:'sis2', t:'Ha azt érzem, hogy mások hallhatnak minket, az erősen csökkenti az izgalmat.'},
  {n:33, scale:'sis2', t:'Olyan helyen, ahol bárki bemehet, nem tudok teljesen átadni magam.'},
  {n:34, scale:'sis2', t:'Ha attól tartok, hogy a partnerem érzelmileg nem áll készen, az gátol.'},
  {n:35, scale:'sis2', t:'Ha egy szituáció kockázatosnak tűnik (lebukás, megítélés), az leállít.'},
  {n:36, scale:'sis2', t:'Ha valamiért nyomot hagyhatunk (pl. szállodában, idegen helyen), az csökkenti az izgalmamat.'},
  {n:37, scale:'sis2', t:'Ha az utolsó pillanatban derül ki valami nem várt dolog (mens, nem tiszta hely), az teljesen leállít.'},
  {n:38, scale:'sis2', t:'Ha egy szituáció erkölcsileg kétségesnek tűnik nekem, az gátol.'},
  {n:39, scale:'sis2', t:'Ha a partnerem reakciójáról bizonytalan vagyok, az csökkenti az izgalmamat.'},

  // Néhány további SES item
  {n:40, scale:'ses', t:'Egy kalandos / új szexuális szituáció gyorsan beindít.'},

  // és SIS1
  {n:41, scale:'sis1', t:'Az alkohol vagy fáradtság teljesítményproblémát okozhat nálam, és emiatt aggódom.'},

  // és néhány SIS2
  {n:42, scale:'sis2', t:'Ha nincs védekezés, nem tudok belemerülni a szexbe.'},
  {n:43, scale:'sis2', t:'Ha érzem, hogy a partnerem belekényszerült valamibe, az teljesen leállít.'},
  {n:44, scale:'sis2', t:'Egy intenzív érzelmi konfliktus a kapcsolatomban hetekre leveszi a libidómat.'},
  {n:45, scale:'sis2', t:'Ha érzelmileg nem érzem biztonságban magam, nem tudok átadni a szexnek.'}
];

const TOTAL = ITEMS.length;


const LIKERT = [
  {v:1, l:'nagyon nem'},
  {v:2, l:'inkább nem'},
  {v:3, l:'inkább igen'},
  {v:4, l:'nagyon igen'}
];

// ============ STATE ============

domains('sisses',LIKERT,[{items:ITEMS.map(i=>({...i,s:i.scale,scale:undefined,r:i.rev}))}],Object.fromEntries(Object.values(SCALES).map(d=>[d.id,d.name])),1,4)
}

{
const SCHEMAS = [
  {kod:"ed", nev:"Érzelmi Depriváció",        dom:"I",   start:1,   end:9,
   leiras:"Az Érzelmi Depriváció séma azzal a mélyen gyökerező meggyőződéssel jár, hogy alapvető érzelmi szükségleteid sohasem fognak kielégülni. Úgy érzed, senki sem fog igazán gondoskodni rólad, meghallgatni, megérteni vagy melegséget adni.",
   eredet:"Jellemzően érzelmileg távolságtartó, hideg vagy elfoglalt szülők esetén alakul ki. A gyermek nem kapott elegendő szeretetet, figyelmet, empátiát vagy útmutatást. A szülők fizikailag jelen lehettek, de érzelmileg elérhetetlenek voltak.",
   viselkedes:"Érzelmileg szűkös partnereket választasz. Nem mersz igényeket megfogalmazni. Magányosnak érzed magad még kapcsolatokban is. Esetleg túlzottan önellátóvá válsz.",
   terapia:"Gyakorold az igények megfogalmazását kis lépésekben. Keresd azokat a kapcsolatokat, ahol valódi empátiát kapsz. Dolgozz azzal a hiedelmeddel, hogy nem érdemlem meg a gondoskodást.",
   items:["Az emberek nem elérhetőek érzelmi szükségleteim kielégítésére.","Nem kaptam szeretetet és figyelmet.","Többnyire nem volt senkim, akihez tanácsért vagy érzelmi támogatásért fordulhattam volna.","Többnyire nem volt senkim, aki gondoskodott volna rólam, megosztotta volna velem az életét, vagy igazán érdekelte volna minden, ami velem történik.","Életem során legtöbbször nem volt olyan személy, aki közeledni próbált volna hozzám, és sok időt szánt volna arra, hogy együtt legyünk.","Általában nem voltak olyan emberek, akik melegséget, biztonságot, és szeretetet adtak volna.","Életem során többnyire nem éreztem, hogy valaki számára különösen fontos vagyok.","Többnyire nem volt olyan személy, aki valóban meghallgatott és megértett volna, tisztában lett volna valódi szükségleteimmel, érzelmeimmel.","Ritkán volt részem abban, hogy egy rátermett személy igaz tanácsot és útmutatást nyújtott volna, amikor nem tudtam, mihez kezdjek."]},
  {kod:"ab", nev:"Elhagyatottság / Instabilitás", dom:"I", start:10, end:27,
   leiras:"Az Elhagyatottság séma azzal a meggyőződéssel jár, hogy a számodra fontos személyek előbb-utóbb elhagynak, elveszíted őket, vagy kapcsolataid természetüknél fogva instabilak és végesek.",
   eredet:"Korai veszteségélmények (szülő halála, válás, gyakori költözések), érzelmileg kiszámíthatatlan szülő, vagy a gyermek ismételt elhagyásának tapasztalata.",
   viselkedes:"Túlzott ragaszkodás és féltékenység. Önbeteljesítő jóslat: elüldözöd az embereket. Pánikszerű reakció, ha valaki késik vagy nem elérhető.",
   terapia:"Dolgozz az egyedüllét tolerálásán fokozatosan. Kérdezd meg: Van-e valódi bizonyíték az elhagyásra? Érzelmi szabályozási technikák segítenek szorongásos pillanatokban.",
   items:["Aggódom, hogy azok, akiket szeretek hamarosan meghalnak, annak ellenére, hogy nincs olyan egészségügyi problémájuk, ami ezt indokolttá tenné.","Azt veszem észre, hogy a hozzám közel állókhoz betegesen ragaszkodom, mert attól félek, hogy el fognak hagyni.","Aggódom, hogy szeretteim elhagynak, vagy elhanyagolnak.","Úgy érzem, nincsen stabil érzelmi támaszom.","Nem hiszem, hogy a fontos kapcsolatok örökké tartanak, azt hiszem, előbb-utóbb véget érnek.","A függőségig ragaszkodom az olyan partnerkapcsolatokhoz, ahol a másik fél nem tudja elkötelezni magát irányomban.","Végül, azt hiszem, egyedül maradok.","Kétségbe esem, mikor azt érzem, hogy egy szeretett személy kezd eltávolodni tőlem.","Néha annyira félek, hogy elhagynak, hogy inkább elüldözöm magamtól az embereket.","Nagyon felzaklat, ha valaki elhagy, akár csak rövid időre is.","Nem számíthatok arra, hogy azok, akik támogatnak, rendszerint velem lesznek, amikor erre szükségem van.","Nem engedhetem meg magamnak, hogy túl közel kerüljek másokhoz, mert soha sem lehetek biztos benne, hogy mindig mellettem lesznek, amikor kell.","Úgy tűnik, az életemben legfontosabb szerepet játszó személyek mindig jönnek és mennek.","Sokat aggódom amiatt, hogy az általam szeretett személyek találnak valakit, akit nálam jobban szeretnek, és elhagynak.","A hozzám közel állók mindig nagyon kiszámíthatatlanok voltak. Egyik percben figyelmesek és kedvesek, a másikban haragosak, zaklatottak, magukba zárkóznak, veszekszenek stb.","Annyira szükségem van másokra, hogy aggódom, mi lesz, ha elveszítem őket.","Annyira védtelennek érzem magam, ha nincs mellettem valaki, aki megvédjen, hogy sokszor aggódom, elveszíthetem támaszaimat.","Nem adhatom igazán önmagamat, és nem fejezhetem ki azt, aki valójában vagyok, mert akkor elhagynának."]},
  {kod:"ma", nev:"Bizalmatlanság / Abúzus",      dom:"I", start:28, end:44,
   leiras:"A Bizalmatlanság/Abúzus séma azt a várakozást jelenti, hogy mások szándékosan bántani, kihasználni, becsapni vagy megalázni fognak.",
   eredet:"Lehetséges, de nem biztos háttér: gyermekkori fizikai, érzelmi vagy szexuális bántalmazás, szülői kihasználás vagy manipuláció, illetve olyan környezet, ahol valóban veszélyes volt megbízni másokban. A séma ilyen tapasztalat nélkül is kialakulhat, és a kérdőív nem mutatja meg az okot.",
   viselkedes:"Állandó éberség és gyanakvás. Mások próbára tétele. Védekezőség és nehézség az intimitással. Preemptív támadás.",
   terapia:"Lassú bizalomépítés kis kockázatú helyzetekben. Különbségtétel múlt és jelen között. Kérdezd meg: Van-e valódi jele a rossz szándéknak?",
   items:["Úgy érzem, ki akarnak használni.","Gyakran úgy érzem, meg kell védenem magam másoktól.","Úgy érzem, mások jelenlétében nem engedhetem el magam igazán, mert akkor szándékosan bántani próbálnának.","Ha valaki kedvesen viselkedik velem, feltételezem, hogy akar valamit.","Csak idő kérdése, mielőtt valaki elárul.","A legtöbb ember mindig csak magára gondol.","Nehezemre esik, hogy megbízzak másokban.","Elég gyanakvó vagyok mások hátsó szándékait illetően.","A legtöbb ember ritkán őszinte, és általában nem az, aminek látszik.","Általában próbálom kitalálni, mi lehet a másik hátsó gondolata.","Ha azt gondolom valakiről, hogy bántani akar, igyekszem, hogy én üssek először.","Ha valaki azt akarja, hogy megbízzak benne, előbb be kell bizonyítania a jó szándékát.","Próbára teszem az embereket, hogy lássam, igazat mondanak-e, és valóban jó szándékkal közelednek hozzám.","Hiszek a mondásban: Uralkodj, vagy mások fognak uralkodni rajtad.","Elönt a harag, ha arra gondolok, hogy életem során milyen sokan bántak méltánytalanul velem.","Életem során a hozzám közel állók kihasználtak, vagy felhasználtak saját céljaik érdekében.","Számomra fontos személyek testileg, érzelmileg vagy szexuálisan bántalmaztak."]},
  {kod:"si", nev:"Társas Izoláció",              dom:"I", start:45, end:54,
   leiras:"A Társas Izoláció séma azt az érzést jelenti, hogy alapvetően különbözöl másoktól, nem tartozol sehová. Ez a magány belső élmény – akkor is ott van, ha emberek vesznek körül.",
   eredet:"Más kultúrájú vagy értékrendű famiglia, iskolai kiközösítés, tartós mobbing, vagy olyan különleges körülmények, amelyek elkülönítettek kortársaidtól.",
   viselkedes:"Kerülöd a társas helyzeteket. Nem kezdeményezel kapcsolatokat. Csoporthelyzetekben kívülállónak érzed magad.",
   terapia:"Keress egy olyan csoportot, ahol valódi hasonlóságot találsz. Teszteld a 'különbözöm' hiedelmeket. Fokozatosan növeld a társas expozíciót.",
   items:["Nem illek sehova.","Alapvetően más vagyok, mint a többi ember.","Nem tartozom sehova; magamnak való vagyok.","Úgy érzem, a többi ember számára idegen vagyok.","Elszigeteltnek és magányosnak érzem magam.","Mindig csoporton kívülinek érzem magam.","Senki sem ért meg igazán.","A családom mindig is különbözött a környezetünkben élő más családoktól.","Néha úgy érzem magam, mint egy földön kívüli.","Ha holnap eltűnnék, senki sem venné észre."]},
  {kod:"ds", nev:"Fogyatékosság / Szégyen",      dom:"I", start:55, end:69,
   leiras:"A Fogyatékosság/Szégyen séma azt a mélyen gyökerező meggyőződést jelenti, hogy alapvetően hibás, értéktelen, szerethetetlen vagy elfogadhatatlan vagy.",
   eredet:"Folyamatos kritika, megszégyenítés gyermekkorban. Feltételes szeretet: csak akkor szeretnek, ha tökéletes vagy.",
   viselkedes:"Titkolózás és maszk viselése. Önszabotázs sikeres helyzetekben. Vonzódás kritikus emberekhez.",
   terapia:"Az önegyüttérzés fejlesztése kulcsfontosságú. Dolgozz a szégyenre jellemző titkokkal. Kérdezd meg: Mit mondanék egy barátomnak, ha így érezne?",
   items:["Senki, akire vágyom, nem kívánna, nem szeretne, ha ismerné a hiányosságaimat.","Senki, akire vágyom, nem maradna a közelemben, ha megismerné valódi énemet.","Alapvetően hibás, és tökéletlen vagyok.","Bárhogyan is próbálom, úgy érzem, képtelen vagyok elnyerni egy számomra fontos nő/férfi megbecsülését, vagy elismerését.","Nem érdemlem meg mások szeretetét, figyelmét, és megbecsülését.","Úgy érzem, nem vagyok méltó a szeretetre.","Alapvető tulajdonságaim túlságosan elfogadhatatlanok ahhoz, hogy felfedjem magam mások előtt.","Ha valaki felfedezné alapvető hibáimat, nem tudnék többé a szemébe nézni.","Ha valaki kedvel, úgy érzem, félrevezettem.","Azt hiszem, vonzódom az olyan emberekhez, akik keményen kritizálnak, és elutasítanak.","Vannak olyan mély titkaim, melyekről nem szeretném, ha a hozzám közel állók tudomást szereznének.","Az én hibám, hogy a szüleim nem tudtak eléggé szeretni.","Nem hagyom, hogy az emberek felfedezzék a valódi énemet.","Egyik legnagyobb félelmem, hogy felfedezik a hibáimat.","Nem értem, hogyan szerethetne engem bárki."]},
  {kod:"su", nev:"Társas Nemkívánatosság",        dom:"I", start:70, end:78,
   leiras:"A Társas Nemkívánatosság séma azt jelenti, hogy társadalmilag vonzatlannak, érdektelennek tartod magad – akár megjelenésed, akár szociális készségeid alapján.",
   eredet:"Gúnyolódás, kiközösítés kortársak részéről. Szülői üzenetek a külső megjelenéssel kapcsolatban.",
   viselkedes:"Kerülöd a társas helyzeteket. Nehézséged van új kapcsolatok kialakításával. Belső kritikus hang.",
   terapia:"Teszteld a feltevéseket: valóban unalmasnak tartanak? Keress bizonyítékot az ellenkezőjére. Fokozatos szociális expozíció.",
   items:["Nem vagyok szexuálisan vonzó.","Túl kövér vagyok.","Csúnya vagyok.","Nem tudok normálisan lefolytatni egy beszélgetést.","Társasági helyzetben buta és unalmas vagyok.","Azok az emberek, akiket tisztelek, nem állnának szóba velem, alacsony társadalmi helyzetem miatt.","Soha nem tudom, mit kellene éppen mondanom.","Az emberek nem akarják, hogy a körükhöz tartozzam.","Mások jelenlétében nagyon zavarban vagyok."]},
  {kod:"fa", nev:"Teljesítmény Kudarc",           dom:"II", start:79, end:87,
   leiras:"A Teljesítmény Kudarc séma azt a meggyőződést jelenti, hogy kudarcra ítélt vagy a munkában, iskolában – alapvetően inkompetens vagy, mások mindig jobbak nálad.",
   eredet:"Szülők, akik más gyerekekkel hasonlítgatták a teljesítményed. Korai kudarcélmények. Túlzottan kritikus tanárok.",
   viselkedes:"Kerülöd a kihívásokat. Önbeteljesítő jóslat. Teljesítményed leértékelése. Állandó összehasonlítgatás.",
   terapia:"Dokumentáld a valódi sikereket. Kérdezd meg: Tényleg rosszabb vagyok, vagy csak így érzem? Tűzz ki kis, elérhető célokat.",
   items:["Szinte semmi, amit a munkahelyemen (iskolában) csinálok, nem annyira jó, mint amit mások meg tudnak csinálni.","Ha teljesítenem kell, nem tudok megfelelni.","A legtöbb ember nálam többre képes a munka, és a teljesítmény terén.","Mindig kudarcot vallok.","Nem vagyok olyan tehetséges a munkámban, mint a legtöbb ember.","Ha munkáról (iskoláról) van szó, nem vagyok olyan intelligens, mint legtöbben.","A munka területén érő kudarcok és hiányosságok miatt megalázva érzem magam.","Gyakran szégyenkezem mások előtt, mert teljesítményem nem mérhető az övékhez.","Gyakran összevetem a teljesítményemet másokéval, és azt érzem, hogy ők sokkal sikeresebbek nálam."]},
  {kod:"di", nev:"Funkcionális Függőség",          dom:"II", start:88, end:102,
   leiras:"A Funkcionális Függőség séma azt a hitet jelenti, hogy képtelen vagy egyedül megbirkózni a mindennapokkal – döntéseket hozni, problémákat megoldani, önállóan funkcionálni.",
   eredet:"Túlvédő szülők, akik mindent elvégeztek helyetted. Vagy elhanyagolás, ahol senki sem tanított meg az alapvető készségekre.",
   viselkedes:"Állandó megerősítést keresel döntéseidhez. Ráhagyatkozol másokra. Szorongsz, ha egyedül kell döntened.",
   terapia:"Fokozatosan növeld az önálló döntések számát. Tartsd számon, mikor oldottál meg valamit egyedül.",
   items:["Úgy érzem, egyedül nem tudok elboldogulni a mindennapi életben.","Ahhoz hogy boldoguljak, szükségem van mások segítségére.","Nem hiszem, hogy egyedül is jól elboldogulnék.","Azt hiszem, mások jobban tudnak gondoskodni rólam, mint én magam.","A munkahelyemen kívül nehezen birkózom meg az új feladatokkal, hacsak nem segít valaki eligazodni.","Úgy gondolom, hogy a hétköznapi életben másoktól függő személy vagyok.","Mindent elrontok, amihez csak nyúlok, és nem csak a munkámban (az iskolában).","Az élet legtöbb területén ostoba vagyok.","Ha a hétköznapi helyzetekben saját ítélőképességemben bízom, rossz döntéseket hozok.","Nincs józan ítélőképességem.","A hétköznapi életben nem támaszkodhatom saját véleményemre.","Nem érzem magam képesnek a mindennapi életben felmerülő problémák megoldására.","Úgy érzem, szükségem van egy megbízható személyre, aki tanácsot ad gyakorlati kérdésekben.","Inkább gyereknek, mintsem felnőttnek érzem magam, amikor hétköznapi feladataimat kell elintézni.","A mindennapi élet feladatait rendkívül megterhelőnek érzem."]},
  {kod:"vh", nev:"Sérülékenység",                  dom:"II", start:103, end:116,
   leiras:"A Sérülékenység séma állandó félelemmel jár, hogy bármikor katasztrófa történhet – egészségügyi, anyagi, természeti vagy bűncselekmény áldozata leszel.",
   eredet:"Szorongó, katasztrofizáló szülő. Valódi korai traumatikus élmény. Kiszámíthatatlan, kaotikus gyermekkor.",
   viselkedes:"Állandó aggodalom. Kerülöd a kockázatot. Túlzott óvatosság. Testi tünetek katasztrofizálása.",
   terapia:"Kérdezd meg: Mi a valódi valószínűsége ennek? Relaxációs és mindfulness technikák. A kockázat tolerálásának fokozatos növelése.",
   items:["Úgy tűnik, nem tudok megszabadulni a gondolattól, hogy bármelyik percben történhet valami.","Úgy érzem, bármelyik percben jöhet valami katasztrófa (természeti, bűncselekmény, gazdasági, vagy egészségügyi).","Attól félek otthontalanná, vagy csavargóvá válok.","Félek, hogy megtámadnak.","Úgy érzem, igen óvatosan kell bánnom a pénzzel, máskülönben a végén földönfutóvá válok.","Nagyon elővigyázatos vagyok, nehogy megbetegedjem, vagy megsebesüljek.","Attól félek, hogy minden pénzemet elvesztem, és nyomorogni fogok.","Aggódom, hogy valami komoly betegségem van, annak ellenére, hogy semmi ilyesmit nem mondott az orvosom.","Félelemmel teli ember vagyok.","Sokat aggódom a világban történő rossz dolgok miatt: bűnözés, környezet szennyezés, stb.","Gyakran úgy érzem, hogy megbolondulok.","Gyakran úgy érzem, hogy mindjárt rám tör egy szorongásos roham.","Gyakran aggódom, hogy szívinfarktusom lesz, annak ellenére, hogy szinte semmi okom az aggodalomra.","Úgy érzem, a világ veszélyes."]},
  {kod:"em", nev:"Behálózottság",                  dom:"II", start:117, end:127,
   leiras:"A Behálózottság séma azt jelenti, hogy annyira összefonódtál egy fontos személlyel, hogy nehezen tudod, ki vagy valójában – milyen a saját véleményed, vágyaid, identitásod.",
   eredet:"Szülő, aki érzelmileg túlzottan függővé tette a gyermeket. Bűntudatot keltett az önállóság minden kísérleténél.",
   viselkedes:"Nehézség önálló döntésekkel. Szülővel vagy partnerrel való túlzott egybeolvadás. Bűntudat, ha saját utadon jársz.",
   terapia:"Dolgozz az identitás építésén. Fokozatosan növeld az egészséges távolságot. Kérdezd meg: Ha senki sem nézné, mit választanék?",
   items:["Nem tudtam olyan mértékben leválni a szüleimről, mint ahogy ezt -- látszólag -- a velem egykorú emberek tették.","A szüleim és én túlságosan is hajlamosak vagyunk beleszólni egymás életébe és problémáiba.","A szüleimnek és nekem nagyon nehezen megy, hogy bűntudat és csalódás érzése nélkül bármilyen intim apróságot elhallgassunk egymás elől.","A szüleimnek és nekem naponta kell beszélnünk egymással, e nélkül valamelyik félre rátör a bűntudat, sértődés, csalódás, vagy magányosság érzete.","Gyakran érzem, hogy nincs saját identitásom, ami elkülönítene a szüleimtől vagy a partneremtől.","Gyakran érzem, hogy a szüleim rajtam keresztül élnek – nincs saját, külön életem.","Nagyon nehezen tartok távolságot intim kapcsolatokban; nehezen tudom megőrizni azt az érzést, hogy saját független személyiségem van.","Annyira belefolyok a szüleim, és partnerem életébe, hogy nem is tudom, ki vagyok, és mit akarok.","Nehezemre esik, hogy elkülönítsem saját nézőpontomat a szüleim, vagy partnerem nézőpontjától.","Gyakran érzem, hogy a szüleimtől, vagy partneremtől nincs független magánéletem.","Úgy érzem, hogy a szüleimet nagyon bántja, vagy bántaná, ha egyedül, tőlük függetlenül élek/nék."]},
  {kod:"sb", nev:"Leigázottság",                   dom:"IV", start:128, end:137,
   leiras:"A Leigázottság séma azt jelenti, hogy feladod saját akaratodat mások kedvéért – félelemből, büntetéstől vagy elutasítástól való rettegésből nem mersz nemet mondani.",
   eredet:"Domináns, kontrollálló szülő. Olyan légkör, ahol a saját akarat kifejezése következményekkel járt.",
   viselkedes:"Nem mersz nemet mondani. Mások igényei mindig előrébb. Passzív-agresszív viselkedés a közvetlen konfrontáció helyett.",
   terapia:"Asszertivitás tréning. Kis lépésekben gyakorold a saját igény kifejezését. Mi a legrosszabb, ami történhet, ha nemet mondok?",
   items:["Hagyom, hogy mások irányítsák a dolgokat, mert félek vállalni a következményeket.","Azt hiszem, sok bajom származna abból, ha azt csinálnám, amit akarok.","Úgy érzem, nincs más választásom, mint hogy mások kéréseire beadjam a derekam, különben valamilyen módon megtorolnák, vagy elutasítanának.","Kapcsolataimban hagyom, hogy a másik fél diktáljon.","Mindig hagytam, hogy mások hozzanak döntéseket helyettem, így valójában nem tudom, hogy én magam mit akarok.","Úgy érzem, életem legfontosabb döntéseit nem én magam hoztam.","Nagyon odafigyelek, hogy eleget tegyek mások kívánságának, hogy ne utasítsanak el.","Nehezemre esik, hogy megköveteljem saját jogaim tiszteletben tartását, és érzelmeim figyelembe vételét.","Ahelyett, hogy kimutatnám a haragom, különféle apró húzásokkal bosszulom meg sérelmeimet.","A konfliktus elkerülésének érdekében sokkal tovább megyek, mint más emberek."]},
  {kod:"ss", nev:"Önfeláldozás",                   dom:"IV", start:138, end:154,
   leiras:"Az Önfeláldozás séma azt jelenti, hogy önkéntesen mások szükségleteit helyezed a sajátjaid elé – bűntudatot érzel, ha magadra is gondolsz.",
   eredet:"Olyan szülő, akinek gondoskodnia kellett (beteg, depressziós, alkoholista). Vallásos vagy kulturális üzenetek az önzetlenségről.",
   viselkedes:"Folyamatosan mások problémáival foglalkozol. Kimerülés, de képtelenség leállni. Titkos neheztelés.",
   terapia:"Engedélyt adni magadnak a saját igényekre. Kérdezd meg naponta: Ma mit szeretnék én?",
   items:["Mások szükségleteit előbbre helyezem a sajátjaimnál, különben bűntudatot érzek.","Bűntudatot érzek, ha másokat cserben hagyok, vagy csalódást okozok.","Többet nyújtok másoknak, mint amennyit én kapok.","Legtöbbször végül én vagyok az, aki gondoskodik a hozzám közel állókról.","Szinte semmi sincs, amit ne tudnék elviselni, ha szeretek valakit.","Jó ember vagyok, mert másokkal többet törődöm, mint saját magammal.","A munkahelyemen általában én végzem el az önkéntes alapon vállalható plusz-munkát, vagy ha kell, ott maradok munkaidő után.","Bármilyen sok is a dolgom, másokra mindig van időm.","Nagyon kevéssel beérem, mert a szükségleteim minimálisak.","Csak akkor vagyok boldog, ha a körülöttem élők boldogok.","Annyira lefoglal, hogy szeretteimről gondoskodjak, hogy magamra alig marad időm.","Mindig is én voltam az, aki mindenki mást meghallgatott.","Kényelmesebben érzem magam, ha én adom az ajándékot, mint ha kapom.","Más emberek úgy látják, hogy túl sok mindent teszek meg másokért, és túl keveset magamért.","Mindegy milyen sokat adok, az sosem elég.","Ha azt csinálom, amit akarok, nagyon kényelmetlenül érzem magam.","Nagyon nehezemre esik másokat arra kérni, hogy szükségleteimről gondoskodjanak."]},
  {kod:"ei", nev:"Érzelmi Gátoltság",              dom:"V",  start:155, end:163,
   leiras:"Az Érzelmi Gátoltság séma azt jelenti, hogy elfojtod érzelmeidet – mert úgy hiszed, az érzelmek kifejezése veszélyes, zavaró vagy szégyenletes.",
   eredet:"Érzelmileg gátolt szülők. Olyan üzenetek, mint: ne sírj, légy erős. Az érzelmek kifejezése következményekkel járt.",
   viselkedes:"Nehézség az érzelmek felismerésével. Elfojtott harag, ami robbanáshoz vezet. Mások hidegnek, érzéketlennek látnak.",
   terapia:"Érzelemnapló: naponta írd le, mit éreztél. Kis lépésekben gyakorold az érzelmi önkifejezést biztonságos kapcsolatokban.",
   items:["Félek, hogy elveszítem a viselkedésem fölötti uralmamat.","Aggódom, hogy valakit komolyan bántalmazok, testileg, vagy érzelmileg, ha elszabadul a haragom.","Úgy érzem, hogy muszáj kordában tartanom érzelmeimet és az indulataimat, különben valami rossz történhet.","Sok harag, és neheztelés gyűlt össze bennem, amit nem fejezek ki.","Túlságosan zavarban vagyok, ha pozitív érzelmeimet kell kifejeznem mások előtt (pl. szeretet, törődés kimutatása).","Szégyellem kifejezni az érzelmeimet mások előtt.","Nehezemre esik, hogy barátságos, és spontán legyek.","Annyira uralkodom magamon, hogy az emberek azt hiszik, nincsenek érzelmeim.","Az emberek úgy látják, érzelmileg merev vagyok."]},
  {kod:"us", nev:"Könyörtelen Mércék",             dom:"V",  start:164, end:179,
   leiras:"A Könyörtelen Mércék séma azt jelenti, hogy belső kényszert érzel a tökéletességre – és soha nem engedheted meg magadnak, hogy elégedett legyél az elért eredménnyel.",
   eredet:"Perfekcionista szülők. Feltételes szeretet: csak akkor voltál elfogadható, ha teljesítettél. A hibázás megszégyenítéssel járt.",
   viselkedes:"Soha nem vagy elégedett. Túlórázás, kimerülés. Kapcsolatok elhanyagolása. Nehézség a relaxálással.",
   terapia:"Kérdezd meg: Mit veszítek, ha nem vagyok tökéletes? Tudatos pihenés beépítése. Dolgozz az 'elég jó' koncepciójával.",
   items:["Muszáj, hogy mindenben, amit csinálok, a legjobb legyek; nem fogadhatom el a második helyet.","Arra törekszem, hogy szinte mindent a legnagyobb rendben tartsak.","Szinte mindig a lehető legjobb formámat kell nyújtanom.","Próbálom a lehető legjobbat nyújtani, a megfelelő nem elég jó.","Annyi mindent kell elérnem, hogy szinte egyáltalán nincs időm a pihenésre.","Szinte semmi sem elég jó, amit csinálok; mindig lehet még jobban.","Minden feladatomat teljesítenem kell.","Úgy érzem, állandó nyomás alatt állok, hogy teljesítsek, és véghez vigyek dolgokat.","A kapcsolataim kárát látják annak, hogy olyan keményen dolgozom.","Az egészségem kárát látja, hogy olyan nagy nyomás alá helyezem magam, hogy jól tudjak teljesíteni.","Gyakran feláldozom az élvezetet és a boldogságot, hogy megfeleljek saját követelményeimnek.","Ha hibázok, szigorú kritikát érdemlek.","Nem engedhetem meg magamnak, hogy könnyelműen elnézzek magamnak dolgokat, vagy kifogásokat találjak a hibáimra.","Erősen versengő beállítottságú vagyok.","A pénz és a társadalmi helyzet nagyon fontos szerepet játszik nálam.","Teljesítményemnek mindig első rangúnak kell lennie."]},
  {kod:"et", nev:"Feljogosítottság",               dom:"III", start:180, end:190,
   leiras:"A Feljogosítottság séma azt jelenti, hogy különlegesnek érzed magad, a normál szabályok rád nem vonatkoznak, és jogod van mindent megkapni, amit akarsz.",
   eredet:"Elkényeztetett gyermekkor, ahol nem volt határ. Szülők, akik nem tanítottak kompromisszumra.",
   viselkedes:"Nehézség a visszautasítás elfogadásával. Harag, ha nem kapod, amit akarsz. Kapcsolati konfliktusok.",
   terapia:"Empátia fejlesztése. Határok elfogadásának gyakorlása. Valóban jogos az elvárásom, vagy csak azt akarom?",
   items:["Amikor akarok valamit másoktól, nagyon nehezemre esik elfogadni a visszautasítást.","Gyakran megharagszom, és ingerült leszek, ha nem kapom meg, amit akarok.","Különleges ember vagyok, és nem kell elfogadnom a többi emberre vonatkozó korlátokat.","Utálom, ha korlátoznak, vagy visszatartanak attól, hogy azt csináljam, amit akarok.","Úgy érzem, nem kellene elvárni, hogy betartsam a normális szabályokat, és azokat a megkötéseket, amelyeket mások betartanak.","Úgy érzem, amit én tudok nyújtani, az többet ér mások hozzájárulásánál.","Általában a saját szükségleteimet helyezem az első helyre mások szükségleteivel szemben.","Gyakran azon kapom magam, hogy annyira lekötnek a saját dolgaim, hogy nem jut időm a barátaimra és a családomra.","Gyakran mondogatják nekem, hogy folyton irányítani akarom, hogyan történjenek a dolgok.","Nagyon ingerült leszek, ha valaki nem teljesíti a kérésemet.","Nem tűröm el, hogy mások mondják meg, mit csináljak."]},
  {kod:"is", nev:"Elégtelen Önkontroll",            dom:"III", start:191, end:205,
   leiras:"Az Elégtelen Önkontroll séma azt jelenti, hogy nehézséged van az impulzusaid szabályozásával – azonnali kielégülést keresel a hosszú távú célok rovására.",
   eredet:"Következetlenül határokat szabó szülők. Elkényeztetés vagy kaotikus otthon. Nem tanultad meg az impulzuskontrollt.",
   viselkedes:"Impulzív döntések. Nehézség a rutinok betartásával. Könnyen feladsz. Káros szokások.",
   terapia:"Fokozatos önfegyelem-építés. Impulzus és cselekvés közé szünetet iktatni. Strukturált napirend.",
   items:["Nagyon nehezemre esik, hogy leszokjam az ivásról, dohányzásról, túlevésről, vagy más káros viselkedésről.","Úgy tűnik, képtelen vagyok erőt venni magamon, hogy elvégezzek egy unalmas vagy rutin feladatot.","Gyakran megtörténik, hogy lobbanékonyan viselkedem, vagy szabadon kifejezem az érzelmeimet, amivel bajba sodrom saját magam, és megbántok másokat.","Ha nem sikerül elérnem a célom, könnyen frusztrált leszek, és feladom.","Nagyon nehezemre esik, hogy az azonnali kielégülést feláldozzam egy hosszú-távú cél elérése érdekében.","Gyakran megtörténik, hogy miután dühbe gurultam, már nem tudok uralkodni magamon.","Gyakran túlzásba viszem a dolgokat, bár tudom, hogy ez ártalmas nekem.","Könnyen elunom magam.","Amikor egy feladat nehézzé válik, általában nem tudok kitartani, és félbe hagyom.","Semmire sem tudok sokáig odafigyelni.","Nem tudom magam arra kényszeríteni, hogy olyasmit csináljak, amit nem élvezek. Még akkor sem, ha tudom, hogy ez a jól felfogott érdekem.","A legkisebb sértésre is elvesztem a fejem.","Ritkán tudtam betartani elhatározásaimat.","Szinte sosem tudom visszafogni magam, hogy elrejtsem az emberek elől valódi érzéseimet, függetlenül attól, hogy ennek mi az ára.","Gyakran viselkedem lobbanékonyan, amit később megbánok."]},
  {kod:"as", nev:"Elismerés Keresése",              dom:"IV", start:206, end:219,
   leiras:"Az Elismerés Keresése séma azt jelenti, hogy önbecsülésed mások véleményétől függ – folyamatosan mások jóváhagyását keresed.",
   eredet:"Feltételes szeretet gyermekkorban. Szülők, akik a gyermek értékét teljesítményéhez kötötték.",
   viselkedes:"Mások véleményétől függő önértékelés. Önmaga megváltoztatása különböző emberek kedvéért.",
   terapia:"Belső értékelési rendszer fejlesztése. Kérdezd meg: Ez az én vágyam, vagy mások elvárása?",
   items:["Fontos számomra, hogy szinte mindenki, akit ismerek, szeressen.","Azért hogy jobban szeressenek, attól függően változtatok magamon, hogy éppen kivel vagyok.","Keményen küzdök, hogy elfogadtassam magam.","Önbecsülésem elsősorban azon múlik, hogy mások milyennek tartanak.","Ha van pénzem, és fontos embereket ismerek, úgy érzem, értékesebb vagyok.","Sok időt töltök külsőm ápolásával, hogy értékesnek tartsanak az emberek.","A teljesítmény akkor ér a legtöbbet számomra, ha mások is észreveszik.","Annyira figyelek arra, hogy elfogadtassam magam másokkal, hogy néha nem is tudom, ki vagyok.","Nehezemre esik célokat tűzni magam elé anélkül, hogy figyelembe venném mások véleményét a választásomról.","Ha visszatekintek életem fontos döntéseire, azt látom, hogy többnyire arra gondoltam: másoknak tetszeni fog, amit teszek.","Azt akarom, hogy szeressenek, még azok is, akiket nem kedvelek.","Ha nem kapok másoktól elég figyelmet, kevésbé fontosnak érzem magam.","Ha egy gyűlésen felszólalok vagy bemutatnak egy találkozón, alig várom, hogy elismerésben részesüljek és csodáljanak.","Sok dicséretre és bókra van szükségem, hogy értékesnek érezzem magam."]},
  {kod:"np", nev:"Negativizmus",                    dom:"V",  start:220, end:230,
   leiras:"A Negativizmus/Pesszimizmus séma azt jelenti, hogy automatikusan a negatív oldalra fókuszálsz, és elvársz, hogy a dolgok rosszul sülnek el.",
   eredet:"Pesszimista, aggodalmaskodó szülők mintája lehet. Veszteségek, csalódások sorozata vagy bizonytalan helyzetek is szerepet játszhatnak; az alkat is. Egyik sem biztos nálad.",
   viselkedes:"Automatikus negatív gondolatok. Jó dolgok leértékelése. Mások optimizmusának lehűtése.",
   terapia:"Kognitív átstrukturálás. Hála-napló. Mindfulness a jelenbeli pozitív élményekre.",
   items:["Még ha jól is mennek a dolgok, azt érzem, hogy ez csak átmeneti.","Ha valami jó történik, aggódom, hogy valószínűleg valami rossz fogja követni.","Nem lehet az ember elég elővigyázatos; szinte mindig akad valami, ami rosszul sül el.","Bármennyire keményen dolgozom, aggódom, hogy anyagilag teljesen tönkremehetek.","Aggódom, hogy egy rossz döntés katasztrófához vezethet.","Gyakran kisebb döntéseken is sokat rágódom, mert ha hibát követek el, annak komoly következményei lehetnek.","Jobban érzem magam, ha eleve feltételezem, hogy a dolgok nem fognak sikerülni, így nem fogok csalódni, amikor bekövetkezik a kudarc.","Többet foglalkozom az élet, és a velem történt dolgok negatív oldalával, mint a pozitívval.","Hajlamos vagyok a pesszimizmusra.","A hozzám közelállók aggodalmaskodónak tartanak.","Ha az emberek túlságosan lelkesednek valamiért, kellemetlenül kezdem magam érezni, és úgy érzem, figyelmeztetnem kell őket a fenyegető veszélyekre."]},
  {kod:"pu", nev:"Büntető Készenlét",               dom:"V",  start:231, end:244,
   leiras:"A Büntető Készenlét séma azt jelenti, hogy az embereknek (önmagamat is beleértve) szigorúan meg kell bűnhődniük hibáikért – nincs helye megbocsátásnak.",
   eredet:"Szigorú, büntetős szülők. Vallásos vagy kulturális üzenetek a bűnhődésről mint legfőbb értékről.",
   viselkedes:"Szigorú önkritika. Nehézség mások hibáinak megbocsátásával. Tartós harag és neheztelés.",
   terapia:"Az önegyüttérzés gyakorlása. Mit mondanék egy barátomnak? Megbocsátás mint erő, nem gyengeség.",
   items:["Ha hibázok, megérdemlem a büntetést.","Ha nem adok bele mindent, számíthatok a bukásra.","Ha hibázok, nincs bocsánat.","Akik nem veszik ki a részüket a munkából, azokat meg kell büntetni.","Többnyire nem fogadom el mások kifogásait. Egyszerűen csak nem akarják felvállalni a felelősségüket, és nem akarnak fizetni a következményekért.","Ha nem végzem el a munkámat, számolnom kell a következményekkel.","Gyakran eszembe jutnak az általam elkövetett hibák, és dühös leszek magamra.","Ha valaki valami rosszat követ el, nehezemre esik alkalmazni a Felejtsd el és bocsásd meg elvét.","Még az után is neheztelek, hogy valaki bocsánatot kért.","Felidegesít, ha arra gondolok, hogy valaki túl könnyen megúszott valamit.","Megharagszom, ha valaki kifogásokat talál maga számára, és másokat vádol problémái miatt.","Nem számít, miért követtem el a hibát, amikor valamit rosszul csinálok, meg kell fizetnem az árát.","Sokszor leszidom magam azokért a dolgokért, amiket elrontottam.","Rossz ember vagyok, aki megérdemli a büntetést."]},
];


domains('ysq',[{"v":1,"l":"Egyáltalán nem jellemző"},{"v":2,"l":"Többnyire nem jellemző"},{"v":3,"l":"Néha igen, néha nem"},{"v":4,"l":"Valamennyire jellemző"},{"v":5,"l":"Többnyire jellemző"},{"v":6,"l":"Tökéletesen jellemző"}],SCHEMAS.map(d=>({title:d.nev,items:d.items.map(t=>({t,s:d.kod}))})),Object.fromEntries(SCHEMAS.map(d=>[d.kod,d.nev])),1,6,R=>({high:Object.fromEntries(SCHEMAS.map(d=>{const v=R.items.filter(i=>i.s===d.kod).map(i=>i.v);return [d.kod,[v.filter(x=>x>=5).length,v.length]]}))}))
}

{
const SECTIONS = [
  {
    id: 'anxiety',
    num: '§ 01',
    title: 'Szorongás-tengely',
    titleEm: 'tengely',
    desc: 'Hogyan viselkedik a rendszered, amikor számon tartod a másik érzelmi elérhetőségét. Passzív (rumináció, aggódás) és aktív (tesztelés, ellenőrzés) szorongás külön mérve.',
    items: [
      { text: 'Aggódom, hogy a partnerem nem szeret annyira, mint én őt.', r: false, sub: 'passive' },
      { text: 'Gyakran gondolok rá, hogy a fontos emberek elhagynak.', r: false, sub: 'passive' },
      { text: 'Ha a partnerem nem válaszol időben, nehezen tudom letenni a gondolatot.', r: false, sub: 'active' },
      { text: 'Előfordul, hogy olyasmit mondok vagy teszek, aminek a valódi célja a partnerem reakciójának tesztelése.', r: false, sub: 'active' },
      { text: 'Ha a partnerem távolságtartó egy napon, feltételezem, hogy valamit rosszul csináltam.', r: false, sub: 'passive' },
      { text: 'Nehezen bízom meg abban, hogy a partnerem valóban ott lesz, amikor szükségem van rá.', r: false, sub: 'passive' },
      { text: 'A kapcsolataimon többet gondolkodom, mint szeretnék.', r: false, sub: 'passive' },
      { text: 'Amikor szorongok, nehéz nem intenzívebb kontaktust keresnem (írni, hívni, találkozni).', r: false, sub: 'active' },
      { text: 'Fontos nekem, hogy a partnerem érzelmileg gyorsan reagáljon, ha rosszul vagyok.', r: false, sub: 'passive' },
      { text: 'A partnerem viselkedésében apró jelekre figyelek, amelyek elutasításra utalhatnak.', r: false, sub: 'active' }
    ]
  },
  {
    id: 'avoidance',
    num: '§ 02',
    title: 'Elkerülés-tengely',
    titleEm: 'tengely',
    desc: 'Mennyire komfortos számodra a közelség, és milyen stratégiákkal tartasz távolságot — dismissing (érzelmi lefojtás) vagy fearful (félelem-alapú visszahúzódás).',
    items: [
      { text: 'Nem szeretem megosztani a legbelsőbb gondolataimat a partneremmel.', r: false, sub: 'dismissing' },
      { text: 'Kényelmetlen nekem, ha érzelmileg túl közel kerülök valakihez.', r: false, sub: 'fearful' },
      { text: 'Jobban számítok magamra, mint másokra — ezt elvből is fontosnak tartom.', r: false, sub: 'dismissing' },
      { text: 'Ha a partnerem érzelmileg szükséget szenved, ösztönösen visszahúzódom.', r: false, sub: 'dismissing' },
      { text: 'Könnyen kinyílok a partneremnek a fontos dolgaimról.', r: true, sub: 'open' },
      { text: 'Ha valaki érzelmileg vezet engem, inkább kivonom magam.', r: false, sub: 'fearful' },
      { text: 'Nehezen kérek segítséget vagy vigasztalást, akkor is, ha szükségem van rá.', r: false, sub: 'dismissing' },
      { text: 'Kényelmes, ha másokra támaszkodhatom.', r: true, sub: 'open' },
      { text: 'Amikor érzelmileg megterhelő egy helyzet, inkább intellektualizálom — megmagyarázom magamnak.', r: false, sub: 'dismissing' },
      { text: 'Jobban szeretem, ha egy kapcsolatban nagyobb tér és magány van, mint folyamatos közelség.', r: false, sub: 'dismissing' }
    ]
  },
  {
    id: 'context',
    num: '§ 03',
    title: 'Kontextus-térkép',
    titleEm: 'térkép',
    desc: 'A mintázatod nem minden kapcsolattípusban egyformán aktív. Itt megnézzük, hol erősebb és hol van már biztonság a rendszeredben.',
    items: [
      { text: 'A szorongó minta leginkább a romantikus kapcsolataimban aktív.', r: false, ctx: 'anx_rom' },
      { text: 'A szorongó minta a családi kapcsolataimban is erős.', r: false, ctx: 'anx_fam' },
      { text: 'A szorongó minta a közeli baráti kapcsolataimban is jelen van.', r: false, ctx: 'anx_fri' },
      { text: 'A szorongó minta a szakmai kapcsolataimban (vezetővel, kollégával) is megjelenik.', r: false, ctx: 'anx_wrk' },
      { text: 'Az elkerülő minta leginkább romantikus kapcsolatokban aktív.', r: false, ctx: 'avo_rom' },
      { text: 'Az elkerülő minta a családi kapcsolataimban is erős.', r: false, ctx: 'avo_fam' },
      { text: 'Az elkerülő minta a közeli baráti kapcsolataimban is jelen van.', r: false, ctx: 'avo_fri' },
      { text: 'Biztonságosan tudok kötődni a barátaimhoz, akkor is, ha a romantikus kapcsolatokban nem.', r: false, ctx: 'sec_fri' },
      { text: 'Biztonságosan tudok kötődni a szakmai kapcsolatokban, akkor is, ha a személyesekben nem.', r: false, ctx: 'sec_wrk' },
      { text: 'Van legalább egy ember, akinél teljes biztonságban érzem magam érzelmileg.', r: false, ctx: 'anchor' }
    ]
  },
  {
    id: 'activation',
    num: '§ 04',
    title: 'Aktivációs stratégiák',
    titleEm: 'stratégiák',
    desc: 'Amikor triggerelődik a mintád, milyen automatikus viselkedésekkel reagál a rendszered — hiperaktivál (közeledik, ellenőriz) vagy deaktivál (távolít, kritizál).',
    items: [
      { text: 'Amikor szorongóvá válok, nehezen állítom le magam az ellenőrzéstől (üzenetek, közösségi média).', r: false, strat: 'hyper' },
      { text: 'Amikor szorongóvá válok, belsőleg forgatom, hogy mit kellene mondanom vagy tennem.', r: false, strat: 'hyper' },
      { text: 'Amikor szorongóvá válok, szükségem van közvetlen, azonnali megerősítésre a partneremtől.', r: false, strat: 'hyper' },
      { text: 'Amikor elkerülővé válok, belsőleg kritizálom a másikat („túl sok", „követelőző", „nem stabil").', r: false, strat: 'deact' },
      { text: 'Amikor elkerülővé válok, inkább munkába, edzésbe, vagy egyéb feladatba menekülök.', r: false, strat: 'deact' },
      { text: 'Amikor elkerülővé válok, az elfoglaltság racionális magyarázatát keresem a visszahúzódásra.', r: false, strat: 'deact' },
      { text: 'Konfliktus előtt vagy után gyakran passzív-agresszív módon reagálok (hallgatás, csípős megjegyzések).', r: false, strat: 'mixed' },
      { text: 'Kapcsolati feszültségben a testemben jelentkezik először valami (feszültség, gyomor, szorítás).', r: false, strat: 'soma' },
      { text: 'Ha a partnerem kezdeményez egy nehéz beszélgetést, az első reakcióm gyakran a védekezés.', r: false, strat: 'defense' },
      { text: 'Ha a partnerem kezdeményez egy nehéz beszélgetést, az első reakcióm gyakran a visszavonulás.', r: false, strat: 'withdrawal' }
    ]
  },
  {
    id: 'mental',
    num: '§ 05',
    title: 'Mentalizáció és test',
    titleEm: 'test',
    desc: 'Reflektív funkció — mennyire tudod egyszerre látni magadat és a másikat mint különálló, belső világgal rendelkező lényeket. Plusz testi tudatosság.',
    items: [
      { text: 'Amikor konfliktus van, képes vagyok elképzelni, hogy a partnerem szemszögéből hogyan néz ki a helyzet.', sub: 'other_mind' },
      { text: 'Észreveszem, ha a saját érzésem elhomályosítja, hogy mit érez valójában a másik.', sub: 'self_mind' },
      { text: 'Tudom, hogy a mostani reakcióm legtöbbször régebbi mintából jön, nem a jelenből.', sub: 'temporal' },
      { text: 'Amikor erős érzésem van, meg tudom nevezni pontosan, hogy mit érzek (nem csak „rossz" vagy „jó").', sub: 'granularity' },
      { text: 'Érzem a testemben, mikor aktiválódik egy régi minta — a gondolat előtt már tudom, hogy valami történik.', sub: 'interoception' },
      { text: 'Szorongásban a légzésem gyorsul vagy felszínesebb lesz, és ezt észreveszem.', sub: 'interoception' },
      { text: 'El tudom képzelni, hogy a partnerem viselkedése mögött saját történet van, ami nem rólam szól.', sub: 'other_mind' },
      { text: 'Ha erős érzelmi reakcióm támad, tudok egy percet adni magamnak, mielőtt reagálok.', sub: 'pause' },
      { text: 'A testem jelzéseit (feszültség, laza vagy szorító érzés) érzelmi információként használom.', sub: 'interoception' },
      { text: 'Tudok különbséget tenni érzelem és tény között („úgy érzem, hogy..." nem ugyanaz, mint „ez történik").', sub: 'differentiation' }
    ]
  },
  {
    id: 'earned',
    num: '§ 06',
    title: 'Earned security',
    titleEm: 'security',
    desc: 'A szerzett biztonság jelzői — rupture-repair képesség, bizonytalanság-tolerancia, múltra való reflexió, és hogy van-e biztonságos horgony-kapcsolatod.',
    items: [
      { text: 'A múltbeli kötődési mintáimra reflektálva megértem, honnan jönnek — még ha fájdalmas is.', sub: 'reflection' },
      { text: 'Ha aktiválódik a régi minta, képes vagyok megállítani magam — nem mindig, de gyakrabban, mint régen.', sub: 'pause' },
      { text: 'Ki tudom mondani a szükségleteimet a partneremnek anélkül, hogy menekülnék vagy támadnék.', sub: 'need_expression' },
      { text: 'Tudom önállóan szabályozni az érzelmeimet, nem csak külső megerősítésre támaszkodva.', sub: 'self_regulation' },
      { text: 'Már tudom tolerálni a kapcsolati bizonytalanságot anélkül, hogy eltűnjek vagy ráugornék a másikra.', sub: 'tolerance' },
      { text: 'Konfliktus után képes vagyok visszatalálni a másikhoz — akár én kérek bocsánatot, akár ő.', sub: 'repair' },
      { text: 'Tudok úgy közel maradni egy konfliktusban, hogy nem menekülök el és nem is támadok.', sub: 'staying' },
      { text: 'Van legalább egy ember, akivel a legnehezebb pillanatokban is vissza tudunk találni egymáshoz.', sub: 'secure_base' },
      { text: 'A visszatalálás (repair) után nem maradnak bennem napokig emésztő érzések.', sub: 'repair' },
      { text: 'Érzelmileg nehéz időszakokban van belső erőforrásom, amit a múltbeli tapasztalataimból tudok meríteni.', sub: 'resilience' }
    ]
  }
];

const LIKERT_LABELS = [
  'Egyáltalán nem',     // 1
  'Nagyon ritkán',      // 2
  'Ritkán',             // 3
  'Közepesen',          // 4
  'Gyakran',            // 5
  'Nagyon gyakran',     // 6
  'Teljesen'            // 7
];


function normalize(val, min=1, max=7) {
  return Math.round(((val - min) / (max - min)) * 100);
}
function scoreTest(answers) {
  // Helper: average a section with reverse-coding
  function sectionAvg(sectionId) {
    const section = SECTIONS.find(s => s.id === sectionId);
    const vals = section.items.map((item, i) => {
      const v = answers[`${sectionId}_${i}`];
      if (v === undefined) return null;
      return item.r ? (8 - v) : v;
    }).filter(v => v !== null);
    if (!vals.length) return 0;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  // Sub-scale within a section
  function subScore(sectionId, subKey, subVal) {
    const section = SECTIONS.find(s => s.id === sectionId);
    const vals = section.items.map((item, i) => {
      if (item[subKey] !== subVal) return null;
      const v = answers[`${sectionId}_${i}`];
      if (v === undefined) return null;
      return item.r ? (8 - v) : v;
    }).filter(v => v !== null);
    if (!vals.length) return 0;
    return normalize(vals.reduce((a,b) => a+b, 0) / vals.length);
  }

  const anxiety = normalize(sectionAvg('anxiety'));
  const avoidance = normalize(sectionAvg('avoidance'));

  // Sub-dimensions
  const anxPassive = subScore('anxiety', 'sub', 'passive');
  const anxActive = subScore('anxiety', 'sub', 'active');
  const avoDismissing = subScore('avoidance', 'sub', 'dismissing');
  const avoFearful = subScore('avoidance', 'sub', 'fearful');

  // Context map
  const ctx = {};
  SECTIONS[2].items.forEach((item, i) => {
    ctx[item.ctx] = answers[`context_${i}`] || 0;
  });
  const contextMap = {
    anxRomantic: ctx.anx_rom >= 5,
    anxFamily: ctx.anx_fam >= 5,
    anxFriends: ctx.anx_fri >= 5,
    anxWork: ctx.anx_wrk >= 5,
    avoRomantic: ctx.avo_rom >= 5,
    avoFamily: ctx.avo_fam >= 5,
    avoFriends: ctx.avo_fri >= 5,
    secureFriends: ctx.sec_fri >= 5,
    secureWork: ctx.sec_wrk >= 5,
    secureAnchor: ctx.anchor >= 5,
    contextualFlex: (ctx.sec_fri >= 5 || ctx.sec_wrk >= 5) && (ctx.anx_rom >= 5 || ctx.avo_rom >= 5)
  };

  // Activation strategies
  const act = {};
  SECTIONS[3].items.forEach((item, i) => {
    const v = answers[`activation_${i}`] || 0;
    if (!act[item.strat]) act[item.strat] = [];
    act[item.strat].push(v);
  });
  const hyperScore = act.hyper ? normalize(act.hyper.reduce((a,b)=>a+b,0) / act.hyper.length) : 0;
  const deactScore = act.deact ? normalize(act.deact.reduce((a,b)=>a+b,0) / act.deact.length) : 0;
  const somaAware = act.soma ? normalize(act.soma.reduce((a,b)=>a+b,0) / act.soma.length) : 0;

  // Mentalization
  const mental = normalize(sectionAvg('mental'));
  const interoception = subScore('mental', 'sub', 'interoception');
  const otherMind = subScore('mental', 'sub', 'other_mind');

  // Earned security (composite)
  const earned = normalize(sectionAvg('earned'));
  const repairScore = subScore('earned', 'sub', 'repair');

  // Determine primary style
  let style, styleEm, kicker, lede;
  if (anxiety < 40 && avoidance < 40) {
    style = 'Biztonságos'; styleEm = 'Biztonságos';
    kicker = 'Primer stílus · secure';
    lede = 'A kötődési rendszered alapvetően nyugodt. Közelség és autonómia nem vagylagosak — mindkettő működik benned, és nem érzed úgy, hogy választanod kellene.';
  } else if (anxiety >= 40 && avoidance < 40) {
    style = 'Szorongó'; styleEm = 'Szorongó';
    kicker = 'Primer stílus · anxious-preoccupied';
    lede = 'A kötődési rendszered érzékeny a másik érzelmi jelenlétére. A közelség igénye erős és valódi — az elérhetetlenség gyors, intenzív belső választ ad.';
  } else if (anxiety < 40 && avoidance >= 40) {
    style = 'Elkerülő'; styleEm = 'Elkerülő';
    kicker = 'Primer stílus · dismissing-avoidant';
    lede = 'A kötődési rendszered a távolságban keresi a biztonságot. Az autonómia nemcsak preferencia — védelmi funkció, ami a túl közeli érzelmi nyomás ellen véd.';
  } else {
    style = 'Szorongó–elkerülő'; styleEm = 'elkerülő';
    kicker = 'Komplex profil · fearful-avoidant · disorganized';
    lede = 'A kötődési rendszered egyszerre hordozza a közelség vágyát és a közelség félelmét. Ez nem hiba a rendszerben — két, egyszerre aktív munkamodell, amelyek váltakozva vagy párhuzamosan működnek.';
  }

  return {
    date: new Date().toISOString(),
    style, styleEm, kicker, lede,
    anxiety, avoidance,
    anxPassive, anxActive,
    avoDismissing, avoFearful,
    contextMap, ctx,
    hyperScore, deactScore, somaAware,
    mental, interoception, otherMind,
    earned, repairScore
  };
}
const keys=SECTIONS.flatMap(d=>d.items.map((i,j)=>d.id+'_'+j))
makeTest({id:'kotodes',scale:LIKERT_LABELS.map((l,i)=>({l,v:i+1})),sections:SECTIONS.map(d=>({title:d.title,items:d.items.map(i=>({t:i.text,s:d.id,reverse:i.r}))})),score:R=>scoreTest(Object.fromEntries(R.items.map((i,j)=>[keys[j],i.raw]))),sum:s=>({detail:[s.anxPassive,s.anxActive,s.avoDismissing,s.avoFearful,s.hyperScore,s.deactScore,s.somaAware,s.mental,s.otherMind,s.interoception,s.earned,s.repairScore,s.contextMap.anxRomantic,s.contextMap.anxFamily,s.contextMap.anxFriends,s.contextMap.anxWork,s.contextMap.avoRomantic,s.contextMap.avoFamily,s.contextMap.avoFriends,s.contextMap.secureFriends,s.contextMap.secureWork,s.contextMap.secureAnchor,s.contextMap.contextualFlex],h:s.style,d:{anx:['Szorongás',s.anxiety,0,100],avo:['Elkerülés',s.avoidance,0,100]}})})
}
