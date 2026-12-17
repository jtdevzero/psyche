import {readings} from './reading-index.mjs'
/* Mélyelemzés: maia2.html — MAIA-2 (interocepció) */
(function(D){

D.maia2 = {
  jo: "hi",
  cim: "A testtudatosságod mélyebben",
  bevezeto: [
    "Az <strong>interocepció</strong> a test belső jelzéseinek észlelése és értelmezése: a szívverés, a légzés, az éhség, a feszültség, a fáradtság, az érzelmek testi oldala. A MAIA-2 nem azt méri, mennyire pontosan érzékeled a szívverésedet, hanem azt, <strong>hogyan viszonyulsz</strong> a testi jelzéseidhez: észreveszed-e őket, nem terelődik-e el a figyelmed, nem aggódsz-e miattuk túlzottan, tudsz-e rájuk figyelni, összekapcsolod-e őket az érzelmeiddel, tudod-e őket a szabályozásra használni, és bízol-e bennük.",
    "Az interocepció az érzelemszabályozás alapja: az érzelmek a testben kezdődnek, és aki jól érzékeli a test jelzéseit, az korábban észreveszi a feszültséget, a fáradtságot vagy az érzelmi változást – és időben tud reagálni. Gyenge interocepció gyakran kíséri a szorongást, a depressziót, az alexitímiát, az evési nehézségeket és a krónikus stresszt; jó hír, hogy a testtudatosság gyakorlással erősödik."
  ],
  skalak: {
    noticing: { hi: "Jól <strong>észreveszed</strong> a testi érzeteket: a kellemeseket, a kellemetleneket és a semlegeseket is.", mid: "Időnként észreveszed a testi érzeteket, főleg ha erősek.", lo: "Kevéssé veszed észre a testi érzeteidet: gyakran csak akkor, amikor már nagyon erősek (fájdalom, kimerülés).", tipLo: "Napi 2–3 rövid testpásztázás (body scan): fejtől a lábig, mit érzek most a testemben?" },
    "not-distract": { hi: "Nem tereled el a figyelmedet a kellemetlen testi érzetekről: tudsz velük maradni.", mid: "Időnként elterelsz, ha valami kellemetlen.", lo: "Hajlamos vagy elterelni a figyelmet a kellemetlen testi érzetekről (figyelmen kívül hagyás, „túltolás”, elterelés). Ez rövid távon segít, hosszú távon viszont a jelzések elhanyagolásához vezethet.", tipLo: "Ha kellemetlen érzetet veszel észre, maradj vele 30 másodpercig kíváncsian, mielőtt cselekszel." },
    "not-worry": { hi: "Nem aggódsz túlzottan a kellemetlen testi érzetek miatt: nem katasztrofizálsz.", mid: "Időnként aggódsz a testi érzetek miatt.", lo: "Hajlamos vagy aggódni vagy megijedni a kellemetlen testi érzetektől. Ez gyakran az egészségszorongással vagy a pánikkal függ össze.", tipLo: "A testi érzetet nevezd meg semlegesen („feszülés a mellkasban”), ítélet és jóslás nélkül. A félelem gyakran nem az érzetből, hanem az értelmezéséből jön." },
    attention: { hi: "Jól tudod <strong>szabályozni a figyelmedet</strong> a test felé: tudsz rajta tartani, irányítani.", mid: "Időnként tudsz a testedre figyelni, de könnyen elkalandozik a figyelmed.", lo: "Nehéz a testedre irányítani és rajta tartani a figyelmet.", tipLo: "Légzésfigyelés: napi 5 perc, a figyelmet a légzésen tartva; amikor elkalandozik, gyengéden visszahozva." },
    "emotional-aware": { hi: "Erős az <strong>érzelmi tudatosság</strong>: tudod, hogy az érzelmeid hogyan jelennek meg a testedben.", mid: "Részben kapcsolod össze a testi érzeteket az érzelmekkel.", lo: "Kevéssé kapcsolod össze a testi érzeteket az érzelmekkel. Ez gyakran az alexitímiával (TAS-20) együtt jár.", tipLo: "Egy erős érzelem idején kérdezd meg: hol érzem ezt a testemben? Milyen a minősége (feszült, nehéz, forró, üres)?" },
    "self-reg": { hi: "Jól tudod <strong>a testi érzeteket a szabályozásra használni</strong>: a légzésre vagy a testre figyelve meg tudsz nyugodni.", mid: "Időnként a testre figyelve meg tudsz nyugodni.", lo: "Nehéz a testi érzeteket a megnyugvásra használni.", tipLo: "Tanulj meg 1–2 test alapú megnyugtató technikát (lassú kilégzés, kéz a mellkason, talpak érzése), és gyakorold nyugodt állapotban is." },
    "body-listen": { hi: "<strong>Hallgatsz a testedre</strong>: a testi jelzésekből információt nyersz a döntéseidhez és az érzelmeidhez.", mid: "Időnként hallgatsz a testedre.", lo: "Ritkán hallgatsz a testedre: a jelzéseit nem használod információként. Ez a MAIA-2 egyik leggyakrabban alacsony skálája.", tipLo: "Egy döntés előtt figyeld meg: mit mond a tested a két lehetőségről? Szűkülés vagy tágulás, feszülés vagy könnyedség?" },
    trusting: { hi: "<strong>Bízol a testedben</strong>: biztonságos helynek éled meg, és bízol a jelzéseiben.", mid: "Részben bízol a testedben.", lo: "Kevéssé bízol a testedben: nem érzed biztonságos helynek, vagy nem hiszel a jelzéseinek. Ez gyakran a trauma, a betegség vagy a testtel kapcsolatos negatív tapasztalatok nyoma.", tipLo: "Kezdj biztonságos, kellemes testi tapasztalatokkal (meleg zuhany, séta, nyújtás), és figyeld meg, mi esik jól. A bizalom kis lépésekből épül." }
  },
  gyoker: [
    "Az interocepció a csecsemőkorban, a gondozóval való kapcsolatban fejlődik: a szülő megnevezi és válaszol a csecsemő testi állapotaira („éhes vagy”, „fáradt vagy”), és ebből tanulja meg a gyerek értelmezni a saját jelzéseit. Ahol ez a tükrözés hiányzott, ott a test jelzései zavarosak maradhatnak.",
    "A trauma, a krónikus stressz, a testtel kapcsolatos negatív tapasztalatok (betegség, bántalmazás, testképpel kapcsolatos szégyen) gyakran a test jelzéseinek elkerüléséhez vagy félelméhez vezetnek. A teljesítményorientált kultúra is arra tanít, hogy figyelmen kívül hagyjuk a fáradtságot és a fájdalmat."
  ],
  mindennap: [
    "A gyenge interocepció gyakran kimerüléshez (nem veszed észre időben a fáradtságot), stresszhez (csak a robbanáskor veszed észre a feszültséget), evési nehézségekhez (az éhség és a jóllakottság jelei nem tiszták) és érzelmi zavarossághoz vezet.",
    "Az erős interocepció ezzel szemben korai figyelmeztető rendszer: időben jelzi, ha pihenésre, mozgásra, ételre vagy kapcsolódásra van szükséged."
  ],
  lepesek: [
    "<strong>Testpásztázás.</strong> Napi 5–10 perc body scan (pl. vezetett hanganyaggal).",
    "<strong>Mozgásos tudatosság.</strong> Jóga, tai chi, lassú séta figyelemmel – a mozgás közbeni testérzékelés.",
    "<strong>Légzés.</strong> A lassú, hosszú kilégzés a paraszimpatikus rendszert aktiválja, és egyben a testre irányítja a figyelmet.",
    "<strong>Test–érzelem összekapcsolás.</strong> Egy érzelem idején mindig kérdezd meg: hol érzem ezt?",
    "<strong>Szomatikus terápiák.</strong> Ha a testtel kapcsolatos bizalom alacsony, a szomatikus vagy testközpontú terápia (pl. Somatic Experiencing) segíthet."
  ],
  kerdesek: [
    "Mikor vetted észre utoljára időben a fáradtságot vagy a feszültséget – és mikor csak túl későn?",
    "Hol érzed a testedben a szorongást, a dühöt, a szomorúságot?",
    "Mennyire érzed biztonságos helynek a testedet?"
  ]
};

})(readings);

/* Mélyelemzés: terkepek.html — ECR-R, SMI, TAS-20 */
(function(D){

D.ecr = {
  jo: "lo",
  cim: "A kötődési mintád mélyebben",
  bevezeto: [
    "Az ECR-R két, egymástól független dimenzión méri a felnőttkori kötődést. A <strong>kötődési szorongás</strong> azt mutatja, mennyire figyel a rendszered arra, hogy a partnered elérhető-e, szeret-e, nem hagy-e el. A <strong>kötődési elkerülés</strong> azt, mennyire kényelmetlen számodra a közelség, a függés és az érzelmi megnyílás. A két dimenzió kombinációja adja a négy ismert mintát: biztonságos, szorongó (aggodalmaskodó), elkerülő (elutasító) és rettegő (dezorganizált).",
    "A kötődési minta <strong>nem személyiségjegy és nem ítélet</strong>, hanem egy korán megtanult stratégia arra, hogyan maradj kapcsolatban azokkal, akiktől függsz. Mindkét dimenzió a gyerekkori tapasztalatokból indul, de a felnőttkori kapcsolatok formálják tovább – ezért változtatható. A kutatások szerint egy biztonságos partner, egy jó terápiás kapcsolat vagy a saját minta tudatos megértése mérhetően elmozdíthatja a pontszámokat („szerzett biztonság”)."
  ],
  profil: function(r){
    var a = r.d.anx && r.d.anx[1], v = r.d.avd && r.d.avd[1];
    if (typeof a !== 'number' || typeof v !== 'number') return [];
    var A = a >= 4, V = v >= 4;
    if (!A && !V) return ["<strong>A kombinációd a biztonságos minta felé mutat:</strong> a közelség nem fenyeget, és a távolság sem indít riadót. Ilyenkor a konfliktus nem a kapcsolat végét jelenti, és könnyebb kérni, adni, kibírni a bizonytalanságot. Ez nem azt jelenti, hogy soha nem aktiválódik a szorongás vagy az elkerülés: erős stresszben, veszteség után vagy egy nagyon szorongó/elkerülő partner mellett a biztonságos ember is elmozdulhat. Érdemes figyelni, mely helyzetekben."];
    if (A && !V) return ["<strong>A kombinációd a szorongó (aggodalmaskodó) minta felé mutat:</strong> vágysz a közelségre, és könnyen meg is nyílsz, de a rendszered folyamatosan figyeli a jeleket, hogy a másik nem távolodik-e. Ha bizonytalanság jön (késik a válasz, hűvösebb a hang), felerősödnek a <strong>kötődési jelzések</strong>: több üzenet, megnyugtatás-kérés, féltékenység, vádaskodás, vagy épp sértett visszahúzódás, hogy a másik utánad jöjjön. A cél nem a vágy elfojtása, hanem az, hogy a riadót megnyugtatni tanuld meg belülről is, és közvetlenül kérd, amire szükséged van."];
    if (!A && V) return ["<strong>A kombinációd az elkerülő (elutasító) minta felé mutat:</strong> az önállóság biztonságot ad, a közelség és a függés viszont feszültséget kelt, különösen ha a másik érzelmi igényekkel érkezik. Jellegzetes a <strong>deaktiválás</strong>: távolságtartás, a partner hibáinak felnagyítása, a „nincs szükségem senkire” hozzáállás, a sebezhetőség kerülése. Belül ez gyakran nem közöny, hanem egy régi tanulság: a szükségleteim úgysem kapnak választ, jobb nem is érezni őket."];
    return ["<strong>A kombinációd a rettegő (dezorganizált) minta felé mutat:</strong> egyszerre vágysz a közelségre és félsz tőle. Ez a legfeszültebb együttállás, mert a két stratégia ütközik: közeledsz, aztán megijedsz és eltávolodsz; a másik visszahúzódása pánikot, a közeledése fulladást okozhat. A kapcsolat ezért gyakran hullámzó, intenzív és kimerítő. Ez a minta általában ijesztő vagy kiszámíthatatlan korai kapcsolatokból ered, ahol ugyanaz az ember volt a biztonság forrása és a félelemé – ezért itt különösen sokat ad a biztonságos terápiás kapcsolat."];
  },
  skalak: {
    anx: {
      norma: { m: 3.56, sd: 1.12, src: "Fraley online mintája, n > 17 000, 73% nő" },
      hi: "Erős a kötődési riasztórendszered. A partner elérhetőségének jeleit sokszor felnagyítva érzékeled, a bizonytalanságot nehezen viseled, és a kapcsolat könnyen a gondolataid középpontjába kerül. Ez gyakran a legintenzívebb érzelmeket hozza – a vonzalmat és a fájdalmat is.",
      mid: "A kötődési szorongásod közepes: nyugodt időszakokban kevésbé, stresszben, távolság vagy konfliktus idején jobban aktiválódik. Érdemes megfigyelni, milyen helyzetek kapcsolják be.",
      lo: "Kevés a kötődési szorongásod: nem kell folyamatosan ellenőrizned, hogy a másik szeret-e, és a távolságot vagy egy konfliktust nem éled meg a kapcsolat végének.",
      tipHi: "Amikor bekapcsol a riadó (olvasatlan üzenet, hűvösebb hang), nevezd meg: „ez a kötődési szorongásom”. Várj 20 percet mielőtt írsz, és közben szabályozd magad testileg (légzés, mozgás). A „ha szeretne, írna” helyett kérj közvetlenül: „jól esne, ha este jelentkeznél”."
    },
    avd: {
      norma: { m: 2.92, sd: 1.19, src: "Fraley online mintája, n > 17 000, 73% nő" },
      hi: "Erős a kötődési elkerülés: a közelség, a függés és az érzelmi megnyílás feszültséget kelt. Könnyebb egyedül megoldani a dolgokat, és a partner érzelmi igényei tehernek tűnhetnek. Belül ez gyakran védekezés egy régi csalódás ellen.",
      mid: "Az elkerülésed közepes: bizonyos témákban, helyzetekben (sebezhetőség, nagy elköteleződés, konfliktus) visszahúzódsz, máskor tudsz közel maradni.",
      lo: "Kényelmes számodra a közelség: meg tudsz nyílni, tudsz támaszkodni a másikra, és a függés nem fenyegeti az önállóságodat.",
      tipHi: "Figyeld meg a deaktiváló jeleket: amikor a közelség után hirtelen hibákat kezdesz látni a másikban, vagy teret akarsz. Ilyenkor mondd ki, ahelyett hogy eltűnnél: „most kell egy kis idő, de visszajövök hozzád”. Gyakorolj apró sebezhetőséget: egy érzés, egy kérés naponta."
    }
  },
  gyoker: [
    "A kötődési rendszer az első életévekben formálódik, abban, ahogyan a gondozók a gyerek jelzéseire válaszoltak. Ha a válasz <strong>kiszámíthatatlan</strong> volt (hol meleg, hol elérhetetlen), a gyerek megtanulja felerősíteni a jelzéseit, hogy biztosan meghallják – ebből lesz a szorongó stratégia. Ha a válasz <strong>következetesen elutasító</strong> volt (az igényeket bosszantónak tartották, a sírást leállították), a gyerek megtanulja elnémítani a jelzéseit – ebből lesz az elkerülő stratégia. Ha a gondozó maga volt <strong>ijesztő</strong> vagy traumatizált, a gyereknek nincs működő stratégiája: ebből lesz a dezorganizált minta.",
    "A felnőttkori párkapcsolatok tovább formálják a mintát. Egy hűtlenség, egy fájdalmas szakítás, egy kiszámíthatatlan partner felerősítheti a szorongást; egy elnyelő, kontrolláló kapcsolat az elkerülést. És fordítva: egy tartósan biztonságos kapcsolat lassan átírja a belső várakozásokat."
  ],
  mindennap: [
    "A kötődési minta leginkább <strong>stresszben</strong> látszik: konfliktusban, távolságban, betegségben, nagy döntés előtt. Jellegzetes a szorongó–elkerülő csapda: a szorongó fél közeledik és jelzést kér, az elkerülő ettől szorul és távolodik, ami a szorongót még inkább közeledésre készteti – a kör magától erősödik, és mindkét fél a másikat látja hibásnak.",
    "A minta a vonzalmat is befolyásolja. Az ismerős dinamika gyakran „kémiának” érződik: a szorongó embert sokszor az elérhetetlen partner vonzza, az elkerülőt pedig az, aki keveset kér. A biztonságos partner eleinte „langyosnak” tűnhet – miközben éppen ő adhatja meg a korrigáló tapasztalatot. A minta nemcsak a párkapcsolatban, hanem barátságokban, a munkahelyi vezetőkkel és a terapeutával is megjelenhet."
  ],
  fennmarad: "A kötődési stratégiák önbeteljesítők: a szorongó kapaszkodás valóban eltávolíthatja a partnert, az elkerülő távolságtartás valóban elmagányosít, és mindkettő azt „bizonyítja”, hogy a régi várakozás igaz volt. Ráadásul a mintánknak megfelelő partnereket választjuk, akikkel a régi dinamika újrajátszódik.",
  lepesek: [
    "<strong>Ismerd fel a saját ciklusodat.</strong> Írd le egy tipikus konfliktusod lépéseit: mi indítja, mit érzel, mit csinálsz, mit csinál a másik, és erre mit reagálsz. A ciklus meglátása már enyhíti.",
    "<strong>Beszéljetek a mintáról, ne egymásról.</strong> „Ilyenkor bekapcsol a szorongásom, és ezért írok sokat” – ez a mondat kiveszi a vádat a helyzetből, és közös ellenséggé teszi a ciklust.",
    "<strong>Biztonságos partner, biztonságos barátok.</strong> A szerzett biztonság leggyakrabban egy olyan kapcsolatban születik, ahol a megszokott félelmed nem igazolódik be. Ha ilyen ember van az életedben, tudatosan figyeld meg, mi történik benned mellette.",
    "<strong>Önszabályozás a kapcsolaton kívül is.</strong> Légzés, mozgás, napló, barátok – minél több forrásból tudod megnyugtatni a rendszeredet, annál kevésbé lesz a partner az egyetlen szabályozód.",
    "<strong>Párterápia vagy egyéni terápia.</strong> Az érzelemfókuszú párterápia (EFT) kifejezetten a kötődési ciklusra épül; dezorganizált mintánál az egyéni, traumatudatos munka sokat segít."
  ],
  kerdesek: [
    "Kihez fordultál gyerekként, ha féltél vagy szomorú voltál – és mi történt ilyenkor?",
    "Mi a legelső jel, amiből megérzed, hogy a kapcsolatban „baj van”?",
    "Ki volt az a partnered, aki mellett a legnagyobb biztonságban érezted magad – és vonzott-e?"
  ]
};

D.smi = {
  cim: "A belső szereplőid: sémamódok",
  bevezeto: [
    "A sémamódok azok az <strong>érzelmi állapotok, belső „részek”</strong>, amelyek egy adott pillanatban átveszik az irányítást. Míg a sémák (YSQ) a mélyben lévő, tartós mintázatok, a módok azt mutatják, <strong>mi történik veled most</strong>, amikor egy séma bekapcsol: ki „ül a volánnál”. Négy családjuk van: a <strong>gyermekmódok</strong> (sérült vagy egészséges érzelmek), a <strong>megküzdő módok</strong> (hogyan védekezel), a <strong>belső szülő módok</strong> (a kritikus, követelő hang) és az <strong>egészséges felnőtt</strong>, aki mindezt összefogja.",
    "A profil lényege nem az egyes számokban, hanem az <strong>egyensúlyban</strong> van: mennyire erősek a sérült gyermekmódok és a belső kritikus, és mennyire erős az egészséges felnőtt, aki meg tudja vigasztalni az egyiket és megfékezni a másikat. A sématerápia célja nem a módok „kiirtása”, hanem az, hogy az egészséges felnőtt legyen a legtöbbször a volánnál."
  ],
  profil: function(r, lv){
    var out = [], d = r.d;
    var g = function(k){ return d[k] ? d[k][1] : null; };
    var child = Math.max(g('vuln') || 0, g('angry') || 0, g('impulsive') || 0);
    var parent = Math.max(g('punitive') || 0, g('demanding') || 0);
    var adult = g('healthy');
    if (adult !== null && adult >= child && adult >= parent) out.push("<strong>Az egészséges felnőtt módod erősebb, mint a sérült gyermek- és a kritikus szülőmódjaid.</strong> Ez jó kiindulópont: nehéz pillanatokban van benned egy rész, amely meg tudja tartani a helyzetet. A munka itt arról szól, hogy ezt a részt még gyorsabban és tudatosabban hívd elő, amikor egy séma bekapcsol.");
    else if (adult !== null) out.push("<strong>A sérült gyermek- vagy a kritikus szülőmódjaid legalább olyan erősek, mint az egészséges felnőtt.</strong> Ez azt jelenti, hogy nehéz helyzetekben könnyen elragadnak az érzelmek vagy a belső kritikus hangja, és kevés belső erő marad a megnyugtatásra és a józan döntésre. Ez a sématerápia legjellemzőbb kiindulópontja – és pontosan ez az, amin a terápia dolgozik.");
    if (lv.vuln === 'hi' && lv.punitive === 'hi') out.push("A <strong>Sebezhető gyermek és a Büntető szülő</strong> együttes magas értéke klasszikus, fájdalmas páros: a belső kritikus azt a részt bünteti, amelyik amúgy is sérült. A legfontosabb lépés itt a kritikus hang megfékezése, és helyette a vigasztalás megtanulása.");
    if (lv.detached === 'hi' || lv.soother === 'hi') out.push("Erős nálad az <strong>elszakadó vagy öncsillapító védekezés</strong>: amikor az érzések túl nagyok, kikapcsolsz, elterelsz (munka, képernyő, evés, ingerek). Ez rövid távon véd, hosszú távon viszont elzár az érzelmeidtől és a kapcsolódástól.");
    return out;
  },
  skalak: {
    vuln: { jo: "lo", hi: "Gyakran kerülsz a <strong>Sebezhető gyermek</strong> állapotába: magány, szomorúság, félelem, tehetetlenség, elhagyatottság-érzés. Ez a rész azt hordozza, ami gyerekként nem kapott választ, és ma is vigasztalásra vár.", mid: "A Sebezhető gyermek időnként megjelenik, főleg veszteség, elutasítás vagy magány idején.", lo: "Ritkán érzed magad tehetetlenül sérülékenynek; a nehéz érzések nem söpörnek el.", tipHi: "Amikor ez a rész jelentkezik, ne terelj el azonnal. Kérdezd meg: hány évesnek érzem most magam, és mire lenne szüksége ennek a gyereknek? Mondd ki neki felnőttként, amit akkor senki nem mondott." },
    angry: { jo: "lo", hi: "Erős a <strong>Dühös gyermek</strong>: ha a szükségleteid nem teljesülnek, gyorsan feltámad a düh, a sértettség, a „ez igazságtalan” érzés. A düh jogos jelzés, de a kifejezése sokszor ellened dolgozik.", mid: "A düh időnként erősen jelentkezik, főleg ha igazságtalanságot vagy elhanyagolást érzel.", lo: "A Dühös gyermek ritkán veszi át az irányítást. Érdemes megnézni, hogy ez nyugalom vagy a düh elfojtása." , tipHi: "A düh mögött szinte mindig egy kielégítetlen szükséglet van. Mielőtt kifejezed, kérdezd meg: mire van most szükségem? Azt mondd ki, ne a vádat." },
    impulsive: { jo: "lo", cut: [2.99, 4], hi: "Erős az <strong>Impulzív/fegyelmezetlen gyermek</strong>: a pillanatnyi vágy vagy kellemetlenség könnyen felülírja a hosszú távú szándékot (evés, költés, halogatás, szavak).", mid: "Időnként az impulzus győz, főleg fáradtan vagy feszültségben.", lo: "Jól tudod késleltetni a vágyaidat. Ha nagyon alacsony, érdemes megnézni, marad-e hely a spontaneitásnak.", tipHi: "Iktass be késleltetést: 10 perc a késztetés és a tett között. Építs külső struktúrát ahelyett, hogy akaraterőre építenél." },
    happy: { jo: "hi", hi: "Erős a <strong>Boldog gyermek</strong>: gyakran éled meg a játékosságot, a kíváncsiságot, a kapcsolódás örömét. Ez a legfontosabb erőforrásod.", mid: "A Boldog gyermek jelen van, de nem mindig fér hozzá: stresszben könnyen háttérbe szorul.", lo: "Ritkán éled meg a gondtalan örömöt és a biztonságot. Ez gyakran nem hiány benned, hanem jel arra, hogy a többi mód elfoglalja a helyét.", tipLo: "Tervezz be hetente valamit, ami öncélú öröm: játék, mozgás, zene, természet, olyan emberek, akik mellett nevetsz. A Boldog gyermek gyakorlással erősödik." },
    compliant: { jo: "lo", hi: "Erős az <strong>Alávető (behódoló)</strong> mód: a konfliktus elkerülésére alkalmazkodsz, nem mondasz nemet, a saját igényeidet háttérbe szorítod.", mid: "Bizonyos kapcsolatokban vagy helyzetekben alkalmazkodsz a saját károdra.", lo: "Ritkán adod fel a saját igényeidet mások kedvéért.", tipHi: "Mondj nemet apró, alacsony tétű dolgokra, és figyeld meg a következményt. Gyakran sokkal enyhébb, mint amitől a mód fél." },
    detached: { jo: "lo", hi: "Erős az <strong>Elszakadó védő</strong>: nehéz helyzetben kikapcsolsz, üresnek, tompának érzed magad, távol tartod az érzéseket és az embereket.", mid: "Időnként kikapcsolsz, ha túl sok az érzelem.", lo: "Ritkán zárkózol el az érzéseid elől.", tipHi: "A kikapcsolást ne erővel törd át, hanem lassan: nevezz meg egy testi érzést, egy érzelmet. Biztonságos kapcsolatban gyakorold, hogy érzelemmel jelen maradsz." },
    soother: { jo: "lo", hi: "Erős az <strong>Elterelő öncsillapító</strong>: munkával, képernyővel, evéssel, ingerekkel, szerekkel nyugtatod magad, hogy ne érezd a fájdalmat.", mid: "Időnként elterelsz, ha valami túl nehéz.", lo: "Ritkán használsz elterelést a nehéz érzések ellen.", tipHi: "Figyeld meg, mi előzi meg az elterelést: melyik érzés elől menekülsz? Keress olyan megnyugtatást, ami nem kapcsol ki: beszélgetés, séta, légzés, írás." },
    grandiose: { jo: "lo", hi: "Erős a <strong>Túlkompenzáló önfelfújó</strong>: a sérülékenység ellen fölénnyel, kontrollal, versengéssel, különlegességgel védekezel.", mid: "Bizonyos helyzetekben (kritika, kudarc) fölénnyel védekezel.", lo: "Ritkán védekezel fölénnyel; nem kell bizonyítanod a különlegességedet.", tipHi: "Amikor a fölény jelentkezik, kérdezd meg: mi az a sérülékeny érzés, amit most nem akarok érezni? A fölény a páncél, nem a lényeg." },
    bully: { jo: "lo", hi: "Erős a <strong>Támadó</strong> mód: ha fenyegetve érzed magad, támadással, dominanciával, mások lekicsinylésével védekezel. Ez rövid távon véd, de kapcsolatokat rombol.", mid: "Feszült helyzetekben időnként támadásba lendülsz.", lo: "Ritkán védekezel támadással.", tipHi: "Ismerd fel a jeleket a testedben, mielőtt a támadás kitör. Lépj ki a helyzetből, és térj vissza, ha a sérülés mögötti érzést meg tudod nevezni." },
    punitive: { jo: "lo", hi: "Erős a <strong>Büntető szülő</strong>: kemény, megvető belső hang, ami a hibáidért büntet, szégyenít, olykor gyűlöletet is kelt magad iránt. Ez a hang a régi kritikusok visszhangja.", mid: "A belső kritikus időnként keményen szól, főleg hibák után.", lo: "A belső hangod nem büntető. Ez nagy erőforrás.", tipHi: "Írd le szó szerint, mit mond a büntető hang, és kérdezd meg: kinek a hangja ez? Válaszolj neki az egészséges felnőtt hangján: határozottan, nem alkudozva. A sématerápiában ennek a módnak a megfékezése központi cél." },
    demanding: { jo: "lo", hi: "Erős a <strong>Követelő szülő</strong>: magas mércék, folyamatos hajtás, „még nem elég” érzés. Nem feltétlenül büntet, de nem engedi a pihenést és az elégedettséget.", mid: "A belső követelő hang időnként erősen hajt.", lo: "Nem hajt túlzott belső követelés.", tipHi: "Tárgyalj vele: mi a reális mérce ebben a helyzetben? Ütemezz be pihenést úgy, mint egy kötelező feladatot, és figyeld, mi történik benned." },
    healthy: { jo: "hi", cut: [2.99, 4], hi: "Erős az <strong>Egészséges felnőtt</strong>: tudsz józanul dönteni, gondoskodni magadról, határokat húzni, és megtartani a nehéz érzéseket. Ez a legfontosabb belső erőforrásod.", mid: "Az Egészséges felnőtt jelen van, de nehéz helyzetekben könnyen háttérbe szorul.", lo: "Az Egészséges felnőtt még kevés teret kap. Ez nem hiány, hanem fejleszthető képesség – a sématerápia elsődleges célja ennek erősítése.", tipLo: "Készíts magadnak „egészséges felnőtt kártyát”: mit mondana egy bölcs, gondoskodó felnőtt, amikor a sebezhető részed szenved vagy a kritikus hang támad? Olvasd fel, amikor kell." },
    wise: { jo: "hi", hi: "Erős a <strong>Bölcs felnőtt</strong>: tágabb perspektívából látod a helyzeteket, és együttérzéssel tudsz viszonyulni magadhoz és másokhoz.", mid: "A bölcs, tágabb látásmód időnként elérhető.", lo: "A tágabb, bölcs nézőpont nehezen elérhető, főleg stresszben.", tipLo: "Nehéz helyzetben kérdezd meg: mit mondanék erről öt év múlva? Mit tanácsolnék egy barátomnak?" }
  },
  gyoker: [
    "A módok a gyerekkori tapasztalatokból születnek. A <strong>sérült gyermekmódok</strong> azokat az érzelmeket hordozzák, amelyek nem kaptak választ (félelem, magány, düh). A <strong>szülő módok</strong> a gondozók kritikus, büntető vagy követelő hangjának belsővé vált változatai. A <strong>megküzdő módok</strong> a túlélési stratégiák: behódolás, elszakadás, elterelés, túlkompenzálás – akkor ezek védtek.",
    "Az <strong>egészséges felnőtt</strong> abból nő ki, amit a gyerek a gondozóitól látott és kapott: megnyugtatást, határokat, józan döntéseket. Ahol ez hiányzott, ott a felnőtt rész később, tudatos munkával építhető fel – terápiában a terapeuta egy ideig „kölcsönadja” ezt a funkciót, amíg belsővé nem válik."
  ],
  mindennap: [
    "A módváltások gyorsak: egy kritikus megjegyzés a munkahelyen a Sebezhető gyermeket aktiválja, amit azonnal követhet a Büntető szülő („persze, mert béna vagy”), majd az Elterelő öncsillapító (este evés, sorozat). Kívülről ebből csak a viselkedés látszik – belül egy egész szereposztás zajlik.",
    "Párkapcsolatban gyakran a két fél módjai kapcsolódnak egymásba: az egyik Dühös gyermeke a másik Elszakadó védőjét hívja elő, ami az elsőt még dühösebbé teszi. Ha meg tudjátok nevezni, „melyik részed” beszél, a konfliktus sokkal kezelhetőbbé válik."
  ],
  fennmarad: "A megküzdő módok rövid távon csökkentik a fájdalmat, ezért megerősítődnek, de közben megakadályozzák, hogy a sebezhető rész valódi választ kapjon. A belső kritikus pedig minden hibát bizonyítéknak használ.",
  lepesek: [
    "<strong>Nevezd meg a módokat.</strong> Adj saját nevet a fő módjaidnak („a kis Józsi”, „a bíró”, „a pajzs”). Napi egyszer kérdezd meg: ki volt ma a volánnál?",
    "<strong>Módnapló.</strong> Egy nehéz helyzet után írd le: mi indította, melyik mód jelent meg, mit érzett, mit csinált, és mit tett volna az egészséges felnőtt.",
    "<strong>A kritikus megfékezése.</strong> A büntető és követelő hangnak ne igazat adj és ne vitatkozz vele végtelenül: határozottan állítsd le, mint egy bántalmazót.",
    "<strong>A sebezhető rész vigasztalása.</strong> Képzeld el a gyerekkori önmagadat, és mondd neki, amire szüksége van. Elsőre idegennek tűnhet; ez a leggyorsabban ható gyakorlat.",
    "<strong>Sématerápia.</strong> A székmunka és a képzeleti átírás kifejezetten a módokkal dolgozik, és erős gyermek- vagy szülőmódoknál a leghatékonyabb módszer."
  ],
  kerdesek: [
    "Melyik módodban töltöd a legtöbb időt egy átlagos nehéz napon?",
    "Kinek a hangja szólal meg benned, amikor hibázol?",
    "Mikor érezted utoljára, hogy az egészséges felnőtt van a volánnál – és mi segítette?"
  ]
};

D.tas = {
  jo: "lo",
  cim: "Az érzelmi szótárad mélyebben",
  bevezeto: [
    "A TAS-20 az <strong>alexitímiát</strong> méri: azt, mennyire nehéz felismerni, megkülönböztetni és szavakba önteni az érzelmeket. Szó szerint „szavak nélküli érzelmek”. Nem azt jelenti, hogy valaki nem érez – sokszor nagyon is sokat érez, csak nem tudja, mit. Az érzés gyakran testi feszültségként, nyugtalanságként, fáradtságként, vagy „valami nem stimmel” élményként jelenik meg.",
    "Három része van: az <strong>érzelmek azonosításának nehézsége</strong> (mit érzek most?), az <strong>érzelmek leírásának nehézsége</strong> (hogyan mondom el?) és a <strong>kifelé irányuló gondolkodás</strong> (a figyelem a külső, gyakorlati dolgokon van, a belső világ kevésbé érdekes). Az alexitímia nem betegség, hanem egy vonás, amely tanulással fejleszthető – és nagyon sok más nehézség (szorongás, evés, testi tünetek, párkapcsolati elakadás) mögött ott van."
  ],
  skalak: {
    total: { cut: [51, 61], hi: "Az összpontszámod a kutatásokban használt alexitímia-küszöb (61) körül vagy felett van. Ez azt jelzi, hogy az érzelmi szótárad jelentősen korlátozott: az érzések gyakran testi feszültségként vagy általános rossz közérzetként jelentkeznek, és nehéz eljutni a pontos névig.", mid: "Az összpontszámod a „lehetséges alexitímia” tartományban van (52–60): bizonyos érzelmeket, főleg a bonyolultabbakat vagy erősebbeket nehéz azonosítani és kimondani.", lo: "Az összpontszámod nem utal alexitímiára: általában fel tudod ismerni és ki tudod fejezni, mit érzel." },
    DIF: { hi: "Nehéz <strong>azonosítani</strong>, mit érzel: gyakran csak annyit tudsz, hogy „rossz” vagy „feszült vagyok”, vagy az érzelmet testi tünetként éled meg (gyomor, mellkas, fejfájás). Ez a leginkább terhelő része az alexitímiának, mert a nem azonosított érzelmet nehéz szabályozni.", mid: "Időnként nehéz eligazodni az érzéseiden, főleg erős vagy kevert érzelmeknél.", lo: "Általában tudod, mit érzel, és meg tudod különböztetni az érzelmeket a testi állapotoktól.", tipHi: "Napi 3 érzelmi check-in: mit érzek, hol a testemben, mekkora (1–10)? Használj érzelemkereket; a „rossz” helyett keress pontosabb szót." },
    DDF: { cut: [9, 14], hi: "Nehéz <strong>szavakba önteni</strong> az érzéseidet mások felé. Ez a kapcsolatokban gyakran félreértéshez vezet: a partner nem tudja, mi zajlik benned, és távolinak vagy hidegnek érezhet.", mid: "Bizonyos érzelmeket vagy bizonyos emberek felé nehezebb kimondani, mit érzel.", lo: "Jól ki tudod fejezni az érzéseidet szavakkal.", tipHi: "Gyakorold írásban először: napló, üzenet, amit nem küldesz el. Utána egy biztonságos emberrel egy mondatban: „most … érzek, mert …”." },
    EOT: { hi: "Erős a <strong>kifelé irányuló gondolkodás</strong>: a figyelmed főleg a gyakorlati, külső dolgokon van, a belső élmények elemzése kevésbé érdekel vagy idegen. Ez a munkában erősség lehet, a kapcsolatokban viszont felszínessé teheti a kommunikációt.", mid: "A gondolkodásod vegyes: néha befelé is figyelsz, de a gyakorlati fókusz erős.", lo: "Kíváncsi vagy a belső világodra, szívesen gondolkodsz az érzéseiden és a motivációidon.", tipHi: "Egy héten át, minden este egy kérdés: mi volt ma a legerősebb érzésem, és miért? A belső kíváncsiság gyakorlással nő." }
  },
  gyoker: [
    "Az érzelmi szótár a kisgyermekkorban tanulódik meg, abban, ahogyan a gondozók <strong>tükrözik</strong> a gyerek állapotát: „látom, mérges vagy, mert elvették a játékodat”. Ahol ez a tükrözés hiányzott – mert a szülők maguk sem beszéltek érzelmekről, mert az érzéseket leállították („ne sírj”), vagy mert a családban túlélés volt a fő téma –, ott a gyerek nem kapott szavakat a belső állapotaihoz.",
    "Szerepet játszhat a trauma is: ha egy érzelem túl fájdalmas volt, a rendszer megtanulhatta tompítani. Biológiai és neurológiai tényezők is hozzájárulnak (pl. autizmus spektrum, egyes neurológiai állapotok), és a nemi szerepek is: a fiúk gyakran kevesebb érzelmi szót tanulnak."
  ],
  mindennap: [
    "Az alexitímia gyakran testi tünetekben jelenik meg (feszültség, fáradtság, emésztési panaszok, fejfájás), mert az érzelem a testben marad. Gyakori a <strong>külső szabályozás</strong>: evés, munka, mozgás, képernyő, szerek, amelyekkel a névtelen feszültséget csillapítod.",
    "A kapcsolatokban a partner gyakran hiányolja az érzelmi elérhetőséget, te pedig nem érted, mit vár. Konfliktusban könnyen racionális érvekkel válaszolsz egy érzelmi kérdésre, ami a másikat még jobban frusztrálja."
  ],
  fennmarad: "Mivel a nem azonosított érzelmet nehéz kimondani, ritkán kapsz rá választ, így nincs alkalom gyakorolni. A külső szabályozó viselkedések rövid távon megoldják a feszültséget, ezért nem keletkezik igény a belső szótár fejlesztésére.",
  lepesek: [
    "<strong>Érzelemkerék.</strong> Tedd ki a telefonod háttérképeként vagy a hűtőre. Naponta többször válassz egy szót.",
    "<strong>Test → érzelem.</strong> Ha testi feszültséget érzel, kérdezd meg: ha ennek a feszültségnek szava lenne, mi lenne? Félelem, düh, szomorúság, szégyen?",
    "<strong>Utólagos elemzés.</strong> Egy erős reakció után írd le: mi történt, mit éreztem a testemben, mit gondoltam, mit csináltam. Az érzelem nevét gyakran utólag könnyebb megtalálni.",
    "<strong>Kreatív kifejezés.</strong> Zene, mozgás, rajz – olyan csatornák, ahol az érzelem szavak nélkül is kifejeződhet, és onnan könnyebb eljutni a szóig.",
    "<strong>Terápia.</strong> Az érzelemfókuszú és a mentalizáció-alapú terápiák kifejezetten az érzelmi szótár fejlesztésére épülnek."
  ],
  kerdesek: [
    "Hogyan beszéltek a családodban az érzésekről – ha beszéltek?",
    "Milyen testi jelből veszed észre leggyakrabban, hogy valami nincs rendben?",
    "Melyik érzelmet a legnehezebb felismerned vagy kimondanod?"
  ]
};

})(readings);

/* Mélyelemzés: funkcio.html — IIEF-15, PEDT, SDI-2, DES-II */
(function(D){

D.iief = {
  jo: "hi",
  cim: "A szexuális funkciód mélyebben",
  bevezeto: [
    "Az IIEF-15 a férfi szexuális funkció öt területét méri az elmúlt négy hétre vonatkozóan: <strong>erekció</strong>, <strong>orgazmus</strong>, <strong>vágy</strong>, <strong>a közösülással való elégedettség</strong> és az <strong>általános szexuális elégedettség</strong>. Ezeket érdemes külön-külön olvasni: lehet, hogy a vágy erős, de az erekció bizonytalan, vagy a funkció rendben van, mégis alacsony az elégedettség – és mindegyik másfajta megoldás felé mutat.",
    "Fontos, hogy a szexuális működés <strong>biopszichoszociális</strong> jelenség: egyszerre függ az érrendszertől, a hormonoktól, az idegrendszertől, a gyógyszerektől, az alvástól és a stressztől, valamint a teljesítményszorongástól, az önképtől és a kapcsolat minőségétől. Egy alacsony pontszám tehát nem „kudarc”, hanem információ arról, hol érdemes vizsgálódni. Az erekciós nehézség ráadásul sokszor az érrendszeri egészség korai jelzője, ezért orvosi szempontból is érdemes komolyan venni."
  ],
  skalak: {
    EF: { cut: [16, 26], hi: "Az erekciós funkciód a tesztben nem jelez nehézséget (26–30 pont). Az erekció általában megbízhatóan kialakul és fennmarad.", mid: "Az erekciós funkciód enyhe vagy enyhe–közepes nehézséget jelez (17–25 pont). Ez gyakran helyzetfüggő: stressz, fáradtság, alkohol, új partner vagy teljesítményszorongás mellett jobban előjön.", lo: "Az erekciós funkciód közepes vagy súlyos nehézséget jelez (16 pont vagy kevesebb). Ez érdemes orvosi kivizsgálásra (urológus, andrológus), mert gyakran kezelhető, és a háttérben érrendszeri, hormonális vagy gyógyszeres ok is állhat.", tipLo: "Kérj orvosi kivizsgálást (vérnyomás, vércukor, koleszterin, tesztoszteron, gyógyszerek áttekintése). A reggeli erekció jelenléte segíthet elkülöníteni a pszichés és testi hátteret." },
    OF: { hi: "Az orgazmus és az ejakuláció általában rendben működik.", mid: "Az orgazmus időnként nehezebben vagy kevésbé kielégítően jön létre.", lo: "Az orgazmus rendszeresen nehéz vagy elmarad. Ennek lehet gyógyszeres (pl. egyes antidepresszánsok), hormonális vagy pszichés háttere.", tipLo: "Nézd át orvossal a szedett gyógyszereket. A figyelem, a stimuláció módja és a teljesítménynyomás csökkentése gyakran sokat számít." },
    SD: { hi: "A szexuális vágyad erős és gyakori.", mid: "A vágyad közepes, időszakonként változó.", lo: "A vágyad alacsony. Ennek gyakori okai a stressz, a kimerültség, a depresszió, a kapcsolati feszültség, egyes gyógyszerek és az alacsony tesztoszteron.", tipLo: "Figyeld meg, mikor erősebb és mikor gyengébb a vágyad, és mi változik ilyenkor (alvás, stressz, kapcsolat). Tartósan alacsony vágynál érdemes hormonvizsgálatot is kérni." },
    IS: { hi: "A közösüléssel kapcsolatos elégedettséged magas.", mid: "A közösüléssel közepesen vagy változóan vagy elégedett.", lo: "A közösüléssel alacsony az elégedettséged. Ez lehet a funkcióból fakadó, de lehet a kapcsolati vagy kommunikációs elégedetlenség jele is.", tipLo: "Beszélj a partnereddel arról, mi esik jól és mi nem – a szexuális elégedettség egyik legerősebb előrejelzője a nyílt kommunikáció." },
    OS: { hi: "Az általános szexuális életeddel elégedett vagy.", mid: "A szexuális életeddel részben vagy elégedett.", lo: "Általánosságban elégedetlen vagy a szexuális életeddel. Ez gyakran a kapcsolat, az önkép vagy a stressz felől érdemes megnézni, nem csak a funkció felől.", tipLo: "Fogalmazd meg, mi hiányzik: gyakoriság, közelség, változatosság, könnyedség, biztonság? A pontos megnevezés a megoldás első lépése." }
  },
  gyoker: [
    "Az erekciós és szexuális nehézségek hátterében gyakran több tényező áll egyszerre. A <strong>testi</strong> oldal: érrendszeri állapot, cukorbetegség, magas vérnyomás, dohányzás, túlsúly, alváshiány, alkohol, egyes gyógyszerek (vérnyomáscsökkentők, antidepresszánsok), hormonális eltérések. A <strong>pszichés</strong> oldal: teljesítményszorongás, stressz, depresszió, önértékelés, korábbi negatív tapasztalatok.",
    "Gyakran egy testi ok indít el egy pszichés kört: egy-két sikertelen alkalom után megjelenik a „mi lesz, ha megint” félelem, a figyelem a teljesítményre szűkül (spectatoring), ami tovább rontja a működést. A <strong>kapcsolati</strong> tényezők – feszültség, kimondatlan konfliktus, nyomás – szintén erősen hatnak."
  ],
  mindennap: [
    "A szexuális nehézség ritkán marad a hálószobában: érintheti az önértékelést, a férfiasság-élményt, az intimitás kerülését, és a kapcsolatban feszültséget, távolodást okozhat. A partner gyakran saját magára vonatkoztatja („nem vagyok elég vonzó”), ha nem beszéltek róla.",
    "A teljesítményszorongás jellegzetes jele, hogy egyedül (vagy reggel) minden működik, partnerrel viszont nem; ez erős jelzés arra, hogy a pszichés tényezők nagy szerepet játszanak."
  ],
  fennmarad: "A teljesítményszorongás önfenntartó: minél inkább figyeled, működik-e, annál kevésbé működik. Az intimitás kerülése pedig elveszi a lehetőséget a pozitív tapasztalatokra.",
  lepesek: [
    "<strong>Orvosi kivizsgálás.</strong> Különösen tartós vagy erős nehézségnél: vérnyomás, vércukor, lipidek, hormonok, gyógyszerek. Ez nem szégyen, hanem egészségügyi rutin.",
    "<strong>Életmód.</strong> Alvás, rendszeres mozgás, kevesebb alkohol, dohányzás elhagyása – ezek az erekciós funkcióra mérhetően hatnak.",
    "<strong>A teljesítmény helyett az élmény.</strong> Az érzéki fókusz (sensate focus) gyakorlatok a közösülés nyomása nélkül építik újra az érintés és az izgalom biztonságát.",
    "<strong>Kommunikáció.</strong> Beszélj a partnereddel nyugodt helyzetben, nem a hálószobában. A „mi” közös feladatává tett nehézség sokkal kisebb terhet jelent.",
    "<strong>Szexuálterápia.</strong> Pszichés vagy kapcsolati háttérnél a szexuálterápia kifejezetten hatékony, akár gyógyszeres kezeléssel kombinálva."
  ],
  kerdesek: [
    "Milyen helyzetekben működik jól, és milyenekben nehezebben?",
    "Mire figyelsz szex közben: az élményre vagy arra, hogy „működik-e”?",
    "Beszéltél-e erről a partnereddel vagy orvossal – és ha nem, mi tart vissza?"
  ]
};

D.pedt = {
  jo: "lo",
  cim: "Az időzítés mélyebben",
  bevezeto: [
    "A PEDT a korai magömlés (PE) öt jellemzőjét méri: <strong>a késleltetés nehézségét</strong>, <strong>a túl gyors ejakulációt</strong>, <strong>a minimális ingerre bekövetkező ejakulációt</strong>, <strong>a frusztrációt</strong> és <strong>a partner elégedetlenségével kapcsolatos aggodalmat</strong>. A teszt tehát nem csak az időt, hanem a kontroll-élményt és a megélt terhet is vizsgálja: a probléma ott kezdődik, ahol a kontroll hiánya rendszeresen frusztrációt vagy feszültséget okoz.",
    "A korai magömlés a leggyakoribb férfi szexuális nehézség; becslések szerint a férfiak jelentős része tapasztalja valamikor. Két formáját különítik el: az <strong>élethosszig tartót</strong> (mindig így volt) és a <strong>szerzettet</strong> (később alakult ki, gyakran stressz, szorongás, erekciós nehézség vagy prosztata-probléma mellett). A kezelési lehetőségek jók, és sok esetben viselkedéses technikákkal is jelentős javulás érhető el."
  ],
  skalak: {
    total: { cut: [8, 11], hi: "Az összpontszámod (11 vagy több) a korai magömlés tartományába esik. A kontroll hiánya rendszeresen jelen van, és ez feszültséget vagy frusztrációt okoz.", mid: "Az összpontszámod (9–10) határeset: időnként jelentkezik a nehézség, de nem állandóan.", lo: "Az összpontszámod (8 vagy kevesebb) nem utal korai magömlésre: általában van kontrollod az időzítés felett.", tipHi: "A „start–stop” és a „squeeze” technika rendszeres gyakorlása (először egyedül, majd partnerrel) javítja az izgalom felismerését és a kontrollt. Tartós nehézségnél urológus vagy szexuálterapeuta segíthet, gyógyszeres lehetőségek is vannak." }
  },
  gyoker: [
    "Az élethosszig tartó formában szerepet játszhat a biológiai érzékenység (szerotonin-rendszer, a péniszérzékenység, genetikai tényezők) és a korai tanulási tapasztalatok: ha a szexuális élmények rendszeresen sietve, a lebukás félelmében zajlottak, a test „megtanulja” a gyorsaságot.",
    "A szerzett formában gyakori a szorongás, a stressz, a kapcsolati feszültség, az erekciós nehézség (a gyors ejakuláció ilyenkor „menekülés” az erekció elvesztése elől), a pajzsmirigy-problémák és a prosztatagyulladás. A teljesítményszorongás mindkét formát felerősíti."
  ],
  mindennap: [
    "A korai magömlés gyakran erős szégyennel jár, és az intimitás kerüléséhez vezethet. Sok férfi a partner elégedetlenségétől fél, miközben a partnerek gyakran sokkal kevésbé az időt, inkább a kapcsolódás hiányát vagy a visszahúzódást élik meg terhesnek.",
    "A szex teljesítményként való megélése (a „kibírni” fókusz) gyakran éppen a szorongást és ezzel a gyorsaságot erősíti."
  ],
  fennmarad: "A szorongás felgyorsítja az izgalmat, a gyors ejakuláció pedig újabb szorongást kelt a következő alkalom előtt. Az intimitás kerülése miatt kevés gyakorlási lehetőség van.",
  lepesek: [
    "<strong>Izgalom-tudatosság.</strong> Tanuld meg felismerni az izgalom szintjeit egy 1–10-es skálán, és a „pont, ahonnan nincs visszaút” előtti pillanatot.",
    "<strong>Viselkedéses technikák.</strong> Start–stop, squeeze, lassabb tempó, légzés, medencefenék-tudatosság – ezek rendszeres gyakorlással mérhetően javítják a kontrollt.",
    "<strong>A szex újradefiniálása.</strong> A szex nem csak a közösülésből áll; az élvezet és a kapcsolódás sokféleképpen megvalósulhat, ami csökkenti a nyomást.",
    "<strong>Kommunikáció a partnerrel.</strong> A titkolózás helyett a közös megoldáskeresés csökkenti a szorongást.",
    "<strong>Szakember.</strong> Tartós nehézségnél urológus (testi okok, gyógyszeres lehetőségek) és szexuálterapeuta (viselkedéses és pszichés munka)."
  ],
  kerdesek: [
    "Mindig így volt, vagy egy időszaktól kezdődött?",
    "Mit érzel közvetlenül a szexuális helyzet előtt: izgalmat vagy szorongást?",
    "Hogyan beszélt erről a partnered – vagy beszéltetek-e róla egyáltalán?"
  ]
};

D.sdi = {
  cim: "A vágyad mélyebben",
  bevezeto: [
    "Az SDI-2 a szexuális vágyat két irányban méri: a <strong>partneri (diádikus) vágyat</strong>, vagyis a vágyat egy másik ember iránt és vele együtt, és a <strong>szóló vágyat</strong>, a magányos szexuális aktivitás iránti vágyat. A kettő nem ugyanaz: lehet erős a szóló vágy, miközben a partneri gyenge (ez gyakran a kapcsolatról, nem a libidóról szól), vagy fordítva.",
    "A vágy nem állandó mennyiség. A modern szexológia szerint két formája van: a <strong>spontán vágy</strong>, amely „magától” megjelenik, és a <strong>reaktív vágy</strong>, amely az érintés, a közelség, az izgalom hatására ébred. Sok embernél – különösen hosszú kapcsolatban – a reaktív forma a jellemző, és ez teljesen egészséges. Az alacsony spontán vágy tehát nem feltétlenül probléma."
  ],
  skalak: {
    D: { cut: [25, 39], hi: "Erős a partneri vágyad: gyakran gondolsz a partnerrel közös szexualitásra, és fontos számodra.", mid: "A partneri vágyad közepes, a helyzettől és a kapcsolat állapotától függően változik.", lo: "A partneri vágyad alacsony. Ez sokszor nem a libidó hiánya, hanem a kapcsolati feszültség, a stressz, a kimerültség, a rutin vagy egy kimondatlan konfliktus jele.", tipLo: "Figyeld meg, hogy a szóló vágyad is alacsony-e. Ha nem, a kapcsolat felől érdemes keresni: közelség, sértettség, kommunikáció, újdonság." },
    S: { cut: [19, 29], hi: "Erős a szóló vágyad: a magányos szexualitás rendszeres része az életednek.", mid: "A szóló vágyad közepes.", lo: "A szóló vágyad alacsony. Ez lehet személyes preferencia, de lehet a stressz, a kimerültség, a hormonok vagy a szexualitással kapcsolatos szégyen jele is." }
  },
  profil: function(r, lv){
    if (lv.D === 'lo' && (lv.S === 'mid' || lv.S === 'hi')) return ["<strong>A partneri vágyad alacsonyabb, mint a szóló vágyad.</strong> Ez gyakori mintázat, és általában azt jelzi, hogy a libidó maga megvan, de a partneri helyzetben valami gátolja: feszültség, teljesítménynyomás, kimondatlan sértettség, a közelség kerülése, vagy egyszerűen a rutin. A kérdés tehát nem az, hogy „mi a baj velem”, hanem hogy mi történik a kapcsolatban."];
    if (lv.D === 'lo' && lv.S === 'lo') return ["<strong>Mindkét vágyformád alacsony.</strong> Ez általános libidócsökkenésre utalhat, aminek gyakori okai a krónikus stressz, a kimerültség, az alváshiány, a depresszió, egyes gyógyszerek és hormonális tényezők. Ha ez új állapot és zavar, érdemes orvossal is átnézni."];
    return [];
  },
  gyoker: [
    "A vágyat biológiai tényezők (hormonok, gyógyszerek, alvás, egészség), pszichés tényezők (stressz, hangulat, önkép, szégyen, trauma) és kapcsolati tényezők (közelség, biztonság, konfliktus, újdonság, vonzalom) együtt alakítják. A <strong>kettős kontroll modell</strong> szerint a vágyat egy gázpedál (izgalmi ingerek) és egy fék (gátló tényezők: stressz, félelem, feszültség) együtt szabályozza – az alacsony vágy gyakran nem a gáz hiánya, hanem a túl erős fék.",
    "A gyerekkori és kulturális üzenetek a szexualitásról (bűn, veszély, szégyen, vagy épp teljesítmény) szintén mélyen befolyásolják, mennyire engedheted meg magadnak a vágyat."
  ],
  mindennap: [
    "A vágyeltérés a párkapcsolatok egyik leggyakoribb konfliktusforrása. A magasabb vágyú fél gyakran elutasítva érzi magát, az alacsonyabb vágyú fél nyomás alatt – és a nyomás tovább csökkenti a vágyat.",
    "Hosszú kapcsolatban a vágy gyakran a biztonság és az újdonság egyensúlyán múlik: a túl sok összeolvadás csökkentheti, a különállás, a játékosság és az új élmények erősíthetik."
  ],
  fennmarad: "A vágyeltérés körüli feszültség (nyomás – elutasítás – sértettség) maga is fékként működik, ami tovább csökkenti a vágyat.",
  lepesek: [
    "<strong>Fékek és gázpedálok.</strong> Írd le, mi kapcsolja be a vágyadat és mi oltja ki. A legtöbb embernél a fékek csökkentése többet hoz, mint a gáz erősítése.",
    "<strong>Reaktív vágy elfogadása.</strong> Ha nálad a vágy inkább a közelség hatására ébred, ez nem probléma: tudatosan teremtsetek helyzeteket az érintésre nyomás nélkül.",
    "<strong>Stressz és alvás.</strong> A krónikus stressz és az alváshiány a vágy egyik leggyakoribb kioltója.",
    "<strong>Kommunikáció.</strong> Beszéljetek a vágyról vád és nyomás nélkül: mit szeretnél, mi segítene, mi akadályoz?",
    "<strong>Szakember.</strong> Tartós, zavaró vágycsökkenésnél orvosi (hormonok, gyógyszerek) és szexuálterápiás segítség is lehetséges."
  ],
  kerdesek: [
    "Milyen helyzetben érezted utoljára erősnek a vágyadat?",
    "Mi működik nálad fékként: stressz, fáradtság, feszültség, szégyen?",
    "Hogyan beszéltek a vágyról a kapcsolatodban?"
  ]
};

D.des = {
  jo: "lo",
  cim: "A disszociatív élmények mélyebben",
  bevezeto: [
    "A DES-II azt méri, milyen gyakran fordulnak elő a <strong>disszociatív élmények</strong> a mindennapjaidban. A disszociáció egy természetes, kontinuumon elhelyezkedő folyamat: a tudat, az emlékezet, az identitás vagy az észlelés egyes részei elválnak egymástól. Enyhe formái mindenkinél előfordulnak (elmerülés egy filmben, „robotpilóta” vezetés közben), erősebb formái viszont gyakran a túlterhelés és a trauma elleni védekezést jelzik.",
    "Három fő területe van: az <strong>abszorpció</strong> (elmerülés, beszűkült figyelem), az <strong>amnéziás élmények</strong> (emlékezeti kiesések) és a <strong>deperszonalizáció/derealizáció</strong> (idegennek, valószerűtlennek érezni magad vagy a környezetet). A DES <strong>szűrőeszköz, nem diagnózis</strong>: a magas pontszám azt jelzi, hogy érdemes alaposabban megvizsgálni a háttért, de önmagában nem dönt el semmit."
  ],
  skalak: {
    total: { cut: [10, 30], hi: "Az átlagpontszámod 30 vagy magasabb, ami a kutatásokban a további vizsgálatot indokló küszöb. Ez gyakran a stressz és a trauma feldolgozásával összefüggő, jelentős disszociatív élményekre utal. Mindenképpen érdemes traumatudatos szakemberrel átbeszélni.", mid: "Az átlagpontszámod a közepes tartományban van: a disszociatív élmények jelen vannak, főleg stresszben, de nem uralják a mindennapokat.", lo: "Az átlagpontszámod alacsony: a disszociatív élmények ritkák, a mindennapokban jellemző tartományban vannak.", tipHi: "Ez a terület szakemberrel együtt dolgozható fel biztonságosan. Keress traumatudatos pszichoterapeutát vagy pszichiátert, és mutasd meg neki ezt az eredményt." },
    ABS: { cut: [15, 35], hi: "Gyakran merülsz el annyira egy tevékenységben vagy a gondolataidban, hogy a környezet kiesik. Ez egyrészt képesség (kreativitás, fókusz), másrészt menekülőút is lehet a nehéz érzések elől.", mid: "Időnként erősen elmerülsz, de vissza tudsz térni.", lo: "Ritkán merülsz el annyira, hogy elveszítsd a kapcsolatot a környezettel." },
    AMN: { cut: [10, 30], hi: "Gyakran fordulnak elő emlékezeti kiesések: nem emlékszel, hogyan kerültél valahova, vagy mit csináltál egy időszakban. Ez a disszociáció komolyabb jele, és mindenképpen szakmai figyelmet érdemel.", mid: "Időnként előfordulnak emlékezeti kiesések, főleg stresszben.", lo: "Ritkák az emlékezeti kiesések.", tipHi: "Vezess naplót az emlékezeti kiesésekről (mikor, milyen helyzetben), és vidd el szakemberhez. Ennek a területnek a feltárása szakmai segítséget igényel." },
    DPD: { cut: [10, 30], hi: "Gyakran érzed úgy, hogy kívülről nézed magad, a tested vagy a környezeted valószerűtlen, mintha álomban lennél. Ez a túlterhelt idegrendszer védekezése: amikor a valóság túl sok, a rendszer „lecsavarja a hangerőt”.", mid: "Időnként megjelenik az idegenség vagy valószerűtlenség érzése, főleg stresszben vagy fáradtan.", lo: "Ritkán érzed magad vagy a környezeted idegennek.", tipHi: "Földelő gyakorlatok: 5-4-3-2-1 (öt dolog, amit látsz, négy, amit hallasz…), hideg víz a kézen, a talp érzése a földön. Ezek visszahoznak a jelenbe." }
  },
  gyoker: [
    "A disszociáció a legtöbbször <strong>védekező mechanizmus</strong>: amikor egy helyzet elviselhetetlen és nincs menekvés, a tudat „leválasztja” magát a tapasztalatról. Gyerekkorban ez különösen gyakori, ha a gyerek ismétlődő, ijesztő helyzetekben volt (bántalmazás, elhanyagolás, kiszámíthatatlan vagy ijesztő gondozó), mert a gyerek nem tud elmenekülni. A disszociáció akkor a túlélés eszköze volt.",
    "Felnőttkorban a disszociatív élményeket erősítheti a krónikus stressz, az alváshiány, a szorongás, a pánik és egyes szerek. Az abszorpció részben vonásszerű is: egyes emberek természetüknél fogva hajlamosabbak az elmerülésre."
  ],
  mindennap: [
    "A disszociáció gyakran észrevétlen: „kiesések” beszélgetés közben, időérzék elvesztése, robotpilóta, a test vagy az érzések tompasága. Kapcsolatokban a partner úgy élheti meg, hogy „nem vagy jelen”, konfliktusban pedig hirtelen elérhetetlenné válsz.",
    "Gyakran együtt jár a nehéz érzések, emlékek vagy helyzetek kerülésével, és a szorongással vagy depresszióval."
  ],
  fennmarad: "A disszociáció rövid távon csökkenti az elviselhetetlen érzéseket, ezért a rendszer egyre könnyebben nyúl hozzá – még akkor is, ha a veszély már elmúlt.",
  lepesek: [
    "<strong>Szakmai segítség.</strong> Magas pontszámnál, különösen emlékezeti kieséseknél, keress traumatudatos szakembert. Ezt a területet nem érdemes egyedül feltárni.",
    "<strong>Földelés.</strong> Tanulj meg néhány földelő technikát (érzékszervi figyelem, légzés, mozgás), és használd, amikor a valószerűtlenség érzése megjelenik.",
    "<strong>Kiváltók felismerése.</strong> Vezess naplót: milyen helyzetekben, érzésekben, emberek mellett jelentkezik a disszociáció?",
    "<strong>Biztonság és stabilitás.</strong> Rendszeres alvás, napirend, biztonságos kapcsolatok – a traumafeldolgozás első lépése mindig a stabilizáció.",
    "<strong>Gyengéd tempó.</strong> A disszociáció a túlterhelés jele; a cél nem az, hogy erővel áttörd, hanem hogy fokozatosan több biztonságot építs."
  ],
  kerdesek: [
    "Milyen helyzetekben veszed észre, hogy „nem vagy ott”?",
    "Mi segít visszatérni a jelenbe?",
    "Van-e olyan időszak az életedben, amire kevésbé emlékszel?"
  ],
  megjegyzes: "A DES-II szűrőeszköz, nem diagnózis; a 30-as küszöb a kutatásokban a további vizsgálat jelzésére szolgál."
};

})(readings);

/* Mélyelemzés: kotodes-melyterkep.html — Kötődési mélytérkép */
(function(D){

D.kotodes = {
  cim: "A kötődési térképed mélyebben",
  bevezeto: [
    "A kötődési mélytérkép az ECR-R két alapdimenzióját – <strong>szorongás</strong> és <strong>elkerülés</strong> – egészíti ki további területekkel, köztük a <strong>szerzett biztonsággal</strong>. A szorongás azt mutatja, mennyire figyel a rendszered a kapcsolat elvesztésének jeleire; az elkerülés azt, mennyire kényelmetlen a közelség és a függés; a szerzett biztonság pedig azt, mennyire tudtad a nehéz korai tapasztalatok ellenére (vagy után) felépíteni a biztonságos kötődés képességeit: a javítást, a bizalmat, az érzelmi megnyílást.",
    "A „szerzett biztonság” fogalma a kötődéskutatás egyik legreménykeltőbb eredménye: azok az emberek, akik bizonytalan kötődési háttérből jönnek, de feldolgozták és megértették a történetüket, felnőttként ugyanúgy biztonságosan kötődhetnek, és ugyanúgy biztonságot adhatnak a gyerekeiknek, mint akik eleve biztonságos háttérből jöttek. (Ez a mélytérkép saját, nem validált eszköz; az ECR-R-rel együtt érdemes olvasni.)"
  ],
  profil: function(r, lv){
    var out = [];
    if (r.h) out.push("<strong>A térkép szerinti mintád: " + r.h + ".</strong> Ez a jelenlegi működésed pillanatképe, nem végleges besorolás.");
    if (lv.earned === 'hi' && (lv.anxiety !== 'lo' || lv.avoidance !== 'lo')) out.push("<strong>Magas szerzett biztonság mellett még jelen van a szorongás vagy az elkerülés.</strong> Ez gyakori és jó jel: a régi minta még aktiválódik, de már vannak eszközeid a javításra. A munka itt nem a minta eltüntetése, hanem az, hogy a javítás egyre gyorsabb és természetesebb legyen.");
    if (lv.earned === 'lo' && (lv.anxiety === 'hi' || lv.avoidance === 'hi')) out.push("<strong>Erős szorongás vagy elkerülés, alacsony szerzett biztonság mellett.</strong> A régi minta még erősen vezet, és kevés belső eszköz van a javításra. Ez a legjobb kiindulópont egy célzott munkához: a biztonságos kapcsolatok (terápiás és személyes) itt hozzák a legnagyobb változást.");
    return out;
  },
  skalak: {
    anxiety: { jo: "lo", hi: "Erős a kötődési <strong>szorongás</strong>: a kapcsolat elvesztésének jeleire nagyon érzékeny vagy, a bizonytalanságot nehezen viseled, és a megnyugtatás iránti igényed erős.", mid: "A kötődési szorongás közepes: stresszben, távolságban, konfliktusban erősödik fel.", lo: "Kevés a kötődési szorongás: a kapcsolat stabilitásában általában bízol.", tipHi: "Tanuld meg a megnyugtatást belülről is: légzés, mozgás, barátok, napló – minél több forrás, annál kevésbé lesz a partner az egyetlen szabályozód." },
    avoidance: { jo: "lo", hi: "Erős a kötődési <strong>elkerülés</strong>: a közelség, a függés és az érzelmi megnyílás feszültséget kelt; az önállóság biztonságot ad.", mid: "Az elkerülés közepes: bizonyos helyzetekben (sebezhetőség, elköteleződés, konfliktus) visszahúzódsz.", lo: "Kevés az elkerülés: kényelmes számodra a közelség és a támaszkodás.", tipHi: "Gyakorolj apró sebezhetőséget: naponta egy érzés vagy kérés kimondása egy biztonságos embernek." },
    earned: { jo: "hi", hi: "Erős a <strong>szerzett biztonság</strong>: a nehézségek ellenére (vagy után) kialakultak benned a biztonságos kötődés képességei – a javítás, a bizalom, a reflexió a saját történetedre.", mid: "A szerzett biztonság részben kialakult: bizonyos helyzetekben működik, máshol még a régi minta vezet.", lo: "A szerzett biztonság még kevéssé alakult ki: a régi minták erősen vezetnek, és kevés belső eszköz van a javításra. Ez fejleszthető – a saját történet megértése és a biztonságos kapcsolatok a fő utak.", tipLo: "Írd le a kötődési történetedet: kik voltak a gondozóid, milyen volt velük, hogyan alkalmazkodtál. A koherens történet a szerzett biztonság egyik legerősebb előrejelzője." }
  },
  gyoker: [
    "A kötődési minta a korai gondozói kapcsolatokban formálódik: kiszámítható, meleg gondoskodás mellett biztonságos, kiszámíthatatlan mellett szorongó, elutasító mellett elkerülő, ijesztő mellett dezorganizált minta alakul ki. Ezek a gyerek számára mind <strong>ésszerű alkalmazkodások</strong> voltak.",
    "A szerzett biztonság a későbbi tapasztalatokból épül: egy biztonságos felnőtt (nagyszülő, tanár, mentor), egy jó párkapcsolat, egy terápiás kapcsolat, és mindenekelőtt a saját történet megértése és feldolgozása."
  ],
  mindennap: [
    "A kötődési minta leginkább a közeli kapcsolatokban látszik, és ott is a stressz pillanataiban: konfliktusban, távolságban, betegségben, nagy döntéseknél. A szorongó minta kapaszkodásban, megnyugtatás-keresésben, féltékenységben; az elkerülő minta visszahúzódásban, távolságtartásban, az érzések kerülésében jelenik meg.",
    "A szerzett biztonság abban látszik, hogy a régi minta aktiválódása után gyorsabban visszatalálsz: észreveszed, megnevezed, és tudsz javítani."
  ],
  fennmarad: "A kötődési minták önbeteljesítők: a szorongó kapaszkodás eltávolít, az elkerülő távolság elmagányosít, és mindkettő megerősíti a régi várakozást. A szerzett biztonság ezt a kört szakítja meg.",
  lepesek: [
    "<strong>Koherens történet.</strong> Írd le a kötődési történetedet: mi történt, hogyan alkalmazkodtál, mit hozol belőle ma.",
    "<strong>A ciklus felismerése.</strong> Mi indítja el a szorongást vagy a visszahúzódást? Mit csinálsz ilyenkor, és mit csinál a másik?",
    "<strong>Javítás gyakorlása.</strong> Egy konfliktus után kezdeményezd a visszatalálást: „sajnálom, hogy így reagáltam; szeretném megérteni, mi történt benned”.",
    "<strong>Biztonságos kapcsolatok.</strong> Tölts időt olyan emberekkel, akik mellett a régi félelem nem igazolódik.",
    "<strong>Terápia.</strong> Érzelemfókuszú pár- vagy egyéni terápia, sématerápia – a terápiás kapcsolat maga is korrigáló kötődési tapasztalat."
  ],
  kerdesek: [
    "Ki volt az a felnőtt a gyerekkorodban, aki mellett biztonságban érezted magad?",
    "Hogyan mesélnéd el a kötődési történetedet egy barátnak öt mondatban?",
    "Mi az első jel, hogy a régi minta bekapcsolt – és mi segít visszatalálni?"
  ]
};

})(readings);

/* Mélyelemzés: attitudok.html — SSSS, NSSS, SAQ */
(function(D){

D.ssss = {
  cim: "A szexuális önképed mélyebben",
  bevezeto: [
    "A szexuális önséma (Andersen és munkatársai) azt méri, <strong>hogyan látod magad szexuális lényként</strong>: milyen tulajdonságokat tartasz a sajátodnak, amikor a szexualitásodra gondolsz. Ez a belső kép erősen befolyásolja, hogyan közeledsz, mit mersz kérni, mennyire éled meg örömként vagy szorongásként az intimitást, és hogyan reagálsz a visszautasításra.",
    "Három dimenzióját méri a teszt: a <strong>szenvedélyes-szerető</strong> oldalt (érzelmi melegség, romantika, odaadás), az <strong>erős-független</strong> oldalt (határozottság, magabiztosság, kezdeményezés) és a <strong>nyitott-direkt</strong> oldalt (nyitottság, kíváncsiság, közvetlen kommunikáció a szexualitásról). Az önséma nem rögzített: a tapasztalatok, a kapcsolatok és a tudatos munka formálják."
  ],
  jo: "hi",
  skalak: {
    PL: { hi: "Erősen éled meg magad <strong>szenvedélyes és szerető</strong> szexuális lényként: a szexualitás nálad szorosan összekapcsolódik az érzelmi közelséggel, a melegséggel és az odaadással.", mid: "A szenvedélyes-szerető oldalad jelen van, de nem domináns; a helyzettől és a kapcsolattól függ, mennyire éled meg.", lo: "Kevéssé éled meg magad szenvedélyes-szerető lényként. Ez gyakran nem az érzelmek hiányát jelenti, hanem azt, hogy a szexualitás és az érzelmi közelség nálad kevéssé kapcsolódik össze – vagy hogy az érzelmi megnyílás szexuális helyzetben nehéz.", tipLo: "Figyeld meg, mi történne, ha az érintésben több érzelem lenne: gyengédség, lassúság, szemkontaktus. Mi ijeszt meg ebben?" },
    PI: { hi: "Erős az <strong>erős-független</strong> önképed: magabiztosnak, határozottnak, kezdeményezőnek látod magad a szexualitásban.", mid: "Az erős-független oldalad közepes: bizonyos helyzetekben kezdeményezel és magabiztos vagy, máskor visszafogottabb.", lo: "Kevéssé látod magad erősnek és függetlennek a szexualitásban. Ez gyakran a kezdeményezés nehézségében, a visszautasítástól való félelemben vagy a teljesítményszorongásban jelenik meg.", tipLo: "Kezdj kis kezdeményezésekkel, és figyeld meg a reakciót. A magabiztosság nem előfeltétele a cselekvésnek, hanem következménye." },
    OD: { hi: "Erős a <strong>nyitott-direkt</strong> oldalad: kíváncsi vagy, nyitott az új élményekre, és közvetlenül tudsz beszélni a szexualitásról.", mid: "Részben nyitott vagy: bizonyos témákban könnyen, másokban nehezebben beszélsz a vágyaidról.", lo: "A nyitottság és a közvetlen kommunikáció nehéz számodra a szexualitásban. Ez gyakran a szégyennel, a neveltetéssel vagy a visszautasítástól való félelemmel függ össze.", tipLo: "Gyakorold a kimondást kis lépésekben: először írásban, majd egy mondatban („jólesik, amikor…”). A szexuális kommunikáció a szexuális elégedettség egyik legerősebb előrejelzője." }
  },
  gyoker: [
    "A szexuális önkép a gyerekkori és serdülőkori üzenetekből épül: hogyan beszéltek (vagy hallgattak) otthon a testről és a szexualitásról, milyen volt az első érdeklődés és az első tapasztalatok fogadtatása, milyen kulturális és vallási normák vettek körül. A szégyent, bűnt vagy veszélyt hangsúlyozó neveltetés gyakran gátolt, zárt önképet hagy maga után.",
    "Felnőttkorban a kapcsolati tapasztalatok formálják tovább: egy elfogadó, biztonságos partner mellett az önkép nyitottabbá válhat, egy kritikus vagy bántó kapcsolat után pedig beszűkülhet."
  ],
  mindennap: [
    "Az önkép befolyásolja, ki kezdeményez, mennyire tudsz élvezni, és hogyan reagálsz a visszautasításra. A gátolt önkép gyakran visszahúzódásban, szorongásban vagy a szexualitás „kötelességként” való megélésében jelenik meg; a nyitott, erős önkép inkább kíváncsiságban és könnyedségben.",
    "A kapcsolatban a két fél önképe találkozik: ha az egyik nyitott-direkt, a másik zárt, a különbség feszültséget, de fejlődési lehetőséget is hozhat."
  ],
  lepesek: [
    "<strong>Az önkép eredete.</strong> Írd le, milyen üzeneteket kaptál gyerekként a testről és a szexualitásról. Melyiket vállalnád ma is, és melyiket nem?",
    "<strong>Testtel való kapcsolat.</strong> Mozgás, tánc, érintés, testtudatosság – az önkép a testben is épül, nem csak gondolatokban.",
    "<strong>Kommunikáció.</strong> Kezdj el beszélni a vágyaidról és határaidról egy biztonságos partnerrel, kis lépésekben.",
    "<strong>Szégyen felismerése.</strong> Ha a szexualitással kapcsolatos gondolatok szégyent hoznak, figyeld meg, kinek a hangja szól benned.",
    "<strong>Szakember.</strong> Ha az önkép mögött negatív vagy bántó élmények állnak, a szexuálterápia vagy traumatudatos terápia segíthet."
  ],
  kerdesek: [
    "Milyen üzeneteket kaptál a szexualitásról gyerekként és serdülőként?",
    "Melyik oldaladat szeretnéd jobban megélni: a szenvedélyt, az erőt vagy a nyitottságot?",
    "Mi segít abban, hogy szexuális helyzetben biztonságban érezd magad?"
  ]
};

D.nsss = {
  jo: "hi",
  cim: "A szexuális elégedettséged mélyebben",
  bevezeto: [
    "Az NSSS a szexuális elégedettséget két irányból méri. Az <strong>ego-fókuszú</strong> elégedettség a saját élményedről szól: az izgalomról, az élvezetről, a jelenlétről, a saját reakcióidról. A <strong>partner- és aktivitásfókuszú</strong> elégedettség a partner viselkedéséről és a közös szexuális életről: a gyakoriságról, a változatosságról, a partner odafigyeléséről, a kölcsönösségről.",
    "A szexuális elégedettség nem azonos a szexuális funkcióval: lehet minden „működik”, mégis alacsony az elégedettség, és fordítva. Az elégedettség a legerősebben a <strong>kommunikációval</strong>, a <strong>kapcsolati minőséggel</strong> és az <strong>érzelmi biztonsággal</strong> függ össze – ezért gyakran a kapcsolat felől érdemes megközelíteni."
  ],
  profil: function(r, lv){
    if (lv.EGO === 'lo' && lv.PA !== 'lo') return ["<strong>A saját élményeddel kevésbé vagy elégedett, mint a partnerrel és a közös élettel.</strong> Ez gyakran a jelenlét, a teljesítménynyomás, az önkép vagy a saját igények kimondásának nehézségéről szól – nem a partnerről."];
    if (lv.PA === 'lo' && lv.EGO !== 'lo') return ["<strong>A partner és a közös szexuális élet felé alacsonyabb az elégedettséged, mint a saját élményed felé.</strong> Ez gyakran a kölcsönösség, a gyakoriság, a változatosság vagy a kommunikáció hiányáról szól. Érdemes ezt a partnerrel közösen, vád nélkül megnézni."];
    return [];
  },
  skalak: {
    total: { hi: "Összességében elégedett vagy a szexuális életeddel.", mid: "Részben vagy elégedett: vannak jól működő és hiányzó területek.", lo: "Összességében elégedetlen vagy a szexuális életeddel. Ez fontos jelzés, amely gyakran a kapcsolat, a kommunikáció vagy a stressz felől érdemes megközelíteni." },
    EGO: { hi: "A saját szexuális élményeddel elégedett vagy: tudsz jelen lenni, élvezni, és megéled az izgalmat.", mid: "A saját élményed változó: néha jelen vagy és élvezed, máskor kevésbé.", lo: "A saját élményeddel kevésbé vagy elégedett: nehéz jelen lenni, élvezni, vagy a figyelmed a teljesítményen, a testképen, a partner reakcióján van.", tipLo: "Gyakorold a jelenlétet: a figyelmet terelgesd vissza az érzetekre, ne a teljesítményre. Az érzéki fókusz gyakorlatok ebben sokat segítenek." },
    PA: { hi: "A partnerrel és a közös szexuális élettel elégedett vagy.", mid: "A közös szexuális élettel részben vagy elégedett.", lo: "A partnerrel és a közös szexuális élettel elégedetlen vagy: hiányzik a kölcsönösség, a figyelem, a gyakoriság vagy a változatosság.", tipLo: "Fogalmazd meg pontosan, mi hiányzik, és beszéljétek meg nyugodt helyzetben, nem közvetlenül szex előtt vagy után." }
  },
  gyoker: [
    "A szexuális elégedettséget a kapcsolati biztonság, a kommunikáció, a stressz, az egészség, az önkép és a korábbi tapasztalatok együtt formálják. Gyakori, hogy a hosszú kapcsolatban a rutin, a kimondatlan sértettség vagy a vágyeltérés fokozatosan csökkenti az elégedettséget.",
    "Az egyéni oldalon a szexualitással kapcsolatos szégyen, a teljesítményszorongás és a testkép-problémák gyakran akadályozzák, hogy a saját élményed teljes legyen."
  ],
  mindennap: [
    "Az alacsony szexuális elégedettség gyakran a kapcsolat egészére kihat: távolság, feszültség, sértettség. Fordítva is igaz: a kapcsolati problémák szinte mindig megjelennek a szexualitásban is.",
    "Sok pár nem beszél az elégedetlenségről, mert félnek megbántani egymást – ez azonban gyakran a legnagyobb akadály."
  ],
  lepesek: [
    "<strong>Pontos megnevezés.</strong> Mi hiányzik? Gyakoriság, minőség, változatosság, figyelem, közelség, könnyedség?",
    "<strong>Beszélgetés.</strong> Nyugodt helyzetben, „én”-üzenetekkel: „azt szeretném, ha…”, „jólesne nekem…”.",
    "<strong>Jelenlét.</strong> Az élvezet nagy része a figyelem minőségén múlik; a jelenlét gyakorolható.",
    "<strong>Újdonság és játékosság.</strong> A közös új élmények (nem csak a hálószobában) mérhetően javítják a kapcsolati és szexuális elégedettséget.",
    "<strong>Szakember.</strong> Ha a beszélgetés elakad, a pár- és szexuálterápia biztonságos keretet ad."
  ],
  kerdesek: [
    "Mi az, ami a legjobban hiányzik a szexuális életedből?",
    "Beszéltetek-e a partnereddel arról, mit szeretnétek – és ha nem, mi akadályoz?",
    "Mikor élted meg utoljára igazán jól a szexualitást, és mi volt akkor más?"
  ]
};

D.saq = {
  cim: "A szexuális tudatosságod mélyebben",
  bevezeto: [
    "A SAQ (Snell) a szexualitással kapcsolatos <strong>tudatosság négy formáját</strong> méri. A <strong>szexuális tudatosság</strong> a saját szexuális érzéseid, vágyaid és motivációid iránti figyelem. A <strong>szexuális monitorozás</strong> arra vonatkozik, mennyire figyeled, hogyan hat a szexualitásod másokra. A <strong>vonzerő-tudatosság</strong> azt, mennyire vagy tisztában a saját szexuális vonzerőddel. A <strong>szexuális asszertivitás</strong> pedig azt, mennyire tudod kimondani és érvényesíteni a szexuális igényeidet és határaidat.",
    "Ezek a dimenziók külön-külön értelmezendők. A saját vágyak ismerete és az asszertivitás általában egészséges szexuális működéssel jár együtt, míg a túl erős monitorozás gyakran önmegfigyelést és szorongást jelez."
  ],
  skalak: {
    SC: { jo: "hi", hi: "Jól ismered a saját szexuális érzéseidet, vágyaidat és motivációidat; figyelsz a belső szexuális világodra.", mid: "Részben figyelsz a szexuális érzéseidre; bizonyos helyzetekben jobban, máskor kevésbé.", lo: "Kevéssé figyelsz a saját szexuális érzéseidre. Nehéz lehet megmondani, mit szeretsz és mit nem.", tipLo: "Kérdezd meg magadtól rendszeresen: mi esik jól, mi nem, mire vágyom? A saját vágyak ismerete az asszertivitás előfeltétele." },
    SM: { hi: "Erősen figyeled, hogyan hat a szexualitásod másokra. Ez lehet érzékenység, de gyakran önmegfigyelés is, ami szorongást és a jelenlét csökkenését okozhatja.", mid: "Közepesen figyeled mások reakcióit.", lo: "Kevéssé figyeled, hogyan hat a szexualitásod másokra; a saját élményeden van a fókusz.", tipHi: "Figyeld meg, mikor válik a monitorozás önmegfigyeléssé („hogyan nézek ki”, „jó vagyok-e”). Ilyenkor tereld a figyelmet vissza az érzetekre." },
    SA: { hi: "Tisztában vagy a saját szexuális vonzerőddel, és ezt tudatosan meg is éled.", mid: "Részben vagy tisztában a vonzerőddel; bizonyos helyzetekben bizonytalanabb vagy.", lo: "Kevéssé érzed magad vonzónak, vagy nem figyelsz erre. Ez gyakran testképpel vagy önértékeléssel kapcsolatos bizonytalanságból fakad.", tipLo: "Figyeld meg, milyen helyzetben érezted magad vonzónak. A vonzerő érzése sokszor nem a külsőn, hanem a jelenléten és a magabiztosságon múlik." },
    AS: { jo: "hi", hi: "Ki tudod mondani a szexuális igényeidet és határaidat, és ki is tudsz állni mellettük.", mid: "Részben tudod kimondani, mit szeretnél; bizonyos témák vagy helyzetek nehezebbek.", lo: "Nehezen mondod ki a szexuális igényeidet és határaidat. Ez gyakran a partner kedvéért való alkalmazkodással, a nemet mondás nehézségével vagy szégyennel jár együtt.", tipLo: "Kezdd kis kérésekkel és kis „nem”-ekkel. A szexuális asszertivitás nem önzés, hanem a kölcsönös elégedettség alapja." }
  },
  gyoker: [
    "A szexuális tudatosság és asszertivitás nagyrészt tanult: a neveltetés, a szexuális nevelés minősége, a kulturális normák és a korai tapasztalatok formálják. A szégyent vagy hallgatást közvetítő környezet gyakran gátolja a saját vágyak megismerését és kimondását.",
    "A túlzott monitorozás gyakran a megfelelési igénnyel, a visszautasítástól való félelemmel és a testképpel kapcsolatos bizonytalansággal függ össze."
  ],
  mindennap: [
    "Az alacsony asszertivitás gyakran olyan szexuális helyzetekhez vezet, amelyek nem igazán kívántak vagy nem élvezetesek, ami hosszú távon csökkenti a vágyat és az elégedettséget. A magas önmegfigyelés szorongást kelthet és csökkenti a jelenlétet.",
    "A saját vágyak ismerete és kimondása viszont a kapcsolat mindkét fele számára biztonságot ad: a partner tudja, mi esik jól, és nem kell találgatnia."
  ],
  lepesek: [
    "<strong>Ismerd meg a vágyaidat.</strong> Írd le, mi esik jól, mi semleges, mi nem – testi és érzelmi szinten is.",
    "<strong>Határok gyakorlása.</strong> A „nem” kimondása a „igen” hitelességének feltétele.",
    "<strong>Önmegfigyelés helyett jelenlét.</strong> Ha azon kapod magad, hogy kívülről nézed magad, irányítsd a figyelmet az érzetekre.",
    "<strong>Kommunikáció.</strong> Beszéljetek a szexualitásról a hálószobán kívül is, nyugodt helyzetben.",
    "<strong>Szakember.</strong> Ha a szexuális asszertivitás nehézsége mögött negatív tapasztalatok állnak, a szexuálterápia segíthet."
  ],
  kerdesek: [
    "Tudod-e pontosan, mi esik jól neked szexuálisan?",
    "Mikor mondtál utoljára nemet szexuális helyzetben – vagy mikor szerettél volna?",
    "Mire figyelsz szex közben: a saját élményedre vagy arra, hogyan látnak?"
  ]
};

})(readings);

