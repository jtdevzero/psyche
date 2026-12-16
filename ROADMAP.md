# PSYCHE – fejlesztési terv

Az ütemterv forrása a `docs/MASTER-PROMPT.md` 8. pontja. Egy kiadás akkor kész, ha az elfogadási kritériumai a szkriptek kimenete szerint teljesülnek, a verziószám emelése nem elég. A számok az `AUDIT-CONTENT.md`-ből és az `audit/content.json`-ből származnak (generált, `node tools/content-audit.mjs`).

## Mért kiinduló állapot (2026-12-14, 10.2.1)

| Mutató | Mért érték | Forrás |
|---|---|---|
| Kérdőív / tétel / skála | 59 / 1443 / 248 | `node check.mjs` (708 kiértékelési futás) |
| Részeredmény-ellenőrzés | 58 kérdőív, 8880 ellenőrzés | `node partial-test.mjs` |
| Mentés | 177 mérés, 59 piszkozat, titkosítás, ütközés | `node backup-test.mjs` |
| Nagyadatos mentés | 600 jegyzet, 1180 mérés, ~3,2 MB, veszteségmentes | `node tests/backup-large-test.mjs` |
| Szint-minimumot teljesítő skála | **0 / 248** | `audit/content.json` (`summary`) |
| Közös szöveg aránya az egész oldalon | **79,9%** (cél 11.0-ra: < 15%) | `audit/content.json` |
| Mintafejezetek hosszú esszéje (`words.essay`) | ed 1369 · ab 1756 · ma 1712 szó (cél: A-szint 3000+ a „Mélyebben” nézeten) | `audit/content.json` |
| Skálabevezetők (`essays10`) átlaga | 22,7 szó (15–53) | mérve a szkriptből |
| Forrás ellenőrzése | **23 / 24 ellenőrzött** (PubMed-azonosítók szerző és cím szerint, webes források címe szerint; 1 kézi ellenőrzést kér: a PMC reCAPTCHA-oldalt adott). A tárolt adat évet nem tartalmaz, ezért az év egyeztetése még nem történt meg | `audit/sources.json` |
| Lektorált fejezet | 0 | `content/tiers.json` |

A prompt 2. pontjának adatai a tesztszámokban egyeznek a mérésekkel. Eltérés: a forrásjegyzék 24 bejegyzést tartalmaz. A mintafejezetek szószáma a prompt szerinti 1426/1803/1768 helyett 1369/1756/1712 (fejléceket és címkéket nem számolom).

A szintbesorolás (`content/tiers.json`): A: 55, B: 160, C: 33 skála. Ez **javaslat**: a `tools/propose-tiers.mjs` szabályai adják, szerkesztői felülvizsgálatra vár.

## Mi készült el a 10.2.1-ben, és mi nem

Elkészült és tesztelt: AGENTS.md/CLAUDE.md/MASTER-PROMPT, tartalmi audit és CI-kapu, forrásellenőrző szkript (logika teszttel), krízisblokk, CSP és `no-referrer`, XSS-próba, nagyadatos mentés–visszaállítás teszt, dokumentáció rendezése.

**Nem készült el, vagy nem ellenőrzött, és miért**

- **Források teljes ellenőrzése:** 23/24 forrás feloldódott és egyezik, a `traits` (PMC) botvédelem miatt kézi ellenőrzést kér. A webes források esetén csak az oldalcím egyezését vizsgáltam, a tartalom egyezését nem. Az év egyeztetéséhez a forrásjegyzéknek (10.3, `content/sources.json`) évet kell tárolnia.
- **Krízisblokk számai:** a 116-123 és a 112 hivatalos forrásból való ellenőrzése nem történt meg (a hivatalos oldalak nem érhetők el). **Kiadás előtt kötelező.**
- **DES-II krízisküszöb:** a prompt nem ad értéket, ellenőrzött publikált határérték nélkül nem vezettem be. A DES-II (disszociáció) eredményhez ezért még nincs támogatási blokk. Teendő: forrásból ellenőrzött küszöb, vagy tételalapú jelzés.
- **Valós mobil/Lighthouse/axe ellenőrzés:** nem futott (a 11. pont szerinti 8 méretű képernyőellenőrzés a 11.6-os kiadás tétele).
- **Playwright CI-csatorna:** a CI Chrome-csatornát használ; helyben a mellékelt Chromiummal futtattam. A CI-futás eredménye a PR-ben látható.
- **Lektorálás:** egyetlen kérdőív vagy fejezet sincs független szakpszichológus által ellenőrizve.
- **Service worker eszközlistája** még kézi karbantartású (a cél: generált lista).
- **Sávhatárok forrásjelölése** (helyi konvenció vagy publikált érték) még nincs minden skálán.

## Kiadások

| Verzió | Tartalom | Állapot |
|---|---|---|
| 10.2.1 | Alapozás | **kész** (a fenti kivételekkel) |
| 10.3 | `content/scales/*.md` + `tools/build-index.mjs`, 248 fejezet minden skálához (A-szint 55, B-szint 160, C-szint 33; mind eléri a szint-minimumot); `content/sources.json` (674 forrás, évvel, mind PubMed-egyezéssel ellenőrzött a legutóbbi futásig); régi útvonalak működnek | **részben kész**: a fenti kész; szakmai átnézés (`review`) még egy fejezeten sincs; a közös szöveg minden fejezetnél 10% alatt van, de „kész” státuszú még nincs (átnézés hiányzik); a pontozási verzió a mentés előzménysorában (`revision`) és a tartalom-hash alapú gyorsítótár (`stamp-sw`) megvan; az `app.mjs` szétbontása és a fejezetek lusta betöltése még hátravan |
| 10.4 | Társas izoláció, Fogyatékosság/szégyen, Társas nemkívánatosság, Kudarc | – |
| 10.5 | Autonómia-domén: Dependencia, Sérülékenység, Összeolvadás | – |
| 10.6 | Határok-domén és Másokra irányultság (5 séma) | – |
| 10.7 | Túlzott éberség-domén (4 séma), 19/19 séma A-szinten | – |
| 10.8 | 13 sémamód, YPI, Egészséges Felnőtt, sémanapló intenzitással; a 2/B táblázat lezárása | – |
| 10.8.1 | Terapeutamód (10/B) és a YSQ kiegészítő mutató (5–6-os válaszok száma és aránya) | **részben kész (10.6-ban előrehozva; a YSQ kiegészítő mutató 10.8-ban kész)**: külön titkosított tároló, kötelező jelszó, ügyféllista kóddal és álnévvel, ülésnapló, kérdőív az eszközön, trend, zárolás, ügyfélenkénti export/import és végleges törlés, krízisblokk terapeutának. Hátravan: a titkosított kiosztó- és visszaküldő fájl, valódi PDF-készítés (jelenleg a böngésző nyomtatása), lektorálás |
| 10.9 | Kötődés és párkapcsolat | – |
| 11.0 | Sablonszövegek kivezetése (`depth8.mjs` blokkjai), közös szöveg < 15% | – |
| 11.1–11.5 | B/C-szintű skálák | – |
| 11.6–11.9 | Vizuális és funkcionális redesign | – |
| 12.0 | Integrált tudásplatform | – |

## A 10.3 előkészítése (javasolt sorrend)

1. `content/scales/ysq/ed.md`, `ab.md`, `ma.md` a 7. pont szerinti 15 szakasszal. Az auditszkript már olvassa a frontmattert és a szakaszokat.
2. `tools/build-index.mjs`: előre generált, verziózott modul; `--check` a CI-ban.
3. `content/sources.json` a `glossary8.mjs` `sources8` helyett, kulccsal és évvel; a `verify-sources` erre álljon át.
4. A régi `#chapter9/ysq/ed/deep` útvonalak átirányítással.
5. Pontozási verzió a mentésekben (2/B pont 4.) és tartalom-hash a gyorsítótárban.
6. `app.mjs` szétbontása modulonként, zöld tesztekkel (cél: 30 KB alatti összekötő réteg). 10.21: 117 KB → 90 KB (format, dom, tables, charts, report-book, settings, fragments); a `question`, `result`, `center`, `route` és a mérés-nézetek még az `app.mjs`-ben vannak.

## Megfigyelt, még nem javított

- A stíluslap mobilnézetben az összes `aside` elemet elrejti (`style.css`, `aside{display:none}`). Új komponenseknél kerülendő; a krízisblokk emiatt `section`.
- A `style-src` CSP-ben `'unsafe-inline'` kell, mert a nézetek `style="…"` attribútumokat írnak. A `script-src` szigorú (`'self'`). Teendő: az inline stílusok tokenes osztályokra cserélése (11.6).
- Az onismeretből átvett tartalom egyenetlen (readings-*.mjs, ~42 ezer nyers szó).
