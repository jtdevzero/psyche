# PSYCHE dizájnaudit (10.48)

Csak olvasó audit: kód nem változott. A képernyőképek nem kerültek a repóba.
Jelölés: **[mért]** szkriptből vagy böngészőből jött szám, **[látott]** képernyőképen megfigyelt, **[becslés]** nem mért ítélet.

## 0. Módszer és korlátok

- Böngésző: Playwright, Chrome 158, helyi statikus szerver (`tests/lib-server.mjs`).
- Mátrix: 23 nézet × 3 téma (porcelain, obsidian, aurora) × 2 méret (390 és 1280 px) × 2 nyelv (hu, en) = 276 teljes oldalas kép. A de nyelvet csak szövegszkenneléssel néztem.
- Nézetek: today, intro, library, kérdés közben (WHO-5), eredmény (WHO-5, YSQ-rács, Imágó, Big Five, Kötődés, PHQ-9 krízisblokkal), profil, #start, #why, #progress, #search, fejezet, tudástár, napló, terv, beállítások, terapeutamód, továbbiak, témák. Külön menet: üres profil 13 nézetre (hu, en; 3 téma).
- Adat: fiktív, véletlenszerű válaszokból a motor által számolt 7 eredmény (`bank.mjs` kiértékelője). A véletlen válaszok miatt az eredmények tartalma (pl. Imágó „legmagasabb/legalacsonyabb” listák) nem reprezentatív.
- Mérések: érintési célpont (getBoundingClientRect), betűméretek, kártya-beágyazás, kontraszt a számított stílusból, színvak-szimuláció (Machado 2009 mátrixok, ΔE76), szürkeárnyalat (ImageMagick), `prefers-reduced-motion`.
- Korlátok: a teljes oldalas kép mobilon a fix alsó sávot a tartalom közepére teszi (képernyőkép-műtermék, nem hiba). A kontrasztmérő a gradiens/képháttéren álló szöveget kihagyta (ezek nem mértek). A kártya-beágyazás mérése heurisztika (szegély+≥10 px sugár vagy árnyék). Képernyőolvasót és billentyűzet-útvonalat nem teszteltem. A `design:` és `ux-meres` skillt nem töltöttem be; a szempontokat kézzel követtem.
- Ismert: a tools/contrast-check.mjs 96 párt mér, 0 hiba, legszűkebb tartalék: aurora, tartományszín/sín [I] 4,07:1 (küszöb 3).

## 1. Összkép

Erős alap: nyugodt, következetes éjkék-petrol-türkiz paletta, mindhárom téma kidolgozott, 0 konzolhiba és 0 vízszintes túlcsordulás a 276 nézetben [mért], szöveg-kontraszt hibátlan (lásd 3.). A sötét témák nem másodlagosak, a YSQ-rács mintázata színvakon és szürkeárnyalatban is működik.

A gyenge pontok nem a színekben, hanem a rendszerben vannak: nincs tokenréteg, sok egyedi érték, az eredménynézet redundáns, a mobil kérdés-képernyő eszköztárral kezdődik, és az érintési célpontok sok helyen a 44 px alatt vannak.

## 2. Mérések összefoglalója

| Mutató | Érték | Forrás |
|---|---|---|
| `styles/tokens.css` | nem létezik (az AGENTS.md említi); minden stílus a `style.css`-ben, 873 sor, 85 140 bájt | [mért] |
| Különböző `font-size` deklaráció | 71 | grep |
| Különböző `border-radius` érték | 24 (leggyakoribb 14, 16, 12, 20, 18 px) | grep |
| Különböző 6 jegyű hex literál | 311 | grep |
| `!important` | 29 | grep |
| Téma-felülírás rétegek | `body` alapérték 1. sor, 361. sor, 440–442. sor (`body[data-theme=…]`), plusz 37 `.dark` szabály | [mért] |
| Különböző betűméret egy oldalon (hu, 390 px) | 20 (WHO-5 eredmény), 22 (YSQ eredmény), 6–13 az egyszerűbb nézeteken | [mért] |
| Második betűcsalád | `Georgia` (11 előfordulás): az eredménynézet kártyaszámai; nem helyben tárolt, rendszerfüggő | [mért] |
| H1 hiányzik | eredmény (WHO-5, YSQ, PHQ-9), kérdés közben, beállítások: 0 db `h1` | [mért] |
| Kártya-beágyazás > 2 | today (`section.pane#ciCard > fieldset > span`), eredmények, #start (`pane > pane#route-uj > a.btn`), beállítások: mélység 3 | [mért, heurisztika] |
| Animált/átmeneti elem (≥1280 px) | today 7–9, library 66, start 4; `reduce` módban 0 | [mért] |
| Hibaüzenet hiányzó eredményre / ismeretlen útvonalra | nincs: csendben a „Felfedezés” listát mutatja | [látott] |

## 3. Értékelés szempontonként

### 3.1 Vizuális egység

- **Tipográfia-skála.** 71 különböző méret [mért]; egy oldalon 20–22 féle az eredménynézetben (12, 13, 13,12, 13,6, 14, 14,08, 15, 15,2, 15,5, 16, 16,32, 16,8…). A tört értékek (13,12; 14,08; 16,32) rem/em-számításból jönnek, vizuálisan megkülönböztethetetlenek. A MASTER-PROMPT szerint a címek serifesek lennének; a címek ténylegesen DM Sans, serif csak a kártyaszámokban van (Georgia), ami rendszerfüggő és a DM Sans mellett idegen [látott].
- **Térközök és sugarak.** 24 sugárérték, 14/16/12/20/18 px váltakozik hasonló komponenseken; árnyék: 22 különböző `box-shadow` deklaráció [mért].
- **Színhasználat.** Rendszerszinten egységes (jade/türkiz főszín, ibolya a gyakorlat-kártya bal élén, arany kis felületen) [látott]. Ugyanakkor 311 hex literál, ezért egy témaárnyalat finomítása 9+ helyen kell.
- **Kártyaszintek.** 3 szint mérhető több nézetben (lásd 2.) [mért, heurisztika]. A fejléc-minta kétféle: a Haladás, Keresés, Felfedezés címe a lap hátterén áll, a #start, #why, eredmény címe kártyán belül [látott].
- **Ikonok.** A navigáció vonalikonjai egységesek (egy vonalvastagság) [látott]; a „↗” és „→” nyilak karakterek, nem ikonok; a krízisblokk szíve kitöltött, a többi kontúros [látott].
- **Gombstílusok.** 5–7 különböző gomb-/tag-stílus oldalanként (háttér+sugár+méret+vastagság kombináció) [mért]. A `a.tag` (szöveges link, 19 px magas) és `button` (tokozott) együtt él, a hierarchia (elsődleges/másodlagos/szöveges) nem mindenhol olvasható.
- **Ábrák.** Az eredmény egy oldalon három külön radar-megvalósítást használhat (`board10 radar10`, `spider`, `art4`) [mért]. Radarcímke-méret: 10,8 px mobilon, 21,7 px asztali nézetben a radar10-en; a profil `spider` asztali nézetben 8,5 px [mért]. Az Imágó-radar asztali nézetben a bal címke kilóg a panelből (szöveg x≈387, panel x≈409), a felső érték „3” a csúcspont alá csúszik [látott]. A „Szükséglet:” előtag mind az 5 címkében ismétlődik [látott].
- **Tartományátlag-sáv (YSQ).** A 5 sín jobb széle nem egy vonalban van (≈990–997 px), mert az érték szélessége a sínt módosítja [látott].

### 3.2 Információs hierarchia és szkennelhetőség

- **Kérdés közben (390 px).** A kérdés szövege a 844 px magas képernyő alsó feléből indul (y≈420), fölötte 10 vezérlő: Fókusz, Teljes képernyő, Automatikus továbblépés, Részeredmény, Visszavonás, Tempó, Élő részpontok, Kérdések, Megjelölés, Áttekintés [látott, számolt]. Az `input#auto` jelölőnégyzet 13×13 px, a `summary` sorok 23 px magasak [mért].
- **Eredmény (egyskálás, WHO-5/PHQ-9).** Az érték az első képernyőn 3–4-szer szerepel (címsor-mondat, „Az értéked” kártya, sáv, később „Legnagyobb változás” kártya ugyanarról az egy skáláról) [látott]. A három összegzőkártya rácsa 2+1: árva harmadik kártya az asztali nézetben; az első mérésnél két kártya tartalma „—” és „1” [látott].
- **YSQ.** Az első képernyő a három összefoglaló kártyáé és a „Mi változott?” szakaszé; a 19 skálás rács és a tartományátlag csak lejjebb jön (összoldal ≈16 376 px asztalin, ≈21 290 px mobilon) [mért]. A hosszúság miatt hiányzik oldalon belüli tartalomjegyzék/horgony [látott].
- **#start, #why.** Tiszta: egy cél, számozott lépések, időbecslés [látott]. A krízisblokk ezeken az oldalakon is az első elem, mert a fiktív profil PHQ-9 jelzést tartalmaz [látott]; ez biztonsági viselkedés, de a feladat elé tolja a fő tartalmat.
- **Üres „Napi” kártya (today).** A check-in kártya 1–5 gombjai az asztali nézetben a kártya felét üresen hagyják [látott].
- **Haladás.** Egy hosszú, vékony sáv-lista 14 témára; egyetlen pillantásra nem derül ki, hol érdemes folytatni [látott].

### 3.3 Eredmény-vizualizációk

- **Sáv/lollipop.** Jól olvasható; érték, tartomány (1–6), korábbi érték szövegben is ott van (nem csak szín) [látott].
- **Tartományszínek.** Színvak-szimuláció, legkisebb páronkénti ΔE76 az 5 tartományszínen [mért]:
  - világos: normál 24,2; protanópia 13,5; deuteranópia 10,0; tritanópia 4,6 (II–IV)
  - sötét: normál 16,7; protanópia 6,7; deuteranópia 2,7 (I–V); tritanópia 4,4 (II–IV)
  Csak színnel a sötét deuteranópia esetén az I és V tartomány gyakorlatilag azonos. Ezt a sávokra rakott minta menti: 5 különböző minta (ferde csík, pont, kereszt, függőleges, vízszintes) szürkeárnyalatban és deuteranópia-szimulációban is elkülönül [látott, ImageMagick-szimuláció]. Ez a rendszer legjobb része.
- **Radar.** Színtől független (kontúr+kitöltés), de a címkék mérete aránytalan (3.1), és ugyanaz az adat radar + sáv-lista + chip formában háromszor jelenik meg ugyanazon oldalon [látott]. Sötét témában a radar rácsvonalai halványak [látott; nem mértem a 3:1 küszöbhöz].
- **Nem szöveges kontraszt.** A contrast-check lefedi a sávsínt, jelölőt, fókuszgyűrűt, krízisélt; nem fedi a radar rácsvonalait, a letiltott („Tovább”) gombot és a hero-szöveget a gradiensen.

### 3.4 Érzelmi hang

- A szövegek nyugodtak, tegezők, nem klinikaiak („Ez nem diagnózis”, „Nincs cél és nincs határidő: ez csak tájékoztatás.”) [látott]. Az üres állapotok melegek („Még üres, ami természetes.”) [látott].
- **Krízisblokk.** Kék, kerettel, szívikonnal, első bekezdés megszólít („Nem vagy egyedül ezzel”), a számok (116-123, 112) hivatkozásként; mindhárom témában azonos támogató kék [látott]. Ez a jó irány: nem piros, nem riasztó. Gyengébb pont: a szöveg 4 bekezdés, mobilon ≈455 px magas, ezért a pontszám alá tolódik [látott].
- **AI-sablon jelzések [becslés].** A „Legnagyobb változás az előző mérés óta” kártya, „Skálatérkép”, „Mit jelent a pontszám?” címek strukturálisan sablonosak (mindenhol ugyanaz a blokk-sorrend). A hero („Folytasd a saját tempódban.”) jó.
- **Következetlenség:** egy képernyőn „PSYCHE 10.2” (hero) és „PSYCHE 10.3” (műhely-kártya, lábléc); a tudástár „62 kérdőív”, ugyanott „6/63 Teszt”, „63 / 63 teszt” [látott]. Az AGENTS.md 59 kérdőívet említ. A számokat egy helyről kellene generálni.

### 3.5 Üres és hibaállapotok

- Jó: today, profil, haladás, napló, tervek, idővonal üres állapota magyarázó és egy elsődleges gombot ad [látott].
- Hiány: `#result/123` (nem létező eredmény) és `#nincs-ilyen-nezet` a Felfedezés listára esik üzenet nélkül; a felhasználó nem tudja, miért nem a kért oldalt látja [látott].
- A „Nincs megjeleníthető bejegyzés.” (napló) szöveg-only, a többihez képest szegényes [látott].
- Hiányzó keresési találat és offline hibaállapot vizuális mintája nem egységes; a keresésnél csak szöveges számláló van [látott, részben].

### 3.6 Mikrointerakció és animáció

- `prefers-reduced-motion: reduce` alatt 0 animált elem a 4 vizsgált nézeten, a `scroll-behavior` auto [mért]: megfelelő.
- Van sáv-beúszás (`bar6`, scaleX) és hover-átmenet a kártyákon/gombokon. Hiányzik a visszajelzés a fontos pillanatokban: válasz kiválasztása, utolsó kérdés után az „Eredmény megjelenik”, mentés/biztonsági mentés sikere (a `#msg` szöveg-only) [látott, becslés a hiányra].
- Az aktív téma-váltó egy gomb, ami három állapotot körbeforgat („Porcelain”→„Obsidian”→„Aurora”), 33 px magas mobilon; a következő állapot nem látszik előre [mért, látott].

### 3.7 Sötét témák

- Obsidian és aurora ugyanolyan kidolgozott, mint a világos: kontraszt 0 hiba mindhárom témában 15 nézeten 3 témára (8 196 szövegelem ellenőrizve, a gradiens- és képháttér nélkül, 1 hiba: porcelain, olvasó, `ly10-ic` „?” ikon 2,85:1, 12 px) [mért].
- Különbség: az aurora és az obsidian csak színárnyalatban tér el, szerkezetileg azonos; az aurora ibolya háttere a krízisblokk kékjével jól elkülönül [látott].
- A beállítások nyelvválasztója mindhárom témában azonos: a Magyar/English/Deutsch gomb mind elsődleges (`class="btn"`), a kijelölt állapot csak `aria-pressed`, vizuálisan nem látszik [látott, DOM ellenőrizve: `settings.mjs:115`].
- Nem vizsgáltam részletesen: a tudástár/kártya-illusztrációk sötét változatát, a nyomtatási nézetet.

### 3.8 Nyelvek (hu/en/de) vizuális oldala

- Nincs túlcsordulás en nyelven a 390 px-es nézeteken [mért].
- Magyar mondatok maradnak en/de felületen (szkennelés, ő/ű-betűs sorok): YSQ-eredmény „A második mérés … az elsőnél”, Imágó „Legerősebben jelölt szükséglet”, a #why „Kötődési mélytérkép: …”, a #start „Hátralévő idő”, „Kezdés” sorai [mért]. A „Lelki Elsősegély Telefonszolgálat” névnek szándékosan magyarnak kell maradnia (magyar szolgáltatás), de rövid fordított magyarázat kellene mellé.

## 4. Javaslatok (rangsorolva: hatás × erőfeszítés)

Hatás: H magas, M közepes, L alacsony. Erőfeszítés: S ≤ fél nap, M 1–2 nap, L ≥ 3 nap.

### Kiemelt (H, S–M)

**J1. Érintési célpontok 44 px-re (H, S).**
- Probléma: a 24 px alatti nem soron belüli célpontok: `a.tag` 19–21 px (Szünet, Áttekintés, „Feljegyzem a naplóba”, „Témakör megnyitása”, „2–5. profil” 43×19), `input#auto` 13×13, `summary` 23 px; a library 147 célpontjából 126 két elem × 63 kártya (`a.readChip` 161×39 és egy 104×26 px magas blokklink); téma-váltó 33 px, márkalink 32 px [mért]. WCAG 2.2 2.5.8 (24 px) alatt: kérdésnézet 5 elem, eredmény 4–5, beállítások 4.
- Javítás: `a.tag,summary,.readChip{min-height:44px;display:inline-flex;align-items:center}`, jelölőnégyzet helyett 44 px-es címkesor (`label` padding), `#mode{min-height:44px}`. A hit-területet padding-gal növeld, ne a vizuális méretet.
- Kockázat: sűrű listák (library) hosszabbak lesznek; a `tests/browser-axe-test.mjs`/perf nem érinti. Új mérés: a deep-szkript célpontszámlálója mehet a CI-be.

**J2. Kérdés-képernyő eszköztára összecsukva (H, M).**
- Probléma: a kérdés y≈420-nál kezdődik mobilon, fölötte 10 vezérlő [látott].
- Javítás: a másodlagos vezérlők (Fókusz, Teljes képernyő, Automatikus, Tempó, Részeredmény, Élő részpontok, Kérdések) egy „Beállítások” `details`-be, alapból zárva; felül csak: Vissza, haladássáv, kérdés, válaszok, Előző/Tovább. A Megjelölés a kérdés mellé ikonnal.
- Kockázat: a `use-test`/`states-test` szelektorai (`#zen7`, `#auto`, `#liveScores`) – az azonosítók maradjanak; a gyakori használók megszokása.

**J3. Egyskálás eredmény első képernyője (H, M).**
- Probléma: érték 3–4×, 2+1 kártyarács, első mérésnél „—”/„1” kártyák (3.2).
- Javítás: egy skálánál 1 „Az értéked” kártya + sáv + sávhatár-magyarázat; „Változás” kártya csak ≥2 mérésnél; „Legmagasabb/legalacsonyabb” csak ≥3 skálánál; a rács legyen `grid-template-columns:repeat(auto-fit,minmax(220px,1fr))` az árva kártya ellen.
- Kockázat: `result-board-test`, `browser-result-test` szövegelvárásai; nem változik pontozás.

**J4. Nyelvválasztó és téma-váltó állapota (H, S).**
- Probléma: mindhárom nyelvgomb elsődleges, az aktív nem látszik; a téma-váltó rejtett állapotú ciklus (3.7, 3.6).
- Javítás: `[data-lang][aria-pressed=false]` másodlagos (kontúros) stílus, `aria-pressed=true` kitöltött + ✓; a téma-váltó: szegmentált vezérlő (3 gomb, `role=radiogroup`) a Beállítások/Megjelenés oldalon, a fejlécben marad a ciklus-gomb a jelenlegi név helyett ikonnal és `aria-label`-lel.
- Kockázat: kis; a `#mode` kattintás-kezelője (`app.mjs:198`) marad.

**J5. H1 minden nézetben, egységes oldalfejléc (H, S).**
- Probléma: 0 `h1` az eredmény, kérdés és beállítások nézeten; a fejléc két mintája (a lap hátterén / kártyán belül) [látott].
- Javítás: a nézet címe mindig `h1` (a kártyán belüli `h2` címek legyenek `h1`-re emelve, a vizuális osztály marad), és egy közös `.pagehead` stílus (méret, térköz tokenből), a címek helye is egységes (kártyán belül vagy kívül).
- Kockázat: `browser-axe-test` elvárásai; a fókuszkezelés (`#intro40h`, `#prompt7`) nem változhat.

**J6. Hiányzó eredmény és ismeretlen útvonal üzenete (H, S).**
- Probléma: `#result/123` és `#nincs-ilyen-nezet` üzenet nélkül a Felfedezésre visz [látott].
- Javítás: közös `notFound()` állapot (ikon, két mondat, „Vissza a kezdőlapra” és „Keresés” gomb), a `states.mjs` komponensével; `role=status`.
- Kockázat: a `tests/lib-routes.mjs` `nincs-ilyen-nezet` sora jelenleg a viselkedést (nem hibát) rögzíti; frissíteni kell.

### Fontos (M, M)

**J7. Radar-címkék és -kontúr egységesítése (M, M).**
- Probléma: 10,8 px mobil / 21,7 px asztali címke; profil `spider` 8,5 px asztalin; kilógó címke és a „3” átfedése az Imágóban; 3 különböző radar [mért, látott].
- Javítás: a radar10 `<text>` méretét a viewBox-ban rögzítsd úgy, hogy a megjelenített méret 12–14 px legyen (`font-size` = 13 / scale; vagy `vector-effect`-szerű arányos CSS változó a konténer-szélességből), a közös előtagot („Szükséglet:”) vedd ki a címkéből és tedd az ábra feliratába, a külső címkéknek `paddingX` a viewBoxban, a felső érték a csúcs fölé. Hosszabb távon a `spider` és `art4` is a `radarBoard`-ot használja.
- Kockázat: SVG-pozíciók változása; a `result-board-test` struktúra-ellenőrzései.

**J8. Ismétlődés csökkentése az eredményoldalon (M, M).**
- Probléma: radar + chip-lista + sáv-lista ugyanarra az adatra (3.3).
- Javítás: a chip-lista („legmagasabb/legalacsonyabb”) csak, ha a skálák száma > 5; a radar `details` alatt mobilon, a sáv-lista az elsődleges; vagy fordítva (radar fent, sáv `details`-ben) — egyet válassz, ne mindhármat.
- Kockázat: a tartalmi tervvel egyeztetni (a „Skálatérkép” a MASTER-PROMPT része).

**J9. Kártyaszintek ≤2 (M, M).**
- Probléma: mélység 3 a today, #start, eredmény és beállítások nézeten (2. szakasz).
- Javítás: a belső elem (`fieldset`, `a.btn`, `.taskBox`) legyen szegély nélküli, vagy csak háttér-árnyalat, ne szegély+sugár; „lapos” `.inner` utility.
- Kockázat: heurisztikus mérés, ellenőrizd szemmel; kis vizuális változás sok nézeten.

**J10. Krízisblokk tömörebb változat az eredményen kívül (M, S).**
- Probléma: a blokk mobilon ≈455 px, és a #start/#why oldalon is az első elem (3.2, 3.4).
- Javítás: az eredményoldalon változatlan, teljes; a #start/#why oldalon a szöveg első és utolsó mondata + a két szám gombként, a középső rész `details`-be. A blokk továbbra sem kapcsolható ki, a 116-123 és a 112 mindig látható marad.
- Kockázat: biztonsági érzékenység; döntést kér a tulajdonostól, a `crisis-test`/`crisis-matrix-test` szövegelvárásai frissülnek. **Nem javaslom, ha a teljes blokk marad az alapelv.**

**J11. Verzió- és darabszám-egyeztetés (M, S).**
- Probléma: „PSYCHE 10.2” a hero-ban, „10.3” máshol; „62 kérdőív” vs „63” [látott].
- Javítás: egy `VERSION` és egy `catalog` darabszám-konstans, a szövegek ebből; a `content-audit` számával összevetve CI-ellenőrzés.
- Kockázat: kicsi; AGENTS.md „59 kérdőív” szövegét külön kell frissíteni (tartalmi döntés).

**J12. Tokenréteg bevezetése (H, L).**
- Probléma: nincs `styles/tokens.css`, 71 betűméret, 24 sugár, 311 hex, 29 `!important`, téma-felülírás 3 rétegben (2. szakasz).
- Javítás: fokozatosan: (1) `styles/tokens.css` a *meglévő* értékekkel (`--fs-1..7`, `--r-1..4`, `--sp-1..8`, `--shadow-1..2`), (2) egy lépés = egy komponens átírása tokenre, vizuális regresszió nélkül, (3) a `body.dark`/`data-theme` ágak összevonása `[data-theme]`-re. A `contrast-check` parser a `body`, `:root`, `body.dark`, `body[data-theme=…]` szelektorokra támaszkodik: a tokenfájlt hozzá kell adni (`tools/contrast-check.mjs`).
- Kockázat: nagy; kaszkád-sorrend miatt szemmel látható regresszió. Csak nézetenként, képernyőkép-összehasonlítással.

**J13. Georgia helyett helyben tárolt vagy DM Sans számok (M, S).**
- Probléma: rendszerfüggő második betűcsalád a kártyaszámokon (3.1).
- Javítás: `font-variant-numeric:tabular-nums` DM Sansszal, vagy ha serif kell, egy helyben tárolt woff2 (a perf-keret 520 KB gzip, a main ≈519 KB: csak lustán, csak az eredménynézeten tölthető).
- Kockázat: a perf-keret; vizuális döntés.

### Hasznos (M–L, kis erőfeszítés)

**J14. Színvak-ellenőrzés automatizálása (M, S).** A `contrast-check` kiegészítése: a 5 tartományszín minimális ΔE76 értéke protan/deután/tritán szimulációban ≥ egy küszöb (javaslat: 10, [becslés]), és ahol ez nem teljesül (sötét, deuteranópia I–V: 2,7), a minta-megkülönböztetés kötelező (már van). Kockázat: a küszöb kiválasztása szubjektív.

**J15. Nem szöveges kontraszt bővítése (M, S).** A `contrast-check`-be: radar rácsvonal/kontúr (≥3:1), letiltott gomb szövege (tájékoztató), reader `ly10-ic` „?” ikon (2,85:1 jelenleg). Kockázat: kisebb tónusváltás.

**J16. En/de magyar maradék tisztítása (H, S–M).** Lásd 3.8 felsorolás; a lefordítatlan mondatok a #start, #why, imágó, YSQ-összehasonlítás. A fordító-ügynök tudjon róla; `tools/i18n-check.mjs` nem fedi a kódba égetett szöveget.

**J17. Mentés/befejezés visszajelzés (M, M).** Finom, 150–250 ms-os visszajelzés (a gomb ✓ állapota, a sáv-sín kitöltése), `prefers-reduced-motion` alatt azonnali. Kockázat: kis; ne legyen „ünneplő” hangvétel.

**J18. YSQ-oldal horgonysora (M, M).** Mobilon 21 290 px; sticky „Tartományok” sor (I–V) az oldal tetején, tartományonkénti horgony. Kockázat: a fix elemek mobilon a 44 px-es alsó sávval ütköznek.

**J19. Tartományátlag-sínek azonos hosszúsága (L, S).** A sín `flex:1`, az érték `min-width`/`tabular-nums` fix szélességgel. Kockázat: nincs.

**J20. Napló üres állapota (L, S).** „Nincs megjeleníthető bejegyzés.” helyett az üres-állapot komponens (egy mondat + „Első jegyzet” gomb). Kockázat: nincs.

## 5. Új vizuális ötletek (legfeljebb 10, megvalósíthatóság szerint)

Mind inline SVG/CSS, nincs új függőség, nincs CDN.

1. **Tartományátlag „zónasáv”** (könnyű): a sávhatáros skálákon a sín 3–4 mintás zónára osztva (a meglévő 5 mintakészletből), jelölő a saját értéken. Az érték és a zóna szövege is ott van. Csak publikált sávhatárral rendelkező skálákon.
2. **Egységes hőtérkép-hónap a napi állapothoz** (könnyű): 7×5 rács, a cella alakja és tónusa kódolja az értéket (nem csak szín); a `days` komponens kiterjesztése.
3. **Üres állapot mikro-illusztrációk** (könnyű): 5–6 vonalas motívum (hullám, kör, pont) a hero formanyelvén, egyenként <1 KB, témafüggő `currentColor`.
4. **Haladás-ösvény** (közepes): a 14 témasáv helyett egy vékony „ösvény” SVG-vonal, amelyen a témák csomópontok; a kitöltött csomópont = kész, a körvonal = nyitott; a következő javasolt csomópont kiemelve.
5. **Két mérés közti „hantel”-diagram** (közepes): a meglévő változás-sáv mellett a korábbi és mostani pont összekötve; a YSQ 19 skálára rendezett „slope” nézet.
6. **Kitöltés-befejezés kör** (könnyű): a haladássáv utolsó kérdésnél gyűrűvé záródik (reduced-motion alatt statikus).
7. **Mini-sparkline a profillistában** (közepes): minden skála sorában 40×16 px-es idősor-vonal a mérésekről (≥2 mérés).
8. **Nyomtatható profilkártya finomítása** (közepes): a #card megvan (`src/features/profile-card.mjs`); A5 fekvő, egységes margó, fekete-fehér-barát minták; PNG helyett a böngésző PDF-nyomtatása (nincs új függőség).
9. **Szürkeárnyalat-barát jelmagyarázat** (könnyű): az eredmény alján a minta/forma jelmagyarázata (mi jelent csíkot, pontot), hogy a minta-kód ne legyen rejtett.
10. **Saját viszonyítási sáv** (nehezebb): a korábbi mérések min–max tartománya halvány sávként a sínen, rajta a mai érték (a „saját viszonyítási pont” blokk vizuális változata).

## 6. Húsz pontos, ütemezhető javítási lista

Sprint A (1–2 nap, kis kockázat):
1. J1 érintési célpontok (S) – a deep-szkript célpontmérője CI-ba.
2. J4 nyelvválasztó vizuális állapot (S).
3. J6 hiányzó eredmény / ismeretlen útvonal oldal (S).
4. J11 verzió- és darabszám-egyeztetés egy forrásból (S).
5. J19 tartományátlag-sínek hossza (S).
6. J20 napló üres állapota (S).
7. J15 nem szöveges kontraszt a mérőbe (S).
8. J14 színvak-ΔE mérés a mérőbe (S).

Sprint B (3–5 nap, közepes):
9. J5 h1 és egységes oldalfejléc (S–M).
10. J2 kérdés-képernyő eszköztára (M).
11. J3 egyskálás eredmény első képernyője (M).
12. J7 radar-címkék és -kilógás (M).
13. J8 ismétlődés csökkentése az eredményen (M).
14. J13 Georgia kiváltása (S).
15. J16 en/de magyar maradék (S–M; fordító-ügynök).

Sprint C (hetek, nagyobb):
16. J9 kártyaszintek ≤2 nézetenként (M).
17. J12 tokenréteg és téma-ágak összevonása, nézetenként (L).
18. J18 YSQ-oldal horgonysora (M).
19. J17 mentés/befejezés visszajelzés (M) és a 5.6. ötlet.
20. J10 krízisblokk tömörebb változata a #start/#why oldalon, csak tulajdonosi döntés után (S–M).

Új ötletek (5. szakasz) a Sprint C után, hatásuk szerint: 1, 4, 5, 7.

## 7. Nem ellenőrzött / ismert hiányok

- Képernyőolvasós és billentyűzetes végigjárás, nyomtatási nézet, offline hibaállapot, terapeutamód részletes nézetei (csak a nyitóoldal), az intro lépései (csak az 1. lépés).
- A gradiens/képháttéren álló szöveg kontrasztja (hero) nem mért.
- A de nyelv képeit nem értékeltem vizuálisan (csak szövegszkennelés).
- A kártya-beágyazás számítása heurisztika; a „3 szint” állítást szemmel is ellenőrizd.
- A szkriptek és képek a munkamenet scratchpad mappájában vannak (nem a repóban); az eredmények ebből a dokumentumból reprodukálhatók a fenti módszerrel.
