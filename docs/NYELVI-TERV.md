# Többnyelvűség terv (10.22): angol és német

A magyar marad a forrásnyelv. Az angol (en) és német (de) változat fokozatosan épül, hiányzó fordításnál a magyar szöveg jelenik meg. Minden fordítás helyi, géppel támogatott és nem validált; ez a felületen is látszik.

## Rétegek és állapot

| Réteg | Mennyiség | Megoldás | Állapot |
|---|---|---|---|
| 1. Kérdőívek szövege (tételek, válaszok, fejlécek) | 59 kérdőív, 2993 szöveg, 21 548 szó | `content/i18n/<nyelv>/tests/<id>.json` átfedés, `tools/i18n-extract.mjs`, `tools/i18n-check.mjs` | kész: en 59/59, de 59/59 (`i18n-check --strict`) |
| 2. Felület (menü, gombok, üzenetek) | 2174 kulcs nyelvenként | szótár `content/i18n/<nyelv>/ui.json`, pontos egyezés és minta, `tools/i18n-harvest.mjs` | kész: en 2174/2174, de 2174/2174 |
| 3. Eredmény- és sávszövegek | függvényekbe ágyazott, futásidőben összeállított magyar mondatok | `content/i18n/<nyelv>/results.json` (pontos egyezés és `{n}` minta, a felületi szótár mellett), `tools/i18n-harvest-results.mjs` gyűjti fiktív válaszkészletekből, a krízisblokk kódban kétnyelvű | részben kész: PHQ-9, GAD-7, YSQ, Big Five teljes, a többi kérdőív folyamatban (`node tools/i18n-check.mjs`) |
| 4. Fejezetek | 248 fejezet, 492 112 szó | `content/i18n/<nyelv>/scales/…md`, A-szint előbb | kész: en 248/248, de 248/248 (build-index) |
| 5. Tudástár, olvasók, esszék | 401 szócikk, 2483 szöveg, 22 164 szó | `content/i18n/<nyelv>/kb/<csoport>.json` kulcsos átfedés, lustán töltődik en/de nyelven, `src/core/kb-i18n.mjs`, `tools/i18n-extract-kb.mjs`, `tools/i18n-check-kb.mjs` | en/de gépi első fordítás kész 401/401, anyanyelvi és szakmai átnézés hiányzik; az esszék (story10, abandonment10, trust10 is) 379/379 lefordítva a `prose/essays.json`-ban (10.45) |
| 6. Krízisblokk | 116-123, 112 | országspecifikus; az en/de blokk a 116-123 számot „(Hungary)” / „(Ungarn)” jelöléssel, a 112-t és a „helyi segélyhívó (az EU-ban 112)” mondatot mutatja, kódban (`src/features/crisis.mjs`) | szerkezet kész, **a helyi telefonszolgálatok bővítése tulajdonosi döntés és ellenőrzés** |

## Szabályok
- A pontozás, a fordított tételek és a sávhatárok nyelvfüggetlenek, a fordítás csak szöveget cserél.
- A fordítás nem validált; a fejlécben ez szerepel. Validált idegen nyelvű változatot csak ellenőrzött forrás alapján szabad állítani.
- A krízisblokk nem kapcsolható ki egyik nyelven sem. A magyar 116-123 csak magyar helyzetben releváns; az `en` és `de` változat a 112 európai segélyhívót mutatja, helyi telefonszolgálat csak ellenőrzött forrásból kerülhet be.
- A nyelv váltása újratölti az oldalt (`psyche-lang` a localStorage-ban); a mentett adat nyelvfüggetlen.
- Az önálló `PSYCHE.html` egyelőre magyar, mert a fordításfájlok futásidőben töltődnek.

## Mérés
Az állapot-táblázat számai szkriptkimenetből jönnek: `node tools/i18n-extract.mjs` (kérdőívek), `node tools/i18n-check.mjs --strict` (kérdőívek, felületi szótár), `node tools/content-trend.mjs` (fejezetek, `docs/TREND.md`).
`node tests/translation-completeness-test.mjs` méri a magyar maradékot az en/de szövegekben (rétegjelölők, intézménynevek, személynevek kivételével); az ismert maradékok explicit listája nem nőhet (jelenleg 3 magyar birtokos végződésű névalak a német szövegben).

`node tools/i18n-check.mjs --strict` hibátlan; az eredményszótár lefedettségét (n/59 kérdőív teljes) ugyanez a parancs írja ki, a gyűjtést `node tools/i18n-harvest-results.mjs` frissíti (az `audit/i18n-results.json` generált); a lefedettséget (kérdőív, felület, fejezet nyelvenként) a későbbi kiadások auditja mutatja.

## Eredményoldalak (10.25)
- A magyar szöveg a forrás. A szótár kulcsa a magyar szöveg, a szám helyén `{n}` áll (a tizedes vesszős szám is egy `{n}`; angolban a fordító pontot ír).
- A kérdőívek szövegét (tételek, válaszok) a `tests/` átfedés adja, ezek nem kerülnek az eredményszótárba.
- Hiányzó fordításnál a magyar marad; a nyelv csak kifejezett választásra vált; az önálló `PSYCHE.html` magyar.
- Az en/de dátum számokból áll (`2025-12-06 10:23`), mert a szótár mintái számokra épülnek.
- A tesztek: `tests/result-i18n-test.mjs` (szerkezet, krízisblokk, lefedettség) és `tests/browser-result-i18n-test.mjs` (PHQ-9, GAD-7, YSQ, Big Five oldalakon nincs magyar maradék).
