# PSYCHE · 3.5

A #practice oldalon 59 hétnapos program választható. A naplóbejegyzések jelzik az előrehaladást. Az eredménylapokon a skála minimuma és maximuma közé vetített érték látható, három skálától radardiagrammal. Ez a helyzet nem népességi percentilis.

A Központ a kézzel választott témát és időkeretet a böngészőben tárolja. Az érzékeny szűrők engedélyezését nem jegyzi meg. A visszaállítás csak a Központ két beállítását törli.

A #center nézet témára és időkeretre szűrhető ajánlásokat ad. A becslés a fennmaradó tételek arányán alapul. A személyes összevetés az azonos skála korábbi mérését használja. Az idővonal csúszkával vagy a pontokra kattintva bejárható.

Az Összkép (#overview) 13 témában 59 kérdőívet kapcsol össze. Az eredménylapokon a mérésig tartó időszak választható. A riport kizárólag kijelölt mérésekből készül, oldalanként legfeljebb hat skálával. Ellenőrzés a `node analysis-test.mjs` paranccsal.

59 kérdőív, 1 443 tétel, 17 témakör. Keresés, vezetett utak, automatikus helyi mentés, újramérés, napló, PDF-nyomtatás és JSON-export.

A Térkép megmutatja, melyik témakört érintetted. A mérési diagram az adott eredményig legfeljebb 12 azonos skálájú kitöltést mutat sorrendben. A kapcsolódó tesztek szerkesztett tematikus ajánlások. A rendszer nem számít korrelációt vagy összesített személyiségpontot.

A futtatás és az előzetes korlátai a [fejlesztői leírásban](DEVELOPMENT.md) találhatók. A `node bundle.mjs` önálló, internet nélkül is megnyitható PSYCHE.html fájlt készít. A helyi HTML és a kiszolgált weboldal adatai külön tárolódhatnak.

A korábbi mentések átvétele szándékosan kimarad. A kérdőívek forrása a [korábbi projekt](https://github.com/jtdevzero/onismeret). A felület összegzett pontértékeket mutat, a teljes korábbi mélyelemzés nem része ennek a kiadásnak.


A Tudástár az eredeti adatlapok között keres. A Riportok nézetben a szűrő módosítása törli a kijelölést. A riport JSON-fájl kizárólag kijelölt méréseket tartalmaz. Az Adatok menü teljes exportja a naplót és a megkezdett kitöltéseket is tartalmazza.

A [kiadási ellenőrzés](AUDIT.md) újragenerálásához futtasd a `node audit.mjs` parancsot. A megjelenés beállítása a böngészőben marad. A személyes medián az adott skála előző legfeljebb 11 azonos tartományú mérését használja. Az önreflexiós kérdések forrása a korábbi projekt mélyelemzése, a YSQ-L kérdései új szövegek.

A kérdéslista bármelyik tételre ugrik. Hiányos válaszsor esetén az utolsó kérdésről az első üres tételhez tér vissza. A teljes PSYCHE JSON és a jelszavas mentés importálható (50 MB-ig). A riport erre nem alkalmas. A helyi tárolás változatlanul titkosítatlan. Az opcionális fájlvédelem AES-256-GCM, PBKDF2-SHA256, 600 000 iteráció. A helyi változat élvez elsőbbséget. Tesztelés: `node backup-test.mjs`.


A Profil nézetben a skálák, a tematikus kapcsolatok és saját célok érhetők el. A célok a teljes mentés részei. Régebbi, célok nélküli PSYCHE-mentések is betölthetők. A megosztható riport a célokat kihagyja.

HTTPS-en vagy localhoston az első betöltéskor a service worker csak a felsorolt statikus fájlokat menti. Az offline kész állapot megjelenése után az alkalmazás hálózat nélkül is használható. Új kiadásnál frissítsd a sw.js gyorsítótár-verzióját és a fájllistát. A telepítés elérhetősége a böngészőtől függ.

## 1.2

A Profil Big Five nézetében a 12–60 pontos skálák azonos tartománya jelenik meg. A heti program hétfővel kezdődik, a napi feladatot a kérdésből mentett naplóbejegyzés jelöli teljesítettnek. Az Utak nézet előre veszi a megkezdett állomásokat.

### Forrásellenőrzés

- [WHO-5 magyar PDF](https://cdn.who.int/media/docs/default-source/mental-health/five-well-being-index-%28who-5%29/who-5_hungarian.pdf) – az időszak, tételszám, válaszskála pontértékei és szorzó egyeznek, mind az öt megfogalmazás eltér.
- [Magyar PSS vizsgálat](https://real.mtak.hu/58534/) – az eredeti mintán megadott alfa nem tekinthető a saját fordítás megbízhatóságának. [Engedélykérés](https://www.cmu.edu/dietrich/psychology/stress-immunity-disease-lab/scales/index.html).
- [IPIP](https://ipip.ori.org/newPermission.htm) – az eredeti tételbank szabadon használható. A helyi tételmegfeleltetés nyitott.


## 1.5

Az automatikus léptetés kikapcsolható. Az utolsó válasz után külön gomb véglegesíti a mérést. A részeredmény 32 kérdőívnél a megválaszolt tételek összegét vagy átlagát és az elérhető végértékek tartományát mutatja. Más teszteknél a válaszgyakoriság és a tételes áttekintés érhető el. Ellenőrzés: node partial-test.mjs.

Három 30 napos program naplóbejegyzésekkel. A havi összegzés helyi naptári hónapokkal dolgozik. Az új forrásjegyzetek a MAIA-2, GQ-6 és SWLS pontozási szabályait vizsgálják. A GQ-6 összeg mellett az átlag is megjelenik.

## 2.0

A részeredmény 58 tesztben tartalmaz skálaértéket, amikor a megfelelő tételekre érkezett válasz. Az Imágó a már jelölt tételek intenzitását rendezi. Az előnézet csak tájékoztató jellegű. A végleges pontozás és az eredeti válaszazonosítók változatlanok. A mérési előzményekben két időpont azonos skálái vethetők össze. A kedvenceket a teljes mentés tartalmazza, korábbi mentésből hiányozhatnak.

Futtatás kiadás előtt: node check.mjs, node partial-test.mjs, node backup-test.mjs, node bundle.mjs. A technikai ellenőrzés nem igazolja a fordítások érvényességét vagy a felhasználási engedélyeket.


## 2.1

Kitöltés közben üres és megválaszolt kérdés is megjelölhető. Az áttekintő számra, szövegre és csoportra szűrhető. A jelölések a piszkozat részei, a végleges eredménybe és a megosztható riportba nem kerülnek. A régebbi mentések változatlanul használhatók.
