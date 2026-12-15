# PSYCHE – fejlesztési terv (javaslat, 10.17-től)

Ez javaslat, nem kész ígéret. A számok a 10.16-os ágon mért állapotból jönnek (`audit/content.json`). Minden tétel mellett ott a kockázat és az, hogy mit nem tudok magam ellenőrizni.

## 0. Hol tartunk
- 248/248 skálához van fejezet (szint-minimumot mind teljesíti), 666 forrás, mind PubMed-egyezéssel ellenőrzött.
- Nincs „kész” státuszú fejezet. A „kész” kapuja: 15 szakasz, közös szöveg < 10%, ellenőrzött források. A közös szöveg ma 63 fejezetnél ≥ 10%.
- Egyetlen fejezetet sem nézett át szakember (`reviewed: 0`).
- Eredménynézet: ysq/Big Five/kötődés kártyák, sparkline-ok, kiemelések, kapcsolati háló.

## 1. Tartalom (a prioritás első helye)
| # | Tétel | Miért | Kockázat |
|---|---|---|---|
| T1 | A 63 fejezet közös szövegének 10% alá vitele | a „kész” kapu feltétele | közepes, sok kézi átírás |
| T2 | Szakmai átnézés a kényes fejezetekre: DES, PHQ-9, AUDIT, szexuális témák, Gottman-erőszakjelzések | biztonság és hitelesség | nem tőlem függ, szakember kell |
| T3 | Nyelvi átnézés a 176 új fejezetre: ismétlődő nyitómondatok, AI-sablonok, tegező hang | olvasói minőség | alacsony |
| T4 | A-szint mélyítés: Big Five, kötődés, sématerápia fő fejezetei 3000+ szóra | első prioritás | közepes |
| T5 | „Validált skála” fejlécek felülvizsgálata (MLQ, MAAS, UWES, PVQ, BPNS) | ellentmond a fejezetek „magyar validáció nem találtam” mondatának | alacsony |
| T6 | Tudástár bővítése: fogalmak, módszerek, „mi nem” oldalak | mélység | közepes |
| T7 | Szószedet és keresés a fejezetekben | használhatóság | alacsony |
| T8 | Útvonalak: „hol kezdjem” 5–6 témára (szorongás, kapcsolat, munka, alvás, önbecsülés, értékek) | a 248 skála áttekinthetetlen | alacsony |

## 2. Új lehetőségek (funkció)
| # | Tétel | Leírás |
|---|---|---|
| F1 | Heti ismétlési emlékeztető | naplóhoz, tervhez, havi felméréshez; helyi értesítés vagy csak oldalon belüli jelzés |
| F2 | Két időpont összevetése | csak azonos konstruktumnál, a pontozási verzióval együtt |
| F3 | Eredményből gyakorlatajánló | a legerősebb jelzéshez egy konkrét gyakorlat a fejezetből |
| F4 | Pontozási verzió a mentésben | migrációval és régi mentéses teszttel |
| F5 | Tartalom-hash alapú gyorsítótár | az `sw.js` ne kézi cache-névvel éljen |
| F6 | `app.mjs` szétbontása | karbantarthatóság; viselkedés nem változhat |
| F7 | Valódi PDF-export | nyomtatható összefoglaló, helyben generálva |
| F8 | Terapeutamód: titkosított feladatkiadás és visszaadott fájl | az ügyfél kitölt, a visszaadott fájl titkosított |
| F9 | Próbavisszaállítás gomb | a mentés ellenőrzése adatvesztés nélkül |
| F10 | Offline keresés | a tudástárban és fejezetekben, szerver nélkül |

## 3. Dizájn és vizuál
1. Eredményoldal: „összkép” sor a három legfontosabb jelzéssel, részletek alatta.
2. Fejezetolvasó: három fül (Megértés / Életben / Gyakorlás) a 15 szakasz helyett, haladásjelzővel.
3. Gyakorlatkártyák: pipálható, időtartammal.
4. Esetek: beszélgetésbuborék a párbeszédblokkhoz.
5. Rétegcímkék ([kutatás], [modell], [magyarázat], [példa], [kérdés]) kis jelvényként, nem csak színnel.
6. Nagyobb ábrák: teljes szélesség, koppintásra nagyítás.
7. Sötét téma és színtévesztés: a diagramszínek mintázattal vagy alakkal kiegészítve.
8. Első indulás: egyetlen javasolt kérdőív, egy mondat az adatkezelésről.
9. Krízisblokk: egységes, nyugodt stílus, mindenhol azonos helyen.

## 4. Kimutatások és ábrák
- Személyes „profilkártya”: 5–6 fő dimenzió radar + lollipop, nyomtatható.
- Idősor-nézet: témánként, azonos skálán, jegyzetekkel (mi történt azon a héten).
- Kapcsolódó fejezetek hálója: már van; a skálák közötti „mi függ mivel” nézet bővíthető.
- Tartalmi kimutatás oldal: szószám, szint, forrásszám, ellenőrzés dátuma (nyilvános átláthatóság).

## 5. Minőség és üzemeltetés
- axe és Lighthouse CI-ben (hálózat nélküli futtatással).
- Valódi mobilos kipróbálás: iOS Safari, Android Chrome. Ezt én nem tudom elvégezni, eszköz kell hozzá.
- Képernyőolvasós végigjárás (NVDA/VoiceOver). Szintén emberi lépés.
- Merge utáni éles ellenőrzés automatizálása.
- Hosszú tesztek párhuzamosítása a CI-ben.
- A régi hash-útvonalak regressziós tesztje.
- Tartalmi változásnapló fejezetenként.
- Hibabejelentés: előre kitöltött GitHub-issue link, adatküldés nélkül.

## 6. Javasolt sorrend
1. **10.16** (ez a PR): eredményvizualizáció + 248 fejezet.
2. **10.17 Minőségkapu**: T1, T5, T3 első fele, F4 pontozási verzió.
3. **10.18 Olvasó**: fülek, gyakorlatkártyák, haladásjelző, rétegcímkék.
4. **10.19 Eredmény és idősor**: összkép sor, F2, F3, profilkártya.
5. **10.20 Terapeutamód + PDF**: F8, F7, F9.
6. **10.21 Technika**: F5, F6, F10, axe/Lighthouse.
7. Folyamatosan: T2 (szakmai átnézés), T4 (A-szint mélyítés).

## 7. Nyitott kérdések
1. Van-e szakember (pszichológus), aki átnézné a kényes fejezeteket? Ettől függ, kerülhet-e valaha `review: szakpszichológus` jelölés.
2. Nyilvános, mindenkinek szóló oldal marad, vagy főleg saját használat? Ez dönt a hibabejelentésről és a nyilvános kimutatásról.
3. Fontos-e a terapeutamód a következő hónapokban, vagy a tartalom és az olvasó élmény az első?
4. Készülhet-e külső, hálózatot használó funkció (például online szinkron)? Jelenleg nem, mert nincs adattovábbítás.
5. Mekkora legyen az olvasási tempó: kevés, nagyon mély fejezet, vagy tovább szélesítsünk?

## Nagy ütemterv a 10.22 után (dizájn, UX, kód, adatréteg, minőség, tartalom)

| Terület | Tartalom |
|---|---|
| Dizájn / UI | Egységes tokenrendszer (tér, mozgás, árnyék, sarok); három téma finomítása; eredménytábla-sablonok minden skálatípusra; ábrakönyvtár (radar, idősor, kapcsolati térkép); üres és hibaállapotok; mikroanimáció `prefers-reduced-motion` mellett |
| UX | Első indulás 3 lépésben; „mai ajánlott” kártya; folyamatos olvasás szakaszok között; kevesebb kattintás az eredményig; egykezes mobilhasználat |
| Frontend / kód | Lusta betöltés kérdőívenként és fejezetenként (a `chapters.mjs` 5,5 MB); az `app.mjs` szétbontása `src/features` modulokra; közös komponensek a `src/ui`-ban; kisebb bundle |
| Adatréteg (nincs szerver) | Verziózott séma és migráció régi mentéssel futó teszttel; nagy adat mentés-tesztje; titkosítás és kulcsszármaztatás felülvizsgálata; IndexedDB-re áttérés csak előzetes kérdés után (visszafelé nem kompatibilis) |
| Minőség | axe és Lighthouse a CI-ben; valódi eszközös tesztpad; kiadásonkénti tartalmi trend |
| Tartalom | Szakmai átnézés után a „kész” kapu fokozatos megnyitása, az érzékeny fejezetekkel kezdve; tudástár bővítése |

Sorrend: 10.18 Olvasó, 10.19 Eredmény és idősor, 10.20 Terapeutamód és mentés, 10.21 Technika, majd a fenti blokkok.
