# Fejlesztői megjegyzések

A PSYCHE önálló felületet és külön helyi adatbázist használ. A kérdőív-állomány forrása a jtdevzero/onismeret b17f154 változata. Korábbi válaszokat az alkalmazás nem olvas be.

**Adatvédelem.** A böngésző ugyanazon eredetén futó más programok elérhetik a helyi adatbázist, ezért érzékeny adatokhoz használj elkülönített böngészőprofilt. Az alapértelmezett mentés titkosítatlan. A jelszavas mód (Beállítások) AES-GCM-mel titkosított pillanatképet ment, és öt perc inaktivitás után zárol; a jelszó nem állítható vissza.

## Indítás

Node.js 22+ mellett futtasd a `node check.mjs`, majd a `node serve.mjs` parancsot, és nyisd meg a http://127.0.0.1:4173/ címet. A teljes parancslistát a README és az `AGENTS.md` tartalmazza.

## Kiadási feltételek

A technikai ellenőrzés a kérdések számát és a kiértékelés futását vizsgálja. A tartalmi, fordítási, felhasználási és szakmai felülvizsgálat külön feladat, állapota az `AUDIT-CONTENT.md`-ben és az `AUDIT.md`-ben látható. A pontértékek önreflexióra szolgálnak, az eredmény nem alkalmas diagnózisra vagy kezelési döntésre.

## Szerkezet és átállás

A repó jelenleg lapos, a tartalom JS-objektumokban él. A célszerkezet (`src/`, `content/scales/*.md`, `styles/`, `tools/`, `tests/`, `audit/`) a `docs/MASTER-PROMPT.md` 5. pontjában van leírva; az átállás modulonként, zöld tesztekkel történik (ütemterv: `ROADMAP.md`). Az új kód már a célszerkezetbe kerül (`src/features/crisis.mjs`, `tools/`, `tests/`).

## Generált fájlok

`AUDIT-CONTENT.md`, `audit/*.json`, `AUDIT.md`, `PSYCHE.html`: kézzel ne szerkeszd őket, futtasd a generálót. A `tools/content-audit.mjs --check` hibát jelez, ha a commitolt kimutatás elavult.

## Service worker és gyorsítótár

A `sw.js` cache-neve a gyorsítótárazott fájlok tartalom-hash-éből jön: `node tools/stamp-sw.mjs` írja át, a CI `--check`-kel ellenőriz. Új, az `app.mjs`-ből statikusan elérhető modult vedd fel a `sw.js` asset-listájába (a `--check` hibát jelez, ha hiányzik). A `stamp-sw.mjs` két dolgot generál: a magyar fejezetcsomagok (`src/generated/ch-<kérdőív>.mjs`) sorait az asset-listában, és az `index.html` `modulepreload` blokkját (a statikus importgráf). Az angol és német szövegek nem az előre töltött listában vannak: az első használatkor, illetve nyelvváltás után a háttérben kerülnek a külön `psyche-lang` gyorsítótárba (`src/core/lang-cache.mjs`, `sw.js`), így offline is megnyílnak.

## Lusta betöltés

A fejezetek szövege kérdőívenként külön modul (`src/generated/ch-<kérdőív>.mjs`, fordítások: `ch-<nyelv>-<kérdőív>.mjs`), induláskor csak a könnyű jegyzék (`src/generated/chapters.mjs`) töltődik be. A szöveghez `await loadChapter(slug)` kell (`src/features/chapter.mjs`); `getChapter` betöltés előtt `null`. Az önálló `PSYCHE.html` a magyar csomagokat előre beregisztrálja (`bundle.mjs`), ott nincs dinamikus import. A csomagokat a `node tools/build-index.mjs` állítja elő, kézzel ne szerkeszd.

## Az `app.mjs` bontása

Új nézet vagy segéd az `src/features`, `src/ui` vagy `src/core` alá kerüljön, ne az `app.mjs`-be (a `tests/perf-budget-test.mjs` 100 KB-ban korlátozza). A bundle egyetlen scope-ba fűzi a modulokat: a nem exportált segédnevek legyenek egyediek, az `import` sorok egysorosak, és az új modult fel kell venni a `bundle.mjs` listájába a függőségei után. Az állapotot a `src/features/settings.mjs` mintájára `ctx` objektumon (élő getterek) át kapják a modulok. Elfelejtett import ellen: `npx eslint -c tools/eslint.config.mjs app.mjs src` (a CI-ben fut).
