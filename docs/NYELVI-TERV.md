# Többnyelvűség terv (10.22): angol és német

A magyar marad a forrásnyelv. Az angol (en) és német (de) változat fokozatosan épül, hiányzó fordításnál a magyar szöveg jelenik meg. Minden fordítás helyi, géppel támogatott és nem validált; ez a felületen is látszik.

## Rétegek és állapot

| Réteg | Mennyiség | Megoldás | Állapot |
|---|---|---|---|
| 1. Kérdőívek szövege (tételek, válaszok, fejlécek) | 59 kérdőív, 3169 szöveg, 21 724 szó | `content/i18n/<nyelv>/tests/<id>.json` átfedés, `tools/i18n-extract.mjs`, `tools/i18n-check.mjs` | ügynökök fordítják |
| 2. Felület (menü, gombok, üzenetek) | futásidőben gyűjtött szövegek | szótár `content/i18n/<nyelv>/ui.json`, pontos egyezés és minta | tervezett |
| 3. Eredmény- és sávszövegek | függvényekbe ágyazott, futásidőben összeállított magyar mondatok | `content/i18n/<nyelv>/results.json` (pontos egyezés és `{n}` minta, a felületi szótár mellett), `tools/i18n-harvest-results.mjs` gyűjti fiktív válaszkészletekből, a krízisblokk kódban kétnyelvű | részben kész: PHQ-9, GAD-7, YSQ, Big Five teljes, a többi kérdőív folyamatban (`node tools/i18n-check.mjs`) |
| 4. Fejezetek | 248 fejezet, ~490 000 szó | `content/i18n/<nyelv>/scales/…md`, A-szint előbb | tervezett |
| 5. Tudástár, olvasók, esszék | ~1,5 MB magyar szöveg | `content/i18n/<nyelv>/…` | tervezett |
| 6. Krízisblokk | 116-123, 112 | országspecifikus; az en/de blokk a 116-123 számot „(Hungary)” / „(Ungarn)” jelöléssel, a 112-t és a „helyi segélyhívó (az EU-ban 112)” mondatot mutatja, kódban (`src/features/crisis.mjs`) | szerkezet kész, **a helyi telefonszolgálatok bővítése tulajdonosi döntés és ellenőrzés** |

## Szabályok
- A pontozás, a fordított tételek és a sávhatárok nyelvfüggetlenek, a fordítás csak szöveget cserél.
- A fordítás nem validált; a fejlécben ez szerepel. Validált idegen nyelvű változatot csak ellenőrzött forrás alapján szabad állítani.
- A krízisblokk nem kapcsolható ki egyik nyelven sem. A magyar 116-123 csak magyar helyzetben releváns; az `en` és `de` változat a 112 európai segélyhívót mutatja, helyi telefonszolgálat csak ellenőrzött forrásból kerülhet be.
- A nyelv váltása újratölti az oldalt (`psyche-lang` a localStorage-ban); a mentett adat nyelvfüggetlen.
- Az önálló `PSYCHE.html` egyelőre magyar, mert a fordításfájlok futásidőben töltődnek.

## Mérés
`node tools/i18n-check.mjs --strict` hibátlan; az eredményszótár lefedettségét (n/59 kérdőív teljes) ugyanez a parancs írja ki, a gyűjtést `node tools/i18n-harvest-results.mjs` frissíti (az `audit/i18n-results.json` generált); a lefedettséget (kérdőív, felület, fejezet nyelvenként) a későbbi kiadások auditja mutatja.

## Eredményoldalak (10.25)
- A magyar szöveg a forrás. A szótár kulcsa a magyar szöveg, a szám helyén `{n}` áll (a tizedes vesszős szám is egy `{n}`; angolban a fordító pontot ír).
- A kérdőívek szövegét (tételek, válaszok) a `tests/` átfedés adja, ezek nem kerülnek az eredményszótárba.
- Hiányzó fordításnál a magyar marad; a nyelv csak kifejezett választásra vált; az önálló `PSYCHE.html` magyar.
- Az en/de dátum számokból áll (`2025-12-06 10:23`), mert a szótár mintái számokra épülnek.
- A tesztek: `tests/result-i18n-test.mjs` (szerkezet, krízisblokk, lefedettség) és `tests/browser-result-i18n-test.mjs` (PHQ-9, GAD-7, YSQ, Big Five oldalakon nincs magyar maradék).
