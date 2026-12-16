import {readings} from './reading-index.mjs'
/* Mélyelemzés: alvas.html — SCI, Epworth, BAS-2 */
(function(D){

D.sci = {
  jo: "hi",
  cim: "Az alvásod mélyebben",
  bevezeto: [
    "Az álmatlanság (inszomnia) nem csak a kevés alvás: az a helyzet, amikor <strong>van lehetőséged aludni, mégsem megy</strong>, legalább heti három éjszakán, hónapokon át, és ez napközben is érződik.",
    "Az alvás minősége szinte minden más eredményt befolyásol: a jóllétet, a stresszt, a figyelmet, az érzelemszabályozást. Rossz alvás mellett a többi teszt is rosszabbnak látszhat."
  ],
  skalak: {
    total: { cut: [16, 25], hi: "Jó alvás: gyorsan elalszol, keveset vagy ébren, és napközben sem érzed a hiányát.", mid: "Közepes alvásproblémák: nem minden éjszaka, vagy nem zavarnak nagyon napközben.", lo: "Valószínű álmatlanság: a válaszaid az inszomnia mintáját mutatják." }
  },
  gyoker: [
    "Az álmatlanságot rendszerint egy stresszes időszak indítja el, és a kialakuló szokások tartják fenn: korai lefekvés, sok idő ébren az ágyban, napközbeni szunyókálás, esti képernyő, koffein.",
    "A szorongás (GAD-7), a lehangoltság (PHQ-9) és a kronotípussal (MEQ) ütköző napirend gyakran együtt jár vele."
  ],
  mindennap: [
    "Rossz alvás után nehezebb a koncentráció, rövidebb a türelem, erősebb az édesség- és koffeinvágy, és a stresszes helyzetek nagyobbnak tűnnek."
  ],
  fennmarad: "Minél jobban akarsz aludni, annál nehezebb: az elalvás körüli aggodalom ébren tart, az ágy pedig az ébrenléttel társul. A kört az alvás „erőltetésének” elengedése és a következetes napirend töri meg.",
  lepesek: [
    "<strong>Rögzített kelési idő</strong>, hétvégén is. Ez a belső óra legerősebb beállítója.",
    "<strong>20 perc szabály.</strong> Ha nem alszol el, kelj fel, csinálj valami nyugodtat félhomályban, és csak álmosan feküdj vissza.",
    "<strong>Az ágy csak alvásra.</strong> Telefon, munka, sorozat máshol.",
    "<strong>Ha 16 vagy alatta</strong>, és hónapok óta tart, kérdezd meg háziorvosodat a kognitív viselkedésterápiáról álmatlanságra (CBT-I): ez hatékonyabb és tartósabb, mint az altató."
  ],
  kerdesek: [
    "Mi jár a fejedben, amikor nem tudsz elaludni?",
    "Mikor kelsz hétköznap és hétvégén? Mekkora a különbség?",
    "Mi az utolsó, amit lefekvés előtt csinálsz?"
  ],
  megjegyzes: "Az SCI szűrő; a 16 pontos határ a szerzők által javasolt, a klinikai diagnózishoz orvosi vizsgálat kell."
};

D.ess = {
  jo: "lo",
  cim: "A nappali álmosság mélyebben",
  bevezeto: [
    "Az Epworth-skála az elalvási hajlamot méri, nem a fáradtságot. A magas érték azt jelzi, hogy a szervezeted napközben is alvást „követel”, mert éjjel nem kap eleget vagy nem elég jó minőségűt.",
    "Leggyakoribb okai: kevés alvás, alvási apnoe, egyes gyógyszerek, és ritkábban más alvászavarok (pl. narkolepszia)."
  ],
  skalak: {
    total: { cut: [10, 16], hi: "Súlyos nappali álmosság: orvosi kivizsgálás javasolt.", mid: "Enyhe vagy közepes nappali álmosság.", lo: "A nappali álmosságod a normál tartományban van." }
  },
  gyoker: [
    "Ha horkolsz, ha a partnered légzéskimaradást észlel, ha száraz szájjal vagy fejfájással ébredsz, gondolj alvási apnoéra: ez gyakori, és jól kezelhető.",
    "Ha keveset alszol (a munka vagy a késői lefekvés miatt), az álmosság a legegyszerűbben az alvásidő növelésével javul."
  ],
  mindennap: [
    "Nappali álmosságnál a koncentráció hullámzik, a délután különösen nehéz, és veszélyes lehet a vezetés vagy a gépkezelés."
  ],
  fennmarad: "Az álmosságot sokan koffeinnel és akaraterővel kompenzálják; ez elfedi a jelzést, de az okot nem szünteti meg.",
  lepesek: [
    "<strong>Alvásnapló.</strong> Egy hétig írd fel, mikor fekszel, mikor kelsz, mennyit alszol szerinted.",
    "<strong>Plusz 30 perc.</strong> Két hétig feküdj le fél órával korábban, és nézd meg, változik-e az álmosság.",
    "<strong>Horkolás?</strong> Kérdezd meg a partneredet; ha igen, beszélj orvossal.",
    "<strong>Vezetés.</strong> Ha álmos vagy, ne vezess; 16 vagy afölött mindenképp kérj orvosi kivizsgálást."
  ],
  kerdesek: [
    "Hány órát alszol átlagosan egy éjszaka?",
    "Horkolsz? Mondta már valaki, hogy alvás közben kihagy a légzésed?",
    "Mikor a legrosszabb az álmosság napközben?"
  ],
  megjegyzes: "Az Epworth-skála szűrő; a 10 pontos határ a nemzetközi gyakorlatban használt érték."
};

D.bas = {
  jo: "hi",
  cim: "A testképed mélyebben",
  bevezeto: [
    "A pozitív testkép nem azt jelenti, hogy tökéletesnek látod a tested, hanem hogy <strong>elfogadod, tiszteled és gondoskodsz róla</strong>, a hibáival együtt. A kutatások szerint ez független attól, mennyire felel meg a tested az aktuális ideálnak.",
    "A BAS-2 nemtől függetlenül használható: férfiaknál a testkép gyakran izmosság, erő és teljesítmény körül forog."
  ],
  skalak: {
    total: { cut: [2.99, 4], hi: "Elfogadó, értékelő testkép.", mid: "Vegyes testkép: helyzetfüggően elfogadó vagy kritikus.", lo: "Kritikus testkép: most inkább a hibák kerülnek előtérbe." }
  },
  gyoker: [
    "A testképet a korai megjegyzések (család, kortársak), a média és a közösségi média összehasonlításai, és a teljesítményhez kötött önértékelés formálják.",
    "A kritikus testkép gyakran a szélesebb önkritika része: érdemes az RSES (önértékelés) és az SCS-SF (önegyüttérzés) eredményeivel együtt nézni."
  ],
  mindennap: [
    "Kritikus testképnél gyakori a tükör kerülése vagy túl gyakori ellenőrzése, az összehasonlítás, és az, hogy a mozgás inkább büntetés, mint öröm."
  ],
  fennmarad: "Az összehasonlítás (különösen a közösségi médiában) folyamatosan új hiányokat mutat. A kört a figyelem áthelyezése töri meg: a kinézetről a funkcióra és az érzésre.",
  lepesek: [
    "<strong>Funkció-lista.</strong> Írd le, mi mindenre képes ma a tested (séta, ölelés, munka, sport).",
    "<strong>Média-diéta.</strong> Egy hétre kövesd ki azokat a fiókokat, amelyek után rosszabbul érzed magad.",
    "<strong>Mozgás örömből.</strong> Válassz olyan mozgást, ami jólesik, nem azt, ami „kellene”.",
    "<strong>Ha a testtel való elégedetlenség evéssel, kontrollal vagy kerüléssel jár</strong>, beszélj róla szakemberrel."
  ],
  kerdesek: [
    "Mit szeretsz a testedben, ha a kinézetet félreteszed?",
    "Mikor érzed magad a legjobban a bőrödben?",
    "Kinek a hangja szól, amikor kritizálod a tested?"
  ],
  megjegyzes: "A BAS-2 sávjai tájékozódók; magyar normaérték nincs."
};

})(readings);

/* Mélyelemzés: munka.html — UWES-9, Grit-S, SAPS */
(function(D){

D.uwes = {
  jo: "hi",
  cim: "A munkahelyi bevonódásod mélyebben",
  bevezeto: [
    "A munkahelyi bevonódás a kiégés pozitív ellentéte: <strong>lendület</strong> (energia, kitartás), <strong>elkötelezettség</strong> (lelkesedés, büszkeség, értelem) és <strong>elmélyülés</strong> (flow, az idő elszaladása).",
    "A Job Demands–Resources modell szerint a bevonódást az erőforrások (kontroll, támogatás, fejlődés, visszajelzés) táplálják, a kiégést a tartós terhelés. A kettő egyszerre is jelen lehet."
  ],
  skalak: {
    total: { cut: [2.88, 4.67], hi: "Magas bevonódás: a munkád energiát ad.", mid: "Átlagos bevonódás.", lo: "Alacsony bevonódás: a munkád most kevés energiát ad." },
    VI: { cut: [2.88, 4.67], hi: "Erős lendület munka közben.", mid: "Közepes lendület.", lo: "Kevés lendület: a munka fáraszt." },
    DE: { cut: [2.88, 4.67], hi: "Erős elkötelezettség és büszkeség.", mid: "Közepes elkötelezettség.", lo: "Kevés lelkesedés és értelem a munkában." },
    AB: { cut: [2.88, 4.67], hi: "Gyakori elmélyülés, flow.", mid: "Időnkénti elmélyülés.", lo: "Ritka elmélyülés." }
  },
  gyoker: [
    "A bevonódás leggyakoribb forrásai: autonómia (te döntesz a munkádról), fejlődési lehetőség, értelmes feladat, jó kapcsolatok és elismerés.",
    "Vállalkozóknál a bevonódás gyakran magas, de könnyen átbillen túlhajszoltságba, ha nincs határ."
  ],
  mindennap: [
    "Magas bevonódásnál a munka nem teher, hanem forrás; alacsonynál a nap a vége felé tart, és a munka kívül marad az identitáson."
  ],
  fennmarad: "A bevonódás önerősítő: aki elmélyül, jobb eredményt ér el, ami több erőforrást és elismerést hoz. Visszafelé is igaz: a kiürült munka kevesebb visszajelzést ad.",
  lepesek: [
    "<strong>Energia-napló.</strong> Egy hétig jelöld a feladataidnál: tölt vagy merít?",
    "<strong>Munkaformálás (job crafting).</strong> Tegyél egy kicsit többet abból, ami tölt, és szervezz ki vagy csökkents valamit abból, ami merít.",
    "<strong>Flow-blokk.</strong> Naponta egy 60–90 perces, megszakítás nélküli munkablokk.",
    "<strong>Összevetés.</strong> Nézd meg együtt a CBI munkához kötött alskálájával."
  ],
  kerdesek: [
    "Melyik feladatod közben szalad el leginkább az idő?",
    "Mire vagy a legbüszkébb a munkádban az elmúlt hónapból?",
    "Mi venné el a legjobban a kedvedet, ha holnap mindennap ezt kellene csinálnod?"
  ],
  megjegyzes: "Az UWES-9 sávjai a kézikönyv tájékozódó határai (nem magyar mintán)."
};

D.grit = {
  jo: "hi",
  cim: "A kitartásod mélyebben",
  bevezeto: [
    "A grit két dolog: az <strong>érdeklődés állandósága</strong> (ugyanaz a cél hónapokon, éveken át) és az <strong>erőfeszítés kitartása</strong> (akadályok ellenére is végigviszed).",
    "A grit népszerű fogalom, de a kutatások szerint kevesebbet magyaráz a sikerből, mint amit a könyvek állítanak, és nagyrészt átfed a lelkiismeretességgel. Inkább önismereti tükörnek jó, mint jóslatnak."
  ],
  skalak: {
    total: { cut: [2.99, 4], hi: "Magas kitartás a hosszú távú célok mellett.", mid: "Közepes kitartás.", lo: "A céljaid gyakran váltják egymást, vagy hamar elfogy az erőfeszítés." },
    CI: { cut: [2.99, 4], hi: "Stabil érdeklődés: hosszú távon ugyanaz foglalkoztat.", mid: "Közepesen stabil érdeklődés.", lo: "Gyakran váltó érdeklődés: az új ötletek könnyen elvisznek." },
    PE: { cut: [2.99, 4], hi: "Erős erőfeszítés-kitartás.", mid: "Közepes erőfeszítés-kitartás.", lo: "Az erőfeszítés hamar elfogy." }
  },
  gyoker: [
    "A váltó érdeklődés gyakran a kezdés izgalmából táplálkozik: az új projekt jutalmazóbb, mint a régi befejezése. Ha ez gyerekkor óta jellemző, a figyelmi működés (ASRS) is szerepet játszhat.",
    "Az erőfeszítés kitartását erősíti az értelmes cél (MLQ), a külső struktúra és a megküzdésbe vetett bizalom (GSE)."
  ],
  mindennap: [
    "Alacsony érdeklődés-állandóságnál sok félbehagyott projekt halmozódik fel; alacsony erőfeszítés-kitartásnál a nehéz szakaszban fogy el a lendület."
  ],
  fennmarad: "A félbehagyott projektek csökkentik a megküzdésbe vetett bizalmat, ami még kevesebb kitartást eredményez. A kört a kicsi, valóban befejezett projektek törik meg.",
  lepesek: [
    "<strong>Ötlet-parkoló.</strong> Az új ötleteket írd fel, de csak egy lezárt projekt után válassz közülük.",
    "<strong>Egy fő cél.</strong> Nevezz meg egyetlen célt a következő 90 napra, és minden héten tegyél érte egy lépést.",
    "<strong>Külső struktúra.</strong> Határidő, elszámolási társ, nyilvános vállalás.",
    "<strong>Tudatos elengedés.</strong> Ha egy célt elengedsz, döntsd el tudatosan, ne csak sodródj el tőle."
  ],
  kerdesek: [
    "Melyik az a cél, amit évek óta követsz?",
    "Mi szokott történni, mielőtt félbehagysz egy projektet?",
    "Melyik célod érdemli meg leginkább a kitartást?"
  ],
  megjegyzes: "A Grit-S sávjai tájékozódók; a grit és a lelkiismeretesség (Big Five C) erősen átfed."
};

D.saps = {
  cim: "A perfekcionizmusod mélyebben",
  bevezeto: [
    "A perfekcionizmus két oldala független: a <strong>magas mérce</strong> önmagában inkább hajtóerő, a <strong>diszkrepancia</strong> (a soha-nem-elég érzés) viszont a kutatásokban következetesen stresszel, halogatással, lehangoltsággal és kiégéssel jár együtt.",
    "Ezért a cél nem a mérce lejjebb engedése, hanem a mércéhez való viszony megváltoztatása: elég jó, ha elég jó."
  ],
  skalak: {
    S: { cut: [12, 20], hi: "Magas mérce önmagaddal szemben.", mid: "Közepes mérce.", lo: "Rugalmas, nem kiemelkedő mérce." },
    D: { jo: "lo", cut: [10, 16], hi: "Erős soha-nem-elég érzés.", mid: "Időnkénti elégedetlenség.", lo: "Ritka elégedetlenség a saját teljesítményeddel." }
  },
  gyoker: [
    "A megterhelő perfekcionizmus gyakran feltételes elfogadásból nő ki: a szeretet és az elismerés a teljesítményhez kötődött. A YSQ <em>Könyörtelen mércék</em> sémája és az SMI <em>Követelő szülő</em> módja ennek lenyomata.",
    "Teljesítményorientált környezet (vállalkozás, verseny, közösségi média) tovább erősíti."
  ],
  mindennap: [
    "Megterhelő perfekcionizmusnál gyakori a halogatás (ha nem tudom tökéletesen, el sem kezdem), a túlkészülés, a delegálás nehézsége és a siker utáni üresség."
  ],
  fennmarad: "A tökéletes eredmény ritkán jön, így a soha-nem-elég érzés folyamatosan megerősítést kap. A siker sem oldja: a mérce rögtön feljebb lép.",
  lepesek: [
    "<strong>Kész-kritérium előre.</strong> Mielőtt nekiállsz, írd le, mikor lesz elég jó.",
    "<strong>Szándékos 90%.</strong> Egy kis tétű feladatnál állj meg 90%-on, és figyeld meg a következményeket.",
    "<strong>Időkeret.</strong> Minden feladatnak legyen előre rögzített ideje; ha lejár, leadod.",
    "<strong>Önegyüttérzés.</strong> Kudarc után a barát-teszt: mit mondanál egy barátodnak?"
  ],
  kerdesek: [
    "Mi történne, ha valamit csak 80%-ra csinálnál meg?",
    "Kinek a mércéjének akarsz megfelelni?",
    "Mikor voltál utoljára igazán elégedett valamivel, amit csináltál?"
  ],
  megjegyzes: "A SAPS profilhatárai (mérce ≥ 20, diszkrepancia ≥ 16) tájékozódók."
};

})(readings);

/* Mélyelemzés: havi.html — havi állapotfelmérés */
(function(D){

D.pulse = {
  cim: "A havi állapotkép mélyebben",
  bevezeto: [
    "A havi felmérés öt rövid, validált mérőt fűz össze: jóllét (WHO-5), stressz (PSS-4), kimerültség (Koppenhágai kiégés-kérdőív, személyes alskála), magányosság (UCLA-3) és alvás (SCI rövid változat).",
    "Egyetlen mérésnél többet ér az irány: a változás hónapos léptékű, ezért 2–3 egymást követő mérés mutatja meg igazán, merre tartasz."
  ],
  skalak: {
    who5: { jo: "hi", cut: [48, 72], hi: "Jó közérzet.", mid: "Közepes jóllét.", lo: "Gyenge jóllét; 28 vagy alatta érdemes a PHQ-9-et is kitölteni." },
    pss4: { jo: "lo", cut: [5, 10], hi: "Magas észlelt stressz.", mid: "Közepes stressz.", lo: "Alacsony stressz." },
    cbiP: { jo: "lo", cut: [49, 75], hi: "Erős kimerültség.", mid: "Közepes kimerültség.", lo: "Alacsony kimerültség." },
    ucla: { jo: "lo", cut: [3, 6], hi: "Gyakori magányosság.", mid: "Alkalmi magányosság.", lo: "Ritka magányosság." },
    sleep: { jo: "hi", cut: [3, 6], hi: "Jó alvás.", mid: "Közepes alvás.", lo: "Gyakori alvásprobléma." }
  },
  gyoker: [
    "Az öt mutató erősen összefügg: a rossz alvás rontja a jóllétet és növeli a stresszt, a tartós stressz kimerít, a kimerültség visszahúzódáshoz és magányossághoz vezethet. Ezért gyakran egyetlen terület javítása a többit is húzza."
  ],
  mindennap: [
    "Ha egy hónapban több mutató is romlik, gyakran egy konkrét változás áll a háttérben: több munka, betegség, kevesebb alvás, kapcsolati feszültség. Érdemes a mérés mellé egy mondatot jegyzetelni arról, mi történt abban a hónapban."
  ],
  fennmarad: "A rossz hónapok önmagukban természetesek. Akkor érdemes beavatkozni, ha ugyanaz a mutató két-három hónapon át ugyanabba az irányba megy.",
  lepesek: [
    "<strong>Egy terület egyszerre.</strong> Válaszd a legrosszabb mutatót, és a következő hónapban csak azzal foglalkozz.",
    "<strong>Alvás először.</strong> Ha az alvás gyenge, sokszor az a legjobb belépési pont.",
    "<strong>Jegyzet.</strong> A kitöltés után írj egy mondatot arról, mi határozta meg a hónapot.",
    "<strong>Naptár.</strong> Állíts be havi emlékeztetőt, hogy nagyjából ugyanakkor töltsd ki."
  ],
  kerdesek: [
    "Mi határozta meg leginkább ezt a hónapot?",
    "Melyik mutató változását vártad, és melyik lepett meg?",
    "Mi az egy dolog, amin a következő hónapban változtatnál?"
  ],
  megjegyzes: "A havi felmérés rövidített mérőket használ; a részletes kép a teljes tesztekben van (a mutató nevére kattintva)."
};

})(readings);

/* Mélyelemzés: eroforras.html — SWLS, LOT-R, GQ-6, BPNSFS */
(function(D){

D.swls = {
  jo: "hi",
  cim: "Az élettel való elégedettséged mélyebben",
  bevezeto: [
    "Az élettel való elégedettség a jóllét <strong>kognitív</strong> oldala: nem egy pillanatnyi érzés, hanem egy mérlegelés arról, mennyire felel meg az életed a saját mércédnek.",
    "Viszonylag stabil, de nem rögzített: nagy életesemények (párkapcsolat, munkanélküliség, költözés) tartósan is elmozdíthatják."
  ],
  skalak: {
    total: { cut: [19, 26], hi: "Elégedett vagy az életed összképével.", mid: "Vegyes összkép: bizonyos területek rendben, mások nem.", lo: "Most elégedetlen vagy az életed összképével." }
  },
  gyoker: [
    "Az elégedettség legerősebb előrejelzői a kapcsolatok minősége, az egészség, az anyagi biztonság érzése, és az, hogy az életed mennyire összhangban van az értékeiddel.",
    "A nagy különbség a jelen és a vágyott élet között gyakran nem a jelen rosszaságából, hanem a mérce emelkedéséből fakad."
  ],
  mindennap: [
    "Alacsony elégedettségnél a figyelem gyakran a hiányokra szűkül, és nehezebb élvezni azt, ami megvan."
  ],
  fennmarad: "Az összehasonlítás (mások életével vagy egy elképzelt ideállal) fenntartja az elégedetlenséget; a saját értékek szerinti apró lépések csökkentik.",
  lepesek: [
    "<strong>Területek szerint.</strong> Értékeld 1–10-ig a fő életterületeidet (munka, kapcsolat, egészség, anyagiak, szabadidő), és válassz egyet.",
    "<strong>Értékek.</strong> A PVQ-21 megmutatja, mi fontos neked; nézd meg, melyik kap kevés helyet.",
    "<strong>Hála.</strong> A GQ-6 gyakorlatai a meglévőre irányítják a figyelmet."
  ],
  kerdesek: [
    "Melyik életterület húzza le leginkább az összképet?",
    "Mit változtatnál, ha újrakezdhetnéd?",
    "Mi az, amivel elégedett vagy, de ritkán gondolsz rá?"
  ],
  megjegyzes: "A sávok a szerző által javasolt értelmezési tartományok."
};

D.lotr = {
  jo: "hi",
  cim: "Az optimizmusod mélyebben",
  bevezeto: [
    "A diszpozicionális optimizmus az az általános várakozás, hogy a jövőben inkább jó dolgok történnek. Nem a valóság tagadása: az optimisták a kutatások szerint aktívabban kezelik a problémákat, és ritkábban adják fel.",
    "Az optimizmus részben öröklött, részben tanult; a magyarázati stílus (hogyan értelmezed a rossz eseményeket) jól fejleszthető."
  ],
  skalak: {
    total: { cut: [13, 19], hi: "Optimista beállítódás.", mid: "Mérsékelt optimizmus.", lo: "Pesszimista beállítódás." }
  },
  gyoker: [
    "A pesszimizmus gyakran tapasztalatokból tanult óvatosság: kiszámíthatatlan környezet, ismétlődő csalódások. A YSQ <em>Negativizmus/pesszimizmus</em> sémája ennek mélyebb rétege.",
    "Tartós stressz és lehangoltság idején az optimizmus átmenetileg csökken."
  ],
  mindennap: [
    "Pesszimista beállítódásnál ritkábban vágsz bele új dolgokba, mert nem tűnik érdemesnek, és a nehézségek tartósabbnak és mindenre kiterjedőnek látszanak."
  ],
  fennmarad: "Ha nem próbálkozol, nincs alkalom megtapasztalni, hogy a dolgok jól is alakulhatnak; ez megerősíti a pesszimista várakozást.",
  lepesek: [
    "<strong>A legjobb lehetséges én:</strong> írd le, milyen lesz az életed öt év múlva, ha minden jól alakul.",
    "<strong>Magyarázati stílus:</strong> rossz esemény után kérdezd meg, tényleg tartós-e, mindenre kiterjed-e, csak rajtad múlik-e.",
    "<strong>Jó hírek naplója:</strong> egy hétig jegyezd fel, mi alakult jobban a vártnál."
  ],
  kerdesek: [
    "Mire számítasz a következő évben?",
    "Mi volt az utolsó helyzet, ami jobban alakult, mint vártad?",
    "Kitől tanultad, hogy a rosszra kell készülni?"
  ],
  megjegyzes: "A LOT-R sávjai tájékozódó határok."
};

D.gq6 = {
  jo: "hi",
  cim: "A hála mélyebben",
  bevezeto: [
    "A hála beállítódásként azt jelenti, hogy gyakran, erősen és sok irányba érzel hálát. A kutatások szerint a hála csökkenti az irigységet és az összehasonlítást, és erősíti a kapcsolatokat.",
    "A hála a legjobban dokumentáltan fejleszthető pozitív érzelmek egyike."
  ],
  skalak: {
    total: { cut: [35, 39], hi: "Erős hála-beállítódás.", mid: "Közepes hála-beállítódás.", lo: "Ritkábban megélt hála." }
  },
  gyoker: [
    "Terhelés és stressz idején a figyelem a problémákra szűkül, és a hála háttérbe szorul. Ez természetes működés, nem jellemhiba."
  ],
  mindennap: [
    "A hála gyakoribb megélése több kezdeményezéssel a kapcsolatokban és kevesebb „mindig csak a rosszat látom” érzéssel jár."
  ],
  fennmarad: "Ami nem tudatosul, az nem tölt fel: a hála-gyakorlatok épp a tudatosításon keresztül hatnak.",
  lepesek: [
    "<strong>Három jó dolog</strong> este, és hogy miért történtek.",
    "<strong>Hálalevél</strong> valakinek, akinek sosem köszönted meg rendesen.",
    "<strong>Heti ritmus:</strong> heti 1–2 alkalom hatékonyabb, mint a napi kötelező lista."
  ],
  kerdesek: [
    "Kinek vagy hálás, de még sosem mondtad el neki?",
    "Mi volt ma jó, amit könnyű lenne észre sem venni?",
    "Milyen nehézségért vagy utólag hálás?"
  ],
  megjegyzes: "A GQ-6 tájékozódó értékei egy amerikai felnőtt minta eloszlásán alapulnak."
};

D.bpns = {
  cim: "Az alapszükségleteid mélyebben",
  bevezeto: [
    "Az önmeghatározás-elmélet szerint az autonómia, a kapcsolódás és a kompetencia egyetemes lelki alapszükségletek: ha kielégülnek, a motiváció belülről jön és a jóllét nő; ha frusztrálódnak, kimerültség, védekezés és kompenzáló viselkedés jelenik meg.",
    "A kielégülés és a frusztráció külön mérendő: valaki egyszerre érezheti, hogy van szabadsága, és hogy sok mindenre kényszerítik."
  ],
  skalak: {
    AS: { jo: "hi", cut: [2.5, 4], hi: "Erős autonómia-élmény.", mid: "Közepes autonómia.", lo: "Kevés szabadság és választás." },
    AF: { jo: "lo", cut: [2.5, 3.5], hi: "Erős kényszerítettség-érzés.", mid: "Időnkénti kényszerítettség.", lo: "Ritka kényszerítettség." },
    RS: { jo: "hi", cut: [2.5, 4], hi: "Erős kapcsolódás.", mid: "Közepes kapcsolódás.", lo: "Kevés megtartó kapcsolódás." },
    RF: { jo: "lo", cut: [2.5, 3.5], hi: "Erős kirekesztettség- vagy elutasítottság-érzés.", mid: "Időnkénti kapcsolati frusztráció.", lo: "Ritka kapcsolati frusztráció." },
    CS: { jo: "hi", cut: [2.5, 4], hi: "Erős kompetencia-élmény.", mid: "Közepes kompetencia.", lo: "Kevés kompetencia-élmény." },
    CF: { jo: "lo", cut: [2.5, 3.5], hi: "Erős kudarc- és kételyérzés.", mid: "Időnkénti kompetencia-frusztráció.", lo: "Ritka kompetencia-frusztráció." }
  },
  gyoker: [
    "Az autonómiát a kontrolláló környezet (túl sok kötelesség, mikromenedzsment, mások elvárásai) frusztrálja; a kapcsolódást az elutasítás és a felszínes kapcsolatok; a kompetenciát a túl nehéz vagy visszajelzés nélküli feladatok.",
    "Vállalkozóknál az autonómia gyakran magas, a kapcsolódás viszont könnyen háttérbe szorul."
  ],
  mindennap: [
    "Frusztrált autonómiánál a napok kötelességek láncolatának tűnnek; frusztrált kapcsolódásnál a társaságban is magányos vagy; frusztrált kompetenciánál a hibák a saját értékedről szóló ítéletté válnak."
  ],
  fennmarad: "A frusztrált szükséglet kompenzációt hív elő (több kontroll, több munka, visszahúzódás), ami gyakran tovább frusztrálja ugyanazt a szükségletet.",
  lepesek: [
    "<strong>Autonómia:</strong> egy kötelességet alakíts választássá vagy hagyj el.",
    "<strong>Kapcsolódás:</strong> egy mélyebb beszélgetés hetente valakivel, aki fontos.",
    "<strong>Kompetencia:</strong> kicsi, befejezhető, visszajelzett feladatok.",
    "<strong>Mérlegelés:</strong> a leginkább frusztrált szükséglettel kezdj."
  ],
  kerdesek: [
    "Mit csinálsz most azért, mert muszáj, és mit azért, mert fontos?",
    "Kivel érzed magad igazán kapcsolódva?",
    "Mi az, amiben mostanában ügyesnek érezted magad?"
  ],
  megjegyzes: "A BPNSFS sávjai tájékozódók; a kielégülés és a frusztráció külön értelmezendő."
};

})(readings);

/* Mélyelemzés: szokasok.html — AUDIT, SAS-SV, BSCS */
(function(D){

D.audit = {
  jo: "lo",
  cim: "Az alkoholhoz való viszonyod mélyebben",
  bevezeto: [
    "Az AUDIT három területet vizsgál: a <strong>fogyasztás</strong> mennyiségét és gyakoriságát, a <strong>kontroll elvesztésének</strong> jeleit, és az ivás <strong>következményeit</strong>. A három együtt adja a kockázati zónát.",
    "A kockázat folytonos: nincs teljesen biztonságos mennyiség, de a magasabb zónákban a kockázat meredeken nő."
  ],
  skalak: {
    total: { cut: [7, 16], hi: "Ártalmas fogyasztás vagy lehetséges függőség: orvosi segítség javasolt.", mid: "Kockázatos fogyasztás: a tudatos csökkentés most a leghatékonyabb.", lo: "Alacsony kockázat." },
    C: { cut: [3, 8], hi: "Magas fogyasztás.", mid: "Közepes fogyasztás.", lo: "Alacsony fogyasztás." },
    D: { cut: [0, 4], hi: "A kontroll elvesztésének erős jelei.", mid: "A kontroll elvesztésének egyes jelei.", lo: "Nincsenek kontrollvesztési jelek." },
    H: { cut: [0, 6], hi: "Jelentős következmények.", mid: "Egyes következmények.", lo: "Nincsenek jelentős következmények." }
  },
  gyoker: [
    "Az ivás gyakran funkciót tölt be: stresszoldás, alvássegítés, társas oldódás, unalom elleni szer. Ha egy funkciót csak az alkohol tölt be, a szokás megerősödik.",
    "Tartós stressz, szorongás, lehangoltság és rossz alvás idején a kockázatos ivás gyakoribb."
  ],
  mindennap: [
    "A kockázatos ivás gyakran észrevétlen: másnapi fáradtság, rosszabb alvás, rövidebb türelem, és az, hogy egyre több alkalom „megérdemel” egy italt."
  ],
  fennmarad: "Az alkohol rövid távon oldja a feszültséget, ezért megerősödik; hosszabb távon viszont növeli a szorongást és rontja az alvást, ami újabb ivásra ad okot.",
  lepesek: [
    "<strong>Ivásnapló.</strong> Egy hétig jegyezd fel, mikor, mennyit és miért ittál.",
    "<strong>Alkoholmentes napok.</strong> Legalább két nap egy héten.",
    "<strong>Funkciócsere.</strong> Ha az ital stresszoldó vagy altató, keress arra a helyzetre más megoldást.",
    "<strong>16 felett</strong> beszélj háziorvossal; ha naponta sokat iszol, ne hagyd abba hirtelen, egyedül."
  ],
  kerdesek: [
    "Mi az a helyzet, amikor a leginkább kívánod az italt?",
    "Mit adna neked egy hónap alkohol nélkül?",
    "Mondta már valaki, hogy aggódik az ivásod miatt?"
  ],
  megjegyzes: "Az AUDIT a WHO szűrője; a zónák nem diagnózisok."
};

D.sas = {
  jo: "lo",
  cim: "A telefonhasználatod mélyebben",
  bevezeto: [
    "A problémás telefonhasználat nem a képernyőidővel azonos: azt jelenti, hogy a használat <strong>a mindennapokat zavarja</strong>, és nehéz nélküle lenni. Sok, de kontrollált használat még nem probléma.",
    "Az alkalmazások a változó jutalmazás elvére épülnek (sosem tudod, mi vár), ami a leginkább szokásképző minta."
  ],
  skalak: {
    total: { cut: [21, 31], hi: "Problémás telefonhasználat.", mid: "Mérsékelt kötődés a telefonhoz.", lo: "Kontrollált telefonhasználat." }
  },
  gyoker: [
    "A telefon gyakran érzelemszabályozó eszköz: unalom, feszültség vagy magány idején nyúlunk érte. Az ilyen használat a legnehezebben kontrollálható.",
    "Figyelmi nehézségek (ASRS) és szorongás (GAD-7) mellett gyakoribb."
  ],
  mindennap: [
    "Problémás használatnál szétforgácsolódik a figyelem, csúszik az elalvás, és a beszélgetések felszínesebbek lesznek."
  ],
  fennmarad: "Minden ellenőrzés kis jutalmat ad (új üzenet, új tartalom), ami megerősíti a következő ellenőrzést, akkor is, ha a legtöbb alkalom üres.",
  lepesek: [
    "<strong>Fizikai távolság</strong> munka és alvás közben.",
    "<strong>Értesítések</strong> kikapcsolása mindenhol, ami nem emberi üzenet.",
    "<strong>Szürke képernyő</strong> és a kísértő alkalmazások a második oldalon.",
    "<strong>Mit pótol?</strong> Figyeld meg, milyen érzés előzi meg a telefonért nyúlást."
  ],
  kerdesek: [
    "Mi az első és az utolsó, amit naponta csinálsz?",
    "Milyen érzés előzi meg, hogy a telefonért nyúlsz?",
    "Mit csinálnál azzal az idővel, amit most a telefonon töltesz?"
  ],
  megjegyzes: "A SAS-SV határai (31 és 33) a szerzők által közölt értékek."
};

D.bscs = {
  jo: "hi",
  cim: "Az önkontrollod mélyebben",
  bevezeto: [
    "Az önkontroll a pillanatnyi késztetés felülírása egy hosszabb távú cél kedvéért. A kutatások szerint a magas önkontrollú emberek nem több akaraterőt használnak, hanem jobb szokásaik vannak, és ritkábban kerülnek kísértő helyzetbe.",
    "Ezért az önkontroll leghatékonyabb fejlesztése nem az erőlködés, hanem a környezet és a szokások tervezése."
  ],
  skalak: {
    total: { cut: [2.67, 3.67], hi: "Erős önkontroll.", mid: "Közepes önkontroll.", lo: "Gyengébb önkontroll." }
  },
  gyoker: [
    "Az önkontrollt átmenetileg gyengíti a fáradtság, az alváshiány, a stressz és az éhség. Tartósan alacsonyabb lehet figyelmi nehézség (ASRS) vagy erős impulzivitás (DERS impulzuskontroll) mellett."
  ],
  mindennap: [
    "Gyengébb önkontrollnál a rövid távú késztetések (telefon, nassolás, halogatás, költekezés) gyakrabban győznek, ami utólag bűntudatot és önkritikát hoz."
  ],
  fennmarad: "Az önkritika nem javítja, hanem rontja az önkontrollt: a bűntudat feszültséget kelt, amit újabb késztetés old. Az önegyüttérzés megtöri a kört (SCS-SF).",
  lepesek: [
    "<strong>Ha–akkor terv</strong> a leggyakoribb kísértő helyzetre.",
    "<strong>Súrlódás:</strong> a nem kívánt viselkedés legyen nehezebb, a kívánt könnyebb.",
    "<strong>Alapok:</strong> alvás, étkezés, stressz rendben tartása.",
    "<strong>Önegyüttérzés</strong> megcsúszás után, újrakezdés másnap."
  ],
  kerdesek: [
    "Melyik helyzetben győz leggyakrabban a pillanat?",
    "Mit tehetnél nehezebbé magad számára?",
    "Mit mondasz magadnak, amikor megcsúszol?"
  ],
  megjegyzes: "A BSCS sávjai a skála harmadai szerint, tájékozódásra."
};

D.wfc = {
  jo: "lo",
  cim: "A munka és a magánélet ütközése mélyebben",
  bevezeto: [
    "A skála két irányt különít el: a <strong>munka → család</strong> irányt (a munka beleszól az otthoni életbe) és a <strong>család → munka</strong> irányt (az otthoni élet beleszól a munkába). Ez a két irány külön kérdés, külön okokkal.",
    "A kutatásokban a két irány ugyanahhoz a területhez kapcsolódó következményeket jósolja jobban: a munka → család konfliktus inkább a munkához, a család → munka konfliktus inkább a családhoz kötődő kimeneteket."
  ],
  skalak: {
    WIF: { hi: "A munka gyakran beleszól az otthoni életedbe.", mid: "A munka időnként beleszól az otthoni életedbe.", lo: "A munka ritkán szól bele az otthoni életedbe." },
    FIW: { hi: "Az otthoni élet gyakran beleszól a munkádba.", mid: "Az otthoni élet időnként beleszól a munkádba.", lo: "Az otthoni élet ritkán szól bele a munkádba." }
  },
  gyoker: [
    "A munka → család konfliktus gyakori forrása a hosszú munkaidő, a kiszámíthatatlan beosztás és a munka feszültsége. A család → munka konfliktus inkább az otthoni teendők (gyerek, gondozás, háztartás) és a kevés külső támogatás mellett nő.",
    "A konfliktus nem a munka vagy a család hibája: két, egyszerre megjelenő elvárás ütközése."
  ],
  mindennap: [
    "A konfliktus hónapok alatt fáradtságba, bűntudatba és a kapcsolatok elhanyagolásába fordulhat. A kutatások a feszültség és a konfliktus között kétirányú, de kicsi kapcsolatot találtak: a fáradtabb ember több ütközést is él meg."
  ],
  fennmarad: "Ami fenntartja: a határok elmosódása (munka otthon, otthoni ügyek a munkában), a nem kimondott elvárások és az, hogy senki nem tudja, mi fér még bele. Gyakran már egy közös szabály (például nincs üzenet este) is segít.",
  lepesek: [
    "<strong>Idősáv-térkép.</strong> Írd fel egy tipikus hét idősávjait, és jelöld, hol ütközik a két terület.",
    "<strong>Egy határ.</strong> Válassz egyet (például a munkahelyi üzenetek esti ideje), és egy hétig tartsd.",
    "<strong>Kimondás.</strong> Mondd el a munkahelyeden vagy otthon, melyik elvárással nem tudsz egyszerre megbirkózni.",
    "<strong>Összevetés.</strong> Nézd meg az eredményt a CBI-vel és az UWES-sel együtt: a konfliktus a fáradtsághoz és a bevonódáshoz is kapcsolódhat."
  ],
  kerdesek: [
    "Melyik esti vagy hétvégi teendő szorul ki leggyakrabban a munka miatt, és melyik munkahelyi a család miatt?",
    "Melyik irányú ütközés nehezebb számodra, és miért?",
    "Mit adnál fel szívesebben: egy munkahelyi feladatot vagy egy otthonit?"
  ],
  megjegyzes: "A skálához nem használunk sávhatárt: az eredeti közleményből nem tudtam ellenőrizni. A Carlson-féle skálának publikált magyar validációja van (Ádám és Konkoly Thege, 2017); ez a kérdőív más eszköz."
};

})(readings);
