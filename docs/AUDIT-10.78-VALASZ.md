# A 10.78-as külső audit megállapításai: állapot és bizonyíték

Az audit dátuma 2026-12-17. Alap: 10.78 (`110ea94`). Az állapotot a repó aktuális tartalmával vetettük össze; a hibákat saját próbával reprodukáltuk, mielőtt javítottunk. A már működő funkciók megmaradtak.

| Pont | Megállapítás | Önálló ellenőrzés | Állapot | Kiadás / PR | Bizonyíték |
|---|---|---|---|---|---|
| R1 | Újranyitás utáni első írás | Megismételve (`storage.mjs`, szimulált IndexedDB) | rendben volt, megőrizve | – | meglévő tárolóteszt |
| R2 | Rövidülő piszkozat jelzése a teljes visszaállításnál | Megismételve a mellékelt mintával | rendben volt, megőrizve | – | `backup-test.mjs` |
| J1 | Csak a jelölés tér el: elveszett | **Reprodukálva** (`flags` → `[]`) | javítva | 10.79, #65 | `backup-test.mjs` (J1, 5 eset), `tests/browser-import-test.mjs` |
| J2 | Olvasási haladás / útvonal bővül, az elemszám nem | A mentési eredmény **helyes volt**; a gomb nem érzékelte | javítva (`diffProfile`) | 10.79, #65; böngészős próba 10.81, #66 | `backup-test.mjs`, `tests/browser-import-test.mjs` (olvasási haladás, új gyakorlat, új kész nap, ismétlés) |
| J3 | Egy vitás tétel miatt kieső válaszok | **Reprodukálva** (a 2. helyi válasz elveszett) | javítva: motor 10.79; tételes felület 10.81 | #65, #66 | `backup-test.mjs`, `tests/browser-import-test.mjs` |
| Mobil: `scrollTo(0,0)` | Automatikus lépésnél ugrik a nézet | Kódból azonosítva | javítva | 10.82, #67 | `tests/browser-question-ux-test.mjs` |
| Mobil: közvetlen Részpontok | Két elem megnyitása kell | Kódból és képpel azonosítva | javítva (külön gomb, külön doboz) | 10.82, #67 | `tests/browser-question-ux-test.mjs`, `tests/visual/reszpontok.png` |
| Mobil: 200 % szöveg | Nem volt mérve | – | közelítő teszt (gyökér betűméret) | 10.82, #67 | `tests/browser-question-ux-test.mjs` |
| Mobil: képpár-regresszió | Nem volt | – | eszköz + referenciák (kézi átnézésre) | 10.82, #67 | `tools/visual-pairs.mjs` |
| „Kész” státusz: 0 | A leltár szerint nincs kész fejezet | A kapu feltételei automatikusak, a lektorálás emberi | a tulajdonos jóváhagyta, és közölte a szakpszichológusi lektorálást | 10.83, #68 | `tools/content-audit.mjs` (264/264 kapu) |
| Fejezetenkénti audit | 264 soros bizonyíték, ábra nélküliek indoklása | – | elkészült | 10.84 | `docs/MINOSEG-AUDIT.md`, `tests/quality-audit-test.mjs` |
| Megosztás | Külön riport és teljes mentés | A profilmentés alapból ki volt pipálva | alapból csak a riport; felirat mondja, mi hagyja el az eszközt | 10.85 | `tests/browser-email-share-test.mjs` |
| Útvonalak 7/30 | Csak általánosított tárolás után | A mentés 14 hosszt erőltetett | tárolás/import általánosítva (7, 14, 30); **tartalom még nincs** | 10.85 | `backup-test.mjs` |

## Saját kiegészítések
- Az audit mintája a J2-nél a mentési eredményt méri, a gombot nem: a böngészős próba (`tests/browser-import-test.mjs`) ezt fedi.
- A kezdőlap képpár-referenciája a kiadás számát is tartalmazza, ezért kiadásonként eltér (várt).
- A Crossref néhány rekordja felcseréli a név- és vezetéknevet; a forrásellenőrző ezt kezeli.

## Nem történt meg / nem ellenőrzött
- Valódi iOS/Android készülék, VoiceOver és TalkBack, böngészőbeli betűméret-beállítás, német felirat 200 %-nál.
- A 7 és 30 napos útvonal tartalma (napi lépések) és felülete: csak a tárolás készült el.
- Gyors/részletes eredményolvasat, visszakövethető portré és kapcsolati térkép, adaptív programok (audit 11.2–12.5): nem kezdtük el.
- `app.mjs` szétbontása (kérdőívvezérlés, fókusz, útvonalkezelés): nem készült el; az import számítása leválasztva (`planImport`).
- A hu szöveg lektorálása a tulajdonos közlése; en/de anyanyelvi átnézés nincs; a forrásellenőrzés nem bizonyítja az állításegyezést.
