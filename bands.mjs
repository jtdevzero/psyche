// jtdevzero/onismeret b17f154 · maia2, sis-ses, kotodes-melyterkep
const originalBands={
 "maia2": {
  "noticing": {
   "low": "Az alapszintű testi figyelem gyengén működik. A test \"háttérzaj\" — a jelek csak akkor jutnak el a tudatig, ha már nagyon erősek. Ennek többféle oka lehet, például tartós stressz. Nem deficit — egy alkalmazkodás, ami valamikor védett.",
   "reduced": "A testi szignál-érzékelés csökkent érzékenységű. Néha észreveszed, néha lemarad. Tipikusan a \"túl későn veszem észre, hogy fáradt/éhes/szomjas vagyok\" mintázat.",
   "mid": "Tipikus alaptérképezés. Érzed a fontosabb testi jelzéseket, de a finomabb árnyalatok kicsúszhatnak.",
   "good": "Aktív testi figyelem. Hamar észreveszed a változásokat — energia, feszültség, érzelem korai jelei.",
   "high": "Magas alapérzékenység a testi szignálokra. Egyaránt erősség és teher: érzékenyebb is vagy a nyugalomra és a diszkomfortra."
  },
  "not-distract": {
   "low": "Erős figyelemelterelő minta. Kényelmetlen testi érzéseket azonnal \"ki a fejből\" próbálsz tenni. Jellemző coping: kanapé, képernyő, evés, túltervezés. Kapcsolódik az emocionális evéshez és a tervezés-tétovázás körhöz.",
   "reduced": "Részleges elterelődés. Bizonyos érzéseket meg tudsz tartani, mások (pl. szomorúság, erős feszültség) automatikusan elterelődnek.",
   "mid": "Kiegyensúlyozott. Néha ott maradsz a kényelmetlennel, néha eltereled — ami kontextusfüggő.",
   "good": "Képes vagy bent maradni a kényelmetlen testi érzésekkel anélkül, hogy menekülnél tőlük. Ez egy fejlett képesség.",
   "high": "Magas tolerancia a testi diszkomfort iránt. Szomatikus érettség jele."
  },
  "not-worry": {
   "low": "A testi érzések szorongást, aggodalmat indítanak el. Ez egy \"rendszer-szintű hibajelzés\": minden testi szignál veszélyként kódolódik. Lehetséges háttér: egészségszorongás, korai nehéz élmények vagy magas alapszintű autonóm aktiváció; ez csak lehetőség, a kérdőívből nem derül ki.",
   "reduced": "Bizonyos testi érzéseknél bekapcsol a szorongás. Megjósolható minta, sokszor bizonyos zónákhoz vagy szituációkhoz kötve.",
   "mid": "Kiegyensúlyozott viszony. Néha aggódsz, néha nem — és ez függ a kontextustól és az érzés intenzitásától.",
   "good": "A testi érzéseket képes vagy szorongás nélkül tudomásul venni. Mentális szabadságot ad.",
   "high": "Magas érzelmi nyugalom a testi élményekkel kapcsolatban. Stabil belső tér."
  },
  "attention": {
   "low": "A testi figyelem szándékos irányítása nehezen működik. A figyelem \"fent ragad\" a fejben, gondolatokban. A test mintha \"ott lenne valahol, de nem itt\". Ez gyakran a planning-stalling kör fizikai aspektusa.",
   "reduced": "Részleges kapacitás — meditációban vagy specifikus gyakorlatban tudod, de spontán ritkán fordul elő.",
   "mid": "Alapszintű képesség jelen van. Gyakorlással bővíthető.",
   "good": "Aktív, irányítható testi figyelem. Ez a meditáció, mindfulness, szomatikus gyakorlatok eredménye vagy alapja.",
   "high": "Erős figyelmi kontroll a testi érzések felett. Nagy szabadság — bárhova tudod irányítani a figyelmet a testen belül."
  },
  "emotional-aware": {
   "low": "Az érzelmek és testi érzések közötti kapcsolat zavart. Az érzelmeket \"fejből\" észleled (gondolatként, magyarázatként), nem a testből. Ez az alexitímia testi vetülete lehet. Az érzelmeket le tudod írni, de \"nem érzed\".",
   "reduced": "Részleges kapcsolat — bizonyos érzelmeket (pl. düh, idegesség) érzed a testben, másokat (pl. szomorúság, vágy, öröm) inkább kognitív szinten regisztrálsz.",
   "mid": "Tipikus érzelmi-testi reflexivitás. Az erősebb érzelmek testi nyomot hagynak, a finomabbak nehezebben.",
   "good": "Az érzelmek és testi érzetek között jó vezeték. Az érzelmi tájékozódás működik a testen keresztül.",
   "high": "A test mint pontos érzelmi térkép. Ritkán fordul elő igazán mély gyakorlat nélkül."
  },
  "self-reg": {
   "low": "A test nem segít az önszabályozásban — sokszor inkább rontja. Stresszre a test feszül, és nincs belső eszköz a feloldásra. Tipikus jellemző: \"tudom hogy lenne mit csinálni, de a testem nem reagál rá\".",
   "reduced": "Részleges önszabályozási képesség testi szinten. Ismersz technikákat, de inkonzisztensen működnek.",
   "mid": "Alapvető önszabályozási kapacitás. Egyszerű helyzetekben működik, magas stressz alatt elcsúszik.",
   "good": "Aktív testi önszabályozás. Légzés, jelenlét, mozgás belső eszközök.",
   "high": "Erős testi önszabályozási repertoár. A test mint stabilizáló rendszer."
  },
  "body-listen": {
   "low": "A test \"információforrásként\" nincs jelen. A döntéseket, érzelmi állapotokat fejből magyarázod, a test nem szól bele — vagy ha igen, nem hallgatod meg.",
   "reduced": "Részleges hallgatási képesség — időnként megkérdezed a tested, de nem szisztematikusan.",
   "mid": "A test mint egyik információforrás van jelen. Néha hallgatod, néha figyelmen kívül hagyod.",
   "good": "Aktív test-hallgatás. A testi szignálokat valós inputnak veszed döntéseidben.",
   "high": "A test mint elsődleges referenciapont. Erős szomatikus intuíció."
  },
  "trusting": {
   "low": "A test mint \"nem-biztonságos hely\". Ez nem feltétlenül tudatos — a test mintha idegen, kontrollálandó, vagy ellenséges lenne. Korai trauma, fizikai bántalmazás, vagy mély disszociáció utáni jellemző mintázat. Nem hiba — egy védekezés.",
   "reduced": "Vegyes viszony a testtel. Bizonyos területek/állapotok biztonságosak, mások nem.",
   "mid": "Általában otthon vagy a testedben, néha kevésbé. Tipikus tartomány.",
   "good": "A test mint biztonságos otthon. Jelen tudsz lenni benne. Ez egy mély, alapozó kapacitás.",
   "high": "A testi bizalom mély szintje. Ritka — sokak életében soha nem alakul ki."
  }
 },
 "sisses": {
  "ses": {
   "very-low": "A válaszaid a skála legalsó tartományában vannak: a kérdésekben leírt helyzetek ritkán indítják be az izgalmi rendszeredet. Ez nem szexuális vágy hiánya — sokkal inkább azt jelenti, hogy a szexuális rendszered <strong>komplex feltételeket igényel</strong> a beinduláshoz: kontextus, biztonság, érzelmi kapcsolódás, lassú felépítés. A \"spontán beindulás\" típusú vágy ritka. Ezt sokan \"alacsony libidóként\" élik meg, pedig a Basson-féle <em>responsive desire</em> (válaszként induló vágy) modell sokszor pontosabban írja le.",
   "low": "A válaszaid a skála alsó részén vannak: az izgalmi rendszered a leírt helyzetek egy részére reagál. Általános vizuális/környezeti ingerekre kevésbé válaszol — inkább specifikus kontextusok, kapcsolódás, lelki ráhangolódás indítják be. Ez a <em>felelet-vágy</em> (responsive desire) profilja: a vágy jellemzően a szexuális helyzetbe kerülésből fakad, nem előzi meg azt.",
   "mid": "Közepes izgalmi reaktivitás a skálán. Vizuális, taktilis, kontextuális ingerekre mérsékelten válaszol a rendszered. A spontán és a kontextuális vágy egyensúlyban van.",
   "high": "Magas izgalmi reaktivitás. A rendszered könnyen, sok különféle ingerre kapcsol be. Erősség: jó vágyellátás, könnyű kezdeményezés. Ár: elterelhetőség, könnyebben elcsábítható figyelem, esetleg túl-ingerlés-érzékenység.",
   "very-high": "Nagyon magas izgalmi reaktivitás a skálán. A rendszered szinte folyamatosan kapható. Ha más probléma nincs, ez egyszerűen egy magas-libidójú profil. Hiperszexualitás <em>csak akkor</em> klinikai kérdés, ha distresszt vagy funkcionális zavart okoz."
  },
  "sis1": {
   "very-low": "A teljesítmény-szorongás nem jelent fékpedált a szexuális rendszeredben. Ritka és kedvező profil. A rendszered nem reagál jelentősen a \"mi lesz, ha nem megy\" típusú gondolatokra.",
   "low": "Alacsony teljesítmény-gátlás. A teljesítmény-szorongás itt nem jelentős tényező — más feltételek (kontextus, partner, hangulat) sokkal jobban befolyásolják a szexuális válaszodat.",
   "mid": "Tipikus szintű teljesítmény-szorongás-érzékenység. Stresszes helyzetekben, új partnernél, fáradtan érzed — de nem rendszer-szintű korlát.",
   "high": "<strong>Emelt belső gátlás.</strong> A teljesítmény-szorongás aktív fékként működik a rendszeredben. A \"mi lesz, ha nem áll fel / nem jövök el / nem leszek elég jó\" gondolatok jelentősen csökkentik az izgalmat. Ez a mintázat együtt járhat szexuális működési nehézségekkel, de az irány és az ok nem egyértelmű, és ez a pontszám nem diagnózis. Fontos: a magas SIS1 nem akarat-kérdés, hanem autonóm idegrendszeri reakció.",
   "very-high": "<strong>Jelentősen magas belső gátlás.</strong> A teljesítmény-szorongás rendszer-szintű fékként működik. Ez a profil rendkívül magas korrelációt mutat pszichogén erekciós zavarral és szituációs ejakulációs problémákkal. <strong>Nem akaraterő-kérdés</strong> — a megoldás nem a \"kontroll\", hanem a teljesítmény-frame-ből való <em>kilépés</em>: szenzációs fókusz (Sensate Focus), mindfulness-alapú megközelítés, kognitív restrukturálás. Klinikai szintű figyelmet érdemel."
  },
  "sis2": {
   "very-low": "A külső következmények alig jelentenek gátlást. Ez kedvező lehet, de szélső esetben kockázat-érzéketlenséget is jelezhet — érdemes tudatosan figyelni a védekezést, kontextust, partner-konszenzust.",
   "low": "A külső következmények kis mértékben gátolnak. Egészséges kockázat-érzékelés mellett szabad, kreatív szexuális repertoár.",
   "mid": "Tipikus szintű külső gátlás. Védekezésre, kontextusra, partnered érzelmi állapotára érzékenyen reagálsz — ez egészséges, adaptív működés.",
   "high": "<strong>Emelt külső gátlás.</strong> A környezeti, kapcsolati, etikai következmények erős fékként működnek. Új partnernél, idegen helyen, érzelmi bizonytalanságban jelentősen csökkenti az izgalmat. A magas SIS2 önmagában <em>nem</em> probléma — a rendszer védő funkciója. Akkor válik kérdéssé, ha állandó partner mellett is ennyire aktív, vagy ha a szexuális spontaneitást rendszeresen megakadályozza.",
   "very-high": "<strong>Jelentősen magas külső gátlás.</strong> A következmények-szorongás rendkívül erős fékként működik. Ez gyakran kapcsolódik szexuális szégyenhez, restriktív szexuális szocializációhoz, vagy a kapcsolati biztonság hiányának érzéséhez. Érdemes a Mosher Sex Guilt Scale-lel pontosítani — ott válik szét, hogy a magas SIS2 mögött szégyen-alapú vagy biztonság-alapú gátlás van."
  }
 }
}
function getDimDesc(dim, v) {
  if (dim === 'anxiety') {
    if (v < 30) return 'Alacsony — a kötődési riasztó ritkán aktiválódik.';
    if (v < 50) return 'Mérsékelt — néha jelen, de nem dominál.';
    if (v < 70) return 'Emelkedett — érzékeny rendszer, gyakran aktív.';
    return 'Magas — gyors és intenzív aktiváció.';
  }
  if (dim === 'avoidance') {
    if (v < 30) return 'Alacsony — komfortos érzelmi közelségben.';
    if (v < 50) return 'Mérsékelt — időnként igényel távolságot.';
    if (v < 70) return 'Emelkedett — autonómia-preferencia dominál.';
    return 'Magas — közelség nehezen elviselhető.';
  }
  if (dim === 'mental') {
    if (v < 40) return 'A reflektív funkció még nehezen hívható elő a feszültségben.';
    if (v < 60) return 'Reflexió megvan nyugalmi állapotban, konfliktusban elvész.';
    if (v < 75) return 'Reflektív funkció stabilan elérhető — jelentős készség.';
    return 'Erős reflektív képesség — önmagadról és a másikról egyszerre.';
  }
  if (dim === 'earned') {
    if (v < 35) return 'A régi minta még nagyrészt automatikusan fut.';
    if (v < 55) return 'Tudatosság megvan, eszközök épülőben.';
    if (v < 75) return 'Jelentős mozgás a biztonságos kötődés felé.';
    return 'Erős earned security — tudod, mi történik, és van eszköztárad.';
  }
  return '';
}

function getMapReading(r) {
  let html = '';
  const q = getQuadrant(r.anxiety, r.avoidance);
  html += `<p>A pozíciód a <strong>${q.name}</strong> kvadránsban van. ${q.body}</p>`;
  if (r.anxiety > 60 && r.avoidance > 60) {
    html += `<p>Mivel mindkét tengelyen emelkedett vagy, a stíluskategória csak a kiindulópont — a <em>belső dinamika</em> érdekesebb: mikor billensz a szorongó és mikor az elkerülő oldalra, milyen trigger mellett.</p>`;
  }
  return html;
}

function getQuadrant(anx, avo) {
  if (anx < 40 && avo < 40) return {
    name: 'biztonságos',
    body: 'A kötődési rendszered alapvetően nyugodt. Képes vagy a közelségre és az autonómiára egyszerre.'
  };
  if (anx >= 40 && avo < 40) return {
    name: 'szorongó',
    body: 'A közelség jó neked, de a rendszered figyeli a másik érzelmi állapotát — és gyorsan aktiválódik, ha az nem egyértelmű.'
  };
  if (anx < 40 && avo >= 40) return {
    name: 'elkerülő',
    body: 'Az autonómia az elsődleges erőforrásod — a rendszered a távolságban érzi biztonságban magát.'
  };
  return {
    name: 'dezorganizált',
    body: 'A két rendszer együtt aktív. Ez a legkomplexebb minta, de egyben a legnagyobb plaszticitású is — a rendszered már ismer mindkét választ.'
  };
}

function getProfileReading(r) {
  if (r.style === 'Szorongó–elkerülő') {
    return `
      <p>A <strong>szorongó–elkerülő</strong> (fearful-avoidant, klinikai szóhasználatban gyakran <em>disorganized</em>) profil azt jelenti, hogy a kötődési rendszered mindkét munkamodellt egyszerre futtatja. Közelséget akarsz, de amikor a közelség ténylegesen megérkezik, elkezdesz elhúzódni. Aztán a távolság megint fáj, és megint közeledsz. Ez nem inkonzisztencia — <em>mindkét minta válasz ugyanarra a korai kérdésre:</em> „biztonságban vagyok-e ezzel az emberrel?"</p>
      <p>Bowlby és Main kutatása szerint a dezorganizált minta általában <strong>kiszámíthatatlan gondozói tapasztalatból</strong> jön — a gondozó néha elérhető volt, néha nem, néha vigasztaló, néha ijesztő, és a gyerek nem tudta előre jelezni, melyik verzióval találkozik. A rendszered emiatt két párhuzamos stratégiát épített: egyet a közelségre (hátha ez a helyes válasz), egyet a védelemre (ha a közelség veszélyes).</p>
      <p class="pull-quote">A dezorganizált kötődés a legnagyobb plaszticitású — pontosan azért, mert a rendszered már ismer mindkét választ. A munka nem új választ építeni, hanem megtanulni <em>mikor melyik indokolt</em>.<span class="pull-quote-attr">klinikai konszenzus — Fonagy, Allen, Bateman</span></p>
      <p>A te konkrét pontszámaid: szorongás <strong>${r.anxiety}</strong>, elkerülés <strong>${r.avoidance}</strong>. ${r.anxiety > r.avoidance + 10 ? 'A szorongó oldal dominál — ez a „default mód", és az elkerülés inkább védekezés, amikor a szorongás már túl sok.' : r.avoidance > r.anxiety + 10 ? 'Az elkerülő oldal dominál — de a szorongás ott van a háttérben, és néha áttöri a páncélt.' : 'A két oldal közel egyforma erővel jelen van — ilyenkor a trigger típusa határozza meg, melyik aktiválódik.'}</p>
    `;
  } else if (r.style === 'Szorongó') {
    return `
      <p>A <strong>szorongó</strong> (preoccupied) profil egy érzékeny, reagáló rendszert ír le. A közelség neked jó — nem zárod el magad, nem fojtod le az érzéseidet. <em>De a rendszered folyamatosan számon tartja, hogy a másik érzelmileg elérhető-e</em>, és amikor nem — amikor késik a válasz, amikor távolabb érződik — a kötődési riasztó gyorsan bekapcsol.</p>
      <p>Szorongás-szinted <strong>${r.anxiety}</strong>, ami ${r.anxiety > 75 ? 'magas tartomány — a rendszered gyakran aktivált, és ez kimerítő lehet' : r.anxiety > 55 ? 'emelkedett, de nem folyamatosan aktivált — specifikus triggerek mellett erősebb' : 'jelen van, de nem ez határozza meg a mindennapjaidat'}. Elkerülés-szinted <strong>${r.avoidance}</strong>, ami ${r.avoidance < 30 ? 'nagyon alacsony — vagyis teljesen nyitott vagy a közelségre, nem védekezel ellene' : 'mérsékelt — részben megvan benned a távolságtartás is, ha túl sok a nyomás'}.</p>
      <p class="pull-quote">A kötődéskutatás szerint a szorongó mintában gyakran visszatér egy kérdés: <em>„elég vagyok ahhoz, hogy maradjon?"</em> Az elmélet szerint ez korábbi kapcsolati tapasztalatokból is táplálkozhat, nem csak a mostani kapcsolatból. Hogy nálad honnan ered, azt egy kérdőív nem tudja megmondani.<span class="pull-quote-attr">attachment research · Ainsworth, Main</span></p>
      <p>A jó hír: a szorongó profil <strong>nagyon jól reagál</strong> a biztonságos kapcsolati tapasztalatokra. Ha egy partner konzisztens, érzelmileg elérhető, és nem büntet a szükségleteidért, a rendszered idővel megtanul lenyugodni. Ez az úgynevezett <em>earned security</em> útja.</p>
    `;
  } else if (r.style === 'Elkerülő') {
    return `
      <p>Az <strong>elkerülő</strong> (dismissing-avoidant) profil egy olyan rendszert ír le, amely a <em>távolságban találta meg a biztonságot</em>. Ez nem hidegség — ez egy védelmi stratégia, amit a rendszered gyermekkorban épített arra az esetre, ha a közelség megbízhatatlan vagy veszélyes.</p>
      <p>Elkerülés-szinted <strong>${r.avoidance}</strong>, ami ${r.avoidance > 75 ? 'erős preferenciát mutat a függetlenség iránt' : 'jelen, de nem extrém'}. Szorongás-szinted <strong>${r.anxiety}</strong>, ami ${r.anxiety < 30 ? 'nagyon alacsony — vagyis nem félsz az elhagyástól; sokkal inkább a függéstől félsz' : r.anxiety < 50 ? 'mérsékelt — vagyis a rendszered nem teljesen immunis az elhagyás-félelemre, csak elnyomja' : 'nem elhanyagolható — a szorongó oldal is aktív, csak a védekezés erősebb'}.</p>
      <p class="pull-quote">Az elkerülő kötődés mögött gyakran egy régi tanulás van: <em>„ha másra támaszkodom, csalódni fogok."</em> A gyerek megtanulta lefojtani a szükségleteit, mert a kifejezésük nem hozott választ — vagy elutasító választ hozott.<span class="pull-quote-attr">Bowlby · Main · van der Kolk</span></p>
      <p>Az elkerülő profil egyik kihívása, hogy <strong>a rendszered jól működik</strong> — amíg nincs kapcsolat. A munka nem az, hogy „meg kell tanulnod szeretni", hanem hogy <em>a védekezés felengedjen azoknál, akiknél már biztonságos lehet</em>. Ez nem tömeges nyitás — ez egy fokozatos, szándékos folyamat, ami sokszor először a <strong>testi szinten</strong> kezdődik.</p>
    `;
  } else {
    return `
      <p>A <strong>biztonságos</strong> profil egy olyan kötődési rendszert ír le, amely alapvetően nyugalomban van. Képes vagy közelséget kérni és adni; nem félsz az elhagyástól, és nem félsz a függéstől sem. Az autonómia és az intimitás nálad nem ellentétek.</p>
      <p>Szorongás-szinted <strong>${r.anxiety}</strong>, elkerülés-szinted <strong>${r.avoidance}</strong> — mindkettő alacsony. Ez azt jelenti, hogy a rendszered alapállapota a <em>bizalom és hozzáférhetőség</em>, nem a védekezés.</p>
      <p>Fontos: a biztonságos kötődés nem azt jelenti, hogy nincsenek érzékeny pontjaid, vagy hogy soha nem szorongsz egy kapcsolatban. Azt jelenti, hogy ezek a pillanatok <em>nem dominálják</em> a kapcsolati élményedet, és hogy van eszköztárad a visszatéréshez.</p>
      <p class="pull-quote">A biztonságos kötődésnek nem az a jele, hogy nincs benned félelem — hanem hogy a félelem nem veszi át az irányítást.<span class="pull-quote-attr">klinikai megfigyelés</span></p>
    `;
  }
}

function getSubdimReading(r) {
  let html = '<p>A két fő tengely mögött finomabb struktúra van. Ezek a sub-dimenziók mutatják, hogy <em>milyen módon</em> jelenik meg a mintád — nem csak azt, hogy jelen van-e.</p>';
  html += '<p><strong>Szorongás · passzív vs. aktív:</strong></p><ul>';
  html += `<li><strong>Passzív szorongás</strong> (rumináció, aggódás, kétely): <em>${r.anxPassive}</em>. ${r.anxPassive > 60 ? 'A rendszered belül sokat dolgozik — a gondolatok az érzés elől mennek előre.' : r.anxPassive > 40 ? 'Mérsékelten jelen — néha elindul, néha nem.' : 'Alacsony — a rendszered nem időzik a szorongó gondolatoknál.'}</li>`;
  html += `<li><strong>Aktív szorongás</strong> (tesztelés, ellenőrzés, protest behavior): <em>${r.anxActive}</em>. ${r.anxActive > 60 ? 'A belső feszültség cselekvéssé válik — üzenetek, hívások, közvetett jelzések.' : r.anxActive > 40 ? 'Mérsékelten jelen — időnként aktivizálódik.' : 'Alacsony — a szorongás nem fordul át cselekvésbe.'}</li>`;
  html += '</ul>';
  html += `<p>${r.anxPassive > r.anxActive + 15 ? 'A <em>passzív</em> oldal dominál — többet dolgozol belül, mint külsőleg. Ez nehezebben látható kívülről, de ugyanúgy kimerítő.' : r.anxActive > r.anxPassive + 15 ? 'Az <em>aktív</em> oldal dominál — a szorongásod gyorsabban fordul át viselkedésbe. Könnyebb észrevenni, de a partnernek is megterhelő lehet.' : 'A két oldal közel egyforma — rugalmasan váltasz rumináció és cselekvés között.'}</p>`;

  html += '<p><strong>Elkerülés · dismissing vs. fearful:</strong></p><ul>';
  html += `<li><strong>Dismissing</strong> (érzelmi lefojtás, racionalizáció): <em>${r.avoDismissing}</em>. ${r.avoDismissing > 60 ? 'A fő stratégia: „nincs szükségem rá, meg tudom oldani egyedül".' : r.avoDismissing > 40 ? 'Részben jelen — bizonyos területeken lefojtasz, máshol nyitott vagy.' : 'Alacsony — nem a lefojtás a védekezésed.'}</li>`;
  html += `<li><strong>Fearful</strong> (félelem-alapú visszahúzódás): <em>${r.avoFearful}</em>. ${r.avoFearful > 60 ? 'A fő stratégia: „ha közel engedem, sérülni fogok".' : r.avoFearful > 40 ? 'Részben jelen — sérülékeny pillanatokban aktiválódik.' : 'Alacsony — nem ez a domináns elkerülés-típus.'}</li>`;
  html += '</ul>';
  html += `<p>${r.avoDismissing > r.avoFearful + 15 ? 'A válaszaidban a <em>dismissing</em> (elutasító) stratégia a hangsúlyosabb, ami a függetlenség előtérbe helyezésével járhat.' : r.avoFearful > r.avoDismissing + 15 ? 'A <em>fearful</em> stratégia dominál — ez gyakran együtt jár szorongással is, és utalhat korábbi kapcsolati sérülésre.' : 'Mindkét stratégiát használja a rendszered — rugalmas védekezés.'}</p>`;

  return html;
}

function getContextReading(r) {
  const m = r.contextMap;
  let html = '<p>A kötődési mintázat <strong>nem minden kapcsolatban egyformán aktív</strong>. Ez azért fontos, mert megmutatja, hol már biztonságos a rendszered, és hol van még dolgod. A kontextus-specifikus biztonság a változás legerősebb előrejelzője.</p>';
  html += '<p><strong>A te térképed szerint:</strong></p><ul>';

  const anxCtx = [];
  const avoCtx = [];
  if (m.anxRomantic) anxCtx.push('romantikus');
  if (m.anxFamily) anxCtx.push('családi');
  if (m.anxFriends) anxCtx.push('baráti');
  if (m.anxWork) anxCtx.push('szakmai');
  if (m.avoRomantic) avoCtx.push('romantikus');
  if (m.avoFamily) avoCtx.push('családi');
  if (m.avoFriends) avoCtx.push('baráti');

  if (anxCtx.length) html += `<li><strong>Szorongó minta</strong> aktív: ${anxCtx.join(', ')} kapcsolatokban.</li>`;
  if (avoCtx.length) html += `<li><strong>Elkerülő minta</strong> aktív: ${avoCtx.join(', ')} kapcsolatokban.</li>`;
  if (m.secureFriends) html += `<li><strong>Barátságokban már biztonságos</strong> a kötődés — még ha a mélyebb kapcsolatokban nem is.</li>`;
  if (m.secureWork) html += `<li><strong>Szakmai kapcsolatokban biztonságos</strong> — a rendszered már tudja, hogyan működik a biztonságos kötődés, csak még nem minden kontextusban aktív.</li>`;
  if (m.secureAnchor) html += `<li><strong>Van legalább egy ember</strong>, akinél teljes érzelmi biztonságban érzed magad. Ez védőfaktor.</li>`;
  if (m.contextualFlex) html += `<li><strong>Kontextuális rugalmasság jele</strong>: eltérő kapcsolattípusokban eltérő mintád van. Ez nem inkonzisztencia — ez adaptív kapacitás.</li>`;
  if (anxCtx.length === 0 && avoCtx.length === 0 && !m.secureAnchor) {
    html += '<li>A mintázat nem lokalizálódott erősen egyik kapcsolattípusban sem. Ez jelentheti, hogy egyenletesen jelen van — vagy hogy a kategóriák nem illeszkednek pontosan az életedhez.</li>';
  }
  html += '</ul>';

  if (m.secureFriends || m.secureWork || m.secureAnchor) {
    html += '<p>A <em>biztonságos kapcsolataid</em> nemcsak védőfaktorok — hanem <strong>élő laboratórium</strong>. A testednek már van tapasztalata arról, milyen egy nyugalmi kötődés. A munka nem új képesség építése, hanem annak <em>átvitele</em> a kevésbé biztonságos kontextusokba.</p>';
  } else {
    html += '<p>Jelenleg még nincs kapcsolattípus, amelyben teljes biztonságod lenne. Ez nem hiány — ez a következő növekedési terület. <strong>Egyetlen</strong> biztonságos horgony-kapcsolat építése (nem feltétlenül romantikus) nagyságrendekkel gyorsítja az earned security felépítését.</p>';
  }

  return html;
}

function getActivationReading(r) {
  let html = '<p>Amikor triggerelődik a mintád, a rendszered bizonyos automatizmusokkal válaszol. Ezek két fő kategóriába esnek: <em>hiperaktivációs</em> stratégiák (a kötődési rendszert felerősítik) és <em>deaktivációs</em> stratégiák (a kötődési rendszert lezárják).</p>';

  html += `<p><strong>Hiperaktiváció-szint: ${r.hyperScore}</strong>`;
  if (r.hyperScore > 60) {
    html += ' — erős hiperaktivációs hajlam. A rendszered felgyorsul, keresi a kontaktust, belül sokat dolgozol.';
  } else if (r.hyperScore > 40) {
    html += ' — mérsékelt hiperaktiváció, specifikus helyzetekben.';
  } else {
    html += ' — alacsony hiperaktiváció, a rendszered nem erőlteti a közeledést.';
  }
  html += '</p>';

  html += `<p><strong>Deaktiváció-szint: ${r.deactScore}</strong>`;
  if (r.deactScore > 60) {
    html += ' — erős deaktivációs hajlam. Konfliktusban, nyomás alatt a rendszered lezár, racionalizál, feladatba menekül.';
  } else if (r.deactScore > 40) {
    html += ' — mérsékelt deaktiváció, bizonyos helyzetekben.';
  } else {
    html += ' — alacsony deaktiváció, nem fojtod le a rendszert.';
  }
  html += '</p>';

  html += `<p><strong>Szomatikus tudatosság: ${r.somaAware}</strong>`;
  if (r.somaAware > 60) {
    html += ' — jól észleled a testi jeleket. Ez kritikus erőforrás, mert a test korábban tudja a választ, mint a gondolat.';
  } else if (r.somaAware > 40) {
    html += ' — részben elérhető a testi jel. Érdemes gyakorolni.';
  } else {
    html += ' — a testi jeleket még nem veszed észre rendszeresen. Ez az egyik legkönnyebben fejleszthető terület.';
  }
  html += '</p>';

  if (r.hyperScore > 60 && r.deactScore > 60) {
    html += '<p class="pull-quote">Mindkét stratégiát magas szinten használod — ez a dezorganizált minta aláírása. A rendszered <em>gyorsan vált</em> a két pólus között, és ez kimerítő mind neked, mind a kapcsolataidnak.<span class="pull-quote-attr">klinikai megfigyelés</span></p>';
  }

  html += '<p>A tudatosítás első lépése: <em>felismerni</em>, hogy egy stratégia elindult. Nem leállítani — csak észrevenni, megnevezni. „Most hiperaktiválódik a rendszerem." „Most deaktiválódik." A névadás már lelassítja. A változás ebből a szünetből kezdődik.</p>';

  return html;
}

function getMentalReading(r) {
  let html = `<p>A <strong>mentalizáció</strong> — vagy reflektív funkció — az a képesség, hogy egyszerre tudod látni <em>magadat</em> és a <em>másikat</em> mint belső világgal rendelkező lényeket. Fonagy Péter kutatásai szerint ez az egyik legerősebb előrejelzője a kapcsolati sikernek és a pszichoterápiás változásnak.</p>`;

  html += `<p>A te mentalizáció-pontszámod: <strong>${r.mental}</strong>. `;
  if (r.mental > 70) html += 'Erős reflektív kapacitás — nehéz helyzetekben is képes vagy visszafogni az automatikus reakciót, és meglátni a komplexitást.';
  else if (r.mental > 50) html += 'Jó reflektív kapacitás nyugalomban — feszültség alatt néha elvész, de a készség megvan.';
  else if (r.mental > 35) html += 'A reflektív funkció ingadozó — néha jól elérhető, máskor nem.';
  else html += 'A reflektív funkció még nehezen hívható elő, különösen érzelmi feszültségben.';
  html += '</p>';

  html += '<p><strong>Sub-dimenziók:</strong></p><ul>';
  html += `<li><strong>A másik elméje</strong> (<em>${r.otherMind}</em>) — mennyire látod, hogy a partnerednek saját belső története van, ami nem rólad szól. ${r.otherMind > 60 ? 'Jó szint — nem tekinted magadra vonatkoztatva minden reakcióját.' : 'Fejleszthető — a partnerek viselkedése gyakran több, mint személyes üzenet rólad.'}</li>`;
  html += `<li><strong>Interocepció</strong> (<em>${r.interoception}</em>) — a testi jelek felismerése. ${r.interoception > 60 ? 'Jól elérhető — a test korábban tudja a választ, mint a gondolat, és te ezt használod.' : r.interoception > 40 ? 'Részben elérhető — érdemes gyakorolni testi scan-ekkel.' : 'Még nehezen elérhető — ez egy olyan képesség, amit testi gyakorlatokkal (yoga, meditáció, somatic experiencing) fejleszthetsz.'}</li>`;
  html += '</ul>';

  html += '<p>A mentalizáció <em>nem intelligencia kérdése</em> — sokszor a legokosabb emberek a leggyengébbek benne, mert túl gyorsan ugranak a magyarázatra és a megoldásra. A mentalizáció lassúság. Egy pici szünet a trigger és a reakció között.</p>';

  return html;
}

function getEarnedReading(r) {
  let html = `<p>Az <strong>earned security</strong> — szerzett biztonság — egy klinikailag dokumentált jelenség: olyan emberek, akik nem biztonságos kötődési háttérből jöttek, de az életük során <em>biztonságos kötődési mintázatot fejlesztettek ki</em>. Ez nem azt jelenti, hogy a régi minta eltűnik — azt jelenti, hogy már tudod, mi az, és van válaszod rá.</p>`;

  html += `<p>A te earned security pontszámod: <strong>${r.earned}</strong>. `;
  if (r.earned > 70) {
    html += 'Erős jelenlét. A régi minta már nem determinálja a viselkedésedet — van rálátás, van eszköz, van repair-kapacitás. A következő szint: a regulációt <em>bevinni a legnehezebb pillanatokba</em>, nem csak reflexióban alkalmazni.';
  } else if (r.earned > 50) {
    html += 'Jó alap. A tudatosság megvan, kezdeti eszközök is. A következő szint: <em>tágítani az ablakot</em> a trigger és a reakció között. Amikor már érzed, hogy elindul a minta, de még nem cselekedtél — ez az ablak az, ahol a változás történik.';
  } else if (r.earned > 35) {
    html += 'Elindult a folyamat. A mintázat nagyrészt még automatikus, de már érzed, hogy nem vagy vele azonos. Ez a kiindulási pont — a következő lépés a testi felismerés stabilizálása.';
  } else {
    html += 'A régi minta még nagyrészt automatikusan fut. Ez nem hiba — ez a valós kiindulás. A munka nem gyorsabb, ha eltagadjuk, hol vagyunk.';
  }
  html += '</p>';

  html += `<p><strong>Rupture-repair képesség: ${r.repairScore}.</strong> `;
  if (r.repairScore > 60) {
    html += 'Erős. Konfliktus után vissza tudsz találni — akár te kezdeményezel, akár a másik. Ez az egyik legjelentősebb earned security indikátor.';
  } else if (r.repairScore > 40) {
    html += 'Mérsékelt. Néha sikerül visszatalálni, néha napokig/hetekig elhúzódik. Érdemes erre konkrétan fókuszálni.';
  } else {
    html += 'Alacsony. A konfliktus utáni visszatalálás nehéz — hosszan tart, vagy elmarad. Ez az egyik legfontosabb fejlesztési terület, mert a párkapcsolati stabilitás döntően ezen múlik.';
  }
  html += '</p>';

  html += '<p class="pull-quote">A párkapcsolat nem a konfliktus-mentesség — hanem a <em>visszatalálás</em> minősége. Minden jó kapcsolatnak vannak rupture-pillanatai; a kérdés, hogy a repair megtörténik-e.<span class="pull-quote-attr">John Gottman · Sue Johnson</span></p>';

  return html;
}

function getRoadmap(r) {
  const tracks = [];

  // Priority 1: based on dominant pattern
  if (r.anxiety > 60 && r.anxActive > 60) {
    tracks.push({
      num: '01',
      title: 'Aktív szorongás <em>lassítása</em>',
      desc: 'A hiperaktivációs stratégiák (ellenőrzés, tesztelés, intenzív kontaktus-keresés) felismerése és lelassítása. Gyakorlati eszközök: 20 perces „pause-rule" mielőtt üzenetet küldesz triggerelt állapotban; érzelem-regulációs technikák (légzés 4-7-8, földeltségi gyakorlatok).',
      cadence: '6-8 hét · napi gyakorlat'
    });
  } else if (r.anxiety > 60) {
    tracks.push({
      num: '01',
      title: 'Szorongás-regulációs <em>bázis</em>',
      desc: 'A passzív szorongás (rumináció, aggódás) kezelésére eszköztár építése. Kognitív reframing, érzelem-naplózás, és testi földeltségi gyakorlatok. A cél: ne a külső megerősítés nyugtasson le, hanem a belső készség.',
      cadence: '8 hét · napi 10-15 perc'
    });
  } else if (r.avoidance > 60 && r.avoDismissing > 60) {
    tracks.push({
      num: '01',
      title: 'Mikro-<em>sérülékenység</em>',
      desc: 'Nem nagyot nyitni — csak egy fokkal többet, mint eddig. Heti 1 konkrét sérülékenység-gyakorlat egy biztonságos emberrel (egy érzés kimondása ítélet nélkül, egy szükséglet megnevezése, egy segítség-kérés). A lezárás felengedésének legbiztonságosabb útja.',
      cadence: '8 hét · heti 1 gyakorlat'
    });
  } else if (r.avoidance > 60) {
    tracks.push({
      num: '01',
      title: 'Testi <em>jelenlét</em>',
      desc: 'Az elkerülő rendszer a testből lép ki először (érzelmek lefojtása = testi jelek ignorálása). Testi scan gyakorlat, érzelem-nevezés, és a fizikai közelség fokozatos tolerálása. A test adja vissza azt, amit a gondolat már nem enged.',
      cadence: '10 hét · napi 5 perc'
    });
  } else {
    tracks.push({
      num: '01',
      title: 'Fenntartó <em>gyakorlat</em>',
      desc: 'A stabil profil fenntartásához heti érzelem-regulációs check-in (mi volt a legnagyobb kapcsolati trigger, hogyan válaszoltam, mit tennék másként).',
      cadence: 'heti 15 perc'
    });
  }

  // Priority 2: based on secondary dimension
  if (r.mental < 50) {
    tracks.push({
      num: '02',
      title: 'Reflektív <em>funkció</em>',
      desc: 'A mentalizáció gyakorlása konfliktus után: mit gondolhatott a másik, mi volt az ő érzése, hogyan látta a helyzetet. Nem abból, hogy kitaláljam helyesen — abból, hogy elképzelhetővé váljon. A legerősebb készség a kapcsolati stabilitáshoz.',
      cadence: '12 hét · minden konfliktus után 10 perc írott reflexió'
    });
  } else if (!r.contextMap.secureAnchor) {
    tracks.push({
      num: '02',
      title: 'Biztonságos <em>horgony</em>',
      desc: 'Egy konkrét ember kiválasztása (nem feltétlenül romantikus), akivel szándékosan gyakorolod a biztonságos kötődést: konzisztens kontaktus, rupture után repair, szükségletek megnevezése. Az earned security nem magányosan épül — egy élő kapcsolati kontextus kell hozzá.',
      cadence: '3-6 hónap · heti kontaktus'
    });
  } else {
    tracks.push({
      num: '02',
      title: 'Rupture-repair <em>gyakorlás</em>',
      desc: 'Konfliktus utáni visszatalálás tudatos gyakorlása. Nem a konfliktus elkerülése — a visszatalálás sebességének és minőségének javítása. Kimondott kérés: „erre kellenek percek." Kimondott bocsánatkérés. Kimondott elismerés a másiknak.',
      cadence: '8 hét · minden konfliktus kezdeményezett repair-rel'
    });
  }

  // Priority 3: always growth / metacognitive
  tracks.push({
    num: '03',
    title: 'Visszatérő ön-<em>ellenőrzés</em>',
    desc: 'Ez a felmérés 3 havonta újra kitölthető. A trend fontosabb, mint a pillanatfelvétel. Ha a szorongás-szint csökken vagy az earned security nő, tudni fogod, hogy a munka hat. Ha nem változik, érdemes más irányba fordulni vagy szakember támogatását bevonni.',
    cadence: '3 havonta · 20 perc'
  });

  let html = '<div class="roadmap">';
  tracks.forEach(t => {
    html += `<div class="rm">
      <div class="rm-n">Irány ${t.num}</div>
      <div class="rm-t">${t.title}</div>
      <div class="rm-d">${t.desc}</div>
      <div class="rm-cadence">${t.cadence}</div>
    </div>`;
  });
  html += '</div>';

  html += '<p style="margin-top:20px;font-size:14px;color:var(--ink-2);font-style:italic;">A felmérés nem helyettesíti a szakember munkáját. Ha bármelyik tengely tartósan magas tartományban marad, vagy a pontszámok erős szenvedést jeleznek, érdemes attachment-alapú terápiát keresni (EFT, mentalizáció-alapú terápia, vagy sématerápia).</p>';

  return html;
}


const attachmentNumbers=["anxPassive","anxActive","avoDismissing","avoFearful","hyperScore","deactScore","somaAware","mental","otherMind","interoception","earned","repairScore"]
const attachmentFlags=["anxRomantic","anxFamily","anxFriends","anxWork","avoRomantic","avoFamily","avoFriends","secureFriends","secureWork","secureAnchor","contextualFlex"]
export function bandReadings(id,key,value){
 const attachment=id==='kotodes'&&['anx','avo'].includes(key)
 const group=originalBands[id]?.[key]
 if(!attachment&&!group)return null
 const cuts=attachment?[0,30,50,70,100]:id==='maia2'?[0,1,2,3,4,5]:[1,1.6,2.2,2.8,3.4,4]
 const labels=attachment?['Alacsony','Mérsékelt','Emelkedett','Magas']:['Nagyon alacsony','Alacsony','Közepes','Magas','Nagyon magas']
 const keys=id==='maia2'?['low','reduced','mid','good','high']:['very-low','low','mid','high','very-high']
 return labels.map((label,i)=>{
  const lo=cuts[i],hi=cuts[i+1],last=i===labels.length-1
  const range=lo.toLocaleString('hu-HU')+' – '+(last?'':'< ')+hi.toLocaleString('hu-HU')
  return {range,label,active:Number.isFinite(value)&&value>=lo&&(last?value<=hi:value<hi),
   text:attachment?getDimDesc(key==='anx'?'anxiety':'avoidance',lo):group[keys[i]]}
 })
}
export function attachmentReport(record){
 if(record?.id!=='kotodes')return []
 const anxiety=record.d?.anx?.[1],avoidance=record.d?.avo?.[1]
 if(![anxiety,avoidance].every(x=>Number.isFinite(x)&&x>=0&&x<=100))return []
 const r={anxiety,avoidance,style:anxiety<40?(avoidance<40?'Biztonságos':'Elkerülő'):(avoidance<40?'Szorongó':'Szorongó–elkerülő')}
 const list=[['A két tengely együtt','<p>A leírás lehetséges mintát jelez. A besorolás mindkét tengelyen 40 pontnál vált. Az egyes tengelyek erősségét külön sávok mutatják.</p>'+getMapReading(r)],['A profil értelmezése',getProfileReading(r)]]
 const z=record.detail
 if(!Array.isArray(z)||z.length!==23||!z.every((v,i)=>i<12?Number.isFinite(v)&&v>=0&&v<=100:typeof v==='boolean')){
  list.push(['Miért nincs részletes terv?','<p>Ehhez a méréshez csak a két fő pontszám érhető el. Új kitöltésnél a mentés előtt választhatod a részletes mutatók megőrzését.</p>'])
  return list
 }
 attachmentNumbers.forEach((k,i)=>r[k]=z[i])
 r.contextMap=Object.fromEntries(attachmentFlags.map((k,i)=>[k,z[i+12]]))
 return [...list,['Kapcsolódási stratégiák',getSubdimReading(r)],['Kapcsolati helyzetek',getContextReading(r)],['Reakciók feszültségben',getActivationReading(r)],['Saját és mások érzései',getMentalReading(r)],['Biztonság és helyreállítás',getEarnedReading(r)],['Fejlesztési irányok',getRoadmap(r)]]
}
