# Változásnapló

A 10.2.1 előtti bejegyzések a korábbi README.md folyamszerű változásnaplójából kerültek ide, szövegük változatlan. A régi szövegben szereplő útvonalak és számok az akkori állapotot írják le, a jelenlegi állapotot az `AUDIT-CONTENT.md` és az `audit/content.json` mutatja.

## 11.04 – WHO-5 „Részletesen” szint a C-szint keretében (2026-12-20)

- A WHO-5 fejezet „Részletesen” szintje 823 szóról 594 szóra rövidült (C-szint: 300–600), a magyar, angol és német szövegben azonos szerkezettel. Kikerült az öt tétel egyenkénti felsorolása, két magyarázó bekezdés, a közepes és a magas sáv leírása és a forrásösszefoglaló bekezdés; a sávhatárok, a forráskorlátok és a „nem diagnózis” jelzés megmaradt. A pontozás nem változott.

## 11.03 – Német és angol címkék a séma-összehasonlító szakaszokon (2026-12-20)

- A „Pszichológiai háttér”, „Mi a különbség?”, „Saját helyzet / szempont” címkék sémanévvel együtt fordítva (de/en, 200 kulcs); újramérés: az angol nézeteken nincs magyar maradék a fixture-neveken és a külső forráscímeken kívül.
- A pontozás és a magyar szöveg nem változott. Anyanyelvi lektorálás nem történt.

## 11.02 – Angol és német felületi szövegek pótlása (2026-12-20)

- **Pótolt fordítások:** 250 német és 216 angol felületi szöveg (olvasóoldalak, nem lefordított részletek, „és mtsai" → „u. a." / „et al."). A magyar forrás és a pontozás nem változott.
- **Könyvcímek:** csak a korábban ellenőrzött magyar címek maradnak magyarul, a többi eredeti (angol) címmel jelenik meg.
- Nem ellenőrzött: a fordításokat anyanyelvi lektor nem nézte át; az olvasóoldalak egy része és a 230 vágott kulcs még hátra van.

## 11.01 – Közel a sávhatárhoz, kézzel rajzolt ábrák, ellenőrzött könyvcímek (2026-12-20)

- **„Közel van a sáv határához" megjegyzés** az eredményoldalon (csak minőségi; számszerű mérési hiba nincs, mert a forráskatalógusban nincs kérdőívenként ellenőrzött megbízhatósági adat). Krízisjelzésű eredményen és a krízisküszöbök közelében nem jelenik meg; a pontozás és a sávhatárok nem változtak.
- **Kézzel rajzolt hatású ábrák** (Beállítások → Olvashatóság, eszközszintű, alapból ki): determinisztikus, adatot nem változtató vonalremegés; kikapcsolva az ábrák bájtra azonosak. Az önálló `PSYCHE.html`-ben a kapcsoló látszik, de hatástalan.
- **Könyvcímek:** a nem igazolt „A tökéletesség mítosza" helyett *A tökéletlenség ajándéka*; 18 magyar kiadási cím két magyar könyváruház-találat alapján megerősítve, a nem igazolt magyar címek helyén az eredeti angol cím áll (`docs/KONYVCIM-ELLENORZES.md`). A magyar címek oldalról nem lettek letöltve, csak keresési kivonatok alapján ellenőrzöttek.
- **Nyitott:** a könyvcímek kézi ellenőrzése moly.hu-n/OSZK-ban; szakmai és anyanyelvi átnézés.

## 11.00 – Időkapszula, szakember-összefoglaló, audit-maradék (2026-12-20)

- **Levél a jövőbeli önmagadnak (`#capsule`):** a levél a nyitási napig (7 nap – 5 év) nincs renderelve; csak additív, opcionális `capsules` mező a profilban (régi mentések, karantén, egyesítés működnek). A „lezárt" jelleg felületi, nem kriptográfiai: a szöveg a mentésben ugyanúgy szerepel, mint a jegyzetek, a jelszavas titkosítás védi.
- **Vidd el a terapeutádhoz (`#sheet`):** egyoldalas, nyomtatható összefoglaló a kijelölt mérésekből, mintázatokból, célokból; a szabad szöveg nem kerül a mentésbe; krízisjelzésnél a blokk mindig megjelenik.
- **Dokumentumcím** nézetenként (WCAG 2.4.2), **egykarakteres gyorsbillentyűk kikapcsolhatók** (WCAG 2.1.4, eszközszintű beállítás), **halott `routes()` kód törölve**, a „Vezetett utak" hivatkozás a valós oldalra mutat.
- **Service worker:** a frissítési figyelők egyszer regisztrálnak, az „Újratöltés" gomb nem ragad letiltva, a hálózat-első fetch 4,5 s után a gyorsítótárra esik vissza (ha van), másik lapon történt frissítésnél jelzősáv.
- **Szándékosan kihagyva ebből a kiadásból:** a könyvcímek javítása (a magyar kiadások címei még nem igazoltak oldalról).
- **Nyitott:** szakmai átnézés (szakember-összefoglaló szövegei, krízisblokk a nyomtatott lapon), anyanyelvi en/de átnézés.

## 10.99 – Mai kártya, csendes mód, auditjavítások (2026-12-19)

- **Mai kártya** a kezdőlapon: egyetlen javasolt következő lépés a meglévő szabályokból (félbehagyott kérdőív, futó útvonal, program, újramérés); krízisjelzésű eredménynél nem ad feladatot, csak a támogatási blokkot.
- **Csendes mód** krízisközeli eredménynél: a krízisblokk után egy nyugodt mondat, a részletes eredmény gombra nyílik.
- **Krízisblokk minden adatnézeten** (profil, összegzés, napló, idővonal, térkép, saját könyv stb.), egyszer; a PHQ-9 részeredménynél a 9 pontozott tételre; a „következő lépés" ajánlás nem jelenik meg krízisjelzés mellett. Új adatvezérelt teszt (`tests/browser-crisis-sweep-test.mjs`).
- **Titkosított profil feloldása:** elavult kérdőívdefiníció miatt érvénytelenné vált tételek külön (karanténban) megmaradnak, nem akadályozzák a feloldást; a zárolási képernyőn letölthető a lezárt tároló. A mentésformátum csak opcionális mezőkkel bővült.
- **Terapeutamód, e-mail, offline:** az ügyfélfájl importja ellenőrzött (HTML-injekció, érvénytelen időpont, méret- és darabszámkorlát), törölhető minden ügyfél, zároláskor memóriatörlés; az e-mailes mentés a munkamenet adatát is tartalmazza; a service worker előgyorsítótárába bekerült három kérdőívmodul; csatorna-üzenet ellenőrzése.
- **Helyesség:** az idősor pontozási verzió szerint szűr; az „Újrakezdem ma" nem írja felül a futó útvonalat; render-hiba nem látszik hálózati hibának; helyi nap az exportokban; automatikus zárolás görgetésnél is él.
- **Fordítás:** a `confirm()` ablakok, a több elemre tört mondatok (109) és a dátumok en/de nyelven is lefordulnak; új felületi szövegek en/de.
- **Nyitott:** az olvasóoldalak további bekezdései en/de-ben még magyarok; az importüzenet „{counts}" része magyar marad en/de-ben.

## 10.98 – Fordítási kör (angol, német) és címsorhierarchia (2026-12-19)

- **Hosszabb szövegek mindkét nyelven teljesek:** az `i18n-prose-check` szerint en és de is 2996/2996 szöveg (31 398 szó); korábban 2882/2996 (114 hiányzott: esetek, könyvtár, jelenetek, esszék, gyakorlatok).
- **Javított magyar fejezetek újrafordítva (en és de):** YSQ ED, YSQ FA, MSPSS, WHO-5; a GRIT PE és az UWES VI bekezdésszáma a magyarral egyezik (96 és 120).
- **Német fejezetek szinkronja (részleges):** 77 fejezetben a sávhatárok, a biztonsági sorok és a környezeti bekezdések a magyarhoz igazítva; hibás számok javítva (pl. SAPS, AUDIT H, TAS, UWES DE, SAS), a VIA „remény" fejezetben a krízisszöveg (116-123, 112) visszakerült, 22 gyakorlatban a „Vigyázz" figyelmeztetés. A három magyar birtokos végű névalak javítva, a teljességi teszt ismert maradéklistája üres (0).
- **Felületi szótár:** az en/ui.json és de/ui.json a 10.92–10.97 kiadások új szövegeivel és a futásidőben talált, eddig fordítatlan feliratokkal bővült (forráscímkék, hivatkozások szerzői kötőszavai, kártyák, útvonaloldal). Felmérés a futó oldalon fiktív profillal: a fordítatlan szövegek száma 2726-ról 665-re csökkent (angol, 29 nézet).
- **Címsorhierarchia:** minden nézeten pontosan egy h1, és nincs szintugrás (aria-level normalizáló a `src/core/dom.mjs`-ben, a megjelenés nem változik); új `tests/browser-headings-test.mjs` (56 korábbi h1→h3 ugrás → 0).
- **Szándékosan kihagyva:** a 160 karakternél vágott felmérési kulcsok, a több szövegcsomópontra tört mondatok és a nem ellenőrzött könyvcímek nem kerültek a szótárba; a `confirm()` ablakok és a nem csomópontos szövegek magyarul maradnak (kódváltoztatás kell).
- **Nem történt meg:** anyanyelvi lektorálás (en, de); a német hosszú blokkok teljes újrafordítása (158 blokk legalább 38%-kal rövidebb a magyarnál); az angol fejezetek blokkszintű összevetése a magyarral.
- Nem módosult: mentésformátum, pontozás, krízisszabályok.

## 10.97 – Vizuális egység, importpróba, tartalmi mintavétel (2026-12-18)

- **Vizuális egység (mért):** a `.panel` kártya a többi kártyaszint tokenjeit kapta (sugár 22 → 20 px, azonos árnyék; Eredményeim, Napló, Idősor, Beállítások, Eredmény); a hálónézet nagyítógombjai 44 px szélesek. Új teszt: `browser-visual-unity-test` (19 nézet, 4 téma/szélesség kombináció). A kezdőlapon kívüli főnézeteken axe-core 0 hiba. **Nem javított, jelzett:** h1→h3 címsorugrások több nézeten, a kártyabeágyazás mélysége (szerkezeti átalakítás, szemrevételezett kiadásba való).
- **Importpróba:** új `browser-import-abort-test` – megszakított vagy be nem fejezett import semmit nem ír a profilba (oldal elhagyása, döntés nélküli hozzáadás, fájl/jelszó cseréje, hibás jelszó és sérült fájl, elutasított teljes felülírás, próbavisszaállítás). Valódi hibát nem talált, kód nem változott; mutációs próbával igazolt, hogy a teszt a védelem kiiktatásakor elbukik.
- **Tartalmi mintavétel** (YSQ ED, YSQ FA, MSPSS, WHO-5; csak a magyar szöveg, a szerkezet változatlan): hibás mondatok és ragok javítása; diagnózis-szerű és túlzó állítások puhítása (pl. a FA „Anna” esetében); az MSPSS alskálánként négy (nem három) tételének javítása; a WHO-5 önellentmondó magyar validálási közlésének javítása; hiányzó „helyi fordítás nem validált” jelzés pótlása. **Szakmai (pszichológus) lektorálást nem helyettesít**, az angol és német változat az új magyar szöveghez képest elavult (a fordítás a projekt végén készül újra).
- **Jelzett, nem javított:** a `zimet1990`, `topp2015`, `nguyen2024`, `arican2023` forrásokhoz nincs tartalmi egyezés-igazolás a `sources.json`-ban; a `schema` és `papp2017mspss` forrás igazolása „nem ellenőrzött”; a WHO-5 Részletesen szintje 823 szó (a C-szint táblázat szerint 300–600).
- Nem módosult: mentésformátum, pontozás.

## 10.96 – Adaptív programkezelés a 7, 14 és 30 napos útvonalaknál (2026-12-18)

- **Szüneteltetés és folytatás:** szünet alatt nem számít le elmaradt napot; folytatáskor onnan megy tovább. Kész útvonal nem szüneteltethető.
- **Törlés:** egy útvonal végleges törlése kifejezett megerősítéssel, csak az adott útvonalat érinti.
- **Export:** egy útvonal önálló JSON-fájlként, hálózati forgalom nélkül; a meglévő import visszaolvassa.
- **Napi beállítás:** napi cél, gyakorlat (lépéscímből vagy saját), időkeret percben és opcionális reflexió; minden mező üresen hagyható.
- **Mentésformátum:** a `route-…` kulcs és a `values` hossza változatlan; a bejegyzés egy új, **opcionális** `meta` mezőt kap. A régi mentések változatlanul érvényesek. **Régebbi alkalmazásverzió** az új exportot betölti, de a `meta` mezőt eldobja (szünet és napi beállítás elvész, az útvonal és a jelölések megmaradnak).
- A lépésszövegek nem módosultak; a kezelőfelület szövegei szakmai átnézésre várnak.

## 10.95 – Eltérő irányú jelzések, ajánlások egy helyen (2026-12-18)

- **Mintázatok: „Eltérő irányú jelzések”.** Ha két mérés ugyanarra a témára eltérően jelez (az egyik átlépi a szabály küszöbét, a másik nem), a nézet megmutatja mindkét mért értéket tartománnyal és dátummal. A küszöbök a meglévő mintaszabályokéi, **új küszöb nincs**. Négy szabály: kötődési szorongás (ECR-R / Mélytérkép), kötődési elkerülés, jóllét és stressz (WHO-5 / PSS-10), magány és jóllét (UCLA-3 / WHO-5). A szöveg kimondja: nem hiba, nem ellentmondás a személyben, nem diagnózis és nem ok. Egy mérésből nincs jelzés. **A szabálylista és a szövegek szakmai átnézésre várnak.**
- **Navigáció:** az ajánlások (`#center`) egyetlen néven szerepelnek: a „Mi fér bele ma?” név a kezdőlapon és a Továbbiak tárgymutatóban is ugyanaz (a régi „Ajánlások” név megszűnt). A Továbbiak továbbra is teljes tárgymutató. Az útvonal változatlan.
- Új tesztek: `tension-test`, `browser-tension-test`; bővített `browser-home-test`. Nem módosult: mentésformátum, pontozás.

## 10.94 – Portré dátummal, a háló szöveges változata (2026-12-18)

- **Portré:** a kitöltött kérdőívek jelölése mellett a legutóbbi mérés dátuma látszik; kimondott szabály: egy mérésből nem számolunk változást, ahhoz legalább két mérés kell ugyanazzal a kérdőívvel.
- **Kapcsolati háló:** az ábra szöveges változata listaként (`role=list`) is elérhető, a még nem mért kérdőívek „még nincs mérés” jelzéssel; a tematikus kapcsolat jelzése és az ok-okozati állítás hiánya tesztelt.
- A mérés törlése után a portré frissül (tesztelt).
- Új teszt: `browser-portrait-test`. Nem módosult: mentésformátum, pontozás.
- Nem épült meg: ellentmondás-jelzés a térképen (jóváhagyott szabálylista kell hozzá).

## 10.93 – Kezdőlap rendezése, háromszintű eredményolvasat (2026-12-18)

- **Kezdőlap:** a verziószám csak a láblécben látszik; a bevezető kártya a hero szélességében van; a kilenc másodlagos hivatkozás a „További helyek” összecsukható szakaszba került (elérhető maradt).
- **Eredményolvasat három szinten:** Röviden (cím, vezérmondat, áttekintő sor) · Gyors olvasat · Részletes olvasat. Az alapértelmezés a részletes, a nyomtatás mindent mutat.
- A krízisblokk mindhárom szinten látszik és nem rejthető el (új teszt: `browser-readmode-crisis-test`, szintetikus PHQ-9 22 pont).
- Új teszt: `browser-home-test`. Nem módosult: mentésformátum, pontozás.

## 10.92 – Egyszerűbb importfelület (2026-12-18)

- Az előnézet egy összegző mondattal kezdődik („N válaszról kell döntened” vagy „Hozzáadáskor … Semmi nem törlődik.”); csak a nem nulla csoportok jelennek meg.
- A **teljes felülírás** külön, alapból zárt szakaszba került („Teljes felülírás (ritkán kell)”), magyarázattal; az egyesítés gombja nem keveredik vele.
- Nem módosult: mentésformátum, egyesítési logika, pontozás.

## 10.91 – Import: célok, döntési kényszer, kihagyott program (2026-12-18)

- **J4**: a célok változáslistája a célok időpontja alapján számol (a `id` a kérdőívet jelöli, nem a rekordot), így azonos kérdőívhez tartozó külön célok nem esnek egybe.
- **J5**: az automatikus nyertes csak javaslat. Minden vitás tételről kifejezett döntés kell, addig a „Betöltés” nem ír semmit; a tömeges döntés külön „a javasolt” lehetőséggel is elérhető.
- **J6 első lépés**: a régi, utótag nélküli kulcson kihagyott, azonos kezdőnapú, eltérő hosszú program az előnézetben megnevezve jelenik meg (hossz, kész napok). Az új, utótagos kulcsoknál (10.90) ez nem fordul elő.
- Nem módosult: mentésformátum, pontozás.

## 10.90 – Visszakövethető mintázat, 7 és 30 napos útvonal (2026-12-18)

- **Mintázatok „Mi alapján?”**: a jelzés mellett megjelenik a mért érték, a tartomány és a dátum; a szöveg kimondja, hogy a küszöb átlépését jelzi, nem diagnózist és nem okot.
- **Kapcsolati térkép**: a kapcsolat tematikus, nem bizonyított statisztikai összefüggés (a mintázatoknál és a térképnézetben is).
- **7 és 30 napos útvonal** a meglévő 14 napos lépésekből szerkesztve. A szövegek szerkesztett átvételek, **szakmai átnézésre várnak**.
- **Útvonalkulcs (J6)**: a 14 napos kulcs változatlan (`route-ÉÉÉÉ-HH-NN`), a 7 és 30 napos `-7`, illetve `-30` utótagot kap, így azonos kezdőnapon több útvonal is élhet egymás mellett; a régi mentések érvényesek maradnak. Régebbi alkalmazásváltozat az utótagos kulcsot nem ismeri fel (visszafelé nem teljes kompatibilitás).
- Új teszt: `tests/browser-trace-test.mjs`; bővített `route-test`, `backup-test`, `browser-route-test`.

## 10.89 – Három hiányzó fejezetábra (2026-12-18)

- **Új ábrák** (magyar, angol és német fájlban azonos szerkezettel): `ysq.fa` – a kudarcséma köre (`cycle`), `nsss.PA` – a partner- és aktivitásfókuszú elégedettség két forrása (`matrix`, elméleti szemléltetés, nem mért kategória és nem határérték), `mspss.total` – a három támogatási forrás (`wheel`, az alskálákra mutat).
- Az ábrák csak azt szemléltetik, ami a fejezet szövegében már szerepel; új állítás, szám, forrás nincs. Az angol és német ábraszöveg gépi fordítás, nem lektorált.
- A minőségi audit „pótlandó” listája üres: az ábra nélküli 9 fejezet mind szándékosan az (krízis-közeli).
- Nem módosult: mentésformátum, pontozás.

## 10.88 – Gyors és részletes olvasat az eredményoldalon (2026-12-18)

- **Új:** az eredményoldalon „Gyors olvasat” / „Részletes olvasat” kapcsoló. A gyors nézet a veszélyjelzést (a kapcsoló fölött, nem rejthető el), az összegzést, a kiemeléseket, a magas YSQ-sémákat és a skálakártyákat mutatja; a részletes (alapértelmezett, a korábbi viselkedés) mindent: változástábla, skálatérkép, idősor, kézikönyv, forrás, kapcsolódó témák, napló-ötletek. A választás helyben megmarad (`psyche-read`, nem része a mentésnek), billentyűvel és ≥ 44 px-es célponttal elérhető, nyomtatásban minden látszik.
- Nincs új szakmai szöveg: csak a meglévő szakaszok csoportosítása. Az en/de felirat gépi fordítás, nem lektorált.
- **Teszt:** új `tests/browser-readmode-test.mjs` (CI-ben). YSQ-eredmény gyors nézetben 8362 → 6002 px magas (fiktív minta, 390 px).
- Nem módosult: mentésformátum, pontozás, tartalom.

## 10.87 – Ellenőrzetlen területek lezárása: 200 %-os betűméret, lassú hálózat, sötét képpárok (2026-12-17)

- **Hiba javítva (sötét képpár átnézésekor találtam):** a Részpontok panelben a kártya felirata, címe és értéke összetapadt, mert a `.quiztools` szabály `list-item`-re állította a kártya fejlécét. Javítva (`#liveScores .readCard>summary`), a képpárok frissítve.
- **Lassú hálózat:** a kérdésmodul tétlen időben előre betöltődik (nem töltődik adattakarékos módban). Mérés 400 ms / 400 kbit/s szabályozással: az első kérdés megjelenése 1311 ms → 39 ms az előtöltés után. Ha a felhasználó az előtöltés előtt nyit kérdőívet, a korábbi „Kérdések betöltése…” út működik.
- **200 %-os betűméret:** új `tests/browser-zoom-de-test.mjs` (de/en/hu, 320 és 390 px, kezdőlap, kitöltés, beállítások, könyvtár, terapeutamód): nincs vízszintes túlcsordulás. A böngésző betűméret-beállítását a gyökér `font-size:200%` közelíti; valódi böngészőbeállítás és valódi eszköz továbbra is emberi lépés.
- Nem módosult: mentésformátum, pontozás, tartalom.

## 10.86 – app.mjs: a kérdőív-kitöltő nézet külön modulba (2026-12-17)

- **Kódszerkezet:** a `question()` nézet (kérdés, válaszok, Eszközök, élő részpontok, automatikus továbblépés, visszavonás) az `app.mjs`-ből a lusta `src/features/question.mjs` modulba került; a viselkedés változatlan. Az állapot (`questionState`, `questionTimings`) az `app.mjs`-ben marad, mert a `previewTest` és a billentyűkezelő is használja.
- **Méret:** `app.mjs` 93–94 KB → 86 KB (a 100 KB keretből), az indulási modulok száma változatlanul 60 (a modul az első kérdésnél töltődik, a service worker előre gyorsítótárazza, az önálló `PSYCHE.html`-ben benne van).
- **Teszt:** nincs új viselkedés, a meglévő böngészős tesztek (kitöltés, fastfill, eszközmátrix, kérdés-UX, import, útvonalak, offline, axe, bundle) futottak.
- Nem módosult: mentésformátum, pontozás, tartalom.

## 10.85 – Megosztás: alapból csak a riport; útvonal-tárolás 7/14/30 napra (2026-12-17)

- **Megosztás / e-mail:** a teljes profilmentés alapból nincs kipipálva; csak a riport (tételes válaszok nélkül) hagyja el az eszközt. Felirat mondja meg, mi megy el (riport / riport + teljes profilmentés), en/de fordítással. A jelszómező és a figyelmeztetés csak a mentésfájlnál jelenik meg.
- **Útvonal-tárolás:** a `route-…` napló-bejegyzés hossza 7, 14 vagy 30 nap lehet (`ROUTE_LENS`); a 14 napos mentések változatlanul érvényesek. Azonos kezdőnapú, eltérő hosszú vagy azonosítójú útvonalat az import nem keveri össze (a helyi marad, a kész napok nem vesznek el). **A 7 és 30 napos útvonal tartalma és felülete még nincs meg**, csak a tárolás készült el.
- **Dokumentáció:** `docs/AUDIT-10.78-VALASZ.md`: az audit minden pontja, a reprodukció és a bizonyíték, külön a nem elkészült részek.
- **Tesztek:** `tests/browser-email-share-test.mjs` (alapértelmezés, felirat), `backup-test.mjs` (7/14/30, eltérő hossz).
- Nem ellenőrzött: valódi eszköz megosztási lappal.

## 10.84 – Fejezetenkénti minőségi audit (2026-12-17)

- **Új:** `tools/quality-audit.mjs` → `audit/quality.json` és `docs/MINOSEG-AUDIT.md`: 264 soros bizonyítéktábla (szint, státusz, szószám, közös szöveg, forrás ellenőrzött/db, ábra, 15 szakasz, segítségkérő szakasz, en/de), külön az emberi lektorálás oszlopa. A CI `--check`-kel őrzi a frissességet; `tests/quality-audit-test.mjs`.
- **Ábra nélküli 12 fejezet egyenként indokolva:** 9 szándékosan ábra nélküli (DES-II ×4, PHQ-9, AUDIT ×4: krízisblokkos nézetek közelében a tulajdonos szabálya szerint nincs ábra); 3 ábra-jelölt, még nem készült el (`ysq.fa`, `nsss.PA`, `mspss.total`).
- **Lektorálási sor:** en/de anyanyelvi átnézés (0/264), a forrás-állításegyezés szúrópróbája emberi lektorral, az ábra-jelöltek.
- **Nem állítjuk:** a forrásellenőrzés nem bizonyítja, hogy a hivatkozott kutatás minden állítást alátámaszt.

## 10.83 – „Kész” státusz mind a 264 fejezetnek (2026-12-17)

- **Státusz:** a tulajdonos jóváhagyta a „kész” státuszt, és közölte, hogy a magyar szövegek jogi és szakmai átnézése megtörtént, szakpszichológus végezte, a 21 új „Mikor érdemes segítséget kérni?” szakaszt is beleértve. A `content/tiers.json` és mind a 264 fejezet frontmatterje: `status: kész`, `review: szakpszichológus`. Ez a tulajdonos közlése; a repóban lektori dokumentum nincs, a jogi átnézés a státuszsémában nem szerepel.
- **Kapu:** a `tools/content-audit.mjs` kész-kapuja mind a 264 fejezetre átmegy (15/15 szakasz, szintminimum, közös szöveg < 10 %, minden forrás ellenőrzött). Ehhez a forrásellenőrzés újrafutott: 779/779 ellenőrzött (korábban 742; 37 forrás hiányzott).
- **Forrásellenőrző javítása:** néhány Crossref-rekord (pl. APA PsycTests, `papp2017mspss`) felcseréli a név- és vezetéknevet; a `tools/verify-sources.mjs` a szerző keresztnév-mezőjét is elfogadja. A cím, az év és a DOI egyezése továbbra is feltétel.
- **Felület:** a fejezet alatti megjegyzés „Szakpszichológus lektorálta. …” lesz; az en/de szöveg külön mondja, hogy a magyar eredetit szakpszichológus ellenőrizte, a fordítás gépi és nem lektorált.
- **Teszt:** a `tests/content-audit-test.mjs` az ellenőrzött forráskulcsokat az `audit/sources.json`-ból adja a kapunak (mint a CLI).
- **Nem ellenőrzött / nem állítjuk:** az en/de szövegek anyanyelvi lektorálása nincs meg; a hivatkozások ellenőrzése a forrás létezését és egyezését igazolja, nem azt, hogy minden állítást alátámasztanak.
## 10.82 – Mobil kitöltés: Részpontok gomb, stabil nézet, képpár-regresszió (2026-12-17)

- **Részpontok gomb:** a kérdés fejében közvetlen gomb nyitja/zárja az élő részpontokat egy érintéssel; az élő részpontok külön dobozba kerültek (nem az Eszközök panelbe), így a kérdés nyitott állapotban is látszik. A választás és a pozíció nem változik.
- **Stabil nézet:** az automatikus továbblépés a `scrollTo(0,0)` helyett csak akkor görget vissza, ha a kérdés feje kicsúszott a látványból.
- **Teszt:** új `tests/browser-question-ux-test.mjs` (CI-ben): 320–430 px, 44 px célpont, nincs vízszintes görgetés, látható kérdésfej, egy érintéses nyitás/zárás, 200 %-os betűméret (gyökér `font-size` közelítéssel).
- **Képpár-regresszió:** új `tools/visual-pairs.mjs` + `tests/visual/*.png` (8 nézet, világos/sötét). Kézi átnézésre való, nem CI-kapu; a referenciaképeket a tulajdonos/ember nézze át, automatikusan nem frissülnek.
- **Nem ellenőrzött:** valódi iOS/Android készülék, képernyőolvasó (VoiceOver/TalkBack), böngészőbeli betűméret-beállítás (csak közelítés), német felirat 200 %-nál. A kezdőlap-referencia a kiadás számát is tartalmazza, ezért minden kiadásnál eltér (várt). Ismert apróság: az élő részpont-kártya címsorában a „Kitöltöttség” és a skálanév közt szűk a térköz (korábbi stílus).
## 10.81 – Import felület: tételenkénti döntés, böngészős próba (2026-12-17)

- **J3 felület:** vitás piszkozatnál tételenként választható a helyi vagy a fájlbeli válasz (a tétel szövegével és a két válasz címkéjével), plusz „minden vitás tételnél” gyorsválasztó. A csak az egyik oldalon szereplő válaszok mindig megmaradnak; nyitott döntéssel nem menthető az egyesítés.
- **Kódszerkezet:** az import számítása tiszta `planImport` függvény (`backup.mjs`): döntéslista, változáslista, nyitott döntések. A felület ezt hívja.
- **Teszt:** új `tests/browser-import-test.mjs` (CI-ben): jelölés-bővülés, olvasási haladás, új gyakorlat, új kész nap, ismételt import (nincs változás), tételes döntés. `backup-test.mjs` a `planImport`-ot is fedi.
- Nem módosult: mentésformátum, pontozás. Nem ellenőrzött: valódi eszköz, képernyőolvasó.

## 10.79 – Import: jelölések, olvasási haladás, tételenkénti egyesítés (2026-12-17)

Külső audit (PSYCHE 10.78 – ismételt audit) megállapításainak önálló ellenőrzése és javítása. Az audit R1/R2 pontjai (újranyitás utáni írás, rövidülő piszkozat jelzése) a megismételt próbán rendben voltak, megőrizve.

- **J1 – jelölések (reprodukálva, javítva):** azonos válaszoknál a fájlban lévő jelölés (`flags`) elveszett az egyesítéskor (`mergeProfile` → `[]`). Most a jelölések rendezett, ismétlésmentes uniója marad; hiányzó `flags` mezős régi mentés olvasható; ismételt importnál nincs változás.
- **J2 – olvasási haladás (a mentési eredmény helyes volt, a gomb nem):** új, tiszta `diffProfile(current,pending)` közös változáslista (új / módosult piszkozat, jelölés, napló-kulcs). Az „Hozzáadás” gomb és az előnézet ezt használja, így az azonos elemszámú, de bővülő `read-…` és `route-…` bejegyzés is alkalmazható változás; puszta időbélyeg- vagy pozícióeltérés nem.
- **J3 – egy vitás tétel miatt kieső válaszok (reprodukálva, javítva):** a vitás piszkozatnál eddig az egész egyik oldal maradt; most a csak egy oldalon szereplő válaszok mindig megmaradnak, a döntés csak a vitás tételekre vonatkozik. Az API a tételenkénti döntést (`{tételszám:'local'|'file'}`) is fogadja; a felület egyelőre piszkozatonkénti választót mutat (a tételes felület a következő lépés).
- **dryRestore:** a csak jelölésben/pozícióban eltérő piszkozat nem számít „elvesző válasznak”.
- **Tesztek:** új szakaszok a `backup-test.mjs`-ben (J1 négy eset, J2 diff és ismétlés, J3 három eset). Nincs mentésformátum-változás, nincs migráció.
- **Nem ellenőrzött:** böngészős UI-próba a tételenkénti választóra (még nincs ilyen felület); valódi eszközös teszt.

## 10.78 – Segítségkérő szakasz a hiányzó 21 fejezetben (2026-12-17)

- **Tartalom:** a „Mikor érdemes segítséget kérni?” szakasz 21 fejezetből hiányzott (ysq ma, ds, su, di, em, sb, is, pu; smi impulsive, soother; pvq SD, HE; grit CI; via perseverance, honesty, zest, love, fairness, humility, self_regulation, beauty). Mindegyik kapott egy, a skála témájához kötött bekezdést hu/en/de nyelven a „Szakirodalom és korlátok” szakasz elé. Tegező, diagnózis és módszerleírás nélkül; megnevezi a tartós (hetek óta fennálló), életvitelt érintő jeleket, kimondja, hogy egyetlen kérdőív nem dönt, és tartalmazza a Lelki Elsősegély Telefonszolgálatot (116-123) és a 112-t. Az erősség-skálákon (via, pvq, grit) a szöveg a téma valós kockázatához kötődik, nem tünetként kezeli az erősséget.
- **Gépi fordítás:** az en/de bekezdések gépi fordítások, anyanyelvi átnézés nincs; a magyar szövegek szakmai átnézése sincs meg (`review: nincs`).
- **Teljesítménykeret:** az önálló `PSYCHE.html` kerete 7600-ról 7700 KB-ra nőtt (a fájl mind a 264 fejezetet három nyelven tartalmazza, az új bekezdések 4 KB-tal átlépték a régit). Az indulási JS és az `app.mjs` kerete változatlan.
- **Közös szöveg:** a bekezdések első változata sablonos mondatai miatt 8 fejezetnél 10 % fölé vitte a közös szöveg arányát (lint bukott); egyedi megfogalmazásra írtam át. A legmagasabb érték most 9,9 % (ysq/sb), vagyis a keret közelében van: további bővítésnél ezt a fejezetet figyelni kell.
- Nem módosult: pontozás, sávhatár, kód, tárolás. A fejezetek státusza változatlanul `mintafejezet`.

## 10.77 – Rendrakás: iief/las, axe-útvonalak, eszközmátrix, leltár, mentés-üzenet (2026-12-17)

- **Kód (iief, las, tas, DES):** három soha nem hívott `subBand` függvény (iief, DES, TAS) és a las `band5` segédfüggvénye törölve. Viselkedés nem változott.
- **Las (szeretetstílusok):** az eredményoldal olvasata mind a hat skálán a fejezetek helyi beosztását követi (3 alatt alacsony, 3–3,99 közepes, 4-től magas; `cut`), nem a tartomány harmadait. A las/storge szövegcímkéi az ábrával egyeznek (Mérsékelt, Erős, hu/en/de); a ludus és mania szakaszai a „4 vagy több” határt mondják ki (eddig „4 fölött”). Pontszám nem változott. A határok helyi beosztások, nem publikált értékek. A `tests/band-limit-test.mjs` a las skálákat is őrzi.
- **Axe:** az útvonallista 24-ről 42 nézetre bővült (`#test/…`, `#review/…`, `#preview/…`, `#compare`, `#history`, `#map/0`, `#profile/…`, `#route`, `#start`, `#why`, `#checkin`, `#therapist` és a venn/body/template ábrás fejezetek). Egy valódi hibát talált: a `#map/0` témakör-gyűrű hivatkozásainak neve nem tartalmazta a látható számot (`label-content-name-mismatch`); az aria-label most „N. téma”. 294 nézet × téma × szélesség, 0 hiba.
- **Eszközmátrix (új teszt):** `tests/browser-device-matrix-test.mjs`: 320×568, 360×780, 390×800, 430×932, 844×390, 768×1024, 1440×940; 14 nézet; nincs vízszintes görgetés, kilógó elem; kitöltésnél az első válasz görgetés nélkül látszik és legalább 44 px. Emulált Chromium, valódi eszközt nem helyettesít.
- **Mentés:** ismeretlen, de megfelelő alakú napló-kulcsnál (újabb kiadás mentése) a visszatöltés továbbra is elutasítja a fájlt (adatot nem dobunk el csendben), de az üzenet megmondja az okot; a hibaüzenet nem tartalmazza a bejegyzés tartalmát. Formátum nem változott.
- **Tartalmi leltár:** az `AUDIT-CONTENT.md` táblázata új szempontokkal bővült: ábrák száma és típusa, sávábra jelölése (helyi/tájékozódó), segítségkérő szakasz, en/de fordítás megléte; az összképben összesítés. Teszt őrzi, hogy nincs jelöletlen sávábra.
- **Nyitott, nem javítottam:** 21 fejezetből hiányzik a „Mikor érdemes segítséget kérni?” szakasz (ysq ma, ds, su, di, em, sb, is, pu; smi impulsive, soother; via perseverance, honesty, zest, love, fairness, humility, self_regulation, beauty; pvq SD, HE; grit CI). Tartalmi munka, külön kiadásban. A kérdés → válasz → előnézet folyamat kiemelése `src/features`-be külön PR-t kap (az `app.mjs` 95 205 B, a keret 102 400).

## 10.76 – Sávok egységesítése az eredményoldal és a fejezetek között (2026-12-17)

- **Eredményoldal és fejezet egy beosztással:** ahol a fejezet ábrája helyi (nem publikált) háromosztású beosztást ad, az eredményoldal alsó/közepes/felső olvasata eddig a tartomány harmadait használta. Mostantól a fejezet saját határát (`cut`, `readings-*.mjs`): smi healthy és impulsive (3 alatt · 3–3,99 · 4-től), tas DDF (9-ig · 10–13 · 14-től), sdi S (19-ig · 20–28 · 29-től) és D (25-ig · 26–38 · 39-től), via bátorság, kreativitás, kíváncsiság (7-ig · 8–11 · 12-től) és hála (6-ig · 7–10 · 11-től). A pontszám, a kérdések és a pontozás nem változott, csak az olvasat osztálya, ezért a pontozási verzió nem nő. A határok helyi beosztások, nem publikált értékek.
- **UWES-9:** a határ az eredményoldali kódban is 4,66 (eddig 4,67). A kilenc tétel átlaga k/9 értékeket vehet fel, így a besorolás egyetlen elérhető értéknél sem változik. A kézikönyvi ötosztályú sávval egyezést a teszt minden elérhető átlagra ellenőrzi.
- **RRS-10:** az eredményoldal megjegyzése most pontosan írja: publikált sávhatárt nem közlünk, a fejezet beosztása házi, tájékozódó támpont. Új sávot az eredményoldal nem kapott.
- **Teszt:** `tests/band-limit-test.mjs` új szakasza őrzi, hogy ezeknek a skáláknak a `cut` értéke egyezik a fejezet sávjaival, és az UWES olvasata minden elérhető átlagon egyezik a kézikönyvi sávval.
- **Képi átnézés:** a venn, body és template ábrák mobil és asztali nézetben, világos és sötét témában (15 fejezet, az ábrák kinyitott szakaszokkal); túlcsordulást, levágást, olvashatatlan szöveget nem találtam. Egy ábra (bf/N venn) képét nem készítettem el, mert a szakasza alapból rejtett szint mögött van. Valódi eszközön nem néztem.

## 10.75 – Új ábratípusok (2026-12-17)

- **Új típusok** (`src/ui/figures.mjs`, `docs/ABRAK.md`): `venn` (2–3 halmaz és közös rész), `body` (sematikus testalak számozott zónákkal, nem anatómiai, kényes fejezetben tiltott), `template` (kitölthető űrlap, a „Mentés a jegyzeteimbe” a meglévő jegyzetek közé ír, nincs új tárolóformátum, nincs hálózat).
- **Saját mérés az ábra mellett:** a fejezet alapból zárt „Saját eredményem megjelenítése” blokkja vonalzót mutat az utolsó mért értékkel és a fejezet sávhatáraival (csak ha a mentett skála min–max értéke pontosan egyezik az ábráéval), ≥ 2 azonos verziójú mérésnél idősort, a Big Five fejezeteken az eredményoldali radart. A pont helyet jelöl, besorolást nem ad.
- **Szerkezet:** a tiszta diagramfüggvények (`plot`, `radar`) a `src/ui/charts-pure.mjs`-be kerültek, hogy Node-tesztben is betölthetők legyenek (a `charts.mjs` csak az eseménykötést tartja); az indulási kérések száma 66 → 67 (`tests/browser-perf-test.mjs` kerete emelve, +~3 KB), a bájtkeretek változatlanok.
- **Szabály, teszttel őrizve:** a Gyakorlatok szakaszban csak `template` ábra lehet; testalak és sablon nem kerül des, phq9, audit, iief, sdi, saq, bpns, asrs fejezetbe; segítségkérő és 116-123/112 szakaszba semmilyen ábra; az ábra HTML-jében nincs inline eseménykezelő (CSP).
- **Tartalom:** a tényleges darabszámokat a `tests/figures-test.mjs` kimenete adja. Az en/de ábraszövegek gépi fordítások.
- Nem ellenőrzött: valódi eszközön a megjelenés, az en/de szövegek szakmai és anyanyelvi átnézése; a sablonok a meglévő gyakorlatokat tükrözik, szakmai átnézés nincs.

## 10.74 – Ábraátnézés és sávhatár-ellenőrzés (2026-12-17)

- **Képi és geometriai átnézés:** mind a 251 ábrás fejezet betöltve mobil (390 px) és asztali (1100 px) nézetben, világos és sötét témában (4 variáns). Túlcsordulást, levágott vagy szó közepén törő szöveget, üres ábrát automatikusan kerestem; hibát nem találtam. Az ábrák egy részét képen is átnéztem (összes ábra mobil/világos, a sáv-, rács-, körcikk- és oszlopábrák asztali/sötét). Egy hibát találtam és javítottam: a kiemelt körcikk és kör számjegye sötét háttéren alig látszott (kontraszt).
- **Sávhatárok ellenőrzése a kódban lévő sávozással** (51 sávábra). Javítva: `iief/IS`, `iief/OF`, `las/storge` (a kód sávjai szerint), `saps/D` (10-ig alacsony, 11–15 közepes, 16-tól magas; a fejezet törzse is igazítva), `smi/healthy`, `smi/impulsive` (a szélek). A többinél a kód vagy a fejezet saját szövege igazolja a határt; a leírásban ott van a „helyi beosztás / nem publikált határérték” jelzés. Publikált forrású határ csak a `sci/total` 16-os és a `tas/total` 61-es értéke; az uwes határai külföldi kézikönyvből származnak, a kézikönyv nincs a `content/sources.json`-ban.
- **Ismert kód–fejezet eltérések (nem javítva, döntést igényel):** az eredményoldal a `cut` nélküli skáláknál (via, smi, tas/DDF, sdi/S) a tartomány harmadait használja, a fejezetek és ábrák a saját beosztásukat; a `readings-3.mjs` UWES-határa 4,67, a `munka.mjs`-é 4,66; a `readings-4.mjs` az RRS-nél „nem közlünk sávhatárt”, a fejezet házi sávot ad; az `iief` `subBand` és a `las` `band5` függvényt nem hívja semmi; a `las/storge` törzs címkéi (Közepes/Magas) eltérnek a kódétól (Mérsékelt/Erős).

## 10.73 – Fejezetábrák (2026-12-17)

- **Ábramotor:** `src/ui/figures.mjs`, hat típus (lépéssor, kör, 2×2 rács, sávok, vízszintes oszlopok, körcikkek), saját SVG-vonalikonokkal, emoji nélkül. A fejezetfájlban `~~~ábra <típus>` blokk írja le; a szintaxist a `docs/ABRAK.md` rögzíti. Minden szöveg escape-elve jelenik meg, a kör és a körcikk SVG-je képernyőolvasó elől rejtett, mellette számozott szöveges lista áll.
- **Tartalom:** magyar fejezetekben ábra, az en/de párokban azonos típussal és tételszámmal. A tényleges darabszámot a `tests/figures-test.mjs` kimenete adja. Az ábra magyarázó, nem személyes eredmény; szövege nem számít bele a szószámba és a közös szöveg arányába.
- **Sávok:** a kiírt tartomány a sávsor harmadik mezője (`sáv: felső határ | címke | tartomány`), így egész összegű skálán nem jelenik meg félrevezető „0–3 / 3–6” felirat. A sávhatárok többsége helyi beosztás, a fejezet szavaival és a „nem publikált határérték” jelzéssel; a maia2.noticing ötsávos ábráját kiszedtem, mert a határokat a kód nem igazolja.
- **Szabály:** nincs ábra a Gyakorlatok, a „Mikor érdemes segítséget kérni?” és a 116-123 / 112 szakaszokban, valamint a phq9, des és audit fejezetekben (teszt őrzi).
- A `tests/translation-completeness-test.mjs` az ábrablokk kulcsait rendszerkódként kezeli. A `tests/figures-test.mjs` a `verify.yml`-ben fut.
- Nem ellenőrzött: valódi eszközön a megjelenés, az en/de ábraszövegek szakmai és anyanyelvi átnézése, a sávhatárok forrásigazolása ott, ahol „helyi beosztás” a jelzés.

## 10.72 – Integrációs kiadás (2026-12-17)

- Beolvasztva egy kiadásba: 10.63 (DES-II krízisblokk), 10.64 (jelszó NFC), 10.65 (14 napos útvonal, menü), 10.66 (h1, radar, érintési célpontok), 10.67 (terapeutamód rev), 10.69 (gyors kitöltés mobilon), 10.70 (e-mailes küldés), 10.71 (kötődés fordított pontozás, pontozási revízió 2), a mentési hibák javítása (P1, P2) és a 30 lektori csomag (10.68).
- **Visszafelé nem kompatibilis irány:** a 10.65-ös `route-YYYY-MM-DD` napló-kulcsot és a 2-es pontozási revíziójú kötődés-mérést a korábbi kiadások elutasítják (az új kiadás a régi mentéseket olvassa).
- A számozás a külön ágakon elkészült 10.63–10.71-es bejegyzéseket követi; a VERSION az integrációs kiadásé.
- **Teljesítménykeret:** az `ysq` fejezetcsomag a lektori bővítések miatt 525 KB-ról 590 KB-ra nőtt (188 KB gzip); a „fejezet többlete” keret (`tests/browser-perf-test.mjs`) 700 KB-ról 800 KB-ra, az önálló `PSYCHE.html` kerete (`tests/perf-budget-test.mjs`) 7400 KB-ról 7600 KB-ra emelve (a mért méret 7437 KB). Az indulási keretek változatlanok.
- A fordítások (en/de) a módosított magyar fejezetekhez gépi úton igazodnak, részben elavultak; szakmai és anyanyelvi átnézés nincs.

## 10.63 – DES-II krízisblokk (2026-12-16)

- **Hiba (docs/AUDIT-BIZTONSAG.md, 3. tétel, D2):** a szabályzat felsorolta a disszociációt, de a DES-II eredménye nem váltott ki támogatási blokkot (`crisisKinds` csak a PHQ-9-et és az AUDIT-ot ismerte).
- **Forrás (PubMed-rekordból ellenőrizve):** Carlson és mtsai 1993, *Validity of the Dissociative Experiences Scale in screening for multiple personality disorder: a multicenter study*, Am J Psychiatry 150(7):1030, PMID 8317572, DOI 10.1176/ajp.150.7.1030. Az absztrakt szerint 1051 fő mellett a diszkriminanciaanalízis érzékenysége 76%, specificitása 76–85%, a 30-as határérték hasonló eredményt adott; a 30 vagy afeletti pontszámúak 17%-ánál, a 30 alattiak 99%-ánál nem állt fenn a vizsgált rendellenesség. A határ tehát szűrési jelzés, nem diagnózis. A forrás a `content/sources.json`-ban `carlson1993` kulccsal van (`claimCheck`: alátámasztott).
- **Változás:** új `dissociation` krízisfajta: DES-II tételátlag (0–100) ≥ 30 esetén ugyanaz a nem kikapcsolható blokk jelenik meg, mint a többi fajtánál, minden nézetben (eredmény, részeredmény teljes piszkozatnál, Eredményeim, Összehasonlítás, idősor, profilkártya, riport, terapeutamód). Szöveg: nyugodt hangú, 116-123 és 112, szakember felkeresése, „nem diagnózis”, „a magyar fordítás nem validált”, módszerleírás nélkül; hu/en/de. Hiányos piszkozatnál nem jelez.
- **Nem változott:** a DES-II pontozása, a pontozási verzió, a mentésformátum.
- **Tesztek:** `tests/crisis-test.mjs` (határ: 29,9 nem, 30 igen), `tests/crisis-matrix-test.mjs` (8 feltétel × 8 felület, 3 nyelv, 967 ellenőrzés; DES-II 30 és 100 jelez, 29,6 és 0 nem), `tests/browser-crisis-views-test.mjs` (DES-II 31 → blokk az Eredményeim és Összehasonlítás nézeten, 29 → nincs).

## 10.64 – Jelszó Unicode-normalizálása (NFC) (2026-12-16)

**Titkosítást érint, visszafelé kompatibilis.** A `docs/AUDIT-BIZTONSAG.md` B1 pontja (K): az NFC és NFD alakú ékezetes jelszó eltérő kulcsot adott (a `árvíztűrő-tükörfúrógép` jelszó 22, illetve 31 UTF-16 egység, az NFD-vel a visszafejtés `OperationError`-ral bukott).

- **Kulcsképzés:** új titkosításnál (`backup.mjs` `seal`, `src/core/therapist.mjs` `thSealJson`) a jelszó a PBKDF2 előtt `normalize('NFC')`-n megy át; a 12 karakteres minimumot a normalizált jelszóra ellenőrizzük. Az iterációszám (600 000), a hash (SHA-256), a só és a formátumazonosítók (`psyche-aes-v1`, `psyche-th-vault-v1` stb.) nem változtak.
- **Kompatibilitás:** visszafejtésnél sorban NFC, nyers (a beírt), NFD alakkal próbálkozunk, ismétlődés nélkül; a régi, normalizálatlan jelszóval készült mentések és terapeuta-tárolók így változatlanul nyílnak. Hibás jelszónál mindhárom próba elbukik, a hibaüzenet változatlan. Nyitáskor semmi nem íródik át automatikusan; a következő, felhasználó által indított mentés már NFC-vel készül.
- **Teszt:** új `tests/password-nfc-test.mjs` (a CI-ben is fut): a 10.63-as kulcsképzés önálló másolatával készült régi mentés és tároló nyers NFC, NFD és vegyes alakú jelszóval is megnyílik; az új mentés NFC és NFD beírással is; hibás jelszó elutasít; rövid jelszó elutasít.
- A `sw.js` gyorsítótár-neve a fájlok hash-éből újraszámolva (`tools/stamp-sw.mjs`, 170 asset). VERSION nem változott.

## 10.71 – Kötődés: fordított pontozás javítása (2026-12-17)

- **Hiba (reprodukálva a mainen):** a Kötődési mélytérkép (`kotodes`) mentalizáció (§ 05) és szerzett biztonság (§ 06) szakaszának mind a 20, pozitívan megfogalmazott tételén hibásan `r: true` volt, ezért az egyetértés *csökkentette* a `mental`, `otherMind`, `interoception`, `earned` és `repairScore` mutatót (minden válasz 7 → 0; minden válasz 1 → 100), miközben a leírások (`bands.mjs`, `readings-0.mjs`) a magasabb értéket tekintették jobbnak.
- **Javítás:** a 20 tételről leveszi a fordítást (`content/special.mjs`). Az elkerülés két „open" tétele (15., 18.) továbbra is fordított. A szorongás és az elkerülés pontszáma nem változik.
- **Pontozási verzió:** a `kotodes` mérései mostantól `revision: 2` jelölést kapnak (`scoringRevision` a `backup.mjs`-ben); a többi kérdőív 1-es marad. A régi (1-es, vagy jelölés nélküli) kotodes-mérések változatlanul olvashatók, de az idősor és az összevetés nem kapcsolja őket az újakhoz. A régi mérések mentalizáció- és szerzettbiztonság-mutatója fordított irányú, ezért nem összevethető.
- **Teszt:** új `tests/kotodes-reverse-test.mjs` (arany esetek, régi mentés, verzió), felvéve a `verify.yml`-be; az aranyfixture a fordított tételek jegyzékét és a verzióleírást frissíti.

## 10.72 – Mentési hibák javítása (P1, P2)

- **P1 (reprodukálva a mainen):** újranyitás után az első helyben módosítás nem íródott ki, mert a `connectStore().read()` az élő rekordobjektumokat adta vissza, és a `write` eltérésvizsgálata ezért azonos értéket látott. A `read()` mostantól minden ágon (`profile` rekord, összeállított profil) strukturált mélymásolatot ad. A rev-ellenőrzés, a sorba állított írás és a BroadcastChannel-védelem változatlan; a tárolóformátum nem változott.
- **P2:** a piszkozat-egyesítés tartalom szerint történik. Azonos válaszok: nincs duplikálás, a helyi marad. Ellentmondás nélküli eltérés: a két oldal válaszai egyesülnek. Ellentmondó válasz: a több válaszú, azonos számnál a (mindkét oldalon megadott, eltérő) frissebb `updated` az automatikus nyertes, egyébként az import-előnézetben választani kell (megtartom a helyit / a fájlét); a Hozzáadás addig le van tiltva. A nem választott változat eltérő válaszai nem kerülnek a profilba (a fájlban megmaradnak).
- Idő szerint azonosított mérések, jegyzetek és célok: azonos idő és tartalom kimarad, azonos idő és eltérő tartalom esetén a fájl eleme a legközelebbi szabad ezredmásodpercre kerül (előtte elveszett), ismételt importnál nem duplázódik. Megfigyelések (`log`): a helyi kulcs továbbra is nyer (nem módosítottuk).
- `dryRestore`: külön számolja a teljes visszaállításnál hiányzó, rövidebb, eltérő és azonos piszkozatokat és az eldobott választ, a mérés/jegyzet/cél „elveszne” számát tartalom szerint adja; a próba nem ír a profilba.
- Az első sikeres mentéskor egyszer kérjük a `navigator.storage.persist()`-et (ha támogatott, hibánál csendben kimarad). A Beállítások a tartós tár állapotát (igen/nem/nem támogatott) már korábban kijelezte.
- Új tesztek: `tests/storage-reopen-test.mjs`, `tests/merge-conflict-test.mjs`, közös hamis IndexedDB: `tests/lib-fake-idb-store.mjs`.

## 10.67 – Terapeutamód: többlapos védelem (rev), ütközésjelzés (2026-12-16)

- **Hiba (`docs/AUDIT-BIZTONSAG.md`, B2):** két böngészőlapon nyitott terapeutamódnál a `thOpenStore.save` az egyetlen `sealed` rekordot ellenőrzés nélkül felülírta, az utolsó írás elvitte a másik lap módosítását. A hiba a `tests/therapist-rev-test.mjs` 2. pontjában (két „fül”, azonos kiinduló rev) a javítás előtt reprodukálható volt.
- **Javítás:** a tároló a lezárt rekord MELLETT, külön `rev` kulcsban egész számlálót őriz. Mentéskor egyetlen tranzakcióban összeveti a tárolt rev-et azzal, amelyből a lap dolgozott; eltérésnél `ThConflict`, a tároló nem változik. A felület magyarul jelzi („Másik lapon módosult az adat”, a mentés leállt), és két választást ad: **Összefésülés** (háromutas: új elemek mindkét oldalról megmaradnak, a végleg törölt ügyfél nem támad fel, azonos azonosítójú vagy kódú új elem nem vész el, a kód -2 utótagot kap) vagy **Újratöltés** (a nem mentett módosítás elvész, ezt a gomb szövege előre jelzi). Adat nem íródik felül némán.
- **Értesítés:** azonos eredetű `BroadcastChannel` (`psyche-therapist-rev`), amely kizárólag a rev számot küldi, adatot soha; nincs hálózat. A másik lap „Frissítés” gombot kap, a nézet magától nem íródik át. Zárolt lapon a következő megnyitáskor újraolvas.
- **Tárolóformátum-bővítés, visszafelé kompatibilis:** az adatbázis neve és verziója (`psyche-therapist-v1`, 1) és a lezárt rekord (formátum, kulcsképzés, titkosítás) változatlan. A rev nélküli, 10.66 előtti tároló rev=0-val töltődik be, az első mentés rev=1-et ír (a `tests/therapist-rev-test.mjs` 7. pontja, régi alakú tárolóval). A régi `load()` és a várt rev nélküli `save()` megmaradt. Korlát: a 10.67 előtti kód (régi, gyorsítótárazott lap) nem frissíti a rev-et, így az ő írását az új lap nem veszi észre; frissítés után ez megszűnik.
- **Nem változott:** titkosítás és kulcsképzés, ügyfélenkénti végleges törlés, álnév és kód ellenőrzése, pontozás, mentésformátum a saját profilnál.
- **Tesztek:** új `tests/therapist-rev-test.mjs` (két „fül”, ütközés, értesítés, összefésülés, törlés végleges, régi tároló) és `tests/browser-therapist-rev-test.mjs` (két oldal egy kontextuson; rev=7 a teszt végén); közös `tests/lib-fake-idb.mjs`. A `tests/therapist-large-test.mjs` a tárolókulcsokat `['rev','sealed']`-re várja. `app.mjs` 93 021 bájt (változatlan, a módosítás a lusta betöltésű terapeutamodulokban van); `sw.js` gyorsítótár-neve újrabélyegezve.

## 10.65 – 14 napos útvonal, rendezett menüoldalak, páros nézetek elnevezése (2026-12-16)

- **14 napos „hol kezdjem” útvonal (`#route`, F7):** napi egy apró lépés (check-in, WHO-5, egy mondat a naplóba, PSS, visszanézés, Energiamérleg, Big Five, Életkerék, cél, zárás és újramérés), haladás-követéssel, pontszám, sorozat és határidő nélkül; a kimaradt nap bármikor pótolható. A szöveg kimondja: egy újramérés nem bizonyítja, hogy az útvonal okozta a változást. Lusta modul (`src/features/use-route.mjs`, `globalThis.psycheUse.routeView`), az `app.mjs` indulási gráfjába nem kerül; a „Hol kezdjem” oldalról és a Fejlődés oldalról érhető el.
- **Mentésformátum (új, opcionális `log` kulcs):** `route-ÉÉÉÉ-HH-NN` (a kezdőnap), `{time, text:'start', values:[14 elem, 0 vagy 1]}`. A mentés-ellenőrzés érvényes naptári napot, pontosan 14 elemet, 0/1 értéket és `[a-z0-9]{1,12}` azonosítót követel; titkosítva és JSON-ban is körbejár. Összefésüléskor a két oldal kész napjai egyesülnek. A régi (kulcs nélküli) mentések változatlanul betöltődnek. Visszafelé: a 10.64-nél régebbi kiadás az ismeretlen `route-` kulcsot tartalmazó fájlt elutasítja (mint a `checkin-` kulcsnál a 10.19-ben), ezért ilyen mentést régi kiadásba ne tölts vissza. Az idővonal eseménylistája és a CSV nem tartalmazza az útvonalat.
- **F6 – menüoldalak (útvonalak változatlanok):** a Fejlődés oldal 15+ soros listája 6 csoportra bomlott (Napi rutin, Célok és tervek, Gyakorlás és írás, Változás követése, Olvasás és utak, Párban), a Továbbiak oldal 5 csoportra (Eredmények és összevetés, Adatok és megosztás, Tudás és források, Keresés és tájékozódás, Párban). Feloldott névütközések: az `#journal6` neve „Időrendi napló” (a `#timeline` marad „Idővonal”), a `#paths` egy menüpont („Olvasási és vezetett utak”), a Könyvtár fül neve „Könyvajánló” (a Tudástár külön marad). Minden kártya legalább 44 px magas.
- **Páros nézetek:** az audit nem ad egyértelmű javaslatot, ezért megmaradtak; érthető nevük „Páros összevetés” (`#partners`, két fájl összevetése közös hozzájárulással) és „Közös gyakorlat” (`#duo`, két nézőpont csúszkákkal), mindkettő mindkét menüoldalon szerepel, a régi hash-ek változatlanok.
- **Tesztek:** új `tests/route-test.mjs` (logika, escape, mentés-ellenőrzés) és `tests/browser-route-test.mjs` (üres állapot, indítás, kipipálás, újratöltés, mentés-visszaállítás, régi mentés, menüpontok, régi hash-ek, 44 px, lusta betöltés, nincs külső kérés); a `backup-test.mjs` új blokkja a `route` kulcsot, az érvénytelen alakokat, az összefésülést és a titkosítást fedi; `tests/lib-routes.mjs` a `route` nézettel bővült.
- **Nem változott:** pontozás, krízisblokk, a kérdőívek és a tartalom.

## 10.66 – h1 minden nézeten, radar, érintési célpontok (nincs kiadott verzió, a VERSION nem változott)

- **h1:** a `tests/lib-routes.mjs` 82 útvonalából (üres és feltöltött profil, 390 px) 9 nézetnek nem volt `main h1`-je (`#info/ysq`, `#review/who5`, `#preview/who5`, `#compare`, `#compare/ysq`, `#history`, `#map/0`, `#notes`, `#intro`); mostantól mind a 82 nézeten pontosan egy van. A meglévő cím lett h1 (nincs új, duplikált szöveg); a `style.css` `h1.h2v` / `h1.h3v` szabályai a korábbi h2/h3 megjelenést tartják.
- **Radar (Imágó, Szükséglet-ábra):** a címke közös előtagja („Szükséglet: ”) kikerült az ábrából (a rejtett táblázat teljes nevet ad); a sorok közti távolság `em`, így az érték („3”) nem csúszik a címke alá (korábban a sortávolság viewBox-egység volt, 12 px-es betűnél 7,8 px, vagyis fedés). A viewBox `-90 5 700 440`, a `--radar-label` / `--radar-value` tokenek ehhez igazodnak: a megjelenített címke 320 px-en 12,0 px, 1280 px-en 14,1 px; egyik vizsgált szélességen (320–1280) sem lóg az ábrából.
- **Radar rácsvonal:** új `--radar-grid` token témánként (világos `#7a8794`, sötét `#6f878e`, aurora `#8b84b4`), a három radar (Big Five, eredménytábla, profil `spider`) `.rg10` osztállyal használja. A `tools/contrast-check.mjs` két új párja (kártyafelület, halvány háttér) 3:1 felett: a `tests/contrast-test.mjs` 198 helyett 210 párt mér, mind rendben. A korábbi rács `currentColor` 0,18–0,4 átlátszósággal készült; a számított arány a belső gyűrűkön és a tengelyeken 1,68:1 (sötét, 0,18) és 1,41:1 (világos, 0,18), a külső gyűrűn 3,09:1 és 2,28:1 (0,4) volt (számítás, böngészőben nem mértem).
- **Egységes méret:** a Big Five radar betűje 22 egység (korábban 9,0–13,9 px, most 12,3 px felett); a profil `spider` számjelölése r=20 / 22 egység (768 px-en 12,3 px, korábban 8,9 px).
- **Célpontok:** a 82 útvonalból 65-ön volt 44 px alatti önálló hivatkozás, címke vagy csúszka (a `main a.tag`, `.tools` hivatkozásai, `.hubLine`, `.readTop`, jelölőnégyzet- és rádiócímkék, `input[type=range]`, olvasó-gyorsgombok); mostantól 0. A szövegközi hivatkozások és a jelölőnégyzetek maguk (24 px, a címkéjük 44 px) kivételek.
- **Teszt:** új `tests/browser-h1-targets-test.mjs` (82 útvonal h1-je és célpontjai; radar kilógás, sorfedés, rácsvonal-kontraszt 320/390/1280 px, világos és sötét); a CI `verify.yml` futtatja. A `tests/contrast-test.mjs` a rácspárokkal bővült.
- **Nem változott:** pontozás, mentésformátum, krízisblokk. `app.mjs`: 93 021 → 93 101 bájt.

## 10.69 – Gyors kitöltés mobilon

- **Probléma:** a kérdőív-kitöltő nézetben a kérdés a képernyő ~65%-ánál kezdődött (sok vezérlő fölötte), az 1–6 gomb alig fért ki, hosszú kérdésnél lejjebb csúszott, és az alsó böngészősáv takarta.
- **Átrendezés (`app.mjs` `question()`, `style.css`):** egy tömör fejléc-sor (← Szünet, n / N · ~perc, Eszközök) vékony folyamatsávval; a másodlagos vezérlők (Fókusz, Teljes képernyő, Automatikus továbblépés, Tempó, Megjelölés, Áttekintés, Részeredmény, Élő részpontok, Kérdések-lista) az alapból zárt „Eszközök” összecsukóba kerültek (nyitott állapotát a kérdések között megőrzi). A skála neve kis címke a kérdés fölött.
- **Alul horgonyzott válasz-panel:** a hat válaszgomb és az Előző / Visszavonás / Tovább sor a képernyő aljára tapad (`safe-area-inset-bottom`, `100dvh`), így a gombok helye kérdéstől függetlenül azonos; a kérdés szövege a fölötte lévő területen él, hosszú szövegnél ott görgethető, 130 és 220 karakter fölött kisebb betűvel. A gombok ≥ 44 px magasak. A krízisblokk a kérdés területén marad, nem rejthető el.
- Változatlan: `role=radiogroup` egy Tab-megállóval, szám- és Backspace-gyorsbillentyűk, automatikus továbblépés, hash-útvonalak.
- Új teszt: `tests/browser-fastfill-test.mjs` (390×844 és 360×640; 40 tételen azonos gomb-y ±1 px, 44 px célpontok).

## 10.70 – E-mailes küldés

- **Új: „Küldés e-mailben”** az eredményoldalon, a riportközpontban és a Beállítások mentés-kártyáján (lusta modul: `src/features/use-mail.mjs`; az `app.mjs` csak a helyet és a hívást kapta). Mobilon, ahol a böngésző fájlt is tud megosztani (`navigator.canShare({files})`), a riportfájl és a mentésfájl csatolmányként megy a megosztási lapnak. Tartalék: a fájlok letöltődnek, és előre kitöltött `mailto:` levél nyílik (címzett nélkül), három lépéses leírással.
- **Levélszöveg:** rövid, nem diagnosztikai összefoglaló (kérdőív neve, dátum, az érték helye a skála harmadában szóban, „nem diagnózis”, „a helyi fordítás nem validált”); nyers pontszám, tételes válasz, teljes név nincs benne. PHQ-9, AUDIT és DES-II esetén a név és az eredmény sem; krízisre utaló eredménynél csak a nyugodt támogatási sor (116-123, 112), eredményadat nélkül. A riportfájlban a krízisblokk (`support`) marad. Törzs legfeljebb 1500 karakter, `encodeURIComponent`, vezérlő- és szögletes karakterek kiszűrve.
- **Titkosítás:** jelszó nélkül a gomb előtt figyelmeztetés („a csatolmány olvasható lesz”) és megerősítés; jelszóval a meglévő `seal()` (psyche-aes-v1) készíti a mentésfájlt. A `backup.mjs` és a mentés formátuma nem változott.
- **Terapeutamód:** csak az eleve jelszóval titkosított ügyfélfájl küldhető, a levélszövegben nincs ügyféladat.
- Nincs hálózati kérés, analitika vagy új függőség; en/de felületi szövegek a `content/i18n/*/ui.json`-ban. Új tesztek: `tests/email-share-test.mjs`, `tests/browser-email-share-test.mjs` (verify.yml).

## 10.68 – Lektori javítások (00. csomag)

- Kilenc fejezet átnézése a lektori jelentés alapján: apo.A, csi.total, gott.maps, kolbe.ff, mspss.FA, pvq.SE, sisses.sis1, tki.comp, via.teamwork. A pontozási kódhoz nem nyúltunk.
- **Súlyos hibák:** csi.total: a fejezet sávokat adott („7 vagy kevesebb”, „14 vagy több”), miközben a kérdőív szándékosan nem használ sávot; a szakasz leíró, sávmentes szöveg lett (en/de is). gott.maps: a „DeKay 2002” tévesen szerepelt, a forrás Gottman és Levenson 2002 (az absztrakt szerint utólagos modell 21 elvált párral a 79-ből); a kapcsolat.mjs bevezetőjéből kikerült a „nagy pontossággal jelezte előre” állítás.
- **Források:** 28 PubMed-rekord összevetve az absztraktokkal; az `sources.json`-ban 26 bejegyzés kapott `claimCheck`-et, két új ellenőrzött forrás (Schwartz 2002, Iyengar 2006) került a kolbe.ff-hez, a kulesa2023 és sportsman2007 kikerült a tki.comp-ból. Javítva: Carrère 2000 (87,4% a második mérési időpontnál, 81% a harmadiknál), Canty-Mitchell 2000 (diszkriminatív érvényesség), Rueger 2016 (341 vizsgálat, 273 149 fő), mspss.FA `dahlem1991` kulcs.
- **Bővítés:** új szakaszok, bekezdések, esetek és gyakorlatok mind a három nyelven (az en/de gépi fordítás); új „Mikor érdemes segítséget kérni?” szakasz a via.teamwork-ben.
- Mért állapot: 264/264 fejezet teljesíti a szint-minimumot, közös szöveg 7,7%.

## 10.68 – Lektori javítások (01. csomag)

- Kilenc fejezet átdolgozva a lektori jelentés alapján (apo.F, ders.aware, gott.repair, kolbe.ft, mspss.FR, pvq.ST, sisses.sis2, tki.compr, via.zest): szószám (Részletesen) 1978 / 3818 / 1714 / ~1757 / 1464 / 1752 / 1998 / 1764 / 1962; közös szöveg 4,6–8,4%.
- Javított állítások: forrásokhoz igazított megfogalmazások (Beyens, Bardi, Nowosielski, Gottman, Nook, Fredrickson stb.), kitalált testi jelek és általánosítások törlése, új szakaszok (pvq.ST „Mikor érdemes segítséget kérni?”), új életterületek és esetek (Imre, Bence).
- Új forrás: Gratz és Roemer (2004); 39 meglévő forráshoz claimCheck-bejegyzés (PubMed-absztrakt alapján).
- A fejezetek en/de fordítása szerkezetileg igazítva (build-index zöld: 264 fejezet, en 264, de 264); a helyben átfogalmazott bekezdések fordítása elavult lehet, újrafordítás javasolt.
- Tesztek: build-index, content-audit, content-trend, stamp-sw (--check), check, v4, content-lint, content-audit-test, consistency, perf-budget, translation-completeness, i18n-check --strict, verify-sources, partial, analysis, backup – mind zöld.
- Nem módosult: verzió, pontozás (csak a content/special.mjs egy megjegyzése). A vizuális javaslatok a külön listában vannak, nincsenek megvalósítva.

## 10.68 – Lektori javítások (02. csomag)

- **Érintett fejezetek (9):** apo.M, ders.clarity, gott.risk, kolbe.im, mspss.SO, pvq.TR, smi.angry, tki.coop, wfc.FIW. A lektori jelentés 16 közepes, 31 kisebb észrevétele és 31 bővítési javaslata mind kezelve; 21 ellenőrizendő tételből 18-at PubMed-absztraktból ellenőriztünk (a `tools/content-audit.mjs` szerint a szószámok a szint sávjában maradtak, a közös szöveg mindenhol 10% alatt).
- **Tartalmi javítások forrásellenőrzés alapján:** ders.clarity: a Honkalampi-metaanalízis d = 0,64 csak az azonosítás nehézségére igaz (a leírásé 0,44), a Seah–Coifman-kimenetek és a Niles-eredmény pontosítva; gott.risk: a 82,6% a vitából, a 92,7% a vita utáni beszélgetésből jósolt pontosság, a lépcső sorrendje a kérdőívé (kritika, megvetés, védekezés, falazás); pvq.TR: Bardi–Schwartz, Fischer–Boer és Bojanowska–Urbańska állítások az absztraktokhoz igazítva; smi.angry: Pilkington-sávok, Lewis-féle váratlan eredmény, a hiányzó „Nagyon alacsony” sáv; wfc.FIW: a Nohe-féle β-k iránya; ders.clarity: az alskálára az alkalmazás nem ad sávot, ezért a fejezet leíró olvasatnak nevezi.
- **Új szakaszok és bővítések:** biztonsági „Vigyázz” sorok (apo, mspss, tki, wfc), a harag és az erőszak elhatárolása (smi), számolt példa (tki), a négy lovas kívülről/belülről párosa (gott), a négy mód áttekintése (kolbe), a távmunka, életszakaszok és gyász kiegészítései (wfc, mspss, ders).
- **en/de:** 18 fordított fejezetfájl szerkezete igazítva a magyarhoz (gépi fordítás az új blokkokra); a csak szövegükben módosult bekezdések fordítása elavult lehet.
- **Nem változott:** pontozás, kérdőívfájlok, mentésformátum, krízisblokk, VERSION.

## 10.68 – Lektori javítások (03. csomag)

- Javított és bővített fejezetek (9): `apo.P`, `ders.goals`, `gott.stone`, `kolbe.qs`, `mspss.total`, `pvq.UN`, `smi.bully`, `ucla.total`, `wfc.WIF`. A jelentés 1 súlyos és 18 közepes észrevétele mind kezelve; a kisebbek és a bővítendő tételek is (kivéve az alább jelzetteket).
- **Súlyos hiba:** `mspss.total`, Anna-eset: az összátlag 5,6 és a jelentős másik alskála 2,0 számtanilag lehetetlen volt (a másik két alskálának 7,4 átlag kellett volna); javítva: összátlag 5,0, a másik két alskála 6,5 körül.
- **Forrásellenőrzés (PubMed-absztraktból):** igazolt: Fehr 2010 (175 vizsgálat, 26 006 fő, r = 0,42), Hornsey 2020 (6 vizsgálat, N = 3818; a „kisebbnek ítélték az újbóli elkövetés valószínűségét” óvatosabbra cserélve, mert az absztrakt az irányt nem mondja ki), Baer–Oldham 2006 (170 dolgozó és 10 felettes), Levenson–Gottman 1983 (60%), Rueger 2016, Holt-Lunstad 2010 és 2015, Bojanowska 2021 (N = 215), Nezlek 2023, Dunne 2018 (208 fogvatartott; a három mód neve az absztrakt szerint javítva), Lobbestael 2010 (118 tétel, N = 863), Hughes 2004, Curtis 2025 (r = 0,30), Amstad 2011, Nohe 2015, Masi 2011, Angelidis 2019, Christian 2020, Sloan 2026, Hallion 2018. Zimet 1990 mintája pontosítva (terhes nők, Európában élő serdülők, gyermekgyógyász-rezidensek; nem „orvosok”).
- **Új forrás:** `lobbestael2010` (PMID 20487590, absztrakt alapján alátámasztott); `papp2017mspss` (a magyar MSPSS PsycTESTS-rekordja, Crossref-DOI feloldva; csak a létezése igazolt, tartalma nem). Az MSPSS-fejezet „validált magyar változatot nem ismerek” állítása ezzel megszűnt.
- **Kényes tartalom:** segélyvonal-számok bővítve (Áldozatsegítő Vonal 116-006 és NANE 06 80 505 101 az e-justice.europa.eu magyar oldala és egy hírközlés szerint; Kék Vonal 116-111 a tárban már szereplő adat). Alkohol- és hozzátartozói segítség (`apo.P`), harag és kontrolláló kapcsolat jelzőkérdései (`smi.bully`), munkahelyi és munkajogi tájékozódás (`ders.goals`, `wfc.WIF`), idősködéshez és betegséghez kötött elszigetelődés (`mspss.total`, `ucla.total`) – mind a „mikor kérj segítséget” kerettel, módszer nélkül.
- Réteg- és hangnemjavítás: jelöletlen rétegek jelölve ([modell], [magyarázat], [kutatás], [példa]), a gyermekkori tényként írt példák (Noémi, Kolbe-gyerekkor) feltételes alakra cserélve, a kutatásnaplós hang az olvasói szövegből kikerült, a Bence-eset (`pvq.UN`) valóban az univerzalizmust mutatja, `smi.bully` sávszövegei és vádló megfogalmazásai mérsékelve.
- Kérdőívszöveg: `content/nyelvek.mjs` „A ismétlődés” → „Az ismétlődés” (elgépelés; pontozás és tételek jelentése nem változott), `content/i18n/hu/tests/apo.json` újragenerálva. A `ucla` kérdőív bevezetőjének „kutatásokban gyakran használt határ: 6” állítása forrás nélkül maradt: a fejezet jelzi, a kérdőívszöveghez (és az en/de eredményfordításhoz) nem nyúltunk.
- Szószám (audit szerint, törzs): `apo.P` 1895 → 2012, `ders.goals` 3087 → 3229, `gott.stone` 1421 → 1619, `kolbe.qs` 2115 → 2133 (a B-sáv 2000 fölött, a bővítések mellett csökkentve), `mspss.total` 850 → 1115 (C, részletes 549), `pvq.UN` 1749 → 1947, `smi.bully` 3500 → 3824, `ucla.total` 900 → 1199, `wfc.WIF` 1254 → 1446. Közös szöveg mindenütt 10% alatt.
- en/de: a szerkezetileg érintett szakaszok (új bekezdések, réteg-jelölők) gépi fordítással igazítva, hogy a `build-index` blokk-ellenőrzése zöld legyen; a szövegükben módosított, de blokkszerkezetet nem érintő mondatok fordítása elavult lehet (lásd a jelentést). Anyanyelvi átnézés nincs.
- A vizuális javaslatok nem készültek el, külön listában (`visual-03.md`) várnak a megvalósításra.
- **Nem változott:** pontozás, sávhatár, mentésformátum, krízisblokk, `VERSION`.

## 10.68 – Lektori javítások (04. csomag)

- Kilenc fejezet átdolgozva a lektori jelentés alapján: apo.R, ders.impulse, gott.strength, kotodes.anx, nsss.EGO, pvq.ho_CO, smi.compliant, uwes.AB, who5.total.
- Forrásokhoz kötött állítások ellenőrizve és szükség szerint szűkítve (Beyens, Fehr, Christian, Schmeichel, Dozier–Kobak, Mazzetti, Bakker–Xanthopoulou, Bornstein, Nguyen, Štulhofer, McElroy); a nem ellenőrizhető WHO-5 küszöbök kikerültek.
- Biztonsági keretek: erőszak és kontroll mellett nem párterápia, hanem egyéni, bántalmazás-ismerő szakember (116-123, 112); ellenőrizetlen telefonszám nincs.
- Új szakaszok és eseteket bővítő szövegek (kotodes.anx három új szakasz, smi.compliant új eset, tételenkénti magyarázatok); kötődési forrásból `luyten2024`, a smi-ből `peng2026`, `gross2003` kikerült a hivatkozások közül.
- Pontozás nem változott. Generált fájlok újragenerálva: audit, trend, service worker, fejezetindex (264 fejezet, en 264, de 264).
- Nyitott: a nem szerkezeti en/de szövegváltozások fordítása elmaradt a módosult fejezeteknél.

## 10.68 – Lektori javítások (05. csomag)

Kilenc fejezet lektori javítása (asrs.hyper, ders.nonacc, gott.turn, kotodes.avo, nsss.PA, pvq.ho_OC, smi.demanding, uwes.DE, ysq.ab). A jelentés: 27 közepes, 44 kisebb, 22 ellenőrizendő, 33 bővítendő, 22 vizuális tétel; súlyos nem volt.

- Állításokat PubMed-absztraktból ellenőriztünk újra (Kessler 2005/2007, Gable 2006, Mallory 2022, Boer 2013, Kulikowski 2017, Shimazu 2012, Saggino 2018 és mások); a számok és az irányok a lekért rekordokhoz igazodnak, a nem alátámasztott mondatok megszelídültek vagy kikerültek.
- Új esetek: ders.nonacc (Ilona), nsss.PA (Anna és Eszter), pvq.ho_OC (Anita), smi.demanding (Júlia), uwes.DE (Dóri); új gyakorlat: ders.nonacc, smi.demanding, ysq.ab; új „Mikor érdemes segítséget kérni?” szakasz: ysq.ab.
- smi.demanding: a sávok a kérdőív beosztásához igazítva; Márta helyett Márton.
- A bántalmazási segélyvonal számát nem tudtuk ellenőrizni, ezért nincs leírva; a szöveg az országos szolgálat hivatalos oldalára utal.
- en/de fordítás: a szerkezet mind a 9 fejezetben egyezik a magyarral (gépi fordítás); a módosított mondatok egy része még a régi szöveget tartalmazza.
- Közös szöveg: ysq.ab 9,7%, minden fejezet 10% alatt; a verziószám nem változott.

## 10.68 – Lektori javítások (06. csomag)

Kilenc fejezet szakmai átolvasás utáni javítása: `asrs.inatt`, `ders.strat`, `gq6.total`, `las.agape`, `nsss.total`, `pvq.ho_SE`, `smi.detached`, `uwes.VI`, `ysq.as`.

- Források és számok újraellenőrizve a PubMed-összefoglalók alapján (Kessler 2005/2007, Tong, Pilkington, Gerber, Lobbestael és mások); a nem ellenőrizhető állítások (pl. magyarországi segélyvonalak száma, Kulikowski 2017, a `mode` és `schema` webes források) nincsenek számként a szövegben, vagy jelezve vannak.
- Sávhatárok a műszerfájlokhoz igazítva (LAS, UWES, YSQ). Pontozás nem változott; a PVQ −0,5/+0,5 határa a platform saját beosztása, forrás nélkül nem módosítottuk.
- Bővítés: új esetek (nsss, pvq, uwes), egy új szakasz (smi: „Mikor érdemes segítséget kérni?”), krízis- és segítségkérési keretek 116-123 / 112 számmal, módszerleírás nélkül.
- Mért szószám (összes / közös szöveg aránya): smi 3458 / 7,4%, nsss 2420 / 8,4%, las 2170 / 7,0%, pvq 2123 / 6,7%, ders 3530 / 8,2%, asrs 1747 / 8,6%, uwes 2306 / 7,8%, gq6 2432 / 8,7%, ysq 3405 / 9,3%.
- Az en/de fordítások szerkezete a magyarhoz igazítva: 18 fájl újraépítve, a változatlan blokkok régi fordításával és 77 új blokk fordításával. 84 blokk fordítása csak részben egyezik a megváltozott magyar szöveggel, ezeket nyelvi átnézésre érdemes jelölni.
- Vizuális javaslatok (31 db) nincsenek megvalósítva.
- Ellenőrzések: `build-index`, `content-audit`, `content-trend`, `stamp-sw` `--check` zöld; `check`, `partial`, `analysis`, `backup`, `v4`, `content-lint`, `content-audit`, `consistency`, `perf-budget`, `translation-completeness`, `i18n-check --strict`, `verify-sources`, `i18n`, `crisis`, `therapist`, `ysq-extra`, `result-board`, `backup-large` zöld.

## 10.68 – Lektori javítások (07. csomag)

Kilenc fejezet lektori javítása és bővítése (asrs.partA, ders.total, grit.CI, las.eros, obgy.HA, pvq.ho_ST, smi.grandiose, uwes.total, ysq.di). A szószámok az `audit/content.json`-ból valók (előtte → utána): asrs.partA 1278 → 1579, ders.total 3310 → 3802, grit.CI 1597 → 1820, las.eros 1856 → 2185, obgy.HA 1835 → 2410, pvq.ho_ST 1897 → 2374, smi.grandiose 3637 → 4110, uwes.total 1251 → 1674, ysq.di 3016 → 3539. Közös szöveg mindegyiknél 10% alatt (legmagasabb: ders.total 9,3%).

- Forrásokból ellenőrzött javítások (PubMed-/Crossref-absztrakt alapján): Aldao 2010, Roberts 2006, Kidd 2022, Knight, Rutten, Oliva állítása; új forrás: `acevedo2009` (DOI-rekord).
- A mérőeszközök kódjában szereplő sávokhoz igazítva: LAS, SMI, UWES. A pontozás nem változott; a grit-kérdőív bevezetője (`content/munka.mjs`) tájékozódó sávjai pontosítva.
- Új gyakorlatok és szakaszok: DERS 5. gyakorlat, PVQ 5. gyakorlat, SMI „Ha másban ismered fel”; bővített segítségkérési keretek (112, 116-123).
- En/de fordítás: a megváltozott részek gépi fordítása, szakmai átnézés nélkül; a szerkezet és a rétegjelölők egyeznek a magyarral.
- Nem ellenőrizhető: magyar ASRS-validáció, az UWES-kézikönyv (Schaufeli és Bakker, 2003); a szövegben ennek megfelelően jelölve.
- Vizuális javaslatok csak gyűjtve, nem készültek el.

## 10.68 – Lektori javítások (08. csomag)

- **Fejezetek (9):** asrs.partB, des.ABS, grit.PE, las.ludus, obgy.HI, rrs.brood, smi.happy, via.beauty, ysq.ds – a lektori észrevételek javítása és a javasolt bővítések megírása. Szószám a `node tools/content-audit.mjs` kimenete szerint (rövid / részletes / mély): asrs.partB 92/598/1243, des.ABS 155/803/1807, grit.PE 141/680/1603, las.ludus 137/811/1922, obgy.HI 145/828/1669, rrs.brood 129/826/1887, smi.happy 175/1364/3357, via.beauty 128/813/1875, ysq.ds 152/1169/3381.
- **Források:** a PubMed-absztraktok alapján javított állítások (pl. Soffer-Dudek, Giesbrecht, Lyssenko, Credé, Rimfeld, Breines és Chen, Limburg, May és mtsai); egy új forrás (`somer2016`), három címke/típus javítva, 35 forrásnál új `claimCheck`. Egy nem forrásolható olasz YSQ-vizsgálat törölve a ysq.ds fejezetből.
- **des.ABS / `content/funkcio.mjs`:** csak a `totalBand` leírószövege változott (pontozás és sávhatár nem): a 15 helyi, tájékozódó határ; a 30-as szűrőértéket publikált vizsgálat használta (Carlson és mtsai, 1993), „a helyi fordítás nem validált”, nem diagnózis.
- **Fordítások:** az en/de változat mind a 9 fejezetnél szerkezetileg egyezik a magyarral. Az új és erősen módosult egységek gépi fordítással készültek; a kisebb módosítású egységek régi fordítása marad (elavult lehet): asrs 5, ABS 7, grit 6, ludus 19, obgy 17, rrs 8, smi 18, via 7, ysq 12 egység.
- **Nem változott:** pontozás, kérdések, VERSION; az ábrajavaslatok külön listába kerültek, nem készültek el.

## 10.68 – Lektori javítások (09. csomag)

- **Fejezetek:** audit.C, des.AMN, grit.total, las.mania, obgy.KE, rrs.reflect, smi.healthy, via.bravery, ysq.ed. A lektori jelentés (SÚLYOS 1, KÖZEPES 25, KISEBB 50, ELLENŐRIZENDŐ 25, BŐVÍTENDŐ 33) tételei javítva vagy bővítve; a VIZUÁLIS tételek külön listába kerültek, nem készültek el.
- **Pontozás és sáv:** a kérdőívfájlok nem változtak. A des.AMN fejezet a `funkcio.mjs` összpontszám-címkéit (Tipikus / Emelt / Klinikailag jelentős, 15 és 30) helyi, nem validált megegyezésként nevezi meg; a grit.total, smi.healthy és obgy.KE sávhatára a kódhoz igazodik (4,00 már magas); az audit.C alskálára kimondott házi harmadolás szerepel.
- **Források a PubMed-absztraktból újra ellenőrizve:** Nadkarni 2019 (54 tanulmány, a határértékek tartománya), Keyes 2010, Lyssenko 2018, Beker 2024, Kate 2020, Jachimowicz 2018, Rimfeld 2016 (az r = 0,53 az erőfeszítés-alskálára és 16 évesekre vonatkozik), Lee 2014, Pichon 2020, Pérez-Díaz 2026, Sheeran 2016, Gustafsson 2017, Ng 2017, McGrath 2014, Roberts 2006, Vaillancourt-Morel 2023, Yakın és Arntz 2023. Javított állítások: Huang 1999 (a 24 és 18 tételes forma Hendrick és mtsaié), Yakın és Arntz (az „10” a témák, nem a résztvevők száma). Új hivatkozás: Wrosch 2003 (grit.total), Lee 2009 (des.AMN); kikerült: via.bravery Roberts 2006, las.mania hazan1987 és benfante2024, smi.healthy `mode`.
- **Tartalmi bővítés:** audit.C (italegység, házi sávok, biztonsági pontok), des.AMN (alskálák, biztonság, kivizsgálás), grit.total (5. gyakorlat, elengedés), las.mania (5. gyakorlat, kontrollált fél jelei), obgy.KE (négy tétel, kockázati típusok, BFNE-II), rrs.reflect (4. gyakorlat, „Hogyan?”), smi.healthy (tételenkénti olvasás), via.bravery (VIA-keret, bejelentés, önálló segítségkérés szakasz), ysq.ed (5–6-os válaszok mutatója, önálló segítségkérés szakasz, alexitímia).
- **Szószám (tools/content-audit.mjs):** mind a 264 skála teljesíti a szint minimumát; a Mélyebben szint: audit.C 1996, des.AMN 1877, grit.total 1509 (C-szint, Részletesen 655 a 600-as sáv fölött), las.mania 1975, obgy.KE 1844, rrs.reflect 1779, via.bravery 1613, smi.healthy 3293, ysq.ed 3509.
- **en/de:** a szerkezet (blokkok, szakaszok) igazítva, az újonnan beszúrt szakaszok gépi fordítással; a módosított mondatok en/de változata több helyen elavult (lásd a PR-ben).

## 10.68 – Lektori javítások (10. csomag)

- **Érintett fejezetek (9):** `audit.D`, `des.DPD`, `gse.total`, `las.pragma`, `obgy.KI`, `rses.total`, `smi.impulsive`, `via.creativity`, `ysq.ei` (10. lektori jelentés: 31 közepes, 47 kisebb, 32 ellenőrzendő, 30 bővítendő tétel). A pontozási kód és a VERSION változatlan.
- **Tartalom:** sávhatárok egyeztetve a kóddal (las.pragma: <2 / 2–3 / 3–4 / ≥4; smi.impulsive: 4–4,99 magas, ≥5 nagyon magas), az audit.D és a YSQ 2,7/4,3 beosztás szerkesztői beosztásként jelölve; a DES teljes skálás 30-as szűrési határa és az alskála 15/30-as olvasási segédlete szétválasztva; forrásállítások az absztraktok szerint javítva (Lyssenko, Soffer-Dudek, Schönfeld, Orth, Chen, Ben Cherifa, Muris, Kim, Huang, Arntz/Lobbestael); párbeszédek `>` idézetblokkban, megnevezett beszélőkkel; ismétlődő nevek és tartalmak cserélve.
- **Bővítés:** új eset (las.pragma: Ákos és Márton; smi.impulsive: Ottó), új gyakorlat (des.DPD: 5-4-3-2-1; rses.total: Alapok; via.creativity: Két összeférhetetlen dolog), kockázati, biztonsági és segítségkérési szövegek (audit.D, des.DPD, obgy.KI, smi.impulsive, ysq.ei), kulturális keret (las.pragma, obgy.KI, rses.total), DESC-szerű helyzet–hatás–kérés példa.
- **Új források (2):** `schmitt2005` (PMID 16287423), `bowen2009` (PMID 20025372), `check`/`claimCheck` mezőkkel; `sofferdudek2017` típusleírása pontosítva.
- **Fordítások:** az en/de változatban csak a szerkezet lett helyreállítva (blokksorrend, rétegjelölők, az új blokkok gépi fordítása); mind a 9 fejezet en/de szövege tartalmilag elavult a magyarhoz képest, lektorálásra vár.
- **Nem ellenőrzött:** Carlson-féle DES-II 22. tétel faktorbesorolása, a GSE-bevezető átlag/szórás (≈29,5 / ≈5,3), Rosenberg 1965-ös eredet, a DESC-technika, Jack „silencing the self” szerzője, a magyar áldozatsegítő vonal száma (a szöveg a hivatalos oldalra mutat). A DES Carlson (1993) hivatkozását a 10.63 beolvasztása után kell forráskulccsal bekötni.
- **Vizuális javaslatok** (nem megvalósítva): 22 tétel a lektori csomagban, `visual-10.md`.
- **Ellenőrzés:** `content-audit` 264/264 szint-minimum, közös szöveg az oldalon 7,7%; `build-index`, `content-audit`, `content-trend`, `stamp-sw` `--check` rendben.

## 10.68 – Lektori javítások (11. csomag)

- **Fejezetek (9):** audit.H, des.total, iief.EF, las.storge, obgy.LA, saps.D, smi.punitive, via.curiosity, ysq.em. A lektori jelentés minden észrevétele kezelve: a sávhatárok egységesítve a kérdőívfájlokkal (pl. „6 vagy több”, „30 vagy több”, „4 vagy több”, „16 vagy több”), a forrásállítások a PubMed- és Crossref-rekordok absztraktjához igazítva, a jelöletlen állítások rétegjelölést kaptak, a gyakorlatokhoz hiányzó „Vigyázz” megjegyzések, kényes helyeken a 116-123 / 112 keret.
- **Bővítés:** járművezetés és hozzátartozói szakasz (audit.H), megkülönböztetés és földelés-alternatíva (des.total), biztonsági és nem közösülés-központú szakasz (iief.EF), Orsolya-eset (las.storge), tétel–szempont lista (obgy.LA), önkritika és kényszeres ellenőrzés (saps.D), önegyüttérzés-kutatás és bűntudat–szégyen (smi.punitive), online kíváncsiság és rangsor-óvatosság (via.curiosity), védő távolságtartás és magyar kontextus (ysq.em).
- **Új források (a `content/sources.json`-ban, absztrakt alapján ellenőrizve):** `carlson1993` (a 30-as DES-szűrési érték; ugyanaz a bejegyzés, mint a feat/10.63-des-krizis ágon), `hendrick1998`, `chrysant2013`, `bernard2018`.
- **Fordítások:** a módosított fejezetek en/de változatának blokk-szerkezete igazítva (42 új blokk gépi fordítással mindkét nyelven); a szövegében módosított, de szerkezetében azonos bekezdések fordítása elavult, lásd a PR-leírást.
- **Nem változott:** pontozás, kérdőívfájlok, mentésformátum.

## 10.68 – Lektori javítások (12. csomag)

- 9 fejezet átdolgozva a lektori jelentés alapján: audit.total, ecr.anx, iief.IS, lotr.total, obgy.total, saps.S, smi.soother, via.fairness, ysq.et.
- A sávok a kódban lévő határokhoz igazítva (iief.IS 5 sáv, ecr.anx 5 sáv, saps.S 2 határ és 4 profil, via.fairness csak összeg); a pontozás nem változott.
- smi.soother: a 118 tételes változat a rövid SMI (Lobbestael és mtsai, 2010), az eredeti Young, Arntz és Atkinson 2007; javítva.
- content/sources.json: 5 új forrás (taylor2015, yafi2016, carrillo2019, hewitt1991, colquitt2001), 25 `claimCheck` bejegyzés PubMed-absztraktból.
- content/eroforras.mjs: csak a LOT-R bevezető szövege (a 14/19 határ „helyi megegyezés”); pontozás érintetlen.
- Új szakaszok és bővítések: ecr.anx „Merre lehet elmozdulni?”, saps.S „Perfekcionizmus és lelki nehézségek”, ysq.et „Szülőként”, lotr.total 5. gyakorlat, smi.soother 4. gyakorlat; segítségkérési keretek (116-123, 112) a kényes témáknál.
- en/de fordítások: a szerkezet igazítva (264/264 fejezet), az új bekezdések gépi fordítással; az egyes bekezdéseken belüli kisebb magyar módosítások (nevek, finomított mondatok) az en/de szövegben még nem szerepelnek.
- Mért: szint-minimum 264/264, közös szöveg az oldalon 7,7%, a fejezetek közös szöveg aránya mind 10% alatt.

## 10.68 – Lektori javítások (13. csomag)

- Kilenc fejezet átdolgozva a lektori jelentés alapján: `bas.total`, `ecr.avd`, `iief.OF`, `love.A`, `pedt.total`, `saq.AS`, `smi.vuln`, `via.forgiveness`, `ysq.fa`.
- **Súlyos hiba:** `pedt.total`, Cooper-összefoglaló: a „lerövidítette a késleltetési időt” téves volt; a PubMed-absztrakt szerint a technikák két várólistás összehasonlításban 7–9 perccel megnövelték az ejakulációs késleltetési időt, kettőben nem volt különbség. Javítva.
- Ellenőrzés az absztraktokkal (PubMed): 33 forrás kapott `claimCheck` bejegyzést; három új forrás (`serretti2009`, `snell1991`, `worthington2007`). Eltérés: `ecr.avd` 20. tétel nem partnerviselkedés (22. és 36. maradt), Fraley–Spieker a minták eloszlásáról szól.
- Új szakaszok és esetek: `ecr.avd` (Lilla), `iief.OF` (Ákos), `love.A` (Anita), `pedt.total` (Kristóf), `smi.vuln` (Lilla), `saq.AS` esetei nemben felcserélve (Bence, Ibolya), önálló „Mikor érdemes segítséget kérni?” szakasz: `via.forgiveness`, `ysq.fa`; 116-123 és 112 a hiányzó helyeken.
- Eredményoldal-címkék: a PEDT sávjai „Alacsony / Átmeneti / Magas pontszám” lettek (`content/funkcio.mjs`, en/de/hu `results.json`), a `ecr` stílusleírásokból a forrás nélküli százalékok törölve (`content/terkepek.mjs`). Pontozás nem változott.

## 10.68 – Lektori javítások (14. csomag)

- **Fejezetek:** bf.A, ecrrs.anx, iief.OS, love.B, phq9.total, saq.SA, smi.wise, via.gratitude, ysq.is. A lektori jelentés 20 KÖZEPES és 39 KISEBB észrevételét javítottuk, a 26 bővítési javaslatot megírtuk (új szakaszok, bekezdések, esetek; pl. smi.wise Mária-esete, phq9 bipoláris és „tizedik kérdés” bekezdése, ysq 5–6-os válaszok mutatója).
- **Szakirodalom:** 78 forrásbejegyzés kapott `check` és `claimCheck` mezőt PubMed-rekordból; új forrás: `snell1991` (részben alátámasztott, az eredeti absztrakt nem érhető el). Hibás állítások pontosítva (pl. Kotov, Anglim, Byers, Beaulieu, Flicker, Tavares, Li 2019). A 116-006 és a NANE-szám nem került be, mert az engedélyezett forrásokból nem ellenőrizhető.
- **Pontozás:** nem változott; a sávleírások a műszerfájlokhoz igazodnak (bf 5 sáv, smi.wise öt félig nyílt tartomány, saq 9–17/18–26/27–35/36–45, iief 6–7 és 8–10).
- **Krízisblokk:** a phq9 krízis- és 9. tétel szövege érintetlen.
- **Fordítás:** a kilenc fejezet en/de blokkszerkezete a magyarhoz igazítva; az új szövegek gépi fordítással készültek, a kisebb szövegjavítások (esetnevek, sávleírások, évszámok) az en/de-ben még nem mind követve.
- **Mérés (audit):** bf.A 3387 szó, 7,6% közös; ecrrs.anx 1966, 9,0%; iief.OS 1842, 8,7%; love.B 1911, 8,1%; phq9.total 2223, 8,5%; saq.SA 1792, 7,6%; smi.wise 4099, 6,6%; via.gratitude 1899, 8,1%; ysq.is 3268, 8,4%. Teljes oldal: 264/264 szint-minimum, közös szöveg 7,7%.
- **Tesztek:** build-index, content-audit, content-trend, stamp-sw `--check`, check, v4-test, content-lint, content-audit, consistency, perf-budget, translation-completeness, i18n-check `--strict`, verify-sources-test: mind zöld.

## 10.68 – Lektori javítások (15. csomag)

- Kilenc fejezet lektori javítása és bővítése: bf.C (3532 szó, A), ecrrs.avd (1837), iief.SD (1725), love.C (2026), pss.E (1812), saq.SC (2512), ssss.OD (2001), via.honesty (1765), ysq.ma (3514, A); közös szöveg 5,9–9,4%, minden fejezet teljesíti a minimumot (audit/content.json).
- A sávok a kérdőívfájlok kódjához igazodtak (bf.C öt sáv, iief.SD négy sáv, saq.SC négy sáv); a pontozás nem változott.
- Új forrás: `snell1991` (Crossref-rekord alapján); az iief.SD-ből kikerült az ellenőrizhetetlen `sexuality`, a ysq.ma-ból a `schema` hivatkozás. Új esetek: Gergely (iief.SD), Dorina (saq.SC), Réka (ssss.OD); új szakasz: bf.C „Külső struktúra nagyon alacsony pontszámnál".
- Az en/de fordítások szerkezete igazodik a magyarhoz (gépi fordítás, a módosított bekezdések szövege részben elavult lehet).

## 10.68 – Lektori javítások (16. csomag)

- **Fejezetek (9):** bf.E, ess.total, imago.n48, love.D, pss.H, saq.SM, ssss.PI, via.hope, ysq.np. A szakmai lektori jelentés (report16) minden tétele javítva vagy bővítve; ami nem ellenőrizhető, a szövegben megjelölve maradt.
- **Szószám (audit, részletes + mély szint) és közös szöveg aránya:** bf.E 3364 (8,5%), ess.total 1062 (7,5%), imago.n48 2269 (9,1%), love.D 2050 (7,8%), pss.H 1698 (8,0%), saq.SM 2165 (8,5%), ssss.PI 1988 (9,3%), via.hope 1742 (9,2%), ysq.np 3663 (8,0%).
- **Ellenőrzött állítások:** a PubMed-absztraktokkal egyeztetve javítva (pl. Johns 1992, Rosenthal & Dolan 2008, Koğar 2024, Bastianon 2020, Hamvai 2021, Murray 2023, Silva 2016, Pilkington 2021). Új forrás: `snyder1991` (PMID 2037968).
- **Sávhatárok:** a bf.E, saq.SM és via.hope fejezetek sávjai a kódban lévő pontozáshoz igazítva (a pontozás nem változott).
- **Biztonsági szövegek:** a bántalmazásra, kényszerre és reménytelenségre vonatkozó segítségkérő részek a 116-123 és 112 számmal bővítve; módszer nincs leírva.
- **Új esetek:** Imre (imago.n48), Dani (saq.SM), Máté (ssss.PI), Nóra (ysq.np). Nemi szempontból kiegyensúlyozott példák a love.D és ssss.PI fejezetekben.
- **Szövegmódosítás a kérdőívfájlokban (pontozás nélkül):** `content/attitudok.mjs` (saq.SM leírás, sávszövegek), `content/special.mjs` (ysq.np eredet, feltételes megfogalmazás).
- **Fordítás:** az en/de fájlok szerkezete egyezik (264/264), az új bekezdések gépi fordítással készültek; a helyben módosított magyar mondatok fordítása nem frissült, ezért a kilenc fejezet en/de változata részben elavult.
- A VERSION nem változott. Generált fájlok újragenerálva (`build-index`, `content-audit`, `content-trend`, `stamp-sw`).

## 10.68 – Lektori javítások (17. csomag)

- Kilenc fejezet átnézése a 17. lektori jelentés alapján: `bf.N`, `ft.O`, `imago.n49`, `love.E`, `pss.total`, `sas.total`, `ssss.PL`, `via.humility`, `ysq.pu`. Pontozási kódhoz, kérdőívfájlhoz és tesztekhez nem nyúltunk.
- Pontosítva a jelentés ellenőrizendő tételei a PubMed-rekordok szerint: Toli 2016 (29 kísérlet, egy kiugró értéket kihagyva k = 28, N = 1636), Assor 2004 (két vizsgálat, nincs „harmadik”), Holt-Lunstad 2008 (68 fő, férjek és feleségek, vérnyomás a férjeknél), Cohen 2015 (14 este, fertőzéskockázat), Koğar 2024 (57 vizsgálatból 76 minta), Wakelin 2022 (20 vizsgálat, 19 közlemény), Kirk 2017 (szerzők: Rubin, a modell megalkotója), Hill 2007, Davis 2011 (Kapcsolati Alázat Skála).
- Javított sávleírások (bf.N: 30 vagy kevesebb, sas.total: 33 vagy több), a pss.total E-alskála értelmezése (magas pont = alacsony megküzdési bizalom), jelöletlen rétegek jelölése, esetek nemi sztereotípiáinak cseréje (bf.N: Zita, Márton; via.humility: Dániel), gyermekkori okot állító mondatok feltételessé tétele.
- Új vagy bővített részek: életkor és nem szerinti átlagok (bf.N), kiégés és Kötelességtudó (ft.O), emlékezeti torzítás és kulturális különbség (imago.n49), érzékenység és erőszak esetén segítségkérés (love.E), alskála-együttolvasat, terhelési példák és kilégítés (pss.total), nem és vágópont, szülői minta (sas.total), férfi skála korlátja és aszexualitás (ssss.PL), kultúra és vallás (via.humility), 5–6-os válaszok aránya, módok és fiatal eset (ysq.pu).
- `content/sources.json`: 28 forrás kapott `check` és `claimCheck` bejegyzést (PubMed-rekord szerint); a `positive` forrás címkéje a szerzővel egészült ki.
- en/de fordítás: a szerkezeti változások (új szakaszok, bekezdések, rétegjelölők) mindkét nyelven követve; a szövegen belüli módosítások nagy része még nincs átvezetve (lásd a PR-leírást).
- Mért: a 9 fejezet szószáma (Részletesen/Mélyebben) bf.N 1063/3349, ft.O 878/1847, imago.n49 1170/2314, love.E 953/2353, pss.total 684/1296, sas.total 795/1768, ssss.PL 1029/1904, via.humility 957/1779, ysq.pu 1029/3513; közös szöveg 6–9,2%.

## 10.68 – Lektori javítások (18. csomag)

- Javított fejezetek (magyar, mindhárom nyelven szinkronban): bf.O, ft.Q, imago.n50, maas.total, pswq.total, sccs.total, swls.total, via.humor, ysq.sb. Az en/de fejezetek gépi fordítással frissültek, szakmai lektorálásuk nincs meg.
- A jelentés tételei: 13 közepes, 31 kisebb, 19 ellenőrizendő, 19 bővítendő; 28 vizuális javaslat listázva, megvalósítás nélkül.
- Forrásjegyzék: 3 új forrás (diener2006, diener1995, martin2003); 41 forrás kapott `claimCheck` mezőt (PubMed-absztrakt vagy teljes szöveg alapján).
- Ismétlődő névhasználat megszüntetve a kilenc fejezetben (hat esetnév cserélve, en/de-ben is).
- Új vagy bővített szakaszok: Mikor érdemes segítséget kérni (116-123 / 112), Mi segíthet? (pswq), A négy humorstílus, Mikor nem segít a humor? (via), ötödik tétel-eloszlási mutató és Bianka-eset (ysq.sb).
- Ellenőrzés: build-index, content-audit, content-trend, stamp-sw (--check), check, v4-test, content-lint, content-audit-test, consistency-test, perf-budget, translation-completeness, i18n-check --strict, verify-sources-test: mind zöld. Minden fejezet teljesíti a tartalmi minimumot, a közös szöveg 10% alatt.
- A VERSION nem változott.

## 10.68 – Lektori javítások (19. csomag)

- Fejezetek: bfne.total, ft.R, imago.n51, maia2.attention, pulse.cbiP, sci.total, tas.DDF, via.judgment, ysq.si (9 fejezet, a lektori jelentés minden észrevételére válasz; a pontozás és a kérdőívfájlok változatlanok).
- Forrásellenőrzés PubMed-rekordból: Kirk 2017 (Rubin ötödik szerző; a PMID késői indexelés, az év helyes), Stok 2015 (N = 88 és 51), Haase (online 2014, nyomtatásban 2016), Espie 2014 (30 941 fő; a ≤16 vágópont a szabad hozzáférésű teljes szövegben szerepel, az absztraktban nem), Borritz 2006 (2391 fő, a szöveg helyes), Toplak 2011, Arican-Dinc és Gable 2023, Honkalampi 2022 (DDF d = 0,44; DIF 0,64; EOT 0,19), Seah és Coifman 2022 (r = −0,15), Gaggero 2021 (N = 814), Berenguer 2019 (340 fő), Peng 2026 (143 vizsgálat, N = 80 285, r = 0,53), Saggino 2018 (148 klinikai + 918 nem klinikai).
- Új forrás: schmitt2014 (PMID 24547896); a saggino2018 bejegyzés típusa és ellenőrzési mezői kiegészültek. A ysq.si olasz mintás állítása így forrással igazolt.
- Ellentmondás-javítás: maia2.attention sávjai az alkalmazás öt sávjához (0–1, 1–2, 2–3, 3–4, 4–5) igazodnak; sci.total: a ≤16 határ közölt vágópont, nem „helyi konvenció”.
- Biztonság: ysq.si külön „Mikor érdemes segítséget kérni?” szakaszt kapott (116-123, 112), Gyula esetéhez és a tizedik tételhez kapcsolódó segítségkérési jelzéssel; ft.R: gyógyszer/kezelés nem hagyható el „autonómiából”.
- Bővítés: tétellisták és pontozás (pulse.cbiP), Imágó-párbeszéd lépései, két példa a kérés befogadására (imago.n51), CBT-I és alvási higiénia, alvásnapló mintasor (sci.total), árnyalatlista (tas.DDF), döntési napló sablon (via.judgment), 2×2 elszigeteltség–magány magyarázat és kisebbségi stressz (ysq.si).
- Mért szám: közös szöveg aránya 5,2–8,5% (kilenc fejezet), az oldalon 7,7% alatt; a szint-minimum 264/264.
- en/de: a szerkezetet (szakaszok, bekezdések, rétegek) mindkét nyelven igazítottuk (gépi fordítás), a sorbeli apróbb javítások egy része nem került át (lásd a jelentést).

## 10.68 – Lektori javítások (20. csomag)

- Kilenc fejezet lektori javítása és bővítése (`bpns.AF`, `ft.U`, `imago.n52`, `maia2.body-listen`, `pulse.pss4`, `scs.CH`, `tas.DIF`, `via.kindness`, `ysq.ss`): rétegjelölők pótlása, a kérdőív tételeinek és sávjainak összhangba hozása a pontozással, forrásokra hivatkozó állítások pontosítása a PubMed-rekordok alapján, óvatosabb megfogalmazás ott, ahol az állítás nem volt alátámasztva, új szakaszok és gyakorlatok (köztük a `via.kindness` „Mikor érdemes segítséget kérni?” szakasza a 116-123 és 112 számmal).
- Mélyfejezet-szószám és közös szöveg a generált auditból: bpns.AF 1980 / 8,7%, ft.U 1933 / 5,2%, imago.n52 1881 / 5,2%, maia2.body-listen 1582 / 8,0%, pulse.pss4 1140 (Részletesen 550) / 4,0%, scs.CH 3931 / 8,8%, tas.DIF 1983 / 9,3%, via.kindness 1800 / 8,6%, ysq.ss 3337 / 8,0%. Az oldalon a közös szöveg 7,7%.
- `content/sources.json`: új forrás `chen2015` (nem ellenőrzött jelzéssel); a `tas.DIF` frontmatteréből kikerült a már nem hivatkozott `berenguer2019`.
- Az en és de fordítások szerkezete követi a magyart (gépi fordítás); a nem szerkezeti szövegcserék egy része még csak magyarul frissült.

## 10.68 – Lektori javítások (21. csomag, 2026-12-17)

- **Érintett fejezetek (9):** `bpns/AS`, `fti/bld`, `imago/n53`, `maia2/emotional-aware`, `pulse/sleep`, `scs/IS`, `tas/EOT`, `via/leadership`, `ysq/su`. Szószám a Részletesen szinten (audit): 2097 · 1936 · 1786 · 1831 · 1280 · 3662 · 1967 · 1730 · 3458; közös szöveg 4,4–8,5%; mind a 264 fejezet eléri a szint-minimumot.
- **Tartalmi hibák javítása:** pulse/sleep pontozási példa (3 éjszaka + „valamennyire” = 4 pont), maia2 érzelmi tudatosság tételei (2 kellemetlen + 3 jó érzelmi tétel), ysq/su „Mit mér” a kilenc tétel tartalma szerint, a YSQ 5–6-os válaszok kiegészítő mutatójának magyarázata, bpns/AS Liga-minta és Józefacka-profilok, scs/IS Reinhard-minta, via/leadership és fti/bld hivatkozások pontosítása.
- **Bővítések:** új bekezdések a skálák együttolvasásáról (EOT–DIF–DDF, Észrevevés–Testbizalom–Érzelmi tudatosság, FTI-vonások), kulturális közegről (scs/IS, via/leadership, tas/EOT), segítségkérésről (via/leadership új szakasz 116-123 és 112, sleep CBT-I, ysq/su csoport árthat is, imago, fti). Az óvatlan állítások „modell” vagy „magyarázat” jelölést kaptak.
- **Források:** 3 új forrás (`yogman2018`, `taras2010`, `pauwels2018`); 38 forrásbejegyzés kapott PubMed-absztrakton alapuló `claimCheck` mezőt; `dunne2021` és `swee2021` „részben alátámasztott”.
- **en/de:** a kilenc fejezet blokkszerkezete és rétegjelölői követik a magyart (`build-index`: en 264, de 264; `i18n-check --strict`: 138/138). Egyes finomabb magyar módosítások szövegszinten még nincsenek lefordítva.
- Nem változott: pontozás, kérdések, `VERSION`. A vizuális javaslatok listája külön készült (nem implementálva).

## 10.68 – Lektori javítások (22. csomag)

- Kilenc fejezet lektori átolvasás alapján javítva és bővítve: `bpns.CF`, `fti.dir`, `imago.n54`, `maia2.not-distract`, `pulse.ucla`, `scs.MI`, `tas.total`, `via.learning`, `ysq.us`. Szószám (audit): 1579 · 1944 · 1791 · 1750 · 1435 · 4083 · 1801 · 1594 · 3431; közös szöveg legfeljebb 9,2% (tas.total).
- Javítva: fordított értelmű hivatkozás (Gerlach 2018, `fti.dir`), jelöletlen rétegek és túlzó ténymondatok, elírások, a pontozási sáv és a fejezet ellentmondása (`tas.total`), nehézkes vagy ismétlődő szakaszok.
- Forrásellenőrzés (PubMed-absztraktból): Liga 2020, Holden 2025, Huyghebaert-Zouaghi 2024, Gerlach 2018, Chapman 2006, Fisher 2015, Laurenceau 2005, Vaillancourt-Morel 2023, Colgan 2022, Haase 2016, Mehling 2018, Khalsa 2018, Hughes 2004, Curtis 2025, Deng 2023, Luminet 2001, Casale 2024, Curran 2026, Khossousi 2024, Pilkington 2021, Guo 2022, Raes 2011, Yamasaki 2024. A szövegek az absztrakthoz igazodtak (pl. Mehling 2018: az absztrakt nem nevezi meg a bővített skálákat; Khalsa 2018: a korábbi állítás nem szerepelt benne, kikerült). Új, ellenőrzött források: Franz 2008 (TAS-20 határérték, `content/sources.json`), Feng 2026, Shah 2016; a `check` és `claimCheck` mezők kitöltve.
- `tas.total` és `content/terkepek.mjs`: a „Nincs alexitímia / Lehetséges alexitímia / Alexitímia” és „Klinikai küszöb felett” címkék nem diagnosztikus „Alacsonyabb / Átmeneti / Magasabb tartomány” címkékre cserélve (csak szöveg; a pontozás, a sávhatárok és a kulcsok változatlanok). A fejezet csak a Franz 2008 absztraktjában ellenőrzött 61-es értéket nevezi meg, „helyi fordítás nem validált” jelzéssel; az 51-es és az 52–60-as sáv forrását nem sikerült igazolni, helyi segédletként szerepel. `content/i18n/{hu,en,de}/results.json` igazítva.
- Bővítések: kompetencia-kielégülés és -frusztráció együttolvasása, életterületi példák, a négy Fisher-dimenzió kapcsolata, Imágó kétszemélyes gyakorlat és kapcsolati erőszakra vonatkozó segítségkérés, MAIA-2 2×2 olvasat és sürgős testi jelek (112), magány és online kapcsolat (Feng 2026), MI–OI együttolvasás, TAS-20 alskálák, YSQ „Mit mér” kiegészítő mutatóval, Gergő-eset, a VIA felidézéses gyakorlat.
- Nyelvek: a módosított szakaszok blokkszerkezete en/de nyelven igazítva, az új bekezdések gépi fordításúak; a javított mondatok en/de változata több fejezetben még a régi szöveg (elavult: mind a kilenc fejezet, kivéve a szerkezetileg érintetlen `via.learning` szövegét).
- Nem változott: pontozás, mentésformátum, krízisblokk.
- A kapcsolati erőszak elleni segélyvonal telefonszáma nincs a szövegben, mert hivatalos forrásból nem volt ellenőrizhető.

## 10.68 – Lektori javítások (23. csomag)

- Kilenc fejezet lektori javítása: bpns.CS, fti.exp, imago.n55, maia2.not-worry, pulse.who5, scs.OI, tfeq.CR, via.love, ysq.vh. A magyar fejezetfájlokban 177 sor lett beszúrva, 107 törölve vagy átírva.
- Súlyos tartalmi hiba javítva: a MAIA-2 Nem aggódás skálája 5, a Nem elterelés skálája 6 tételes (összesen 37 tétel); a fejezet ezt a PMC6279042 teljes szövege alapján írja (tétellista, fordított tételek: 11, 12, 15).
- Ellenőrzés nélküli állítások visszavéve vagy puhítva: a pulse.who5 magyar validációra utaló mondata (nem találtam forrást), a WHO-5 határértékei, a scs.OI Neff-sávjának eredete, az ysq.vh sémalista forrása, több kutatási leírás a megtalált absztraktok szerint.
- Új források a `content/sources.json`-ban: `chen2015`, `ghazisaeedi2022` (mindkettő feloldva).
- Bővítések: életterületek, „mit jelent / mit nem jelent” blokkok, megkülönböztetések, a mikor kérj segítséget keretek 116-123 / 112 elérhetőséggel, az ysq.vh sávmagyarázata (az 5–6-os arány kiegészítő mutató, nem határérték).
- A `bands.mjs` not-worry/alacsony szövege óvatosabb lett (csak szöveg, pontozás nem változott).
- Az en és de fordítások módosított szakaszait gépi fordítással igazítottam a magyar szerkezethez; 9 fejezet × 2 nyelv, a `build-index` mind a 264+264 fordítást elfogadja.
- Mérések: 264 skála, szint-minimum 264/264, közös szöveg 7,7%. A szint: 55 / 169 / 40 skála; „kész” fejezet 0.

## 10.68 – Lektori javítások (24. csomag)

- Nyolc fejezet átdolgozva lektori jelentés alapján: `bpns.RF`, `fti.neg`, `imago.n56`, `maia2.noticing`, `pvq.AC`, `scs.SJ`, `tfeq.EE`, `via.perseverance`. A pontozáshoz, sávokhoz a kódban és a kérdőívfájlokhoz nem nyúltunk.
- **Javítva:** jelöletlen ténymondatok rétegjelölővel és óvatos igékkel; a „nem találtam” típusú folyamatmondatok és a kitalált „elolvastam az absztraktot” állítás törölve; `scs.SJ` elrontott szerkezetű, ismétlő bekezdése törölve; `maia2.noticing` sávjai az alkalmazás öt sávjához igazítva (0–1, 1–2, 2–3, 3–4, 4–5); `fti.neg` sávhatárai egyértelműek (10–24 / 25–35 / 36–50); `pvq.AC` centrált érték tartománya, Jachimowicz-, Vecchione-, Bardi-, Chapman-, Fisher-, Walum-állítások az absztrakt szerint pontosítva.
- **Források:** 35 PubMed-rekord absztraktja egybevetve a szöveggel; új forrás: `chen2015` (BPNSFS, DOI: 10.1007/s11031-014-9450-1, Crossref-rekorddal egyeztetve); `chang2026` és `rimfeld2016` felvéve a fejezetek `sources` listájába; `vukasovic2015` címkéje „Vukasović és Bratko”.
- **Bővítés:** kapcsolódás-kielégülés és -frusztráció együtt (RF), zaklatás-jelzés Katánál (RF), kognitív és affektív empátia (neg), ötödik út és kérés-lépések (n56), óvatossági keret testfigyelemhez (noticing), kulturális jelentés és önálló „Mikor érdemes segítséget kérni?” szakasz (AC), önegyüttérzés vs. önsajnálat és segítségkérési irányok (SJ), evési roham vs. érzelmi evés és étvágytalanság (EE), „megy vagy marad” szempontok és elvárás-bekezdés (perseverance).
- Az en/de fordítások szerkezete és a fő változtatások (gépi fordítás) követik a magyart; a kisebb szövegcsiszolások (elgépelések, óvatos igék) az en/de-ben nem mind szerepelnek.

## 10.68 – Lektori javítások (25. csomag)

- **Fejezetek:** `bpns.RS`, `gad7.total`, `imago.n57`, `maia2.self-reg`, `pvq.BE`, `scs.SK`, `tfeq.UE`, `via.perspective` (8 fejezet). Szószám (Mélyebben, audit): 1834 · 1448 · 1530 · 1472 · 1966 · 3651 · 1903 · 1789; közös szöveg 9,6 / 8,9 / 7,8 / 7,6 / 8,3 / 8,3 / 8,5 / 8,5%. Mindegyik a szintsávján belül van, a tartalmi lint zöld.
- **Hibajavítás:** munkafolyamat-megjegyzések törölve az olvasói szövegből (bpns, scs); jelöletlen ténymondatok `[modell]`/`[magyarázat]` jelöléssel és feltételes megfogalmazással; a GAD-7 szokásainál a kávé nem „enyhít”; a Kroenke-adat (41%) a szorongászavarral élőkre vonatkozik; a Nezlek-adat az univerzalizmus negatív összefüggését írja; a Westenhoefer-, Giddens-, Timko-, Chang-, Bardi- és Hayek-hivatkozás az absztrakt szerint pontosítva; a MAIA-2 londoni mintája (Science Museum, N = 1090) helyesen a MAIA-2-hez kötve; sávhatárok egységesítve (bpns, maia2, scs); az `scs.SK` fejléc nélküli bekezdése a Röviden blokkba került; a `via.perspective` önálló „Mikor érdemes segítséget kérni?” szakaszt kapott.
- **Bővítés:** tételszövegek (bpns, gad7, scs, via), életterületek (bpns, pvq, imago, via), megkülönböztetések (bpns–MSPSS/UCLA, pvq, imago, via, tfeq), értékkör szöveges leírása (pvq), trauma-érzékeny megjegyzés és napló-sablon (maia2), 5. gyakorlat (imago: mentorbeszélgetés; scs: önegyüttérzés-szünet), krízis- és sürgősségi mondatok (gad7: mellkasi fájdalom → 112; tfeq: étkezési zavar jelzései).
- **Források:** új `chen2015` (DOI, Crossref-rekord szerint ellenőrzött); 22 meglévő forráshoz `claimCheck` (PubMed-absztrakt alapján, megjegyzésekkel).
- **en/de:** a nyolc fejezet en és de fordítása a módosított magyar blokkokhoz igazítva (gépi fordítás, nyelvi lektor nem látta).
- **Generált:** `AUDIT-CONTENT.md`, `audit/*`, `docs/TREND.md`, `sw.js` gyorsítótár-név frissítve. Pontozás, kérdőívfájl és `src/` nem változott.

## 10.68 – Lektori javítások (26. csomag)

- Nyolc fejezet átdolgozva a lektori jelentés alapján: `brs.total`, `gott.cont`, `ips.total`, `maia2.trusting`, `pvq.CO`, `scs.total`, `tki.acc`, `via.prudence`. Javítva: forrás nélküli ténymondatok (jelölt rétegre vagy feltételes módra cserélve), első személyű megfogalmazások, pontatlan számok és minták az absztraktok alapján (PubMed), a kérdőívfájl és a fejezet közti eltérések.
- Bővítés: a megvetést kapó fél nézőpontja és erőszak elleni segítség (gott), irracionális késleltetés, időmotivációs elmélet, ADHD/depresszió elhatárolás (ips), interocepció, krónikus állapotok, földelés (maia2), életkor/kultúra, veszélyes alkalmazkodás (pvq), backdraft, példaprofil (scs), biztonságos határkijelölés, magas alkalmazkodás+elkerülés (tki), döntési stílusok, önálló segítségkérési szakasz (via), Bonanno-pályák és gyász (brs).
- Források: új `steel2010`, `braun2024`, `schwartz2002`; a `positive` címke szerzővel; 28 forráshoz `claimCheck` (PubMed-absztrakt).
- `content/special.mjs`: a MAIA-2 testbizalom leírásából kikerült a forrás nélküli traumaállítás (pontozás nem változott).
- en/de: az új és átjelölt blokkok (szerkezet) gépi fordítással kerültek be mind a nyolc fejezetben; a módosított meglévő bekezdések fordítása a magyar szöveghez képest elavult (brs, gott, ips, maia2, pvq, scs, tki, via: en és de). Gépi fordítás, anyanyelvi átnézés nélkül.
- Mérés: `scs.total` közös szövege 9,3% (a bővítés 10,3%-ra emelte, a szakirodalmi és példaszakaszok átfogalmazása után lett 10% alatt); az oldal közös szövege 7,7%.
- Nem ellenőrizhető: hazai párkapcsolati erőszak elleni segélyvonal száma (nincs elérhető forrás, a szöveg nem közöl számot); a BRS-sávhatárok forrása; Steel 2010 absztrakt; Bonanno négy pályája (csak a teljes szövegben).

## 10.68 – Lektori javítások (27. csomag)

- **Fejezetek (8):** bscs.total, gott.crit, ius12.inh, meq.total, pvq.HE, sdi.D, tki.assert, via.self_regulation. A lektori jelentés tételeit (KÖZEPES és KISEBB) javítottuk, az ellenőrizendő állításokat a PubMed-absztraktok alapján (25 forrás) ellenőriztük, a bővítendő részeket megírtuk.
- **Pontosítások:** a BSCS sávhatárai (2,67 és 3,67) nem „harmadolásból” jönnek, a szöveg ezt kimondja; a MEQ és a PVQ-szövegek az örökletességet, a skálatartományt és az érték-kört pontosabban írják le; a TKI-fejezet kimondja, hogy az asszertivitás-irodalom rokon, de nem azonos konstruktum, és hogy egészségügyi mintákból származik; a VIA-fejezet a BSCS-sel közös bekezdéseket hivatkozásra cseréli.
- **Biztonsági bővítések:** párkapcsolati bántalmazás és megfélemlítés a gott.crit, tki.assert és via.self_regulation fejezetben; gyógyszert saját döntésből elhagyni tilos (sdi.D); álmos vezetés és műszakmunka (meq.total); játékszenvedély (bscs.total); kitettségi gyakorlat csak kis tétű (ius12.inh).
- **Források:** 25 forrásbejegyzés kapott `claimCheck` mezőt (alátámasztott, az absztrakt szerint). A Vadivel 2022 (PMID 35756321) közlemény visszavont (Front Psychol 2023;14:1339783), az ius12.inh fejezetből kikerült; az ius12.total és ius12.pros fejezetben még szerepel, külön javítandó.
- **Esetek:** nemi szereposztás cserélve vagy semlegesítve (gott.crit, pvq.HE, sdi.D, tki.assert).
- **en/de:** a módosított szakaszok gépi fordítással frissültek mind a nyolc fejezetben (`build-index` blokk-szerkezet-ellenőrzése zöld).
- Mért számok: 264 fejezet, B szint 169/169 minimumot teljesít, közös szöveg 7,7% az oldalon.

## 10.68 – Lektori javítások (28. csomag)

- Nyolc fejezet lektori javítása és bővítése (cbi.P, gott.def, ius12.pros, mlq.P, pvq.PO, sdi.S, tki.avoid, via.social_iq). A jelentés 4 súlyos, 20 közepes és 31 kisebb észrevételét, 23 ellenőrizendő és 24 bővítendő tételét kezeltük; a 16 vizuális javaslat nincs megvalósítva, csak listázva.
- Szószám a `content-audit` szerint (rövid / részletes / mély, közös szöveg): cbi.P 137/782/1984, 8,9%; gott.def 124/715/1624, 7,5%; ius12.pros 104/578/1450, 6,2%; mlq.P 123/807/1861, 7,8%; pvq.PO 126/785/1991, 7,9%; sdi.S 125/790/1705; via.social_iq 126/819/1785; tki.avoid 143/776/1741, 9,4%.
- Források: új `kristensen2005` (CBI szerzősége) és `martos2012` (magyar MLQ-adaptáció). A Seligman 2005 hivatkozás kikerült a via.social_iq fejezetből (intervenciós vizsgálat, nem az osztályozás). A Vadivel 2022 (PMID 35756321) a PubMedben visszavont cikk: kikerült az ius12.pros fejezetből (hu, en, de), a `sources.json`-ban `claimCheck` jelzi; az ius12.total és ius12.inh még hivatkozik rá.
- Új vagy átírt segítségkérés-szakaszok (116-123, 112), köztük a via.social_iq új „Mikor érdemes segítséget kérni?” szakasza és kényszerítő kapcsolatra vonatkozó bekezdések a pvq.PO és tki.avoid fejezetben.
- A nyolc fejezet en/de változata szerkezetileg követi a magyart (gépi fordítású részekkel, ellenőrizetlen).
- Nem ellenőrizhető, ezért nem állítjuk: a „24 felett magas” MLQ-határ, az SDI 6 tételes magányos szerkezete tételenként, a Schwartz 2012 hatalom-alfaktorai, magyar bántalmazás-segélyvonalak.

## 10.68 – Lektori javítások (29. csomag)

- Átnézett fejezetek (8): `cbi.W`, `gott.fond`, `ius12.total`, `mlq.S`, `pvq.SD`, `sisses.ses`, `tki.coll`, `via.spirituality`. A lektori jelentés tételeit javítottuk és a javasolt kiegészítéseket megírtuk; a vizuális javaslatok nem készültek el, azokat külön lista tartalmazza.
- Biztonság: a `gott.fond` és a `tki.coll` segítség-szakasza már nem javasol párterápiát vagy mediációt bántalmazó, megfélemlítő helyzetben (áldozatsegítő vonal, háziorvos, egyéni segítség, 112; telefonszám nélkül, mert nem tudtuk ellenőrizni). A `mlq.S` segítség-szakasza konkrétabb (nem akarsz élni, önsértésre gondolsz; 116-123, 112); a `sisses.ses` fájdalomról, kényszerről, erőszakról és gyógyszerekről szóló kiegészítést kapott.
- Források: 2 új forrás (`kristensen2005`: Crossref-rekord alapján; `cowden2022`: PubMed-absztrakt), 31 meglévő forráshoz `claimCheck` (a `content/sources.json` ellenőrzött bejegyzései 111-ről 144-re nőttek). Az absztraktok alapján pontosítottuk többek között: a CBI eredete (Kristensen 2005, nem Borritz 2006), az Aiello-féle 69/90-es határ (alskála nélkül), Gottman–Levenson 82,6% / 92,7% (besorolási pontosság, nem jóslat), Zercher 2015 (csak az univerzalizmus), Vecchione–Schwartz 2022 (PVQ-40 és PVQ-RR), Kulesa 2023, Sportsman–Hamilton 2007 (a TKI-normák nem alkalmazhatók a saját skálára), Park 2010.
- Kérdőívfájlok (csak szöveg, pontozás nélkül): `content/ertelem.mjs` (az MLQ „szerző javasolta” 24-es határ helyett „helyi megállapodás”), `content/special.mjs` (komment a magyar fordítás státuszáról).
- Új szakaszok: `cbi.W` „A két alskála együtt”, `gott.fond` „Ha a megbecsülés csak az egyik oldalról hiányzik”, `tki.coll` „Mikor nem az együttműködés a jó mód”, `via.spirituality` vallási/spirituális küzdelem és új 4. gyakorlat (veszteség, hit nélkül). Szereplők cseréje sztereotípia miatt: `gott.fond` (Szabolcs → Eszter), `sisses.ses` (Réka → Márk, a skála férfiakra készült).
- Fordítások: a módosított blokkok en/de változata gépi fordítás, szerkesztői átnézés nélkül.
- Visszavont forrás: Vadivel 2022 (PMID 35756321) kikerült az `ius12` fejezetekből (hu, en, de), a `content/sources.json`-ban „nem alátámasztott” jelzést kapott.
- Nem változott: pontozás, mentésformátum, krízisblokk. Verziószám nem nőtt.

## 10.62 – Integrációs kiadás (2026-12-16)

- Beolvasztva: 10.59 (forrásjegyzék lusta betöltése), 10.60 (billentyűzetes kérdőív, radarcímkék), 10.61 (en/de offline első használat, önálló fájl nyelve). A `sw.js`-ben mindhárom módosítása együtt van.

## 10.61 – en/de offline első használat, önálló fájl nyelve (2026-12-16)

- **Hiba (reprodukálva a mainen):** en/de nyelven a hosszabb szövegek (`content/i18n/<nyelv>/prose/*.json`) és a tudástár fordításai (`kb/*.json`) nem kerültek az offline gyorsítótárba (a service worker futásidejű mintája csak a fejezet-, felület-, eredmény- és kérdőívfájlokat fogta, a `kb` pedig nem is volt az előtöltési listán), ezért offline magyar maradt a gyakorlatok, önreflexiók és a tudástár szövege. Az új `tests/browser-offline-lang-test.mjs` a javítás előtt elbukott, utána zöld.
- **Javítás:** a nyelvváltás utáni előtöltést a service worker végzi (`PREFETCH_LANG` üzenet, négy párhuzamos kéréssel, saját `psyche-lang` gyorsítótárba), így az oldal elnavigálása nem szakítja meg; a lista a `prose` és `kb` fájlokkal bővült. Indulási betöltés nem változott: a nyelvi csomagok továbbra sem az `assets` listában vannak, tehát a magyar telepítés mérete és a teljesítménykeret nem romlik. Ha nincs vezérlő service worker, a régi oldali előtöltés fut.
- **Önálló `PSYCHE.html`:** a fordítás nincs beágyazva (az en 6,9 MB, a de 7,4 MB tartalom a `du` szerint), ezért `file://` alatt a nyelv mindig magyar (`lang="hu"`), a beállításokban az English/Deutsch gomb letiltott, és a szöveg jelzi, hogy az önálló fájl csak magyar. A bundle mérete 6 971 192 → 6 972 691 bájt (+1 499 B).
- Új teszt: `tests/browser-offline-lang-test.mjs` (en és de, fejezet, kérdőív, önreflexió, gyakorlat, tudástár hálózat nélkül); a `tests/browser-bundle-test.mjs` a `file:` nyelvkezelést is ellenőrzi.

## 10.60 – Hozzáférhetőség: billentyűzetes kérdőív, radarcímkék (2026-12-16)

- **Kérdőívkitöltés billentyűzetről:** a válaszlehetőségek valódi rádiócsoportot alkotnak (`role="radiogroup"`, `role="radio"`, `aria-checked`, gördülő `tabindex`): kérdésenként egy Tab-megálló, a nyilak (↑ ↓ ← →) körbe lépnek, a nyíl nem választ, az Enter/szóköz választ. A mentett válasz (index) és a pontozás változatlan; a számjegyes gyorsbillentyűk és az automatikus továbblépés megmaradt. A korábbi WHO-5 mérés (`docs/AUDIT-ESZKOZOK.md` 5. hiba): 89 Tab.
- **Radarcímkék:** a címkeméret `--radar-label` / `--radar-value` tokenné vált a `style.css`-ben, nézetszélesség szerint; a viewBox szélesebb (`-50 5 620 440`), hogy a nagyobb címke ne lógjon ki. A mért megjelenített méret 320 px és 1280 px nézeten is legalább 12 px (a korábbi mérés: 10,8 px mobilon). A profil `spider` ábra sorszámjelölése 12-ről 16 egységre nőtt.
- **Célpontméret:** a kérdőívnézet hivatkozásai, az automatikus továbblépés felirata és az összecsukók legalább 44 px magasak.
- **Tesztek:** új `tests/browser-radiogroup-test.mjs`; a `tests/browser-result-test.mjs` a radarcímke méretét és kilógását is vizsgálja.
- **Nem változott:** pontozás, mentésformátum, krízisblokk.

## 10.59 – Forrásjegyzék lusta betöltése (2026-12-16)

- A `src/generated/sources.mjs` (148 KB) kikerült az indulási importgráfból; a forrásokat használó nézetek (Tudástár, Enciklopédia, Szakirodalom, fejezet, olvasó, Saját könyv) előbb betöltik (`src/core/sources.mjs`, `loadSources`). A megjelenés, a hivatkozások és a régi hash-útvonalak változatlanok.
- Indulás böngészőben (tests/browser-perf-test.mjs): 1282 KB / 519 KB gzip → 1135 KB / 475 KB gzip, 65 kérés mindkét esetben; indulási JS (tests/perf-budget-test.mjs): 1079 KB → 933 KB. Fejezet megnyitásakor a többlet 510 KB → 658 KB (a forrásjegyzék ekkor töltődik), a keret 700 KB.
- Offline: a generált modul és az új betöltő is a sw.js asset-listában van. Önálló PSYCHE.html: a generált modul beágyazott, és a `globalThis.psycheUse.sourcesData` jegyzéken át regisztrál, dinamikus import nélkül.
- A generátor (`tools/build-index.mjs`) kimenete: `sourcesData8`, `sourcesCheckedOn8`. A forrásellenőrző és a tartalmi audit ennek megfelelően igazodott. Keretet nem emeltünk.

## 10.58 – Eredményszövegek en/de: teljes lefedettség (2026-12-16)

- 10.44-A beolvasztva (22 kérdőív), és a hiányzó 411 felületi szöveg (MSPSS, RRS, WFC, IUS-12, ECR-RS, PSWQ, CSI, SCCS) lefordítva en és de nyelvre: az eredményoldal 67/67 kérdőívnél teljes.
- Gépi segítséggel készült fordítás, anyanyelvi átnézés nélkül; a sávhatárt és a „helyi fordítás nem validált” jelzéseket nem módosítja.

## 10.56 – Integrációs kiadás (2026-12-16)

Egyetlen CI-futással bevezetett csomag; az egyes ágak saját bejegyzései alább.

- Beolvasztva: 10.37 (PSWQ, RRS-10, IUS-12, ECR-RS), 10.44-B (eredményszövegek en/de, 21 kérdőív), 10.49 (számok és verzió egy forrásból), 10.50 (mentés-biztonság), 10.51 (olvashatósági beállítások), 10.52 (frissítésértesítő, CSV-export), 10.53 (krízisblokk-lefedettség), 10.54 (dizájn gyors javítások), 10.55 (terapeutamód kontraszt, ugrás a tartalomra).
- Az `app.mjs` keretét a beolvasztott ágak együtt túllépték; a kiadás ezt külön lazítja (lásd lent).

## 10.47 – Fordítás: „cases” prose-csoport en és de nyelven (2026-12-16)

- **Fordítás:** a „cases” csoport (esettanulmány-jellegű, fiktív helyzetek, kérdések és mondatok) 956/956 szövege, 8008/8008 szó angolul és németül (`content/i18n/en/prose/cases.json`, `content/i18n/de/prose/cases.json`). A kulcsok a magyar forrás szövegei, a forrás nem változott.
- **Gépi támogatású fordítás, anyanyelvi átnézés nincs.** Nem validált; a pontozás, a sávhatárok és a krízisblokk nem érintettek.
- **Betöltés:** a `cases` már szerepelt a `PROSE_GROUPS` listában, ezért kódváltozás nem kellett; a fájl lustán, nyelvváltás után töltődik, az induló kérések száma nem nő.
- **Mérések:** `node tools/i18n-prose-check.mjs --strict` en és de: összesen 1836/2893 szöveg, 20 719/30 281 szó (korábban 880/2893, 12 711/30 281).

## 10.53 – Krízisblokk-lefedettség (2026-12-16)

- **Terapeutaösszefoglaló (nyomtatás/PDF):** a krízisblokk megjelenik, ha bármely szereplő eredmény krízisjelzésű, nem csak a három legutóbbiban (korábban egy régi PHQ-9 önsértés-jelzést három újabb, jelzés nélküli GAD-7 elnyelt).
- **Nézetek:** krízisblokk az Összehasonlítás, Eredményeim, idősor és profilkártya nézeten is, ha az ott megjelenített mérések között krízisjelzésű van (`crisisRows` a `src/features/crisis.mjs`-ben, a meglévő komponens és a lusta en/de fordítás újrahasználatával). A blokk nem kapcsolható ki.
- **Nem változott:** küszöbök (a DES-II tulajdonosi döntés, forrás kell), pontozás, mentésformátum.
- **Tesztek:** `tests/crisis-matrix-test.mjs` (terapeuta-összefoglaló „régi jelzés + újabb ártalmatlan eredmények” eset, nézetek), új `tests/browser-crisis-views-test.mjs` (CI-ban).

## 10.44 – Fordítás: eredményoldal-szövegek, második félidő (2026-12-16)

- **Eredményoldal-szótár (en/de):** 21 további kérdőív eredmény-, előnézet- és profiloldalának szövege lefordítva: ASRS, BFNE-II, BSCS, DERS-SF, ECR-R, Fisher-temperamentum, GQ-6, IIEF-15, IPS, Kötődési mélytérkép, Szeretetnyelvek, MEQ, NSSS, PEDT, PVQ-21, SAQ, SCS-SF, SIS/SES, SSSS, TFEQ-R18, UWES-9 (ABC-sorrendben a hiányzók páratlan indexű fele; a páros felet párhuzamosan egy másik ág fordítja). Lefedettség: eredményoldal teljes 16/59 → 37/59 kérdőív; en és de szótár 3277/4278 szöveg (806 új en, 804 új de kulcs; 2 de kulcs már megvolt).
- **Módszer:** a kérdőív- és skálanevek, a „Gondold végig”, „Mire ne használd?”, „Az új cél…” és az idősoros mondatszerkezetek a meglévő en/de szótárból és a felületi szótárból (`ui.json`) jöttek; csak az új szövegek (kérdések, sávnevek, magyarázatok, sortört címkerészek) készültek új fordítással. A kulcsok magyar sorrendben, JSON-szótárként kerültek a `results.json` fájlokba, csak hozzáadás történt.
- **Változatlan:** pontozás, sávhatárok, krízisblokk (116-123, 112, kétnyelvű, kódban), HTML-címkék, `{n}` helyőrzők és számformátum. Új futásidejű kód nincs; a szótár lustán töltődik, a főcsomag nem változott.
- **Gépi támogatású fordítás, anyanyelvi átnézés nincs.** Ismert következetlenségek, amelyek a meglévő szótár nevei és a fejezetcímek közti különbségből jönnek, átnézésre várnak: az UWES alskálái (Lendület/Elkötelezettség: „Drive”/„Commitment” a szótárban, „Vigor”/„Dedication” a fejezetcímekben), a Fisher-típusok („Controlling”/„Mediator” a szótárban, „Director”/„Negotiator” a fejezetekben), a TFEQ „kognitív visszafogás” német alakja („Restriktion” és „Zurückhaltung” egyaránt szerepel).
- **Tesztek:** `tests/result-i18n-test.mjs`, `tests/browser-result-i18n-test.mjs` (a 37 teljes kérdőív en/de oldalain nincs magyar maradék), `tools/i18n-check.mjs --strict`.

## 10.55 – Terapeutamód kontraszt, „Ugrás a tartalomra”, nyomtatás sötét témából (2026-12-16)

- **Terapeutamód (`#therapist`, `#thtask`) világos témában:** a gyökérok az volt, hogy a `body.thDark` minden témában sötét háttérre és világos szövegre (`#cfd8e3`) állított, a kártyák (`--surface`) viszont világos témában fehérek maradtak, így világos szöveg került fehér felületre (1,31:1). Most a sötét zárolt-háttér csak az obsidian és az aurora témán él, világos témán a téma saját tokenjei érvényesek. Az űrlap sorai (`#thPane form`) rácsba rendezettek, a feliratok a mező fölött állnak.
- **Mért kontraszt (renderelt számított stílusból, 1280 px):** porcelain `#therapist` 1,31:1 → 5,64:1, `#thtask` 6,16:1; obsidian 8,83:1 és 9,47:1, aurora 9,09:1 és 9,67:1 (változatlanul jók).
- **„Ugrás a tartalomra”:** statikus hivatkozás az `index.html`-ben, az első fókuszálható elem, csak fókuszra látszik (44 px magas), a hash-útválasztót nem érinti (a `src/core/dom.mjs` kezeli, a `main`-re viszi a fókuszt). Az első megjelenítés már nem veszi el a fókuszt a `main`-nek, így friss betöltés után az első Tab a hivatkozásra esik. hu/en/de felületi szöveg.
- **Nyomtatás sötét témából:** az atlasz és a nyitókártya nyomtatásban mindig világos alapon sötét szöveg (korábban sötét a sötéten); a navigációs hivatkozások (`a.tag`, `.pill9`, `.tabs50`) nem kerülnek a papírra. A krízisblokk nyomtatásban is látszik (fehér alapon fekete).
- **Teszt:** új `tests/browser-therapist-contrast-test.mjs` (két terapeutanézet × 3 téma ≥ 4,5:1, űrlapsorok, skip link, nyomtatás × 3 téma, krízisblokk); a CI-ben is fut.
- **Változatlan:** terapeutamód adatkezelése, titkosítás, pontozás, mentésformátum.

## 10.44 – Eredményszövegek en/de, A-fél: 22 kérdőív (2026-12-16)

- Az eredményoldal-szövegek (`content/i18n/{en,de}/results.json`) 22 további kérdőívre teljesek: apo, bas, bpns, cbi, des, ft, gott, grit, imago, kolbe, las, maia2, mlq, obgy, pulse, saps, sas, sdi, smi, tas, tki, via (a kérdőívek ABC-sorrendjében a hiányzók páros indexű fele). 1016 új kulcs nyelvenként; a magyar forrás (`hu/results.json`) és a pontozás nem változott, csak kulcsok kerültek a szótárba.
- A kérdőív- és skálanevek a meglévő `tests/<id>.json` átfedés elnevezéseit követik; a krízisblokk szövegei és a 116-123 / 112 érintetlenek.
- **A fordítás gépi támogatású, anyanyelvi átnézés nincs**; nem validált, a felületen ez látszik.
- A magyar kulcslista újragyűjtve (`tools/i18n-harvest-results.mjs`, 4278 → 4493 kulcs): a 10.35–10.40 új kérdőívei és eredménysablonja addig nem szerepelt benne; a gyűjtő hibás szűrőjét is javítottam (a „Személyes: … · munkához kötött: …” típusú fejléc tévesen kérdőív-szövegnek számított). A négy új kérdőív (CSI, MSPSS, SCCS, WIF/FIW) eredményszövege még nincs lefordítva (csak a közös kulcsok).
- Lefedettség (`tools/i18n-check.mjs`): 38/63 kérdőív teljes en és de nyelven (volt: 16/59).
- Tesztek: `tests/result-i18n-test.mjs`, `tests/browser-result-i18n-test.mjs`, `tools/i18n-check.mjs --strict`.

## 10.45 – Fordítás: az esszék vége, en és de (2026-12-16)

- `content/i18n/{en,de}/prose/essays.json`: a hiányzó 94 szöveg lefordítva (3114 szó nyelvenként); az esszék csoport 379/379 szöveg, 10 692/10 692 szó (`node tools/i18n-prose-check.mjs --strict`). Ide tartozik a három hosszú esszé (story10, abandonment10, trust10) hátralévő része is; a tudástár-fájlokban (`kb/`) ma már nincs magyar maradék (413/413 szócikk, 0 hiba).
- Tegező hangnem: angolul „you”, németül „du”; a jelölt rétegek, nevek, források és a krízisblokk szövegei nem változtak.
- **Gépi támogatású fordítás, anyanyelvi átnézés nincs.** Szakmai átnézés sincs.
- Az ismert maradékok listája a `tests/translation-completeness-test.mjs`-ben változatlan (3 magyar birtokos végződésű névalak a német fejezetekben); ez a skálafejezetekben van, nem az esszékben.

## 10.46 – Jelenetek (scenes) prose-csoport fordítása en/de nyelvre (2026-12-16)

- **Fordítás:** `content/i18n/en/prose/scenes.json` és `content/i18n/de/prose/scenes.json`: 952/952 szöveg, 6361/6361 szó nyelvenként (`node tools/i18n-prose-check.mjs --strict`). Rövid helyzetleírások, párbeszéd-mondatminták, gyakorlatindítók és skálacímkék; a címkék ott, ahol a kérdőív-fordításban (`tests/`, `ui.json`, `results.json`) már van megfelelő, annak szövegét használják (93 szöveg), a többi új.
- **Hangnem:** en „you”, de „du”; a jelenetek fiktív, feltételes példák, diagnózis és biztos gyermekkori esemény nélkül; a `{n}` helyőrzők és számok változatlanok.
- **Gépi támogatású fordítás, anyanyelvi átnézés nincs.** Szakmai és nyelvi átnézés hiányzik.
- **Technika:** a csoport már szerepelt a `PROSE_GROUPS` jegyzékben (lusta betöltés a `src/core/i18n-dom.mjs`-ben, előtöltés a `src/core/lang-cache.mjs`-ben), kódváltozás és új kérés nincs; a magyar nyelvű induló kérésszám és a főcsomag mérete nem változik. Fájlméret: ~104 KB, gzip ~38 KB nyelvenként (csak en/de nyelven, lustán töltődik).

## 10.52 – Frissítésértesítő és CSV-export (2026-12-16)

- **Frissítésértesítő:** ha új service worker vár (`waiting`), egy szelíd, elhallgattatható sáv jelenik meg „Új verzió elérhető” szöveggel és „Újratöltés” gombbal. Az oldal magától soha nem tölt újra (kitöltés közben adat veszhetne el): a `sw.js` csak a gomb `SKIP_WAITING` üzenetére hív `skipWaiting()`-et, az újratöltés az irányításváltás után egyszer fut le. A „Később” a munkamenetre elhallgatja (`sessionStorage`, nem része a mentésnek); első telepítésnél nincs sáv. A gyorsítótár-név továbbra is a fájlok hash-éből készül (`tools/stamp-sw.mjs`).
- **CSV-export (Riportközpont):** a kijelölt mérések skálánkénti sorai: kérdőív, kérdőív neve, skála, dátum (ISO), pontszám, minimum, maximum. Napló, jegyzet, tételes válasz, szabad szöveg és biztonsági jelző nem kerül bele, a krízisre utaló tétel értéke nem külön oszlop (csak a skála összesített értéke). Képletinjekció ellen a `=`, `+`, `-`, `@`, tabulátor, CR kezdetű szöveges cella elé aposztróf kerül (a tiszta szám cellák számok maradnak); UTF-8 BOM, CRLF sorvég; választható formátum: magyar (pontosvessző, tizedesvessző; hu nyelven alapértelmezett) vagy nemzetközi (vessző, tizedespont). Helyben generált letöltés, hálózat nincs; a felület jelzi, hogy a fájl titkosítatlan.
- **Technika:** új lusta modulok `src/features/update-notice.mjs` (az `app.mjs` csak váró service worker esetén tölti, induláskor +0 kérés; az `app.mjs` 102 399 / 102 400 bájt) és `src/features/csv-export.mjs` (a `use-views` jegyzékén át, `csvMount`); mindkettő a `sw.js` listában, a CSV a `bundle.mjs`-ben is (a frissítés-sáv a `file://` változatban nem értelmezett). Új hash-nézet nincs. Mentésformátum és pontozás változatlan, új tároló kulcs nincs.
- **Szövegek:** 9 új felületi szöveg hu/en/de (`tools/i18n-check.mjs --strict` 130/130).
- **Tesztek:** új `tests/csv-export-test.mjs` (képletvédelem, BOM, ékezetes adat, formátumok, adatminimum, a sáv viselkedése), `tests/browser-csv-test.mjs` (letöltés hu és en nyelven) és `tests/browser-update-test.mjs` (két service worker-változat, nincs automatikus újratöltés, elhallgatás, átvétel); CI-ben is.
- **Nem ellenőrzött:** valódi telefonon a PWA-frissítés (iOS Safari, telepített PWA) és a táblázatkezelők (Excel, LibreOffice, Sheets) tényleges képletkezelése; az en/de fordítás anyanyelvi átnézése.

## 10.50 – Mentés-biztonság: utolsó mentés, emlékeztető, tartós tár, megosztás (2026-12-16)

- **Utolsó mentés:** a Beállításokban új „Mentés-biztonság” kártya mutatja, mikor mentettél utoljára (dátum és „N napja”). A jelzés eszközszintű `localStorage` kulcs (`psyche-lastbackup`, a 2–5. profilnál `-N` végződéssel), mint a `psyche-intro`: **nem része a mentésnek**, a mentésformátum, a `state.log` és a `custom-2` kapcsoló-tömb nem változott, új mentéskulcs nincs. A sima és a titkosított mentés, valamint a megosztás is frissíti; privát munkamenetben nem íródik.
- **Emlékeztető:** ha van adat, és az utolsó mentés (vagy a régi, titkosított mentés `custom-0` ideje) több mint 14 napos, vagy még nem volt, a kezdőlapon szelíd sor jelenik meg. „Később (7 nap)” halasztja, „Ne emlékeztess” kikapcsolja; a Beállításokban visszakapcsolható. Nincs értesítés, nincs hálózat.
- **Tartós tárhely:** a `navigator.storage.persist()` csak a „Tartós tárhely kérése” gombra fut le, állapotjelzéssel (tartós / nem tartós / nem adta meg / nem támogatott) és a használt és elérhető hely kiírásával (`storage.estimate()`), ha a böngésző adja. A böngésző dönt, a szöveg nem ígér garanciát.
- **Megosztás:** ahol a böngésző a fájlmegosztást támogatja (`navigator.canShare({files})`, jellemzően mobil), „Mentés megosztása” gomb a rendszer megosztás-lapját nyitja; megszakításkor nem jelöl mentést, hibánál fájlletöltésre vált. A megosztott fájl titkosítatlan, ezt a felület kimondja.
- **Technika:** új lusta modul `src/features/backup-safety.mjs` (csak a Beállításokban töltődik, `globalThis.psycheUse.backupSafety`; az önálló `PSYCHE.html`-ben előre benne van, a `sw.js` listájában is). Kis bővítés a `reminders.mjs`-ben (szabály, kulcsok, kezelő) és a `settings.mjs`-ben (kártya helye, jelölés). Az `app.mjs` nem változott.
- **Szövegek:** 25 új felületi szöveg hu/en/de (`tools/i18n-check.mjs --strict` 130/130).
- **Tesztek:** új `tests/backup-safety-test.mjs` (szabály idő-mockkal, kulcsok, megosztás, tartós tár, a mentés nem tartalmaz új kulcsot) és `tests/browser-backup-safety-test.mjs` (emlékeztető, halasztás, kikapcsolás, letöltés, mockolt tartós tár és Web Share, privát mód, en/de, 390 px, 44 px célpont); a CI-be is felvéve.
- **Nem ellenőrzött:** valódi mobil megosztás-lap (iOS Safari, Android Chrome) és valódi `persist()` viselkedés (a teszt mockol); az en/de fordítás anyanyelvi átnézése.

## 10.37 – Új kérdőívek: PSWQ, RRS-10, IUS-12 és ECR-RS (2026-12-16)

- **Kérdőívek (saját használatra, a licenc a tulajdonos felelőssége):** PSWQ (16 tétel, 1–5, fordított: 1., 3., 8., 10., 11.), RRS-10 (10 tétel, 1–4, töprengés és reflektálás külön összeggel), IUS-12 (12 tétel, 1–5, prospektív és gátló rész), ECR-RS (9 tétel × 4 kapcsolat, 1–7, az 1–4. tétel fordított, skálánként átlag). Mind a négynél a tételek és a pontozás nyílt hozzáférésű közleményből ellenőrzött (`content/sources.json`).
- **Nincs sávhatár és klinikai határérték.** A magyar tételszöveg helyi fordítás: „az eredeti skála validált · a helyi fordítás nem validált”. Az IUS-12-nek van validált magyar változata (Bakos és Koós 2024), ezt csak hivatkozzuk. Az ECR-RS nem azonos az ECR-R-rel, a pontszámok nem hasonlíthatók össze.
- **Tartalom:** 8 új skálafejezet (pswq.total, rrs.brood, rrs.reflect, ius12.total/pros/inh, ecrrs.anx/avd) hu/en/de, kérdőív-fordítások, 12 tudástár-bejegyzés en/de.
- **Tesztek:** `tests/new-instruments-test.mjs` (kézzel számolt arany értékek), a `tests/lib/golden-scorer.mjs` receptjei és a `scoring-golden.json` fixture (a korábbi 63 kérdőív adata változatlan).
- **Számok:** 67 kérdőív, 1555 tétel, 264 skála, 425 szócikk, 151 tesztpár.

## 10.49 – Számok és verziófeliratok egységesítése (2026-12-16)

- **Egy forrás:** a kiadásszám a `src/core/format.mjs`-ből jön (kezdőlap, saját központ); a kérdőívszám a katalógusból (`ids.length`: profil, kezdőlap, könyvtár, Továbbiak, Tudástár), a tudástár-bejegyzések száma a `depth8.mjs` `articleCount8` értékéből. A korábbi beégetett „/ 63”, „62 kérdőív”, „411 bejegyzés” és „PSYCHE 10.2” feliratok megszűntek (a „Továbbiak” oldal 62-je és a tudástár 411-e eltért a valóditól).
- **Dokumentáció:** a `docs/MASTER-PROMPT.md` és az `AGENTS.md` tényszámai 63 kérdőívre és 256 skálára, a README és az `index.html` lábléce a 10.49 kiadásra frissült. Szabály nem változott.
- **Teszt:** új `tests/consistency-test.mjs`: elbukik, ha dokumentációban vagy felületi kódban beégetett kérdőív-, skála-, szócikk- vagy kiadásszám eltér a katalógustól, az audittól vagy a `VERSION`-től.
- Nincs mentésformátum-, pontozás- vagy tartalomváltozás. Az `app.mjs` 102 090 bájtról 102 211 bájtra változott (keret: 102 400).

## 10.51 – Olvashatóság: betűméret, sorköz, nagy kontraszt (2026-12-16)

- **Beállítások:** a Beállításokban új „Olvashatóság” szakasz: betűméret 100 / 115 / 130%, sorköz (normál, tágas, nagyon tágas), nagy kontraszt (rendszer szerint, be, ki). Minden gomb legalább 44×44 px. hu/en/de felirat (`i18n-check --strict` 130/130).
- **Tárolás:** eszközszintű `localStorage` kulcs (`psyche-read51`), nem része a mentésnek; mentési kulcs vagy formátum nem változott.
- **Villanásmentes alkalmazás:** külső, CSP-barát `read-boot.js` a `<head>`-ben (nincs inline szkript); a `<html>` elem `data-fs`, `data-lh`, `data-hc` attribútumait a megjelenítés előtt állítja, és figyeli a `prefers-contrast: more` változását. Az önálló `PSYCHE.html`-ben a szkript hash-e a bundle CSP-jébe kerül.
- **CSS:** a nagyítás a `main` és a lábléc `zoom` tulajdonsága (az elrendezés újraszámolódik, nincs vízszintes túlcsordulás), tartalék `@supports not (zoom:1)`; nagy kontraszt tokenek mindkét témafamíliában; `@media(forced-colors:active)` ág (rendszerszínek, a krízisblokk kerete és a sávminták megmaradnak). A fejléc- és fülgombok 42 px-ről 44 px-re nőttek.
- **Kontrasztmérés:** a `tools/contrast-check.mjs` három új móddal bővült (porcelain, obsidian, aurora + nagy kontraszt); a `tests/contrast-test.mjs` a nagy kontraszt módban AAA-t (7:1) vár a szövegre és a krízisblokkra.
- **Technika:** új lusta modul `src/features/read-prefs.mjs` (a Beállításokból töltődik, `globalThis.psycheUse.readPrefs`); az `app.mjs` mérete változatlan. `bundle.mjs` és `sw.js` listája frissítve.
- **Teljesítménykeret:** a kérés-keret 64-ről 65-re nőtt (a `read-boot.js` külön fájl, 969 bájt; a megjelenítés előtt kell futnia, és a CSP nem enged inline szkriptet); a gzip-keret változatlan 520 KB (mért indulás: 513 KB gzip).
- **Tesztek:** új `tests/read-boot-test.mjs` (Node) és `tests/browser-readprefs-test.mjs` (Playwright, `lib-server`); az axe-teszt két nagy kontraszt-futással bővült.

## 10.40 – Használat: bevezető, haladás, globális keresés (2026-12-16)

- **Bevezető:** első indításkor a kezdőlapon (`#today`) egy rövid, kihagyható, 4 lépéses kártya: mi ez, az adat nálad marad, ez nem diagnózis, segítség (116-123, 112) és hol kezdj. Csak akkor jelenik meg, ha a profil üres (nincs mérés, jegyzet, piszkozat). Újranyitható a Beállításokból és a „Továbbiak” oldalról (`#intro`).
- **„Látta” jelzés:** eszközszintű `localStorage` kulcs (`psyche-intro`), nem része a mentésnek, a mentésformátum és a log-kulcsok nem változtak, új kötelező vagy opcionális mentéskulcs nincs. Privát munkamenetben nem íródik, csak az oldal életére él.
- **Haladás (`#progress`):** kitöltött / félbehagyott / hátralévő kérdőívek (témánként is), olvasási haladás a meglévő `read-…` adatokból, naplózott napok és egymást követő napok (a mai nap hiánya nem szakít, nincs pont, szint, jutalom vagy figyelmeztetés). Üres állapotban nem jelenik meg üres folyamatjelző.
- **Globális kereső (`#search`, `#search/<szó>`):** kérdőívek, skálák, fejezetcímek, tudástár-fogalmak és saját napló között, ékezet- és kisbetű-független, minden szónak szerepelnie kell. Billentyűvel: `/` bárhonnan (beviteli mezőn kívül), Esc törli a mezőt; a fejlécben „Keresés” gomb. A fejezetek teljes szövegében csak a „Keresés a fejezetek szövegében is” gomb után keres: ekkor töltődnek a lusta fejezetcsomagok (nyelvenként egyszer), induláskor semmi.
- **Technika:** új modulok `src/features/use-intro.mjs` (bevezető, csak üres profilnál és a `#intro` nézetben töltődik) és `src/features/use-views.mjs` (haladás és kereső, csak megnyitáskor töltődik); mindkettő dinamikus importtal, a `globalThis.psycheUse` jegyzékbe regisztrál, az önálló `PSYCHE.html`-ben előre benne van. Az `app.mjs` csak a bekötést kapta.
- **Teljesítménykeret:** változatlan (gzip 520 KB, 64 kérés); a mért értékek a PR-leírásban.
- **Szövegek:** 65 új felületi szöveg hu/en/de (`tools/i18n-check.mjs --strict` 120/120).
- **Tesztek:** új `tests/use-test.mjs` (haladásmodell, sorozat, kereső) és `tests/browser-use-test.mjs` (első indítás, kihagyás, újranyitás, privát mód, üres és teli haladás, ékezet nélküli keresés, lusta fejezetcsomag, escape, en/de, 2 téma, 390 px, 44 px célpont, kontraszt); az új nézetek bekerültek a `tests/lib-routes.mjs` és a `tests/browser-axe-test.mjs` listájába, a CI-be is.
- **Nem ellenőrzött:** valódi mobil és képernyőolvasó; a lépésszövegek szakmai és nyelvi átnézése; az en/de fordítás anyanyelvi ellenőrzése; a fejezetszöveg-keresés sebessége lassú eszközön (a 248 fejezet jegyzéke a memóriában készül).

## 10.38 – Funkciók: „Hol kezdjem” útvonalak és magyarázó szabályok (2026-12-16)

- Új nézet: `#start`. Négy célhoz kötött, rövid útvonal (új vagyok, párkapcsolati minta, stressz és kimerültség, önkritika és önértékelés) kérdőív-sorrenddel, becsült idővel, állomásonkénti indoklással és haladással. A katalógust (`catalog.mjs`) és a kitöltési állapotot használja újra; szűrő- és érzékeny kérdőív nem szerepelhet bennük (teszt őrzi).
- Új nézet: `#why`. A „Miért ezt ajánljuk?” a ténylegesen futó szabályokból készül: ugyanazt a `chooseStep` függvényt futtatja, mint a `#center`, a rangot a közös `stepReasons` mondataival; a gyakorlatajánló magyarázata a közös `rankScales` sorrendjét mutatja (a fejezet meglétével). A pontszám nem befolyásolja a lépések sorrendjét, ezt a szöveg is kimondja.
- Krízisjelzés esetén (legutóbbi mérés alapján) mindkét oldal tetején a meglévő támogatási blokk áll; a krízislogika nem változott.
- Belső: `stepReasons` (analysis.mjs) és `rankScales` (result-extras.mjs) kiemelve, az app.mjs és a gyakorlatajánló ezeket használja; új modul: `src/features/start-why.mjs` (bundle és service worker listában). Mentésformátum és pontozás változatlan, nincs új tároló kulcs.
- Fordítás: 54 új felületi szöveg en és de nyelven (i18n-check --strict 120/120).
- Tesztek: `tests/start-why-test.mjs`, `tests/browser-start-why-test.mjs`, új útvonalak a `tests/lib-routes.mjs`-ben.

## 10.39 – Kinézet: egységes eredménysablon, üres és hibaállapotok (2026-12-16)

- **Eredménysablon:** az eredményoldal kérdőívtípusonként választott elrendezést kap (`resultLayout`: egy skála 20 kérdőív · profil, 2–8 skála 33 · sok skála, 9+ 4 · sémarács: YSQ; az imago-nak nincs skálaértéke). Közös szerkezet: első mondat (`resultLead`, számokból és skálanevekből, escape-elve), ábra és sáv-magyarázat (a meglévő táblák és `scoreFold`), „Mit jelent / Mit nem jelent / Következő lépés” (`resultGuide`). Veszélyjelzéses eredménynél a következő lépés a krízisblokkra mutat. A pontozás, a sávhatárok és a színek nem változtak.
- **Üres és hibaállapotok:** új `src/ui/states.mjs` (13 állapot: nincs napló, idővonal, mérés, találat, cél, félbehagyott kérdőív, ismételt mérés · hibás import, sikertelen visszaállítás, hiányzó csomag/hálózat nélküli állapot, lezárt profil, helyi tár, nézet). Mindegyik: mi történt + következő lépés, semleges felület, nincs figyelmeztető szín; hibánál `role="alert"`, üresnél `role="status"`. Cserélt ad hoc szövegek: könyvtár- és tudástár-keresés, előzmények, napló, célok, idővonal, olvasó-hiba, kérdőív-, terapeutamód- és feladat-megnyitási hiba, mentés-importhibák és visszaállítási hiba (`#stateSlot`), zárolt profil.
- **Felület:** 52 új hu+en+de szöveg (`content/i18n/*/ui.json`, 120/120).
- **Tesztek:** új `tests/states-test.mjs` (szerkezet, escape, fordítás, elrendezés mind a 59 kérdőívre), `tests/browser-states-test.mjs` (üres profil négy nézeten, nincs találat, hiányzó fejezetcsomag, hibás import, eredménysablon, en nyelv, konzolhiba nélkül); az `escape-fuzz-test` a `#stateSlot` szövegét is olvassa.
- **Teljesítmény:** a keret változatlan (520 KB gzip, 64 kérés); mért indulás: 501 KB gzip, 63 kérés.
- **Nem ellenőrzött:** képernyőolvasós kipróbálás; a mondatok szakmai átnézése; az en/de fordítás anyanyelvi átnézése. A számokkal és skálanévvel összefűzött első mondat részei (skálanév, érték) magyar/eredeti maradnak.

## 10.41 – Színek: támogató krízisblokk, minta a sávokon, mért kontraszt (2026-12-16)

- **Krízisblokk:** a barackszínű (meleg, figyelmeztető) háttér helyett nyugodt petrol-kék támogató szín, mindhárom témában (porcelain, obsidian, aurora) saját tokenekkel (`--crisis-bg`, `--crisis-text`, `--crisis-link`, `--crisis-edge`). A jelzés nem csak szín: vastag bal sáv, szív ikon a cím előtt, aláhúzott telefonszámok, nyomtatásban fekete keretes, fehér hátterű blokk. A szöveg (116-123, 112, szakember javaslata) és a kikapcsolhatatlanság változatlan.
- **Sávok:** a tartományszínes sávok (YSQ-tartományok, profilkártya, nyomtatás) a szín mellett tartományonként más mintát kapnak (ferde csík, pont, rács, függőleges és vízszintes csík); a sáv keretet is kap. A kiemelés chipjein ▲/▼ jel van. A sávhatárok és az értékek nem változtak, a színsorrendben nincs jó/rossz értékítélet.
- **Kontraszt:** új `tools/contrast-check.mjs` (WCAG 2.x relatív fényesség; szöveg/háttér, sáv/háttér, fókusz, krízisblokk; mindhárom téma) és `tests/contrast-test.mjs` (Node, CI-ben). A tartományszínek (sáv) a korábbi 1,71:1 és 3,0:1 közötti értékről (üres sínhez és kártyához mérve) legalább 4,07:1-re, a fókuszgyűrű 4,54:1-re javult.
- **Nem változott:** pontozás, mentés, krízisblokk szövege, az eredménysablonok szerkezete (`src/ui/result-board.mjs` érintetlen).
- **Nem ellenőrzött:** valódi színvak felhasználók, a szürkeárnyalatos nyomtatás papíron (csak szimulált szürkeárnyalatos képernyőkép); a kontrasztmérő a tokenekre és az ismert párokra épül, nem járja be az összes CSS-szabályt.

## 10.42 – Teljesítménytartalék (2026-12-16)

- **Betűtípus:** a DM Sans változó betűtípus (`dm-sans.ttf`, 240 KB) helyett `dm-sans.woff2` (89 KB): ugyanaz a glifkészlet és a két változó tengely (opsz, wght), veszteségmentes átalakítás (fontTools, WOFF2). Az induláskor mért gzip-bájt ~519 KB-ról ~498 KB-ra csökkent (a keret változatlan: 520 KB, 64 kérés). A kérések száma nem változott.
- Követés: `style.css` @font-face, `sw.js` asset-lista, `bundle.mjs` (data:font/woff2), `serve.mjs` és a tesztkiszolgálók MIME-táblái, `tools/check-live.mjs`.
- Funkció, mentés, pontozás nem változott.

## 10.25 – Eredményszövegek angolul és németül (2026-12-16)

- **Eredményoldalak:** új `content/i18n/<nyelv>/results.json` szótár (kulcs = magyar szöveg, `{n}` minta), a futásidejű DOM-fordító a felületi szótár mellett ezt is használja; a tizedes vesszős szám egy `{n}`, angolul ponttal; a dátum angolul és németül számokból áll. Hiányzó fordításnál magyar a tartalék, a bundle magyar marad.
- **Gyűjtés:** `tools/i18n-harvest-results.mjs` fiktív válaszkészletekből (10 minta/kérdőív, részeredmény, profil, összehasonlítás) 4278 magyar eredményszöveget gyűjt; az `audit/i18n-results.json` kérdőívenként tárolja, mely szövegek tartoznak hozzá.
- **Lefedettség (`node tools/i18n-check.mjs`):** 16/59 kérdőív eredményszövege teljes mindkét nyelven (PHQ-9, GAD-7, YSQ, Big Five, AUDIT, WHO-5, PSS-10, RSES, SWLS, GSE, UCLA, SCI, Epworth, LOT-R, BRS, MAAS); az általános oldalak (előzmények, összehasonlítás, riport) 205/205; összesen en 1045, de 1047 a 2922 szövegből.
- **Krízisblokk:** kétnyelvű, a 116-123 „(Hungary)” / „(Ungarn)” jelöléssel, a 112 és „helyi segélyhívó (az EU-ban 112)” mondattal; módszer sehol; a blokk egyik nyelven sem kapcsolható ki, a pontozás és a küszöbök nem változtak.
- **Hiba javítva:** az azonos szövegű fordítás végtelen DOM-frissítési hurkot okozott volna; a mezők `placeholder` és `aria-label` tulajdonsága is fordítódik.
- **Nem fordított:** a további 43 kérdőív eredményszövege (a lista az `i18n-check` kimenetén), tudástár, esszék.
- **Nem ellenőrzött:** anyanyelvi és szakmai átnézés; a szövegek gépi támogatással készült, nem validált fordítások.
- **Tesztek:** `tests/result-i18n-test.mjs`, `tests/browser-result-i18n-test.mjs`, `tools/i18n-check.mjs --strict`.

## 10.19 – Eredmény és idősor (2026-12-16)

- **Eredmény:** „Összkép” sor három jelzéssel (skálán belüli legmagasabb, legnagyobb változás, YSQ-nál a legtöbb 5–6-os válasz mint kiegészítő mutató); „Mi változott?” egy mondatos összefoglalóval és két mérés közti sorokkal; gyakorlatajánló a legmagasabb skála fejezetéből (veszélyjelzéses eredménynél nincs ajánlás).
- **Összevetés (F2):** csak azonos kérdőív, azonos skálanév, azonos tartomány és azonos pontozási verzió (`revision`); a nem összevethető skálák okkal együtt kiírva. A „közel azonos” 5%-os küszöb helyi megállapodás, nem klinikai érték.
- **Profilkártya (`#card`):** Big Five, YSQ-tartományok (skálaátlagok), kötődés; radar + nem interaktív lollipop sorok, szöveges alternatíva, nyomtatható; más 3–8 skálás kérdőív a választóból.
- **Idősor (`#series`):** témánként, azonos skálán, jegyzet- és gyakorlatjelzésekkel, „mi történt azon a héten” listával és a napi check-in heti átlagával.
- **Check-in és emlékeztetők:** napi 3 kattintásos check-in (hangulat, energia, alvás), oldalon belüli emlékeztetők (jegyzet, check-in, újramérés) kapcsolókkal és halasztással; nincs értesítés, nincs hálózat.
- **Tartalmi kimutatás (`#audit`):** nyilvános oldal a generált `src/generated/audit-public.mjs`-ből (a `tools/content-audit.mjs` állítja elő, `--check` őrzi).
- **Mentés:** új `log` kulcsok: `checkin-ÉÉÉÉ-HH-NN` (3 egész, 0–10), `custom-2` (emlékeztető-kapcsolók), `custom-3-0..2` (halasztás). A régi mentés változatlanul betölthető (migráció nem kell); a régi kiadás az új kulcsokat tartalmazó fájlt elutasítja.
- **Felület:** 85 új en/de szöveg; a névvel vagy számmal összefűzött mondatok (pl. a „Mi változott?” mondat) magyarul maradnak.
- **Tesztek:** új `tests/timeline-test.mjs`; bővített `tests/browser-result-test.mjs` (320, 1280 és 390 px, két téma, kontraszt, 44 px célpont).
- **Nem ellenőrzött:** valódi mobil- és képernyőolvasós kipróbálás; a nyomtatott profilkártya papíron; a gyakorlatajánló szakmai átnézése.

## 10.30 – Mentés- és adattesztek: régi mentések, nagy terapeutatároló, escape-fuzz (2026-12-16)

- **Új tesztek:** `tests/old-save-migration-test.mjs` és `tests/fixtures/old-saves/` (8 fiktív mentés RC2-től 10.8-ig, régi titkosított és pár-fájl), `tests/browser-old-save-test.mjs` (három régi tárolóelrendezés a valódi alkalmazásban), `tests/therapist-large-test.mjs` (6 ügyfél, 600 ülés, veszteségmentes mentés–visszaállítás, törlés, kód- és álnévszabályok), `tests/escape-fuzz-test.mjs` (XSS-minták, sablonkifejezések, RTL, nullkarakter, 30 000 karakteres szöveg, `__proto__`: 71 mező, 280 útvonal, terapeutamód; CSP és no-referrer az `index.html`-en és a `PSYCHE.html`-en).
- **Javítás (terapeutamód):** az ügyfélfájl importja (`thImportClient`) eddig az ülések és eredmények elemeit érvényesítés nélkül másolta; egy kézzel szerkesztett, helyes jelszóval zárt fájlból ismeretlen mező (pl. teljes név, e-mail) bekerülhetett a tárolóba. Most az ülések, eredmények és feladatok csak az ismert mezőket tartják meg, a hibás elemek kimaradnak.
- Adatvesztés nem történt, a régi mentések betöltése változatlan.
- **Ismert eltérés (nem javítva):** az álnév mezőben a „Kiss Béla” típusú teljes név szövegesen nem ismerhető fel, csak a felületi figyelmeztetés véd.
- **Nem ellenőrzött:** valódi mobil és Safari/Firefox (csak Chromium); a fuzz hatékonyságát mutációs próba nem igazolta.

## 10.29 – Pontozási, sávhatár- és krízismátrix-tesztek; krízisblokk a nyomtatható riportban (2026-12-16)

- **Új tesztek:** `tests/scoring-golden-test.mjs` (59 kérdőív × 4 válaszkészlet, független referenciapontozóval, `tests/lib/golden-scorer.mjs`), `tests/band-limit-test.mjs` (sávhézag és -átfedés, közölt határok), `tests/crisis-matrix-test.mjs` (6 feltétel × 8 felület × 3 nyelv, a blokk nem kapcsolható ki, módszerleírás nincs). A pontozás kódja nem változott; a motor mind a 4 készleten egyezik a referenciával.
- **Biztonsági javítás:** a nyomtatható/PDF riport (`reportBook`) korábban nem tartalmazta a krízisblokkot (PHQ-9 9. tétel > 0, PHQ-9 ≥ 20, AUDIT ≥ 20). Most minden riportoldalon megjelenik, a maszkolt riportban is; a JSON-export változatlan. A teszt valódi megjelenítéssel ellenőrzi.
- **Ismert eltérés (nem javítva):** az en/de felületen a krízisblokk szövege magyar marad (a 10.25 ág kétnyelvű blokkot hoz); részleges AUDIT-nál a blokk csak kész piszkozatnál jelenik meg.
- **Nem ellenőrzött:** a közölt sávhatárok (PHQ-9, GAD-7, AUDIT, ESS, SWLS, TAS-20, PEDT) tartalma forrással kézzel összevetendő; az ASRS A-rész küszöbe a kódból származik.

## 10.21 – Technika: lusta fejezetbetöltés, app.mjs bontás, axe és éles ellenőrzés (2026-12-16)

- **Lusta betöltés:** a fejezetek szövege kérdőívenként külön modul (`src/generated/ch-<kérdőív>.mjs`, 59 magyar csomag, a legnagyobb `ch-ysq` 513 KB), induláskor csak a 37 KB-os jegyzék (`chapters.mjs`) töltődik. A fordítások is kérdőívenként (`ch-en-*`, `ch-de-*`). Mért indulás (`tools/perf-measure.mjs`, 390 px, helyi szerver, 7 futás mediánja): betöltött bájt 6586 → 1274 KB, tömörítve 1924 → 483 KB, JS 6268 → 953 KB, kérés 45 → 53; egy fejezet megnyitása +513 KB (1 csomag).
- **Offline:** a magyar csomagok a service worker előre töltött listájában vannak (a `stamp-sw.mjs` írja); az angol és német szöveg nyelvváltás után a háttérben a külön `psyche-lang` gyorsítótárba kerül (`src/core/lang-cache.mjs`), hálózat nélkül is megnyílik (`tests/browser-offline-test.mjs`).
- **Indulás:** `index.html` `modulepreload` blokk (a `stamp-sw.mjs` generálja). Mérés 150 ms / 12 Mbps emulált hálózaton, 5 felváltott futás mediánja: első tartalom 2598 → 2374 ms, az első festés viszont 480 → 668 ms (a héj később jelenik meg). Gyors hálózaton nincs mérhető nyereség.
- **app.mjs bontás (F6):** 119 989 → 92 173 bájt. Új modulok: `src/core/dom.mjs`, `format.mjs`, `src/features/tables.mjs`, `settings.mjs` (adatvédelem, mentés, visszaállítás; `ctx` getterekkel, viselkedés változatlan), `report-book.mjs`, `fragments.mjs`, `src/ui/charts.mjs`. A 30 KB-os cél nincs elérve: a `question`, `result`, `center`, `route` és a mérés-nézetek még az `app.mjs`-ben vannak.
- **Akadálymentesség (axe-core 4.14.1, WCAG 2.2 AA):** 21 nézet × 5 téma-szélesség kombináció = futás (3 téma 390 px-en, 2 téma 1280 px-en), 0 hiba. A teszt a javítás előtt hibát talált: az Összkép és a vonásradar sorszámos hivatkozásainak neve nem tartalmazta a látható számot, a Riportközpont listája sötét témákban fehér háttéren világos szöveg volt, a Porcelain mintakártya sötét témában olvashatatlan (a `.dark` szabály felülírta). Mind javítva; az eredménytábla sorainak gombja a látható szövegből kapja a nevét.
- **Lighthouse (12.8.2, mobil profil, szimulált lassítás, terhelt gépen, zajos):** akadálymentesség 98–100, ajánlott gyakorlatok 100, teljesítmény 35–66 (cél: ≥ 90, nem teljesül), szimulált LCP 35,5 s → 8,9 s. A CI-ben a küszöb: akadálymentesség ≥ 95, teljesítmény ≥ 40 (regressziós padló, nem cél).
- **Tesztek:** `tests/lazy-chapters-test.mjs`, `tests/perf-budget-test.mjs`, `tests/browser-perf-test.mjs`, `tests/browser-routes-test.mjs` (a `route()` minden nézete, üres és feltöltött profilnál, régi `#read`, `#chapter9/…/deep|quick` útvonalak, ismeretlen útvonal), `tests/browser-axe-test.mjs`, `tests/browser-offline-test.mjs`, `tests/check-live-test.mjs`; `tools/eslint.config.mjs` (nem definiált azonosítók a modulokon).
- **Éles ellenőrzés:** `tools/check-live.mjs` és `.github/workflows/live-check.yml` (main-re, naponta): CSP, no-referrer, minden offline asset bájtra egyezik a repóval, MIME, böngészős füstpróba; a Pages-telepítést legfeljebb 15 percig várja.
- **CI:** új `quality` munkaszál (eslint, axe, Lighthouse), párhuzamosan a `verify`-vel; az eszközök `npm install --no-save` telepítésűek, a kiszolgált oldalba nem kerülnek.
- **Nem ellenőrzött:** az éles oldal ellenőrzője a Pages-en még nem futott merge után; valós eszközös (iOS Safari, Android Chrome) és képernyőolvasós kipróbálás nem történt; a Lighthouse CI-ben mért érték eltérhet a helyi mérésektől; a modulepreload hatása valós HTTP/2 Pages-hálózaton nem mért.
- **Ismert hiányosság:** a mérésekben a CLS 0,11–0,145 (a Lighthouse a láblécet jelöli; az ok nem tisztázott, a `main` minimális magassága nem segített), a teljesítménypontszám 90 alatt marad; a `sources.mjs` (134 KB) és a `studio9`/`essays10`/`examples8` lánc még induláskor töltődik.

## 10.20 – Terapeutamód: feladatfájl, nyomtatható összefoglaló, próbavisszaállítás (2026-12-16)

- **Feladatkiadás és visszaadott fájl (F8):** a terapeuta a kiosztott kérdőívekből külön jelszóval titkosított, egyszer használható feladatfájlt tölt le; az ügyfél a Beállítások → „Feladat kitöltése terapeuta fájljából” oldalon (`#thtask`) nyitja meg, kitölti, és titkosított visszaadott fájlt tölt le. Az ügyfél oldalán nincs tároló, a tételes válaszok nem kerülnek a fájlba (csak pontszámok és sávok). A terapeuta betölti a visszaadott fájlt: a kiadott feladat nonce-ához kötött, a második betöltés, a visszavont és a rossz ügyfélhez tartozó feladat elutasított; a krízisjelzés a terapeutának szóló szöveggel jelenik meg, az ügyfél a saját nézetében a támogatási blokkot látja.
- **Nyomtatható összefoglaló (F7):** új `src/features/therapist-report.mjs`: ügyfélváltozat (csak eredmények és trend, jegyzet, címke, álnév nélkül) és terapeutaváltozat (ülésnaplóval), táblázatok `caption`/`scope` jelöléssel, mindenhol escape-elve, krízisblokkal. `@media print` fekete-fehér nyomtatási stílus, a böngésző nyomtatási nézetéből PDF-be menthető; nincs új függőség, nincs hálózat. A takarítás `afterprint` eseményre történik.
- **Próbavisszaállítás (F9):** `dryRestore` a `backup.mjs`-ben és „Próbavisszaállítás (semmit nem ír át)” gomb a Beállításokban: a fájl ellenőrzése (jelszó, szerkezet, ismételt beolvasás azonossága), az egyesítéskor hozzáadódó elemek, és annak kimutatása, mit veszítene a jelenlegi profil teljes visszaállításkor. Semmit nem ír.
- **Adatbiztonság:** a tároló `version: 1` marad, az új `tasks` mező betöltéskor pótlódik (`thNormalizeVault`), így a 10.20 előtti tároló és ügyfélfájl adatvesztés nélkül betölthető (fixture: `tests/fixtures/th-vault-pre1020.json`, `th-client-pre1020.json`). Visszafelé nem kompatibilis mentésformátum nem készült.
- **Felület:** a terapeutamód felületi szövegei (korábban csak magyarul) és az új nézetek en/de szótárba kerültek (+75 kulcs); 44 px-es célpontok a terapeutafelületen.
- **Tesztek:** `tests/therapist-test.mjs` (migráció, feladat, visszaadott fájl, nyomtatás), `tests/backup-large-test.mjs` (terapeutatároló nagy adattal, próbavisszaállítás), `backup-test.mjs`, új `tests/browser-therapist-task-test.mjs` (két böngészőkörnyezet, PDF, régi tároló, en/de); a CI-be felvéve.
- **Nem fordított:** a krízisblokk szövege en/de nyelven (magyar tartalék marad); a próbavisszaállítás összesítő mondata számokkal együtt magyar.
- **Nem ellenőrzött:** valódi PDF-nyomtatás iOS Safarin és Androidon, képernyőolvasós bejárás; az en/de fordítás anyanyelvi átnézése; a jogi tájékoztató (adatkezelői szerep) jogász általi átnézése.
- **Ismert korlát:** a terapeutatároló teljes, külön mentése/visszaállítása nincs (csak ügyfélenkénti titkosított export); a feladatfájl lejárata nincs; `tests/browser-chapter-test.mjs` ebben a környezetben nem futott le (külső forráshivatkozások hálózati tiltása miatt időtúllépés).

## 10.18 – Olvasó (2026-12-16)

- **Fülek:** a fejezet 15 szakasza három fülön (Megértés / Életben / Gyakorlás), ARIA-tabpanel, nyílbillentyűs váltás. A Röviden / Részletesen / Mélyebben mélységváltó megmaradt; az Életben és a Gyakorlás fül a Mélyebben szintre vált, mert ezek a szakaszok ott vannak. Mély hivatkozások: `#chapter9/<kérdőív>/<skála>/practice`, `/life`, `/deep/s<szakaszsorszám>`; a régi `/deep` és `/quick` útvonal változatlan.
- **Haladás:** szakaszonként „Elolvastam”, gyakorlatonként „Kipróbáltam”, haladásjelző sáv, fülenkénti számláló és „Folytatás az első el nem olvasott résznél”. Tárolás: a profil `log` objektumában, `read-<fejezet>` kulccsal (`s:0,3;e:1`), ezért a mentésbe, a visszaállításba és a titkosított mentésbe beleesik; új tárolóformátum nincs. A `backup.mjs` ellenőrzi a kulcsot és a szöveget, az összefésülés egyesíti az elolvasott részeket; régi, haladás nélküli mentés változatlanul olvasható (`backup-test.mjs`).
- **Gyakorlatkártyák:** a Gyakorlatok szakasz kártyái pipálhatók, időtartam-jelvénnyel és kiemelt biztonsági megjegyzéssel.
- **Párbeszéd-buborékok:** az esetek párbeszédblokkjai váltakozó oldalú buborékok.
- **Rétegjelvények:** a [kutatás] [modell] [magyarázat] [példa] [kérdés] jelölők szöveggel és alakkal (◆ ▲ ● ■ ?), eltérő szegélymintával, plusz magyarázó lista („Mit jelentenek a jelölések?”).
- **Szószedet:** a fejezet szövegében előforduló tudástár-fogalmak (tőalapú egyezés).
- **Könyvtár:** hat „Hol kezdjem?” útvonal (szerkesztői javaslat, lektorálatlan), „Folytatás” sor, haladásszámlálók, offline teljes szövegű keresés (ékezet- és kisbetű-független, szakaszra ugró találatok).
- **Nyomtatás:** „Nyomtatás” gomb; nyomtatáskor minden fül látszik, a vezérlők nem.
- **Megjelenés:** 57ch-s szövegoszlop (mért teli sor kb. 65–75 karakter), 44 px-es célpontok, AA kontraszt mindhárom témában (a teszt méri), `prefers-reduced-motion`.
- **Fordítás:** 44 új felületi szöveg magyarul, angolul és németül (kézzel felvéve, mert az `i18n-harvest` interakcióra megjelenő szöveget nem lát); a tudástár-szószedet leírásai és néhány skálacím még nincs lefordítva.
- **Tesztek:** új `tests/reader-test.mjs` (mind a 248 fejezeten) és `tests/browser-reader-test.mjs`; `backup-test.mjs` bővítve.
- **Nem készült el:** olvasási pozíció megjegyzése, fejezeten belüli keresés/kiemelés, koppintásra nagyítható ábrák, valódi PDF-export, képernyőolvasós és mobilos kipróbálás.
- **Ismert korlát:** a tároló a betöltött `log` objektumot helyben módosítva nem menti (a hasonlítás a saját hivatkozásán fut); az olvasó ezért új objektumot állít be. A `life.mjs`/`app.mjs` meglévő `state.log[...]=` írásai ugyanezt a mintát követik, ezt külön érdemes ellenőrizni.

## 10.35 – Új kérdőív: SCCS (2026-12-16)

- **Új kérdőív:** SCCS, Énkép-tisztaság (Campbell és mtsai, 1996), 12 tétel, 1–5, tíz fordított tétel, átlagpontozás, sávhatár nélkül. A tételek szövege a Lodi-Smith és Roberts (2010, PMC3018853) közlésből van, mert az eredeti cikk teljes szövege nem szabadon elérhető. Magyar fordítás helyi, nem validált.
- **Fejezet:** `sccs.total` (C-szint, mintafejezet), angolul és németül is; 7 új, a PubMed/Crossref szerint ellenőrzött forrás.
- **Tesztek:** `tests/sccs-test.mjs` (aranyesetek, független számolás); a globális számlálók a szkriptkimenethez igazítva.
- **Kimaradt:** FSCRS (Gilbert és mtsai, 2004): a 22 tétel és az alskála-beosztás szövege nem volt ellenőrizhető szabad forrásból.

## 10.23 – Fejezetek angolul és németül (2026-12-16)

- **Fejezetek:** 248/248 fejezet angolul és németül (build-index: szakaszszám, szintjelölés, blokk- és rétegsorrend egyezik a magyarral).
- **Nem ellenőrzött:** anyanyelvi és szakmai átnézés; a német sématerápiás, Fisher-, Rubin-, VIA- és PVQ-terminusok saját fordítások.
- **Ismert forráshibák (magyar):** 23 fájlban belső szöveg („a repóban", „nem ellenőriztem"); `saq.SA` „ritkán válik tehetté"; `imago.n51` Stanton-mondat; `lotr.total` és `phq9.total` sávhatár-hézag. A fordítás szó szerint követi őket, a javításuk külön lépés.

## 10.22 – Többnyelvűség: angol és német (2026-12-16)

- **Kérdőívek:** 59/59 teszt szövege angolul és németül (2993 szöveg/nyelv), a pontozás azonos (118 egyezésvizsgálat).
- **Felület:** 2174 szöveges kulcs nyelvenként, nyelvválasztó a Beállításokban; a nyelv csak kifejezett választásra vált, hiányzó szövegnél magyar a tartalék.
- **Fejezetek:** 58 (en) és 59 (de) fejezet, a többi a 10.23-ban (szerkezet- és szintjelölés-egyezés a build-ben ellenőrzött); a többi magyarul jelenik meg, a fordítás folytatódik.
- **Nem fordított:** eredményszövegek, tudástár, esszék, országonkénti krízisblokk; az önálló PSYCHE.html magyar marad.
- **Nem ellenőrzött:** anyanyelvi szakmai átnézés, német sématerápiás szakszavak, nemsemleges alakok.
- **Tesztek:** `tests/i18n-test.mjs`, `tools/i18n-check.mjs --strict`, `tests/browser-i18n-test.mjs`.

## 10.17 – Minőségkapu (2026-12-15)

- **Tartalom:** 60+ fejezet keret- és záró szövegei átírva; a közös szöveg minden fejezetnél 10% alatt van (legmagasabb 9,6%, oldalszinten 7,7%), a szint-minimum 248/248.
- **Pontosítás:** a „Validált skála” fejlécek helyett „az eredeti skála validált · a helyi fordítás nem validált”; a `bands.mjs`-ből kikerült az alá nem támasztott Velten-hivatkozás.
- **Technika:** új `tools/stamp-sw.mjs`: a service worker gyorsítótár-neve a fájlok hash-éből jön, a CI `--check`-kel ellenőriz; a hivatkozott helyi modulok mind szerepelnek az asset-listában.
- **Forrásellenőrzés:** a fejezetek forráslábléce kiírja az automatikus PubMed-egyeztetés dátumát.
- **Tisztítás:** a tévesen követett `node_modules` hivatkozás törölve.
- **Tervek:** `docs/TELJESSEG-TERV.md`; döntések: egyszemélyes platform, nincs felolvasó mód.
- **Nem ellenőrzött:** szakmai átnézés nincs, a 116-123 és 112 számok hivatalos forrásból nem ellenőrzöttek, a magyar validálás nem ellenőrzött.

## 10.16 – Eredményvizualizáció és mind a 248 skála fejezete (2026-12-15)

- **Dizájn:** új `src/ui/result-board.mjs`: YSQ 5 tartományos áttekintő, csoportosított lollipop sorok, radar (rejtett táblázattal), kötődési négyzet, legerősebb/leggyengébb jelzések, kisméretű idősor-panelek (csak azonos skálán), a részeredmény-nézet kártyarácsa; a fejezetek „kapcsolódó” hálója. Az `style.css` új 10.16 blokkjai mindkét témára AA-kontraszttal.
- **Tartalom:** 174 új fejezet, ezzel mind a 248 skálához van fejezet (A 55, B 160, C 33), mindegyik eléri a szint-minimumot. Az újak B- és C-szintűek, 15 szakasszal, 3 fiktív esettel, 4 gyakorlattal.
- **Források:** 340 új bejegyzés, összesen 674; a `verify-sources` 674/674-et ellenőrzött, 0 eltéréssel.
- **Tesztek:** új `tests/result-board-test.mjs` és `tests/browser-result-test.mjs`; a „kész”-kapu tesztje valódi fejezeteken fut, mert már nincs régi szerkezetű skála; a böngészős fejezetteszt mind a 248 fejezetet bejárja.
- **Ismert hiányok:** 63 fejezetnél a közös szöveg ≥ 10%, szakmai átnézés egyik fejezeten sincs, a „Validált skála” fejlécek felülvizsgálata hátravan.

## 10.15 – Önegyüttérzés összpontszám és húsz B-szintű fejezet (2026-12-15)

- **Tartalom:** `scs.total` (A-szint), valamint B-szinten `brs.total`, `maas.total`, `mlq.P`, `mlq.S`, `grit.CI`, `grit.PE`, `cbi.P`, `pss.H`, `pss.E`, `uwes.VI`, `uwes.DE`, `uwes.AB`, `tfeq.EE`, `tfeq.UE`, `tfeq.CR`, `asrs.inatt`, `asrs.hyper`, `sisses.ses`, `sisses.sis1`; 15/15 szakasz, három fiktív eset párbeszéddel, négy gyakorlat. A sávhatárok helyi megállapodások, a magyar változatok validálása nem ellenőrzött.
- **Források:** 86 új, PubMed-ellenőrzött bejegyzés; a `verify-sources` 334/334-et ellenőrzött.
- **Szöveg:** `ders.total` keret- és záró bekezdései átírva, hogy a közös szöveg 10% alatt maradjon.
- **Tesztek:** a régi szerkezetet vizsgáló tesztek a `tas.DIF` skálára mutatnak, mert az `scs.total` már fejezet.

## 10.14 – DERS és önegyüttérzés: tíz fejezet (2026-12-15)

- **Tartalom:** `ders.impulse`, `ders.goals`, `ders.aware`, `ders.clarity`, `scs.SK`, `scs.SJ`, `scs.CH`, `scs.IS`, `scs.MI`, `scs.OI`; A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Ezzel mind a 7 DERS-skála és 6 SCS-skála fejezet; az `scs.total` szándékosan marad régi szerkezetű, mert a régi szerkezetet ellenőrző tesztek ezt használják mintának. Az SCS-SF alskálái két tételesek, a fejezetek jelzik, hogy ezekre nincs publikált validálás. Lektorálás nem történt.
- **Források:** új, PubMed-ellenőrzött bejegyzések; a `verify-sources` 248/248-at ellenőrzött.
- **Szöveg:** a közös szöveg 10% alatt tartásához a `ders.total/strat/nonacc`, `smi.vuln/punitive/detached`, `bf.A/C`, `ysq.np` keret- és záró bekezdései átfogalmazva.

## 10.13 – Maradék sémamódok és DERS: tíz fejezet (2026-12-15)

- **Tartalom:** `smi.happy`, `smi.compliant`, `smi.soother`, `smi.grandiose`, `smi.bully`, `smi.healthy`, `smi.wise`, `ders.total`, `ders.nonacc`, `ders.strat`; A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Ezzel mind a 13 sémamód Markdown-fejezet. A `smi.wise` a platform saját kiegészítő módja, a szöveg nem állítja, hogy a Young–Arntz-kánon része. A DERS-SF-hez az eredeti közlemény nem volt PubMedben ellenőrizhető, ezért forrásként nem szerepel. Lektorálás nem történt.
- **Források:** új, PubMed-ellenőrzött bejegyzések; a `verify-sources` 194/194-et ellenőrzött.
- **Szöveg:** tizenkét korábbi fejezet (`ysq.ab/ma/ds/ei/sb/ss/us/np`, `bf.A/C`) záró- és keretmondatai átfogalmazva a közös szöveg 10% alatt tartásához.

## 10.12 – Kötődés és sémamódok: tíz fejezet (2026-12-15)

- **Tartalom:** `ecr.anx`, `ecr.avd`, `kotodes.anx`, `kotodes.avo`, `smi.vuln`, `smi.angry`, `smi.impulsive`, `smi.detached`, `smi.punitive`, `smi.demanding`; A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Szószám és közös szöveg: `AUDIT-CONTENT.md`. Lektorálás nem történt. Az SMI és a kötődési kérdőív helyi, rövid változat; a szöveg jelzi, hogy a publikált pszichometria nem vihető át rá.
- **Források:** 41 új, PubMed-ellenőrzött bejegyzés; a `verify-sources` 131/131-et ellenőrzött.
- **Szöveg:** kilenc korábbi fejezet (`ysq.ab/ma/ds/ei/sb/ss/us/np`, `bf.A`) zárószakasza és keretmondatai átfogalmazva, mert az új testvérfejezetek miatt a közös szöveg 10% fölé ment.

## 10.11 – Big Five: öt fejezet (2026-12-15)

- **Tartalom:** `bf.O`, `bf.C`, `bf.E`, `bf.A`, `bf.N` fejezetek, A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Szószám és közös szöveg: `AUDIT-CONTENT.md`. A fejezetek jelzik, hogy az alkalmazás kérdőíve modell-alapú rövid változat, nem hivatalos tételkészlet. Lektorálás nem történt.
- **Források:** 12 új, PubMed-ellenőrzött metaanalízis (Feist, Roberts 2006 és 2017, Vukasović, Kotov, Bogg, Poropat, Anglim, Thielmann, Lahey, Jeronimus, Rosenek); a `verify-sources` 90/90-et ellenőrzött. Csoportszintű, korrelációs eredmények, a szöveg így fogalmaz.
- **Szöveg:** az `ysq.ss` két keretmondata átfogalmazva a közös szöveg aránya miatt.

## 10.10 – Feljogosítottság és Önfeláldozás (2026-12-14)

- **Tartalom:** `ysq.et` és `ysq.ss` fejezetek, A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Szószám és közös szöveg: `AUDIT-CONTENT.md`. Ezzel mind a 19 YSQ-skála Markdown-fejezet. Lektorálás nem történt.
- **Források:** 4 új, PubMed-ellenőrzött bejegyzés (Grubbs 2016, Rasmussen 2016, Helgeson 1998, Fritz 1998). A két elméleti fejezet a sémától független, rokon fogalmakra (feljogosítottság mint személyiségvonás, korlátlan kommunió) támaszkodik, ezt a szöveg jelzi. A többi állítás `[modell]` vagy `[magyarázat]` réteg, forrás nélkül.
- **Tesztek:** a régi szerkezetű fejezetet ellenőrző tesztek már nem használhatják az `ysq.et` skálát, lásd a módosított fájlokat.

## 10.9 – Öt új YSQ-fejezet (2026-12-14)

- **Tartalom:** `ysq.is`, `ysq.pu`, `ysq.sb`, `ysq.as`, `ysq.np` fejezetek, A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Szószám és közös szöveg: `AUDIT-CONTENT.md`. Lektorálás nem történt. (Az `ysq.et` és `ysq.ss` fejezethez nem találtam ellenőrzött forrást, ezek bevezető szinten maradnak.)
- **Források:** új, PubMed-ellenőrzött bejegyzések (deRidder 2012, Hagger 2010 és 2016, Li 2019, Löw 2020, Wakelin 2022, Bruysters 2023, Tariq 2021, Ryan 2026, Zeng 2026, Gerber 2018, McCarthy 2020, Kovács 2020); a `verify-sources` 74/74-et ellenőrzött.
- **Tesztek:** a régi szerkezetű fejezetet ellenőrző tesztek a `ysq.et` skálára kerültek át.

## 10.8 – YSQ kiegészítő mutató (2026-12-14)

- **Új:** a YSQ eredményénél az átlag mellett skálánként az 5–6-os válaszok száma és aránya (kiegészítő mutató, nem határérték, nem diagnózis). A kitöltéskor számolódik, és az eredménysor opcionális `ext.high` mezőjében mentődik; a terapeutamódban is tárolódik.
- **Mentésformátum:** csak bővült (opcionális mező, csak `ysq` sorban, ellenőrzött érték: skálakód, két egész, 0 ≤ db ≤ tételszám ≤ 50). A régi mentések változatlanul betöltődnek és nem kapnak új mezőt; a korábbi kiadások az ismeretlen mezőt eldobják.
- **Pontozás:** az átlag és a sávhatárok nem változtak (regressziós teszt a régi képlettel), ezért a pontozási verzió nem nő.
- **Tesztek:** `tests/ysq-extra-test.mjs` (szélső esetek, régi és új mentés, titkosított körút, összefésülés, érvénytelen adat), `tests/browser-ysq-extra-test.mjs`.

## 10.7 – Könyörtelen mércék (2026-12-14)

- **Tartalom:** `ysq.us` fejezet, A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Szószám és közös szöveg: `AUDIT-CONTENT.md`. Lektorálás nem történt.
- **Források:** 3 új, PubMed-ellenőrzött bejegyzés (Casale 2024, Curran 2026, Khossousi 2024); összesen 61, a `verify-sources` 61/61-et ellenőrzött.

## 10.6 – Terapeutamód (2026-12-14)

- **Új:** `src/core/therapist.mjs` (adatmodell, AES-GCM + PBKDF2 titkosítás, inaktivitási zárolás, külön IndexedDB: `psyche-therapist-v1`) és `src/features/therapist.mjs` (nézetek). Belépés: Beállítások → Terapeutamód.
- **Adatvédelem:** a tároló csak lezárt adatot tartalmaz; jelszó nélkül (legalább 12 karakter) nem kapcsolható be; a jelszó nem állítható vissza; kód és álnév van, teljes név, e-mail, telefon és dátum nem fogadható el álnévként; alapból 5 perc után zár és elsötétül; ügyfélenkénti titkosított export, import és végleges törlés a kód beírásával; nincs hálózat.
- **Funkciók:** ügyféllista, ülésnapló (dátum, időtartam, címkék, intenzitás, jegyzet, következő lépés), kérdőív kitöltése az eszközön (csak a pontszám marad meg), ismételt kitöltések változása, krízisblokk a terapeutának szóló szöveggel, ügyfélnek (jegyzet nélkül) és terapeutának (jegyzettel) szóló nyomtatási nézet.
- **Tesztek:** `tests/therapist-test.mjs`, `tests/browser-therapist-test.mjs`; a bundle-teszt a terapeutamód indulását is ellenőrzi.
- **Nincs kész:** a titkosított kiosztó- és visszaküldő fájl (az ügyfél saját eszközén kitöltve), valódi PDF-generálás, a YSQ kiegészítő mutató. Szakmai és jogi lektorálás nem történt.
- **Mentés:** a saját profil mentésformátuma és tárolója nem változott; a régi mentések terapeutamód nélkül is betölthetők (teszt).

## 10.5 – Érzelmi gátoltság (2026-12-14)

- **Tartalom:** `ysq.ei` fejezet, A-szint, 15/15 szakasz, 3 fiktív eset, 4 gyakorlat. Szószám és közös szöveg: `AUDIT-CONTENT.md`. Lektorálás nem történt.
- **Források:** 3 új, PubMed-ellenőrzött bejegyzés (Eilert 2026, Amini-Tehrani 2026, Sloan 2026); összesen 58, a `verify-sources` 58/58-at ellenőrzött.

## 10.4 – Öt újabb A-szintű fejezet (2026-12-14)

- **Tartalom:** Társas nemkívánatosság, Teljesítmény kudarc, Funkcionális függőség, Sérülékenység és Behálózottság fejezet (`ysq.su/fa/di/vh/em`), A-szint, 15/15 szakasz, 3–3 fiktív eset, 4–4 gyakorlat. Szószám, közös szöveg: `AUDIT-CONTENT.md`. Lektorálás nem történt.
- **Források:** 12 új, PubMed-ellenőrzött bejegyzés; összesen 55, a `verify-sources` 55/55-öt ellenőrzött.
- **Szerkesztés:** a korábbi öt fejezetben a közös szöveg csökkent (ismétlődő bekezdések és mondatkeretek átírva).
- **Tesztek:** a kapu- és a régi felépítést ellenőrző teszt az `ysq.is` skálára került, mert az `ysq.su` már Markdown-fejezet.

## 10.3 – Markdown-fejezetek és három mintafejezet (2026-12-14)

- **Új:** `content/scales/<kérdőív>/<skála>.md` frontmatterrel; `tools/build-index.mjs` ellenőrzi és generálja a `src/generated/` modulokat (`--check` a CI-ban).
- **Új:** `content/sources.json` az egyetlen forrásjegyzék (43 bejegyzés, évvel); `glossary8.mjs` ebből olvas.
- **Új:** `src/features/chapter.mjs` (mindent escape-el), `src/core/text.mjs`; a fejezetnézet három szintet, tartalomjegyzéket és az `#md10` tárolót használja.
- **Tartalom:** az Érzelmi depriváció, Elhagyatottság / instabilitás, Bizalmatlanság / abúzus, Fogyatékosság / szégyen és Társas izoláció fejezet írva, A-szint, 15/15 szakasz, 3–3 fiktív eset, 4–4 gyakorlat. Az audit szerint: lásd `AUDIT-CONTENT.md`. Lektorálás nem történt.
- **Változás:** a három skála korábbi, JS-ben írt hosszú esszéje helyett az új Markdown-fejezet jelenik meg; a régi útvonalak (`#read/…`, `/deep`, `/quick`) működnek.
- **Tesztek:** `tests/browser-chapter-test.mjs`, `tests/browser-bundle-test.mjs`; a böngészős teszt a régi felépítést az `ysq/su` fejezeten ellenőrzi.
- **Technika:** a bundle egy hatókörbe kerül, ezért a modulok azonosítói egyediek (`escCr`, `escMd` stb.).

## 10.2.1 – Alapozás (2026-12-14)

Tartalmi bővítés nélküli kiadás.

- **Új:** `AGENTS.md`, `CLAUDE.md` és `docs/MASTER-PROMPT.md` az ügynöki munkához.
- **Új:** `tools/content-audit.mjs` → `AUDIT-CONTENT.md`, `audit/content.json`: skálánként szószám három olvasási szinten, közös szöveg aránya (5 szavas sorozatok), kötelező szakaszok, esetek, források, lektorálási állapot. A „kész” státuszt kapu védi.
- **Új:** `content/tiers.json`: 248 skála A/B/C szintbesorolása (javaslat, szerkesztői felülvizsgálatra vár). Generálja: `tools/propose-tiers.mjs`.
- **Új:** `tools/verify-sources.mjs` → `audit/sources.json`: PubMed-azonosítók és webes források feloldása és összevetése. Hálózat nélkül jelzi, hogy nem futott. Kezeli a PubMed sebességkorlátját (429), és a Node 22 `fetch`-éhez automatikusan bekapcsolja a proxyt.
- **Új:** egységes krízisblokk (`src/features/crisis.mjs`): PHQ-9 9. tétel > 0, PHQ-9 ≥ 20, AUDIT ≥ 20 esetén Lelki Elsősegély Telefonszolgálat (116-123), 112 és a szakember felkeresésének javaslata. Mentett és új eredményeken, kérdés közben és piszkozat-előnézetben is megjelenik. Nem kapcsolható ki. Korábban csak a PHQ-9 9. tételére reagált, telefonszám nélkül.
- **Biztonság:** CSP (`default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`) és `no-referrer` az `index.html`-ben. A `bundle.mjs` az önálló fájlba hash-alapú CSP-t ír.
- **Tesztek:** `tests/crisis-test.mjs`, `tests/backup-large-test.mjs` (600 jegyzet, 1180 mérés, sima és titkosított körút), `tests/browser-security-test.mjs` (CSP él, XSS-próba, krízisblokk), `tests/content-audit-test.mjs`, `tests/verify-sources-test.mjs`.
- **Hibajavítás:** a mobilnézetben a stílusok minden `aside` elemet elrejtenek, ezért a krízisblokk `section` elem.
- **Hibajavítás:** a `serve.mjs` és a böngészős teszt szervere kiszolgálja a `src/` alatti modulokat; a `serve.mjs` az SVG- és TTF-fájlokat is.
- **Dokumentáció:** a README rövid termékleírás és fejlesztői útmutató lett, a `DEVELOPMENT.md` téves állítása („a mentés nincs titkosítva”) javítva.
- **Fejlesztési terv:** `ROADMAP.md`.

## 10.2 és korábbi

#chapter9/ysq/ma/deep · Bizalmatlanság és abúzus. Három szerkesztett eset és írás nélkül is használható gyakorlat. A hosszú esszék saját tartalomjegyzékkel érhetők el.

#chapter9/ysq/ab/deep · Elhagyatottság és instabilitás. Három fiktív történet, párbeszédek és a visszatérés megfigyelése. A lehetséges előzményeket és reakciókat a rész- és végeredmény is feltételesen tárgyalja.

#library10 · 248 kereshető bevezető. #chapter9/ysq/ed/deep · hosszú olvasmány három szerkesztett esettel. Az olvasási idő becslés 200 szó/perc alapján. A többi fejezetben az új egyedi szöveg a korábbi skálaanyagokkal és jelölt közös témaszövegekkel együtt olvasható. A kiadás nem független klinikai lektorálás.

#studio9 • Hat interaktív eset, 18 válasz. #chapter9/ysq/ed • 15 részes olvasó 248 skálához, megjelölt közös témaszövegekkel. #insight9 • A teljes mérések témák szerint. #plan9 • 30, 60 vagy 90 nap, közös napi kérdéssor 3 külön kontextusban. A haladás a naplóbejegyzésekből épül, törlésükkel megszűnik.

A #lexicon 94 új fogalmat, 59 kérdőívet és 248 skálát kapcsol össze. A #sources8 a szakirodalmi háttér. Minden skálán külön kérdés érhető el. Az 59 kérdőívhez egyenként egy szerkesztett eset tartozik, a 19 YSQ és 13 SMI skálához további külön példák. A #work8/ysq/ed útvonalon kipróbálható a hatlépéses feldolgozás. A mentett bejegyzés a helyi naplóba kerül. A példák nem diagnózisok, a hivatkozások nem igazolják a helyi változatok validáltságát.

A #model a legfrissebb mentett méréseket csoportosítja 13 téma szerint. A #network csomópontjain a mentazöld szín kitöltést, az arany összekötés közös szabályjelzést mutat. A #pairs7 107 témán belüli összevetést kínál, ezekhez továbbra is 25 többtesztes jelzési szabály tartozik. Az összevetés önmagában nem jelent bizonyított kapcsolatot.

A #book7 a böngésző nyomtatásával menthető PDF-ként. Az alapbeállítás elrejti a mérési dátumokat, a személyes skálapontokat megtartja. A könyv nem tartalmaz naplószöveget. A mentett PDF a helyi profil zárolása után is olvasható marad. A #lab7 alatt 21 saját, pontozás nélküli önreflexió található. A #themes három helyi megjelenést kínál.

Az előzmények a korábban jelöletlen PSYCHE-pontozáshoz betöltéskor az 1-es verziót kapják. A fájlformátum verziója továbbra is 1. A visszaállítási pont titkosított, letöltött fájl. Teljes visszaállításkor az aktív profil felülíródik, ezért előtte külön mentsd az aktuális állapotot. A beállításokban továbbra is választható az összefésülés.

A profil 13 témája a kitöltések arányát mutatja. A #summary6 összegzése és a #journal6 idővonala érzékeny adatokat jeleníthet meg. A #demo6 fiktív értékekkel működik. A #plan6/0 nézet 30, 60 vagy 90 saját tempóban végezhető lépésből áll. Az útvonal előrehaladását a naplóbejegyzések jelzik, törlésük a lépést is visszavonja. A #reflect6 négy saját, pontozás nélküli önreflexiós kérdéssort tartalmaz az 59 teszten felül.

A Profilom nézetből elérhető a #patterns (25 tesztközi szabály a legfrissebb mentett eredmények alapján). A #books 184 forrást tartalmaz, a #paths nyolc útvonalat. A #training alatt tíz gyakorlat és bátorságlétra található, a #focus legfeljebb három aktív vállalást követ. Ezeket a profilmentés tartalmazza. Összefésülés előtt legfeljebb három közös aktív vállalás maradjon.

A #partners nézet 12 tesztből enged választani. Az új psyche-pair-1 fájl csak a kijelölt skálák azonosítóit és értékeit viszi át, titkosítás nélkül. A partner adatai nem kerülnek a profilba. A fájl megosztása külön felhasználói döntés. Az eredeti tartalom forrása a jtdevzero/onismeret b17f154 változatának oni-rules.js, konyvtar-data.js, par.html és edzes.html fájlja. A besorolások önreflexiós segédletek, a külső hivatkozások elérhetősége változhat.

A részpontok mellett a számításba belépő válaszok és a pontértékek is elérhetők. Az Imágó kérdőív eredményének mentésekor külön választható a három szöveges rangsor megtartása a teljes mentésben. A régi összegzésekből nem állíthatók vissza a hiányzó rangsorok.

Az eredeti jtdevzero/onismeret projekt assets/ysq-mely.js, ysq.html, assets/mely-*.js állományainak értelmezései a readings-*.mjs modulokból nyílnak meg. Az eredeti szövegek általános lehetőségeket mutatnak be. Hiányos mérésnél nem történik végleges besorolás. A hat kiegészítő összesített skálán önálló rövid útmutató szerepel. A DM Sans betűtípus helyi példánya a google/fonts tárolóból származik (DM-Sans-OFL.txt).

A böngészőben futó magyar önismereti alkalmazás 59 kérdőívet, 1 443 tételt, 13 profilnézetet és 20 saját gyakorlatot tartalmaz. A Műhely feladatai önreflexióra szolgálnak. A kérdőívek független szakmai és jogi ellenőrzése nyitott. Az adatlapok ellenőrzési állapota a #quality oldalon látható.

## Használat

- #today – napi áttekintés, folytatás, célok és esedékes újramérések.
- #home – kereshető tesztkönyvtár, kilencesével betöltött kártyák. Az 1–9 billentyűk választanak, a Backspace visszavonja a legutóbbi választ a kérdésnézetben.
- #portrait – 360°-os profil. A sávok a kitöltések arányát jelzik.
- #growth – életkerék, napi állapot, idővonal, programok, műhely és közös gyakorlat.
- #more – riportok, profilok, mentés, adatvédelem és forrásjegyzék.

## Adatok és korlátok

Az első profil a korábbi psyche-v1 adatbázist használja. A verzióváltás előtt érdemes biztonsági másolatot készíteni, a többi nyitott lapot pedig bezárni. Az új tároló az első sikeres íráskor egy tranzakcióban vált át a régi profilról. Az előző alkalmazásverzió közvetlenül nem tudja olvasni a v2 adatbázist. Ütközéskor a második lapon frissítés szükséges.

Az öt helyi profil ugyanabban a böngészőben érhető el. Alapértelmezésben titkosítatlanok. A jelszavas mód teljes titkosított pillanatképet ment, öt perc inaktivitás után zárol. A jelszó nem állítható vissza. A webhely és a böngésző megbízhatósága továbbra is fontos. A privát mód memóriaalapú és üresen indul. A böngésző előzményeit és a letöltéseket nem törli. A mérési emlékeztetők az alkalmazásban jelennek meg. A páros gyakorlat nem ment adatokat.

A riport csökkentett adattartalmú módja kihagyja a dátumokat, az összefoglalókat és az idősorokat. A pontszámok is személyes adatok lehetnek. Az időszakos átlag csak a tényleges bejegyzéseket veszi figyelembe. A Pearson-együttható legalább 14 megfigyelés és mindkét változó pozitív szórása esetén jelenik meg, feltáró jelleggel.

## Technika

A statikus oldal build nélkül fut. Fejlesztéshez használj helyi HTTP-szervert. Az első online megnyitásnál a service worker az offline használathoz letölti az erőforrásokat. A kérdőívek JavaScript-moduljai igény szerint töltődnek be.

Node.js 24 alatt futtasd a check.mjs, partial-test.mjs, analysis-test.mjs, backup-test.mjs és v4-test.mjs fájlokat a node paranccsal. Az audit.mjs az adatlapokon szereplő megjegyzésekből készít leltárt. A bundle.mjs önálló PSYCHE.html fájlt készít. A külön fájl és a weboldal helyi adatai böngészőtől és eredettől függően elkülönülnek.

A 9.0 alapnézet 3968 bekezdésében 1657 különböző szöveg szerepelt a dinamikusan betöltött olvasmányok nélkül. A 10.0 kiadás 248 egyedi bevezetőt és egy önálló, három történetet feldolgozó hosszú esszét ad hozzá. Az azonos skálaazonosítójú eredményeket külön kérésre lehet megnyitni. Eltérést csak azonos skálanév, tartomány és verzió esetén mutatunk.
