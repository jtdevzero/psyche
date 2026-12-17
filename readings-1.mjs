import {readings} from './reading-index.mjs'
/* Mélyelemzés: sis-ses.html — SIS/SES (kettős kontroll) */
(function(D){

D.sisses = {
  cim: "A gázpedálod és a fékjeid mélyebben",
  bevezeto: [
    "A kettős kontroll modell (Bancroft és Janssen) szerint a szexuális izgalmat két egymástól független rendszer szabályozza: egy <strong>gázpedál</strong> (szexuális izgalmi rendszer, SES), amely a szexuálisan releváns ingerekre reagál, és két <strong>fék</strong> (szexuális gátló rendszer). Az <strong>SIS1</strong> a teljesítménytől való félelemhez kötött fék („mi lesz, ha nem működik?”), az <strong>SIS2</strong> a következményektől való félelemhez kötött fék (lebukás, fájdalom, terhesség, fertőzés, normák megsértése).",
    "Mindenkiben van gázpedál és fék is, csak eltérő érzékenységgel. Egyik konfiguráció sem „jó” vagy „rossz”: a nagyon érzékeny gázpedál és a gyenge fék kockázatvállaló szexuális viselkedéshez, az erős fékek szexuális nehézségekhez (izgalmi, erekciós, vágyzavar) kapcsolódhatnak. Emily Nagoski közismert összefoglalója szerint a legtöbb szexuális nehézség nem a gáz hiánya, hanem a <strong>túl erős fék</strong>."
  ],
  profil: function(r, lv){
    var out = [];
    if (lv.sis1 === 'hi' && lv.ses !== 'hi') out.push("<strong>Erős teljesítményfék, nem különösebben érzékeny gázpedál:</strong> ez a konfiguráció a leggyakrabban jár együtt izgalmi és erekciós nehézségekkel, főleg stresszes időszakokban vagy új partner mellett. Itt a legtöbbet a teljesítménynyomás csökkentése hozza.");
    if (lv.ses === 'hi' && lv.sis2 === 'lo') out.push("<strong>Érzékeny gázpedál, gyenge következmény-fék:</strong> könnyen izgalomba jössz, és a lehetséges következmények kevéssé fékeznek. Ez spontaneitást ad, de a kockázatvállalást is növelheti; érdemes tudatosan figyelni a biztonságra.");
    if (lv.ses === 'lo' && lv.sis1 === 'lo' && lv.sis2 === 'lo') out.push("<strong>Kevéssé érzékeny gáz és fékek:</strong> a szexuális rendszered általában nyugodt; az izgalomhoz erősebb, célzottabb ingerek kellenek.");
    return out;
  },
  skalak: {
    ses: { hi: "Érzékeny a <strong>gázpedálod</strong>: sokféle inger (látvány, érintés, fantázia, illat, helyzet) könnyen kivált izgalmat.", mid: "A gázpedálod közepesen érzékeny: a megfelelő helyzetben és ingerekkel könnyen izgalomba jössz.", lo: "A gázpedálod kevéssé érzékeny: az izgalomhoz erősebb, célzottabb ingerekre és megfelelő kontextusra van szükség. Ez nem probléma, csak tudatosabb figyelmet igényel arra, mi kapcsol be.", tipLo: "Írd le, mi kapcsolja be az izgalmadat: helyzetek, érzékszervi ingerek, gondolatok, a partner viselkedése. A gázpedál erősítése a kontextus tudatos megteremtésével kezdődik." },
    sis1: { jo: "lo", hi: "Erős a <strong>teljesítményfék</strong>: az aggodalom, hogy „mi lesz, ha nem működik” (erekció, orgazmus, partner elégedettsége), könnyen kioltja az izgalmat. Ez a fék a teljesítményszorongás biológiai oldala.", mid: "A teljesítményfék közepes: időnként, főleg stresszben, a „működik-e” aggodalom fékez.", lo: "A teljesítményfék gyenge: a teljesítménnyel kapcsolatos aggodalom ritkán oltja ki az izgalmat.", tipHi: "Csökkentsd a teljesítmény-fókuszt: érzéki fókusz gyakorlatok, a közösülés „levétele az asztalról” egy időre, figyelem az érzetekre a cél helyett." },
    sis2: { hi: "Erős a <strong>következmény-fék</strong>: a lehetséges negatív következmények (lebukás, fájdalom, terhesség, fertőzés, normák) erősen gátolják az izgalmat. Ez védelem, de ha túl erős, biztonságos helyzetben is fékezhet.", mid: "A következmény-fék közepes: a kockázatok figyelembevétele fontos, de nem bénít meg.", lo: "A következmény-fék gyenge: a lehetséges következmények kevéssé gátolják az izgalmadat. Ez spontaneitást ad, de érdemes tudatosan figyelni a biztonságra.", tipHi: "Teremts olyan kontextust, ahol a fékek okai valóban rendezve vannak (biztonság, védekezés, zavartalan idő, bizalom); így a fék is elengedhet." }
  },
  gyoker: [
    "A gázpedál és a fékek érzékenysége részben veleszületett (temperamentum, biológiai érzékenység), részben tanult. A szexualitásról szóló korai üzenetek (szégyen, veszély, bűn), a negatív vagy traumatikus tapasztalatok, és a teljesítményközpontú kultúra mind erősíthetik a fékeket.",
    "A kontextus is számít: a stressz, a fáradtság, a kapcsolati feszültség, a testkép, a környezet biztonsága pillanatnyilag is erősíti vagy gyengíti a fékeket."
  ],
  mindennap: [
    "A kettős kontroll magyarázza, miért működik ugyanaz a szexuális helyzet egyszer jól, máskor nem: a gáz és a fék aránya a kontextustól függően változik. Egy stresszes hét után a fék erősebb, egy nyaraláson gyengébb.",
    "Párban a két ember gázpedálja és fékjei eltérnek: ami az egyiket bekapcsolja, a másikat fékezheti. A közös feladat egy olyan kontextus megteremtése, amely mindkettőtöknek kedvez."
  ],
  lepesek: [
    "<strong>Gázpedál-lista.</strong> Mi kapcsolja be az izgalmadat? Helyzetek, ingerek, hangulat, partner viselkedése.",
    "<strong>Fék-lista.</strong> Mi oltja ki? Stressz, aggodalom, fáradtság, testkép, zavaró környezet, feszültség.",
    "<strong>A fékek csökkentése először.</strong> A legtöbb embernél ez hozza a legnagyobb változást: biztonság, nyugalom, nyomás nélküli helyzet.",
    "<strong>Kontextus megteremtése.</strong> Beszéljétek meg a partnereddel mindkettőtök gázpedálját és fékjeit.",
    "<strong>Szakember.</strong> Ha a fékek nagyon erősek és szenvedést okoznak, a szexuálterápia vagy a traumatudatos terápia segíthet."
  ],
  kerdesek: [
    "Mi az, ami a leggyorsabban kioltja az izgalmadat?",
    "Milyen helyzetben érezted a legszabadabbnak magad szexuálisan – mi volt akkor más?",
    "Hogyan beszélnél a partnereddel a gázpedálodról és a fékjeidről?"
  ]
};

})(readings);

/* Mélyelemzés: nyelvek.html — Szeretetnyelvek, Bocsánatkérési nyelvek, Imágó */
(function(D){

var LOVE = {
  A: { hi: "Az <strong>elismerő szavak</strong> fontosak számodra: a kimondott szeretet, a dicséret, a megerősítés („büszke vagyok rád”, „jó, hogy vagy”) mélyen érint. A bántó szavak ezért nálad különösen erősen hatnak.", mid: "Az elismerő szavak jólesnek, de nem ez az elsődleges csatornád.", lo: "Az elismerő szavak kevésbé fontosak számodra; a szeretetet inkább tettekben, időben vagy érintésben éled meg.", tipHi: "Mondd ki a partnerednek, hogy a szavak neked sokat jelentenek – sokan azt hiszik, a tettek beszélnek helyettük." },
  B: { hi: "A <strong>minőségi idő</strong> a fő csatornád: osztatlan figyelem, közös élmény, beszélgetés telefon nélkül. Ha a másik jelen van, de figyelme máshol jár, az nálad hiányként csapódik le.", mid: "A közös idő fontos, de nem kizárólagos csatorna.", lo: "A közös idő kevésbé központi számodra a szeretet megélésében.", tipHi: "Kérj konkrét, védett közös időt (heti egy este, napi 15 perc beszélgetés), ahelyett hogy általánosságban hiányolnád." },
  C: { hi: "Az <strong>ajándék</strong> nálad a figyelem kézzelfogható jele: nem az értéke számít, hanem az, hogy a másik gondolt rád. Egy elfelejtett évforduló ezért mélyen fájhat.", mid: "Az ajándékok jólesnek, de nem ezek a fő jelek.", lo: "Az ajándékok kevésbé jelentenek számodra szeretetet; más csatornák fontosabbak.", tipHi: "Magyarázd el, hogy nem az ár, hanem a figyelem számít – ez sok félreértést megelőz." },
  D: { hi: "A <strong>szolgálat</strong>, vagyis a tettek a fő csatornád: ha a másik leveszi a terhet a válladról, segít, gondoskodik, az nálad szeretetként érkezik. A kimondott ígéret tett nélkül viszont üresnek hat.", mid: "A segítő tettek fontosak, de más csatornák is ugyanannyit jelentenek.", lo: "A szolgálat kevésbé a szeretet jele számodra.", tipHi: "Mondd ki konkrétan, melyik segítség jelentené a legtöbbet – a másik gyakran nem tudja kitalálni." },
  E: { hi: "A <strong>fizikai érintés</strong> a fő csatornád: ölelés, kézfogás, közelség – ezek nálad közvetlenül biztonságot és szeretetet jelentenek. Az érintés hiánya gyorsan távolságként hat.", mid: "Az érintés fontos, de nem kizárólagos csatorna.", lo: "A fizikai érintés kevésbé központi a szeretet megélésében számodra.", tipHi: "Különítsd el a nem szexuális érintés igényét a szexualitástól; sok párnál ez fontos félreértés forrása." }
};

D.love = {
  cim: "A szeretetnyelveid mélyebben",
  bevezeto: [
    "Chapman modellje szerint az emberek különböző csatornákon <strong>adják és fogadják</strong> a szeretetet: elismerő szavakkal, minőségi idővel, ajándékkal, szolgálattal és fizikai érintéssel. A gyakori probléma nem a szeretet hiánya, hanem a „fordítás”: mindketten szeretnek, de a saját nyelvükön, és a másik ezt nem érzékeli szeretetként.",
    "Fontos tudni, hogy a modell <strong>népszerű, de tudományosan vitatott</strong>: a kutatások nem igazolják, hogy az embereknek egyetlen „elsődleges nyelvük” lenne, vagy hogy a nyelvek egyezése boldogabb kapcsolatot jósolna. Hasznos viszont beszélgetésindítóként: segít kimondani, mitől érzed magad szeretve, és rákérdezni, a másik mitől."
  ],
  skalak: LOVE,
  gyoker: [
    "Hogy mi jelent számodra szeretetet, gyakran a gyerekkorban dől el: vagy abból, amit kaptál (és ezért ismerősként jelzi a szeretetet), vagy abból, ami hiányzott (és ezért különösen éhes vagy rá). Aki gyerekként ritkán hallott elismerést, felnőttként gyakran a szavakra érzékeny; akit ritkán öleltek meg, az érintésre.",
    "A család kultúrája is számít: egyes családokban a szeretet nyelve a gondoskodás és a munka, máshol a beszélgetés vagy a közös program."
  ],
  mindennap: [
    "Párkapcsolatban a leggyakoribb helyzet, hogy mindkét fél a saját nyelvén ad: az egyik takarít, főz, megold (szolgálat), a másik beszélgetést és figyelmet hiányol (minőségi idő). Mindketten úgy érzik, sokat adnak és keveset kapnak.",
    "A konfliktusban is a fő nyelv sérül a legjobban: akinek a szavak fontosak, azt a kritika, akinek az idő, azt a figyelmetlenség bántja a legjobban."
  ],
  lepesek: [
    "<strong>Beszéljétek meg.</strong> Töltse ki a partnered is, és nézzétek meg együtt, hol tér el a két profil.",
    "<strong>Mondd ki konkrétan.</strong> Ne „több figyelmet” kérj, hanem „heti egy este telefon nélkül”.",
    "<strong>Tanuld a másik nyelvét.</strong> Hetente egyszer tudatosan a partnered fő nyelvén fejezd ki a szeretetedet.",
    "<strong>Ne tegyél belőle elvárást.</strong> A nyelvek kiindulópontok, nem követelések: a cél a megértés, nem a pontozás.",
    "<strong>Vedd észre, amit már kapsz.</strong> Gyakran a másik a saját nyelvén már most is ad – csak nem ismered fel."
  ],
  kerdesek: [
    "Mitől érezted magad igazán szeretve gyerekként?",
    "Milyen csatornán adod te a szeretetet – ugyanazon, amelyiken kapni szeretnéd?",
    "Mit adhat a partnered, amit eddig nem vettél észre szeretetként?"
  ]
};

D.apo = {
  cim: "A bocsánatkérési nyelveid mélyebben",
  bevezeto: [
    "Chapman és Thomas modellje szerint egy bocsánatkérés öt elemből állhat: a <strong>sajnálat kifejezéséből</strong> („sajnálom, hogy fájdalmat okoztam”), a <strong>felelősség vállalásából</strong> („hibáztam”), a <strong>jóvátételből</strong> („mit tehetek, hogy rendbe hozzam?”), az <strong>őszinte megbánásból és változtatási szándékból</strong> („nem akarom, hogy ez újra megtörténjen”), és a <strong>bocsánat kéréséből</strong> („megbocsátasz?”).",
    "A profil azt mutatja, melyik elem nélkül <strong>nem érzed hitelesnek</strong> a bocsánatkérést. A kutatások (pl. Lewicki és mtsai.) szerint az elemek közül a felelősségvállalás és a jóvátételi ajánlat különösen erősen hat, de egyéni különbségek valóban vannak – ezért érdemes tudni, neked mi kell, és a partnerednek mi."
  ],
  skalak: {
    R: { hi: "Számodra a <strong>sajnálat kifejezése</strong> alapvető: látnod kell, hogy a másik érzi, mennyire megbántott.", mid: "A sajnálat kifejezése fontos, de önmagában nem elég.", lo: "A sajnálat kifejezése önmagában keveset jelent számodra; inkább tetteket vagy felelősségvállalást vársz." },
    A: { hi: "A <strong>felelősség vállalása</strong> nálad kulcs: a „sajnálom, ha megbántódtál” típusú mondat nem elég, hallanod kell, hogy „hibáztam”.", mid: "A felelősségvállalás fontos, de más elemekkel együtt.", lo: "A felelősség kimondása kevésbé fontos számodra, mint más elemek." },
    M: { hi: "A <strong>jóvátétel</strong> nálad a hitelesség próbája: a szavak után tettet vársz, ami helyrehozza a kárt.", mid: "A jóvátétel jólesik, de nem feltétel.", lo: "A jóvátétel kevésbé fontos számodra; inkább a szavak és a szándék számítanak." },
    P: { hi: "Az <strong>őszinte megbánás és változás</strong> fontos: nem a bocsánatkérés pillanata, hanem az számít, hogy legközelebb másképp legyen.", mid: "A változtatási szándék fontos, de más elemek is számítanak.", lo: "A változtatás ígérete kevésbé központi számodra." },
    F: { hi: "A <strong>bocsánat kérése</strong> fontos: a „megbocsátasz?” kérdés neked azt jelzi, hogy a másik elismeri a döntésed szabadságát.", mid: "A bocsánat kérése jólesik, de nem kulcselem.", lo: "A bocsánat explicit kérése kevésbé fontos számodra." }
  },
  gyoker: [
    "Hogy mi kell neked egy hiteles bocsánatkéréshez, gyakran attól függ, mit tapasztaltál gyerekként: kértek-e tőled bocsánatot a felnőttek, és ha igen, hogyan. Aki sok üres „bocsánat”-ot hallott változás nélkül, gyakran tetteket vagy változást vár. Aki soha nem hallotta, hogy egy felnőtt beismeri a hibáját, annak a felelősségvállalás lehet a legfontosabb.",
    "A személyiség és az értékek is befolyásolják: az igazságérzetre érzékenyebb emberek gyakran a jóvátételt, a kapcsolatorientáltak a sajnálatot és a megbánást tartják fontosnak."
  ],
  mindennap: [
    "Párkapcsolati konfliktusban gyakori, hogy az egyik fél bocsánatot kér, a másik pedig nem érzi hitelesnek – nem azért, mert a bocsánatkérés hazug, hanem mert más nyelven érkezik. Ez újabb sértettséghez vezet („már bocsánatot kértem, mit akarsz még?”).",
    "Érdemes tudni a saját bocsánatkérési stílusodat is: általában azon a nyelven kérünk bocsánatot, amelyiket mi magunk szeretnénk kapni."
  ],
  lepesek: [
    "<strong>Mondd el, mi kell.</strong> Egy nyugodt pillanatban mondd el a partnerednek, mi az, ami nélkül egy bocsánatkérés nem ér el hozzád.",
    "<strong>Kérdezd meg az övét.</strong> Ő mitől érzi hitelesnek? Lehet, hogy egészen mást vár.",
    "<strong>Teljes bocsánatkérés.</strong> Fontos konfliktusban használd mind az öt elemet: sajnálom – hibáztam – mit tehetek – legközelebb másképp – megbocsátasz?",
    "<strong>A „ha” kerülése.</strong> A „sajnálom, ha megbántódtál” szinte mindig rontja a helyzetet; a felelősség áthárítását jelzi.",
    "<strong>A megbocsátás külön folyamat.</strong> A bocsánatkérés után a megbocsátás időt igényelhet – ez nem a bocsánatkérés kudarca."
  ],
  kerdesek: [
    "Kértek-e tőled bocsánatot a szüleid – és hogyan?",
    "Milyen bocsánatkérés után tudtál igazán megbocsátani?",
    "Te hogyan szoktál bocsánatot kérni – és mit hagysz ki belőle?"
  ]
};

D.imago = {
  cim: "Az imágód mélyebben",
  bevezeto: [
    "Az Imágó-elmélet (Harville Hendrix) szerint a párválasztásban egy tudattalan belső kép, az <strong>imágó</strong> vezet: a gyerekkori gondozók pozitív és negatív vonásainak összegzése. Hendrix szerint gyakran olyan partnerhez vonzódunk, aki hasonlít a gondozóinkra – különösen azokban a vonásokban, amelyek fájdalmat okoztak –, mert a tudattalan esélyt keres arra, hogy a régi seb ezúttal begyógyuljon.",
    "Ez megmagyarázza, miért ismétlődnek a párkapcsolati minták, és miért érzi az ember a „kémiát” épp olyan partner mellett, aki a régi fájdalmat is aktiválja. Az elmélet szerint a kapcsolat konfliktusai nem véletlenek: pontosan ott keletkeznek, ahol a gyerekkori szükségletek kielégítetlenek maradtak – és ugyanitt van a gyógyulás lehetősége is. (Az Imágó-elmélet klinikai modell; empirikus alátámasztása korlátozott, de önismereti keretként sokaknak hasznos.)"
  ],
  profil: function(r){
    var x = r.x || {}, out = [];
    var clean = function(a){ return (a || []).map(function(t){ return String(t).split('—')[0].trim(); }).filter(Boolean); };
    var need = clean(x.need), wound = clean(x.wound), neg = clean(x.neg);
    if (need.length) out.push("<strong>A legerősebb kielégítetlen szükségleteid:</strong> " + need.join(', ') + ". Ezek azok, amelyekre a kapcsolataidban a legérzékenyebben reagálsz: ha a partner ezeket adja, mély biztonságot érzel; ha megvonja, a legerősebb fájdalom jelenik meg.");
    if (wound.length) out.push("<strong>A legerősebb gyerekkori sebeid a teszt szerint:</strong> " + wound.join(', ') + ". A párkapcsolati konfliktusok legforróbb pontjai gyakran ezekhez kapcsolódnak.");
    if (neg.length) out.push("<strong>A legmeghatározóbb negatív gondozói vonások:</strong> " + neg.join(', ') + ". Érdemes megnézni, a korábbi partnereidben megjelentek-e ezek a vonások – gyakran éppen ezek mögött érezted a legerősebb vonzalmat.");
    return out;
  },
  gyoker: [
    "Az imágó a gyerekkor első éveiben formálódik, abból, ahogyan a gondozók kielégítették (vagy nem elégítették ki) a gyerek alapvető szükségleteit: a biztonságot, az elfogadást, a meghallgatást, a közelséget, a vezetést. A gyerek megtanulja, mi a szeretet, és milyen a „szeretet hangulata” – akkor is, ha ebbe fájdalom is keveredett.",
    "A felnőtt partnerválasztásban ez a belső kép működik iránytűként: ami ismerős, az vonz. Hendrix szerint ez nem hiba, hanem a psziché gyógyulási kísérlete – a kérdés az, hogy a kapcsolat újra sebez-e, vagy tudatossá válik és gyógyít."
  ],
  mindennap: [
    "Az imágó a konfliktusokban látszik a legjobban: a partner egy apró viselkedése (késés, elhallgatás, kritika) aránytalanul erős reakciót vált ki, mert egy régi sebet érint. Ilyenkor nem csak a partnerre, hanem a régi gondozóra is reagálsz.",
    "A vonzalomban is megjelenik: a „kémia” gyakran éppen azokkal a partnerekkel a legerősebb, akik a gondozók negatív vonásait hordozzák. A biztonságos, de ismeretlen partner mellett ezzel szemben unalom vagy bizonytalanság jelentkezhet."
  ],
  fennmarad: "Mivel az imágó tudattalan, újra és újra hasonló partnereket választunk, és a régi dinamika újrajátszódik. Ha a konfliktusban mindketten védekezünk, a seb nem gyógyul, csak újra felszakad.",
  lepesek: [
    "<strong>Térképezd fel a mintát.</strong> Írd le a korábbi partnereid legfontosabb vonásait, és hasonlítsd össze a gondozóid vonásaival. Mi ismétlődik?",
    "<strong>Imágó-dialógus.</strong> A módszer három lépése: tükrözés („ha jól értem, azt mondod…”), validálás („érthető, hogy így érzed, mert…”), empátia („el tudom képzelni, hogy ez…”). Konfliktusban is használható.",
    "<strong>Kérés vád helyett.</strong> A frusztráció mögött mindig egy kívánság van. „Mindig elkésel” helyett: „azt szeretném, ha szólnál, ha késel”.",
    "<strong>A seb azonosítása konfliktusban.</strong> Kérdezd meg: hány évesnek érzem magam most? Kire emlékeztet ez a helyzet?",
    "<strong>Pár- vagy egyéni terápia.</strong> Az Imágó-párterápia kifejezetten erre épül; egyéni terápiában a gyerekkori sebek feldolgozása segít kevésbé ismételni a mintát."
  ],
  kerdesek: [
    "Miben hasonlítanak a korábbi partnereid a szüleidre?",
    "Melyik az a viselkedés, amire a partnerednél a legerősebben reagálsz – és kire emlékeztet?",
    "Mi az, amit gyerekként a legjobban szerettél volna megkapni?"
  ]
};

})(readings);

/* Mélyelemzés: szemelyiseg.html — Big Five (IPIP-NEO-60), VIA-72 */
(function(D){

D.bf = {
  cim: "A személyiségprofilod mélyebben",
  bevezeto: [
    "A Big Five (Ötfaktoros modell) a személyiségpszichológia legjobban kutatott modellje. Öt széles dimenzióban írja le, miben különböznek az emberek tartósan: <strong>Nyitottság</strong> (új élmények, ötletek, esztétika iránti érzékenység), <strong>Lelkiismeretesség</strong> (szervezettség, kitartás, önfegyelem), <strong>Extraverzió</strong> (társas energia, aktivitás, pozitív érzelmek), <strong>Barátságosság</strong> (együttműködés, empátia, bizalom) és <strong>Neuroticizmus</strong> (érzelmi érzékenység, hajlam a negatív érzelmekre).",
    "Egyik pólus sem „jó” vagy „rossz” önmagában: minden vonásnak megvannak az előnyei és a költségei, és az számít, hogy mennyire illik a profilod az életedhez, a munkádhoz, a kapcsolataidhoz. A vonások viszonylag stabilak, de nem változatlanok: az életkorral általában nő a lelkiismeretesség és a barátságosság, csökken a neuroticizmus, és a tudatos munka, a szerepek és a kapcsolatok is formálják őket."
  ],
  profil: function(r, lv){
    var out = [];
    if (lv.N === 'hi' && lv.C === 'hi') out.push("<strong>Magas neuroticizmus és magas lelkiismeretesség együtt:</strong> erős belső hajtás és erős szorongás. Ez gyakran perfekcionizmusban, túlvállalásban és kiégés-veszélyben jelenik meg: a szorongás „üzemanyag” a teljesítményhez, de drága. A legfontosabb itt a pihenés és a szorongás kezelése, nem a még több szervezés.");
    if (lv.N === 'hi' && lv.C === 'lo') out.push("<strong>Magas neuroticizmus és alacsony lelkiismeretesség együtt:</strong> az érzelmi hullámok könnyen elsodorják a terveket. Gyakori a halogatás és az impulzív megküzdés (evés, képernyő, költés), amit önvád követ. Itt a külső struktúra (napirend, határidők, társ) és az érzelemszabályozás együtt hoz változást.");
    if (lv.E === 'lo' && lv.N === 'hi') out.push("<strong>Alacsony extraverzió és magas neuroticizmus együtt:</strong> a nehéz érzelmek könnyen befelé fordulnak, és kevés külső forrás (társaság, aktivitás) ellensúlyozza őket. Érdemes tudatosan építeni néhány megbízható, alacsony ingerszintű kapcsolódási pontot.");
    if (lv.O === 'hi' && lv.C === 'lo') out.push("<strong>Magas nyitottság és alacsony lelkiismeretesség együtt:</strong> sok ötlet, kevés befejezés. A kreativitásod akkor válik eredménnyé, ha melléteszel egy egyszerű rendszert vagy egy rendszerezőbb társat.");
    if (lv.A === 'hi' && lv.E === 'lo') out.push("<strong>Magas barátságosság és alacsony extraverzió:</strong> mély, kevés kapcsolat, sok empátia – és nagy hajlam az alkalmazkodásra. Figyelj a saját határaidra.");
    if (lv.A === 'lo' && lv.C === 'hi') out.push("<strong>Alacsony barátságosság és magas lelkiismeretesség:</strong> hatékony, kritikus, eredményorientált működés. Munkában erős, a kapcsolatokban viszont érdemes tudatosan figyelni a melegségre és a dicséretre.");
    return out;
  },
  skalak: {
    O: { hi: "<strong>Magas nyitottság:</strong> kíváncsi, kreatív, ötletgazdag gondolkodás; érzékenység a művészetre, az újdonságra, az összetett gondolatokra. Szereted az elméleteket, a változatosságot és a szokatlan megoldásokat. A költség: nehéz lehet a rutin, a monotónia, és könnyen elkezdesz sok mindent.", mid: "<strong>Közepes nyitottság:</strong> nyitott vagy az újdonságra, de a bevált dolgokat is értékeled. Pragmatikusan választasz a kísérletezés és a stabilitás között.", lo: "<strong>Alacsony nyitottság:</strong> a megszokott, kipróbált, gyakorlatias dolgokat részesíted előnyben. Ez stabilitást, megbízhatóságot ad; a költség az lehet, hogy a változás és az új nézőpontok nehezebben fogadhatók be.", tipHi: "Építs a kreativitásodra, de párosítsd egy befejezési rendszerrel: egyszerre legfeljebb 2–3 projekt, és mindegyiknek legyen következő konkrét lépése." },
    C: { hi: "<strong>Magas lelkiismeretesség:</strong> szervezett, kitartó, megbízható; végigviszed, amit elkezdesz. Ez az egyik legerősebb előrejelzője a munkahelyi sikernek és az egészségnek. A költség: perfekcionizmus, merevség, nehézség a lazítással és a „elég jó” elfogadásával.", mid: "<strong>Közepes lelkiismeretesség:</strong> van struktúrád, de rugalmas vagy; a fontos dolgokat végigviszed, a kevésbé fontosakban lazább vagy.", lo: "<strong>Alacsony lelkiismeretesség:</strong> spontán, rugalmas, a pillanatban élő működés. A költség a halogatás, a befejezetlenség és a hosszú távú célok nehézsége. Ez nem lustaság: gyakran a struktúra hiánya vagy egy dopaminérzékeny, újdonságkereső idegrendszer áll mögötte.", tipLo: "Ne akaraterőre építs, hanem külső struktúrára: naptárblokkok, nyilvános határidők, közös munka (body doubling), apró, befejezhető lépések.", tipHi: "Tudatosan engedd meg az „elég jó” szintet a kevésbé fontos dolgokban, és ütemezz be pihenést úgy, mint egy feladatot." },
    E: { hi: "<strong>Magas extraverzió:</strong> a társaság, az aktivitás és az ingerek feltöltenek. Gyakran éled meg a pozitív érzelmeket, könnyen kapcsolódsz, szívesen vezetsz. A költség: nehéz lehet az egyedüllét, és a túl sok inger impulzivitáshoz vezethet.", mid: "<strong>Közepes extraverzió (ambivert):</strong> néha a társaság, néha a csend tölt fel. A helyzethez tudsz alkalmazkodni.", lo: "<strong>Alacsony extraverzió (introverzió):</strong> az egyedüllét és a csendes, mély kapcsolatok töltenek fel; a sok társaság fáraszt. Ez nem félénkség vagy szociális szorongás, hanem eltérő energiagazdálkodás.", tipLo: "Tervezd meg a feltöltődési időt a társas események után, és válaszd a kis létszámú, mély beszélgetéseket a nagy rendezvények helyett." },
    A: { hi: "<strong>Magas barátságosság:</strong> együttműködő, empatikus, segítőkész, bizalommal teli. A kapcsolatokban ez melegséget ad. A költség: nehéz nemet mondani, könnyen alkalmazkodsz a saját károdra, és a konfliktust kerülöd.", mid: "<strong>Közepes barátságosság:</strong> együttműködsz, de ki tudsz állni magadért is.", lo: "<strong>Alacsony barátságosság:</strong> kritikus, versengő, szkeptikus működés; nem fogadsz el dolgokat csak azért, mert mások mondják. Ez tárgyalásban, vezetésben erősség lehet; a kapcsolatokban viszont érdemes tudatosan figyelni a melegségre.", tipHi: "Gyakorold az asszertív nemet: a barátságosság nem jelenti azt, hogy a saját igényeid kevésbé fontosak.", tipLo: "Kapcsolatokban tudatosan mondd ki az elismerést és a hálát; a kritikus éleslátásod mellé így kerül melegség." },
    N: { jo: "lo", hi: "<strong>Magas neuroticizmus:</strong> erős érzelmi érzékenység; a stressz, a szorongás, a szomorúság, a düh gyorsabban és erősebben jelentkezik, és lassabban cseng le. Ez nem gyengeség, hanem egy érzékeny riasztórendszer – ugyanez az érzékenység teszi lehetővé a mély empátiát és az előrelátást. A költség a kimerülés és a hangulati hullámzás.", mid: "<strong>Közepes neuroticizmus:</strong> vannak érzelmi hullámok, de általában vissza tudsz térni az egyensúlyba. A stressz-tűrésed helyzetfüggő.", lo: "<strong>Alacsony neuroticizmus (érzelmi stabilitás):</strong> nyugodt, kiegyensúlyozott működés; a stressz nem söpör el. A ritka költség: a valós veszélyek alábecslése vagy mások érzelmi reakcióinak nehezebb megértése.", tipHi: "Az érzelemszabályozás tanulható: rendszeres alvás és mozgás, légzés, az érzelmek megnevezése, és a gondolatok vizsgálata (KVT). Ezek a neuroticizmust mérhetően csökkentik." }
  },
  gyoker: [
    "A személyiségvonások kb. 40–50%-ban örökletesek: a temperamentum (ingerérzékenység, aktivitás, érzelmi reaktivitás) már csecsemőkorban látszik. A többit a környezet formálja – a szülői stílus, a gyerekkori tapasztalatok, a kortársak, a kultúra, és később a felnőtt szerepek (munka, párkapcsolat, szülőség).",
    "Érdekes, hogy a testvérek közötti különbségeket a közös családi környezet kevéssé, az egyéni tapasztalatok (barátok, egyedi élmények, a családon belüli egyéni szerep) jobban magyarázzák. A neuroticizmus különösen érzékeny a korai stresszre és a traumára."
  ],
  mindennap: [
    "A profilod meghatározza, milyen munkakörnyezetben, milyen ritmusban és milyen kapcsolatokban érzed jól magad. A lelkiismeretesség a munkahelyi teljesítményt, a neuroticizmus a stresszérzékenységet, az extraverzió a társas energiát, a barátságosság a konfliktuskezelést, a nyitottság a változáshoz való viszonyt befolyásolja leginkább.",
    "Párkapcsolatban a legtöbb súrlódás a különbségekből fakad: az extravertált és az introvertált fél eltérő hétvégét képzel el, a lelkiismeretes és a spontán fél másképp tervez. A különbség nem hiba, hanem tárgyalni való."
  ],
  lepesek: [
    "<strong>Ismerd fel a vonásaid előnyeit és költségeit.</strong> Mindegyik vonásnál írd le, mikor segít és mikor akadályoz.",
    "<strong>Környezet a vonásokhoz.</strong> Ne a személyiségedet próbáld megváltoztatni elsősorban, hanem olyan környezetet és rendszert építs, ami a vonásaidhoz illik.",
    "<strong>Tudatos „vonáson kívüli” viselkedés.</strong> A vonások ellenére tudsz másképp viselkedni, ha valami fontos (pl. introvertáltként egy előadás). Ez kimerítőbb, ezért utána tölts fel.",
    "<strong>Neuroticizmus kezelése.</strong> Ha magas, ez a legfontosabb munkaterület: az érzelemszabályozás fejlesztése az élet szinte minden területén javít.",
    "<strong>Párban.</strong> Hasonlítsátok össze a profilotokat, és beszéljetek arról, hol vagytok különbözőek és hogyan egészítitek ki egymást."
  ],
  kerdesek: [
    "Melyik vonásod segít a legtöbbet a mostani életedben, és melyik akadályoz?",
    "Milyen környezetben, milyen ritmusban érzed magad a legjobban önmagad?",
    "Mit változtatnál, ha tudnád, hogy a vonásaid részben választhatók?"
  ]
};

var V = function(hi, lo){ return { jo: "hi", hi: hi, mid: hi, lo: lo }; };
/* Vc: mint V, de a fejezet saját háromosztású sávjával (cut: [alsó vége, felső eleje]); helyi beosztás, nem publikált határ */
var Vc = function(cut, hi, lo){ var r = V(hi, lo); r.cut = cut; return r; };
D.via = {
  cim: "A karaktererősségeid mélyebben",
  bevezeto: [
    "A VIA a pozitív pszichológia karaktererősség-modellje (Peterson és Seligman): 24 erősség, hat erény (bölcsesség, bátorság, emberiesség, igazságosság, mértékletesség, transzcendencia) köré rendezve. A teszt nem képességet mér, hanem azt, <strong>mennyire jellemzőek rád</strong> ezek a tulajdonságok: melyek azok, amelyeket természetesen, energiát adóan használsz.",
    "A legerősebb 3–7 erősséget <strong>szignatúra-erősségeknek</strong> nevezik: ezek tükrözik a leginkább, ki vagy. A kutatások szerint a szignatúra-erősségek új módokon való, tudatos használata mérhetően növeli a jóllétet és csökkenti a depressziós tüneteket. A legalacsonyabb erősségek nem „gyengeségek”: egyszerűen kevésbé természetesek számodra, és a jóllét szempontjából fontosabb az erősségekre építeni, mint a gyengeségeket javítgatni."
  ],
  mutat: { top: 5, bottom: 3 },
  skalak: {
    creativity: Vc([7, 12], "Új ötletek, szokatlan megoldások – a kreativitás nálad természetes erőforrás. Akkor vagy a legjobb, ha alkothatsz, kísérletezhetsz, nem csak végrehajtasz.", "A kreativitás kevésbé a te tereped; a bevált megoldásokat részesíted előnyben."),
    curiosity: Vc([7, 12], "Erős kíváncsiság: minden új élmény, kérdés, terület vonz. Ez a tanulás és a kapcsolódás motorja.", "A kíváncsiság kevésbé hajt; inkább a már ismert dolgok elmélyítését választod."),
    judgment: V("Kritikus gondolkodás: mérlegelsz, több oldalról nézed a dolgokat, nem hozol elhamarkodott ítéletet.", "Kevésbé jellemző rád a hosszas mérlegelés; inkább intuitívan vagy gyorsan döntesz."),
    learning: V("A tanulás szeretete: új tudás, készségek elsajátítása önmagában örömet okoz.", "A strukturált tanulás kevésbé motivál; inkább a gyakorlatban, tapasztalatból tanulsz."),
    perspective: V("Bölcsesség és perspektíva: mások tanácsért fordulnak hozzád, mert látod a nagy képet.", "A tágabb perspektíva és a tanácsadói szerep kevésbé a te erősséged."),
    bravery: Vc([7, 12], "Bátorság: kiállsz a meggyőződésed mellett akkor is, ha az kényelmetlen vagy kockázatos.", "A bátorság kevésbé természetes számodra; a kockázatos kiállás nehezebb."),
    perseverance: V("Kitartás: végigviszed, amit elkezdtél, akadályok ellenére is.", "A kitartás kevésbé természetes; könnyebben elkezdesz, mint befejezel. Ilyenkor a külső struktúra segít."),
    honesty: V("Őszinteség és hitelesség: igaz vagy magadhoz és másokhoz, nem játszol szerepet.", "Az őszinteség mint kiemelt érték kevésbé hangsúlyos; a diplomatikus alkalmazkodás néha fontosabb számodra."),
    zest: V("Lelkesedés és életerő: energiával, élvezettel veted bele magad a dolgokba.", "A lelkesedés kevésbé jellemző; az energiád jelenleg alacsonyabb vagy visszafogottabb. Érdemes megnézni, a kimerültség vagy a hangulat áll-e mögötte."),
    love: V("Szeretet: a mély, kölcsönös kapcsolatok a legfontosabbak számodra, és könnyen adsz és kapsz szeretetet.", "A szoros érzelmi kapcsolódás kevésbé természetes erőforrás jelenleg."),
    kindness: V("Kedvesség: szívesen segítesz, gondoskodsz, jót teszel másokkal.", "A kedvesség mint aktív erősség kevésbé hangsúlyos; a figyelmed inkább máshol van."),
    social_iq: V("Szociális intelligencia: érzékeled mások érzéseit és motivációit, és ügyesen mozogsz társas helyzetekben.", "A társas helyzetek „olvasása” kevésbé természetes számodra."),
    teamwork: V("Csapatmunka: jól működsz csoportban, lojális és megbízható csapattag vagy.", "Inkább egyedül dolgozol hatékonyan; a csapatmunka kevésbé tölt fel."),
    fairness: V("Igazságosság: mindenkit egyenlően kezelsz, és érzékeny vagy az igazságtalanságra.", "Az igazságosság mint kiemelt érték kevésbé hangsúlyos; a helyzetet egyedileg mérlegeled."),
    leadership: V("Vezetés: tudsz csoportot szervezni, irányt mutatni, és jó kapcsolatot tartani a csapattal.", "A vezetői szerep kevésbé természetes számodra."),
    forgiveness: V("Megbocsátás: el tudod engedni a sérelmeket, és adsz második esélyt.", "A megbocsátás nehéz: a sérelmek sokáig veled maradnak. Ez sokszor a Büntető készenlét vagy a Bizalmatlanság sémával függ össze."),
    humility: V("Alázat: nem keresed a reflektorfényt, az eredményeid magukért beszélnek.", "Az alázat kevésbé jellemző; fontos számodra, hogy az eredményeidet lássák."),
    prudence: V("Óvatosság: körültekintően döntesz, kerülöd a felesleges kockázatot.", "Az óvatosság kevésbé jellemző; spontánabban, kockázatvállalóbban döntesz."),
    self_regulation: V("Önszabályozás: uralod az impulzusaidat, érzelmeidet és szokásaidat.", "Az önszabályozás kevésbé természetes erősség – ez a VIA-ban az egyik leggyakoribb alacsony erősség. Külső struktúra és apró, befejezhető lépések segítenek."),
    beauty: V("A szépség és kiválóság értékelése: mélyen megérint a természet, a művészet, a kiváló teljesítmény.", "A szépség és kiválóság csodálata kevésbé meghatározó élmény számodra."),
    gratitude: Vc([6, 11], "Hála: észreveszed és értékeled a jó dolgokat, és kifejezed a köszönetedet.", "A hála kevésbé természetes; a figyelmed könnyebben megy a hiányokra. A hála gyakorolható, és erősen összefügg a jólléttel."),
    hope: V("Remény és optimizmus: a jövőben a lehetőséget látod, és dolgozol érte.", "A remény jelenleg kevésbé erős; a jövő bizonytalannak vagy nehéznek tűnhet. Ha ez tartós, érdemes figyelni a hangulatodra."),
    humor: V("Humor: könnyedséget hozol, megnevetteted az embereket, és a nehéz helyzetekben is meglátod a vicceset.", "A humor kevésbé jellemző eszközöd; komolyabban közelíted meg a dolgokat."),
    spirituality: V("Spiritualitás és értelemkeresés: van egy nagyobb keret vagy cél, amely értelmet ad az életednek.", "Az értelemkeresés vagy spiritualitás kevésbé hangsúlyos a mindennapjaidban.")
  },
  gyoker: [
    "A karaktererősségek részben temperamentumból, részben a családi és kulturális értékekből, részben az élettapasztalatokból alakulnak ki. Amit gyerekként díjaztak (kitartás, kedvesség, kreativitás), az gyakran megerősödik; amit nem vettek észre, az háttérben maradhat.",
    "Az erősségek kifejezése a környezettől is függ: egy munkahely vagy kapcsolat felerősítheti vagy elnémíthatja őket. Az alacsony erősség néha csak azt jelzi, hogy jelenleg nincs tere."
  ],
  mindennap: [
    "Ha a munkád és a kapcsolataid lehetővé teszik a szignatúra-erősségeid használatát, az energiát ad és értelmet hoz. Ha hosszú ideig olyan szerepben vagy, ami a legalacsonyabb erősségeidre épít, az kimerít.",
    "Párkapcsolatban az erősségek kiegészíthetik egymást – vagy súrlódást okozhatnak (pl. kíváncsiság vs. óvatosság). A partner erősségeinek tudatos elismerése az egyik legegyszerűbb kapcsolatjavító gyakorlat."
  ],
  lepesek: [
    "<strong>Szignatúra-erősség gyakorlat</strong> (Seligman, empirikusan vizsgált): egy hétig minden nap használd valamelyik top erősségedet egy új módon, és írd le, milyen volt.",
    "<strong>Munka-illesztés.</strong> Nézd meg, a munkádban hol használod a top erősségeidet, és hol lehetne többet (job crafting).",
    "<strong>Erősségekkel a nehézségek ellen.</strong> Egy problémánál kérdezd meg: hogyan tudnám a top erősségemmel megközelíteni?",
    "<strong>Ne a gyengeségeket javítgasd.</strong> Az alsó erősségeknél elég az „elég jó” szint, különösen ha valaki más kiegészít.",
    "<strong>Partneri gyakorlat.</strong> Mondd el a partnerednek, melyik erősségét látod és értékeled – és miért."
  ],
  kerdesek: [
    "Melyik top erősségedet használod a legkevésbé a mostani életedben?",
    "Mikor érezted magad igazán önmagadnak – melyik erősséged volt jelen?",
    "Melyik alacsony erősséged hiányzik a legjobban – és ki tudna ebben kiegészíteni?"
  ]
};

})(readings);

/* Mélyelemzés: kapcsolat.html — LAS-SF, Konfliktusmódok, Gottman-térkép, Fisher-temperamentum */
(function(D){

D.las = {
  cim: "A szeretetstílusod mélyebben",
  bevezeto: [
    "John Alan Lee szeretetstílus-elmélete (Hendrick és Hendrick mérőeszközével) hat módot különít el, ahogyan az emberek a romantikus szerelmet megélik: <strong>Eros</strong> (szenvedélyes, intenzív vonzalom), <strong>Ludus</strong> (játékos, könnyed, elköteleződést kerülő), <strong>Storge</strong> (barátságból növő, nyugodt), <strong>Pragma</strong> (gyakorlatias, tudatos párválasztás), <strong>Mania</strong> (birtokló, szorongó, függő) és <strong>Agape</strong> (önzetlen, önfeláldozó).",
    "A stílusok nem kizárólagosak: mindenki több stílus keverékét hordozza, és a keverék a kapcsolattól és az életszakasztól függően változhat. A kutatások szerint az Eros és az Agape a kapcsolati elégedettséggel, a Ludus és a Mania inkább a kapcsolati problémákkal jár együtt – de az illeszkedés is számít: két hasonló stílusú ember általában könnyebben érti egymást."
  ],
  skalak: {
    eros: { jo: "hi", cut: [2.99, 4], hi: "Erős az <strong>Eros</strong>: a szerelem nálad intenzív, testi-lelki vonzalom, gyors kötődés, a „ő az igazi” érzése. Ez sok örömöt ad; a kihívás akkor jön, amikor a kezdeti intenzitás alábbhagy.", mid: "Az Eros közepes: a szenvedély fontos, de nem az egyetlen alapja a kapcsolatnak.", lo: "Az Eros alacsony: a szerelmet kevésbé éled meg intenzív, azonnali vonzalomként. Ez lehet nyugodtabb stílus, de lehet a hosszú távú kiábrándultság vagy a kötődési elkerülés jele is." },
    ludus: { jo: "lo", cut: [2.99, 4], hi: "Erős a <strong>Ludus</strong>: a szerelmet játékként, élvezetként éled meg, kerülöd a túl erős elköteleződést, és szereted a szabadságot. A kutatások szerint ez a stílus gyakran a kötődési elkerüléssel függ össze.", mid: "A Ludus közepes: értékeled a könnyedséget és a játékosságot, de el tudsz kötelezni.", lo: "A Ludus alacsony: a szerelem nálad komoly ügy, nem játék.", tipHi: "Figyeld meg, mi történik benned, amikor egy kapcsolat elmélyül: kíváncsiság vagy a menekülés késztetése? A könnyedség érték, de lehet védekezés is." },
    storge: { jo: "hi", cut: [2.99, 4], hi: "Erős a <strong>Storge</strong>: a szerelem nálad barátságból, közös érdeklődésből, lassan növő bizalomból születik. Stabil, nyugodt, tartós stílus.", mid: "A Storge közepes: a barátság fontos része a szerelemnek számodra.", lo: "A Storge alacsony: a szerelmet kevésbé éled meg barátságként; a romantikus és a baráti kapcsolat nálad külön dolog." },
    pragma: { cut: [2.99, 4], hi: "Erős a <strong>Pragma</strong>: tudatosan, gyakorlati szempontok alapján választasz partnert (értékek, életcélok, család, anyagiak). Ez stabilitást ad; a kihívás a spontaneitás és a romantika helyének megtalálása.", mid: "A Pragma közepes: a gyakorlati szempontok számítanak, de nem csak azok.", lo: "A Pragma alacsony: a párválasztásban kevésbé figyelsz a gyakorlati illeszkedésre; a szív dönt." },
    mania: { jo: "lo", cut: [2.99, 4], hi: "Erős a <strong>Mania</strong>: a szerelem nálad szorongó, birtokló, hullámzó: erős féltékenység, a partner folyamatos megerősítésének igénye, a kapcsolat körüli gondolatok uralma. Ez a stílus a legszorosabban a kötődési szorongással és az elhagyatottság-sémával függ össze.", mid: "A Mania közepes: időnként megjelenik a féltékenység és a szorongás, főleg bizonytalan helyzetekben.", lo: "A Mania alacsony: a szerelem nálad nem jár erős szorongással vagy birtoklással.", tipHi: "Ha a szorongás elhatalmasodik, figyelj az önszabályozásra (légzés, mozgás, barátok), és kérj közvetlenül megnyugtatást a vádaskodás helyett. Érdemes kitölteni az ECR-R-t és a YSQ elhagyatottság sémáját is." },
    agape: { cut: [2.99, 4], hi: "Erős az <strong>Agape</strong>: önzetlenül adsz, a partner jólléte nálad előre kerül. Ez mély szeretetet tükröz; a kockázat az önfeláldozás és a kihasználhatóság.", mid: "Az Agape közepes: adsz, de figyelsz a saját igényeidre is.", lo: "Az Agape alacsony: a szerelemben a kölcsönösség fontos számodra; nem adsz feltétel nélkül.", tipHi: "Figyelj a kölcsönösségre: a szeretet nem csak adásból áll, hanem kapásból is." }
  },
  gyoker: [
    "A szeretetstílusokat a kötődési minta, a személyiség (pl. extraverzió, neuroticizmus), a korábbi kapcsolati tapasztalatok és a kulturális minták formálják. A Mania szorosan összefügg a szorongó kötődéssel, a Ludus az elkerülővel, a Storge és a Pragma a biztonságos, stabil működéssel.",
    "A stílus életszakaszonként is változhat: fiatalabb korban gyakoribb a Ludus és az Eros, később a Storge és a Pragma. Egy fájdalmas szakítás után felerősödhet a Ludus vagy a Mania."
  ],
  mindennap: [
    "A stílusok eltérése gyakori konfliktusforrás: az Eros-orientált fél romantikát és szenvedélyt vár, a Pragma-orientált fél stabilitást és tervezést; a Ludus-orientált szabadságot, a Mania-orientált biztonságot és jelenlétet.",
    "A stílus azt is befolyásolja, hogyan reagálsz a kapcsolat válságaira: van, aki harcol érte, van, aki elengedi, van, aki szorong."
  ],
  lepesek: [
    "<strong>Beszéljétek meg a stílusaitokat.</strong> Töltse ki a partnered is, és nézzétek meg, hol hasonlítotok és hol tértek el.",
    "<strong>A szenvedély ápolása.</strong> Hosszú kapcsolatban az Eros nem magától marad meg: új közös élmények, figyelem, játékosság táplálják.",
    "<strong>A szorongás kezelése.</strong> Magas Mania esetén az önszabályozás és a kötődési biztonság építése a legfontosabb.",
    "<strong>A kölcsönösség figyelése.</strong> Magas Agape esetén figyelj arra, hogy kapsz-e is.",
    "<strong>A stílus és a kötődés összekapcsolása.</strong> Nézd meg a szeretetstílusod mellett az ECR-R eredményedet is: a kettő együtt sokkal többet mond."
  ],
  kerdesek: [
    "Melyik stílus dominált a legfontosabb kapcsolataidban – és mindegyikben ugyanaz volt?",
    "Mi történik benned, amikor a kezdeti szenvedély alábbhagy?",
    "Milyen stílusú partnerrel érezted magad a legjobban?"
  ]
};

D.tki = {
  cim: "A konfliktuskezelési stílusod mélyebben",
  bevezeto: [
    "A Thomas–Kilmann-modell két dimenzió mentén írja le a konfliktuskezelést: mennyire <strong>érvényesíted a saját érdekeidet</strong> (asszertivitás), és mennyire <strong>veszed figyelembe a másikét</strong> (kooperativitás). Ebből öt mód adódik: <strong>versengő</strong> (én nyerek), <strong>alkalmazkodó</strong> (te nyersz), <strong>elkerülő</strong> (senki nem foglalkozik vele), <strong>kompromisszumkereső</strong> (mindketten engedünk), és <strong>együttműködő</strong> (közösen keresünk olyan megoldást, ami mindkettőnknek jó).",
    "Nincs „legjobb” mód: mindegyiknek megvan a helye. A versengés vészhelyzetben hasznos, az alkalmazkodás akkor, ha a kapcsolat fontosabb a témánál, az elkerülés, ha a téma jelentéktelen vagy a felek túl feszültek. A probléma akkor jelentkezik, ha egy mód <strong>automatikussá válik</strong>, és minden helyzetben azt használod – vagy ha egy módot egyáltalán nem tudsz elérni."
  ],
  skalak: {
    comp: { hi: "Erős a <strong>versengő</strong> mód: határozottan kiállsz az álláspontod mellett, és nem engedsz könnyen. Ez gyors döntést és világos határokat ad; a költség a kapcsolatok sérülése és az, hogy a másik nem érzi magát meghallgatva.", mid: "A versengő mód közepes: ki tudsz állni magadért, ha fontos.", lo: "A versengő mód alacsony: nehéz kiállni a saját érdekeidért, ha az konfliktussal jár.", tipHi: "Mielőtt érvelsz, foglald össze a másik álláspontját úgy, hogy ő is egyetértsen vele. Ez nem gyengeség, hanem a meggyőzés leggyorsabb útja.", tipLo: "Gyakorold az asszertív kiállást kis tétű helyzetekben: „ezt másképp látom, és ez fontos nekem”." },
    coll: { jo: "hi", hi: "Erős az <strong>együttműködő</strong> mód: szeretsz olyan megoldást keresni, ami mindkét félnek jó. Ez a legidőigényesebb, de hosszú távon a legjobb eredményt hozó mód.", mid: "Az együttműködő mód közepes: fontos témákban keresed a közös megoldást.", lo: "Az együttműködő mód alacsony: ritkán jutsz el a mindkét félnek jó megoldásig; gyakrabban egyik fél enged.", tipLo: "Egy konfliktusban kérdezd meg: mi a te igazi érdeked ebben, és mi az enyém? A pozíciók mögötti érdekek gyakran összeegyeztethetők." },
    compr: { hi: "Erős a <strong>kompromisszumkereső</strong> mód: gyorsan megtalálod a középutat, ahol mindkét fél enged. Ez praktikus, de néha olyan megoldáshoz vezet, ami egyikőtöknek sem igazán jó.", mid: "A kompromisszum közepesen jellemző rád.", lo: "Ritkán keresel középutat; inkább az egyik végletet választod." },
    avoid: { jo: "lo", hi: "Erős az <strong>elkerülő</strong> mód: hajlamos vagy kitérni a konfliktus elől, halogatni, témát váltani, csendben maradni. Ez rövid távon nyugalmat ad, hosszú távon viszont a problémák felhalmozódnak, és a feszültség később robban.", mid: "Az elkerülés közepes: bizonyos témáknál vagy embereknél kitérsz a konfliktus elől.", lo: "Ritkán kerülöd a konfliktust: inkább szembenézel vele.", tipHi: "Állíts fel egy „24 órás szabályt”: ha valami zavar, egy napon belül hozd szóba, akár csak egy mondattal." },
    acc: { hi: "Erős az <strong>alkalmazkodó</strong> mód: a kapcsolat kedvéért gyakran engedsz, a másik igényeit előre helyezed. Ez megőrzi a békét, de hosszú távon neheztelést és a saját igények elvesztését hozhatja.", mid: "Az alkalmazkodás közepes: ha a kapcsolat fontos, engedsz.", lo: "Ritkán alkalmazkodsz; nehezen engedsz, ha a te igényeidről van szó.", tipHi: "Figyeld meg, mikor enged a szád „igen”-t, miközben belül „nem”-et érzel. Ott kezdődik a munka." }
  },
  gyoker: [
    "A konfliktuskezelési stílus a családi mintákból tanulódik: hogyan vitatkoztak a szüleid (vagy kerülték a vitát), mi történt, ha gyerekként ellentmondtál. Egy kiszámíthatatlan, dühös szülő mellett gyakran az alkalmazkodás vagy az elkerülés lesz a túlélési stratégia; egy domináns családban a versengés.",
    "A személyiség is számít (a barátságosság az alkalmazkodással, az alacsony barátságosság a versengéssel jár együtt), és a sémák is: a Leigázottság az alkalmazkodással, a Bizalmatlanság a versengéssel, az Érzelmi Gátoltság az elkerüléssel függ össze."
  ],
  mindennap: [
    "Párkapcsolatban gyakori a „üldöző–visszahúzódó” dinamika: az egyik fél konfrontál (versengő), a másik kitér (elkerülő), ami az elsőt még erősebb konfrontációra készteti.",
    "A munkahelyen a konfliktusstílus a vezetői hatékonyságot, a csapat légkörét és a karriert is befolyásolja: aki mindig alkalmazkodik, ritkábban kap előléptetést; aki mindig versenyez, nehezebben épít csapatot."
  ],
  fennmarad: "Az automatikus stílus megerősítődik, mert rövid távon működik: az elkerülés nyugalmat, az alkalmazkodás békét, a versengés győzelmet hoz. A hosszú távú költségeket viszont nehéz összekötni vele.",
  lepesek: [
    "<strong>Helyzet szerint válassz.</strong> Kérdezd meg minden konfliktus előtt: mennyire fontos a téma, és mennyire fontos a kapcsolat? Ebből adódik, melyik mód illik.",
    "<strong>A hiányzó mód gyakorlása.</strong> Azt a módot gyakorold, amelyik a legalacsonyabb nálad – ez bővíti a mozgásteret.",
    "<strong>Érdekek a pozíciók mögött.</strong> „Mit akarsz?” helyett „miért fontos ez neked?”. Ez nyitja meg az együttműködés útját.",
    "<strong>Szünet.</strong> Ha a feszültség túl nagy, kérj szünetet (20–30 perc), de mondd meg, mikor tértek vissza – ez nem elkerülés, hanem szabályozás.",
    "<strong>Utólagos átbeszélés.</strong> Egy konfliktus után beszéljétek meg, hogyan vitatkoztatok, nem csak azt, miről."
  ],
  kerdesek: [
    "Hogyan vitatkoztak a szüleid – és mit tanultál belőle?",
    "Melyik módot választod automatikusan, és melyiket soha?",
    "Mi az a konfliktus, amit most kerülsz?"
  ]
};

D.gott = {
  cim: "A kapcsolatod alapjai mélyebben",
  bevezeto: [
    "John Gottman évtizedes párkutatásai alapján a tartós kapcsolatok két dolgon múlnak: a <strong>barátság alapjain</strong> és a <strong>konfliktuskezelés minőségén</strong>. A barátság alapjai: a <strong>szeretettérkép</strong> (mennyire ismered a másik belső világát), a <strong>megbecsülés és csodálat</strong> (a pozitív alapérzés), az <strong>egymás felé fordulás</strong> (válaszolsz-e a másik apró kapcsolódási kísérleteire) és a <strong>javítási kísérletek</strong> (tudtok-e konfliktus közben lecsillapodni és újra kapcsolódni).",
    "A konfliktus „négy lovasa” a kapcsolat legerősebb kockázati jelei: <strong>kritika</strong> (a másik személyiségének támadása a viselkedés helyett), <strong>megvetés</strong> (lenézés, gúny, szemforgatás – a legerősebb előrejelzője a válásnak), <strong>védekezés</strong> (felelősség elhárítása) és <strong>falazás</strong> (érzelmi elzárkózás). Gottman szerint nem a konfliktus mennyisége, hanem ezek jelenléte és a javítás hiánya jósolja a kapcsolat végét."
  ],
  skalak: {
    strength: { jo: "hi", hi: "A kapcsolat barátsági alapjai összességében erősek.", mid: "A barátsági alapok vegyesek: vannak erős és gyengülő területek.", lo: "A barátsági alapok gyengék: kevés a kapcsolódás, a megbecsülés, a javítás. Ez a kapcsolat legfontosabb munkaterülete." },
    risk: { jo: "lo", hi: "A négy lovas összességében erősen jelen van a konfliktusaitokban. Ez komoly kockázati jelzés, amivel érdemes tudatosan foglalkozni, lehetőleg pártámogatással.", mid: "A négy lovas közepesen van jelen: bizonyos konfliktusokban megjelennek.", lo: "A négy lovas ritkán jelenik meg: a konfliktusaitok többnyire tiszteletteljesek." },
    maps: { jo: "hi", hi: "Erős a <strong>szeretettérkép</strong>: jól ismered a másik belső világát – vágyait, félelmeit, napi stresszeit.", mid: "A szeretettérkép közepes: ismered a másikat, de vannak „fehér foltok”.", lo: "A szeretettérkép gyenge: kevéssé ismered a másik mostani belső világát. Ez gyakran a rohanó életmód vagy az eltávolodás jele.", tipLo: "Kérdezz nyitott kérdéseket: „Mi foglalkoztat mostanában?”, „Mi a legnagyobb stressz most az életedben?”. Gottman szerint a szeretettérkép frissítése a legegyszerűbb erősítő gyakorlat." },
    fond: { jo: "hi", hi: "Erős a <strong>megbecsülés és csodálat</strong>: alapvetően tisztelettel és szeretettel nézel a másikra.", mid: "A megbecsülés közepes: van, de a napi súrlódások elhomályosíthatják.", lo: "Gyenge a megbecsülés és csodálat. Ez fontos jelzés: a megvetés éppen ezen a talajon nő.", tipLo: "Naponta egyszer mondj ki valamit, amit értékelsz a másikban. Írd le három dolgot, amiért eredetileg beleszerettél." },
    turn: { jo: "hi", hi: "Gyakran <strong>fordultok egymás felé</strong>: reagáltok a másik apró kapcsolódási kísérleteire (egy megjegyzés, egy kérdés, egy érintés).", mid: "Az egymás felé fordulás közepes: néha észreveszitek egymás jelzéseit, néha nem.", lo: "Ritkán fordultok egymás felé: a kapcsolódási kísérletek gyakran válasz nélkül maradnak. Gottman kutatásaiban ez az egyik legerősebb előrejelzője a kapcsolat romlásának.", tipLo: "Figyelj a másik apró jelzéseire („nézd, milyen szép az ég”), és fordulj felé: válaszolj, kérdezz vissza, tedd le a telefont." },
    repair: { jo: "hi", hi: "Erősek a <strong>javítási kísérletek</strong>: konfliktus közben is tudtok lecsillapodni, humorral, gesztussal, bocsánatkéréssel újra kapcsolódni.", mid: "A javítás néha sikerül, néha nem.", lo: "Gyengék a javítási kísérletek: a konfliktus után nehéz visszatalálni egymáshoz, és a sérelmek felhalmozódnak.", tipLo: "Egyezzetek meg előre egy javítási jelben (egy szó, egy gesztus), ami azt jelenti: „ez most túl sok, álljunk meg”." },
    crit: { jo: "lo", hi: "Gyakori a <strong>kritika</strong>: a panasz helyett a másik személyiségét támadod („mindig”, „soha”, „te olyan vagy, aki…”).", mid: "A kritika időnként megjelenik.", lo: "Ritka a kritika: a panaszaidat konkrétan, a viselkedésre fókuszálva fogalmazod meg.", tipHi: "Ellenszer: szelíd kezdés. „Te soha nem…” helyett: „Azt érzem…, amikor…, és arra lenne szükségem, hogy…”." },
    cont: { jo: "lo", hi: "Jelen van a <strong>megvetés</strong>: lenézés, gúny, szarkazmus, szemforgatás. Gottman kutatásai szerint ez a válás legerősebb előrejelzője, ezért ez a legsürgősebb munkaterület.", mid: "A megvetés időnként megjelenik, főleg a feszült időszakokban.", lo: "Ritka a megvetés: alapvetően tisztelettel beszéltek egymással.", tipHi: "Ellenszer: a megbecsülés kultúrájának tudatos építése. Naponta keress valamit, amit értékelsz a másikban, és mondd ki." },
    def: { jo: "lo", hi: "Gyakori a <strong>védekezés</strong>: egy panaszra ellentámadással, kifogással vagy áldozatszereppel reagálsz.", mid: "A védekezés időnként megjelenik.", lo: "Ritka a védekezés: tudsz felelősséget vállalni a saját részedért.", tipHi: "Ellenszer: vállalj felelősséget akár egy kis részért is: „igazad van, ebben én is hibáztam”." },
    stone: { jo: "lo", hi: "Gyakori a <strong>falazás</strong>: konfliktusban elzárkózol, nem reagálsz, kivonulsz. Ez gyakran az idegrendszer túlterheltségének jele (elárasztás), nem közöny.", mid: "A falazás időnként megjelenik, főleg erős feszültségben.", lo: "Ritka a falazás: konfliktusban is jelen maradsz.", tipHi: "Ellenszer: önmegnyugtatás. Ha elárasztást érzel (gyors szívverés, beszűkült gondolkodás), kérj 20–30 perc szünetet, nyugtasd le magad, és térj vissza." }
  },
  gyoker: [
    "A kapcsolati minták részben az egyéni történetből (kötődési minta, családi konfliktusminták, sémák), részben a kapcsolat saját történetéből fakadnak. A megvetés gyakran hosszú ideig kimondatlan, felgyűlt sérelmek nyomán alakul ki; a falazás a fiziológiai elárasztás és a konfliktuskerülő neveltetés eredménye lehet.",
    "A barátsági alapok gyengülése gyakran fokozatos: a gyerekek, a munka, a stressz miatt egyre kevesebb a figyelem és a közös idő, és a kapcsolat „működéssé” válik."
  ],
  mindennap: [
    "A barátsági alapok a hétköznapokban dőlnek el, nem a nagy gesztusokban: a reggeli kérdésben, a napi stressz meghallgatásában, egy apró figyelmességben. Gottman szerint a stabil pároknál a konfliktus közben is legalább ötször annyi pozitív interakció van, mint negatív (5:1 arány).",
    "A négy lovas egymást erősíti: a kritika védekezést vált ki, a védekezés megvetést, a megvetés falazást – és a kör folytatódik."
  ],
  fennmarad: "Ha a négy lovas jelen van és a javítás nem működik, a felek egyre inkább negatívan értelmezik egymás viselkedését (negatív szűrő), ami tovább erősíti a negatív ciklust.",
  lepesek: [
    "<strong>Szelíd kezdés.</strong> A konfliktus első három perce nagyrészt meghatározza a kimenetelt. Panasz kritika nélkül, „én”-üzenetekkel.",
    "<strong>Napi kapcsolódás.</strong> Napi 20 perc stresszcsökkentő beszélgetés: meghallgatás tanácsadás nélkül.",
    "<strong>Megbecsülés kifejezése.</strong> Naponta egy kimondott értékelés.",
    "<strong>Javítási jel.</strong> Egyezzetek meg egy jelben, amivel megállíthatjátok az eszkalációt.",
    "<strong>Párterápia.</strong> Gottman-módszer vagy érzelemfókuszú párterápia, különösen ha a megvetés vagy a falazás erős."
  ],
  kerdesek: [
    "Mi volt az utolsó apró kapcsolódási kísérlete a partnerednek, és hogyan reagáltál rá?",
    "Melyik lovas jelenik meg nálad leggyakrabban?",
    "Mit csodálsz a partneredben, amit régóta nem mondtál ki?"
  ]
};

D.fti = {
  cim: "A temperamentumod mélyebben",
  bevezeto: [
    "Helen Fisher antropológus modellje négy temperamentum-stílust különít el, amelyeket egy-egy neurokémiai rendszerhez kötött: <strong>Felfedező</strong> (dopamin: kíváncsiság, újdonságkeresés, spontaneitás, energia), <strong>Építő</strong> (szerotonin: óvatosság, megbízhatóság, rend, hagyomány), <strong>Irányító</strong> (tesztoszteron: analitikus, határozott, versengő, egyenes) és <strong>Közvetítő</strong> (ösztrogén/oxitocin: empatikus, intuitív, nagy képben gondolkodó, érzelmileg kifejező).",
    "Mindenki mind a négy stílus keveréke, általában egy-két domináns stílussal. Fisher szerint a temperamentum befolyásolja, kihez vonzódunk: a Felfedezők és az Építők gyakran hasonlóhoz, az Irányítók és a Közvetítők gyakran a komplementer stílushoz. (A modell itt saját itemekkel mér, és a neurokémiai hozzárendelés egyszerűsítés; önismereti keretként hasznos, nem klinikai mérés.)"
  ],
  skalak: {
    exp: { hi: "Erős <strong>Felfedező</strong>: kíváncsi, energikus, spontán, kalandvágyó, kreatív; az újdonság hajt, a rutin gyorsan unalmas. A kihívás a kitartás és a befejezés.", mid: "A Felfedező oldalad közepes: időnként vágysz az újdonságra, de a stabilitást is értékeled.", lo: "A Felfedező oldalad alacsony: a kiszámíthatóság és a bevált dolgok vonzóbbak az újdonságnál." },
    bld: { hi: "Erős <strong>Építő</strong>: megbízható, nyugodt, szervezett, hűséges, a közösségre és a hagyományra figyelő. Biztonságot adsz másoknak. A kihívás a változással való megküzdés.", mid: "Az Építő oldalad közepes: van struktúrád és megbízhatóságod, de rugalmas is vagy.", lo: "Az Építő oldalad alacsony: a szabályok, a rutin és a hagyomány kevésbé fontosak számodra." },
    dir: { hi: "Erős <strong>Irányító</strong>: analitikus, logikus, határozott, egyenes, versengő; jól kezeled a rendszereket és a döntéseket. A kihívás az érzelmi árnyalatok és az empátia.", mid: "Az Irányító oldalad közepes: tudsz határozott és analitikus lenni, ha kell.", lo: "Az Irányító oldalad alacsony: kevésbé jellemző rád a versengés és a rendszerszintű, analitikus fókusz." },
    neg: { hi: "Erős <strong>Közvetítő</strong>: empatikus, intuitív, szavakkal és érzelmekkel ügyes, nagy képben gondolkodó; jól látod a kapcsolatokat és az összefüggéseket. A kihívás a döntésképesség és a határok.", mid: "A Közvetítő oldalad közepes: tudsz empatikus és intuitív lenni, de nem ez a fő stílusod.", lo: "A Közvetítő oldalad alacsony: kevésbé az érzelmi és intuitív, inkább a konkrét és gyakorlati nézőpont jellemző." }
  },
  gyoker: [
    "A temperamentum nagyrészt veleszületett: a különböző neurokémiai rendszerek működésének egyéni különbségeiből fakad, és már gyerekkorban látszik (pl. az újdonságkereső vagy az óvatos gyerek). A környezet nem írja át, de formálja a kifejeződését: egy Felfedező gyerek, akit folyamatosan fékeznek, megtanulhatja elfojtani a kíváncsiságát.",
    "Felnőttkorban a szerepek, a kapcsolatok és a munka felerősíthetnek vagy háttérbe szoríthatnak egy-egy stílust."
  ],
  mindennap: [
    "A temperamentum meghatározza, mitől töltődsz fel és mi fáraszt: a Felfedezőt az újdonság, az Építőt a rend, az Irányítót a kihívás és a hatékonyság, a Közvetítőt a mély kapcsolódás.",
    "Párkapcsolatban a különböző stílusok kiegészíthetik egymást, de súrlódást is okozhatnak: a Felfedező spontaneitása az Építőt felkavarhatja, az Irányító egyenessége a Közvetítőt megbánthatja."
  ],
  lepesek: [
    "<strong>Ismerd fel a domináns stílusod igényeit.</strong> Mire van szükséged ahhoz, hogy jól legyél? Újdonság, rend, kihívás vagy kapcsolódás?",
    "<strong>Az árnyoldalak.</strong> Minden stílusnak van árnyoldala (Felfedező: befejezetlenség; Építő: merevség; Irányító: érzéketlenség; Közvetítő: határtalanság). Melyik ismerős?",
    "<strong>A partner stílusa.</strong> Beszéljétek meg, milyen stílusúak vagytok, és mit jelent ez a közös életben.",
    "<strong>Kiegészítés.</strong> Munkában és kapcsolatban is érdemes olyan emberekkel dolgozni, akik a gyengébb stílusaidat kiegészítik.",
    "<strong>Tudatos tágítás.</strong> Gyakorold a leggyengébb stílusod egy-egy elemét: egy új élmény, egy rendszer, egy döntés, egy érzelmi beszélgetés."
  ],
  kerdesek: [
    "Mitől töltődsz fel leginkább – és mi merít le?",
    "Kihez vonzódtál eddig: hasonló vagy komplementer temperamentumhoz?",
    "Melyik stílusod árnyoldala okozta a legtöbb nehézséget az életedben?"
  ]
};

})(readings);

/* Mélyelemzés: cselekves.html — Schwartz PVQ-21, Négy tendencia, Cselekvési módok, MEQ */
(function(D){

var PV = function(hi, lo){ return { hi: hi, mid: "Közepesen fontos érték számodra: jelen van a döntéseidben, de nem ez vezérel.", lo: lo }; };
D.pvq = {
  cim: "Az értékrended mélyebben",
  bevezeto: [
    "Shalom Schwartz értékelmélete a kultúrákon átívelően legjobban kutatott értékmodell. Tíz alapértéket különít el, amelyek egy körön helyezkednek el: a szomszédos értékek összeférnek, a szemköztiek feszültségben állnak egymással. A kör négy nagy tengelye: <strong>nyitottság a változásra</strong> (önirányítás, stimuláció) szemben a <strong>megőrzéssel</strong> (biztonság, konformitás, hagyomány), és <strong>önérvényesítés</strong> (teljesítmény, hatalom) szemben az <strong>önmeghaladással</strong> (jóindulat, univerzalizmus). A hedonizmus a nyitottság és az önérvényesítés között áll.",
    "Az eredmény <strong>relatív</strong>: a pontszámok a saját átlagodhoz vannak igazítva, vagyis azt mutatják, mi fontosabb számodra a többi értékedhez képest – nem azt, hogy valami „fontos” vagy „nem fontos” általában. Az értékek a döntések mögötti mély motivációk: ha az életed összhangban van velük, értelmet és elégedettséget élsz meg; ha ütköznek, belső feszültséget."
  ],
  profil: function(r, lv){
    var out = [];
    if (lv.SD === 'hi' && lv.CO === 'hi') out.push("<strong>Feszültség: önirányítás és konformitás egyszerre magas.</strong> Egyszerre fontos a saját utad és az, hogy megfelelj mások elvárásainak. Ez gyakran belső vívódást okoz a fontos döntéseknél.");
    if (lv.AC === 'hi' && lv.BE === 'hi') out.push("<strong>Feszültség: teljesítmény és jóindulat egyszerre magas.</strong> Fontos a siker és a közeli emberekről való gondoskodás – a kettő időben és energiában gyakran versenyez.");
    if (lv.PO === 'hi' && lv.UN === 'hi') out.push("<strong>Feszültség: hatalom és univerzalizmus egyszerre magas.</strong> Fontos a befolyás és a társadalmi igazságosság is. Ez lehet erő is: a befolyást a közjó érdekében használni.");
    if (lv.ST === 'hi' && lv.SE === 'hi') out.push("<strong>Feszültség: stimuláció és biztonság egyszerre magas.</strong> Vágysz az újdonságra és a kiszámíthatóságra is; ez gyakran ingadozásban jelenik meg a kaland és a visszahúzódás között.");
    return out;
  },
  skalak: {
    SD: PV("Az <strong>önirányítás</strong> kiemelt: fontos a független gondolkodás, a saját döntés, a kreativitás és a szabadság. Olyan helyzetben, ahol mások mondják meg, mit csinálj, hamar fullasztónak érzed.", "Az önirányítás kevésbé hangsúlyos: a függetlenség helyett más értékek (biztonság, közösség, teljesítmény) fontosabbak."),
    ST: PV("A <strong>stimuláció</strong> kiemelt: izgalom, újdonság, kihívás, változatosság. A rutin kimerít, az új élmények feltöltenek.", "A stimuláció kevésbé fontos: a nyugalom, a kiszámíthatóság vonzóbb az izgalomnál."),
    HE: PV("A <strong>hedonizmus</strong> kiemelt: fontos az élvezet, az öröm, a kényelem, a jó élet élvezete.", "A hedonizmus kevésbé fontos: az élvezet nem központi motivációd, gyakran háttérbe helyezed a kötelességek vagy mások mögé."),
    AC: PV("A <strong>teljesítmény</strong> kiemelt: fontos a siker, a kompetencia, a társadalmi elismerés a teljesítményért.", "A teljesítmény kevésbé fontos érték: a siker nem a fő motivációd."),
    PO: PV("A <strong>hatalom</strong> kiemelt: fontos a társadalmi státusz, a befolyás, az erőforrások feletti kontroll.", "A hatalom kevésbé fontos: a státusz és a befolyás nem vonz különösebben."),
    SE: PV("A <strong>biztonság</strong> kiemelt: fontos a stabilitás, a rend, a saját és a család biztonsága, a kiszámíthatóság.", "A biztonság kevésbé fontos: a kiszámíthatóság helyett kockázatot és változást is vállalsz."),
    CO: PV("A <strong>konformitás</strong> kiemelt: fontos, hogy ne sérts meg másokat és ne szegd meg a normákat; az önfegyelem és az udvariasság értékes.", "A konformitás kevésbé fontos: nem zavar különösebben, ha eltérsz a normáktól."),
    TR: PV("A <strong>hagyomány</strong> kiemelt: fontos a kulturális vagy vallási hagyományok tisztelete, a szerénység, a gyökerek.", "A hagyomány kevésbé fontos: a megszokott formák helyett a saját utadat keresed."),
    BE: PV("A <strong>jóindulat</strong> kiemelt: fontos a közeli emberek jólléte, a hűség, a segítőkészség, a megbízhatóság.", "A jóindulat a többi értékedhez képest kevésbé hangsúlyos: más motivációk erősebben vezetnek."),
    UN: PV("Az <strong>univerzalizmus</strong> kiemelt: fontos az igazságosság, az egyenlőség, a tolerancia, a természet védelme – mindenki jólléte, nem csak a közeli embereké.", "Az univerzalizmus kevésbé hangsúlyos: a figyelmed inkább a közeli körödön van, mint a tágabb közösségen.")
  },
  gyoker: [
    "Az értékek a családi neveltetésből, a kultúrából, a vallásból, a társadalmi helyzetből és a személyes tapasztalatokból alakulnak ki. Ami a gyerekkorban hiányzott, az gyakran felnőttkori értékké válik (pl. bizonytalanságból a biztonság), és ami túl sok volt, az ellen lázadás születhet (pl. merev szabályokból az önirányítás).",
    "Az értékek az életkorral is változnak: általában nő a hagyomány, a konformitás és a biztonság fontossága, és csökken a stimulációé és a hedonizmusé."
  ],
  mindennap: [
    "Az értékek a döntéseidben látszanak: munkaválasztás, párválasztás, hogyan töltöd a szabadidődet, mire költesz. A belső elégedetlenség gyakran abból fakad, hogy az életed egy másik értékrend szerint épült (szülők, partner, munkahely elvárásai), mint ami valóban a tiéd.",
    "Párkapcsolatban az értékkülönbségek a legmélyebb és legnehezebben feloldható konfliktusok forrásai; nem a viselkedésről, hanem arról szólnak, mi a fontos az életben."
  ],
  lepesek: [
    "<strong>Érték–élet összevetés.</strong> Nézd meg a három legfontosabb értékedet, és kérdezd meg: mennyi időt és energiát fordítok rájuk egy átlagos héten?",
    "<strong>Döntési mérce.</strong> Egy fontos döntésnél kérdezd meg: melyik lehetőség illik jobban a top értékeimhez?",
    "<strong>Belső feszültségek felismerése.</strong> Ha két fontos értéked ütközik, ne válassz automatikusan; tudatosan döntsd el, melyik helyzetben melyik fontosabb.",
    "<strong>Saját vs. örökölt értékek.</strong> Melyik érték a tiéd, és melyiket „kaptad”? Érdemes megtartani, ami a tiéd, és elengedni, ami nem.",
    "<strong>Párban.</strong> Hasonlítsátok össze az értékrendeteket: az eltérések megértése sok konfliktust megelőz."
  ],
  kerdesek: [
    "Ha csak egy értéket tarthatnál meg, melyik lenne az?",
    "Melyik értéked nem kap elég teret a mostani életedben?",
    "Melyik értéket örökölted a szüleidtől – és vállalod-e ma is?"
  ]
};

D.ft = {
  cim: "A tendenciád mélyebben",
  bevezeto: [
    "Gretchen Rubin Négy tendencia modellje azt írja le, hogyan reagálsz az <strong>elvárásokra</strong>: a <strong>külső</strong> elvárásokra (határidő, kérés, mások igényei) és a <strong>belső</strong> elvárásokra (saját fogadalom, újévi elhatározás, edzésterv). A <strong>Megfelelő</strong> (Upholder) mindkettőnek könnyen eleget tesz; a <strong>Kérdező</strong> (Questioner) csak akkor, ha érti és elfogadja az okát; a <strong>Kötelességtudó</strong> (Obliger) a külső elvárásoknak könnyen megfelel, a belsőknek nehezen; a <strong>Lázadó</strong> (Rebel) mindkettőnek ellenáll, és akkor cselekszik, ha ő maga akarja.",
    "A modell gyakorlati értéke abban van, hogy megmutatja, <strong>milyen struktúra működik nálad</strong>. Sok szokásváltozási kudarc abból fakad, hogy valaki egy másik tendenciára épülő módszert próbál: egy Kötelességtudónak az egyedül tartott fogadalom nem működik, egy Lázadónak a szigorú terv kifejezetten ellenállást kelt. (A modell népszerű, de kevéssé validált; önismereti keretként hasznos.)"
  ],
  profil: function(r){
    var h = String(r.h || '');
    if (/Megfelel|Upholder/i.test(h)) return ["<strong>Megfelelő:</strong> a külső és a belső elvárásoknak is könnyen eleget teszel. Szereted a terveket, a listákat, a szabályokat, és tartod magad hozzájuk. Erősség a megbízhatóság és az önfegyelem; kockázat a merevség, a szabályokhoz való ragaszkodás akkor is, ha már nem szolgálnak, és a nehézség, ha valami „váratlanul” változik. Nálad a tervezés és a napirend természetes erőforrás."];
    if (/Kérdez|Questioner/i.test(h)) return ["<strong>Kérdező:</strong> csak azt teszed meg, aminek érted és elfogadod az értelmét – legyen az külső vagy belső elvárás. Minden elvárásból belsőt csinálsz. Erősség a kritikus gondolkodás és a hatékonyság; kockázat az elemzési paralízis (soha nincs elég információ) és mások frusztrációja a sok kérdés miatt. Nálad a „miért” megértése a motiváció kulcsa."];
    if (/Kötelesség|Obliger/i.test(h)) return ["<strong>Kötelességtudó:</strong> a külső elvárásoknak (határidők, mások kérései) könnyen megfelelsz, a saját fogadalmaidnak viszont nehezen. Ez a leggyakoribb tendencia. Erősség a megbízhatóság és a csapatmunka; kockázat a kiégés és az „Obliger-lázadás”: amikor a túl sok külső elvárás után hirtelen mindent eldobsz. Nálad a <strong>külső elszámoltathatóság</strong> a kulcs: társ, coach, nyilvános vállalás, határidő."];
    if (/Lázad|Rebel/i.test(h)) return ["<strong>Lázadó:</strong> mind a külső, mind a belső elvárásoknak ellenállsz; akkor cselekszel, ha te magad akarod, a saját módodon. Ez a legritkább tendencia. Erősség az autenticitás, a spontaneitás és a szabadság; kockázat, hogy a saját céljaidnak is ellenállsz, ha „kötelezővé” válnak. Nálad a <strong>választás és az identitás</strong> a kulcs: „olyan ember vagyok, aki…”, nem „meg kell csinálnom”."];
    return [];
  },
  skalak: {
    U: { hi: "Erős a Megfelelő tendencia: tartod magad a tervekhez és a szabályokhoz.", mid: "A Megfelelő tendencia részben jelen van.", lo: "A Megfelelő tendencia gyenge: a tervek és szabályok önmagukban nem tartanak meg." },
    Q: { hi: "Erős a Kérdező tendencia: az indoklás nélküli elvárásokat nehezen fogadod el.", mid: "A Kérdező tendencia részben jelen van.", lo: "A Kérdező tendencia gyenge: az elvárásokat kérdés nélkül is elfogadod vagy elutasítod." },
    O: { hi: "Erős a Kötelességtudó tendencia: másoknak könnyebben teljesítesz, mint magadnak.", mid: "A Kötelességtudó tendencia részben jelen van.", lo: "A Kötelességtudó tendencia gyenge: mások elvárásai nem motiválnak különösebben." },
    R: { hi: "Erős a Lázadó tendencia: az elvárás (akár a sajátod is) ellenállást kelt.", mid: "A Lázadó tendencia részben jelen van.", lo: "A Lázadó tendencia gyenge: az elvárások nem keltenek benned ellenállást." }
  },
  gyoker: [
    "Rubin szerint a tendencia nagyrészt veleszületett, és élethosszig viszonylag stabil, bár a kifejeződése érhet. A neveltetés felerősítheti: egy szigorú, kontrolláló környezet a Lázadó vonásokat élezheti ki, egy szeretetteljes, de sok elvárással teli környezet a Kötelességtudót.",
    "A tendencia összefügg a személyiséggel is (lelkiismeretesség, barátságosság), és az ADHD-hoz hasonló, dopaminérzékeny működés gyakran a Lázadó vagy a Kérdező jellegű ellenállással jár együtt."
  ],
  mindennap: [
    "A tendencia meghatározza, hogyan működsz a munkában (határidők, feladatok), a szokásaidban (edzés, étkezés, alvás), a kapcsolataidban (elvárások, kérések) és az egészségedben (orvosi tanácsok betartása).",
    "Kapcsolatban gyakori súrlódás: a Megfelelő a terv betartását, a Lázadó a szabadságot, a Kérdező az indoklást, a Kötelességtudó a támogatást igényli – és mindegyik másképp hallja ugyanazt a kérést."
  ],
  lepesek: [
    "<strong>Megfelelő:</strong> használd a terveket és listákat, de építs be rugalmasságot is; kérdezd meg, egy szabály még szolgál-e.",
    "<strong>Kérdező:</strong> szerezz be indoklást minden új szokáshoz; szabj határidőt a döntéseknek, hogy ne ragadj elemzésben.",
    "<strong>Kötelességtudó:</strong> építs külső elszámoltathatóságot (edzőtárs, közös munka, nyilvános vállalás); figyelj a kiégés jeleire, és mondj nemet időben.",
    "<strong>Lázadó:</strong> kötelesség helyett választás és identitás: „olyan ember vagyok, aki mozog”. Adj magadnak több lehetőséget, és válassz szabadon közülük.",
    "<strong>A környezeted tendenciái.</strong> Ha tudod, a partnered vagy kollégád melyik tendenciájú, a kéréseidet ahhoz igazíthatod."
  ],
  kerdesek: [
    "Melyik fogadalmadat tartottad be a legkönnyebben – és mi segített?",
    "Mi történik benned, amikor valaki megmondja, mit csinálj?",
    "Milyen külső struktúra segítene most a legfontosabb célodban?"
  ]
};

var KZ = { hi: "Kezdeményező", mid: "Alkalmazkodó", lo: "Ellenálló" };
D.kolbe = {
  cim: "A cselekvési stílusod mélyebben",
  szint: KZ,
  bevezeto: [
    "Kathy Kolbe modellje a <strong>konatív</strong> működést méri: nem azt, mit tudsz (kognitív) vagy mit érzel (affektív), hanem azt, <strong>hogyan cselekszel ösztönösen</strong>, amikor szabadon dönthetsz. Négy cselekvési mód van: <strong>Tényfeltáró</strong> (információgyűjtés, részletek), <strong>Rendszerező</strong> (struktúra, sorrend, tervezés), <strong>Gyorsindító</strong> (kísérletezés, improvizáció, kockázatvállalás) és <strong>Megvalósító</strong> (kézzelfogható, fizikai alkotás).",
    "Minden módban három zóna létezik: <strong>kezdeményező</strong> (7–10: ezzel indítasz), <strong>alkalmazkodó</strong> (4–6: rugalmasan használod) és <strong>ellenálló</strong> (1–3: ösztönösen kerülöd – ez is erősség, mert megvéd attól, ami nem a tiéd). Nincs jó vagy rossz profil: a lényeg, hogy olyan feladatokban és környezetben dolgozz, ami illik a természetes cselekvési stílusodhoz. (A teszt itt saját itemekkel méri a Kolbe-modellt, nem a hivatalos Kolbe A Index.)"
  ],
  skalak: {
    ff: { cut: [3, 7], hi: "<strong>Kezdeményező Tényfeltáró:</strong> ösztönösen információt gyűjtesz, kutatsz, részletezel, mielőtt cselekszel. Erősség a pontosság és az alaposság; kockázat az elemzési paralízis.", mid: "<strong>Alkalmazkodó Tényfeltáró:</strong> annyi információt gyűjtesz, amennyi kell, nem többet.", lo: "<strong>Ellenálló Tényfeltáró:</strong> ösztönösen kerülöd a túl sok részletet és kutatást; a lényeget keresed, egyszerűsítesz. Erősség a gyorsaság; kockázat, hogy fontos részletek elsikkadnak." },
    ft: { cut: [3, 7], hi: "<strong>Kezdeményező Rendszerező:</strong> ösztönösen rendszereket, terveket, sorrendet építesz. Erősség a szervezettség; kockázat a merevség.", mid: "<strong>Alkalmazkodó Rendszerező:</strong> használsz struktúrát, de rugalmasan.", lo: "<strong>Ellenálló Rendszerező:</strong> ösztönösen kerülöd a merev rendszereket és terveket; rugalmasan, helyzet szerint dolgozol. Erősség az alkalmazkodóképesség; kockázat a rendetlenség és a befejezetlenség – ilyenkor külső struktúra (eszköz, társ) segít." },
    qs: { cut: [3, 7], hi: "<strong>Kezdeményező Gyorsindító:</strong> ösztönösen kísérletezel, improvizálsz, kockáztatsz, gyorsan indulsz. Erősség az innováció és az energia; kockázat a befejezetlenség és a túl sok egyidejű projekt.", mid: "<strong>Alkalmazkodó Gyorsindító:</strong> tudsz kísérletezni és tudsz stabil maradni is.", lo: "<strong>Ellenálló Gyorsindító:</strong> ösztönösen kerülöd a felesleges kockázatot és a hirtelen változást; stabilitást teremtesz. Erősség a megbízhatóság; kockázat a túl lassú alkalmazkodás." },
    im: { cut: [3, 7], hi: "<strong>Kezdeményező Megvalósító:</strong> ösztönösen kézzelfogható dolgokat alkotsz, építesz, javítasz; a térben és anyagban gondolkodsz.", mid: "<strong>Alkalmazkodó Megvalósító:</strong> szükség esetén szívesen dolgozol kézzel is.", lo: "<strong>Ellenálló Megvalósító:</strong> ösztönösen az absztrakt, digitális, gondolati munkát választod a fizikai helyett." }
  },
  gyoker: [
    "Kolbe szerint a konatív stílus veleszületett, és a felnőttkorban stabil: nem változik a tanulással vagy az életkorral, csak a kifejeződése. Ami változik, az a környezet: ha olyan helyen dolgozol, ami ellentétes a stílusoddal (pl. egy Gyorsindítónak merev, szabályozott munka), az <strong>konatív feszültséget</strong> és kimerülést okoz.",
    "Gyerekkorban gyakran a környezet „nevelte” a gyereket egy másik stílusra (pl. „légy alaposabb”, „ne kapkodj”), ami bűntudatot vagy hiányérzetet hagyhat a természetes működés iránt."
  ],
  mindennap: [
    "A konatív stílus megmutatja, milyen típusú feladatok töltenek fel és melyek merítenek le, függetlenül attól, hogy mennyire vagy képes elvégezni őket. Ha a munkád nagyrészt az ellenálló zónádra épít, akkor is kimerülsz, ha jól csinálod.",
    "Csapatban és párkapcsolatban a különböző stílusok kiegészítik egymást (pl. egy Gyorsindító és egy Rendszerező), de súrlódást is okozhatnak („miért kell mindent megtervezni?” – „miért ugrasz bele mindenbe?”)."
  ],
  lepesek: [
    "<strong>Feladat–stílus illesztés.</strong> Nézd meg a heti feladataidat: melyik épít a kezdeményező zónádra, és melyik az ellenállóra?",
    "<strong>Delegálás.</strong> Az ellenálló zónád feladatait, ahol lehet, add át olyannak, akinek az a kezdeményező zónája.",
    "<strong>Eszközök az ellenálló zónához.</strong> Ahol nem tudod delegálni, használj eszközöket (sablonok, checklisták, automatizálás).",
    "<strong>Ne harcolj a stílusod ellen.</strong> A „légy rendszerezettebb” típusú önvád helyett építs a természetes módodra, és tegyél mellé külső támogatást.",
    "<strong>Csapatösszeállítás.</strong> Egy projektnél figyelj arra, hogy mind a négy mód kezdeményezője jelen legyen."
  ],
  kerdesek: [
    "Milyen feladat után érzed magad a legenergikusabbnak?",
    "Melyik feladatot halogatod legtovább – és melyik módra épít?",
    "Ki egészít ki téged a legjobban a munkában vagy a kapcsolatodban?"
  ]
};

D.meq = {
  cim: "A kronotípusod mélyebben",
  szint: { hi: "Reggeli típus", mid: "Köztes típus", lo: "Esti típus" },
  bevezeto: [
    "A MEQ (Horne–Östberg) a <strong>kronotípust</strong> méri: azt, hogy a belső biológiai órád szerint mikor vagy a legéberebb, a legproduktívabb, és mikor szeretnél aludni. A kronotípus nem szokás vagy akaraterő kérdése, hanem a cirkadián ritmus egyéni különbségeiből fakad – genetikailag erősen meghatározott, és az életkorral változik (serdülőkorban esti, idősebb korban reggeli irányba tolódik).",
    "A kronotípus határozza meg az optimális időzítést a munkához, a tanuláshoz, a mozgáshoz és az alváshoz. Ha az életed ritmusa (munkakezdés, társas élet) eltér a belső órádtól, <strong>társas jet-lag</strong> alakul ki: krónikus alváshiány, fáradtság, gyengébb hangulat és koncentráció."
  ],
  skalak: {
    total: { cut: [41, 59], hi: "A pontszámod a <strong>reggeli típus</strong> felé mutat: korán ébredsz, délelőtt vagy a legélesebb, este korán elfáradsz. A reggeli munkakezdéshez igazodó társadalomban ez előny; a kockázat az esti társas élet és a késői programok nehézsége.", mid: "A pontszámod a <strong>köztes típus</strong> tartományban van: viszonylag rugalmasan alkalmazkodsz a különböző napirendekhez. A csúcsidőd általában a délelőtt második felére és a kora délutánra esik.", lo: "A pontszámod az <strong>esti típus</strong> felé mutat: későn fáradsz el, a késő délután és az este a legproduktívabb időszakod, és a korai kelés nehéz. Ez nem lustaság, hanem biológia; a korai munkakezdés viszont krónikus alváshiányt okozhat.", tipLo: "A reggeli fényexpozíció (10–20 perc természetes fény ébredés után) és az esti fénycsökkentés (képernyő, erős lámpa) segít előrébb hozni a belső órát. Ahol lehet, a mély fókuszt igénylő munkát tedd a délutáni–esti csúcsidődre.", tipHi: "Védd a reggeli csúcsidődet a legfontosabb munkára, és ne töltsd e-mailekkel. Az esti programoknál tervezz rövidebb jelenlétet." }
  },
  gyoker: [
    "A kronotípus nagyrészt genetikailag meghatározott (több „óragén” variánsa befolyásolja), és a belső óra hossza egyénenként eltér. A környezet – fény, napirend, munka, gyerekek – módosíthatja, de alapvetően nem írja át.",
    "Az életkor erősen hat: a serdülők és fiatal felnőttek kronotípusa későbbre tolódik, kb. 20 éves kor körül a legkésőbbi, utána fokozatosan korábbra kerül."
  ],
  mindennap: [
    "A kronotípus befolyásolja, mikor vagy a legjobb a gondolkodást, a kreativitást vagy a fizikai teljesítményt igénylő feladatokban, és mikor vagy hajlamosabb hibázni, impulzív döntést hozni vagy rosszabb hangulatban lenni.",
    "Párkapcsolatban az eltérő kronotípus (egy reggeli és egy esti típus) a közös idő, a szexualitás és az alvás időzítésében okozhat súrlódást."
  ],
  lepesek: [
    "<strong>Csúcsidő-tervezés.</strong> A legnehezebb, legfontosabb feladatot tedd a természetes csúcsidődre.",
    "<strong>Fény.</strong> Reggeli természetes fény és esti fénycsökkentés – a belső óra legerősebb szabályozója.",
    "<strong>Rendszeresség.</strong> Hétvégén se tolódjon el az ébredés két óránál többel; ez csökkenti a társas jet-laget.",
    "<strong>Koffein és étkezés időzítése.</strong> A késői koffein és a késő esti nagy étkezés a belső órát is tolja.",
    "<strong>Ha teheted, igazítsd a környezetet.</strong> Rugalmas munkaidő, a megbeszélések időzítése – a kronotípushoz igazított napirend mérhetően javítja a teljesítményt és a jóllétet."
  ],
  kerdesek: [
    "Mikor éreztél utoljára igazi, mély fókuszt – a nap melyik szakában?",
    "Mennyi a különbség a hétköznapi és a hétvégi ébredésed között?",
    "Melyik fontos tevékenységed esik most rossz időpontra?"
  ]
};

D.csi = {
  jo: "hi",
  cim: "A párkapcsolati elégedettséged mélyebben",
  bevezeto: [
    "A CSI-4 négy kérdéssel azt méri, mennyire vagy összességében elégedett a párkapcsolatoddal: mennyire boldog, meleg és kényelmes, jutalmazó, és mennyire elégedett vagy vele.",
    "Az eredmény egy személy nézőpontját tükrözi egy adott időpontban. A kapcsolat jövőjéről, a másik nézőpontjáról és az okokról nem mond semmit."
  ],
  skalak: {
    total: { hi: "Összességében elégedett vagy a kapcsolatoddal.", mid: "Vegyes összkép: vannak jó és nehéz részek.", lo: "Most inkább elégedetlen vagy a kapcsolatoddal." }
  },
  gyoker: [
    "Az elégedettség sok mindentől függ: a közös időtől, a konfliktusok kezelésétől, a bizalomtól, a külső terheléstől és attól is, mit vártál a kapcsolattól. A hosszú követéses kutatások szerint a házassági elégedettség sok pár esetében hosszú ideig viszonylag stabil marad.",
    "Ugyanaz a szám mögött eltérő történet állhat: lehet fáradtság, lehet kimondatlan harag, lehet egy élethelyzet-váltás."
  ],
  mindennap: [
    "A kapcsolat elégedettsége hat a hangulatra és az alvásra is, de ez a kapcsolat kétirányú: ha máshol van nehéz időszak, az a kapcsolat értékelését is lehúzhatja."
  ],
  fennmarad: "A feszültség gyakran abból marad fenn, hogy a nehéz témák elmaradnak, vagy mindig ugyanabban a formában kerülnek elő. A kicsi, kiszámítható közös idő és a kimondott igény gyakran többet változtat, mint egyetlen nagy beszélgetés.",
  lepesek: [
    "<strong>Heti félóra.</strong> Rögzíts egy időpontot, amikor nem a teendőkről, hanem a kapcsolatról beszéltek.",
    "<strong>Konkrét kérés.</strong> Egy általános panasz helyett fogalmazz meg egy kérést, amelyre igennel vagy nemmel lehet válaszolni.",
    "<strong>Mi működik.</strong> Írd le háromszor, mikor volt utoljára könnyű vagy jó veletek.",
    "<strong>Párban.</strong> Ha a párod is kitölti, hasonlítsátok össze a válaszokat ítélkezés nélkül."
  ],
  kerdesek: [
    "Mi az az egy apróság, ami mostanában jobbá tette a kapcsolatotokat?",
    "Mit szeretnél, ha a párod észrevenne rólad?",
    "Mikor érezted utoljára, hogy ugyanazon az oldalon álltok?"
  ],
  megjegyzes: "A CSI-4-hez nem használunk határértéket: az eredeti közleményből nem tudtam ellenőrizni. Ha a kapcsolatban bántalmazás vagy félelem van, ez a kérdőív nem elegendő; keress segítséget."
};

})(readings);
