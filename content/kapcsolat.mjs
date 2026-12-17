import {makeTest,H} from '../engine.mjs'

{


const SCALE5=[{v:1,l:'egyáltalán nem'},{v:2,l:'inkább nem'},{v:3,l:'részben'},{v:4,l:'inkább igen'},{v:5,l:'teljesen'}];
const band5=m=>m>=4?'erős':m>=3?'mérsékelt':m>=2?'alacsony':'nagyon alacsony';

/* ═══════════ 1. LOVE ATTITUDES SCALE — SHORT FORM ═══════════ */
(function(){
const ST={
  eros:{name:'Eros',hu:'szenvedélyes',color:'#fb7185',desc:'Erős fizikai és érzelmi vonzalom, gyors, intenzív egymásra hangolódás, a társ ideálnak megfelelő.'},
  ludus:{name:'Ludus',hu:'játékos',color:'#fbbf24',desc:'A szerelem mint játék: élvezet, változatosság, kevés elköteleződés, kontroll megtartása.'},
  storge:{name:'Storge',hu:'baráti',color:'#34d399',desc:'Lassan, barátságból épülő, nyugodt, stabil szeretet. Közös érdeklődés, nem „villámcsapás”.'},
  pragma:{name:'Pragma',hu:'gyakorlatias',color:'#60a5fa',desc:'Tudatos párválasztás: kompatibilitás, háttér, család- és karriercélok szerinti „bevásárlólista”.'},
  mania:{name:'Mania',hu:'birtokló',color:'#a78bfa',desc:'Szorongó, függő, féltékeny szerelem. Hullámvasút: eufória és kétségbeesés, megerősítés-éhség.'},
  agape:{name:'Agape',hu:'önfeláldozó',color:'#2dd4bf',desc:'Önzetlen, adó szeretet: a társ jólléte előbbre való a sajátodnál.'}
};
makeTest({
  id:'las',key:'las-responses-v1',name:'Szeretetstílus (LAS-SF)',c1:'#fb7185',c2:'#f472b6',
  tab:'Szeretetstílus',tabSub:'LAS-SF · 24 item',scale:SCALE5,
  header:{status:'valid',statusText:'Kutatási skála eredetije · a helyi fordítás nem validált',
    eyebrow:'Love Attitudes Scale – Short Form · Hendrick, Hendrick & Dicke (1998)',
    title:'Hat <em style="color:#fb7185">szeretetstílus</em>',
    lead:'John Alan Lee (1973) színelmélete szerint a szerelemnek nem egy fajtája van, hanem hat alapstílusa, amelyek keverednek. Hendrick és Hendrick ezekből építette meg a <strong>Love Attitudes Scale</strong>-t, a szeretetstílus-kutatás standard mérőeszközét. A rövid forma stílusonként 4 tételt tartalmaz.',
    intro:'<p><strong>Kitöltés:</strong> gondolj a jelenlegi párodra. Ha most nincs kapcsolatod, a legutóbbi fontos kapcsolatodra, ha még nem volt ilyen, arra, ahogyan szerinted szeretnél.</p><p>1 = egyáltalán nem igaz · 5 = teljesen igaz. Nincs jó vagy rossz stílus. A profil keveréke az érdekes, nem egyetlen szám.</p>'},
  sections:[
    {title:'I. rész — <em>Vonzalom és barátság</em>',desc:'Hogyan kezdődött és hogyan él a kapcsolat.',items:[
      {s:'eros',t:'A párommal megvan köztünk a megfelelő fizikai „kémia”.'},
      {s:'eros',t:'Úgy érzem, a párommal egymásnak lettünk teremtve.'},
      {s:'eros',t:'A párommal igazán értjük egymást.'},
      {s:'eros',t:'A párom megfelel a külső szépségről alkotott ideálomnak.'},
      {s:'storge',t:'A szerelmünk azért a legjobb fajta, mert hosszú barátságból nőtt ki.'},
      {s:'storge',t:'A barátságunk idővel fokozatosan fordult át szerelembe.'},
      {s:'storge',t:'A szerelmünk valójában mély barátság, nem valami titokzatos, misztikus érzelem.'},
      {s:'storge',t:'A kapcsolatunk azért a legkielégítőbb, mert jó barátságból fejlődött ki.'}]},
    {title:'II. rész — <em>Játék és választás</em>',desc:'Kontroll, elköteleződés, tudatos szempontok.',items:[
      {s:'ludus',t:'Amit a párom nem tud rólam, az nem is fáj neki.'},
      {s:'ludus',t:'Előfordult, hogy titkolnom kellett a párom elől más kapcsolataimat.'},
      {s:'ludus',t:'A párom kiborulna, ha tudna néhány dologról, amit másokkal tettem.'},
      {s:'ludus',t:'Élvezem a „szerelmi játékot” a párommal és más partnerekkel is.'},
      {s:'pragma',t:'A párválasztásnál fontos szempont volt, hogyan illik majd a családomhoz.'},
      {s:'pragma',t:'A párválasztásnál fontos tényező volt, hogy jó szülő lesz-e.'},
      {s:'pragma',t:'A párválasztásnál szempont volt, hogyan hat majd a karrieremre.'},
      {s:'pragma',t:'Mielőtt komolyabban belebonyolódtam, végiggondoltam, mennyire illik össze a hátterünk egy esetleges közös gyerek szempontjából.'}]},
    {title:'III. rész — <em>Szorongás és odaadás</em>',desc:'Mi történik benned, amikor a kapcsolat bizonytalan, és mennyit adsz.',items:[
      {s:'mania',t:'Ha a párom nem figyel rám, fizikailag is rosszul leszek.'},
      {s:'mania',t:'Mióta szerelmes vagyok a páromba, nehezen tudok bármi másra koncentrálni.'},
      {s:'mania',t:'Nem tudok megnyugodni, ha gyanítom, hogy a párom valaki mással van.'},
      {s:'mania',t:'Ha a párom egy ideig nem foglalkozik velem, néha butaságokat csinálok, hogy visszaszerezzem a figyelmét.'},
      {s:'agape',t:'Inkább én szenvedjek, mint hogy a párom szenvedjen.'},
      {s:'agape',t:'Nem lehetek boldog, ha nem helyezem a párom boldogságát a sajátom elé.'},
      {s:'agape',t:'Általában hajlandó vagyok feláldozni a saját vágyaimat, hogy a párom elérhesse a sajátjait.'},
      {s:'agape',t:'Bármit elviselnék a párom kedvéért.'}]}
  ],
  score(R){const o={};Object.keys(ST).forEach(k=>o[k]=H.r2(R.mean(k)));return o;},
  sum(s){const k=Object.keys(ST).sort((a,b)=>s[b]-s[a]);return {h:ST[k[0]].name+' + '+ST[k[1]].name,d:Object.fromEntries(Object.keys(ST).map(x=>[x,[ST[x].name+' ('+ST[x].hu+')',s[x],1,5]]))};},
});
})();

/* ═══════════ 2. KONFLIKTUSKEZELÉSI MÓDOK (Thomas–Kilmann-modell) ═══════════ */
(function(){
const M={
  comp:{name:'Versengő',en:'Competing',color:'#fb7185',a:1,c:0,
    desc:'Magas önérvényesítés, alacsony együttműködés. A saját álláspont érvényesítése, akár a kapcsolat rovására.',
    over:'Túlhasználva: a környezet elhallgat, nem kapsz valódi visszajelzést, az emberek „igent mondanak”, de nem köteleződnek el.',
    under:'Alulhasználva: nehezen hozol népszerűtlen döntést, és hagyod, hogy mások kihasználják a hezitálásodat.',
    when:'Vészhelyzet, gyors döntés, etikai kérdés, vagy amikor tudod, hogy igazad van, és nagy a tét.'},
  coll:{name:'Együttműködő',en:'Collaborating',color:'#34d399',a:1,c:1,
    desc:'Magas önérvényesítés és magas együttműködés. Olyan megoldás keresése, amely mindkét fél valódi érdekét kielégíti.',
    over:'Túlhasználva: apró ügyeket is hosszú egyeztetéssé fújsz fel, a döntés lelassul, mindenki kifárad.',
    under:'Alulhasználva: a megoldások felszínesek, és a közös elköteleződés hiányzik.',
    when:'Fontos, hosszú távú kapcsolat vagy döntés, amikor mindkét fél érdeke túl fontos a kompromisszumhoz.'},
  compr:{name:'Kompromisszumkereső',en:'Compromising',color:'#fbbf24',a:.5,c:.5,
    desc:'Közepes önérvényesítés és együttműködés. Gyors középút: mindkét fél enged valamennyit.',
    over:'Túlhasználva: minden „félig jó”, és elveszted a szem elől, mi lenne a valóban jó megoldás.',
    under:'Alulhasználva: kicsi ügyekben is elakadsz elvi vitákban.',
    when:'Időnyomás, egyenrangú erőviszonyok, ideiglenes megoldás kell.'},
  avoid:{name:'Elkerülő',en:'Avoiding',color:'#94a3b8',a:0,c:0,
    desc:'Alacsony önérvényesítés és alacsony együttműködés. A konfliktus elhalasztása, kikerülése.',
    over:'Túlhasználva: a problémák felhalmozódnak, a döntések mások kezébe kerülnek, a feszültség csendben nő.',
    under:'Alulhasználva: minden apróságon vitatkozol, és nem hagysz időt a lehűlésre.',
    when:'Jelentéktelen ügy, túl magas érzelmi hőfok (lehűlés kell), vagy ha nincs esélyed nyerni, és a vita többe kerül.'},
  acc:{name:'Alkalmazkodó',en:'Accommodating',color:'#60a5fa',a:0,c:1,
    desc:'Alacsony önérvényesítés, magas együttműködés. A másik igényének előtérbe helyezése.',
    over:'Túlhasználva: a saját igényeid háttérbe kerülhetnek, és idővel neheztelés gyűlhet fel.',
    under:'Alulhasználva: nehezen engedsz akkor is, ha a kapcsolat fontosabb az ügynél.',
    when:'Ha rájöttél, hogy tévedtél, ha a másiknak sokkal fontosabb, vagy ha jóindulatot akarsz építeni.'}
};
makeTest({
  id:'tki',key:'conflict-responses-v1',name:'Konfliktusmódok',c1:'#34d399',c2:'#2dd4bf',
  tab:'Konfliktusstílus',tabSub:'TKI-modell · 25 item',scale:SCALE5,
  header:{status:'model',statusText:'Modell-alapú saját itemkészlet · nem a hivatalos TKI',
    eyebrow:'Thomas–Kilmann konfliktusmodell (1974) · 5 mód · 2 dimenzió',
    title:'Hogyan <em style="color:#34d399">vitázol</em>',
    lead:'Thomas és Kilmann modellje két független dimenzióra épít: <strong>önérvényesítés</strong> (mennyire viszed a saját érdeked) és <strong>együttműködés</strong> (mennyire a másikét). A kettő kombinációja öt konfliktusmódot ad. Mindenki használja mind az ötöt, a kérdés az, <em>melyikre áll rá automatikusan</em>.',
    intro:'<p><strong>Fontos:</strong> a hivatalos TKI szerzői jogvédett, 30 kényszerválasztós tételpárból áll. Ez egy <strong>saját, a modellre épülő 25 tételes Likert-változat</strong>. A profil tájékoztató jellegű, normához nem hasonlítható.</p><p><strong>Kitöltés:</strong> gondolj azokra a helyzetekre, amikor valakivel (munkában vagy magánéletben) nem értetek egyet. Mennyire jellemző rád az állítás? 1 = egyáltalán nem · 5 = teljesen.</p>'},
  sections:[
    {title:'Amikor nézeteltérés van…',desc:'25 állítás, 5 móddal keverve.',items:[
      {s:'comp',t:'Kitartok az álláspontom mellett, akkor is, ha a másik nyomást gyakorol rám.'},
      {s:'coll',t:'Igyekszem minden szempontot az asztalra tenni, hogy közösen találjunk megoldást.'},
      {s:'compr',t:'Keresem a középutat, ahol mindkét fél enged valamennyit.'},
      {s:'avoid',t:'Ha lehet, kerülöm a feszült témákat.'},
      {s:'acc',t:'Ha a másiknak fontosabb, átengedem neki a döntést.'},
      {s:'comp',t:'Fontos nekem, hogy a vitából én kerüljek ki győztesen.'},
      {s:'coll',t:'Addig dolgozom a problémán, amíg mindkét fél számára valóban jó megoldás születik.'},
      {s:'compr',t:'Hajlandó vagyok engedni valamiből, ha a másik is enged.'},
      {s:'avoid',t:'Inkább elhalasztom a vitát, amíg nem muszáj foglalkozni vele.'},
      {s:'acc',t:'A kapcsolat békéje fontosabb nekem, mint hogy igazam legyen.'},
      {s:'comp',t:'Érvelek, meggyőzök, és nem engedek, ha biztos vagyok az igazamban.'},
      {s:'coll',t:'Kíváncsi vagyok, mi áll a másik álláspontja mögött.'},
      {s:'compr',t:'Gyors, „fele-fele” megoldásra törekszem, hogy továbbléphessünk.'},
      {s:'avoid',t:'Nem szeretem nyíltan felvállalni a nézeteltérést.'},
      {s:'acc',t:'Könnyen feladom a saját igényemet, hogy a másik elégedett legyen.'},
      {s:'comp',t:'Ha kell, a pozíciómat vagy a befolyásomat is bevetem, hogy érvényesítsem a döntést.'},
      {s:'coll',t:'A nézeteltérést lehetőségnek látom egy jobb közös megoldásra.'},
      {s:'compr',t:'Azt javaslom, osszuk meg a különbséget.'},
      {s:'avoid',t:'Ha konfliktus alakul ki, inkább kivonulok a helyzetből.'},
      {s:'acc',t:'Igyekszem megnyugtatni a másikat, még ha ez nekem kevésbé jó is.'},
      {s:'comp',t:'Gyorsan és határozottan lépek, még ha ez másoknak kellemetlen is.'},
      {s:'coll',t:'Nyíltan kimondom az érdekeimet, és a másikét is komolyan veszem.'},
      {s:'compr',t:'Egy elfogadható megoldás nekem jobb, mint egy hosszú vita a tökéletesről.'},
      {s:'avoid',t:'Sokszor hagyom, hogy a probléma „megoldja magát”.'},
      {s:'acc',t:'Inkább engedek, mint hogy megbántsak valakit.'}]}
  ],
  score(R){const o={};Object.keys(M).forEach(k=>o[k]=H.r2(R.mean(k)));
    o.assert=H.r2((o.comp+o.coll)/2-(o.avoid+o.acc)/2);
    o.coop=H.r2((o.coll+o.acc)/2-(o.comp+o.avoid)/2);return o;},
  sum(s){const k=Object.keys(M).sort((a,b)=>s[b]-s[a]);return {h:'Alapmód: '+M[k[0]].name,d:Object.assign(Object.fromEntries(Object.keys(M).map(x=>[x,[M[x].name,s[x],1,5]])),{assert:['Önérvényesítés-index',s.assert,-4,4],coop:['Együttműködés-index',s.coop,-4,4]})};},
});
})();

/* ═══════════ 3. GOTTMAN-MODELL — KAPCSOLATI EGÉSZSÉG ═══════════ */
(function(){
const SS={
  maps:{name:'Szeretet-térkép',en:'Love Maps',color:'#34d399',anti:'Tegyél fel nyitott kérdéseket: „Mi a legnagyobb stressz most az életedben?”, „Mire vágysz a következő évben?”. Heti egy mély beszélgetés.'},
  fond:{name:'Megbecsülés és csodálat',en:'Fondness & Admiration',color:'#2dd4bf',anti:'Naponta egy konkrét, kimondott elismerés. Nem „jó vagy”, hanem „tetszett, ahogy ma kezelted X-et”.'},
  turn:{name:'Egymás felé fordulás',en:'Turning Toward',color:'#60a5fa',anti:'Figyeld a „bid”-eket (apró kapcsolatteremtési kísérleteket), és reagálj rájuk. A tartós pároknál ez ~86%, a szétvált pároknál ~33% volt Gottman megfigyelésében.'},
  repair:{name:'Javítási kísérletek',en:'Repair Attempts',color:'#a78bfa',anti:'Egyeztessetek előre „vészféket”: egy szót vagy gesztust, ami vita közben szünetet jelent. Vita után: „Mi volt benned, amikor…?”'}
};
const HR={
  crit:{name:'Kritika',en:'Criticism',color:'#fbbf24',anti:'<strong>Szelíd indítás:</strong> „Én-üzenet + érzés + konkrét kérés”. Nem „te mindig…”, hanem „Frusztrált vagyok, mert… Szeretném, ha…”.'},
  cont:{name:'Megvetés',en:'Contempt',color:'#fb7185',anti:'<strong>A megbecsülés kultúrája:</strong> a megvetés ellenszere a rendszeres, tudatos elismerés és hála. Gottman szerint ez a válás legerősebb egyedi előrejelzője.'},
  def:{name:'Védekezés',en:'Defensiveness',color:'#f97316',anti:'<strong>Felelősségvállalás:</strong> keresd meg a panaszban a rád eső részt, akár csak 5%-ot, és azt mondd ki: „Igazad van abban, hogy…”.'},
  stone:{name:'Falazás',en:'Stonewalling',color:'#94a3b8',anti:'<strong>Fiziológiai önmegnyugtatás:</strong> ha 100 fölé megy a pulzusod, kérj legalább 20 perc szünetet, és jelezd, mikor jössz vissza. Ez nem menekülés, hanem szabályozás.'}
};
makeTest({
  id:'gott',key:'gottman-responses-v1',name:'Gottman-kapcsolattérkép',c1:'#60a5fa',c2:'#818cf8',
  tab:'Gottman-térkép',tabSub:'Kapcsolati ház · 32 item',scale:SCALE5,
  header:{status:'model',statusText:'Modell-alapú saját itemkészlet · nem a Gottman Institute kérdőíve',
    eyebrow:'Sound Relationship House · Négy lovas · Gottman (1994, 1999)',
    title:'A kapcsolatod <em style="color:#60a5fa">szerkezete</em>',
    lead:'John Gottman 40 év alatt több ezer párt figyelt meg laborban, és azt vizsgálta, mi függ össze azzal, kik maradnak együtt (az „előrejelzés” pontosságát a szakirodalom vitatja). Két dolgot mért: a <strong>barátság alapjait</strong> (ismeritek-e egymást, van-e csodálat, egymás felé fordultok-e, tudtok-e békülni) és a <strong>négy lovast</strong>, a kapcsolat romlásának négy kommunikációs mintáját.',
    intro:'<p><strong>Fontos:</strong> Gottman eredeti kvízei szerzői jogvédettek. Ez egy <strong>saját, a modell elemeire írt 32 tételes változat</strong>, önreflexióra, nem előrejelzésre.</p><p><strong>Kitöltés:</strong> a jelenlegi kapcsolatodra gondolj. Ha nincs, a legutóbbi hosszabbra. A „lovasok” részben a <em>saját</em> viselkedésedet értékeld, ne a párodét. Ez a legnehezebb és a leghasznosabb rész.</p><p>1 = egyáltalán nem igaz · 5 = teljesen igaz.</p>'},
  sections:[
    {title:'I. rész — <em>A barátság alapjai</em>',desc:'A kapcsolati ház alsó szintjei.',items:[
      {s:'maps',t:'Ismerem a párom jelenlegi legnagyobb stresszforrását.'},
      {s:'maps',t:'Tudom, kik most a párom legközelebbi barátai.'},
      {s:'maps',t:'Ismerem a párom álmait és céljait a következő évekre.'},
      {s:'maps',t:'Tudom, mi a párom kedvenc módja a kikapcsolódásra.'},
      {s:'maps',t:'Rendszeresen kérdezek a párom belső világáról.'},
      {s:'fond',t:'Könnyen fel tudom idézni, mit csodálok a páromban.'},
      {s:'fond',t:'Gyakran kifejezem a páromnak a megbecsülésemet.'},
      {s:'fond',t:'A kapcsolatunk kezdetére szeretettel gondolok vissza.'},
      {s:'fond',t:'Érzem, hogy a párom tisztel engem.'},
      {s:'fond',t:'Büszke vagyok a páromra.'},
      {s:'turn',t:'Amikor a párom apró jelzést küld (megjegyzés, kérdés, érintés), reagálok rá.'},
      {s:'turn',t:'Figyelek a párom kis, hétköznapi kapcsolatteremtési kísérleteire.'},
      {s:'turn',t:'Érzem, hogy a párom felém fordul, amikor szólok hozzá.'},
      {s:'turn',t:'Különleges alkalom nélkül is töltünk együtt minőségi időt.'},
      {s:'turn',t:'Nem a telefonomat nézem, amikor a párom beszél hozzám.'},
      {s:'repair',t:'Vita közben valamelyikünk képes enyhíteni a feszültséget (humorral, érintéssel, bocsánatkéréssel).'},
      {s:'repair',t:'Ha elfajul egy vita, meg tudunk állni és szünetet tartani.'},
      {s:'repair',t:'Elfogadom a párom békülési gesztusait.'},
      {s:'repair',t:'Vita után vissza tudunk találni egymáshoz.'},
      {s:'repair',t:'Képes vagyok vállalni a felelősséget a probléma rám eső részéért.'}]},
    {title:'II. rész — <em>A négy lovas</em> · a saját viselkedésed',desc:'Itt a magas pontszám a kockázatot jelzi.',items:[
      {s:'crit',t:'Vitában inkább a párom személyiségét hibáztatom („mindig”, „soha”), nem egy konkrét viselkedést.'},
      {s:'crit',t:'Gyakran érzem, hogy a párommal alapvetően valami baj van.'},
      {s:'crit',t:'A panaszaimat vádként fogalmazom meg.'},
      {s:'cont',t:'Előfordul, hogy szarkasztikus vagy gúnyos vagyok a párommal.'},
      {s:'cont',t:'Vita közben forgatom a szemem, vagy lekezelően beszélek.'},
      {s:'cont',t:'Néha úgy érzem, felette állok a páromnak.'},
      {s:'def',t:'Ha a párom panaszkodik, azonnal magyarázkodom vagy visszatámadok.'},
      {s:'def',t:'Nehezen ismerem el, ha hibáztam.'},
      {s:'def',t:'Vita közben úgy érzem, ártatlan áldozat vagyok.'},
      {s:'stone',t:'Vita közben lezárok, elhallgatok, nem reagálok.'},
      {s:'stone',t:'Ha túl sok lesz, fizikailag vagy érzelmileg kivonulok.'},
      {s:'stone',t:'Vita közben elárasztanak az érzések, és nem tudok tisztán gondolkodni.'}]}
  ],
  score(R){const o={};[...Object.keys(SS),...Object.keys(HR)].forEach(k=>o[k]=H.r2(R.mean(k)));
    o.strength=H.r2(H.mean(Object.keys(SS).map(k=>o[k])));o.risk=H.r2(H.mean(Object.keys(HR).map(k=>o[k])));return o;},
  sum(s){const st=s.strength>=4&&s.risk<2.5?'Erős alap, alacsony kockázat':s.strength>=3.5&&s.risk<3?'Működő kapcsolat, fejlesztési ponttal':s.risk>=3.5?'Magas konfliktuskockázat':'Gyengülő alapok';const d={strength:['Alapok átlaga',s.strength,1,5],risk:['Négy lovas átlaga',s.risk,1,5]};Object.keys(SS).forEach(k=>d[k]=[SS[k].name,s[k],1,5]);Object.keys(HR).forEach(k=>d[k]=[HR[k].name,s[k],1,5]);return {h:st,d};},
});
})();

/* ═══════════ 4. FISHER TEMPERAMENTUM-MODELL ═══════════ */
(function(){
const T={
  exp:{name:'Felfedező',en:'Explorer',sys:'dopamin / noradrenalin',color:'#fbbf24',
    desc:'Kíváncsi, újdonságkereső, spontán, energikus, kockázatvállaló, kreatív. Hamar megunja a rutint.',
    love:'Fisher adatai szerint a Felfedezők leginkább más Felfedezőkhöz vonzódnak: a közös kaland köti össze őket.',
    shadow:'Impulzivitás, türelmetlenség, sok indítás, kevés befejezés.'},
  bld:{name:'Építő',en:'Builder',sys:'szerotonin',color:'#34d399',
    desc:'Óvatos, szabálykövető, tervező, hűséges, közösségi, a hagyományokat és a stabilitást értékeli.',
    love:'Az Építők jellemzően más Építőket választanak: közös értékek, kiszámíthatóság.',
    shadow:'Merevség, változással szembeni ellenállás, túlzott óvatosság.'},
  dir:{name:'Irányító',en:'Director',sys:'tesztoszteron',color:'#60a5fa',
    desc:'Elemző, logikus, egyenes, határozott, versengő, rendszerekben gondolkodik, mélyre fókuszál.',
    love:'Az Irányítók Fisher adataiban gyakran a Közvetítőkhöz vonzódnak: kiegészítő párosítás.',
    shadow:'Nyersesség, empátia háttérbe szorulása, érzelmek racionalizálása.'},
  neg:{name:'Közvetítő',en:'Negotiator',sys:'ösztrogén / oxitocin',color:'#a78bfa',
    desc:'Empatikus, intuitív, verbálisan erős, a nagy képet és az árnyalatokat látja, idealista, kapcsolatorientált.',
    love:'A Közvetítők gyakran az Irányítókhoz vonzódnak: az egyik a mélységet, a másik a határozottságot hozza.',
    shadow:'Döntésképtelenség a sok szempont miatt, konfliktuskerülés, túlzott alkalmazkodás.'}
};
makeTest({
  id:'fti',key:'fisher-responses-v1',name:'Fisher-temperamentum',c1:'#a78bfa',c2:'#818cf8',
  tab:'Temperamentum',tabSub:'Fisher-modell · 40 item',scale:SCALE5,
  header:{status:'model',statusText:'Modell-alapú saját itemkészlet · nem az eredeti FTI',
    eyebrow:'Fisher Temperament Inventory-modell · Fisher, Island, Rich és mtsai. (2015)',
    title:'Négy <em style="color:#a78bfa">temperamentum</em>',
    lead:'Helen Fisher antropológus négy temperamentum-dimenziót írt le, és ezeket négy neurokémiai rendszerhez kötötte. Online randioldalak több millió felhasználójának adatain azt vizsgálta, <strong>ki kihez vonzódik</strong>. A modell népszerű és jól használható, de a neurokémiai címkék <em>hipotézisek</em>, nem ezt méred itt.',
    intro:'<p><strong>Fontos:</strong> az eredeti FTI 56 tétele szerzői jogvédett. Ez egy <strong>saját, dimenziónként 10 tételes változat</strong>. Mindenkiben mind a négy megvan, a profil a kombinációt mutatja.</p><p><strong>Kitöltés:</strong> mennyire jellemző rád általában? 1 = egyáltalán nem · 5 = teljesen.</p>'},
  sections:[
    {title:'Temperamentum-állítások',desc:'40 állítás, négy dimenzióval keverve.',items:(function(){
      const E=['Új élményekre vágyom, a rutin gyorsan untat.','Spontán döntök, sokszor az utolsó pillanatban.','Energikus vagyok, sok projekt fut nálam párhuzamosan.','Szinte bármi iránt kíváncsi vagyok.','Szívesen vállalok kockázatot egy izgalmas lehetőségért.','Könnyen unatkozom ismétlődő feladatoknál.','Szeretek utazni, új helyeket felfedezni.','Optimista vagyok, főleg a lehetőségeket látom.','Gyakran előbb cselekszem, és csak utána gondolkodom.','Kreatív, szokatlan ötleteim vannak.'];
      const B=['Fontosak nekem a szabályok és a bevált rendszerek.','Előre tervezek, és ragaszkodom a tervhez.','Hűséges vagyok a barátaimhoz és a vállalásaimhoz.','A hagyományok és a család sokat jelentenek nekem.','Óvatos vagyok a pénzügyekben és a döntésekben.','Szeretem tudni, mi fog történni.','Rendszerezett, pontos ember vagyok.','Egy közösségben szívesen vállalok szervezői szerepet.','Tisztelem a tekintélyt és a jól működő hierarchiát.','Megbízható vagyok: amit elvállalok, megcsinálom.'];
      const D=['Elemző, logikus gondolkodó vagyok.','Egyenesen, kertelés nélkül mondom meg a véleményem.','Határozottan döntök, akkor is, ha a döntés népszerűtlen.','A rendszerek és szabályszerűségek érdekelnek (gépek, számok, struktúrák).','Versengő vagyok, szeretek nyerni.','Az érzelmek helyett inkább a tényekre hagyatkozom.','Egy témába nagyon mélyen bele tudom ásni magam.','Nehéz meghatni, ritkán sírok.','A small talk kevésbé érdekel, inkább a lényeg.','Magabiztosan vállalom az ütközést.'];
      const N=['Jól olvasok mások érzelmeiből és gesztusaiból.','Könnyen beleélem magam mások helyzetébe.','Egy kérdést több szempontból is látok, szeretem az árnyalatokat.','Intuitív vagyok, sokszor megérzésből döntök.','Nagyon fontos nekem a kapcsolataim mélysége.','Jól bánok a szavakkal, a nyelvvel.','Idealista vagyok, keresem a dolgok értelmét.','Könnyen elérzékenyülök.','Döntéskor sok tényezőt mérlegelek egyszerre, hálózatban gondolkodom.','Előbb bizalmat építek, és csak utána beszélek üzletről vagy tervekről.'];
      const out=[];for(let i=0;i<10;i++){out.push({s:'exp',t:E[i]},{s:'bld',t:B[i]},{s:'dir',t:D[i]},{s:'neg',t:N[i]});}return out;})()}
  ],
  score(R){const o={};Object.keys(T).forEach(k=>o[k]=R.sum(k));return o;},
  sum(s){const k=Object.keys(T).sort((a,b)=>s[b]-s[a]);return {h:T[k[0]].name+' – '+T[k[1]].name,d:Object.fromEntries(Object.keys(T).map(x=>[x,[T[x].name,s[x],10,50]]))};},
});
})();

/* ═══════════ 5. CSI-4 — PÁRKAPCSOLATI ELÉGEDETTSÉG ═══════════ */
(function(){
/* Funk & Rogge (2007), CSI-4: négy tétel; az első 0–6, a többi 0–5 fokozatú; az összeg 0–21. Publikált határértéket itt nem használunk (az eredeti közlemény szövegét nem tudtam ellenőrizni).
   A tételszöveg és a pontozás ellenőrzése: nyílt hozzáférésű közleményekben közölt tételek (content/sources.json: csiItems, csiScoring). */
const N=(n,lo,hi)=>Array.from({length:n},(_,v)=>({v,l:v===0?lo:v===n-1?hi:String(v)}));
const HAPPY=N(7,'0 · rendkívül boldogtalan','6 · tökéletes').map(o=>o.v===5?{...o,l:'5 · rendkívül boldog'}:o);
const TRUE=N(6,'0 · egyáltalán nem igaz','5 · teljesen igaz');
const AMOUNT=N(6,'0 · egyáltalán nem','5 · teljesen');
makeTest({
  id:'csi',key:'csi4-responses-v1',name:'Párkapcsolati elégedettség (CSI-4)',c1:'#fb7185',c2:'#a78bfa',
  tab:'Elégedettség',tabSub:'CSI-4 · 4 item',scale:AMOUNT,
  header:{status:'valid',statusText:'Az eredeti skála validált · Funk & Rogge (2007) · a helyi fordítás nem validált',
    eyebrow:'Couples Satisfaction Index · rövid, 4 tételes változat',
    title:'Mennyire vagy <em style="color:#fb7185">elégedett</em> a párkapcsolatoddal',
    lead:'A CSI-4 a párkapcsolattal való általános elégedettséget méri négy kérdéssel. A jelenlegi (vagy a legutóbbi) párkapcsolatodra gondolj. Egyetlen személy nézőpontját méri, a kapcsolat jövőjét nem jelzi előre, és nem helyettesíti a párbeszédet vagy a párterápiát.',
    intro:'<p><strong>Kitöltés:</strong> négy kérdés, két különböző válaszskálával: az első 0–6, a többi 0–5 fokozatú.</p><p>Összpontszám: 0–21, magasabb = nagyobb elégedettség. Határértéket nem mutatunk, mert az eredeti közleményben szereplő értéket nem tudtam ellenőrizni.</p>'},
  sections:[{title:'4 kérdés',desc:'',items:[
    {s:'p',t:'Jelöld meg, mennyire vagy boldog a kapcsolatodban, mindent összevetve.',scale:HAPPY},
    {s:'p',t:'Meleg és kényelmes kapcsolatom van a páromal.',scale:TRUE},
    {s:'p',t:'Mennyire jutalmazó a kapcsolatod a partnereddel?',scale:AMOUNT},
    {s:'p',t:'Összességében mennyire vagy elégedett a kapcsolatoddal?',scale:AMOUNT}]}],
  score(R){return {total:R.sum('p')};},
  sum(s){return {h:'Párkapcsolati elégedettség (leíró összeg)',d:{total:['Párkapcsolati elégedettség (CSI-4)',s.total,0,21]}};},
});
})();

}
