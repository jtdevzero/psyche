import {readings} from './reading-index.mjs'
/* Mélyelemzés: gondolkodas.mjs és kotodes-rs.mjs — PSWQ, RRS-10, IUS-12, ECR-RS. Sávhatár és biztos eredetállítás nincs. */
(function(D){

D.pswq = {
  cim: "Az aggódás mélyebben",
  bevezeto: [
    "Az aggódás főleg szavakban zajló, a jövőbeli lehetséges rossz kimenetekre irányuló gondolatsor. A PSWQ nem azt kérdezi, hogy van-e most gondod, hanem azt, hogy az aggódás nálad mennyire gyakori, mennyire eluralkodik, és mennyire nehéz abbahagyni.",
    "Az aggódás nem ellenség: a tervezéshez és az óvatossághoz is hozzátartozik. A nehézség akkor jelenik meg, ha a gondolat körbe-körbe forog, és nem vezet lépéshez."
  ],
  gyoker: [
    "Az aggódásra való hajlam mögött többféle tényező állhat egyszerre: alkat, tanult gondolkodási szokások, stresszes időszakok, bizonytalan környezet vagy a kontrollra való erős igény. Egy kérdőívből nem derül ki, hogy nálad melyik játszik szerepet."
  ],
  mindennap: [
    "Megjelenhet este az ágyban, feladatok közötti váltásnál, döntések előtt vagy várakozás közben. Egyeseknél a feladat befejezése után azonnal jön a következő aggodalom."
  ],
  fennmarad: "Az aggódás fennmaradhat azért is, mert közben megkönnyebbülést vagy készültségérzést ad, így a gondolat „működni látszik”. A kutatók ezért különbséget tesznek az előre vivő, tervezéshez vezető és a körözés jellegű aggódás között.",
  lepesek: [
    "<strong>Aggódási idő:</strong> jelölj ki napi tíz percet, amikor az aggodalmaknak helyük van; a nap többi részében jegyezd fel és halaszd el őket.",
    "<strong>Kimenet vagy lépés:</strong> egy aggodalom mellé írd oda, van-e most megtehető kis lépés. Ha nincs, azt is.",
    "<strong>Lassítás:</strong> légzés, séta vagy mozgás után nézd meg újra ugyanazt a gondolatot."
  ],
  kerdesek: [
    "Melyik aggodalmam jelez ténylegesen teendőt?",
    "Mikor vezetett az aggódásom jobb felkészüléshez, és mikor csak elfáradtam tőle?",
    "Kinek mondhatnám el, mi jár a fejemben, ha éppen eluralkodik?"
  ],
  megjegyzes: "A PSWQ-hoz nem közlünk sávhatárt: nem vettünk át publikált határértéket, ezért az eredmény leíró, nem diagnosztikus. Tartós, életvitelt akadályozó aggódás esetén kérj szakmai segítséget."
};

D.rrs = {
  cim: "A rumináció mélyebben",
  bevezeto: [
    "A ruminatív válaszstílus azt írja le, mit teszel akkor, amikor lehangolt vagy: a rossz hangulatra, annak okaira és következményeire fókuszálsz, vagy inkább elterelődsz és cselekszel. Az RRS-10 két részre bontja ezt: töprengés (brooding) és reflektálás (reflection).",
    "A töprengés a passzív, önmarcangoló „miért velem?” típusú gondolkodás, a reflektálás a céltudatosabb utánagondolás. A kutatásokban a kettő nem ugyanúgy függött össze a lehangoltsággal, de a kép összetett, és vita tárgya."
  ],
  gyoker: [
    "A ruminatív válaszstílus kialakulhat tanult szokásként, nehéz tapasztalatok után, bizonytalan környezetben vagy akkor, ha a rossz érzésre adott válasz nem volt megtanítva. Egy kérdőív nem mutatja meg, nálad mi áll a háttérben."
  ],
  mindennap: [
    "Egy kellemetlen megbeszélés után, este, egyedül, vagy akkor, amikor az ember az okokat keresi. Közben könnyű elveszíteni a kapcsolatot a konkrét teendőkkel."
  ],
  fennmarad: "A rágódás gyakran kontrollérzetet ad, mintha a megértés már a megoldás része lenne. Ha azonban a kérdések ismétlődnek, és nincs új információ, a hangulat nem javul, és a teendők elmaradnak.",
  lepesek: [
    "<strong>Kérdés cseréje:</strong> a „miért vagyok ilyen” helyett: „mi segítene most egy kicsit?”",
    "<strong>Időkeret:</strong> ha leírod és elemzed, adj rá tíz percet, utána tegyél egy apró lépést.",
    "<strong>Megosztás:</strong> mondd el valakinek, mi jár a fejedben, ha biztonságos."
  ],
  kerdesek: [
    "Mi az, amiről újabb információ nélkül is újra gondolkodom?",
    "Mikor segített, hogy végiggondoltam valamit, és mikor fokozta a rossz hangulatot?",
    "Mit tennék, ha ma nem a megértés lenne a cél?"
  ],
  megjegyzes: "Az RRS-10-hez nem közlünk publikált sávhatárt: nem vettünk át ilyet, ezért az eredményoldal nem sorol sávba. A fejezetben szereplő beosztás házi, tájékozódó támpont, nem minősítés. Ha a lehangoltság hetek óta tart, vagy felmerül, hogy nem akarsz élni, kérj segítséget: Lelki Elsősegély 116-123, azonnali veszélyben 112."
};

D.ius12 = {
  cim: "A bizonytalanságtűrés mélyebben",
  bevezeto: [
    "A bizonytalanságintolerancia azt a hajlamot írja le, hogy a nem tudást és a váratlant nehezen viseled, még akkor is, ha a kedvezőtlen kimenet esélye kicsi. Az IUS-12 két oldalát méri: az előre aggódást (prospektív) és a cselekvést gátló, elkerülő oldalt (inhibitoros).",
    "A bizonytalanságtűrés nem jellemhiba. A kutatások szerint összefügghet az aggódással és más szorongásos jelenségekkel, de nem azt mutatja meg, hogy a helyzet tényleg veszélyes-e."
  ],
  gyoker: [
    "Szerepet játszhat az alkat, a tanult hozzáállás, a korábbi váratlan események vagy a környezet kiszámíthatatlansága. Egy kérdőívből nem tudható, hogy nálad melyik."
  ],
  mindennap: [
    "Utazások, döntések, munkahelyi változások és várakozás idején. Egyesek még több információt gyűjtenek, mások elhalasztják a döntést vagy kerülik a helyzetet."
  ],
  fennmarad: "Az információgyűjtés, a megerősítéskérés és az elkerülés rövid távon enyhítheti a feszültséget, de közben azt üzeni, hogy a bizonytalanság elviselhetetlen, így a következő alkalommal erősebben jelentkezhet.",
  lepesek: [
    "<strong>Elég-információ:</strong> döntsd el előre, mennyi információ elég egy döntéshez.",
    "<strong>Kis kísérlet:</strong> vállalj egy kis, bizonytalan kimenetű lépést, és jegyezd fel, mi történt valójában.",
    "<strong>Jóslat és eredmény:</strong> írd le, mire számítasz, és később vesd össze azzal, ami történt."
  ],
  kerdesek: [
    "Mi az, amit most nem tudok, és mégis tehetek valamit?",
    "Melyik bizonytalanságot viseltem jobban, mint vártam?",
    "Ki tud segíteni abban, hogy kicsit kevésbé kelljen mindent előre tudnom?"
  ],
  megjegyzes: "Az IUS-12-höz nem közlünk sávhatárt. A magyar mintán végzett vizsgálatban (Bakos és mtsai, 2024) a kétfaktoros szerkezet megerősítő elemzése nem igazolódott, ezért az alskálákat óvatosan olvasd. Az eredmény leíró, nem diagnosztikus."
};

D.ecrrs = {
  cim: "A kötődés kapcsolatonként mélyebben",
  bevezeto: [
    "A kötődési szorongás azt mutatja, mennyire aggódsz, hogy az adott személy nem törődik veled eléggé, vagy elhagy. A kötődési elkerülés azt, mennyire érzed kényelmetlennek a közelséget, a megnyílást és a rászorulást. Az ECR-RS mindkettőt négy kapcsolatra külön méri.",
    "Az ECR-RS nem azonos az ECR-R-rel: más szerkezetű eszköz, ezért a két eszköz pontszáma nem hasonlítható össze."
  ],
  gyoker: [
    "A kapcsolatonkénti kötődés többféle tapasztalatból formálódhat: az adott kapcsolat történetéből, a másik viselkedéséből, a saját alkatodból és a korábbi kapcsolataidból. A kérdőív ezeket nem választja szét."
  ],
  mindennap: [
    "Eltérhet, hogy kinek mondod el a gondjaidat, kinek nem, kinél aggódsz, ha késik a válasz, és kinél érzed magad nyugodtnak. Ez a különbség normális, nem következetlenség."
  ],
  fennmarad: "Egy kapcsolatban tartós minta lehet a kérés elkerülése vagy a megerősítés gyakori keresése, mert az ismerős reakciók ritkán kapnak új tapasztalatot. A másik viselkedése is hat rád, és a te viselkedésed is rá.",
  lepesek: [
    "<strong>Térkép:</strong> írd le, melyik kapcsolatban mi a leggyakoribb reakciód, ha a másik távolodik vagy közelebb kerül.",
    "<strong>Kis nyitás:</strong> válassz egy biztonságos kapcsolatot, és oszd meg egy apró, de valódi érzésedet.",
    "<strong>Kérdés a másiktól:</strong> kérdezd meg, mi segít neki, amikor elbizonytalanodik."
  ],
  kerdesek: [
    "Melyik kapcsolatomban érzem magam a legbiztonságosabbnak, és mi teszi ezt lehetővé?",
    "Kinek mutatom meg a legkevésbé, mit érzek legbelül?",
    "Mi változott az elmúlt években egy-egy kapcsolatomban?"
  ],
  megjegyzes: "Az ECR-RS-hez nem közlünk sávhatárt, és nem sorol típusba. Az eredmény egy kapcsolatonkénti pillanatkép, nem ítélet rólad vagy a másikról. A szülői kapcsolatra adott válaszok nem bizonyítanak semmilyen gyermekkori eseményt."
};

})(readings);
