# Biztonsági és adatépségi audit (10.48)

Dátum: 2026-12-16 · alap: `origin/main` 4a5958b · módszer: kódolvasás, szkriptmérések és eldobható mérőszkriptek (nem kerültek a repóba).
Kódot nem módosítottunk. Minden szám és kimenet a lenti parancsokból származik. Ahol csak kódolvasás volt, ott „kód alapján” jelzés áll.

Súlyosság: M = magas, K = közepes, A = alacsony, I = tájékoztató.

## Összegzés: top 10 kockázat

| # | Súly | Téma | Hely |
|---|------|------|------|
| 1 | M | A terapeutaösszefoglaló (nyomtatás/PDF) elhagyja a krízisblokkot, ha a krízisjelzésű eredmény nem a 3 legutóbbi közé tartozik | `src/features/therapist-report.mjs:12` |
| 2 | K | Közös eredet: minden `jtdevzero.github.io/*` oldal ugyanazt az IndexedDB-t és localStorage-t éri el; a testvéroldal CSP-je `script-src 'unsafe-inline'` | tárhely, `storage.mjs:4` |
| 3 | K | DES-II (disszociáció) nem vált ki krízisblokkot, pedig a szabályzat felsorolja | `src/features/crisis.mjs:10-17`, `docs/MASTER-PROMPT.md:56,117` |
| 4 | K | Terapeuta-tároló: nincs többlapos védelem (`rev`), az utolsó írás nyer, adat veszhet | `src/core/therapist.mjs:235-239`, `src/features/therapist.mjs:19-21` |
| 5 | K | A jelszó nincs Unicode-normalizálva: az NFC és az NFD alakú ékezetes jelszó eltérő kulcsot ad | `backup.mjs:137`, `src/core/therapist.mjs:17` |
| 6 | K | Krízisblokk hiányzik az Összehasonlítás, Eredményeim, idősor és profilkártya nézetből | `app.mjs:171` (pairView) és társai |
| 7 | K | Kvótahiba esetén általános „A mentés nem sikerült” üzenet, nincs kvóta-specifikus útmutatás és nincs `navigator.storage.persist()` | `app.mjs:81-87`, `storage.mjs:57` |
| 8 | A | `style-src 'unsafe-inline'` és nincs `frame-ancestors` (meta-CSP-ben nem is lehet) | `index.html:2` |
| 9 | A | Összefésülés: létezés alapú, időbélyeg-ütközésnél a bejövő elem eldobódik, a piszkozatnál a jelenlegi nyer a `updated` ellenére, nincs törlési jelző | `backup.mjs:116-128` |
| 10 | A | Pages `cache-control: max-age=600` + hálózat-első SW: telepítés után 10 percig vegyes (régi/új) modulverzió képzelhető el | `sw.js:197`, élő fejléc |

## (A) Éles oldal

Alap-URL: `https://jtdevzero.github.io/psyche/` (README.md:5, `tools/check-live.mjs:75`). A `gh api repos/jtdevzero/psyche/pages` hívást a proxy nem engedte (HTTP 403), ezért a Pages-beállítást (forráság, „Enforce HTTPS”) nem tudtuk közvetlenül lekérdezni. A HTTPS-t a válaszfejlécek igazolják (lásd lent).

Mért:

```
$ node tools/check-live.mjs
éles ellenőrzés: 162 fájl, gyorsítótár-név psyche-static-39ae5371de85 (https://jtdevzero.github.io/psyche/)     # kilépési kód 0
$ node tools/check-live.mjs --browser
éles ellenőrzés: 162 fájl, gyorsítótár-név psyche-static-39ae5371de85, böngészős füstpróba rendben (https://jtdevzero.github.io/psyche/)
```

- Az éles `sw.js` gyorsítótár-neve `psyche-static-39ae5371de85`, egyezik a repó `sw.js:1` értékével. A script minden előre töltött fájlt bájtra összevet a repóval: 162 fájl egyezik, típusuk helyes.
- curl-mérés (HTTP-kód, tartalomtípus, méret): `dm-sans.woff2` 200 `font/woff2` 89164 · `manifest.webmanifest` 200 `application/manifest+json` · `icon-192.png` 200 `image/png` · `icon-512.png` 200 `image/png` · `psyche.svg` 200 `image/svg+xml` · `src/generated/ch-en-ysq.mjs` 200 `text/javascript` · `src/generated/ch-de-apo.mjs` 200 · `content/i18n/{en,de}/results.json` 200 `application/json` · `content/i18n/de/ui.json` 200. A `ch-*.mjs` csomagok az `sw.js` előre töltött listájában vannak (160 elem), az en/de csomagok és fordítások a futásidejű `psyche-lang` gyorsítótárba kerülnek (`sw.js:150-151`).
- A feladatban említett `kb/prose/results.json` útvonal nem létezik a repóban. A valós fájlok: `content/i18n/{en,de}/results.json` és `content/i18n/{en,de}/prose/*.json` (mindkettő 200). Az `content/i18n/en/prose/cases.json` mérete 3 bájt (`[]`/`{}` jellegű üres tartalom), a repóban is 3 bájt: egyezik, de a fordítás üres (tartalmi, nem biztonsági kérdés).
- HTTPS: `strict-transport-security: max-age=31556952`, HTTP/2. A `cache-control: max-age=600`, a `server: GitHub.com`.
- CSP és `no-referrer`: csak `<meta>`-ban van (`index.html:2`), a Pages nem enged egyedi fejlécet. A check-live ezt ellenőrzi az élő HTML-ben. A válaszfejlécben nincs CSP, `X-Content-Type-Options`, `X-Frame-Options`. Ez a platform korlátja.
- Manifest: érvényes JSON, `name`, `start_url`, `scope`, SVG + 192 + 512 px PNG ikon.
- Régi hash-útvonalak: `node tests/browser-routes-test.mjs` (helyi): `OK: 69 nézet mind szerepel a listában, 159 útvonal-betöltés üres és feltöltött profilnál, régi útvonalakkal, konzolhiba nélkül`. Az éles oldalon csak a `#today` és a `#chapter9/ysq/ed` útvonalat töltötte be a `--browser` füstpróba, a többit éles oldalon nem mértük.
- Egyéni 404: `/404.html` nincs, a Pages alapértelmezett 404-oldalát adja (`curl` 404, 9379 bájt). Mivel az app hash-útvonalas, ez nem hiba.

Ismert hézag a mérésben: nem futtattunk valós mobilböngészőt és nem mértünk telepíthetőséget (PWA install prompt).

## (B) Adatbiztonság és adatépség

### Ellenőrzött, rendben

- Titkosítás: PBKDF2-SHA-256, 600 000 iteráció, 16 bájt só, AES-GCM-256, 12 bájt IV, mindkettő mentésenként friss véletlen (`backup.mjs:136-145`). Az iterációszám az OWASP 2023-as SHA-256-ra vonatkozó ajánlásának megfelel. Minimális jelszóhossz 12 karakter (`backup.mjs:141`, `settings.mjs:50`, `core/therapist.mjs:21`).
- Hibás jelszó: a `decrypt` kivételt dob (`OperationError`), a felület általános üzenetet ad („Nem sikerült a feloldás. Ellenőrizd a jelszót.”, `app.mjs:73`), részletet nem szivárogtat. A terapeutamódban „Hibás jelszó vagy sérült fájl.” (`core/therapist.mjs:32`).
- Mentés–visszaállítás: `node backup-test.mjs`: `OK 189 mérés, 63 piszkozat, titkosítás, ütközés, hibás fájlok`. `node tests/backup-large-test.mjs`: `OK nagyadat: 600 jegyzet, 1260 mérés, 3.2 MB, sima és titkosított körút veszteségmentes`.
- Régi mentések: `node tests/old-save-migration-test.mjs`: `régi mentések: OK (8 kiadás + titkosított + páros)`; `node tests/browser-old-save-test.mjs`: blob → lapos rekordok, rev 7 → 8, titkosított vault feloldása OK. Fixtures: `tests/fixtures/old-saves/` (10 fájl).
- Import: 50 MB felső korlát (`settings.mjs:63,86`), szigorú séma-ellenőrzés (`readProfile`, `backup.mjs:29-113`), `__proto__`-védelem (`!(k in Object.prototype)`), katalógus-ellenőrzött azonosítók. Az `ensureTest` csak ismert azonosítót tölt be (`loader.mjs:73`, `Object.hasOwn`).
- Többlapos használat (mért): két lap ugyanabban a böngészőkörnyezetben, ugyanazon profilon. Az A lap írása sikeres, a B lap (elavult `rev`) ír: `ERR conflict`, a B lapon megjelenik „Másik lapon változott a profil. A mentés leállt. Frissíts a folytatáshoz.”, a tárolóban csak az A lap adata van. Az ütközés tehát nem ír felül adatot (`storage.mjs:50-52`, `BroadcastChannel` + `rev`).
- Kvótahiba (mért, a `put` `QuotaExceededError`-ral szimulálva): az írás `ERR save`-vel elbukik, a tároló tartalma sértetlen, a következő sikeres írás átmegy.
- Privát mód: `?private=1` esetén nincs IndexedDB-írás és nincs `psyche-auto`/`psyche-intro` írás (`app.mjs:63,342,903`). Ha az IndexedDB nem érhető el, az app „Átmeneti mód” üzenettel fut tovább (`app.mjs:41,98`).
- Terapeutamód: elkülönített IndexedDB (`psyche-therapist-v1`), csak a lezárt tárolót őrzi (`core/therapist.mjs:219-239`), kód + álnév (`codeRe`, `thCheckAlias`: ≤ 30 karakter, nincs `@`/URL, < 5 számjegy), ügyfélenkénti törlés + újrazárás (`thDeleteClient`), importnál ismeretlen mezők kiszűrve (`thImportSession`, `thImportResult`), feladatfájl egyszer használható (nonce). Tesztek: `terapeutamód: OK`, `terapeutamód nagy adat: OK 6 ügyfél, 600 ülés, 72 eredmény, 0.55 MB`, `terapeutamód böngészőben: OK`.
- Eszközszintű kulcsok: `psyche-lang`, `psyche-theme7`, `psyche-mode`, `psyche-auto`, `psyche-intro`, `psyche-center-v1[-profil]` (csak titkosítatlan profilnál). Egyik sem tartalmaz személyes adatot. Hibatűrők (`try/catch`).

### Talált problémák

**B1 (K) Jelszó-normalizálás hiánya.** `backup.mjs:137` és `src/core/therapist.mjs:17` a nyers `TextEncoder` kimenetet használja. Mérve: ugyanaz a jelszó (`árvíztűrő-tükörfúrógép`) NFC alakban 22, NFD alakban 31 UTF-16 egység, és az NFD-vel a visszafejtés `OperationError`-ral bukik. Ékezetes magyar jelszavaknál ez eszközök/billentyűzetek között (macOS/iOS vs. Windows/Android) kizárási kockázat. A 12 karakteres minimum UTF-16 egységet számol (`😀`×6 elfogadva). Reprodukálás: `seal(x, nfc)` majd `unpack(f, nfc.normalize('NFD'))`. Javaslat: a `derive` előtt `password.normalize('NFC')`. Visszafelé kompatibilitás: a régi, NFC-ben készült mentések változatlanul nyílnak, az NFD-ben mentetteknél ismételt próbálkozás NFD-vel (két próba a visszafejtésnél). Ez mentés-/titkosításváltozás, külön kiadás és teszt kell hozzá.

**B2 (K) Terapeuta-tároló többlapos versenyhelyzete.** `thOpenStore.save` egyetlen `sealed` rekordot ír felül (`core/therapist.mjs:237`), `rev`, `BroadcastChannel` vagy verzióellenőrzés nincs (kód alapján; a csoport `psyche-v1` tárolójával szemben). Két lapon nyitott terapeutamódnál az utolsó írás elveszti a másik lap módosítását. Javaslat: `rev` mező a lezárt rekordban vagy külön kulcsban, ugyanaz az ellenőrzés, mint `storage.mjs:50-52`, és `BroadcastChannel`.

**B3 (K) Közös eredet.** A GitHub Pages projektoldalak ugyanazon az eredeten (`https://jtdevzero.github.io`) futnak. A testvéroldal, `https://jtdevzero.github.io/onismeret/` (200), az `index.html`-jében `script-src 'self' 'unsafe-inline'` CSP van, és az `oni.js` végigjárja a `localStorage`-et (`localStorage.key(i)`). Bármely ott futó script (vagy ott talált XSS) elérheti a `psyche-v1` IndexedDB-t, titkosítatlan profilnál olvashatóan, a terapeuta-tárolóból pedig a lezárt blobot. A beállítások szövege jelzi („Az ugyanazon webhelyen futó alkalmazások hozzáférhetnek a helyi tárhoz”, `settings.mjs:~123`). Javaslat: egyedi (al)domain a PSYCHE-nek vagy külön GitHub-szervezet, addig minden azonos eredetű oldalon CDN-mentesség, szigorú CSP, és a titkosítás javasolása a terapeutamódon kívül is. Nem ellenőrizhető: hány további projekt fut ezen az eredeten (`users/jtdevzero/repos` a proxyn nem érhető el).

**B4 (K) Kvótahiba kezelése.** `app.mjs:84-85`: bármely `db.write` hiba általános „A mentés nem sikerült. Exportáld az adataidat frissítés előtt.” üzenet, a `QuotaExceededError` nem különül el, nincs `navigator.storage.estimate()`/`persist()` hívás (grep: nincs találat). Az üzenet nem törlődik a következő sikeres mentéskor. A memóriabeli állapot a hiba után is elmarad a tárolótól, de a következő mentés újrapróbálja (mérve, rendben). Javaslat: kvótára külön üzenet és azonnali exportfelajánlás, `navigator.storage.persist()` kérése az első titkosított/első mentésnél, siker esetén az értesítés törlése.

**B5 (A) Összefésülés korlátai** (`backup.mjs:116-128`): (a) `add` csak az `időbélyeg` alapján von össze, azonos időbélyegű, eltérő tartalmú elemből a bejövő elvész; (b) piszkozatnál `{...incoming.drafts,...current.drafts}`: a jelenlegi nyer akkor is, ha a bejövő `updated` újabb vagy több választ tartalmaz; (c) nincs törlési jelző, a máshol törölt bejegyzés összefésüléskor visszatér; (d) a napló összefésülésénél a meglévő érték nyer (a kivétel az olvasási haladás). Ez tervezett, dokumentált viselkedés, de felhasználónak szóló magyarázat kell („az egyesítés nem töröl, nem frissít”). A „Teljes visszaállítás” nem érintett.

**B6 (A) Előre-kompatibilitás:** a `readProfile` csak az ismert mezőket másolja át (`backup.mjs:113`), egy újabb kiadás mentését régi kliensbe töltve az ismeretlen mezők csendben elvesznek. Javaslat: a kiadási jegyzetben jelezni, vagy figyelmeztetni ismeretlen mezőnél.

**B7 (A) Terapeuta-import:** (a) az ügyfélfájlra, visszaadott fájlra és feladatfájlra nincs méretkorlát (`src/features/therapist.mjs:100,107`, `therapist-task.mjs:17`), szemben az 50 MB-os saját-profil korláttal; (b) `thImportResult` a `d` mezőt csak JSON-másolja (`core/therapist.mjs:142`), alakját nem ellenőrzi, ezért egy hibás alakú (`d[k]` nem tömb) eredmény a `thSeries`-ben (`core/therapist.mjs:110`) TypeError-t okozhat; (c) `thDay(k.used)` (`src/features/therapist.mjs:139`) érvénytelen `used` értéknél `RangeError`-t dob és a nézet összeomlik; (d) a mutáció a mentés előtt történik (`thImportReturn` → `thPersist`), mentési hiba után a memória és a tároló eltér. Mind csak a helyes jelszóval megnyitott fájlnál jelentkezik, ezért alacsony.

**B8 (A) Álnév:** `thCheckAlias("Kiss Béla")` elfogadja (a `tests/therapist-large-test.mjs` „ISMERT ELTÉRÉS alias-teljesnev”). Az AGENTS.md szerint teljes név nem tárolható; csak a felületi figyelmeztetés védi (`src/features/therapist.mjs:83`). Technikailag nem szűrhető megbízhatóan, a jelenlegi megoldás elfogadható, de a bevezető szöveg maradjon feltűnő.

**B9 (A) Zárolás:** az automatikus zárolás 5 perc (`app.mjs`, `idle()`), csak `pointerdown`/`keydown`/`input`-ra nullázódik. Nincs `visibilitychange`-alapú zárolás: elrejtett lapon a feloldott adat 5 percig a memóriában marad. A terapeutamód a `scroll`-ra is nullázza (`src/features/therapist.mjs:25`). A „Törlés” (`settings.mjs:122`) a kulcsokat törli, de nem hív `deleteDatabase`-t, a böngésző a lemezen a régi lapokat még őrizheti (tárolóréteg-korlát, nem szkriptes javítás). A titkosított profilnál az újraírás új sót ad, ami a régi blobot logikailag felülírja.

**B10 (A) Teljesítmény:** minden mentés új sóval újra levezeti a kulcsot. Mérve ebben a környezetben (Node): kb. 184 ms / 600 000 iteráció. Lassú telefonon ennek többszöröse minden automatikus mentésnél. A mentési sor sorba állít (`storage.mjs:44`), így a felület nem akad, de az akkumulátor és a `beforeunload` figyelmeztetés (`app.mjs:59`) hosszabban fennáll. Javaslat: a levezetett kulcs gyorsítótárazása a munkamenet idejére és új IV mentésenként (AES-GCM IV-ja így is egyedi marad). Titkosítási változás, ezért külön kiadás kell.

## (C) Biztonság

- **Hálózat:** `grep -n "fetch(\|XMLHttpRequest\|sendBeacon\|WebSocket\|EventSource\|new Image\|importScripts"` a futásidejű fájlokon: egyetlen `fetch` van az app kódjában, `loader.mjs:77` (`./content/i18n/<nyelv>/tests/<azonosító>.json`, azonos eredet, az azonosító `Object.hasOwn`-nal védett, a nyelv `LANGS`-ból), a másik kettő az `sw.js:186,197`. Nincs analitika, követő, CDN, külső szkript. A külső hivatkozások csak felhasználó által követett linkek (PubMed, kiadói oldalak), `rel="noopener noreferrer"` (`chapter.mjs:101`, `studio9.mjs:25`, `fragments.mjs:33`), a `target="_blank"` minden találatnál ilyen. CSP: `connect-src 'self'`, `form-action 'none'`, `base-uri 'none'`, `object-src 'none'`, `default-src 'self'`, a script nem enged `unsafe-inline`/`unsafe-eval`-t (`index.html:2`; a `tests/escape-fuzz-test.mjs` ellenőrzi). A `PSYCHE.html` CSP-je: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:` (mérve a `node bundle.mjs` kimenetén, nincs `connect-src`, tehát `default-src 'none'` zár).
- **Service worker:** csak azonos eredetű GET-et kezel; az előre töltött lista fix, a nyelvi csomagok regexszel szűkítettek (`sw.js:150`). Hálózat-első stratégia, offline gyorsítótár-tartalék. A `fetch(e.request)` az alapértelmezett HTTP-gyorsítótárat használja, a Pages `max-age=600` fejlécével (A10). Install: `cache.addAll` egy 404 esetén az egész telepítés elbukik (az új SW nem aktiválódik; a régi marad), ezt a `check-live` és a `stamp-sw --check` fogja.
- **XSS/escape:** a futásidejű fájlokban sok `innerHTML`/`panel(` használat van (pl. `app.mjs` 61 sor, `studio9.mjs` 13, `life.mjs` 10; `grep -c` kimenet). A felhasználói (jegyzet, cél, napló), importált (címke, `h`, `d[k][0]`) és terapeutamódos (álnév, kód, jegyzet, címke) szövegek `esc()`/`thEsc`/`escMd`/`e9`/`clean` függvényeken mennek. A mintaszerű grep (`${…text|note|alias|code|…}`) az `esc` nélküli találatoknál a program által generált, állandó szövegeket mutatta (`practiceLabels`, `weekPrompts` stb.), felhasználói adatút esc nélkül nem találtunk. Tesztlefedettség: `node tests/escape-fuzz-test.mjs`: `mezők kitöltve: 74 · űrlapok elküldve: 25 · útvonal-hash próbák: 280 · nézetek: 70 … OK: escape-fuzz — nincs script-végrehajtás, nincs konzolhiba, CSP és no-referrer megvan`; `node tests/browser-security-test.mjs`: `OK: CSP él, XSS-próba 7 nézeten, krízisblokk eredménynézeten`. Korlát: a `clean(...)` használata (a `clean` a megbízható, repóbeli szövegre való) és az esc nélküli sablonok kézi áttekintése mintavételes volt, nem teljes szintaktikai elemzés. Javaslat: statikus szabály a CI-ban (pl. tiltott `innerHTML = ` felhasználói mezővel), vagy `trusted-types` jellegű kényelmi csomagoló.
- **Függőségek:** nincs `package.json`, nincs futásidejű függőség; a CI a Playwrightot telepíti `--no-save --ignore-scripts` kapcsolóval (`playwright@1.56.1`).
- **Titok a repóban:** fájlokon mintakeresés (GitHub/AWS/Google/Slack/OpenAI-tokenminták, privát kulcs fejléc, `api_key|secret|password|token = '…'`): csak két fiktív teszt-jelszó (`backup-test.mjs:20`, `tests/backup-large-test.mjs:24`). Git-történet: 204 commit (`git rev-list --all`), a `git log --all -p -G"…"` találata üres, a hozzáadott fájlnevek közt nincs `.env`/`.pem`/`.key`/`credential` jellegű fájl. Információ: a commitszerzők közt egy valódi személyes e-mail-cím látszik (publikus repó, `git log --format=%ae`), ezt a tulajdonos döntse el (`git config user.email` noreply-re váltása a továbbiakra).
- **GitHub Actions** (`.github/workflows/`): `verify.yml` és `live-check.yml`, mindkettő `permissions: contents: read`, nincs titok, nincs `pull_request_target`, nincs harmadik fél által írt művelet az `actions/*`-on kívül. Hézagok: (a) az `actions/checkout@v4` és `actions/setup-node@v4` címkére, nem commit-SHA-ra van rögzítve (A); (b) nincs Dependabot/CodeQL beállítás (`.github/` csak a két munkafolyamatot tartalmazza) (I); (c) `tests/start-why-test.mjs` és `tests/browser-start-why-test.mjs` nincs a `verify.yml`-ben (A, a lefedettség elveszhet); (d) a `live-check.yml` hibánál csak piros futást ad, nincs automatikus visszaállítás (az AGENTS.md szerint kézi revert-PR). A `main` ág védelmét és a kötelező CI-t a repó-beállításokban nem tudtuk lekérdezni.
- **Clickjacking:** meta-CSP-ben nem adható `frame-ancestors`, a Pages nem enged fejlécet, így az oldal beágyazható. Javaslat: JS frame-busting nem ajánlott; a B3 megoldása (saját domain és fejlécet adó CDN/proxy) ezt is megoldja. Alacsony, mert nincs hitelesített művelet, de a krízisblokk-/titkosítási felületen a UI-átfedés elvben lehetséges.
- **CSP `style-src 'unsafe-inline'`** (`index.html:2`): a stíluslapon kívüli beágyazott stílusok (SVG-attribútumok, `style=`) miatt kell. A szkript-injekció ellen nem véd, de a stílus-alapú adatkiszivárgást (pl. CSS-szelektoros) csak a `connect-src`/`img-src 'self'` korlátozza. Elfogadható, jelezve.

## (D) Krízisblokk-lefedettség

Mért: `node tests/crisis-matrix-test.mjs`: `OK: krízismátrix – 6 feltétel × 8 felület, 3 nyelv, 766 ellenőrzés`, ismert eltérés nélkül; `node tests/crisis-test.mjs` OK; `node tests/browser-security-test.mjs` OK (blokk eredménynézeten és kérdés közben).

Lefedett felületek (hívási helyek): eredmény (`app.mjs:448`), részeredmény (`:271`), kérdésnézet (`:322`), szintézis (`:599`), ajánlások/központ (`:773`), riportok (`:628` → `report-book.mjs:22`, a nyomtatott/PDF riportban is), Ma/Miért (`start-why.mjs:48,84`, legutóbbi mérésenként), terapeuta-ügyfélnézet (`therapist.mjs:127`, a három legutóbbi krízisjelzésű eredmény), terapeuta-feladat kitöltése (`therapist-task.mjs:45`), terapeuta-összefoglaló (`therapist-report.mjs:15`). Nyelvek: hu/en/de, a `crisis-i18n.mjs` külön modulban, betöltési hibánál magyar tartalék, a blokk nem marad el. Módszerleírás-ellenőrzés hu/en/de szövegekre és a PHQ-9/AUDIT fejezetekre fut. A szám (116-123, 112) ellenőrzése a tulajdonos közlése szerint megtörtént.

### Hézagok

**D1 (M) Terapeuta-összefoglaló elhagyja a blokkot.** `src/features/therapist-report.mjs:12`: `results.slice(-3)` az időrend szerinti három legutóbbi eredményt veszi, és csak ezek `crisis` mezőjét nézi. Mérve (eldobható szkript): PHQ-9 `['self-harm']` jelzéssel, majd három GAD-7 jelzés nélkül: `withNotes false crisis block in report: false`, `withNotes true crisis block in report: false`. A kliensnézet (`therapist.mjs:127`) viszont mutatná. A `crisis-matrix-test` ezt nem fedi: a terapeutafelületet csak ügyfélnézettel és egyetlen eredménnyel próbálja. Javaslat: a riportban az összes (vagy minden tesztből a legutóbbi) krízisjelzés egyesítése, és matrix-teszt „régi krízis + újabb ártalmatlan eredmények” esettel.

**D2 (K) DES-II.** `docs/MASTER-PROMPT.md:56,117` és az AGENTS.md felsorolja a disszociációt, de `src/features/crisis.mjs:10-17` csak a PHQ-9-et és az AUDIT-ot ismeri; a `des` kérdőívhez (`catalog.mjs`: „DES-II · Disszociáció”) nincs krízisfajta, a tesztmátrix sem fedi. A küszöb klinikai határérték, ezért AGENTS.md szerint csak publikált forrásból és „helyi fordítás nem validált” jelzéssel vezethető be: ez tulajdonosi/tartalmi döntés (a javasolt forrás a DES-II szakirodalma; a pontos határt itt nem állítjuk). Addig a MASTER-PROMPT és a kód eltér: vagy a küszöb és a blokk, vagy a szabályzat pontosítása kell.

**D3 (K) További nézetek, ahol PHQ-9/AUDIT érték látszik krízisblokk nélkül** (kód alapján, nem böngészőben mérve): Összehasonlítás (`app.mjs:171` `pairView`, 0 `crisis` találat a függvényben), Eredményeim/előzmények listája, idősor (`src/features/series.mjs`), profilkártya (`src/features/profile-card.mjs`), kérdőív-információs lap. A blokk az eredményoldalon és a Ma nézeten megjelenik, ezért a hiányzó felületek másodlagosak. Javaslat: a `crisisKindsOfRow` kiterjesztése az említett nézetekre vagy legalább egy kis közös „támogatás” sorra, a crisis-matrix felületlistájának bővítése.

**D4 (A) Csomagolt PSYCHE.html (`file:`)** a nyelvet magyarra kényszeríti (`crisis.mjs`, `crisisLang`), ez szándékos és tesztelt; en/de felhasználónak a bundle-ban magyar blokk jelenik meg (a blokk megvan, csak nyelve más).

**D5 (A) Krízis-kapcsolók:** kód- és stíluslap-szintű ellenőrzés a tesztben (nincs kikapcsoló paraméter, nincs `display:none`). A `thLock` után a nézet újrarenderelődik, a blokk állapota nem tárolt.

## Nem ellenőrizhető, vagy nem ellenőriztük

- A Pages beállításai (forráság, „Enforce HTTPS”, egyedi domain) és a `main` ág védelme: a `gh api` hívást a proxy tiltotta.
- Az azonos eredeten futó többi projekt száma és tartalma (`users/jtdevzero/repos` nem érhető el); csak a `/onismeret/` oldalt néztük meg.
- Valós mobil- és Safari-/Firefox-viselkedés (privát mód, ITP 7 napos tárhelytörlés, iOS-PWA tárhelykvóta). A kvóta- és versenyhelyzet-méréseink Chromiumban, szimulált hibával futottak.
- Terapeutamód többlapos versenyhelyzete: kód alapján, nem mértük.
- Az éles oldal teljes hash-útvonal-lefedettsége (csak helyi `browser-routes-test` és az éles `#today` + `#chapter9/ysq/ed`).
- Az `esc()` teljes lefedettsége szintaktikai elemzéssel: a fuzz-teszt és a mintavételes grep kiegészíti egymást, de bizonyíték nincs arra, hogy minden jövőbeli út biztonságos.
- A számok (116-123, 112) és a kérdőív-források ellenőrzése: a tulajdonos közlésére hagyatkozunk; `tools/verify-sources.mjs` hálózati futását nem végeztük.
- A `browser-chapter-test` és a teljesítménymérés nem futott (a keret szerint CI-ra marad).

## Futtatott parancsok

`node check.mjs` · `node partial-test.mjs` · `node analysis-test.mjs` · `node backup-test.mjs` · `node v4-test.mjs` · `node bundle.mjs` · `node tests/{escape-fuzz,crisis-matrix,crisis,old-save-migration,backup-large,therapist,therapist-large,check-live,perf-budget}-test.mjs` · `node tests/browser-{routes,old-save,security,offline,therapist}-test.mjs` · `node tools/check-live.mjs [--browser]` · `curl` az éles fájlokra · eldobható Playwright- és Node-mérőszkriptek (többlapos írás, kvótahiba, NFC/NFD, terapeuta-riport). Mind zöld/OK volt; a mérőszkriptek nem kerültek a repóba.


**D2 megoldva (10.63).** A 30-as DES-II szűrő-határ forrása Carlson és mtsai 1993 (PMID 8317572, DOI 10.1176/ajp.150.7.1030); `crisisKinds` a `des` kérdőívre `dissociation` fajtát ad (tételátlag ≥ 30), „nem diagnózis” és „helyi fordítás nem validált” jelzéssel, a tesztmátrixban lefedve.
