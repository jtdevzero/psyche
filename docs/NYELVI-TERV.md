# Többnyelvűség terv (10.22): angol és német

A magyar marad a forrásnyelv. Az angol (en) és német (de) változat fokozatosan épül, hiányzó fordításnál a magyar szöveg jelenik meg. Minden fordítás helyi, géppel támogatott és nem validált; ez a felületen is látszik.

## Rétegek és állapot

| Réteg | Mennyiség | Megoldás | Állapot |
|---|---|---|---|
| 1. Kérdőívek szövege (tételek, válaszok, fejlécek) | 59 kérdőív, 3169 szöveg, 21 724 szó | `content/i18n/<nyelv>/tests/<id>.json` átfedés, `tools/i18n-extract.mjs`, `tools/i18n-check.mjs` | ügynökök fordítják |
| 2. Felület (menü, gombok, üzenetek) | futásidőben gyűjtött szövegek | szótár `content/i18n/<nyelv>/ui.json`, pontos egyezés és minta | tervezett |
| 3. Eredmény- és sávszövegek | függvényekbe ágyazott magyar szövegek | forrásmódosítás, kulcsos `t()` | tervezett |
| 4. Fejezetek | 248 fejezet, ~490 000 szó | `content/i18n/<nyelv>/scales/…md`, A-szint előbb | tervezett |
| 5. Tudástár, olvasók, esszék | ~1,5 MB magyar szöveg | `content/i18n/<nyelv>/…` | tervezett |
| 6. Krízisblokk | 116-123, 112 | országspecifikus: angol/német felhasználónak a helyi segélyvonal a megfelelő | **tulajdonosi döntés és ellenőrzés kell** |

## Szabályok
- A pontozás, a fordított tételek és a sávhatárok nyelvfüggetlenek, a fordítás csak szöveget cserél.
- A fordítás nem validált; a fejlécben ez szerepel. Validált idegen nyelvű változatot csak ellenőrzött forrás alapján szabad állítani.
- A krízisblokk nem kapcsolható ki egyik nyelven sem. A magyar 116-123 csak magyar helyzetben releváns; az `en` és `de` változat a 112 európai segélyhívót mutatja, helyi telefonszolgálat csak ellenőrzött forrásból kerülhet be.
- A nyelv váltása újratölti az oldalt (`psyche-lang` a localStorage-ban); a mentett adat nyelvfüggetlen.
- Az önálló `PSYCHE.html` egyelőre magyar, mert a fordításfájlok futásidőben töltődnek.

## Mérés
`node tools/i18n-check.mjs --strict` hibátlan; a lefedettséget (kérdőív, felület, fejezet nyelvenként) a későbbi kiadások auditja mutatja.
