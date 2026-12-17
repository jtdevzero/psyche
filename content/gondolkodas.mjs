import {makeTest,H} from '../engine.mjs'

{
/* Ismétlődő gondolkodás és bizonytalanságtűrés: PSWQ (aggódás), RRS-10 (rumináció), IUS-12 (bizonytalanságtűrés).
   Az eredeti skálák tétel- és pontozásadata nyílt hozzáférésű közleményekből ellenőrzött (content/sources.json);
   a magyar szöveg saját fordítás, nem validált. Sávhatár nincs: egyik eszköznél sem vettünk át publikált határértéket. */
const TYPICAL5=[{v:1,l:'1 – egyáltalán nem jellemző rám'},{v:2,l:'2'},{v:3,l:'3'},{v:4,l:'4'},{v:5,l:'5 – nagyon jellemző rám'}];
const OFTEN4=[{v:1,l:'szinte soha'},{v:2,l:'néha'},{v:3,l:'gyakran'},{v:4,l:'szinte mindig'}];
const CHAR5=[{v:1,l:'1 – egyáltalán nem jellemző rám'},{v:2,l:'2'},{v:3,l:'3'},{v:4,l:'4'},{v:5,l:'5 – teljesen jellemző rám'}];

/* ═══════════ 1. PSWQ — AGGÓDÁS ═══════════ */
(function(){
makeTest({
  id:'pswq',key:'pswq-responses-v1',name:'Aggódás (PSWQ)',c1:'#6d5bd0',c2:'#14b8a6',
  tab:'Aggódás',tabSub:'PSWQ · 16 item',scale:TYPICAL5,
  header:{status:'valid',statusText:'Az eredeti skála validált · Meyer, Miller, Metzger & Borkovec (1990) · a helyi fordítás nem validált',
    eyebrow:'Penn State Worry Questionnaire · Meyer, Miller, Metzger & Borkovec',
    title:'Mennyire <em style="color:#14b8a6">aggódsz</em> általában',
    lead:'A PSWQ az aggódás hajlamát méri: mennyire gyakori, túlzó és nehezen kontrollálható nálad az aggódás. Nem egy adott időszak tüneteit kérdezi, hanem azt, hogyan szoktál működni. A GAD-7 az utóbbit méri, a PSWQ a gondolkodási szokást.',
    intro:'<p><strong>Kitöltés:</strong> jelöld meg 1-től 5-ig, mennyire jellemzőek rád az alábbi állítások. 1 = egyáltalán nem jellemző rám, 5 = nagyon jellemző rám. Öt állítás fordított pontozású.</p><p>Összpontszám: 16–80, a magasabb érték gyakoribb, nehezebben kontrollálható aggódást jelez. Sávhatárt nem közlünk: nem vettünk át publikált határértéket, ezért az eredmény leíró, nem diagnosztikus.</p>'},
  sections:[{title:'16 állítás',desc:'',items:[
    {s:'p',t:'Ha nincs elég időm mindenre, nem aggódom emiatt.',r:true},
    {s:'p',t:'Az aggodalmaim eluralkodnak rajtam.'},
    {s:'p',t:'Általában nem szoktam aggódni dolgok miatt.',r:true},
    {s:'p',t:'Sok helyzet aggodalmat kelt bennem.'},
    {s:'p',t:'Tudom, hogy nem kellene aggódnom, de nem tudok mit tenni ellene.'},
    {s:'p',t:'Ha nyomás alatt vagyok, nagyon sokat aggódom.'},
    {s:'p',t:'Mindig aggódom valami miatt.'},
    {s:'p',t:'Könnyen félre tudom tenni az aggasztó gondolatokat.',r:true},
    {s:'p',t:'Amint befejezek egy feladatot, rögtön aggódni kezdek az összes többi teendőm miatt.'},
    {s:'p',t:'Soha semmi miatt nem aggódom.',r:true},
    {s:'p',t:'Ha már nem tehetek többet egy gond ügyében, nem aggódom tovább miatta.',r:true},
    {s:'p',t:'Egész életemben aggódós típus voltam.'},
    {s:'p',t:'Észreveszem, hogy aggódom dolgok miatt.'},
    {s:'p',t:'Ha egyszer elkezdek aggódni, nem tudom abbahagyni.'},
    {s:'p',t:'Állandóan aggódom.'},
    {s:'p',t:'A feladataim miatt addig aggódom, amíg el nem készülnek.'}]}],
  score(R){return {total:R.sum('p')};},
  sum(s){return {h:'Aggódás-összpontszám: '+s.total+' / 80',d:{total:['Aggódás (PSWQ)',s.total,16,80]}};},
});
})();

/* ═══════════ 2. RRS-10 — RUMINÁCIÓ ═══════════ */
(function(){
makeTest({
  id:'rrs',key:'rrs10-responses-v1',name:'Rumináció (RRS-10)',c1:'#7c3aed',c2:'#2563eb',
  tab:'Rumináció',tabSub:'RRS-10 · 10 item',scale:OFTEN4,
  header:{status:'valid',statusText:'Az eredeti skála validált · Treynor, Gonzalez & Nolen-Hoeksema (2003) · a helyi fordítás nem validált',
    eyebrow:'Ruminative Responses Scale, 10 tételes változat · Treynor, Gonzalez & Nolen-Hoeksema',
    title:'Mit teszel, amikor <em style="color:#7c3aed">lehangolt vagy</em>',
    lead:'Az RRS-10 azt kérdezi, hogyan reagálsz a saját rossz hangulatodra: a töprengés (brooding) ismétlődő, önmarcangoló kérdezgetés, a reflektálás (reflection) pedig célzott, elemző utánagondolás. A kettő nem azonos, és a kutatások szerint nem is ugyanúgy függ össze a lehangoltsággal.',
    intro:'<p><strong>Kitöltés:</strong> az emberek sok mindent gondolnak és tesznek, amikor lehangoltak. Jelöld meg, hogy amikor te érzed magad rosszul, szomorúan vagy lehangoltan, milyen gyakran gondolod vagy teszed az alábbiakat. 1 = szinte soha, 4 = szinte mindig. Nincs fordított tétel.</p><p>Eredmény: két alskála, mindkettő 5–20 pont (összeg). A magasabb érték gyakoribb válaszstílust jelez. Sávhatárt nem közlünk: nem vettünk át publikált határértéket, az eredmény leíró, nem diagnosztikus.</p>'},
  sections:[{title:'10 állítás',desc:'Amikor lehangolt, szomorú vagy letört vagy…',items:[
    {s:'brood',t:'Arra gondolsz: „Mivel érdemeltem ezt ki?”'},
    {s:'reflect',t:'Átelemzed a közelmúlt eseményeit, hogy megértsd, miért vagy lehangolt.'},
    {s:'brood',t:'Arra gondolsz: „Miért reagálok mindig így?”'},
    {s:'reflect',t:'Elvonulsz egyedül, és azon gondolkodsz, miért érzed magad így.'},
    {s:'reflect',t:'Leírod, mit gondolsz, és elemzed.'},
    {s:'brood',t:'Egy közelmúltbeli helyzetre gondolsz, azt kívánva, bárcsak jobban alakult volna.'},
    {s:'brood',t:'Arra gondolsz: „Miért vannak olyan problémáim, amilyenek másoknak nincsenek?”'},
    {s:'brood',t:'Arra gondolsz: „Miért nem tudom jobban kezelni a dolgokat?”'},
    {s:'reflect',t:'Elemzed a személyiségedet, hogy megértsd, miért vagy lehangolt.'},
    {s:'reflect',t:'Elmész valahová egyedül, hogy átgondold az érzéseidet.'}]}],
  score(R){return {brood:R.sum('brood'),reflect:R.sum('reflect')};},
  sum(s){return {h:'Töprengés '+s.brood+' · reflektálás '+s.reflect,d:{brood:['Töprengés (brooding)',s.brood,5,20],reflect:['Reflektálás (reflection)',s.reflect,5,20]}};},
});
})();

/* ═══════════ 3. IUS-12 — BIZONYTALANSÁGTŰRÉS ═══════════ */
(function(){
makeTest({
  id:'ius12',key:'ius12-responses-v1',name:'Bizonytalanságtűrés (IUS-12)',c1:'#0ea5a4',c2:'#6366f1',
  tab:'Bizonytalanság',tabSub:'IUS-12 · 12 item',scale:CHAR5,
  header:{status:'valid',statusText:'Az eredeti skála validált · Carleton, Norton & Asmundson (2007) · a helyi fordítás nem validált; létezik publikált magyar változat (Bakos és Koós, 2024): a feltáró elemzés két tényezőt adott, a megerősítő elemzés viszont nem igazolta a kéttényezős szerkezetet, ezért további megerősítés kell; a közleményt nem másoltuk át',
    eyebrow:'Intolerance of Uncertainty Scale, rövid változat · Carleton, Norton & Asmundson',
    title:'Hogyan viseled a <em style="color:#0ea5a4">bizonytalanságot</em>',
    lead:'Az IUS-12 azt méri, mennyire nehéz számodra a nem tudás: a váratlan, a kiszámíthatatlan, a nyitott kimenetű helyzetek. Két oldala van: az előre aggódó (prospektív) és a cselekvést gátló (inhibitoros) szorongás.',
    intro:'<p><strong>Kitöltés:</strong> jelöld meg 1-től 5-ig, mennyire jellemző rád az állítás. 1 = egyáltalán nem jellemző rám, 5 = teljesen jellemző rám. Nincs fordított tétel.</p><p>Eredmény: összpontszám (12–60), prospektív szorongás (7 tétel, 7–35) és inhibitoros szorongás (5 tétel, 5–25). Sávhatárt nem közlünk: nem vettünk át publikált határértéket, az eredmény leíró, nem diagnosztikus.</p>'},
  sections:[{title:'12 állítás',desc:'',items:[
    {s:'pros',t:'A nem várt események nagyon felzaklatnak.'},
    {s:'pros',t:'Frusztrál, ha nincs meg minden információ, amire szükségem van.'},
    {s:'pros',t:'Az embernek mindig előre kell néznie, hogy elkerülje a meglepetéseket.'},
    {s:'pros',t:'Egy apró, váratlan esemény mindent elronthat, a legjobb tervezés mellett is.'},
    {s:'pros',t:'Mindig tudni akarom, mit tartogat számomra a jövő.'},
    {s:'pros',t:'Nem bírom, ha meglepnek.'},
    {s:'pros',t:'Képesnek kellene lennem arra, hogy mindent előre megszervezzek.'},
    {s:'inh',t:'A bizonytalanság megakadályoz abban, hogy teljes életet éljek.'},
    {s:'inh',t:'Amikor cselekedni kell, a bizonytalanság megbénít.'},
    {s:'inh',t:'Ha bizonytalan vagyok, nem tudok jól működni.'},
    {s:'inh',t:'A legkisebb kétely is megállíthat a cselekvésben.'},
    {s:'inh',t:'El kell kerülnöm minden bizonytalan helyzetet.'}]}],
  score(R){const pros=R.sum('pros'),inh=R.sum('inh');return {total:pros+inh,pros,inh};},
  sum(s){return {h:'Bizonytalanságtűrés-összpontszám: '+s.total+' / 60',d:{total:['Bizonytalanság-intolerancia (IUS-12)',s.total,12,60],pros:['Prospektív szorongás',s.pros,7,35],inh:['Inhibitoros szorongás',s.inh,5,25]}};},
});
})();
}
