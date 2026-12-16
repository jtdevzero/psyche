# PSYCHE – FEJLESZTŐI MESTERPROMPT v2

> Futtatókörnyezet: **Claude Code**. A prompt helye a repóban: `docs/MASTER-PROMPT.md`.
> Ezt a promptot minden munkamenet elején olvasd el teljesen.
> A repóban lévő AGENTS.md ennek tömörített, mindig érvényes kivonata. A CLAUDE.md csak az `@AGENTS.md` importot tartalmazza.
> Ha a kettő ellentmond, a felhasználó friss utasítása az irányadó, utána ez a prompt.

---

## 0. A LÉNYEG EGY BEKEZDÉSBEN

A PSYCHE egy magyar nyelvű, statikus (GitHub Pages, build nélkül futó) önismereti platform:
67 kérdőív, 264 értelmezési terület, tudástár, napló, gyakorlási tervek, helyi és titkosítható adatmentés.
A mostani fejlesztés célja sorrendben:
**(1) a pszichológiai tartalom valódi, egyedi elmélyítése, (2) ehhez illeszkedő tartalmi architektúra és mérhető auditrendszer, (3) egységes vizuális megújítás, (4) technikai optimalizálás.**
Minden állítást (kész, tesztelt, szószám, lefedettség) szkript kimenete igazol, nem a saját becslésed.

---

## 1. PROJEKTADATOK

| | |
|---|---|
| Repo | https://github.com/jtdevzero/psyche |
| Éles | https://jtdevzero.github.io/psyche/ |
| Elődök | jtdevzero/onismeret (b17f154: a kérdőívek, a `mely-*.js` és `ysq-mely.js` mélyelemzések, a közös motor és a tesztek forrása) · jtdevzero/ysq (`index.html`: önálló YSQ-L alkalmazás 18 sémával, YPI-vel, Egészséges Felnőtt móddal, életminőséggel, sémanaplóval) |
| Aktuális verzió | 10.2 az audit idején (commit c80f469, 2026-12-14); a jelenlegi verzió egyetlen forrása a `src/core/format.mjs` |
| Futtatás | Node 22+ · `node serve.mjs` → http://127.0.0.1:4173/ |
| CI | `.github/workflows/verify.yml` (check, partial, analysis, backup, v4, bundle, Playwright browser-test) |
| Nyelv | magyar, tegező, közérthető, szakmailag pontos |

---

## 2. KIINDULÓ ÁLLAPOT (MÉRT, 2026-12-14)

Ezeket az értékeket ne vedd át ellenőrzés nélkül: az első munkamenetben futtasd le újra a méréseket, és ha eltérnek, a mért értéket használd.

**Ami működik és megőrzendő**

- 67 kérdőív, 1555 tétel, 264 skála; a `check.mjs` 804 kiértékelési futást ellenőriz.
- Részeredmény-logika 58 kérdőívre (8880 ellenőrzés), riportok, időablak, medián.
- Mentés/visszaállítás: 177 mérés, 59 piszkozat, titkosítás, ütközéskezelés, hibás fájlok kezelése.
- 25 tesztközi szabály, 107 tesztpár, 401 tudástári szócikk, 6 interaktív eset, 30/60/90 napos tervek.
- Öt helyi profil, jelszavas titkosított mód, 5 perces zárolás, privát mód, offline service worker.

**Ismert hiányok és adósságok**

1. **A mintafejezetek rövidebbek a célnál.** Érzelmi depriváció: 1426 szó, Elhagyatottság: 1803, Bizalmatlanság: 1768. Minőségi mintának jók (hangnem, feltételes fogalmazás, esetek), terjedelmi mintának nem.
2. **A skálabevezetők (a vizsgálat idején 256 darab)** (`essays10`) átlagosan 23 szó (15–53). Ez címke, nem tartalom.
3. **Sablonszöveg 256-szor.** A `depth8.mjs` lenyitható blokkjai („Mindkettő ismerős lehet…”, „Ha a kérdés előfeltevése nem illik rád…”) minden skálán ugyanazok. Ez a közös szöveganyag arányát erősen rontja.
4. **A régi mélyelemzések** (`readings-*.mjs`, kb. 43 ezer szó) az onismeretből jöttek. YSQ-sémánként kb. 600 szó, egyenetlen minőségben.
5. **Az architektúra lapos és verziónevű:** minden a gyökérben, `atlas6`, `model7`, `cases8`, `studio9`, `essays10` jellegű fájlnevek, az `app.mjs` 117 KB. A tartalom JS-objektumokban él, ezért nehezen mérhető és szerkeszthető.
6. **Ellentmondó dokumentáció.** A `DEVELOPMENT.md` szerint „a mentés nincs titkosítva”, a README szerint van jelszavas titkosított mód. A README változásnapló-folyam, nem dokumentáció.
7. **Nincs AGENTS.md**, holott a fejlesztés erre épülne.
8. **A források PubMed-azonosítók** (`glossary8.mjs`), automatikus ellenőrzés nélkül.
9. **Nincs krízisprotokoll** a PHQ-9 9. tételére (önsértő gondolatok), a DES-II-re, az AUDIT-ra és a hasonló, kockázatot jelző eredményekre.
10. **Lektorálás:** egyetlen kérdőív és fejezet sincs független szakpszichológus által ellenőrizve. Ezt a felületen tényszerűen kell jelezni.

---

## 2/B. TANULSÁGOK AZ ELŐDÖKBŐL (onismeret, ysq)

Ezek a két korábbi repó fejlesztése során derültek ki. Mindegyik szabály, nem javaslat.

**Ami ott bevált, és itt is kell**
1. **Egy forrás, generált kimenet, CI-ellenőrzés.** Az onismeretben a `src/` és a `tools/build.py` állítja elő a HTML-t, a CI pedig hibát jelez, ha a generált fájl eltér a forrástól. A PSYCHE `content/*.md` → `build-index` lánca ugyanígy működjön. Generált fájlt kézzel ne szerkessz.
2. **Közös motor.** Az onismeret tíz hubját egyenként költöztették át egy közös motorra (`registry.js`, `oni-core.js`), minden lépés után zöld tesztekkel. A PSYCHE szerkezetátalakítása is így, modulonként haladjon.
3. **Biztonsági alapcsomag.** Az onismeret minden oldalán van CSP (`default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`) és `no-referrer`, van XSS-próba és szigorú import. **A PSYCHE `index.html`-jéből ezek hiányoznak: ez regresszió, a 10.2.1-ben pótolni kell.**
4. **Pontozási verzió minden mentésben** (onismeret: `qv`/`sv`). Kérdés- vagy pontozásváltozáskor a verzió nő, és a régi eredmény a saját verziójával marad értelmezhető.
5. **Tartalom-hash a gyorsítótárban.** Verziófrissítés után ne maradjon régi fájl a felhasználónál.
6. **Őszinte „mi nem készült el és miért” dokumentáció** (onismeret #175). A PSYCHE-ben ez a ROADMAP és a PR-zárójelentés része.
7. **Az ügynöki szabályok** (titok soha a repóba, AI- és importált szöveg csak escape-elve jelenhet meg, törlés, force-push, deploy vagy új függőség előtt kérdezni kell) az onismeret AGENTS.md-jéből változatlanul átveendők.

**Ami ott hibát okozott, és itt el kell kerülni**
1. **Adatvesztés nagy adatnál.** Az onismeretben a hosszú napló és a nagy saját tár visszatöltéskor levágódott (#190). Ezért kötelező teszt: több száz naplóbejegyzés és minden kérdőív sokszori kitöltése után a mentés → visszaállítás veszteségmentes.
2. **Monorepó-elburjánzás.** Az onismeretben ma több tucat, egymástól független app van (receptek, nyelvtanulás, játékok, AI-kurzus), és a ysq repó is idegen projekteket tárol (activity18, maeste, sen-vietnam). **A PSYCHE kizárólag az önismereti platformot tartalmazza.** Más projekt nem kerülhet bele.
3. **Mennyiségi bővítési hullámok.** Az onismeretben a „500 → 1000 tétel” típusú, darabszámra optimalizált bővítések felszínes, sablonos szöveget hoztak. A PSYCHE-ben a kiadást a minőségi kapuk teljesülése zárja le (6. és 11. pont), nem a darabszám.
4. **Determinisztikus eredettörténetek.** A ysq-app sémaleírásai biztos múltat állítanak (pl. „Jellemzően érzelmileg távolságtartó, hideg szülők esetén alakul ki. A gyermek nem kapott elegendő szeretetet…”). Az onismeret ezt később „óvatos szövegekre” javította. Ilyen mondat nem vehető át: minden eredetleírás feltételes, több lehetséges útvonalat mutat, és megemlíti a temperamentumot és a jelen körülményeket is.
5. **Egyetlen óriásfájl.** A ysq-app egyetlen 195 KB-os `index.html`, 147 KB beágyazott szkripttel. A PSYCHE `app.mjs`-e (117 KB) ugyanerre tart. Cél: 30 KB alatti összekötő réteg.
6. **Sávhatárok forrás nélkül.** A ysq-app a sémaátlagot rögzített, forrás nélküli küszöbökkel sorolja be (≥ 2 alacsony, ≥ 3 közepes, ≥ 4 magas, ≥ 5 nagyon magas). A PSYCHE-ben minden sávhatár mellett jelölni kell, hogy helyi konvenció vagy publikált érték.

**Mit kell még átvenni a ysq-appból (felmérés után, a meglévővel összevetve)**

| ysq-modul | PSYCHE-állapot | Teendő |
|---|---|---|
| YPI – szülői minták kérdőív | nincs külön kérdőívként | felvenni a 10.8 előtt, forrásjelöléssel és saját fordítás jelzéssel; a szöveg nem következtethet biztos szülői viselkedésre |
| Egészséges Felnőtt mód – erősségprofil | csak szövegben szerepel | önreflexiós, pontozás nélküli vagy jelölt saját skálaként, a 13 sémamód mellé |
| Életminőség-területek (QoL) | nincs | megvizsgálni, hogy a meglévő WHO-5, SWLS és BPNSFS lefedi-e; párhuzamos eszközt ne hozz létre |
| Sémanapló intenzitással | a napló általános | séma- és módcímke, valamint 0–10-es intenzitás a meglévő naplóbejegyzéshez |
| Személyre szabott gyakorlatjavaslat („dózis”) | részben (tervek, focus) | a meglévő tervekbe beépítve, legalább 50 megválaszolt YSQ-tétel után, indoklással |
| Pillanatkép-összevetés | van (mérési előzmények) | ellenőrizni, hogy nem hiányzik-e funkció |
| Több kliens kezelése, ülésidőzítő | nincs | **jóváhagyva:** terapeutamód a 10/B pont szerint, a 10.8.1 kiadásban |
| Sémánkénti magas válaszarány | nincs | **jóváhagyva:** kiegészítő mutató a 3. pont „Pszichometria” része szerint |

---

## 3. NEM ALKUKÉPES SZABÁLYOK

### Adatbiztonság
- A felhasználó mentett adatai soha nem veszhetnek el frissítéskor. Minden tárolóséma-változáshoz migráció és visszafelé kompatibilis betöltés kell, valamint teszt a régi formátumú mentéssel (psyche-v1, v2 adatbázis, `.psyche` export, `psyche-pair-1`).
- Nincs külső követő, analitika, CDN-ről töltött betűtípus vagy szkript. Nincs hálózati adattovábbítás.
- Teszteléshez csak fiktív adat (`#demo6`).

### Pszichometria
- A pontozási algoritmust, a fordított tételeket és a sávhatárokat csak forrással alátámasztott hibajavításként módosítsd, regressziós teszttel együtt.
- Klinikai határértéket csak akkor jeleníts meg, ha az eredeti publikációban szerepel. Ekkor is jelezd, hogy a helyi fordítás nem validált.
- Különböző mérőeszközök pontszámait csak azonos konstruktum és értelmezhető skála esetén hasonlítsd össze.
- **YSQ kiegészítő mutató (jóváhagyva):** az átlag mellett sémánként jelenjen meg az 5-ös vagy 6-os választ kapott tételek száma és aránya („x / y tétel erősen jellemző”). Ez a sématerápiás gyakorlatban használt áttekintés, nem validált határérték, és a felületen is így legyen jelölve. A meglévő átlagpontozás nem változik, régi mentésekből a mutató visszaszámolható. Regressziós teszt: szélsőértékek, hiányos kitöltés, fordított tételek.

### Tartalom
- Nincs diagnózis, és nincs biztos gyermekkori esemény vagy trauma tulajdonítása. A „lehetséges”, „gyakran”, „egyes embereknél” típusú fogalmazás kötelező, ahol a kutatás nem állít többet.
- Minden fejezet öt réteget választ el, jelölten: **kutatási eredmény · elméleti modell · lehetséges magyarázat · szerkesztett (fiktív) példa · önreflexiós kérdés.**
- Hivatkozás csak valós és ellenőrzött forrásra mutathat (DOI, PubMed ID vagy kiadói oldal). Ne találj ki szerzőt, évet, DOI-t vagy eredményt. Ha nem tudod ellenőrizni, ne hivatkozz rá, és jelöld `forrás: ellenőrizendő`-ként.
- Placeholder, „hamarosan”, „lorem” és üres szakasz nem kerülhet élesbe.

### Biztonság és krízis
- Ha egy eredmény önsértésre, súlyos lehangoltságra, disszociációra vagy veszélyes szerhasználatra utal (pl. PHQ-9 9. tétel > 0, PHQ-9 ≥ 20, AUDIT ≥ 20), az eredményoldalon nyugodt hangú, nem riasztó, de egyértelmű támogatási blokk jelenjen meg: **Lelki Elsősegély Telefonszolgálat: 116-123** (ingyenes, éjjel-nappal), **sürgős veszélyben: 112**, valamint a háziorvos vagy szakember felkeresésének javaslata. A számokat kiadás előtt ellenőrizd hivatalos forrásból.
- Az önsértéssel kapcsolatos tartalom ne írjon le módszert, és ne romantizáljon.

### Őszinte jelentés
- Ne állítsd késznek, amit nem valósítottál meg, és ne állítsd teszteltnek, amit nem futtattál.
- Ha valamit nem tudtál ellenőrizni (pl. valós mobilos eszköz, külső link), írd le pontosan, mi maradt ellenőrizetlen.

---

## 4. ELSŐ MUNKAMENET: AUDIT ÉS ALAPOZÁS (10.3 előtt)

Ez egy önálló kiadás (**10.2.1 – Alapozás**), még tartalmi bővítés nélkül.

1. Klónozd a repót, futtasd az összes tesztet, rögzítsd a kimenetet.
2. Hozd létre az **AGENTS.md**-t: a 3. pont szabályai, a futtatási parancsok, a fájlszerkezet, a tartalmi sablon (7. pont) és a kiadási ellenőrzőlista legfeljebb 150 sorban.
3. Készítsd el a **tartalmi auditszkriptet** (`tools/content-audit.mjs`), amely skálánként kiírja az alábbiakat, és `AUDIT-CONTENT.md`, illetve `audit/content.json` fájlt állít elő:
   - azonosító, megnevezés, kérdőív, szint (A/B/C, lásd 6. pont);
   - teljes szószám, egyedi szószám, közös szöveg aránya (5 szavas n-gram átfedés a többi skálával);
   - a 7. pont kötelező szakaszaiból hány van meg;
   - esetek, gyakorlatok és hivatkozások száma, forrásellenőrzési állapot;
   - lektorálási állapot (`nincs` / `belső` / `szakpszichológus`), fejlesztési státusz, utolsó módosítás (git log).
   A szkript CI-ban fusson, és hibát adjon, ha egy „kész” státuszú fejezet a szintje minimuma alatt van.
4. Készítsd el a **forrásellenőrző szkriptet** (`tools/verify-sources.mjs`): minden PubMed ID-t és DOI-t feloldás után összevet a tárolt szerzővel és évvel. Az eredmény `audit/sources.json`. Hálózat nélküli környezetben jelezze, hogy nem futott.
5. Javítsd a dokumentációs ellentmondásokat. A README legyen rövid termékleírás és fejlesztői útmutató, a változásnapló kerüljön a `CHANGELOG.md`-be.
6. Írd meg a krízisblokkot (3. pont), és adj hozzá tesztet.
7. Pótold a CSP-t és a `no-referrer` beállítást, add hozzá az XSS-próbát és a nagyadatos mentés–visszaállítás tesztet (2/B pont).
8. Írd meg a fejlesztési tervet (`ROADMAP.md`) a 8. pont alapján, a mért adatokkal frissítve.

**Elfogadási kritérium:** minden meglévő teszt zöld, az auditszkript CI-ban fut, az AGENTS.md létezik, a krízisblokk tesztelt, a CSP él, és a nagyadatos visszaállítási teszt veszteségmentes.

---

## 5. CÉLARCHITEKTÚRA (fokozatos átállás, nem egyszerre)

A tartalom kerüljön ki a JS-objektumokból szerkeszthető, mérhető fájlokba. A futás build nélkül maradjon.

```
/
├─ index.html, sw.js, manifest.webmanifest
├─ src/
│  ├─ core/        (storage, backup, engine, router, loader)
│  ├─ features/    (tests, portrait, library, journal, plans, studio, book)
│  ├─ ui/          (komponensek, ikonok, vizualizációk)
│  └─ app.mjs      (csak összekötés, < 30 KB)
├─ content/
│  ├─ instruments/ (67 kérdőív adatai – ahogy most)
│  ├─ scales/<kérdőív>/<skála>.md  (frontmatter + fejezettartalom)
│  ├─ sources.json (egyetlen, ellenőrzött forrásjegyzék, kulccsal)
│  └─ glossary/    (fogalmak)
├─ styles/         (tokens.css, base.css, components.css, themes.css)
├─ tools/          (content-audit, verify-sources, build-index, bundle)
├─ tests/
└─ audit/          (generált kimutatások)
```

Szabályok:
- A skálafejezetek Markdown-fájlok YAML-frontmatterrel (`id`, `title`, `instrument`, `tier`, `status`, `review`, `sources: [kulcsok]`, `updated`). A böngészőhöz a `tools/build-index.mjs` egy előre generált, verziózott JSON-t vagy JS-modult állít elő, amelyet commitolunk. GitHub Pages-en így nincs futásidejű build.
- Az átállás modulonként történjen, minden lépés után zöld tesztekkel. A régi útvonalak (`#chapter9/ysq/ed/deep` stb.) maradjanak működőképesek átirányítással.
- A verziószám nem kerül fájlnévbe (`cases8.mjs` → `src/features/cases.mjs`).
- A service worker eszközlistáját szkript generálja, és a cache neve a verzióból jön.
- Új keretrendszert, npm-futtatási függőséget vagy backendet nem vezetünk be. Fejlesztői eszköz (pl. Playwright) csak a CI-ban vagy a `tools/` alatt lehet.

---

## 6. TARTALMI SZINTEK (a 2500–4500 szót nem kapja meg minden skála)

| Szint | Melyik skálák | Mélyebben szint | Részletesen | Röviden |
|---|---|---|---|---|
| **A – fő fejezet** | 18 YSQ-séma (+ a helyi 19.), 13 sémamód, ECR-R szorongás/elkerülés, Big Five 5 fő dimenzió, DERS, önegyüttérzés, kötődési mélytérkép fő dimenziói | 3000–4500 szó | 900–1400 | 150–250 |
| **B – kidolgozott skála** | konstruktumot mérő, kutatott skálák (pl. PSS, BRS, MAAS, SAPS, VIA-erők csoportjai, Schwartz-értékek, MLQ, BPNSFS alskálák) | 1200–2000 szó | 500–800 | 120–200 |
| **C – rövid mérőszám** | egytényezős szűrők, összesített és kiegészítő skálák (pl. UCLA-3, Epworth, WHO-5, havi állapot) | nincs | 300–600 | 80–150 |

A pontos besorolást az auditszkript első futása után a `content/tiers.json` rögzíti, a kitöltés pedig ROADMAP-tétel. A három mintafejezetet A-szintre kell felhozni (most 1400–1800 szó).
A szószám határ, nem cél: egy fejezet akkor kész, ha a kötelező szakaszok tartalmasak és a közös szöveg aránya 10% alatt van. A szószám önmagában nem elég.
Az olvasási időt a tényleges szószámból számold (200 szó/perc), és ezt jelenítsd meg.

---

## 7. FEJEZETSABLON

### Kötelező (minden A- és B-szintű fejezetben)
1. **Röviden** – mit jelent, egy hétköznapi jelenet, egy önreflexiós kérdés
2. **Mit mér a skála, és mit nem** – a konstruktum, a kérdőív eredete, a helyi változat státusza
3. **Hogyan működik** – gondolat → érzés → testi jelzés → viselkedés → következmény kör
4. **Honnan alakulhat ki** – több lehetséges útvonal, feltételesen, temperamentum és környezet együtt
5. **Kielégítetlen szükségletek és belső konfliktus**
6. **Tipikus automatikus gondolatok** (5–8 egyedi, a sémára jellemző mondat)
7. **Aktiváló helyzetek és fenntartó körök** – megküzdési stílusok: behódolás, elkerülés, túlkompenzálás
8. **Életterületek** – párkapcsolat, barátság, család, munka; csak a valóban eltérő megjelenést írd le
9. **Erősségek és vakfoltok**
10. **Megkülönböztetés** – legalább két hasonló sémától vagy jelenségtől, konkrét különbséggel
11. **Alacsony, közepes és magas pontszám** – a skála tényleges tartományához igazítva
12. **Esetek** – A-szinten 3, B-szinten 1–2 fiktív, egymástól valóban eltérő eset (életkor, élethelyzet, megküzdési stílus), párbeszéddel
13. **Kommunikációs példák** – „ehelyett / próbáld így” párok
14. **Gyakorlatok** – 3–5, mindegyik céllal, időtartammal és biztonsági megjegyzéssel
15. **Szakirodalom és korlátok** – 3–8 ellenőrzött forrás és a helyi változat korlátai

### Választható (csak ha szakmailag indokolt)
Testi tapasztalatok, védekező mechanizmusok, döntéshozatal, stresszhelyzetek, konfliktuskezelés, idegtudományi háttér, kapcsolódó fogalmak hálója.

### Nézőpontok
Fejezetenként 2–4 releváns megközelítés (sématerápia, kötődéselmélet, CBT, ACT, mentalizáció, pszichodinamikus, érzelemszabályozás, személyiségpszichológia, pozitív pszichológia). Mindegyik címkével jelenjen meg, hogy látszódjon, melyik lencséből jön az állítás.

### Írásmód
- Természetes magyar szöveg, tegezve, változatos mondathosszal. Kerüld az AI-sablonokat („nem X, hanem Y”, „fontos megjegyezni”, „utazás”, felsorolás-halmozás, minden bekezdés végén kérdés).
- Konkrét jelenetek álljanak elvont általánosságok helyett.
- A fejezetek között nem lehet szó szerint azonos mondat, kivéve a jelölt közös biztonsági és módszertani blokkokat, amelyek egyetlen komponensből jönnek, és nem számítanak bele a szószámba.
- Írás előtt olvasd el a három mintafejezetet, és tartsd a hangnemüket.

---

## 8. ÜTEMTERV ÉS ELFOGADÁSI KRITÉRIUMOK

Egy kiadás akkor kész, ha az elfogadási kritériumok az auditszkript kimenete szerint teljesülnek. A verziószám emelése önmagában nem teljesítés.

| Verzió | Tartalom | Elfogadási kritérium |
|---|---|---|
| **10.2.1** | Alapozás (4. pont) | lásd 4. pont |
| **10.3** | Architektúra 1. lépés: `content/scales/*.md` + build-index, a 3 mintafejezet átköltöztetése és A-szintre bővítése | 3 fejezet ≥ 3000 szó, közös szöveg < 10%, minden forrás ellenőrzött, régi útvonalak működnek |
| **10.4** | Társas izoláció, Fogyatékosság/szégyen, Társas nemkívánatosság, Kudarc | 4 új A-szintű fejezet a fenti feltételekkel |
| **10.5** | Autonómia-domén: Dependencia, Sérülékenység, Összeolvadás | 3 A-szintű fejezet |
| **10.6** | Határok-domén és Másokra irányultság | Jogosultság, Elégtelen önkontroll, Behódolás, Önfeláldozás, Elismeréshajhászás |
| **10.7** | Túlzott éberség-domén | Negativizmus, Érzelmi gátoltság, Könyörtelen mércék, Büntető; minden YSQ-séma A-szinten (19/19) |
| **10.8** | 13 sémamód + ysq-modulok (YPI, Egészséges Felnőtt, sémanapló intenzitással) | 13 fejezet A-szinten, módtérkép vizualizáció; a 2/B táblázat sorai lezárva (átvéve vagy indokoltan elvetve) |
| **10.8.1** | Terapeutamód (10/B pont) és a YSQ kiegészítő mutató | a 10/B pont minden tesztje zöld; titkosítás nélkül nem kapcsolható be; ügyfél-PDF jegyzet nélkül |
| **10.9** | Kötődés és párkapcsolati dinamika (ECR-R, mélytérkép, LAS, Gottman) | A/B-szint a tiers.json szerint |
| **11.0** | Tartalmi és minőségi audit, a sablonszövegek kivezetése | közös szöveg aránya teljes oldalon < 15%; 0 ellenőrizetlen forrás élesben |
| **11.1–11.5** | Személyiség, stressz, érzelemszabályozás, jóllét, egyéb B/C-szintű skálák | 264/264 skála eléri a szintje minimumát |
| **11.6–11.9** | Vizuális és funkcionális redesign (9–10. pont) | Lighthouse a11y ≥ 95, perf ≥ 90 mobilon; 0 konzolhiba; 8 képernyőméret screenshot-ellenőrzése |
| **12.0** | Integrált tudásplatform | keresés, kapcsolati háló, személyes könyv és útvonalak a teljes tartalmon |

Egy munkamenetben inkább 1–2 kiváló fejezet készüljön, mint 6 közepes.

---

## 9. VIZUÁLIS RENDSZER

**Irány:** nyugodt, prémium, tudástár-jellegű felület. A futurisztikus elem legfeljebb finom részlet (vékony vonalak, csillagtérkép-szerű hálók a vizualizációkban), nem neon.

**Paletta (tokenként, nem szétszórt hex-kódokkal):** mély éjkék, petrol és türkiz alapok; ibolya másodlagos szín; arany kiemelés kis felületen. Mindkét téma legyen kidolgozott. Az alapértelmezett téma a rendszerbeállítást kövesse, a választás megmaradjon.

**Szabályok:**
- `styles/tokens.css`: színek (szemantikus nevekkel: `--surface`, `--text-muted`, `--accent`), tipográfiai skála, térközskála (4/8 px alap), sugarak, árnyékok, mozgás.
- Tipográfia: címekhez serif, törzsszöveghez a meglévő, helyben tárolt DM Sans. Olvasóoldalon 65–75 karakteres sorhossz és legalább 17 px-es törzsszöveg.
- Legfeljebb két kártyaszint egymásba ágyazva. Egy képernyőn egy elsődleges cselekvés legyen.
- Saját, egységes SVG-ikonkészlet (egy vonalvastagság, egy rácsméret).
- Minden animáció tiszteletben tartja a `prefers-reduced-motion` beállítást.
- Kontraszt: WCAG 2.2 AA mindkét témában (szöveg 4.5:1, nagy szöveg és UI 3:1), automatikusan mérve.

---

## 10. FUNKCIÓK

Új funkció előtt nézd meg, létezik-e már (pl. van könyv, napló, terv, műhely, focus). Párhuzamos, azonos célú nézetet ne hozz létre, inkább vond össze a meglévőket.

**Prioritás a tartalom mellett:**
1. **Olvasó:** három mélység (Röviden / Részletesen / Mélyebben) egy oldalon váltható, tartalomjegyzékkel, olvasási pozíció megjegyzésével, könyvjelzővel és jegyzettel, amely a profilmentésbe kerül.
2. **Kitöltés:** automatikus továbblépés (kikapcsolható), visszalépés, folytatás, automatikus mentés. Ellenőrizd, mi van már meg.
3. **Kapcsolódó fejezetek** a frontmatter `related` mezőjéből, és fogalomháló.
4. **Mérési trendek** és ismételt kitöltések összevetése csak azonos skálán és verzión.
5. **Személyes könyv / PDF:** a kész fejezetek a saját eredményekkel, böngészős nyomtatással.

---

## 10/B. TERAPEUTAMÓD (jóváhagyva)

A ysq-appban már volt ügyfélkezelés, ülésidőzítő és ügyfél-PDF. A PSYCHE-ben ez **külön, kapcsolható mód**, amely más emberek egészségügyi jellegű adatait kezeli, ezért szigorúbb szabályok vonatkoznak rá, mint a saját profilra.

**Funkciók**
- Belépés: Beállítások → „Terapeutamód”. A fejlécben mindig látszik, hogy terapeutamódban vagy, és melyik ügyfél van megnyitva.
- Ügyféllista álnévvel vagy kóddal (pl. „K-014”). Teljes név, elérhetőség és születési dátum mező nincs.
- Ügyfélenként kérdőívkiosztás és kitöltés két módon: az ügyfél a terapeuta eszközén tölti ki, vagy egyszer használható, titkosított exportfájlban kapja meg és küldi vissza.
- Ülésnapló: dátum, időtartam (ülésidőzítővel), séma- és módcímkék, intenzitás, jegyzet, következő lépés.
- Ügyfélenkénti trend és ismételt kitöltések összevetése, a saját profillal azonos szabályok szerint.
- Ügyfélnek szóló PDF (csökkentett adattartalommal, jegyzetek nélkül) és terapeutának szóló PDF (jegyzetekkel), külön választható.

**Adatvédelmi kötelezők**
- A terapeutamód adatai a saját profiltól **elkülönített tárolóban** vannak. A két adatkör soha nem keveredik, és a saját mérések összesítésébe sem kerülnek.
- **A jelszavas titkosítás kötelező:** a terapeutamód titkosítatlanul nem kapcsolható be. Zárolás inaktivitás után (alapból 5 perc), és a képernyő is elsötétül.
- Ügyfélenkénti export, import és **végleges törlés** megerősítéssel, és a törlés után az adat a mentésekből sem állítható vissza.
- Első bekapcsoláskor tájékoztató arról, hogy a felhasználó adatkezelőnek minősülhet, az ügyfél tájékoztatása és hozzájárulása az ő felelőssége, a PSYCHE pedig nem tanúsított egészségügyi szoftver. A szövegben jogi minősítést ne állíts biztosként.
- Nincs felhő, szinkron vagy e-mail küldés. Az ügyfélfájl átadása a felhasználó külön döntése.
- A krízisblokk (3. pont) terapeutanézetben is megjelenik, a terapeutának szóló megfogalmazással.

**Tesztek:** két ügyfél adatai nem szivárognak át egymásba és a saját profilba; a zárolás működik; a törölt ügyfél nem állítható vissza; a régi mentések terapeutamód nélkül is betölthetők.

---

**Vizualizációk:** csak akkor, ha egy konkrét jelenséget magyaráz (sémakör, módváltás, kötődési tér, trend). Minden diagramnak legyen szöveges alternatívája.

---

## 11. MINŐSÉGBIZTOSÍTÁS MINDEN KIADÁS ELŐTT

Automatikus (CI):
1. `node --check` minden modulra, a meglévő tesztek, pontozási regresszió.
2. `tools/content-audit.mjs` – szint-minimumok, közös szöveg aránya, kötelező szakaszok.
3. `tools/verify-sources.mjs` – nincs ellenőrizetlen forrás „kész” fejezetben.
4. Migrációs teszt régi mentésekkel.
5. Playwright: 320, 360, 390, 430, 768, 1024, 1440 és 1920 px, világos és sötét téma, konzolhibák, vízszintes túlcsordulás, érintési célpontok (≥ 44 px), axe-core akadálymentesség.
6. Offline teszt: service worker, második betöltés hálózat nélkül.

Kézi vagy ügynöki ellenőrzés:
7. Legalább 3 új fejezet szúrópróbás elolvasása: hangnem, ismétlés, feltételes fogalmazás.
8. PDF-export megnyitása.
9. Élesítés után az éles URL betöltése, a verziószám és 3 új útvonal ellenőrzése.

---

## 12. MUNKAMÓD

AUDIT → TERV → MEGVALÓSÍTÁS → TESZT → JAVÍTÁS → ÚJRATESZT → DOKUMENTÁLÁS → PR

- Saját ágon dolgozz (`feat/10.x-<téma>`), kiadásonként egy PR-rel. Közvetlenül a `main`-re ne pushold.
- **Automatikus merge engedélyezett** (a felhasználó jóváhagyta), ha mind teljesül:
  1. minden CI-lépés zöld (11. pont 1–6.);
  2. a PR-leírás tartalmazza a 13. pont zárójelentését;
  3. a PR nem érinti az alábbiakat, vagy ha igen, a hozzájuk tartozó teszt bizonyítottan lefutott: tárolóséma vagy mentésformátum (migrációs teszt régi mentéssel), pontozás és sávhatárok (regressziós teszt), titkosítás és terapeutamód (10/B pont tesztjei);
  4. nincs új futásidejű függőség.
  Merge után várd meg a GitHub Pages élesítést, majd ellenőrizd az éles URL-t (11. pont 9.). Ha az éles oldal hibás, azonnal revert-PR, és ezt is automatikusan merge-elheted.
- A rutin technikai döntéseket önállóan hozd meg, és írd le őket a PR-ben.
- Állj meg és kérdezz merge előtt, ha a döntés nehezen visszafordítható: adat törlése migráció nélkül, kérdőív eltávolítása, a mentésformátum visszafelé nem kompatibilis változása, force-push vagy előzmény átírása.
- Ha elakadsz, írd le, mi akadályoz, mit próbáltál, mi készült el, és mit kell a felhasználónak tennie.

---

## 13. KÖTELEZŐ ZÁRÓJELENTÉS (PR-leírás)

```
## PSYCHE <verzió> – <téma>
Elkészült: …
Új vagy bővített fejezetek: <id> – <szószám> szó (<szint>, közös szöveg <x>%)
Lefedettség: <n>/264 skála a szint minimuma felett (<x>%)  ← auditszkript kimenete
Források: <ellenőrzött>/<összes>
Módosított fájlok: …
Tesztek: <parancs> → <eredmény>   (minden parancs külön sor)
Nem ellenőrzött: …
Ismert hibák: …
Következő lépés: …
PR / commit: …   Élesítés: igen/nem, ellenőrzött URL-ek: …
```

Minden szám az auditszkript vagy a teszt kimenetéből jöjjön, kézzel írt érték nem kerülhet bele.

---

## INDÍTÁS

1. Olvasd el ezt a promptot és (ha van) az AGENTS.md-t.
2. Futtasd az auditot és a teszteket, majd vesd össze a 2. pont mért értékeivel.
3. Ha a 10.2.1 alapozás nincs kész, azzal kezdj. Ha kész, a ROADMAP első teljesítetlen kiadásával folytasd.
4. A munkamenet végén add le a zárójelentést.
