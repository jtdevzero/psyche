# PSYCHE

Magyar nyelvű, statikus önismereti platform. 62 kérdőív, 1469 tétel, 255 skála, tudástár, napló, gyakorlási tervek, helyi és titkosítható adatmentés. GitHub Pages-en fut, build nélkül, külső szolgáltatás, követő és hálózati adattovábbítás nélkül.

**Éles:** https://jtdevzero.github.io/psyche/ · **Verzió:** 10.3 (Markdown-fejezetek, három mintafejezet)

Az eredmények önreflexióra szolgálnak, nem diagnózisok. A magyar változatok és a szövegek független szakpszichológusi lektorálása nem történt meg; ezt a felület is jelzi. Ha az eredmény önsértésre, súlyos lehangoltságra vagy kockázatos alkoholhasználatra utal, a felület támogatási blokkot mutat (Lelki Elsősegély Telefonszolgálat: 116-123, sürgős veszélyben: 112).

## Adatok és adatvédelem

- Minden adat a böngészőben marad (IndexedDB). Öt helyi profil, privát (memóriaalapú) mód.
- A jelszavas mód AES-GCM-mel titkosított pillanatképet ment, öt perc inaktivitás után zárol. A jelszó nem állítható vissza. A titkosítatlan mód (alapértelmezés) a böngészőprofil biztonságára épít.
- A mentés (`.psyche`/JSON) és a visszaállítás veszteségmentes (teszt: `tests/backup-large-test.mjs`). Frissítéskor nem veszhet el adat.
- Az oldalra szigorú tartalombiztonsági szabály (CSP) és `no-referrer` érvényes.

## Fejlesztés

Node.js 22+ szükséges. A böngészőben statikus fájlok futnak.

```bash
node serve.mjs                         # http://127.0.0.1:4173/
node check.mjs                         # kérdőívek és kiértékelés
node partial-test.mjs                  # részeredmények
node analysis-test.mjs                 # riportok, idősor
node backup-test.mjs                   # mentés, titkosítás, ütközés
node v4-test.mjs                       # szabályok, könyv, fejezetek, tudástár
node tests/crisis-test.mjs             # krízisblokk
node tests/backup-large-test.mjs       # nagyadatos mentés–visszaállítás (terapeutatárolóval és próbavisszaállítással)
node tests/browser-therapist-task-test.mjs  # terapeutamód: feladatfájl, PDF, próbavisszaállítás (Playwright)
node tests/content-audit-test.mjs      # tartalmi audit logikája
node tests/verify-sources-test.mjs     # forrásellenőrző logikája
node bundle.mjs                        # önálló PSYCHE.html (generált, nem commitolt)
node tools/content-audit.mjs           # tartalmi kimutatás: AUDIT-CONTENT.md, audit/content.json
node tools/verify-sources.mjs          # forrásellenőrzés (hálózat kell): audit/sources.json
```

A böngészős tesztekhez Playwright kell (`npm install --no-save --ignore-scripts playwright@1.56.1`):

```bash
node browser-test.mjs
node tests/browser-security-test.mjs
```

## Dokumentáció

- `docs/MASTER-PROMPT.md`: a fejlesztés teljes szabályzata és ütemterve.
- `AGENTS.md`: ennek tömör, mindig érvényes kivonata (a `CLAUDE.md` erre mutat).
- `ROADMAP.md`: mi készült el, mi nem, és mi a következő lépés.
- `AUDIT-CONTENT.md` és `audit/`: a tartalom mért állapota (generált).
- `AUDIT.md`: a kérdőív-adatlapok ellenőrzési állapota (generálja az `audit.mjs`).
- `CHANGELOG.md`: változásnapló.
- `DEVELOPMENT.md`: fejlesztői megjegyzések.
