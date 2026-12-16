# PSYCHE – termék- és funkcióaudit (10.48)

Ez a dokumentum **javaslat és állapotfelmérés**, nem kiadás: kódot nem módosít, új funkciót nem vezet be. Minden ötlet megvalósításához külön tulajdonosi jóváhagyás és külön kiadás kell.

Jelölések: **[mért]** szkriptkimenet vagy a repó fájlja igazolja; **[kód]** a forrás átolvasásából származik, futtatással nem ellenőriztem; **[becslés]** vagy **[ötlet]** nem ellenőrzött állítás. A méretek: S (1 kiadás fele vagy kevesebb), M (egy kiadás), L (több kiadás vagy külső függőség).

## 0. Alap és mérések

A helyzet, amelyre az audit épül: egy személy (a tulajdonos), esetleg barátoknak megmutatva; nincs szerver, nincs analitika, az adat helyben marad.

| Mutató | Érték | Forrás |
|---|---|---|
| Kérdőív a katalógusban | 63 | `catalog.mjs` (kulcsok száma) [mért] |
| Tétel / kiértékelési futás | 1481 / 756 | `node check.mjs` [mért] |
| Skála (fejezettel) | 256, 0 „kész”, 0 lektorált | `node tools/content-audit.mjs` [mért] |
| Szint A / B / C | 55 / 165 / 36 | `AUDIT-CONTENT.md` [mért] |
| Szószám összesen, közös szöveg | 501 676, 7,7% | `AUDIT-CONTENT.md` [mért] |
| Források | 714, mind ellenőrzött (PubMed/Crossref-egyeztetés) | `AUDIT-CONTENT.md` [mért] |
| Tudástár | 413 szócikk (en/de: 413/413) | `node tools/i18n-check-kb.mjs` [mért] |
| Felület en/de | 2594 szöveg/nyelv, `i18n-check` 130/130 | `node tools/i18n-check.mjs` [mért] |
| Eredményszöveg en/de | 2471 és 2473 / 4278; teljes eredményoldal 16/63 kérdőívre | `node tools/i18n-check.mjs` [mért] |
| Hosszú szövegek en/de | 880/2893 szöveg, 12 711/30 281 szó (42%); jelenetek 0/952, esetek 0/956, esszék 285/379 | `node tools/i18n-prose-check.mjs` [mért] |
| `app.mjs` | 102 090 bájt (keret 102 400, tartalék 310 bájt) | `wc -c` [mért] |
| Induló gzip / kérések | keret 520 KB / 64; a `main` a keretfeladat szerint ~511 KB | `tests/browser-perf-test.mjs`; a 511 KB-ot nem mértem újra [a feladatleírásból] |
| Útvonalak a tesztlistában | 78 bejegyzés (`tests/lib-routes.mjs`) | [mért] |

Ellentmondások a saját dokumentációban és felületen [mért/kód]: az `AGENTS.md` és a `MASTER-PROMPT` 59 kérdőívet és 248 skálát ír (a katalógus 63, a skála 256); a `README.md` 63 / 256, de „Verzió: 10.3”; a lábléc „PSYCHE 10.3”, a kezdőlap „PSYCHE 10.2”; a „Továbbiak” oldal „A 62 kérdőív ellenőrzési állapota”; a profil- és kezdőlap számlálója beégetett „/ 63”; a tudástár-oldal „411 bejegyzés” felirata szemben a 413 szócikkel (ez lehet más halmaz, a `lexicon` külön adat [kód, nem ellenőrzött]). Ez nem látványos hiba, de egy személyes eszköznél a megbízhatóság első jele.

## 1. Mit tud ma a platform, és mennyire használható

### 1.1 Funkciótérkép

Főmenü (öt pont, `siteNav`): Kezdőlap · Felfedezés · Profilom · Fejlődés · Továbbiak. A „Fejlődés” oldal 15 linket, a „Továbbiak” 12-t sorol fel, ezen felül egy-egy sor fülgomb és a keresés (`/` billentyű).

| Terület | Nézetek | Állapot (kód és tesztek alapján) |
|---|---|---|
| Belépés | `#today`, `#intro`, `#start`, `#why`, `#center` | Jó: bevezető üres profilnál, négy célhoz kötött útvonal, szabályalapú „miért ezt” (`start-why-test`). Három különböző „mit csináljak most” belépő (today, center, start) versenyez. |
| Mérés | `#home`, `#info`, `#test`, `#preview`, `#review` | Érett: 63 kérdőív, piszkozat, részeredmény, aranyteszt (`scoring-golden-test`). |
| Eredmény | `#result`, `#profile`, `#overview`, `#compare`, `#card`, `#history` | Érett: egységes sablon (10.39), sáv + minta (10.41), „Mi változott?”, profilkártya. |
| Idő | `#series`, `#timeline`, `#periods`, `#checkin`, `#month`, `#growth`, `#progress` | Működik, de szétszórt: „Idővonal” két helyen (`journal6`, `timeline`), idősor három helyen (`series`, `timeline`, `periods`). |
| Gyakorlat | `#practice`, `#program`, `#exercise`, `#plan6`, `#reflect6`, `#focus`, `#training` | Sok, részben átfedő: hétnapos program (`practice`), 30 napos programok (`program`), 30/60/90 nap (`plan6`), 20 műhelygyakorlat (`exercise`), heti fókusz, önbizalom-edzés. Egyik sem kötődik egyetlen skálához és újramérési dátumhoz. |
| Napló | `#notes`, `#day`, `#wheel`, `#journal6` | Működik; a bejegyzés szöveges, címkézhető. Séma-/módcímke és 0–10 intenzitás a naplóban nincs [kód]. |
| Olvasás | `#chapter9`, `#read`, `#library`, `#library10`, `#lexicon`, `#books`, `#paths`, `#lesson9`, `#studio9` | Tartalmilag a legerősebb rész (256 fejezet, fülek, haladás). Belépési pontok viszont sok és névben ütköznek: „Könyvtár” = `library10` és `books`; „Tudástár” = `library` és `lexicon`; „Utak” = `paths`, `start`, a könyvtár „Hol kezdjem?” útvonalai. |
| Keresés | `#search` | Működik (10.40): kérdőív, skála, fejezetcím, tudástár, napló; fejezettext csak kérésre. |
| Adat | `#settings`, `#reports`, `reportBook`, `dryRestore`, titkosítás, öt profil, privát mód | Érett és tesztelt (`backup-large-test`, `old-save-migration-test`). Hiány: mentés-emlékeztető, tartós tár kérése, mobil megosztás [kód]. |
| Terapeutamód | `#therapist`, `#thtask` | Érett (10.20, 10.30); az egyszemélyes használatban kapcsolható, tulajdonosi igény nélkül lényegében holt kód. |
| Páros | `#duo`, `#partners` | A `TELJESSEG-TERV` döntése szerint a páros mód elvetve, mégis él két nézet (`duo`, `partners`) és a „Páros összevetés” gomb [kód]. Lásd nyitott kérdés 6. |
| Tartalmi átláthatóság | `#audit`, `#quality`, `#sources8` | Ritka erény: a lektorálatlanság és a forrásállapot a felületen látszik. |

### 1.2 Félkész, ismétlődő, nehezen megtalálható

1. **Szám- és verziókavalkád** (0. rész): bizalomrontó, olcsón javítható.
2. **Közel 80 nézet, öt menüpont:** a „Fejlődés” oldal egy 15 soros lista; új ember nem látja, mi a különbség a `plan6`, `program`, `practice` és `month` között. [kód]
3. **Gyakorlat → napló → újramérés körforgás nincs lezárva:** az eredmény ajánl gyakorlatot (`result-extras`), a napló rögzít, az emlékeztető „egy hónapja nem mértél” általános (3 fajta: jegyzet, check-in, újramérés; `REMINDER_KINDS`). Nincs „ehhez a skálához X nap múlva újramérés, és a két mérés összevetése a gyakorlatok fényében”. A `docs/TELJESSEG-TERV.md` 2.2 pontja (skálához kötött 7/14/30 napos kúra) még nem készült el.
4. **Mentés-biztonság passzív:** nincs „utolsó mentés” kijelzés, nincs mentés-emlékeztető, nincs `navigator.storage.persist()` kérés [kód: grep, nincs találat]. Helyi, szerver nélküli tárnál ez a legnagyobb valódi kockázat (böngészőtisztítás, Safari 7 napos szabálya [ötlet, nem ellenőrzött]).
5. **Frissítésértesítő nincs** (`controllerchange`/„új verzió” nem szerepel a forrásban) [kód]; a cache-név hash-alapú, tehát a frissítés megtörténik, de a felhasználó nem tudja.
6. **Krízisjelzés hatóköre:** `crisis.mjs` három esetet ismer: önsértés (PHQ-9 9. tétel vagy jelző), súlyos hangulat (PHQ-9 ≥ 20), szerhasználat (AUDIT ≥ 20). A DES-II-re nincs (publikált, ellenőrzött küszöb nélkül tilos, `TREND`/ROADMAP szerint szándékos). Ez korrekt, de a felhasználónak nincs „ha nehéz, mit tegyek ma este” saját, helyi eszköze a blokkon kívül.
7. **Hozzáférhetőségi beállítás hiányzik:** nincs betűméret-, sorköz- vagy nagy kontraszt kapcsoló; a CSS-ben `prefers-reduced-motion` van (több helyen), `prefers-contrast` és `forced-colors` nincs [kód: grep]. Három téma van (porcelain, obsidian, aurora).
8. **Nincs adatkimenet táblázatba:** a riport JSON és nyomtatás/PDF (a böngésző nyomtatási párbeszéde); CSV nincs [kód]. A changelog szerint valódi PDF-generálás sem készült (`10.18: Nem készült el`).
9. **Típus-alapú eszközök:** Fisher-temperamentum, Kolbe, Négy tendencia, Szeretetnyelvek: típuscímke-jellegű kimenet; a tartalmi szabályok miatt óvatos szöveg kell (lásd 7. rész).

## 2. Hiányzó vagy gyenge felhasználói utak

Egyszemélyes, helyi eszköz esetén a legtöbbet az hozza, ha a meglévő darabok **egy ismétlődő ciklusba** kapcsolódnak: mérés → jelentés → egy kis kísérlet → napló → újramérés → „mi változott”. Ma a ciklus minden lépése megvan, de a lépéseket a felhasználónak kell összekötnie.

| Út | Mi van | Mi hiányzik |
|---|---|---|
| „Mit csináljak ezzel az eredménnyel?” | Egységes eredménysablon: „Mit jelent / Mit nem jelent / Következő lépés”, gyakorlatajánló, `#why` magyarázat | Egy kiválasztható, időkerethez kötött kis kísérlet (pl. 14 nap), amely a naplóba és az újramérésbe fut; „ha–akkor” terv; mérés kontextusa (alvás, stresszes hét) |
| Gyakorlat → napló → újramérés → változás | Elemei külön-külön megvannak (F2) | Összekötő objektum: „kúra” skála + dátum + újramérési időpont + összevető kártya |
| Heti ritmus | `weekly()`, `#focus`, `#month`, check-in heti átlag az idősoron | Egyetlen „heti oldal” (mi történt, egy kérdés, következő heti kísérlet); ma négy helyen szétszórt |
| Szakemberrel megosztás (a felhasználó a terapeutánál) | `#reports` (maszkolható JSON/PDF), terapeutamód mint a *terapeuta* eszköze | „Szakembernek” sablon az ügyfél oldalán: kérdéseim, mérések és változás, kiválasztott naplórészek, krízisblokk, egy oldalon |
| Barátoknak megosztható kártya | `#card` (nyomtatható profilkártya) | Szűrt, adatvédelmes „rólam” kártya (csak általad kijelölt, nem érzékeny dimenziók), kép/nyomtatás; páros mód nélkül, egyirányú (lásd F8 és 6. nyitott kérdés) |
| Mentés-biztonság | Titkosítás, próbavisszaállítás, öt profil, nagy adatos teszt | Emlékeztető, utolsó mentés kijelzés, tartós tár, mobil megosztás-lap, helyreállítási próba ütemezés (F1) |
| Visszatekintés | `#timeline`, `#periods`, `#month` | Éves visszatekintés / „évkönyv” (TELJESSEG 2.7, nem készült el) |
| Elakadás, rossz nap | Krízisblokk (nem kapcsolható ki), `#training` (önbizalom-edzés) | Nyugtató eszköztár (légzés/földelés időzítő, offline); személyes „mi segít nekem” lista; a légzés csak szövegben szerepel [kód: grep] |

## 3. Tartalmi hézagok

### 3.1 Kérdőívek (`docs/KERDOIV-JAVASLAT.md` állapota)

A javaslatdokumentum 10.32-es, azóta elavult: a 20 jelölt közül négy már felvéve [mért: `catalog.mjs`, `CHANGELOG.md`]: **MSPSS** és **CSI-4** és **WIF/FIW** (10.34), **SCCS** (10.35). Az **FSCRS** a 10.35-ben kimaradt, mert a tételszöveg nem volt szabad forrásból ellenőrizhető. A fennmaradó jelöltek **licenc- és tételszöveg-állapota egyiknél sem ellenőrzött** (`KERDOIV-JAVASLAT` összesítés: licenc 0/20, tételszám az eredeti szövegből 0/20).

Javasolt következő tétel-csomag (a dokumentum saját sorrendje szerint, **felvétel előtt tulajdonosi engedély és jogosultság-ellenőrzés kell**):

| Jelölt | Hézag | Megjegyzés (dokumentumból) |
|---|---|---|
| PANAS | pozitív/negatív affektus | magyar pszichometriai vizsgálat található (PMID 21677320, a PubMed-cím szerint) |
| ERQ | érzelemszabályozási stratégiák (átértékelés, elfojtás) | rokon a DERS-szel, a pontszám nem hasonlítható; magyar ERQ nem találtam |
| FAS | testfunkciók megbecsülése | rokon a BAS-2-vel; kis tétel |
| AAQ-II + VQ | pszichológiai rugalmasság és értékek szerinti élés | AAQ-II pszichometriai vita jelzendő; licenc a kritikus pont |
| PSWQ, RRS-10, IUS-12 | aggódás, rumináció, bizonytalanságtűrés | a gondolati folyamatok hézaga; klinikai határérték csak ellenőrzött forrásból |
| ECR magyar tételváltozat (PMID 40197557) | a meglévő ECR-hez validált magyar tételek | jogosultság-ellenőrzéssel; a „helyi fordítás nem validált” jelzés kiválthatóvá válik |

Nem javasolt (dokumentum szerint is): PSQI (engedély és formátum), ISI (azonos konstruktum az SCI-vel), IRI, HSPS, FCS (később).

### 3.2 Témák, gyakorlatok, szószedet, olvasmányok

- **Fejezetek:** 256/256 megvan, **de 0 „kész”, 0 lektorált** [mért]. A legnagyobb tartalmi kockázat nem a hiány, hanem a lektorálatlanság; ezt csak ember oldhatja fel (nyitott kérdés 1).
- **Hosszú, nem fejezet jellegű anyagok** (eseteket, jeleneteket, esszéket tartalmazó adat, `cases8`, `scenes`, `essays10`): angolul/németül nincs lefordítva (0/956, 0/952), magyarul működik. A magyar tartalom nem hiányos.
- **Gyakorlatkészlet:** 20 műhelygyakorlat (`life.mjs`) + a fejezetek gyakorlatkártyái. Hiányzó témák [ötlet]: elalvás előtti leállás (külön alvásrutin-gyakorlat nincs a műhelyben [kód]), halogatás/indítás (10 perces indítás; a `szokasok` kérdőívek léteznek, gyakorlat kevésbé), nehéz beszélgetés előkészítése, döntéshozatal (értékek alapján).
- **Szószedet:** 413 szócikk, fejezeten belül tőalapú egyezéssel; hiány: „mit NEM jelent” oldalak és fogalomtérkép (TELJESSEG 1.6, nem készült el).
- **Olvasmánylista:** „184 forrás és gyakorlat” (felirat a kódban) és a `shelf50` könyvtár; a forrás-URL-ek az „onismeret” régi repóra mutatnak, a felületen külső link kerül kattintható formában [kód; a hivatkozás hálózati lekérést nem indít, csak navigáció]. Frissítés és ellenőrzés nem látható.
- **Krízis- és biztonsági tartalom:** a blokk mellett nincs személyes, helyi „biztonsági terv” (F12), és nincs rövid, forrásolt, módszermentes „mit tegyél, ha rossz éjszaka van” oldal.

## 4. Kimutatások és adatvizualizáció

Meglévő [kód/changelog]: idősor témánként azonos skálán, jegyzet- és gyakorlatjelzésekkel; check-in heti átlag; időszak-összevetés; hőtérkép; radar és sávos ábrák szöveges alternatívával; két mérés összevetése azonos konstruktumnál („közel azonos” 5%-os helyi küszöb); nyomtatható riport maszkolt módban; profilkártya; tartalmi kimutatás oldal.

Hézag:
- **Több mérés egyszerre** (3+ időpont kis ábrákban, ugyanazon skálán): az idősor ezt részben fedi; külön „mérés-térkép” nem kell.
- **Táblázatos export (CSV)** a saját elemzéshez (F5).
- **Változás-jelentés** az évre (F9).
- **PDF:** a böngésző nyomtatása működik; valódi PDF-generálás nincs (és nem is kell: nincs futásidejű függőség); a nyomtatás mobilon (iOS Safari, Android) **nem ellenőrzött** (`CHANGELOG` 10.20, 10.19).
- Megbízhatósági változásindex (RCI) és népességi percentilis **nem javasolt**: forrásolt normák és megbízhatósági adatok nélkül diagnózis-látszatot keltene (lásd 7. rész).

## 5. Hozzáférhetőség és nyelv

Mért: axe-core 4.14.1, 21 nézet × 5 téma-szélesség kombináció, 0 hiba (10.21, `tests/browser-axe-test.mjs`); a kontraszt-teszt (`tools/contrast-check.mjs`, `tests/contrast-test.mjs`) mindhárom témára fut, a legszűkebb tartalék 4,07:1 (aurora, sáv/üres sín) [mért].

Nem ellenőrzött, és nem is ellenőrizhető innen: valódi képernyőolvasó (VoiceOver, TalkBack, NVDA), valódi mobil és színvak felhasználó, papíros nyomtatás.

Javasolt (F3): szövegnagyítás és sorköz kapcsoló, `prefers-contrast: more`, `forced-colors` ellenőrzés, a 44 px-es célpontok és az 57ch-s olvasóoszlop mellett.

**Nyelv:** a felület 130/130 kulcsellenőrzéssel kész en és de nyelven; a kérdőívek tétel- és adatlapszövege mindkét nyelven 63/63 fájlban megvan (`content/i18n/en|de/tests`, beleértve a későbbi MSPSS, CSI, WFC, SCCS fájlt; a fordítások tartalmi minőségét nem ellenőriztem). Az eredményszöveg csak 16 kérdőívnél teljes en/de; a többinél a magyar szöveg a tartalék. A hosszú szövegek 42%-a fordított; a jelenetek és az esetek 0%.

Ajánlás: ne a darabszámot kövesd, hanem a használt eszközöket. Barátoknak való megmutatáshoz az a fontos, hogy a leggyakrabban nyitott 10–15 kérdőív eredményszövege teljes legyen (F11). A fordítások gépi támogatással készültek, anyanyelvi átnézés nincs (changelog több helyen).

## 6. Javaslatok (kártyák)

Közös kereteljárás minden javaslatra: új funkció **csak lusta modulként** (`src/features/` vagy `src/ui/`, dinamikus import a `use-views.mjs` vagy a `globalThis.psycheUse` mintájára); a modul bekerül a `bundle.mjs` és az `sw.js` listájába; új hash-nézet a `tests/lib-routes.mjs`-be; új szöveg hu + en + de (`i18n-check --strict` 130/130); az `app.mjs` **nem nőhet** (tartalék 310 bájt). Az induló gzip keretet (520 KB, `main` ~511 KB, tartalék ~9 KB) lusta betöltéssel kell megőrizni; ahol ez a javaslat nem érinti, „keret: nincs hatás”.

### Első hullám (gyors nyerők: S)

**F1 – Mentés-biztonság: utolsó mentés, emlékeztető, tartós tár**  
- Cél és érték: az egyetlen valódi adatvesztési kockázat csökkentése (böngészőtisztítás, eszközcsere).  
- Megvalósítás: eszközszintű localStorage kulcs az utolsó exportról (nem mentésformátum, mint a `psyche-intro`); új emlékeztető-fajta a `reminders.mjs`-ben („X napja nem mentettél”); a Beállításokban kijelzés; `navigator.storage.persist()` kérés a mentés gombnál; mobilon `navigator.share({files})`, ha támogatott. Érintett: `src/features/settings.mjs`, `src/features/reminders.mjs`.  
- Méret: S. Keret: a két érintett modul már külön fájl; `app.mjs` nem nő.  
- Kockázat: a `custom-2` emlékeztető-kapcsolók tömbje 3 → 4 elemre nő, a régi kiadás ezt hogyan kezeli, nem ellenőrzött; ha elkerülhető, ne vegyél fel új mentéskulcsot, a kapcsolót is eszközszinten tárold.  
- Teszt: új Node-egységteszt az emlékeztető-szabályra (idő mock), `browser-use-test` mintára böngészős teszt; régi mentés betöltése változatlan (`old-save-migration-test`).

**F2 – Számok és verziók egységesítése**  
- Cél és érték: bizalom és karbantarthatóság; ma a 59/62/63, 10.2/10.3, 411/413 keveredik.  
- Megvalósítás: a beégetett „/ 63”, „62 kérdőív”, „411 bejegyzés”, „PSYCHE 10.2/10.3” feliratokat egy forrásból (katalógus hossza, verziófájl) olvasni; `AGENTS.md`, `README.md`, `MASTER-PROMPT.md` számai frissítése (külön jóváhagyással, mert az AGENTS.md ügynöki szabály).  
- Méret: S. Keret: az `app.mjs` bájtban nőhet (`${ids.length}` hosszabb a „63”-nál), ezért a változtatást a modulokba vagy rövid segédbe kell tenni.  
- Kockázat: alacsony; a generált fájlokat (`stamp-sw`, `build-index`) újra kell futtatni.  
- Teszt: új egyszerű konzisztenciateszt (a felületi számok a katalógusból).

**F3 – Olvashatóság: betűméret, sorköz, nagy kontraszt**  
- Cél és érték: a hosszú fejezetek olvasása és a gyengébb látás; egyszemélyes használatnál is sokat számít.  
- Megvalósítás: eszközszintű beállítás (localStorage), CSS-változók a `styles/tokens.css`-ben; `prefers-contrast: more` és `forced-colors` ágak a témákban; a Beállításokban három gomb. Érintett: `style.css`, `styles/tokens.css`, `src/features/settings.mjs`.  
- Méret: S–M. Keret: a CSS gzip-hatása kicsi [becslés]; mérni kell.  
- Kockázat: a kontrasztszámítás és az axe-teszt új állapotokra bővítendő; a nagyítás törheti az 57ch-s oszlopot.  
- Teszt: `tests/browser-axe-test.mjs` és `contrast-test` bővítése; 390 px-es törésvizsgálat.

**F4 – PWA-frissítésértesítő**  
- Cél és érték: a felhasználó tudja, hogy új verzió érhető el; ne ragadjon régi állapotban.  
- Megvalósítás: `sw.js` új verzió esetén üzenet; egy sornyi, eltüntethető sáv; semmi kényszerű újratöltés.  
- Méret: S. Keret: a bekötés kicsi; ha az `app.mjs` nem fér, kis külön modul.  
- Kockázat: szerkesztés közben ne töltse újra az oldalt (adatvesztés).  
- Teszt: `tests/browser-offline-test.mjs` kiterjesztése (két verzió).

**F5 – Táblázatos adatkivitel (CSV) a saját elemzéshez**  
- Cél és érték: a mérések és a check-in saját táblázatban elemezhetők; nincs szolgáltatás-függés.  
- Megvalósítás: lusta modul, egy gomb a Riportközpontban; oszlopok: dátum, kérdőív, skála, érték, pontozási verzió; naplószöveg nem kerül bele; képletinjekció elleni előtag (`=`, `+`, `-`, `@`).  
- Méret: S. Keret: lusta, nincs hatás az indulásra.  
- Kockázat: a letöltött fájl titkosítatlan; a felületi figyelmeztetés mint a JSON-riportnál.  
- Teszt: Node-teszt a képletinjekcióra és UTF-8 kimenetre; `escape-fuzz` mintájú.

**F6 – Belépők összevonása („Fejlődés” és „Továbbiak” rendezése)**  
- Cél és érték: kevesebb, jobban elnevezett belépő; a 15 és 12 soros lista helyett 5–6 csoport, ütköző nevek (Könyvtár, Tudástár, Utak, Idővonal) feloldása.  
- Megvalósítás: csak a `more()` és `progressPage()` listák és címek; útvonalak maradnak (régi hash-ek működnek, AGENTS szabály).  
- Méret: S. Keret: az `app.mjs`-ben szöveg átszervezés, bájtban nem nőhet; ha nőne, a két lista külön modulba mozog.  
- Kockázat: a tesztek szövegre illesztenek (browser-routes); a változtatás javítja őket is.  
- Teszt: `browser-routes-test`, `browser-axe-test`, új „minden nézet elérhető a menüből 2 kattintással” teszt.

### Második hullám (közepes: M)

**F7 – Skálához kötött 14 napos gyakorlókör (kísérlet) automatikus újraméréssel**  
- Cél és érték: a ciklus lezárása; a felhasználó látja, volt-e változás ugyanazon a skálán, és mit csinált közben.  
- Megvalósítás: új objektum „kúra” = skála + 7/14/30 nap + napi gyakorlat a fejezetből (`result-extras.rankScales`, a fejezet gyakorlatai) + újramérési dátum; vége: két mérés összevetése a meglévő „Mi változott?” logikával (azonos konstruktum, azonos pontozási verzió). Tárolás: a `log` objektumban új kulcs (opcionális); a meglévő `#program`/`#practice` nézetek összevonásának első lépése. Érintett: `src/features/` új lusta modul, `reminders.mjs`, `series.mjs`.  
- Méret: M–L. Keret: lusta modul; az `app.mjs` csak a hash-bekötést kapja (tartalék: 310 bájt, ez szűk).  
- Kockázat: **mentésformátum**: új opcionális `log` kulcs, a régi kiadás elutasíthatja (mint a `checkin-…` esetében, `CHANGELOG` 10.19); ezt jelezni kell. Szakmai: egy mérés egy kúra után nem bizonyítja a kúra hatását; a szöveg ezt kimondja.  
- Teszt: Node-teszt a dátum- és összevethetőségi szabályokra; böngészős teszt a teljes körre; régi mentés betöltése.

**F8 – „Rólam” kártya barátoknak (egyirányú, szűrt)**  
- Cél és érték: ha barátnak mutatod, ne a teljes profilt kelljen; te döntöd el, mi szerepel.  
- Megvalósítás: a meglévő `#card` kibővítése: kijelölhető dimenziók (alapból csak leíró, nem érzékeny: Big Five, VIA-erősségek, szeretetnyelvek, kötődési stílus szöveggel), szerkeszthető egy-két mondat; kimenet: nyomtatás/PDF és kép (canvas → PNG, lokálisan). Kizárt: szűrő- és érzékeny kérdőívek (a `start-why-test` már őrzi a kizárási listát; ugyanazt kell használni), krízisjelzés, jegyzetek, nyers pontszám alapból (ezt a felhasználó kapcsolhatja).  
- Méret: M. Keret: lusta modul; a canvas-export nem hoz függőséget.  
- Kockázat: adatvédelem (a kártya elhagyja az eszközt: figyelmeztetés kell); **a „páros mód elvetve” döntés** miatt ez csak egyirányú megosztás, összevetés nélkül (nyitott kérdés 6); a pontszám félreértése barátoknál.  
- Teszt: Node-teszt, hogy kizárt kérdőív vagy jegyzet nem kerülhet a kimenetbe; `escape-fuzz` a szerkeszthető szövegre; böngészős kontrasztteszt a kártyán.

**F9 – Éves visszatekintés („évkönyv”) nyomtatható formában**  
- Cél és érték: évente egy alkalom, amikor a saját adatból összeáll a változás története; motivál és reflektál.  
- Megvalósítás: a `reportBook` sablonjára épülő lusta nézet: év méréseinek összevetése azonos skálán, check-in átlagok, gyakorlat- és naplónapok száma (pont és szint nélkül), kiválasztott jegyzetek (opt-in), egy záró kérdés. Érintett: `src/features/report-book.mjs`, `series.mjs`.  
- Méret: M. Keret: lusta.  
- Kockázat: kevés adatnál üres vagy félrevezető; üres állapot kell (`states.mjs`).  
- Teszt: fiktív teljes év (a `tests/lib-routes.mjs` seed mintájára), üres év, escape.

**F10 – „Szakembernek” összefoglaló az ügyfél oldalán**  
- Cél és érték: a pszichológusnál/orvosnál használható, egy oldalas, a felhasználó által összeállított anyag.  
- Megvalósítás: a terapeutamód ügyfélváltozatának (`therapist-report.mjs`) logikája a rendes profilra: kijelölt mérések és változás, „kérdéseim” szabad szöveg, opcionálisan kiválasztott naplórészletek, krízisblokk a nyomtatásban (már van a riportban). Nem terapeutamód, nem titkosított tároló; titkosított exportja a meglévő mentésnek.  
- Méret: M. Keret: lusta; a modul a `report-book`-kal közös részeket használja.  
- Kockázat: diagnózis-látszat (a szöveg ne értelmezzen, csak közöljön, és jelezze: önkitöltős, nem validált fordítás); érzékeny adat nyomtatásban.  
- Teszt: a meglévő riport- és krízismátrix-tesztek kiterjesztése (`crisis-matrix-test`).

**F11 – Eredményszövegek en/de a leggyakoribb kérdőívekre**  
- Cél és érték: barátoknak való megmutatás idegen nyelven; ma 16/63 teljes.  
- Megvalósítás: `tools/i18n-harvest-results.mjs` kimenete szerint a hiányzó szövegek kérdőívenként (a `audit/i18n-results.json` mutatja); a tulajdonos választ 10–15 kérdőívet. Csak tartalmi munka, kódváltozás nélkül.  
- Méret: M (tartalom). Keret: a `content/i18n` adat lusta/nem induló.  
- Kockázat: gépi fordítás, nem validált; a krízisblokk szövege kétnyelvű (10.25) marad.  
- Teszt: `tools/i18n-check.mjs --strict`, `tests/result-i18n-test.mjs`, `browser-result-i18n-test`.

**F12 – Nyugtató eszköztár és személyes biztonsági terv**  
- Cél és érték: rossz estére helyi, offline eszköz (légzés- és földelő gyakorlat időzítővel, „mi segít nekem” lista, saját támogató személyek és számok), a krízisblokk mellett, nem helyette.  
- Megvalósítás: lusta nézet, a krízisblokk szövege és számai (116-123, 112) változatlanok; a biztonsági terv sablon egy publikált forrásra épüljön (pl. Stanley és Brown típusú terv: **a forrást a repó `sources.json`-jába felvétel előtt ellenőrizni kell**, mert innen nem ellenőriztem [becslés]). A terv csak megküzdési lépéseket, kapcsolatokat és biztonságos környezeti lépéseket kérdez; módszert soha nem tartalmaz.  
- Méret: M. Keret: lusta.  
- Kockázat: nagy: kényes terület, az eszköz nem kapcsolódhat diagnózishoz vagy kockázatbecsléshez; **szakmai átnézés kell kiadás előtt** (nyitott kérdés 3).  
- Teszt: a `crisis-matrix-test` mintájára: módszerleírás-tilalom, a blokk nem kapcsolható ki, en/de.

**F13 – Új kérdőívek (PANAS, ERQ, FAS, majd AAQ-II/VQ és gondolati folyamatok)**  
- Cél és érték: a `KERDOIV-JAVASLAT` hézagai (érzelmi állapot, érzelemszabályozási stratégia, testfunkció-megbecsülés).  
- Megvalósítás: egy kérdőív = egy kiadás (mint a 10.35 SCCS): adatlap, tételek, pontozás, fejezet en/de, forrás, aranyteszt.  
- Méret: M kérdőívenként (kis tételszámnál S–M). Keret: a kérdőívek lusta csomagok (`ensureTest`).  
- Kockázat: **licenc és tételszöveg ellenőrizetlen mind**; a „szabad forrás” akadályozta az FSCRS-t; a pontszámot nem szabad összevetni a meglévő rokon eszközökkel.  
- Teszt: `scoring-golden-test`, `check.mjs`, saját `tests/<kérdőív>-test.mjs` (mint `sccs-test`).

### Harmadik hullám (nagy: L, vagy külső feltétel)

**F14 – Szakmai átnézés és „kész” státusz folyamat**  
- Cél és érték: a 256 fejezet jelenleg 0 „kész”; a platform legnagyobb hitelességi hézaga.  
- Megvalósítás: átnézési lista és kényes fejezetek előre (DES, PHQ-9, AUDIT, szexuális témák, Gottman erőszakjelzések); a `content/tiers.json` `review` mezője; a kapu a `content-audit.mjs`-ben már megvan.  
- Méret: L (emberi munka). Keret: nincs hatás.  
- Kockázat: külső szakember kell; a „szakpszichológus” jelölés csak valós átnézés után állítható.  
- Teszt: `content-audit-test`, `content-lint-test`.

**F15 – A-szintű mélyítés a használt B fejezetekre**  
- Cél és érték: a legtöbbet olvasott B-szintű fejezetek (Big Five alskálák, kötődés, VIA) A-szintre (3000+ szó).  
- Megvalósítás: tartalomkiadások a minőségkapu szerint (forrás, rétegek, <10% közös szöveg).  
- Méret: L. Keret: a fejezetcsomagok lusták, de a `ch-*` csomagok nőnek (offline cache is).  
- Kockázat: ügynöki szövegminőség, ismétlődő nyitások; anyanyelvi mintavétel kell.  
- Teszt: `content-audit`, `build-index`, `lazy-chapters-test`.

**F16 – Szabályalapú elemzés bővítése (helyi „miért” magyarázók)**  
- Cél és érték: a `#why` mintájára több helyi, ellenőrizhető magyarázat („miért jár együtt X és Y a profilomban”), nyelvi modell nélkül.  
- Megvalósítás: a fejezetek `related` mezőire és a tesztközi szabályokra (25 szabály, 107 teszpár, `v4-test`) épít; új lusta modul.  
- Méret: L. Keret: lusta.  
- Kockázat: ok-okozat látszata; a szabályszöveg csak „együtt szokott”, „lehetséges magyarázat” fogalmazás.  
- Teszt: `start-why-test` mintájú; szabályonként forrás.

## 7. Out of the box ötletek (legfeljebb 15, mind [ötlet])

A jelölt ötletek mind csak felhasználói értéket és kockázatot jelzik; mindhez külön jóváhagyás kell.

1. **Jóslat és eredmény** (S–M): mérés előtt megtippeled a pontszámod sávját, utána látod az eltérést (metakognitív kalibráció). Kockázat: alacsony; a tipp nem kerül az eredménybe.
2. **Levél a jövőbeli énnek** (S): helyben tárolt, megadott dátum után nyílik az app megnyitásakor; nincs értesítés.
3. **Mérés kontextusa** (S): három gyors címke a mérés után (kialvatlan, stresszes hét, jó hét), amely az idősoron megjelenik; segít értelmezni a változást.
4. **„Ha–akkor” terv a gyakorlathoz** (S): a fejezet gyakorlatához egy mondat („ha X, akkor Y”); a forrásellenőrzés után a hatás állítás nélkül.
5. **Visszatérő témák a naplóban** (M): helyi szógyakoriság és szinonim-csoportok (nem „elemzés”), ékezet-független; kockázat: túlértelmezés, ezért csak számolás és idézet.
6. **Séma- és módcímke a naplóhoz 0–10 intenzitással** (M): a `MASTER-PROMPT` 2/B táblázata szerint tervezett, a naplóban nincs [kód]; a YSQ/SMI fejezetekhez kapcsolva.
7. **Heti olvasmány** (S): a haladás alapján egy 10 perces fejezetszakasz a hétre; nincs sorozat vagy pontszám.
8. **Értékek-iránytű** (M): a PVQ/VQ/MLQ eredményeihez egy heti akció és egy értékekkel összefüggő visszajelző kérdés.
9. **Beszélgetés-előkészítő** (S–M): egy nehéz beszélgetéshez (partner, munka) kérdéssor a meglévő kapcsolati fejezetekből; páros mód és másik fél adata nélkül.
10. **Éves/negyedéves „mi maradt ugyanaz”** (S): a változás mellett a stabil dimenziók felsorolása, hogy ne csak a változás látsszon.
11. **Mentés-ellenőrző ritmus** (S): havonta egy „próbavisszaállítás” emlékeztető, a meglévő `dryRestore` gombbal.
12. **Szakembernek „kérdéseim a következő alkalomra”** (S): egy jegyzettípus, amely az F10 összefoglalóba beemelhető.
13. **Offline „egy gondolat” nyitáskor** (S): forrással ellátott rövid idézet a fejezetekből, értesítés nélkül (a TELJESSEG-TERV „napi gondolat”).
14. **Tudástár „mi nem” oldalak** (M tartalom): a gyakori félreértések (pl. „a magas pontszám diagnózis”, „a séma sorsszerű”) fogalmanként.
15. **Fordítási jelölő** (S): az en/de szövegnél látható jelzés, hogy az adott szöveg gépi támogatású és nem validált (a hiányzó szöveg magyar tartalékára már van).

## 8. Amit nem érdemes beépíteni

| Ötlet | Miért nem |
|---|---|
| Diagnosztikai címkék, „valószínű zavar”, kockázati pontszám, DES-II vagy más küszöb forrás nélkül | Diagnózis-látszat; a szabály: klinikai határérték csak publikált forrásból, „nem validált” jelzéssel. |
| Különböző eszközök pontszámának összevetése, közös „összpontszám”, „önismereti index” | Különböző konstruktum; félrevezet. |
| Népességi percentilis, életkori/nemi norma, RCI változásindex forrásolt normák nélkül | Nincs ellenőrzött adat, látszólagos pontosság. |
| Pontok, sorozatok (streak), szintek, jelvények, ranglista | A `Haladás` oldal szándékosan mentes ettől [kód: 10.40]; a streak kényszert és bűntudatot kelt; a naplózás nem versenyszám. |
| Beépített nyelvi modell, csevegőbot, „AI-terapeuta” | Hálózat és adattovábbítás; ellenőrizhetetlen tartalom; a szabály: nincs hálózati adattovábbítás. |
| Felhő-szinkron, fiók, külső mentés, megosztási link vagy QR szerveren | Szerver nincs, adatvédelem; a helyi fájl és a titkosított export elég. |
| Push-értesítés, külső emlékeztető | Szerver nélkül nem megbízható; az oldalon belüli emlékeztető szándékosan maradt. |
| Analitika, hibajelentés külső szolgáltatóval | Tilos. |
| Páros összevetés két ember adatából | A tulajdonos döntése szerint elvetve (`TELJESSEG-TERV` döntések); a meglévő `duo`/`partners` nézetek sorsa a 6. nyitott kérdés. |
| Önsértésre vonatkozó tartalom módszerrel, vagy „kockázatbecslő” kérdéssor | A szabály: módszert soha ne írj; a krízisblokk nem kapcsolható ki. |
| Típuscímkék (MBTI-szerű végleges „te ilyen vagy”), horoszkóp jellegű tartalom | A meglévő típus-eszközöknél (Fisher, Kolbe, Négy tendencia) a szöveg feltételes marad; több ilyet ne vezess be. |
| Viselhető eszköz, kamera- vagy hangalapú érzelemfelismerés | Adatvédelem, érvényességi bizonyíték nélkül. |

## 9. Rangsorolt útiterv

**Első hullám (gyors nyerők, S, 1–2 kiadás).** Mindegyik kis kockázatú, nem érinti a pontozást.
1. F2 – számok és verziók egységesítése
2. F1 – mentés-biztonság
3. F6 – belépők rendezése
4. F3 – olvashatóság
5. F4 – frissítésértesítő
6. F5 – CSV

**Második hullám (közepes, M, tulajdonosi döntéssel).**
7. F7 – skálához kötött kúra (a ciklus lezárása; ez adja a legtöbb új használati értéket)
8. F10 – „Szakembernek” összefoglaló
9. F8 – „Rólam” kártya
10. F9 – éves visszatekintés
11. F11 – eredményszövegek en/de a használt kérdőívekre
12. F12 – nyugtató eszköztár és biztonsági terv (szakmai átnézéssel)
13. F13 – új kérdőívek, egyenként (PANAS, ERQ, FAS először)

**Harmadik hullám (nagy, külső feltétel).**
14. F14 – szakmai átnézés és „kész” státusz
15. F15 – A-szintű mélyítés
16. F16 – helyi magyarázók bővítése
17. Az ötletlista (7. rész) elemei igény szerint

Indoklás: az első hullám azt védi, ami már megvan (adat, bizalom, olvashatóság); a második hullám a legnagyobb funkcionális hiányt (a ciklus lezárása) és a megosztási igényeket célozza; a harmadik a hitelességet (lektorálás) és a tartalmi mélységet.

## 10. Nyitott kérdések a tulajdonosnak (legfeljebb 8)

1. **Lektorálás:** van-e (vagy lesz-e) pszichológus, aki átnézi a kényes fejezeteket (DES, PHQ-9, AUDIT, szexuális témák)? Ettől függ az F12 és az F14.
2. **Használók köre:** csak te használod, vagy barátoknak is odaadod az appot (saját eszközükre)? Ettől függ a szükséges adatkezelési tájékoztató, és hogy az F8/F10/F11 mennyire sürgős.
3. **Biztonsági terv és nyugtató eszköztár:** kéred-e (F12), tudva, hogy kényes terület és szakmai átnézés kell hozzá?
4. **Melyik tíz-tizenöt kérdőívhez kell teljes en/de eredményszöveg?** Vagy a magyar elég, és az en/de csak a felület?
5. **Új kérdőívek:** engedélyezed-e a PANAS, ERQ, FAS sorrendet, és vállalod-e a licenc kézi ellenőrzését (böngészőből, nem innen)?
6. **Páros nézetek:** a `duo` és `partners` nézetek maradjanak, legyenek egyszerűsítve, vagy távolítsuk el, mert a páros módot elvetettük? (A „Rólam kártya” csak egyirányú megosztás lenne.)
7. **Terapeutamód:** használod-e ténylegesen? Ha nem, érdemes lehet a belépőit a háttérbe vinni (a „Továbbiak” oldalon).
8. **Mentési ritmus:** mennyire legyen erőteljes az emlékeztető (heti, havi), és megfelel-e az eszközödön a fájlmentés (mobil megosztás-lap vs. letöltött fájl)?

## 11. Nem ellenőrzött

- Valódi mobil (iOS Safari, Android Chrome), képernyőolvasó, nyomtatás papíron, színvak felhasználó.
- A `main` induló gzip-mérete (511 KB) a feladatleírásból származik; ezt a dokumentum nem mérte újra.
- A kérdőív-javaslatok licenc-, tételszám- és magyar validációs állapota (a `KERDOIV-JAVASLAT` szerint is nem ellenőrzött).
- Az új kérdőívek (MSPSS, CSI-4, WIF/FIW, SCCS) en/de eredményszövegeinek teljessége (a tételszöveg-fájlok megvannak).
- A „411 bejegyzés” felirat és a 413 szócikk viszonya.
- A becsült méretek (S/M/L) és a CSS-gzip hatás becslés.
- A javasolt hatások (pl. kúra, emlékeztető) felhasználói értéke: nem mért, nincs használati adat és nem is lehet (nincs analitika).
