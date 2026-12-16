import {readings} from './reading-index.mjs'
/* Mélyelemzés: szabalyozas.html — IPS, DERS-SF, SCS-SF, TFEQ-R18 */
(function(D){

D.ips = {
  jo: "lo",
  cim: "A halogatásod mélyebben",
  bevezeto: [
    "A halogatás nem időbeosztási probléma, hanem elsősorban <strong>érzelemszabályozási</strong> probléma. A kutatások (Sirois, Pychyl, Steel) szerint akkor halogatunk, amikor egy feladat kellemetlen érzést kelt – unalmat, szorongást, bizonytalanságot, kudarcfélelmet, ellenállást –, és a halogatás azonnal megszünteti ezt az érzést. Rövid távon ez működik, ezért a rendszer megtanulja; hosszú távon viszont stresszt, bűntudatot és rosszabb eredményt hoz.",
    "Steel ideiglenes motivációelmélete szerint a motiváció akkor gyenge, ha alacsony a <strong>sikerbe vetett hit</strong>, alacsony a feladat <strong>értéke</strong> számodra, magas az <strong>impulzivitás</strong> (könnyen eltérít egy azonnali jutalom), és <strong>messze van a jutalom</strong>. Ebből négy beavatkozási pont adódik, amelyeken lent végigmegyünk."
  ],
  skalak: {
    total: { cut: [18, 28], hi: "Az eredményed erős vagy nagyon erős halogatást jelez: rendszeresen elhalasztod a feladatokat annak ellenére, hogy tudod, rosszabbul jársz vele, és ez a jóllétedre vagy a teljesítményedre is hat. Ez gyakran nem lustaság, hanem egy túlterhelt érzelemszabályozó rendszer, sokszor ADHD-s vagy szorongásos háttérrel.", mid: "Mérsékelt halogatás: bizonyos típusú feladatoknál (kellemetlen, bizonytalan, unalmas) rendszeresen halogatsz, másoknál nem.", lo: "Alacsony halogatás: általában időben nekikezdesz a feladatoknak, és a halogatás nem okoz jelentős problémát.", tipHi: "Ne a teljes feladatot tűzd ki célul, hanem az első 5 percet. A kezdés a legnehezebb pont; utána a motiváció gyakran megjön." }
  },
  gyoker: [
    "A halogatásnak több gyökere lehet. Az egyik az <strong>alacsony frusztrációs tolerancia</strong>, amelyet a struktúra nélküli vagy épp túlzottan kontrollált gyerekkor egyaránt okozhat. A másik a <strong>perfekcionizmus és a kudarcfélelem</strong>: ha a hibát szégyen követte, a feladat elkerülése biztonságosabbnak tűnik. A harmadik a neurológiai háttér: az ADHD-ban a jutalmazási rendszer másképp működik, és a távoli jutalom kevésbé motivál.",
    "A sémák közül a Kudarc, a Könyörtelen Mércék és az Elégtelen Önkontroll függ össze a legerősebben a halogatással."
  ],
  mindennap: [
    "A halogatás jellegzetes ciklusa: kellemetlen feladat → kellemetlen érzés → elterelés (telefon, apró, könnyű teendők, takarítás) → átmeneti megkönnyebbülés → bűntudat és stressz a határidő közeledtével → hajrá vagy csúszás → önvád → a következő feladat még kellemetlenebb.",
    "A halogatás gyakran a fontos, de nem sürgős dolgokat érinti a legjobban: egészség, kapcsolatok, saját projektek, hosszú távú célok."
  ],
  fennmarad: "A halogatás rövid távon csökkenti a kellemetlen érzést, ezért megerősítődik. Az utána jövő önvád pedig még kellemetlenebbé teszi a feladatot, ami a következő halogatást táplálja.",
  lepesek: [
    "<strong>Elvárás (sikerbe vetett hit):</strong> bontsd a feladatot olyan kicsi lépésekre, hogy az első biztosan sikerüljön.",
    "<strong>Érték:</strong> kösd össze a feladatot valamivel, ami fontos számodra, vagy párosítsd egy kellemes dologgal (temptation bundling: kedvenc podcast csak edzés közben).",
    "<strong>Impulzivitás:</strong> távolítsd el fizikailag a zavaró ingereket (telefon másik szobában, blokkoló alkalmazások).",
    "<strong>Késleltetés:</strong> teremts közeli, külső határidőket és elszámoltathatóságot (közös munka, „body doubling”, nyilvános vállalás).",
    "<strong>Önegyüttérzés önvád helyett.</strong> A kutatások szerint aki megbocsát magának a halogatásért, az legközelebb kevésbé halogat (Wohl és mtsai., 2010)."
  ],
  kerdesek: [
    "Milyen érzés jelenik meg közvetlenül azelőtt, hogy elkezdenéd halogatni a feladatot?",
    "Melyik feladatot halogatod most a legrégebben – és mitől félsz vele kapcsolatban?",
    "Milyen külső struktúra segített eddig a legjobban?"
  ]
};

D.ders = {
  jo: "lo",
  cim: "Az érzelemszabályozásod mélyebben",
  bevezeto: [
    "Az érzelemszabályozás nem az érzelmek elfojtását jelenti, hanem azt a képességet, hogy <strong>észreveszed, elfogadod, megérted</strong> az érzelmeidet, és erős érzelmi állapotban is a céljaid szerint tudsz cselekedni. Gratz és Roemer modellje szerint a szabályozás hat ponton akadhat el, és mindegyik más beavatkozást igényel.",
    "A DERS-SF ezeket méri: a <strong>tudatosság</strong> (figyelsz-e az érzéseidre), a <strong>tisztánlátás</strong> (tudod-e, mit érzel), az <strong>elfogadás</strong> (megengeded-e magadnak az érzést), a <strong>célirányos működés</strong> (tudsz-e felzaklatva is dolgozni), az <strong>impulzuskontroll</strong> (uralod-e a viselkedésedet) és a <strong>stratégiák</strong> (hiszed-e, hogy tudsz javítani az állapotodon). A magasabb pontszám nagyobb nehézséget jelent."
  ],
  skalak: {
    total: { norma: { m: 36, sd: 10.98, src: "Kaufman és mtsai, 2016, egyetemi minta, n = 791" }, hi: "Összességében jelentős nehézséget élsz meg az érzelmek szabályozásában. Ez az élet szinte minden területére kihat: a kapcsolatokra, a munkára, az egészségre. Jó hír, hogy az érzelemszabályozás jól tanulható készség.", mid: "Összességében mérsékelt nehézséget élsz meg: bizonyos területeken jól szabályozol, máshol elakadsz.", lo: "Összességében jól szabályozod az érzelmeidet." },
    strat: { hi: "Nehéz elhinni, hogy egy rossz állapoton tudsz változtatni: ha egyszer felzaklatódsz, úgy érzed, sokáig így maradsz. Ez reménytelenséget és passzivitást hozhat.", mid: "Időnként úgy érzed, nincs eszközöd a rossz állapot ellen.", lo: "Bízol abban, hogy tudsz javítani a rossz állapotodon.", tipHi: "Készíts előre egy listát 3–5 bevált szabályozó lépésről (mozgás, légzés, egy ember felhívása, zuhany, zene). Feszültségben nem kell kitalálni, csak választani." },
    nonacc: { hi: "Erős a <strong>második réteg</strong>: szégyent, bűntudatot, dühöt érzel amiatt, hogy egyáltalán ilyen érzésed van („nem kéne így éreznem”). Ez a második réteg gyakran jobban fáj, mint az eredeti érzés.", mid: "Időnként elítéled magad az érzéseidért.", lo: "Meg tudod engedni magadnak az érzéseidet ítélkezés nélkül.", tipHi: "Ha egy érzés megjelenik, nevezd meg, és tedd hozzá: „érthető, hogy így érzek”. Az elfogadás nem egyetértés, csak annak elismerése, ami van." },
    impulse: { hi: "Feszült állapotban nehéz uralni a viselkedésedet: gyorsan cselekszel, mondasz vagy teszel olyat, amit később megbánsz.", mid: "Időnként elragad az impulzus, főleg nagy feszültségben.", lo: "Erős érzelmi állapotban is uralod a viselkedésedet.", tipHi: "Iktass be késleltetést a késztetés és a tett közé (10 perc, 10 lélegzet). A késztetés hulláma általában 10–20 perc alatt csökken." },
    goals: { hi: "Felzaklatott állapotban nagyon nehéz koncentrálni, dolgozni, a feladatra figyelni. Az érzelem „elnyeli” a figyelmet.", mid: "Időnként az érzelmek megzavarják a munkádat.", lo: "Felzaklatva is tudsz a feladataidra figyelni.", tipHi: "Ha fel vagy zaklatva, először szabályozz, utána dolgozz. 5 perc szabályozás gyorsabb, mint egy óra szétesett munka." },
    aware: { hi: "Kevéssé figyelsz az érzéseidre: gyakran csak akkor veszed észre őket, amikor már nagyon erősek, vagy testi tünetként jelentkeznek.", mid: "Időnként nem veszed észre, mit érzel.", lo: "Figyelsz az érzéseidre, és időben észreveszed őket.", tipHi: "Napi 2–3 érzelmi check-in: mit érzek, hol érzem a testemben, mekkora (1–10)?" },
    clarity: { hi: "Nehéz megkülönböztetni és megnevezni, pontosan mit érzel: az érzelmek gyakran zavaros, kevert állapotként jelennek meg.", mid: "Időnként nehéz eligazodni az érzéseiden.", lo: "Pontosan tudod, mit érzel.", tipHi: "Használj érzelemkereket, és a „rossz” helyett keress pontosabb szót (csalódott, megszégyenült, túlterhelt). A pontos megnevezés önmagában csökkenti az intenzitást." }
  },
  gyoker: [
    "Az érzelemszabályozás a gyerekkorban, a gondozókkal való kapcsolatban tanulódik: a gyerek először a szülő segítségével nyugszik meg (ko-reguláció), és ebből tanulja meg később egyedül. Ahol a szülő nem tudott megnyugtatni, elutasította vagy büntette a gyerek érzéseit („ne sírj”, „ne hisztizz”), ott a gyerek nem kapott eszközöket.",
    "A temperamentum (érzelmi reaktivitás), az ADHD, a trauma és a krónikus stressz is erősen befolyásolja. A sémák közül az Érzelmi Gátoltság, az Elégtelen Önkontroll és az Érzelmi Depriváció függ össze a legerősebben."
  ],
  mindennap: [
    "A szabályozási nehézségek gyakran külső eszközökben jelennek meg: evés, képernyő, vásárlás, alkohol, munkába menekülés – ezek rövid távon csökkentik a feszültséget, de nem tanítják meg a rendszert a saját szabályozásra.",
    "Kapcsolatokban a nehézség konfliktusban látszik a legjobban: robbanás, elzárkózás, sértettség, vagy az, hogy a partnertől várod, hogy megnyugtasson."
  ],
  fennmarad: "Az elkerülés és a külső szabályozás rövid távon működik, ezért megerősítődik; a belső eszközök pedig gyakorlás hiányában fejletlenek maradnak.",
  lepesek: [
    "<strong>Kezdd a leggyengébb területtel.</strong> A fenti skálák közül a legmagasabb mutatja, hol akadsz el leginkább.",
    "<strong>Test először.</strong> Az érzelemszabályozás alapja az idegrendszer szabályozása: alvás, mozgás, légzés, étkezés.",
    "<strong>Megnevezés.</strong> Az érzelem pontos megnevezése (affect labeling) mérhetően csökkenti az intenzitást.",
    "<strong>Készségek tanulása.</strong> A DBT (dialektikus viselkedésterápia) érzelemszabályozási modulja kifejezetten erre épül, és önsegítő formában is hozzáférhető.",
    "<strong>Ko-reguláció.</strong> Biztonságos emberek mellett könnyebb megnyugodni; ez nem gyengeség, hanem a szabályozás természetes része."
  ],
  kerdesek: [
    "Mi történt gyerekként, ha erős érzelmet mutattál?",
    "Melyik a leggyakoribb módod a feszültség csökkentésére – és mibe kerül?",
    "Mi az az érzés, amit a legnehezebb elfogadnod magadban?"
  ]
};

D.scs = {
  cim: "Az önegyüttérzésed mélyebben",
  bevezeto: [
    "Kristin Neff modellje szerint az önegyüttérzés három pozitív komponensből és azok ellentéteiből áll: <strong>önkedvesség</strong> szemben az <strong>önítélkezéssel</strong>, <strong>közös emberi tapasztalat</strong> (a szenvedés az emberi lét része) szemben az <strong>elszigeteltséggel</strong> („csak velem van baj”), és <strong>tudatos jelenlét</strong> (a fájdalom észrevétele elnyomás és felnagyítás nélkül) szemben a <strong>túlazonosulással</strong> (elsodor az érzés).",
    "Az önegyüttérzés <strong>nem önsajnálat és nem önfelmentés</strong>. A kutatások szerint az önegyüttérző emberek nem kevésbé, hanem jobban vállalnak felelősséget a hibáikért, kitartóbbak a kudarc után, és ritkábban szoronganak, depressziósak. Az önkritika ezzel szemben szorongást és elkerülést hoz – ami rontja a teljesítményt."
  ],
  skalak: {
    total: { jo: "hi", norma: { m: 3.00, sd: 0.61, src: "Raes és mtsai, 2011, amerikai egyetemisták, n = 415" }, hi: "Magas önegyüttérzés: nehéz helyzetben kedvesen és megértően tudsz viszonyulni magadhoz.", mid: "Közepes önegyüttérzés: néha kedves vagy magaddal, máskor kemény.", lo: "Alacsony önegyüttérzés: nehéz helyzetben inkább kritikus, elszigetelt és elsodort vagy. Ez az egyik legjobban fejleszthető terület." },
    SK: { jo: "hi", hi: "Erős az önkedvesség: hiba vagy fájdalom esetén meleg, támogató hangon tudsz magadhoz szólni.", mid: "Az önkedvesség időnként elérhető.", lo: "Gyenge az önkedvesség: nehéz kedvesnek lenni magaddal, amikor szenvedsz.", tipLo: "Gyakorlat: hogyan beszélnél egy barátoddal ugyanebben a helyzetben? Írd le, és mondd el magadnak." },
    SJ: { jo: "lo", hi: "Erős az önítélkezés: kemény, kritikus belső hang, ami a hibáidért büntet és szégyenít.", mid: "Az önítélkezés időnként megjelenik.", lo: "Ritka az önítélkezés.", tipHi: "Figyeld meg a kritikus hang szavait, és kérdezd meg: kinek a hangja ez? Mit mondana helyette egy bölcs, támogató ember?" },
    CH: { jo: "hi", hi: "Erősen éled meg a közös emberi tapasztalatot: tudod, hogy a nehézség mindenkinek része az életének.", mid: "Időnként eszedbe jut, hogy nem vagy egyedül a nehézségeiddel.", lo: "Gyenge a közös emberi tapasztalat érzése: a nehézségeid elszigetelnek, mintha csak veled történne.", tipLo: "Amikor szenvedsz, mondd ki: „a nehézség az emberi élet része; most sokan éreznek hasonlót”." },
    IS: { jo: "lo", hi: "Erős az elszigeteltség: nehéz helyzetben úgy érzed, csak veled van baj, és mindenki más jobban boldogul.", mid: "Időnként elszigeteltnek érzed magad a nehézségeidben.", lo: "Ritkán érzed magad elszigeteltnek a nehézségeidben." },
    MI: { jo: "hi", hi: "Erős a tudatos jelenlét: a fájdalmat észreveszed anélkül, hogy elnyomnád vagy elsodorna.", mid: "A tudatos jelenlét időnként elérhető.", lo: "Gyenge a tudatos jelenlét: a fájdalmat vagy elnyomod, vagy elsodor.", tipLo: "Rövid gyakorlat: „ez most a szenvedés pillanata” – nevezd meg, tedd a kezed a mellkasodra, és lélegezz háromszor." },
    OI: { jo: "lo", hi: "Erős a túlazonosulás: egy fájdalmas érzés vagy gondolat elsodor, és sokáig rágódsz rajta.", mid: "Időnként elsodornak az érzések.", lo: "Ritkán sodornak el a negatív érzések." }
  },
  gyoker: [
    "Az önegyüttérzés képessége abból nő ki, ahogyan a gondozók bántak velünk, amikor hibáztunk vagy szenvedtünk. Ahol a szülő vigasztalt, megértő volt, ott a gyerek ezt a hangot internalizálja. Ahol a szülő kritikus, büntető, szégyenítő volt, ott a belső hang is ilyen lesz.",
    "A teljesítményorientált kultúra és a „keménység = siker” hiedelem szintén gátolja: sokan attól félnek, hogy ha kedvesek magukkal, ellustulnak – a kutatások ezt nem igazolják."
  ],
  mindennap: [
    "Az alacsony önegyüttérzés a kudarcok után látszik a legjobban: önostorozás, rágódás, a következő próbálkozás elkerülése. Gyakran együtt jár a perfekcionizmussal, a halogatással, a szégyennel és az érzelmi evéssel.",
    "Kapcsolatokban az önkritikus ember gyakran mások kritikájára is túlérzékeny, és nehezen fogadja el a szeretetet és a dicséretet."
  ],
  lepesek: [
    "<strong>Önegyüttérzés-szünet</strong> (Neff): 1) „Ez most nehéz.” 2) „A nehézség az emberi élet része.” 3) „Legyek kedves magamhoz.”",
    "<strong>Levél magadnak.</strong> Írj levelet magadnak egy bölcs, szerető barát szemszögéből egy nehéz helyzetről.",
    "<strong>Érintés.</strong> A kéz a mellkason vagy egy önölelés fiziológiailag is megnyugtat (oxitocin).",
    "<strong>A kritikus hang átírása.</strong> A „béna vagy” helyett: „ez nem sikerült, mit tanulok belőle?”.",
    "<strong>Rendszeres gyakorlás.</strong> Az MSC (Mindful Self-Compassion) program 8 hetes struktúrája kutatásokkal alátámasztott."
  ],
  kerdesek: [
    "Hogyan beszélsz magaddal, amikor hibázol – és kitől tanultad ezt a hangot?",
    "Mitől félsz, ha kedvesebb lennél magaddal?",
    "Mikor érezted utoljára, hogy valaki igazán megértett egy nehéz helyzetben?"
  ]
};

D.tfeq = {
  jo: "lo",
  cim: "Az evési mintáid mélyebben",
  bevezeto: [
    "A TFEQ-R18 három evési mintát mér. Az <strong>érzelmi evés</strong> azt, mennyire eszel érzelmi állapotokra (szorongás, magány, szomorúság, unalom) válaszul. A <strong>kontrollálatlan evés</strong> azt, mennyire nehéz abbahagyni vagy megállni, ha ételinger van előtted. A <strong>kognitív visszafogás</strong> azt, mennyire tudatosan korlátozod, figyeled vagy szabályozod az evésedet.",
    "Ezek a minták nem jellemhibák, hanem a test, az idegrendszer és a tanult szabályozási stratégiák együttes működései. Az evés az egyik legkorábbi és legelérhetőbb módja a megnyugvásnak, ezért nagyon gyakori, hogy érzelemszabályozásra is használjuk. A <strong>visszafogás</strong> pedig paradox módon gyakran éppen a kontrollálatlan evést erősíti: a szigorú korlátozás után nagyobb a „kiesés” valószínűsége."
  ],
  profil: function(r, lv){
    if (lv.CR === 'hi' && (lv.UE === 'hi' || lv.EE === 'hi')) return ["<strong>Magas visszafogás és magas érzelmi vagy kontrollálatlan evés együtt:</strong> ez a jellegzetes „korlátozás–kiesés” ciklus. Minél szigorúbb a kontroll, annál erősebb a visszacsapás, ami bűntudatot és még szigorúbb kontrollt hoz. Ebből a körből általában nem a még erősebb akarat, hanem a rugalmasabb, nem büntető viszony vezet ki."];
    return [];
  },
  skalak: {
    EE: { hi: "Erős az <strong>érzelmi evés</strong>: a nehéz érzésekre (szorongás, magány, szomorúság, düh, unalom) gyakran evéssel reagálsz. Ez az étel nem az éhséget csillapítja, hanem az érzést.", mid: "Az érzelmi evés időnként megjelenik, főleg nagy stresszben.", lo: "Ritkán eszel érzelmi állapotokra válaszul.", tipHi: "Mielőtt eszel, kérdezd meg: éhes vagyok, vagy érzek valamit? Ha érzés, nevezd meg, és nézd meg, mi más segíthetne most (mozgás, beszélgetés, pihenés). Nem tiltás, hanem választás." },
    UE: { hi: "Erős a <strong>kontrollálatlan evés</strong>: ha ételinger van előtted, nehéz megállni. Ez gyakran a korábbi korlátozás, a fáradtság, az alváshiány vagy a stressz következménye.", mid: "Időnként nehéz abbahagyni az evést, főleg fáradtan vagy feszültségben.", lo: "Általában meg tudsz állni, ha jóllaktál.", tipHi: "Figyelj a rendszeres, kielégítő étkezésekre és az alvásra – az éhes, kimerült test sokkal erősebben reagál az ingerekre." },
    CR: { hi: "Erős a <strong>kognitív visszafogás</strong>: tudatosan korlátozod és figyeled az evésedet. Ez lehet rugalmas és egészséges, de ha merev szabályokká válik, gyakran feszültséget, kiesést és bűntudatot hoz.", mid: "Közepesen figyeled az evésedet.", lo: "Kevéssé korlátozod tudatosan az evésedet.", tipHi: "Figyeld meg, mennyire rugalmasak a szabályaid. A merev tiltások gyakran pont azt erősítik, amit kerülni szeretnél." }
  },
  gyoker: [
    "Az érzelmi evés gyakran a gyerekkorban tanulódik: ha az étel volt a vigasz („egyél valamit, jobban leszel”) vagy a jutalom, vagy ha az érzelmekkel máshogy nem lehetett megküzdeni. Az érzelmi elhanyagolás és a stressz különösen erősíti.",
    "A kontrollálatlan evés mögött gyakran a korábbi diéták, a korlátozás, az alváshiány, és biológiai tényezők (pl. ADHD, dopamin-jutalmazás) állnak. A merev visszafogás a test- és súlyközpontú kultúrából, a testképpel kapcsolatos szégyenből és a kontroll iránti igényből fakadhat."
  ],
  mindennap: [
    "Az evési minták gyakran stresszben és este erősödnek: fáradtan, egyedül, a nap végén a legkisebb az ellenálló képesség, és a legnagyobb az igény a megnyugvásra.",
    "A szégyen és a titkolózás gyakran fenntartja a mintát: ami titokban zajlik, azt nehéz megváltoztatni."
  ],
  fennmarad: "Az evés rövid távon megnyugtat, ezért megerősítődik. A bűntudat és az önvád pedig újabb negatív érzést hoz, ami a következő érzelmi evés üzemanyaga; a szigorúbb kontroll pedig újabb kiesést.",
  lepesek: [
    "<strong>Éhség vagy érzés?</strong> Tanuld meg megkülönböztetni a fizikai éhséget az érzelmi éhségtől.",
    "<strong>Alternatív megnyugvás.</strong> Gyűjts össze 3–5 nem étel alapú megnyugtató eszközt, és tartsd kéznél.",
    "<strong>Rendszeresség.</strong> A kihagyott étkezés és a túl szigorú korlátozás a legtöbb embernél növeli a kiesés esélyét.",
    "<strong>Önvád helyett kíváncsiság.</strong> Egy érzelmi evés után ne büntesd magad, hanem kérdezd meg: mi történt előtte, mit éreztem?",
    "<strong>Szakember.</strong> Ha az evéssel kapcsolatos gondolatok, a korlátozás vagy a falásrohamok sok szenvedést okoznak, keress evészavarokban jártas szakembert; ez jól kezelhető terület."
  ],
  kerdesek: [
    "Milyen érzések előzik meg leggyakrabban az evést, ha nem vagy éhes?",
    "Mit tanultál gyerekként az ételről és a vigasztalásról?",
    "Mi segítene most megnyugodni étel nélkül?"
  ],
  megjegyzes: "A teszt nem diagnosztizál evészavart. Ha az evés vagy a testsúly körüli gondolatok sok szenvedést okoznak, evészavarokban jártas szakember (pszichológus, pszichiáter, dietetikus) tud segíteni."
};

})(readings);

/* Mélyelemzés: allapot.html — ASRS v1.1, PHQ-9, GAD-7 */
(function(D){

D.asrs = {
  jo: "lo",
  cim: "A figyelmi működésed mélyebben",
  bevezeto: [
    "Az ADHD (figyelemhiányos hiperaktivitás-zavar) nem a figyelem hiánya, hanem a figyelem és a végrehajtás <strong>szabályozásának</strong> eltérő működése: nehéz elkezdeni azt, ami nem érdekes, nehéz abbahagyni azt, ami nagyon az, nehéz a sorrend, az időérzék és a befejezés. Gyakran együtt jár érzelmi reaktivitással, elutasítás-érzékenységgel és nyugtalansággal. Felnőttkorban a hiperaktivitás sokszor befelé fordul: belső nyugtalanságként, túlpörgő gondolatokként jelenik meg.",
    "A szűrő két tünetcsoportot mér: a <strong>figyelmetlenséget</strong> (szervezés, befejezés, felejtés, figyelemtartás) és a <strong>hiperaktivitást/impulzivitást</strong> (nyugtalanság, közbevágás, várakozás nehézsége). Fontos: ugyanezek a tünetek szorongásból, depresszióból, krónikus alváshiányból, kiégésből vagy pajzsmirigyproblémából is fakadhatnak. A szűrő ezért csak azt mondja meg, érdemes-e alaposabban megnézni."
  ],
  profil: function(r){
    var a = r.d.partA && r.d.partA[1];
    if (typeof a !== 'number') return [];
    return a >= 4 ? ["<strong>A szűrő tünetkonzisztens.</strong> A következő lépés egy szakmai kivizsgálás (pszichiáter, klinikai szakpszichológus), amely a gyerekkori tüneteket, a több életterületen jelentkező nehézségeket és a lehetséges más okokat is megnézi. Érdemes a vizsgálatra elvinni az eredményt és néhány konkrét példát a mindennapokból."]
      : ["<strong>A szűrő nem tünetkonzisztens.</strong> Ha a figyelmi és végrehajtási nehézségek mégis sok szenvedést okoznak, a lent leírt stratégiák akkor is hasznosak, és érdemes más háttérokokat (alvás, stressz, hangulat) is megnézni."];
  },
  skalak: {
    partA: { cut: [3, 4], hi: "Az A rész hat tételéből legalább négy a jelzett tartományban van: a tüneteid nagy mértékben egybevágnak a felnőttkori ADHD-val.", mid: "", lo: "Az A rész jelzett tételeinek száma a küszöb alatt van.", tipHi: "Kérj szakmai kivizsgálást, és írj le előtte 5–10 konkrét példát (munka, kapcsolatok, pénzügyek, határidők), gyerekkoriakat is." },
    inatt: { hi: "Erős a <strong>figyelmetlenségi</strong> tünetcsoport: a szervezés, a befejezés, az unalmas feladatokra való figyelés és az emlékezés rendszeresen nehéz.", mid: "Közepes figyelmetlenségi tünetek: bizonyos helyzetekben (unalmas, ismétlődő, sok lépéses feladatok) jelennek meg.", lo: "Kevés figyelmetlenségi tünet.", tipHi: "Ne a fejedben tárold a teendőket: egy helyre gyűjtött lista, naptár, emlékeztetők. Bontsd a feladatot olyan kicsi lépésekre, hogy az első 5 perc alatt elkezdhető legyen." },
    hyper: { hi: "Erős a <strong>hiperaktivitási/impulzivitási</strong> tünetcsoport: nyugtalanság, nehéz kivárni, közbevágás, túlpörgés. Felnőttkorban ez gyakran belső nyugtalanságként él.", mid: "Közepes hiperaktivitási/impulzivitási tünetek.", lo: "Kevés hiperaktivitási/impulzivitási tünet.", tipHi: "A mozgás nem ellenség: rendszeres testmozgás, álló munka, séta-megbeszélések. Beszélgetésben jegyzetelj, hogy ne kelljen közbevágnod, hogy el ne felejtsd." },
    partB: { hi: "A B rész tételeinek nagy részénél gyakori tüneteket jeleztél.", mid: "A B rész tételeinek egy részénél gyakori tüneteket jeleztél.", lo: "A B részben kevés gyakori tünetet jeleztél." }
  },
  gyoker: [
    "Az ADHD az egyik leginkább örökletes pszichés állapot (az ikerkutatások szerint az eltérések nagy része genetikai). Az agy jutalmazási és végrehajtó rendszereinek eltérő működésével függ össze, különösen a dopamin és a noradrenalin szabályozásával. Ez magyarázza, miért megy könnyen az, ami érdekes vagy sürgős, és miért nehéz az, ami fontos, de nem azonnali.",
    "A környezet nem okozza, de formálja: egy strukturált, támogató környezetben a tünetek kisebb kárt okoznak, egy kaotikus vagy kritikus környezetben szégyen, kudarcélmények és negatív önkép rakódnak rájuk. Sok felnőttnél csak a felnőttkori terhelés (munka, család, önálló élet) teszi láthatóvá, ami gyerekkorban kompenzálható volt."
  ],
  mindennap: [
    "Jellegzetes az „érdeklődés-alapú idegrendszer”: ami érdekes, új, sürgős vagy kihívó, azon órákig tudsz dolgozni (hiperfókusz), ami unalmas, azt szinte lehetetlen elkezdeni. Gyakori a halogatás, a határidő előtti hajrá, a félbehagyott projektek, a késések, a felejtés és az időérzék zavara.",
    "Kapcsolatokban a partner gyakran úgy éli meg, hogy nem figyelsz rá vagy nem fontos neki, holott a figyelem szabályozása a nehéz, nem a szeretet. Érzelmileg sokan erős reaktivitást és elutasítás-érzékenységet élnek meg."
  ],
  fennmarad: "A kudarcélmények szégyent és önvádat hoznak, ami még nehezebbé teszi a kezdést; a „csak jobban kellene akarnom” hozzáállás pedig nem működik, mert a nehézség nem akarat-, hanem szabályozási kérdés.",
  lepesek: [
    "<strong>Kivizsgálás.</strong> Pozitív szűrőnél szakember: a megfelelő diagnózis és kezelés (gyógyszeres és nem gyógyszeres) sokaknál jelentős változást hoz.",
    "<strong>Külső struktúra az akaraterő helyett.</strong> Naptár, emlékeztetők, határidő valakinek, közös munka (body doubling).",
    "<strong>Érdeklődés és sürgősség tudatos használata.</strong> Párosítsd az unalmas feladatot valami érdekessel, vagy teremts mesterséges határidőt.",
    "<strong>Alvás, mozgás, étkezés.</strong> Ezek a figyelmi működést erősen befolyásolják, ADHD-tól függetlenül is.",
    "<strong>Önvád helyett tervezés.</strong> Egy elcsúszás után ne a jellemedet ítéld meg, hanem a rendszert javítsd."
  ],
  kerdesek: [
    "Gyerekként is jellemző volt rád ez a működés? Mit mondtak rólad a tanárok?",
    "Melyik a legnagyobb ára az életedben a figyelmi nehézségeknek?",
    "Mi az, ami nálad már bevált segítség?"
  ],
  megjegyzes: "Az ASRS szűrő, nem diagnózis; az A rész küszöbe (legalább 4 jelzett tétel) a kutatásokban a további vizsgálat jelzésére szolgál."
};

D.phq9 = {
  jo: "lo",
  cim: "A hangulatod mélyebben",
  bevezeto: [
    "A depresszió nem egyszerűen szomorúság, hanem egy egész rendszert érintő állapot: a hangulat, az öröm, az energia, az alvás, az étvágy, a gondolkodás és az önértékelés egyszerre változik. A PHQ-9 ezeket a tüneteket kérdezi, és a pontszám azt jelzi, mennyire voltak jelen az elmúlt két hétben.",
    "Fontos különbséget tenni a nehéz időszak és a tartós állapot között. Két rossz hét egy veszteség, stressz vagy kimerülés után természetes reakció lehet. Ha viszont a tünetek hetekig tartanak, rontják a működést, vagy reménytelenség, önsértő gondolatok jelennek meg, akkor ez szakmai segítséget igényel, és jól kezelhető."
  ],
  skalak: {
    total: { cut: [4, 10], hi: "Az eredményed a további vizsgálatot indokló tartományban van (10 pont vagy több): a tünetek valószínűleg érdemben befolyásolják a mindennapjaidat.", mid: "Enyhe tünetek (5–9 pont): figyelni érdemes, hogyan alakulnak a következő hetekben.", lo: "Minimális tünetek (0–4 pont).", tipHi: "Beszélj szakemberrel (háziorvos, pszichológus, pszichiáter). Addig is: rendszeres alvás, napi mozgás, napfény, és legalább egy beszélgetés valakivel naponta.", tipLo: "" }
  },
  gyoker: [
    "A depresszió hátterében biológiai (genetikai hajlam, hormonális változások, krónikus betegség, alváshiány), pszichés (negatív gondolkodási minták, önkritika, korábbi traumák, sémák) és társas tényezők (veszteség, magány, krónikus stressz, kapcsolati konfliktus) együtt állnak.",
    "Sokszor egy kiváltó esemény indítja el egy sérülékeny talajon: a korai érzelmi elhanyagolás, a büntető belső hang vagy a szégyen-sémák mind növelik a hajlamot."
  ],
  mindennap: [
    "A depresszió a mindennapokban gyakran nem szomorúságként, hanem fáradtságként, kedvetlenségként, ingerlékenységként, „semmi nem érdekel” érzésként jelenik meg. A dolgok több erőfeszítésbe kerülnek, a döntések nehezebbek, a jövő szűkebbnek tűnik.",
    "Kapcsolatokban visszahúzódással, ingerlékenységgel vagy azzal jár, hogy terhet érzel magad másokra nézve, ami tovább erősíti az elszigetelődést."
  ],
  fennmarad: "A depresszió visszahúzódást okoz (kevesebb mozgás, kapcsolódás, öröm), ami csökkenti a hangulatot javító élményeket, és ez tovább mélyíti a lehangoltságot. A rágódás és az önkritika szintén fenntartja.",
  lepesek: [
    "<strong>Szakember.</strong> 10 pont felett, vagy ha a tünetek hetek óta tartanak, beszélj háziorvossal, pszichológussal vagy pszichiáterrel.",
    "<strong>Viselkedéses aktiváció.</strong> Ne várd meg, hogy kedved legyen: tervezz be naponta egy kis kellemes és egy kis hasznos tevékenységet. A kedv gyakran a cselekvés után jön.",
    "<strong>Alvás és ritmus.</strong> Rendszeres kelés, napfény reggel, képernyő-mentes este.",
    "<strong>Kapcsolódás.</strong> Legalább egy beszélgetés naponta valakivel, akiben megbízol.",
    "<strong>Önegyüttérzés.</strong> A depresszió nem jellemhiba; a büntető belső hang a betegség része, nem az igazság."
  ],
  kerdesek: [
    "Mióta érzed így magad, és mi változott akkor?",
    "Kivel tudnál erről beszélni ezen a héten?",
    "Mi az a legkisebb dolog, ami holnap egy kicsit jobbá tehetné a napodat?"
  ],
  megjegyzes: "A PHQ-9 szűrő, nem diagnózis; a 10 pontos határt a kutatásokban a további vizsgálat jelzésére használják."
};

D.gad7 = {
  jo: "lo",
  cim: "A szorongásod mélyebben",
  bevezeto: [
    "A szorongás a rendszer riasztása: fel akar készíteni egy veszélyre. Kis mértékben hasznos (figyelmes, felkészült leszel tőle), tartósan és erősen viszont kimerít: a test feszült, az alvás romlik, a gondolatok a lehetséges veszélyek körül forognak, és a kontroll iránti igény egyre több energiát visz el.",
    "A GAD-7 a generalizált szorongást szűri (a sokféle dolog miatti, nehezen kontrollálható aggódást), de a pánik-, a szociális és a poszttraumás szorongás jelzésére is használják. Az eredmény az elmúlt két hét pillanatképe."
  ],
  skalak: {
    total: { cut: [4, 10], hi: "Az eredményed a további vizsgálatot indokló tartományban van (10 pont vagy több): a szorongás valószínűleg érdemben befolyásolja a mindennapjaidat.", mid: "Enyhe szorongás (5–9 pont).", lo: "Minimális szorongás (0–4 pont).", tipHi: "A szorongás jól kezelhető: a kognitív viselkedésterápia a legjobban vizsgált módszer. Addig is: lassú kilégzés (hosszabb kilégzés, mint belégzés), rendszeres mozgás, kevesebb koffein, és az aggódásra kijelölt napi 15 perc." }
  },
  gyoker: [
    "A szorongásra való hajlamot a temperamentum (érzékeny, reaktív idegrendszer), a genetika és a korai tapasztalatok együtt formálják. A kiszámíthatatlan, túlféltő vagy veszélyes gyerekkori környezet, és a Sérülékenység vagy a Negativizmus séma erősíti.",
    "A krónikus stressz, az alváshiány, a koffein és egyes testi állapotok (pajzsmirigy) szintén fokozzák."
  ],
  mindennap: [
    "A szorongás gyakran testi tünetekben jelenik meg: izomfeszülés, gyors szívverés, emésztési panaszok, alvászavar. A gondolkodásban a „mi lesz, ha” forgatókönyvek uralkodnak, a döntések nehezek, és sok energia megy el a kontrollra és az ellenőrzésre.",
    "Kapcsolatokban gyakori a megnyugtatás keresése és az ingerlékenység."
  ],
  fennmarad: "A kerülés és a biztonsági viselkedések (ellenőrzés, megnyugtatás-kérés) rövid távon csökkentik a szorongást, ezért megerősödnek; hosszú távon viszont megakadályozzák, hogy megtapasztald: a félt dolog nem következik be, vagy kezelhető.",
  lepesek: [
    "<strong>Szakember.</strong> 10 pont felett, vagy ha a szorongás hetek óta akadályoz: kognitív viselkedésterápia, szükség esetén orvosi segítség.",
    "<strong>Test először.</strong> Lassú, hosszú kilégzés; rendszeres mozgás; kevesebb koffein és alkohol.",
    "<strong>Aggódás-idő.</strong> Napi 15 perc kijelölt aggódás; azon kívül írd fel és halaszd el.",
    "<strong>Kerülés helyett fokozatos szembenézés.</strong> A szorongás a kerüléstől nő, a fokozatos kitettségtől csökken.",
    "<strong>Valószínűség vs. lehetőség.</strong> Írd le a félelmet és a valódi valószínűségét."
  ],
  kerdesek: [
    "Hol érzed a szorongást a testedben?",
    "Mit kerülsz el most a szorongás miatt?",
    "Mi az, ami eddig a leggyorsabban megnyugtatott?"
  ],
  megjegyzes: "A GAD-7 szűrő, nem diagnózis; a 10 pontos határt a kutatásokban a további vizsgálat jelzésére használják."
};

})(readings);

/* Mélyelemzés: onbizalom.html — RSES, GSE, BFNE-II, gyakorlati önbizalom */
(function(D){

D.rses = {
  jo: "hi",
  cim: "Az önértékelésed mélyebben",
  bevezeto: [
    "Az önértékelés az az alapérzés, hogy <strong>rendben vagy-e úgy, ahogy vagy</strong>. Nem azonos a teljesítménnyel: lehet valaki nagyon sikeres és közben belül folyamatosan elégtelennek érezni magát, és fordítva.",
    "A kutatások szerint az önértékelés felnőttkorban viszonylag stabil, de nem rögzített: a tartós változás leginkább a belső kritikus hang és a kerülő viselkedés megváltoztatásával jön, nem a pozitív önmegerősítéssel."
  ],
  skalak: {
    total: { cut: [14, 26], hi: "Stabil, elfogadó viszony önmagaddal: egyenrangúnak érzed magad másokkal.", mid: "Átlagos tartomány: alapvetően működik, de kudarc, kritika vagy összehasonlítás megbillentheti.", lo: "Most inkább az az alapérzésed, hogy nem vagy elég. Ez tanult nézőpont, nem tény rólad, és jól változtatható." }
  },
  gyoker: [
    "Az önértékelés korai alapja az, hogy feltétel nélkül elfogadottnak érezted-e magad, vagy a szeretet teljesítményhez, jó viselkedéshez kötődött. A feltételes elfogadás gyakran ingadozó, külső megerősítésre szoruló önértékelést hagy maga után.",
    "Később a kortárs tapasztalatok (megszégyenítés, kiközösítés), a tartós kudarcok és a kritikus kapcsolatok formálják."
  ],
  mindennap: [
    "Alacsony önértékelésnél gyakori a dicséret elhárítása, a hibák felnagyítása, a túlzott alkalmazkodás és a döntések halogatása, hogy ne lehessen rosszul dönteni.",
    "Gyakori a kompenzálás is: túlteljesítés, maximalizmus, mások megmentése, hogy az érték kívülről bizonyítható legyen."
  ],
  fennmarad: "A negatív önkép önmagát erősíti: amit vársz magadtól, annak jeleit veszed észre, a cáfoló tapasztalatokat pedig kivételnek tekinted („csak szerencsém volt”). A kerülés miatt kevés új bizonyíték érkezik.",
  lepesek: [
    "<strong>Bizonyíték-napló.</strong> Este írj le három dolgot, amit jól csináltál, vagy amiben a saját értékeid szerint cselekedtél. Két hét után olvasd vissza.",
    "<strong>Fogd el a kritikust.</strong> Írd le szó szerint, mit mond a belső hang, és kérdezd meg: egy barátnak is ezt mondanám?",
    "<strong>Ne a teljesítményből építkezz.</strong> Válassz egy értéket (pl. őszinteség, kitartás), és azt mérd, nem az eredményt.",
    "<strong>Ha tartósan alacsony</strong>, és lehangoltsággal jár, a kognitív viselkedésterápia és a sématerápia hatékony."
  ],
  kerdesek: [
    "Kinek a hangja szól, amikor kritizálod magad?",
    "Milyen helyzetben érzed magad a legkevésbé értékesnek?",
    "Mit kellene elérned ahhoz, hogy elég legyél? Ki szabta ezt a mércét?"
  ],
  megjegyzes: "Az RSES az önértékelés globális szintjét méri; a 15 és 26 pontos sávhatár tájékozódási, nem diagnosztikai."
};

D.gse = {
  jo: "hi",
  cim: "Az énhatékonyságod mélyebben",
  bevezeto: [
    "Az énhatékonyság Bandura fogalma: az a meggyőződés, hogy <strong>képes vagy cselekedni</strong>, és megbirkózol azzal, ami jön. Erősebben jelzi előre, hogy belevágsz-e valamibe és kitartasz-e, mint a tényleges tudásod.",
    "Az általános énhatékonyság egy átfogó szint; konkrét területeken (nyilvános beszéd, tárgyalás, sport) eltérhet tőle."
  ],
  skalak: {
    total: { cut: [24, 35], norma: { m: 29.55, sd: 5.32, src: "Scholz és mtsai, 2002, 25 ország, n ≈ 19 000" }, hi: "Erős bizalom a megküzdési képességedben: nehéz helyzetben is inkább a megoldást keresed.", mid: "Átlagos bizalom: ismerős helyzetben stabil, újban bizonytalanabb lehet.", lo: "Most kevéssé bízol abban, hogy megoldod a nehéz helyzeteket. Ezt leginkább friss sikertapasztalatok építik." }
  },
  gyoker: [
    "A legerősebb forrás a saját sikerélmény, különösen az, amit erőfeszítéssel értél el. A túl könnyű sikerek és a túl nagy kudarcok egyaránt gyengíthetik.",
    "Hozzájárul mások példája (ha egy hozzád hasonló ember megcsinálja), a biztatás, és az, hogyan értelmezed a testi izgalmat: félelemnek vagy készenlétnek."
  ],
  mindennap: [
    "Alacsony énhatékonyságnál a kihívások fenyegetésnek látszanak, gyakori a kerülés, a hamar feladás és a „nem nekem való” gondolat.",
    "Magasnál a nehézség inkább feladatnak tűnik, és a kudarcot az erőfeszítés vagy a stratégia hiányának tulajdonítod, nem a képességeidnek."
  ],
  fennmarad: "A kerülés miatt nem gyűlik új sikertapasztalat, ezért a bizonytalanság megmarad. Fordítva is igaz: minden végigvitt kis kihívás növeli a következő vállalásának esélyét.",
  lepesek: [
    "<strong>Lépcsőzetes kihívások.</strong> Válassz olyan feladatot, ami kicsit a komfortzónán túl van, de 70%-os eséllyel sikerül.",
    "<strong>Rögzítsd a sikert.</strong> Utána írd le, mit csináltál, ami működött. Ez teszi a sikert a sajátoddá.",
    "<strong>Modell.</strong> Keress valakit, aki hozzád hasonlóból indult, és megcsinálta, amit te szeretnél.",
    "<strong>Izgalom = készenlét.</strong> A gyors szívverést nevezd készenlétnek. Ez a kutatások szerint javítja a teljesítményt."
  ],
  kerdesek: [
    "Mi az a nehéz helyzet, amit az elmúlt évben mégis megoldottál?",
    "Mit kerülsz el most, mert nem vagy biztos benne, hogy sikerülne?",
    "Ki az, akinek a példája neked is erőt ad?"
  ],
  megjegyzes: "A GSE átfogó énhatékonyságot mér; a viszonyítás nemzetközi mintán alapul, magyar norma nélkül."
};

D.bfne = {
  jo: "lo",
  cim: "Mások ítéletétől való félelem mélyebben",
  bevezeto: [
    "A negatív értékeléstől való félelem azt méri, mennyire foglalkoztat, hogyan látnak mások, és mennyire tartasz attól, hogy kedvezőtlenül ítélnek meg. Ez a <strong>szociális szorongás magja</strong>, és az önbizalom egyik leggyakoribb fékje.",
    "Mérsékelt szinten hasznos: figyelmessé tesz a társas jelzésekre. Erős szinten viszont a figyelem befelé fordul (hogyan hatok?), és ez rontja a teljesítményt, amitől a félelem igazolódni látszik."
  ],
  skalak: {
    total: { cut: [16, 33], hi: "Mások ítélete erősen jelen van: sok energia megy el arra, hogy figyeld, hogyan hatsz, és kerüld a hibát.", mid: "Mások véleménye fontos, és bizonyos helyzetekben visszafoghat.", lo: "Mások ítélete kevéssé szabja meg, mit mondasz vagy teszel." }
  },
  gyoker: [
    "Hozzájárul a temperamentum (gátolt, óvatos alkat), a kritikus vagy megszégyenítő nevelés, a kortársak általi kiközösítés, és a társas kudarcok emléke.",
    "A YSQ Csökkentértékűség/szégyen és Elismerés-hajszolás sémái gyakran állnak mögötte."
  ],
  mindennap: [
    "Gyakori a megszólalás visszatartása, a mondatok előre begyakorlása, a háttérben maradás, a dicséret kínos elhárítása és a beszélgetések utólagos újrajátszása.",
    "Munkában a kérdezés, a vélemény képviselése és a saját eredmények bemutatása nehezedik meg."
  ],
  fennmarad: "A biztonsági viselkedések (kerülés, túlkészülés, figyelem önmagadra) megakadályozzák, hogy megtapasztald: a legtöbb ember sokkal kevésbé figyel és ítél, mint gondolod.",
  lepesek: [
    "<strong>Figyelem kifelé.</strong> Beszélgetésben a másikra figyelj (mit mond, milyen az arca), ne arra, hogyan hatsz.",
    "<strong>Viselkedéses kísérlet.</strong> Írd le, mire számítasz (pl. „ha kérdezek, hülyének néznek”), csináld meg, és jegyezd fel, mi történt valójában.",
    "<strong>Engedd el a túlkészülést</strong> egy kis tétű helyzetben, és figyeld meg az eredményt.",
    "<strong>Ha helyzeteket kerülsz el</strong> emiatt, a kognitív viselkedésterápia kifejezetten hatékony."
  ],
  kerdesek: [
    "Kinek a véleményétől tartasz a legjobban, és mit gondolsz, mit látna?",
    "Melyik helyzetet kerülöd el most mások ítélete miatt?",
    "Mi a legrosszabb, ami történhet, és hogyan kezelnéd, ha megtörténne?"
  ],
  megjegyzes: "A BFNE-II-nek nincs hivatalos határértéke; a sávok a skála harmadai."
};

D.obgy = {
  jo: "hi",
  cim: "A gyakorlati önbizalmad mélyebben",
  bevezeto: [
    "Ez a skála nem azt kérdezi, mit gondolsz magadról, hanem azt, <strong>mit csinálsz</strong> öt olyan területen, ahol az önbizalom láthatóvá válik: kiállás, határok, kezdeményezés, hibák kezelése, láthatóság.",
    "Az önbizalom a gyakorlatban nem érzés, ami megelőzi a cselekvést, hanem tapasztalat, ami a cselekvés után jön. Ezért ez a skála mozdul el leghamarabb egy kurzus vagy gyakorlás hatására."
  ],
  skalak: {
    total: { cut: [2.8, 3.8], hi: "Összességében magabiztosan mozogsz a hétköznapi helyzetekben.", mid: "Bizonyos területeken magabiztos vagy, másokon visszafogod magad.", lo: "Több területen visszatart a bizonytalanság. A jó hír: ez a viselkedési szint a leggyorsabban gyakorolható." },
    KI: { cut: [2.8, 3.8], hi: "Ki tudsz állni magadért és a véleményedért.", mid: "Néha kiállsz magadért, néha lenyeled.", lo: "Gyakran lenyeled a véleményed vagy a kérésed.", tipLo: "Naponta egy kimondott vélemény vagy kérés, kis tétű helyzetben kezdve." },
    HA: { cut: [2.8, 3.8], hi: "Tudsz nemet mondani, és jelzed a határaidat.", mid: "A határaid tartása helyzetfüggő.", lo: "Nehéz nemet mondani; gyakran mások igényét teszed előre.", tipLo: "Rövid nem, magyarázkodás nélkül: „Ezt most nem vállalom.”" },
    KE: { cut: [2.8, 3.8], hi: "Belevágsz bizonytalan helyzetekbe is.", mid: "Kezdeményezel, ha elég biztosnak érzed magad.", lo: "A kudarctól való félelem miatt lehetőségeket hagysz ki.", tipLo: "Hetente egy „felkészületlen igen”." },
    HI: { cut: [2.8, 3.8], hi: "A hibákat tanulságként kezeled, és hamar újrapróbálkozol.", mid: "A hibák egy ideig foglalkoztatnak, de továbblépsz.", lo: "Egy hiba sokáig foglalkoztat, és az értékedről szóló ítéletnek érzed.", tipLo: "Hiba-napló: mi történt, mit tanultam, mi a következő lépés." },
    LA: { cut: [2.8, 3.8], hi: "El tudod fogadni az elismerést, és vállalod a sikereidet.", mid: "Az elismerés néha kínos, de elfogadod.", lo: "A figyelem és a dicséret kényelmetlen; a sikereidet inkább a szerencsének tulajdonítod.", tipLo: "Dicséretre csak annyi: „Köszönöm.”" }
  },
  gyoker: [
    "A gyakorlati önbizalom mögött általában a három másik réteg áll: az önértékelés (RSES), a megküzdésbe vetett bizalom (GSE) és mások ítéletétől való félelem (BFNE-II). Érdemes ezeket egymás mellé tenni.",
    "Gyakori minta, hogy a belső önkép rendben van, de a viselkedés még a régi, óvatos szokásokat követi. Ilyenkor a gyakorlás gyorsan hoz változást."
  ],
  mindennap: [
    "A gyenge területeken jellemző a kerülés, a túlzott alkalmazkodás és az utólagos rágódás; az erős területeken a természetesség és a gyors döntés."
  ],
  fennmarad: "Amit kerülsz, abban nem gyűlik tapasztalat, ezért a bizonytalanság megmarad. A legkisebb, de rendszeres gyakorlás töri meg ezt a kört.",
  lepesek: [
    "<strong>Egy terület egyszerre.</strong> Válaszd a leggyengébbet, és 2–3 hétig csak arra fókuszálj.",
    "<strong>Napi mikrogyakorlat</strong> kis tétű helyzetben, utána egy sor jegyzet arról, mi történt.",
    "<strong>Újramérés.</strong> 6–8 hét után töltsd ki újra ezt és a másik három skálát."
  ],
  kerdesek: [
    "Melyik területen szeretnéd a legjobban, hogy 2 hónap múlva másképp legyen?",
    "Mi az a legkisebb lépés, amit ezen a héten megtehetsz?",
    "Ki az, aki ebben példa lehet számodra?"
  ],
  megjegyzes: "Saját, nem validált skála; a területenkénti sávok (2,8 és 3,8) tájékozódásra valók."
};

})(readings);

/* Mélyelemzés: jollet.html — WHO-5, PSS-10, CBI, BRS */
(function(D){

D.who5 = {
  jo: "hi",
  cim: "A közérzeted mélyebben",
  bevezeto: [
    "A WHO-5 nem a problémákat kérdezi, hanem a <strong>pozitív működést</strong>: jókedv, nyugalom, energia, pihentség, érdeklődés. Ezért jól jelzi, ha valami hiányzik, még mielőtt panaszként megfogalmazódna.",
    "Az eredmény az elmúlt két hét pillanatképe. Rövid időn belül is sokat változhat: egy rossz hét, egy betegség vagy kevés alvás lehúzza, egy pihentetőbb időszak felhúzza."
  ],
  skalak: {
    total: { cut: [48, 72], hi: "Jó közérzet: az elmúlt két hétben volt energiád, nyugalmad és érdeklődésed.", mid: "Közepes jóllét: vannak jó napjaid, de nem minden területen töltődsz.", lo: "Gyenge jóllét: kevés öröm, energia és pihenés jutott az elmúlt két hétre. 28 vagy alatta érdemes a PHQ-9-et is kitölteni." }
  },
  gyoker: [
    "A jóllét leggyakoribb rövid távú fékjei az alváshiány, a tartós terhelés, a mozgás hiánya és a kevés kapcsolódás. Hosszabb távon a lehangoltság, a krónikus betegség és a tartós magányosság csökkenti.",
    "A négyes kérdés (friss, kipihent ébredés) különösen érzékeny: ha csak ez alacsony, gyakran az alvás a fő tényező."
  ],
  mindennap: [
    "Alacsony jóllétnél a napok szürkébbek, kevesebb dolog érdekel, és könnyebben jön a „csak túl kell élni a hetet” üzemmód. A döntések és a kezdeményezés is nehezebb."
  ],
  fennmarad: "A kimerült állapot visszahúzódást hoz (kevesebb mozgás, kevesebb találkozás, kevesebb öröm), ami tovább csökkenti a feltöltődést. A kör ott szakítható meg, ahol a legkisebb a belépési küszöb: egy séta, egy találkozó, egy korábbi lefekvés.",
  lepesek: [
    "<strong>Alvás először.</strong> Két hétig rögzített lefekvési és kelési idő; ez a leggyorsabban ható változó.",
    "<strong>Napi egy feltöltő elem.</strong> Ami a WHO-5 állításai közül a leggyengébb, arra tervezz naponta egy kis dolgot (pl. érdeklődés → valami új, nyugalom → 10 perc csend).",
    "<strong>Újramérés.</strong> Két hét múlva töltsd ki újra: a WHO-5 gyorsan mutatja a változást.",
    "<strong>Ha 28 vagy alatta</strong>, töltsd ki a PHQ-9-et, és beszélj róla háziorvossal vagy pszichológussal."
  ],
  kerdesek: [
    "Melyik napod volt a legjobb az elmúlt két hétben, és mi volt benne más?",
    "Mi az, ami régen feltöltött, de mostanában kimaradt?",
    "Hogyan alszol mostanában?"
  ],
  megjegyzes: "A WHO-5 szűrő jellegű jóllét-mérő; az 50 és 28 pontos határt a szakirodalom használja tájékozódásra."
};

D.pss = {
  jo: "lo",
  cim: "Az észlelt stressz mélyebben",
  bevezeto: [
    "A PSS az <strong>értékelést</strong> méri, nem az eseményeket: azt, hogy a helyzeteidet mennyire éled meg kiszámíthatatlannak, kontrollálhatatlannak és túl soknak. Két összetevője van: a tehetetlenség-érzés és a megküzdésbe vetett bizalom hiánya.",
    "Ugyanaz a terhelés lehet kihívás vagy fenyegetés attól függően, mennyire érzed, hogy van ráhatásod. Ezért a stressz csökkentésének egyik leghatékonyabb útja a kontroll érzésének visszaszerzése."
  ],
  skalak: {
    total: { cut: [13, 27], hi: "Magas észlelt stressz: az elmúlt hónap túl soknak és nehezen irányíthatónak tűnt.", mid: "Közepes észlelt stressz: vannak túl soknak tűnő helyzetek, de összességében tartod a lépést.", lo: "Alacsony észlelt stressz: az életed most többnyire kiszámíthatónak és kezelhetőnek tűnik." },
    H: { cut: [8, 16], hi: "Erős tehetetlenség-érzés: a dolgok kicsúsznak a kezedből.", mid: "Időnként jelen lévő tehetetlenség-érzés.", lo: "Ritka tehetetlenség-érzés." },
    E: { cut: [5, 11], hi: "Gyenge bizalom a saját megküzdésedben.", mid: "Közepes megküzdési bizalom.", lo: "Erős bizalom abban, hogy megoldod a dolgokat." }
  },
  gyoker: [
    "A magas észlelt stresszt leggyakrabban a túl sok párhuzamos feladat, a kiszámíthatatlanság (munka, pénz, kapcsolat), a kevés pihenés és a kevés támogatás okozza.",
    "Hajlamosító tényező a magas neuroticizmus (Big Five), az érzelemszabályozási nehézség (DERS) és a perfekcionizmus (YSQ Könyörtelen mércék)."
  ],
  mindennap: [
    "Tartósan magas stressznél romlik az alvás és a koncentráció, nő az ingerlékenység, és gyakoribbak a testi tünetek (fejfájás, feszülés, emésztés).",
    "Gyakori a „mindenre reagálok, semmit nem tervezek” üzemmód, ami tovább csökkenti a kontroll érzését."
  ],
  fennmarad: "A stressz szűkíti a figyelmet: kevesebb idő jut tervezésre, pihenésre és támogatás kérésére, így a terhelés tovább nő. A kör a kontroll kis visszaszerzésével szakítható meg.",
  lepesek: [
    "<strong>Írd ki.</strong> Minden nyitott ügyet egy listára; a fejben tartott teendők önmagukban stresszt okoznak.",
    "<strong>Kontroll-szűrő.</strong> Jelöld meg, mi van a kezedben és mi nincs. A nem befolyásolható dolgokra ne tervezz energiát.",
    "<strong>Napi egy lezárás.</strong> Válassz naponta egy feladatot, amit befejezel; a lezárt ügyek visszaadják a kontroll érzését.",
    "<strong>Testi levezetés.</strong> Mozgás és lassú, hosszú kilégzés: a stresszválasz testi oldalát ezek csökkentik a leggyorsabban."
  ],
  kerdesek: [
    "Melyik helyzetben érezted a legkevésbé, hogy a kezedben vannak a dolgok?",
    "Mi az, amit most magadra vállalsz, de nem kellene?",
    "Ki tudna levenni rólad egy terhet, ha kérnéd?"
  ],
  megjegyzes: "A PSS-10 sávjai (14 és 27) tájékozódó határok, nem klinikai küszöbök."
};

D.cbi = {
  jo: "lo",
  cim: "A kiégés mélyebben",
  bevezeto: [
    "A koppenhágai modell a kiégést <strong>tartós testi és lelki kimerültségként</strong> írja le, és nem keveri össze a cinizmussal vagy a teljesítménnyel. Ezért kevésbé címkéz és jobban mutatja, honnan jön a kimerültség.",
    "A személyes alskála a munkától független kimerültséget méri, a munkához kötött azt, amit a munkádnak tulajdonítasz. A kettő különbsége mutatja, hol van a fő forrás."
  ],
  skalak: {
    P: { cut: [49, 75], hi: "Magas személyes kiégés: tartós testi és lelki kimerültség.", mid: "Közepes személyes kiégés: fogynak a tartalékok.", lo: "Alacsony személyes kiégés." },
    W: { cut: [49, 75], hi: "Magas munkához kötött kiégés: a munka tartósan lemerít.", mid: "Közepes munkához kötött kiégés.", lo: "Alacsony munkához kötött kiégés." }
  },
  gyoker: [
    "A munkahelyi kiégés legerősebb előrejelzői a tartósan magas terhelés, a kevés kontroll a saját munka felett, a kevés elismerés, az értékkonfliktus és a határok hiánya (mindig elérhető vagy).",
    "Vállalkozóknál gyakori, hogy nincs természetes határ a munka és a magánélet között, és minden felelősség egy kézben van."
  ],
  mindennap: [
    "Reggeli fáradtság, ami alvással sem múlik; a szabadidő is pihenés helyett „kidőlés”; kevesebb türelem a családdal és a barátokkal; gyakoribb betegségek."
  ],
  fennmarad: "A kimerült ember kevesebbet tölt fel (kevesebb mozgás, kapcsolat, öröm), és gyakran még többet dolgozik, hogy behozza a lemaradást. A kiégés ezért ritkán múlik el magától: a terhelést kell érdemben csökkenteni.",
  lepesek: [
    "<strong>Terhelés-leltár.</strong> Írd össze, mi viszi el a legtöbb energiát, és jelölj meg egyet, amit elhagysz, átadsz vagy kisebbre veszel.",
    "<strong>Határ.</strong> Egy rögzített időpont, ami után nincs munka és nincs elérhetőség.",
    "<strong>Testi alapok.</strong> Alvás, mozgás, és orvosi kivizsgálás, ha a fáradtság tartós (vérkép, pajzsmirigy, vitaminok).",
    "<strong>75 felett</strong> érdemes szakemberrel is beszélni; a kiégés és a depresszió gyakran együtt jár."
  ],
  kerdesek: [
    "Mikor érezted magad utoljára igazán kipihentnek?",
    "Melyik munkafeladat merít le a legjobban, és melyik tölt fel?",
    "Mi történne, ha egy hétig csak 80%-on teljesítenél?"
  ],
  megjegyzes: "A CBI határai (50 és 75) a szakirodalomban gyakran használt tájékozódó értékek."
};

D.brs = {
  jo: "hi",
  cim: "A rezilienciád mélyebben",
  bevezeto: [
    "A BRS a reziliencia eredeti, szűk jelentését méri: <strong>milyen gyorsan jössz helyre</strong> egy nehézség után. Nem azt, mennyire kerülöd el a stresszt, hanem azt, hogy mennyire rugalmasan térsz vissza.",
    "A reziliencia nem vonás, hanem erőforrások eredője: kapcsolatok, testi állapot, értelmezési mód, korábbi tapasztalatok."
  ],
  skalak: {
    total: { cut: [2.99, 4.31], hi: "Magas reziliencia: gyorsan helyrejössz a nehézségek után.", mid: "Átlagos reziliencia: a legtöbb nehézségből idővel helyrejössz.", lo: "Alacsony reziliencia: most lassabban jössz helyre a nehézségek után." }
  },
  gyoker: [
    "A reziliencia legerősebb forrásai a kutatások szerint a támogató kapcsolatok, az optimista, de valószerű értelmezés, a jó alvás és mozgás, és az önegyüttérzés kudarc után.",
    "Tartós terhelés és kevés pihenés idején a reziliencia átmenetileg csökken: ez állapot, nem jellem."
  ],
  mindennap: [
    "Alacsonyabb rezilienciánál egy-egy kudarc vagy konfliktus napokig elkísér, és nehezebb újra belevágni. Magasnál a nehézség inkább kitérő, mint fordulópont."
  ],
  fennmarad: "Ha a nehéz élményeket nem dolgozod fel (nem beszélsz róluk, nem vonod le a tanulságot), lassabban jössz helyre, és a következő nehézség is nagyobbnak tűnik.",
  lepesek: [
    "<strong>Utólagos feldolgozás.</strong> Egy nehéz helyzet után írd le: mi történt, mi segített, mit csinálnék másképp.",
    "<strong>Támogatás.</strong> Nevezz meg két embert, akihez nehéz időben fordulhatsz, és tartsd velük a kapcsolatot jó időben is.",
    "<strong>Testi alap.</strong> Az alvás és a mozgás a helyrejövés sebességét közvetlenül befolyásolja.",
    "<strong>Önegyüttérzés.</strong> Kudarc után a kemény önkritika lassítja, a megértő hozzáállás gyorsítja a helyrejövést (SCS-SF)."
  ],
  kerdesek: [
    "Melyik volt az a nehéz helyzet, amiből a leggyorsabban helyrejöttél, és mi segített?",
    "Mi az, ami a legtovább elkísér egy kudarc után?",
    "Kihez fordulsz, amikor nehéz?"
  ],
  megjegyzes: "A BRS sávjai (3,00 és 4,30) a szerzők által javasolt tájékozódó határok."
};

})(readings);

/* Mélyelemzés: ertelem.html — UCLA-3, MLQ, MAAS */
(function(D){

D.ucla = {
  jo: "lo",
  cim: "A kapcsolódásod mélyebben",
  bevezeto: [
    "A magányosság a kívánt és a megélt kapcsolódás közötti <strong>különbség</strong>: nem az számít, hány ember vesz körül, hanem hogy a kapcsolataid megadják-e azt a közelséget, amire szükséged van.",
    "A magányosság jelzés, mint az éhség: azt mutatja, hogy egy alapvető szükséglet nincs kielégítve. Tartósan viszont a kutatások szerint a testi és lelki egészséget is rontja."
  ],
  skalak: {
    total: { cut: [3, 6], hi: "Gyakori magányosság: sokszor hiányzik a kapcsolódás.", mid: "Alkalmi magányosság.", lo: "Ritka magányosság: a kapcsolataid most megtartanak." }
  },
  gyoker: [
    "Gyakori okai az élethelyzet-változások (költözés, szakítás, munkahelyváltás, egyéni vállalkozás), a túlterheltség miatti visszahúzódás, és az elutasítástól való félelem.",
    "Az elkerülő kötődés (ECR-R) és a mások ítéletétől való félelem (BFNE-II) gyakran fenntartja: a közelség vágya és a közelség kockázata egyszerre van jelen."
  ],
  mindennap: [
    "Magányosság idején a figyelem érzékenyebb lesz az elutasítás jeleire, ezért a semleges helyzeteket is könnyebb elutasításként olvasni. Ez tovább csökkenti a kezdeményezést."
  ],
  fennmarad: "A magányos ember óvatosabbá válik a kapcsolatokban, ritkábban kezdeményez, és így kevesebb esélye van a kapcsolódásra. A kört a kicsi, de rendszeres kezdeményezés töri meg.",
  lepesek: [
    "<strong>Egy ember, egy beszélgetés.</strong> Hetente egy valódi, nem üzenetben zajló beszélgetés valakivel, aki fontos.",
    "<strong>Közös tevékenység.</strong> Rendszeres csoport (sport, tanfolyam, önkéntesség), ahol a kapcsolat magától épül.",
    "<strong>Az értelmezés ellenőrzése.</strong> Ha valaki nem válaszol, írd le a legkézenfekvőbb semleges magyarázatot is.",
    "<strong>7 vagy afölött</strong>, ha ehhez lehangoltság is társul, érdemes szakemberrel beszélni."
  ],
  kerdesek: [
    "Kivel beszéltél utoljára igazán, és milyen volt?",
    "Mi tart vissza attól, hogy keress valakit?",
    "Milyen közösség hiányzik az életedből?"
  ],
  megjegyzes: "Az UCLA-3 nagyon rövid; a 6 pontos határ a nagy kutatásokban használt tájékozódó érték."
};

D.mlq = {
  cim: "Az élet értelme mélyebben",
  bevezeto: [
    "Az MLQ két független dolgot mér: mennyire <strong>érzed jelen</strong> az értelmet, és mennyire <strong>keresed</strong>. A keresés nem rossz jel: gyakran a változás és a fejlődés motorja.",
    "A kutatások szerint az értelem érzése három forrásból áll össze: koherencia (az életem összefüggő), cél (tudom, mi felé tartok) és jelentőség (számít, amit teszek)."
  ],
  skalak: {
    P: { jo: "hi", cut: [17, 25], hi: "Erősen érzed, hogy van értelme az életednek.", mid: "Részben érzed jelen az értelmet.", lo: "Most kevéssé érzed, hogy az életednek világos értelme van." },
    S: { cut: [17, 25], hi: "Aktívan keresed az élet értelmét.", mid: "Időnként foglalkoztat az értelem kérdése.", lo: "Most nem foglalkoztat különösebben az értelem keresése." }
  },
  gyoker: [
    "Az értelem érzése gyakran átmeneti időszakokban gyengül: pályaváltás, költözés, veszteség, kapcsolat vége, vagy egy nagy cél elérése után.",
    "Kimerültség és lehangoltság idején az értelem is kevésbé érezhető; ilyenkor a WHO-5 és a PHQ-9 segít elkülöníteni az állapotot a tartós élménytől."
  ],
  mindennap: [
    "Magas jelenlétnél a nehézségek is beilleszthetők egy nagyobb történetbe. Alacsonynál a napok inkább különálló feladatok sorozatának tűnnek."
  ],
  fennmarad: "Ha az értelmet csak nagy döntésektől várod, könnyű elakadni. Az értelem inkább a kis, rendszeres tettekből és kapcsolatokból áll össze.",
  lepesek: [
    "<strong>Heti visszatekintés.</strong> Három dolog, ami értelmes volt a héten, és mi köti össze őket.",
    "<strong>Kiért?</strong> Nevezd meg, kinek számít, amit csinálsz; a jelentőség érzése innen jön.",
    "<strong>Értékek.</strong> A PVQ-21 (Értékek témakör) megmutatja, mi fontos neked; nézd meg, melyik kap kevés helyet most.",
    "<strong>Kis kísérlet.</strong> Ha keresel, próbálj ki valamit kicsiben (önkéntesség, tanulás, alkotás), mielőtt nagy döntést hozol."
  ],
  kerdesek: [
    "Mi tette értelmessé az elmúlt hetedet?",
    "Ha öt év múlva visszanéznél erre az időszakra, mit szeretnél, hogy mi legyen benne?",
    "Kinek számít leginkább az, amit csinálsz?"
  ],
  megjegyzes: "Az MLQ alskálái függetlenek; a 24 pontos határ a szerző javaslata, tájékozódásra."
};

D.maas = {
  jo: "hi",
  cim: "A tudatos jelenlét mélyebben",
  bevezeto: [
    "A MAAS a tudatos jelenlétet <strong>hétköznapi figyelemként</strong> méri: mennyire veszed észre, mit csinálsz, érzel és tapasztalsz, szemben a „robotpilóta” üzemmóddal.",
    "A magasabb jelenlét a kutatásokban kevesebb stresszel, jobb érzelemszabályozással és jobb kapcsolati elégedettséggel jár együtt."
  ],
  skalak: {
    total: { cut: [3, 4.49], hi: "Erős jelenlét: a figyelmed többnyire ott van, ahol te.", mid: "Közepes jelenlét: bizonyos helyzetekben átvált a robotpilóta.", lo: "Gyakori robotpilóta: a mindennapok nagy része figyelem nélkül megy." }
  },
  gyoker: [
    "A robotpilóta leggyakoribb oka a túlterhelés és a párhuzamos feladatok: ha túl sok minden fut egyszerre, a figyelem nem tud jelen lenni.",
    "A folyamatos digitális megszakítások (értesítések, gyors váltások) szintén szétforgácsolják a figyelmet. Ha a figyelmetlenség gyerekkor óta jellemző, érdemes az ASRS-t is kitölteni."
  ],
  mindennap: [
    "Robotpilótán a testi jelzések (fáradtság, feszülés, éhség) későn tudatosodnak, a beszélgetések felszínesebbek, és a nap végén nehéz felidézni, mi történt."
  ],
  fennmarad: "A sietség csökkenti a figyelmet, a figyelmetlenség hibákat szül, a hibák még több sietést. A kör egy-egy tudatosan lassított pillanattal szakítható meg.",
  lepesek: [
    "<strong>Egy rutin, teljes figyelemmel.</strong> Egy hétig egyetlen napi tevékenységet csinálj tudatosan (kávé, fogmosás, séta).",
    "<strong>Három légzés.</strong> Feladatváltás előtt három lassú légvétel; ez visszahozza a figyelmet a jelenbe.",
    "<strong>Egyszerre egy dolog.</strong> Beszélgetés közben ne nézd a telefont; evés közben csak egyél.",
    "<strong>Testpásztázás.</strong> Este 5 perc: hol érzel feszültséget, fáradtságot? (MAIA-2 a testi figyelemhez)."
  ],
  kerdesek: [
    "Melyik napi tevékenységed megy leginkább robotpilótán?",
    "Mikor voltál utoljára teljesen jelen egy beszélgetésben?",
    "Mi szakítja meg leggyakrabban a figyelmedet?"
  ],
  megjegyzes: "A MAAS sávjai tájékozódó határok; normaérték helyett a skála terjedelméből számolva."
};

D.mspss = {
  jo: "hi",
  cim: "Az észlelt társas támogatásod mélyebben",
  bevezeto: [
    "Az MSPSS azt kérdezi, mennyire érzed úgy, hogy bajban számíthatsz másokra. Ez az <strong>észlelt</strong> támogatás: nem azt számolja, hányan vannak körülötted, és nem azt, hányszor segítettek valójában.",
    "A skála három forrást különít el: egy <strong>jelentős másikat</strong>, a <strong>családot</strong> és a <strong>barátokat</strong>. A három érték eltérhet, és az eltérés gyakran többet mond az átlagnál."
  ],
  skalak: {
    total: { hi: "Összességében számíthatónak érzed a környezetedet.", mid: "Vegyes kép: van, akire számíthatsz, és van, akire kevésbé.", lo: "Összességében kevés támogatást érzékelsz magad körül." },
    SO: { hi: "Van egy ember, akire különösen számíthatsz.", mid: "Részben érzed, hogy van egy közeli ember melletted.", lo: "Most nem érzed, hogy lenne egy kitüntetett közeli ember." },
    FA: { hi: "A családodra számíthatsz.", mid: "A családi támogatás vegyes.", lo: "A családodra most kevéssé számíthatsz." },
    FR: { hi: "A barátaidra számíthatsz.", mid: "A baráti támogatás vegyes.", lo: "A barátaidra most kevéssé számíthatsz." }
  },
  gyoker: [
    "Az észlelt támogatás részben a tényleges kapcsolatokból, részben abból épül, hogyan olvasod mások jelzéseit. Egy kutatási áttekintés szerint a támogatás forrásai életszakaszonként változnak: gyerekkorban a szülők, felnőttkorban inkább a társ, utána a család és a barátok számítanak többet.",
    "A válaszod függhet attól is, hogy kihez fordultál utoljára, és hogyan fogadták. Egy rossz tapasztalat a többi forrásra is rávetülhet."
  ],
  mindennap: [
    "Ahol a támogatást elérhetőnek érzed, könnyebb nehéz napon segítséget kérni, és az is könnyebb, hogy a terhet ne egyedül vidd. Ahol nem, ott a nehézség gyakran csendben marad, és ez tovább növeli a távolságot."
  ],
  fennmarad: "Aki úgy érzi, nem számíthat másokra, kevesebbet kér, a környezete kevesebbet tud a helyzetéről, így ritkábban érkezik segítség, és ez megerősíti az eredeti benyomást. A kör egy kicsi, konkrét kéréssel törhető meg.",
  lepesek: [
    "<strong>Térkép.</strong> Írd fel, ki tartozik a három forrásba, és kinek mit tudnál elmondani: örömöt, gondot, döntési helyzetet.",
    "<strong>Egy kicsi kérés.</strong> Kérj meg valakit egy apró dologra, amiben szívesen segít, és figyeld meg, mi történik.",
    "<strong>Kétirányúság.</strong> Gondold végig, kinek vagy te támasza, mert a támogatás kapcsolatban él.",
    "<strong>Összevetés.</strong> Nézd meg az eredményt az UCLA-3-mal együtt: a támogatás és a magányosság összefügghet, de nem ugyanaz."
  ],
  kerdesek: [
    "Kire gondolnál először, ha holnap nehéz napod lenne, és mit kérnél tőle?",
    "Melyik forrásból hiányzik a legtöbb, és mit jelent számodra ez a hiány?",
    "Ki az, akinek az utóbbi időben te nyújtottál támogatást?"
  ],
  megjegyzes: "Az MSPSS-hez nem használunk sávhatárt: az eredeti közleményből nem tudtam ellenőrizni. A szöveg a lehetséges tartomány harmadait használja tájékozódásra."
};

})(readings);
