# Eszköz- és böngészőaudit: működik-e mindenhol?

Mérés dátuma: 2026-12-16. Alap: `origin/main` (10.35 után). Kódot nem módosítottam, csak mértem. Minden szám a mérőszkriptek kimenetéből jön; a nyers adat az `audit/eszkozok-merese.json` fájlban van. A mérőszkriptek és a képernyőképek a munkamenet ideiglenes mappájában készültek, a repóban nincsenek (a mérés a `tests/lib-server.mjs` és `tests/lib-routes.mjs` segítségével újraépíthető).

## 1. Mit mértem és mivel

| Elem | Beállítás |
|---|---|
| Motor | Playwright, Chromium 158 (Google Chrome for Testing). Firefox és WebKit **nincs telepítve** (`/opt/pw-browsers/firefox-1543`, `webkit-2359` hiányzik), ezért ezeken nem mértem, és nem telepítettem semmit. |
| Nézetek | A `tests/lib-routes.mjs` mind a 78 útvonala üres profillal, +3 adatnézet feltöltött profillal (81 egyedi útvonal). A feltöltött profil a tesztek fiktív mintaprofilja. |
| Viewport | 320×568, 360×740, 390×844, 768×1024, 1024×768, 1280×800, 1920×1080, plusz fekvő telefon 844×390. Érintéses emuláció, 768 px alatt mobilprofil. |
| Nyelv × téma | hu: mind a 7 viewporton porcelain és obsidian; en és de: 360, 768, 1280 px, mindkét téma; aurora: 390 és 1280 px (hu). |
| Szövegméret | 200%-os gyökér-betűméret 1280 és 390 px-en (hu, mindkét téma, üres és feltöltött), és 320 px-en feltöltött profillal. |
| Csökkentett mozgás | `prefers-reduced-motion: reduce`, 390 px, üres és feltöltött profil. |
| Egyéb | csak billentyűzet (Tab, Enter), A4 PDF nyomtatás, offline működés service workerrel, telepíthetőség, az önálló `PSYCHE.html` `file://` alatt. |

Összesen **68 konfiguráció**, **5409 nézetbetöltés** (útvonalváltás a futó alkalmazásban). Mérés nézetenként: vízszintes túlcsordulás, a viewporton kívülre lógó elemek, levágott szöveg (`overflow:hidden` mellett nagyobb tartalom), érintési célpont mérete, a ténylegesen megjelenített szövegek kontrasztja (az elem és az ősei háttere átlátszósággal összekeverve; színátmenetes háttéren nem számol), konzolhiba és figyelmeztetés, 4xx/5xx és megszakadt kérés, betöltési idő, h1 jelenléte, mozgó elemek száma.

## 2. Összegzés számokkal

| Mutató | Eredmény |
|---|---|
| Nézetbetöltés | 5409, ebből időtúllépés vagy betöltési hiba: **0** |
| Vízszintes túlcsordulás (az oldal szintjén) | **0** / 5409 (320 px-en és 200%-os szövegmérettel is) |
| Viewporton kívülre lógó, nem görgethető elem | **0** |
| Konzolhiba | **0**. Egyetlen figyelmeztetés van: "Service Worker registration blocked by Playwright" (a mérés blokkolta a service workert, nem alkalmazáshiba) |
| 4xx/5xx vagy megszakadt hálózati kérés | **0** (az ismeretlen útvonal is a kezdőlapra esik vissza) |
| Betöltési idő nézetváltásnál | medián 59 ms, 95. percentilis 155 ms, maximum 509 ms (n = 5409). Leglassabb mediánnal: #result 219 ms, #chapter9/ysq/ei 187 ms, #sources8 159 ms. Egy nézet sem lépte át az 1,5 s-ot. |
| Levágott szöveg gyanú | 14 útvonal, szinte csak 320 px-en (lásd 4. pont, kozmetikai) |
| Igazolt kontrasztprobléma | 2 útvonal (#therapist, #thtask), világos témában |
| 44 px alatti érintési célpont | **mind az 5409 nézetben** van legalább egy (a nem szövegközi elemek: összesen 101 925 előfordulás); 24 px alatti: 313 nézet×viewport cellában |
| `tools/contrast-check.mjs` | 96 pár, 0 hiba, legkisebb arány 4,07:1 |
| Csökkentett mozgás | normál módban 52/81 nézetben van animált elem (legfeljebb 91 elem), `reduce` mellett **0**/159 |
| Billentyűzet | 18 vizsgált nézet-viewport futás (≈80 Tab-megállóval): fókuszcsapda **0**, hiányzó fókuszjelzés **0**; WHO-5 teljesen billentyűzettel kitölthető (5/5 válasz, 89 Tab) |
| Offline | service worker átveszi a vezérlést az első betöltés után, 160 elem a gyorsítótárban, minden magyar nézet hálózat nélkül betölt |
| Telepíthetőség | a manifest érvényes, 192 és 512 px PNG ikon a megadott méretben, a Chrome telepíthetőségi hibája csak "in-incognito" (a mérőkörnyezet miatt) |
| Nyomtatás (A4 PDF) | 15 nézet, 794 px-en vízszintes túlcsordulás nélkül; fej, menü, gombok rejtve; 1 hibás (sötét téma, #portrait) és 1 pazarló (#result 18 oldal) |
| `PSYCHE.html` file:// alatt | 4 profil/nyelv/téma kombináció, 81 útvonal: üres nézet vagy konzolhiba **0**; az en/de választás nem fordít (lásd 8. hiba) |

## 3. A legsúlyosabb hibák

Súlyosság: **blokkoló** = a funkció használhatatlan, **közepes** = jól látható, megkerülhető, **kozmetikai**.

### 1. Terapeutamód világos témában olvashatatlan (blokkoló)
- Nézet: `#therapist`, `#thtask`. Viewport: mind a 8 (a 320 px-től az 1920 px-ig), téma: porcelain (világos), nyelv: hu, en, de. Sötét (obsidian, aurora) témán rendben van.
- Lépések: világos téma, Beállítások → Terapeutamód (`#therapist`).
- Mért: a h1, a "Mielőtt bekapcsolod" h3, a figyelmeztető lista, a jelszómezők feliratai és az "Elolvastam, és vállalom" jelölőnégyzet felirata rgb(207,216,227) színű, fehér (255,255,252) és halványzöld (239,246,242) alapon: **1,31–1,44:1** (kell 4,5:1, nagy szövegnél 3:1). A tájékoztatás és hozzájárulás szövege, vagyis a jogi lényeg gyakorlatilag nem látható. A jelszómezők és feliratok egy sorba folynak össze (nincs elválasztás), az űrlap rendezetlen.
- Képernyőkép: `shots2/therapist_1280_light.png` (1280×800, világos téma): a fehér felületen alig látszó cím és lista, az "Új jelszó" felirat a beviteli mezőbe ütközik.
- Javaslat: a nézet a sötét téma világos szövegszínét használja világos felületen; a tokenekből (`--ink`, `--muted`) kell színt venni, az űrlapot `label`+mező blokkba rendezni, és felvenni a `tests/contrast-test.mjs` tokenpárjai közé a terapeutamód felületeit.

### 2. Sötét téma nyomtatásban: sötét szöveg sötét felületen (közepes)
- Nézet: `#portrait` (Profilom 360°), nyomtatás A4-re, sötét témából. A `@media print` blokk `body.dark` szabálya a szöveget sötétre kényszeríti, az atlasz felülete viszont `print-color-adjust:exact` miatt sötét marad: a kiválasztott terület neve és leírása sötét a sötéten.
- Képernyőkép: `print/big_portrait-1.png` (PDF első oldala): a körkörös ábra alatti "Feltöltődés" cím és szövege alig látszik.
- Javaslat: nyomtatásban az atlasz felülete is világos legyen, vagy a szövege maradjon világos; a nyomtatási teszt nézze meg mindkét témát.

### 3. Vissza- és hivatkozás-címkék 19–21 px magasak (közepes)
- Nézet: gyakorlatilag mindenhol: `a.tag` hivatkozások ("← Szünet" a kérdőívben 19–21 px, "← Tesztkönyvtár", "Célok és profil →", "Összehasonlítás →", "Riport készítése →", "2. profil" stb. 19 px magasak). A WCAG 2.2 AA 2.5.8 szerint 24×24 px a minimum (szövegközi hivatkozás kivétel; ezek önálló sorban vagy sávban vannak).
- Egyéb: a fejléc "PSYCHE" márkahivatkozás 32 px, a téma gomb 33 px, az alsó menü fülei 42 px; a "Tempó" / "Élő részpontok" összecsukók 23–26 px; az `input#auto` (automatikus továbblépés) 23 px; az `input` "Mérés kiválasztása" (#center) 18 px magas. Az AGENTS.md 44 px-es célpontot ír elő: **mind az 5409 betöltésben** van ennél kisebb elem.
- Javaslat: `.tag` hivatkozásnak `min-height:44px` és `display:inline-flex; align-items:center`; a fejléc márkát és a téma gombot 44 px-re.

### 4. Nincs "ugrás a tartalomra" hivatkozás, 8 megálló a tartalom előtt (közepes)
- Minden nézet. Billentyűzettel az első tartalmi elem a **9.** Tab-megállónál van (márka, 5 menüpont, Keresés, Téma). Útvonalváltás után a fókusz a `main`-re kerül, ez jó, de oldal-újratöltésnél vagy külső belépésnél nincs rövidítés.
- Javaslat: első elemként rejtett, fókuszra előbukkanó "Ugrás a tartalomra" hivatkozás a `main`-re.

### 5. Kérdőívkitöltés billentyűzettel: kérdésenként ≈18 Tab (közepes)
- Nézet: `#test/who5`. A válaszlehetőségek külön gombok, nincs rádiócsoport nyílbillentyűs navigációval. A WHO-5 (5 tétel) 89 Tab-lenyomással tölthető ki (5/5 válasz, Enter). Hosszabb kérdőívnél (YSQ 110 tétel) ez nehézkes.
- Javaslat: `role="radiogroup"` és nyílbillentyűs navigáció (egy Tab-megállás kérdésenként), számjegy-gyorsbillentyű.

### 6. Offline en/de nyelven az első használat magyarra esik vissza (közepes)
- Nézet: `#info/ysq`, `#test/who5`, `#chapter9/ysq/ei` en és de nyelven, hálózat nélkül. A `content/i18n/<nyelv>/tests/*.json` és a `src/generated/ch-<nyelv>-*.mjs` csomagokat a service worker futásidőben tölti a nyelvi gyorsítótárba, előre nem. Ha a felhasználó online még nem nyitotta meg a nézetet az adott nyelven, offline csendben magyar szöveget kap (mérés: a "← Szünet / Fókusz / Teljes képernyő" feliratok magyarok maradnak, online ugyanott "← Break / Focus / Full screen"). Egyszeri online megnyitás után a nézet offline is angolul működik.
- Javaslat: a nyelv választásakor a kiválasztott nyelv kérdőív- és fejezetcsomagjainak háttérben előtöltése, vagy az offline állapotjelzőben "az en/de nézetek csak egyszeri online megnyitás után érhetők el offline".

### 7. 13 nézetnek nincs `h1`-je (közepes, hozzáférhetőség)
- Útvonalak: `#info/ysq`, `#test/who5`, `#review/who5`, `#preview/who5`, `#compare`, `#history`, `#map/0`, `#reports`, `#notes`, `#settings`, `#intro`, `#result/…`, `#compare/ysq` (390 px, hu, mérve). A képernyőolvasós címnavigáció ezeken nem talál első szintű címet.
- Javaslat: minden nézetnek pontosan egy `h1` (vizuálisan lehet `h2`-méretű).

### 8. PSYCHE.html (file://) en/de nyelven magyarul marad (közepes)
- Lépések: `PSYCHE.html` megnyitása, nyelv en vagy de. A `<html lang>` en/de lesz, a felület szövege magyar marad, mert a futásidejű fordító és a tudástár-fordítás file: alatt nem tölt (app.mjs: `location.protocol!=='file:'`). A magyar mód hibátlan.
- Javaslat: a nyelvválasztót file: alatt rejteni vagy jelezni, hogy az önálló fájl csak magyar; a `lang` attribútum ne változzon.

### 9. Verziófelirat-eltérés (kozmetikai)
- `#today` és `#center` kis felirata "PSYCHE 10.2", a lábléc és a #library kapu "PSYCHE 10.3", a repó viszont a 10.35-nél tart (app.mjs 761. és 918. sor).
- Javaslat: egyetlen verziókonstans, vagy a felirat elhagyása.

### 10. Banner kontúrja 320 px-en és profilkártya 320 px-en (kozmetikai, nem igazolt szövegvesztés)
- `#library`, `#library10`, `#studio9`, `#lesson9/…`, `#chapter9/…`, `#insight9`, `#plan9`: `section.banner9` és `a.gate9` tartalma 341 px, a doboz 301 px, `overflow:hidden`. A képernyőképen (`shots2/library10_320.png`) a szöveg teljes, valószínűleg a dekoratív ábra lóg ki. `#card` feltöltött profillal 320 px-en: a `section.card10` belső szélessége 376, a doboz 269 px, a képernyőkép (`shots2/card_seed_320.png`) tetején rendben van, a lejjebbi ábrákat kézzel érdemes megnézni.
- Javaslat: 320 px-en vizuális ellenőrzés; ha az ábra vágja a feliratot, `overflow:clip` helyett törés.

### További megfigyelések
- **A4 nyomtatás, eredménynézet:** az `#result/…` (YSQ-L, 19 skála, két mérés) 18 oldal; az első oldal alsó fele üres (a "Mi változott?" blokk új oldalra törik). A "← Eredményeim" és az "Összehasonlítás →" hivatkozás megjelenik a papíron. Javaslat: a `.row > a` hivatkozásokat és a navigációs elemeket `@media print` alatt rejteni, a törést a blokkon belül engedni (kozmetikai).
- **#book7 kontraszt:** a mérés 2,4–4,1:1 közötti, de a mérések egymástól eltérnek ugyanarra az elemre, ezért a felvétel feltehetően áttűnés közben készült (mérési műtermék). Nem erősítem meg hibaként; kézi ellenőrzés kell.
- **Asztali, világos témájú oldalak lábléce és címei kontraszt:** a mérő 1,4:1 és 3,25:1 értéket jelzett a `#search`, `#start`, `#progress` stb. nézeteken, de a képernyőkép (`shots2/search_1280_light.png`) rendben van: az oldalháttér színátmenet, amelyet az eszköz nem tud kiértékelni. Nem hiba.
- **Átfedés/eltakarás:** az átfedés-heurisztika 121 különböző elempárt jelölt (a rögzített alsó menü, az összecsukott `details` tartalma miatt zajos), ezekből egyet sem tudtam kézzel igazolni, ezért nem listázom hibaként. Kézi ellenőrzés: #chapter9/…, #read/ysq.
- **Meta:** nincs `apple-touch-icon`, nincs maszkolható (maskable) ikon a manifestben, nincs `<meta name="description">` és `color-scheme`. A manifest `theme_color` #143e41, az index.html `theme-color` #143e41, futáskor a meta `#f6f5ef` (a téma szerint változik; a rendszer címsor színe a manifestből eltérhet telepített módban).
- **Jó:** nincs fókuszcsapda, nincs hiányzó fókuszjelzés (a globális 3 px-es borostyán körvonal minden mért megállónál megjelent), a csökkentett mozgás teljes, nincs hálózati hiba, nincs konzolhiba, nincs vízszintes túlcsordulás 320 px-en és 200%-os szövegmérettel sem, a krízisblokk a tesztekben meglévő, ezt itt külön nem mértem.

## 4. Nézet × viewport táblázat

Jelmagyarázat: **ok** = nincs mért hiba az adott viewporton (a nyelv × téma × profil összes konfigurációjában); **C** = igazolt kontrasztprobléma; **T** = 24 px alatti, nem szövegközi érintési célpont; **K** = levágott szöveg gyanú (lásd 10. hiba); **O** = vízszintes túlcsordulás (egy sem volt); **–** = a viewporton nem mértem (adatnézet). A 44 px alatti célpont mind az 5409 betöltésben előfordul (3. hiba), ezért a táblázat a 24 px alatti (WCAG AA minimum) célpontot jelöli. 320 px = m320, 360 = m360, 390 = m390, fekvő telefon = l844, tablet = t768, asztali = d1024, d1280, d1920.

| Nézet | m320 | m360 | m390 | l844 | t768 | d1024 | d1280 | d1920 |
|---|---|---|---|---|---|---|---|---|
| `#today` | KT | KT | KT | T | T | T | T | T |
| `#center` | T | T | T | T | T | T | T | T |
| `#home` | T | T | T | T | T | T | T | T |
| `#library` | K | K | K | ok | ok | ok | ok | ok |
| `#info/ysq` | T | T | T | T | T | T | T | T |
| `#test/who5` | T | T | T | T | T | T | T | T |
| `#review/who5` | T | T | T | T | T | T | T | T |
| `#preview/who5` | T | T | T | T | T | T | T | T |
| `#portrait` | T | T | T | T | T | T | T | T |
| `#profile/ysq` | T | T | T | T | T | T | T | T |
| `#overview/0` | T | T | T | T | T | T | T | T |
| `#compare` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#history` | T | T | T | T | T | T | T | T |
| `#map/0` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#model` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#network/1` | T | T | T | T | T | T | T | T |
| `#lab7` | T | T | T | T | T | T | T | T |
| `#pairs7` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#book7` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#themes` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#patterns` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#books` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#paths` | T | T | T | T | T | T | T | T |
| `#partners` | T | T | T | T | T | T | T | T |
| `#training` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#focus` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#summary6` | T | T | T | T | T | T | T | T |
| `#demo6` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#plan6` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#reflect6` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#journal6` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#lexicon` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#work8/ysq/ei` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#concept8` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#sources8` | T | T | T | T | T | T | T | T |
| `#library10` | K | K | K | ok | ok | ok | ok | ok |
| `#studio9` | K | K | K | ok | ok | ok | ok | ok |
| `#lesson9/0` | K | K | K | ok | ok | ok | ok | ok |
| `#chapter9/ysq/ei` | KT | KT | KT | T | T | T | T | T |
| `#chapter9/ysq/ei/deep` | KT | KT | KT | T | T | T | T | T |
| `#chapter9/ysq/ei/quick` | KT | KT | KT | T | T | T | T | T |
| `#chapter9/ysq/ei/practice` | KT | KT | KT | T | T | T | T | T |
| `#chapter9/ysq/ei/life` | KT | KT | KT | T | T | T | T | T |
| `#chapter9/ysq/ei/deep/s3` | KT | KT | KT | T | T | T | T | T |
| `#insight9` | K | K | K | ok | ok | ok | ok | ok |
| `#plan9` | K | K | K | ok | ok | ok | ok | ok |
| `#read/ysq` | ok | T | ok | T | T | T | T | T |
| `#read/ysq/ei` | ok | T | ok | T | T | T | T | T |
| `#more` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#growth` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#quality` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#exercise/0` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#timeline` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#periods` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#duo` | T | T | T | T | T | T | T | T |
| `#day` | T | T | T | T | T | T | T | T |
| `#wheel` | T | T | T | T | T | T | T | T |
| `#practice/ysq` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#month/who5` | T | T | T | T | T | T | T | T |
| `#program/who5` | T | T | T | T | T | T | T | T |
| `#reports` | ok | ok | ok | T | T | T | T | T |
| `#notes` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#settings` | T | T | T | T | T | T | T | T |
| `#therapist` | CT | CT | CT | CT | CT | CT | CT | CT |
| `#thtask` | CT | CT | CT | CT | CT | CT | CT | CT |
| `#start` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#why` | T | T | T | T | T | T | T | T |
| `#why/3` | T | T | T | T | T | T | T | T |
| `#card` | K | K | K | ok | ok | ok | ok | ok |
| `#series` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#checkin` | T | T | T | T | T | T | T | T |
| `#reminders` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#audit` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#intro` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#progress` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#search` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#search/alvas` | ok | ok | ok | ok | ok | ok | ok | ok |
| `#nincs-ilyen-nezet` | T | T | T | T | T | T | T | T |
| `#result/1765000000000` | T | T | T | T | T | T | T | T |
| `#overview/0/ysq` | T | T | T | T | T | T | T | T |
| `#compare/ysq` | ok | ok | ok | ok | ok | ok | ok | ok |

Összesen 81 nézet × 8 viewport = 648 cella: 314 **ok**, 334 jelölt (T: 313, K: 42, C: 16 előfordulás; egy cellában több betű is állhat). A fekvő 844×390 és a 320 px 200%-os mérés csak hu/porcelain, feltöltött profil.

## 5. Offline, telepíthetőség, nyomtatás, `file://` részletek

**Offline** (service worker, 390×844): az első betöltés és az újratöltés után a vezérlő aktív, a gyorsítótár (`psyche-static-39ae5371de85`) 160 elemet tartalmaz. Hálózat nélkül újratöltve a kezdőlap betölt. Mind az 78 útvonal hu, en és de nyelven hálózat nélkül végigjárva: 6 eltérés, mindegyik az en/de nyelvi csomagok hiánya (6. hiba); a 7. ("#read/ysq" de, üres nézet) ismételt mérésnél nem jött elő (időzítés), nem hiba.

**Telepíthetőség:** `manifest.webmanifest`: name, short_name, id, scope, start_url, display standalone, színek, lang. Ikonok: `psyche.svg` (503 B, any), `icon-192.png` (192×192), `icon-512.png` (512×512), mind 200-as válasszal. Hiányzik a maszkolható ikon és az `apple-touch-icon`.

**Nyomtatás (A4, 15 nézet, 794 px, 15 mm / 12 mm margó):** oldalszám: #result 18, #chapter9/ysq/ei 16, #profile/ysq 7, #compare/ysq 4, #portrait 3, #summary6 3, #card 3, #history 2, #overview/0 2, #journal6 2, #settings 2, #reports, #month/who5, #plan6, #therapist egyenként 1. Mindenhol: fehér háttér, fej és menü rejtve, `print-color-adjust` az ábráknál; vízszintes túlcsordulás nincs. Hiba: 2. hiba és a további megfigyelések.

**`file://` PSYCHE.html** (`node bundle.mjs` után): hu üres, hu obsidian, en, de futás, mind 78 útvonal: 0 üres nézet, 0 konzolhiba, localStorage elérhető. Az en/de nem fordít (8. hiba). Feltöltött profilt itt nem mértem.

## 6. Nem tesztelhető itt

| Mi | Miért nem | Hogyan próbáld ki |
|---|---|---|
| Valódi iOS Safari / iPhone | nincs WebKit, nincs iOS | Safari → a GitHub Pages cím; Megosztás → Főképernyőre. Nézd: biztonságos sáv (notch, alsó menü a kezdősáv fölött), `100vh`-hiba az címsor mozgásakor, a telepített alkalmazás offline indítása repülő módban, a 7 napos tárhely-törlés (ITP): hetekig nem használt oldal adatai megmaradnak-e, mentés exportálása a Fájlok alkalmazásba, érintési célpontok ujjal. |
| Valódi Android / Chrome, Firefox Android | nincs eszköz | Chrome: menü → "Alkalmazás telepítése" (megjelenik-e), telepített mód, hardveres Vissza gomb, maszkolható ikon kinézete, rendszersötét mód váltás. Firefox: ugyanaz telepítés nélkül. |
| Firefox és Safari asztali | nincs telepítve a motor | `npx playwright install firefox webkit`, majd a `tests/browser-routes-test.mjs` futtatása az új motorral; kézzel: `<details>`, `:has()`, `inert`, nyomtatási előnézet. |
| Képernyőolvasó (VoiceOver, TalkBack, NVDA, JAWS) | nincs | A `main` fókusza útvonalváltáskor, a h1 hiánya (7. hiba), a kérdőív gombjainak bejelentése, az eredménysávok szöveges alternatívája, a krízisblokk felolvasása. |
| Windows nagy kontraszt / kényszerített színek | nincs | `forced-colors` mód Edge-ben: a fókuszkörvonal, a sávok, az ikonok láthatósága. |
| Valódi nyomtatás / PDF-mentés más böngészőben | csak Chrome PDF | Nyomtatási előnézet Firefoxban és Safariban: oldaltörés, az 2. hiba mindkét témában. |
| Valódi lassú hálózat és gyenge gép | nincs szabályozás | Chrome DevTools: lassú 4G + 6× CPU-lassítás; mérd a #today és a fejezetek első megjelenítését; a `tools/lighthouse-check.mjs`. |
| 400%-os böngészőzoom és rendszer-betűméret | csak a gyökér betűméret 200%-os emulációja | Böngészőzoom 400% 1280 px-en (320 CSS px), iOS Dynamic Type és Android "Betűméret" legnagyobb értéke. |
| Hangvezérlés, kapcsolós kezelés | nincs | Voice Control / Voice Access: a gombfeliratok kimondhatók-e. |
| Tárhelykvóta, titkosítás valódi eszközön | csak asztali Chromium | Több száz naplóbejegyzés mentése, titkosított mentés visszatöltése mobilon. |

## 7. Következő lépések

1. Terapeutamód színek javítása világos témában (1. hiba), a kontrasztteszt kiegészítése.
2. `.tag` hivatkozások és fejléc elemek 44 px-re (3. hiba), ugrás a tartalomra hivatkozás (4. hiba), h1 minden nézetre (7. hiba).
3. Nyomtatás: az atlasz sötét felületének javítása, a hivatkozások rejtése (2. hiba).
4. en/de csomagok előtöltése offline használathoz vagy jelzése (6. hiba); a PSYCHE.html nyelvválasztó kezelése (8. hiba).
5. Firefox/WebKit mérés a CI-ben vagy kézzel, valódi eszközök a 6. pont szerint.
