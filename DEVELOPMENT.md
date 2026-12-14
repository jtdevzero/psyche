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

## Service worker

A `sw.js` eszközlistája jelenleg kézzel karbantartott, a cache neve a verziót tartalmazza. Új fájl hozzáadásakor vedd fel a listába. (Az eszközlista generálása a ROADMAP tétele.)
