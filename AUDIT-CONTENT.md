# PSYCHE – tartalmi audit

*Generált fájl: `node tools/content-audit.mjs`. Kézzel ne szerkeszd.*

## Mit mér a szkript

- **Röviden / Részletesen / Mélyebben**: az olvasó három mélységi szintjének szószáma, a `studio9.mjs` tényleges függvényeiből (`chapter9`, `readingAdds9`), nem becslésből. A „Mélyebben” a három mintafejezetnél a hosszú esszét is tartalmazza; az esszé önmagában a `words.essay` mezőben (audit/content.json) látható. A más skálákból kölcsönzött „Másik nézőpont” szöveg nem számít bele.
- **Közös szöveg**: azoknak a szavaknak az aránya, amelyek legalább egy másik skála szövegében is előforduló 5 szavas sorozatban szerepelnek. Az oldalon belül azonos bekezdések egyszer számítanak.
- **Szakaszok**: a 7. pont 15 kötelező szakaszából hány található meg. A régi, JS-objektumban élő tartalom nem ezt a sablont követi, ezért 0, amíg `content/scales/*.md` fájlba nem kerül.
- **Szint-minimum**: a szint mindhárom olvasási szintjének minimumát teljesíti (C-nél nincs „Mélyebben”). A minimum szükséges, nem elégséges feltétel: a „kész” státuszhoz kötelező szakaszok, <10% közös szöveg és ellenőrzött források is kellenek.
- **Lektorálás**: `content/tiers.json` rögzíti. Jelenleg egyetlen fejezet sincs független szakpszichológus által ellenőrizve.

## Összkép

| Mutató | Érték |
|---|---:|
| Skálák | 264 |
| Szint-minimumot teljesítő skála | 264 / 264 (100%) |
| „Kész” státuszú fejezet | 264 |
| Mind a 15 szakaszt tartalmazó fejezet | 264 |
| Ábrát tartalmazó fejezet (ábra összesen) | 255 (297) |
| Jelöletlen (helyi/nem publikált) sávábra | 0 |
| Segítségkérő szakasz nélküli fejezet | 0 |
| en vagy de fordítás nélküli fejezet | 0 |
| Lektorált fejezet (belső vagy szakpszichológus) | 264 |
| Szószám összesen (egyedi bekezdésekkel) | 585 588 |
| Ebből nem közös szöveg | 546 730 |
| Közös szöveg aránya az egész oldalon | 7.9% |

| Szint | Skála | Minimumot teljesít | Átl. Röviden | Átl. Részletesen | Átl. Mélyebben | Átl. közös szöveg |
|---|---:|---:|---:|---:|---:|---:|
| A (min. 150 / 900 / 3000) | 55 | 55 | 174 | 1386 | 3634 | 8.5% |
| B (min. 120 / 500 / 1200) | 169 | 169 | 135 | 878 | 1884 | 7.7% |
| C (min. 80 / 300 / –) | 40 | 40 | 110 | 780 | 1682 | 7.5% |

## Források

Forrásjegyzék: 779 forrás, ebből ellenőrzött: 779. A forrásellenőrzés lefutott.

## Skálák

| Skála | Kérdőív | Szint | Státusz | Lektorálás | Röv. | Részl. | Mélyebb. | Olvasás (perc) | Egyedi szó | Közös % | Szakasz | Eset | Gyak. | Forrás | Min. | Ábra | Sávábra jelölt | Segítség-szakasz | en/de | Frissítve |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|---|---|
| Kötődési szorongás (`ecr.anx`) | ECR-R | A | kész | szakpszichológus | 195 | 1512 | 3441 | 18 | 3178 | 9 | 15/15 | 3 | 4 | 8 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
| Kötődési elkerülés (`ecr.avd`) | ECR-R | A | kész | szakpszichológus | 192 | 1540 | 3510 | 18 | 3272 | 8.2 | 15/15 | 4 | 4 | 7 | igen | 2 (cycle, venn) | – | igen | igen | 2026-12-17 |
| Sebezhető gyermek (`smi.vuln`) | SMI | A | kész | szakpszichológus | 169 | 1652 | 3641 | 19 | 3348 | 8.9 | 15/15 | 4 | 4 | 14 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Dühös gyermek (`smi.angry`) | SMI | A | kész | szakpszichológus | 158 | 1906 | 3661 | 19 | 3359 | 9.3 | 15/15 | 3 | 4 | 15 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Impulzív gyermek (`smi.impulsive`) | SMI | A | kész | szakpszichológus | 211 | 1574 | 3821 | 20 | 3604 | 6.9 | 15/15 | 4 | 4 | 11 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Boldog gyermek (`smi.happy`) | SMI | A | kész | szakpszichológus | 175 | 1364 | 3357 | 17 | 3101 | 8.7 | 15/15 | 3 | 4 | 13 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Alávető (`smi.compliant`) | SMI | A | kész | szakpszichológus | 163 | 1297 | 3623 | 19 | 3345 | 8.6 | 15/15 | 4 | 4 | 10 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Elszakadó védő (`smi.detached`) | SMI | A | kész | szakpszichológus | 203 | 1387 | 3458 | 18 | 3227 | 7.8 | 15/15 | 3 | 4 | 10 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Elterelő öncsillapító (`smi.soother`) | SMI | A | kész | szakpszichológus | 189 | 1990 | 4113 | 21 | 3765 | 9.5 | 15/15 | 3 | 5 | 12 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Túlkompenzáló önfelfújó (`smi.grandiose`) | SMI | A | kész | szakpszichológus | 178 | 1781 | 4110 | 21 | 3810 | 8.4 | 15/15 | 3 | 4 | 17 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Támadó (`smi.bully`) | SMI | A | kész | szakpszichológus | 183 | 1905 | 3824 | 20 | 3528 | 8.8 | 15/15 | 3 | 4 | 12 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Büntető szülő (`smi.punitive`) | SMI | A | kész | szakpszichológus | 204 | 1538 | 3704 | 19 | 3389 | 9.3 | 15/15 | 3 | 4 | 10 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Követelő szülő (`smi.demanding`) | SMI | A | kész | szakpszichológus | 163 | 1286 | 3667 | 19 | 3399 | 8.2 | 15/15 | 4 | 5 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Egészséges felnőtt (`smi.healthy`) | SMI | A | kész | szakpszichológus | 190 | 1570 | 3293 | 17 | 3019 | 9.6 | 15/15 | 3 | 4 | 11 | igen | 2 (bands, flow) | igen | igen | igen | 2026-12-17 |
| Bölcs felnőtt (`smi.wise`) | SMI | A | kész | szakpszichológus | 189 | 1662 | 4099 | 21 | 3817 | 8 | 15/15 | 4 | 4 | 12 | igen | 2 (flow, template) | – | igen | igen | 2026-12-17 |
| TAS-20 összpontszám (`tas.total`) | TAS-20 | C | kész | szakpszichológus | 138 | 826 | 1801 | 10 | 1668 | 9.5 | 15/15 | 3 | 4 | 9 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Érzelmek azonosításának nehézsége (`tas.DIF`) | TAS-20 | B | kész | szakpszichológus | 125 | 839 | 1983 | 10 | 1821 | 9.5 | 15/15 | 3 | 4 | 8 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Érzelmek leírásának nehézsége (`tas.DDF`) | TAS-20 | B | kész | szakpszichológus | 124 | 921 | 2014 | 11 | 1908 | 7 | 15/15 | 3 | 4 | 8 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Kifelé irányuló gondolkodás (`tas.EOT`) | TAS-20 | B | kész | szakpszichológus | 123 | 908 | 1967 | 10 | 1877 | 6 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Erekciós Funkció (`iief.EF`) | IIEF-15 | B | kész | szakpszichológus | 141 | 961 | 1844 | 10 | 1741 | 7.7 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Orgazmusfunkció (`iief.OF`) | IIEF-15 | B | kész | szakpszichológus | 153 | 979 | 1858 | 10 | 1784 | 5.7 | 15/15 | 4 | 4 | 5 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Szexuális Vágy (`iief.SD`) | IIEF-15 | B | kész | szakpszichológus | 150 | 760 | 1725 | 9 | 1637 | 6.1 | 15/15 | 4 | 4 | 2 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Közösülési Elégedettség (`iief.IS`) | IIEF-15 | B | kész | szakpszichológus | 128 | 949 | 1741 | 9 | 1654 | 6.4 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Általános Elégedettség (`iief.OS`) | IIEF-15 | B | kész | szakpszichológus | 134 | 1011 | 1862 | 10 | 1800 | 5.8 | 15/15 | 3 | 4 | 4 | igen | 2 (bands, wheel) | igen | igen | igen | 2026-12-17 |
| PEDT összpontszám (`pedt.total`) | PEDT | C | kész | szakpszichológus | 134 | 1298 | 2793 | 14 | 2637 | 6.6 | 15/15 | 4 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Partneri vágy (`sdi.D`) | SDI-2 | B | kész | szakpszichológus | 155 | 1073 | 1881 | 10 | 1738 | 9.4 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Szóló vágy (`sdi.S`) | SDI-2 | B | kész | szakpszichológus | 125 | 790 | 1705 | 9 | 1614 | 7 | 15/15 | 4 | 4 | 3 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| DES-II átlag (`des.total`) | DES-II | C | kész | szakpszichológus | 113 | 1176 | 2533 | 13 | 2343 | 8.8 | 15/15 | 3 | 4 | 6 | igen | – | – | igen | igen | 2026-12-17 |
| Abszorpció (`des.ABS`) | DES-II | B | kész | szakpszichológus | 155 | 803 | 1807 | 10 | 1690 | 8.2 | 15/15 | 3 | 5 | 6 | igen | – | – | igen | igen | 2026-12-17 |
| Amnézia (`des.AMN`) | DES-II | B | kész | szakpszichológus | 124 | 933 | 1877 | 10 | 1765 | 6.9 | 15/15 | 3 | 4 | 5 | igen | – | – | igen | igen | 2026-12-17 |
| Depersonalizáció / Derealizáció (`des.DPD`) | DES-II | B | kész | szakpszichológus | 124 | 853 | 1993 | 10 | 1868 | 8.2 | 15/15 | 3 | 5 | 5 | igen | – | – | igen | igen | 2026-12-17 |
| Szenvedélyes-Szerető (`ssss.PL`) | SSSS | B | kész | szakpszichológus | 123 | 1029 | 1904 | 10 | 1822 | 7 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Erős-Független (`ssss.PI`) | SSSS | B | kész | szakpszichológus | 147 | 989 | 1988 | 10 | 1859 | 8.6 | 15/15 | 4 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Nyitott-Direkt (`ssss.OD`) | SSSS | B | kész | szakpszichológus | 154 | 935 | 2001 | 11 | 1898 | 6.7 | 15/15 | 4 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Szexuális elégedettség (`nsss.total`) | NSSS | C | kész | szakpszichológus | 125 | 1076 | 2420 | 13 | 2228 | 8.5 | 15/15 | 4 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Ego-fókuszú (`nsss.EGO`) | NSSS | B | kész | szakpszichológus | 140 | 1155 | 1996 | 10 | 1890 | 7.4 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Partner- és aktivitásfókuszú (`nsss.PA`) | NSSS | B | kész | szakpszichológus | 130 | 1019 | 2024 | 11 | 1906 | 7.4 | 15/15 | 4 | 4 | 4 | igen | 1 (matrix) | – | igen | igen | 2026-12-18 |
| Szexuális Tudatosság (`saq.SC`) | SAQ | B | kész | szakpszichológus | 142 | 1086 | 2512 | 13 | 2302 | 9.4 | 15/15 | 4 | 5 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Szexuális Monitorozás (`saq.SM`) | SAQ | B | kész | szakpszichológus | 131 | 1064 | 2165 | 11 | 2028 | 7.9 | 15/15 | 4 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Vonzerő-Tudatosság (`saq.SA`) | SAQ | B | kész | szakpszichológus | 121 | 893 | 1792 | 9 | 1660 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Szexuális Asszertivitás (`saq.AS`) | SAQ | B | kész | szakpszichológus | 126 | 943 | 1994 | 10 | 1874 | 7.4 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Elismerő szavak (`love.A`) | Szeretetnyelvek | B | kész | szakpszichológus | 148 | 962 | 2116 | 11 | 1953 | 8.4 | 15/15 | 4 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Minőségi idő (`love.B`) | Szeretetnyelvek | B | kész | szakpszichológus | 142 | 948 | 1911 | 10 | 1757 | 9 | 15/15 | 3 | 4 | 5 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Ajándék elfogadása (`love.C`) | Szeretetnyelvek | B | kész | szakpszichológus | 150 | 862 | 2026 | 11 | 1893 | 7.6 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Szolgálat (`love.D`) | Szeretetnyelvek | B | kész | szakpszichológus | 153 | 986 | 2050 | 11 | 1896 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Fizikai érintés (`love.E`) | Szeretetnyelvek | B | kész | szakpszichológus | 127 | 953 | 2353 | 12 | 2189 | 8.1 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Sajnálat kifejezése (`apo.R`) | Bocsánatkérési nyelvek | B | kész | szakpszichológus | 154 | 838 | 2014 | 11 | 1861 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Felelősség vállalása (`apo.A`) | Bocsánatkérési nyelvek | B | kész | szakpszichológus | 134 | 800 | 2041 | 11 | 1935 | 6.3 | 15/15 | 3 | 4 | 4 | igen | 2 (flow, template) | – | igen | igen | 2026-12-17 |
| Jóvátétel (`apo.M`) | Bocsánatkérési nyelvek | B | kész | szakpszichológus | 121 | 780 | 1984 | 10 | 1825 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Őszinte megbánás (`apo.P`) | Bocsánatkérési nyelvek | B | kész | szakpszichológus | 130 | 902 | 2012 | 11 | 1914 | 6.7 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Bocsánat kérése (`apo.F`) | Bocsánatkérési nyelvek | B | kész | szakpszichológus | 132 | 959 | 1973 | 10 | 1818 | 9.1 | 15/15 | 3 | 4 | 4 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Biztonságérzet (`imago.n48`) | Imágó | B | kész | szakpszichológus | 122 | 1068 | 2269 | 12 | 2072 | 9.6 | 15/15 | 4 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Feltétel nélküli szeretet (`imago.n49`) | Imágó | B | kész | szakpszichológus | 134 | 1170 | 2314 | 12 | 2153 | 8 | 15/15 | 3 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Elfogadás (`imago.n50`) | Imágó | B | kész | szakpszichológus | 129 | 969 | 2069 | 11 | 1922 | 8.5 | 15/15 | 3 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Meghallgatás (`imago.n51`) | Imágó | B | kész | szakpszichológus | 140 | 1060 | 2158 | 11 | 2017 | 7.6 | 15/15 | 3 | 4 | 4 | igen | 2 (flow, template) | – | igen | igen | 2026-12-17 |
| Autonómia (`imago.n52`) | Imágó | B | kész | szakpszichológus | 129 | 909 | 1881 | 10 | 1779 | 6.7 | 15/15 | 3 | 4 | 2 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Játékosság (`imago.n53`) | Imágó | B | kész | szakpszichológus | 153 | 928 | 1786 | 9 | 1671 | 7.6 | 15/15 | 3 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Érzelmi közelség (`imago.n54`) | Imágó | B | kész | szakpszichológus | 133 | 805 | 1791 | 9 | 1659 | 8.2 | 15/15 | 3 | 5 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Fizikai érintés (`imago.n55`) | Imágó | B | kész | szakpszichológus | 127 | 759 | 1694 | 9 | 1576 | 8.1 | 15/15 | 3 | 4 | 2 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Elismerés (`imago.n56`) | Imágó | B | kész | szakpszichológus | 124 | 803 | 1683 | 9 | 1585 | 7.3 | 15/15 | 3 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Vezetés (`imago.n57`) | Imágó | B | kész | szakpszichológus | 121 | 703 | 1530 | 8 | 1432 | 7.9 | 15/15 | 3 | 5 | 2 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Nyitottság (`bf.O`) | Big Five | A | kész | szakpszichológus | 155 | 958 | 3381 | 17 | 3125 | 8.5 | 15/15 | 3 | 4 | 7 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Lelkiismeretesség (`bf.C`) | Big Five | A | kész | szakpszichológus | 155 | 1081 | 3532 | 18 | 3289 | 7.7 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Extraverzió (`bf.E`) | Big Five | A | kész | szakpszichológus | 163 | 1161 | 3364 | 17 | 3144 | 8 | 15/15 | 3 | 4 | 5 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Barátságosság (`bf.A`) | Big Five | A | kész | szakpszichológus | 173 | 1134 | 3387 | 17 | 3157 | 7.6 | 15/15 | 3 | 4 | 6 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Neuroticizmus (`bf.N`) | Big Five | A | kész | szakpszichológus | 165 | 1063 | 3349 | 17 | 3109 | 8.5 | 15/15 | 3 | 4 | 8 | igen | 2 (cycle, venn) | – | igen | igen | 2026-12-17 |
| Kreativitás (`via.creativity`) | VIA-72 | B | kész | szakpszichológus | 130 | 893 | 1879 | 10 | 1757 | 7.8 | 15/15 | 3 | 5 | 5 | igen | 2 (bands, flow) | igen | igen | igen | 2026-12-17 |
| Kíváncsiság (`via.curiosity`) | VIA-72 | B | kész | szakpszichológus | 127 | 816 | 1670 | 9 | 1582 | 6.7 | 15/15 | 3 | 4 | 5 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Ítélőképesség (`via.judgment`) | VIA-72 | B | kész | szakpszichológus | 124 | 757 | 1669 | 9 | 1606 | 5.3 | 15/15 | 3 | 4 | 4 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Tanulás szeretete (`via.learning`) | VIA-72 | B | kész | szakpszichológus | 121 | 719 | 1594 | 8 | 1502 | 7 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Bölcsesség / perspektíva (`via.perspective`) | VIA-72 | B | kész | szakpszichológus | 141 | 894 | 1789 | 9 | 1641 | 9.6 | 15/15 | 3 | 4 | 7 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Bátorság (`via.bravery`) | VIA-72 | B | kész | szakpszichológus | 125 | 760 | 1613 | 9 | 1501 | 8.3 | 15/15 | 3 | 4 | 3 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Kitartás (`via.perseverance`) | VIA-72 | B | kész | szakpszichológus | 135 | 851 | 1641 | 9 | 1532 | 8.2 | 15/15 | 3 | 4 | 8 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Őszinteség (`via.honesty`) | VIA-72 | B | kész | szakpszichológus | 133 | 911 | 1841 | 10 | 1762 | 6.5 | 15/15 | 3 | 5 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Lelkesedés (`via.zest`) | VIA-72 | B | kész | szakpszichológus | 134 | 963 | 2043 | 11 | 1880 | 9.4 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Szeretet (`via.love`) | VIA-72 | B | kész | szakpszichológus | 138 | 1026 | 1960 | 10 | 1850 | 7.4 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kedvesség (`via.kindness`) | VIA-72 | B | kész | szakpszichológus | 124 | 940 | 1808 | 10 | 1681 | 8.1 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Szociális intelligencia (`via.social_iq`) | VIA-72 | B | kész | szakpszichológus | 126 | 819 | 1785 | 9 | 1683 | 6.8 | 15/15 | 3 | 4 | 5 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Csapatmunka (`via.teamwork`) | VIA-72 | B | kész | szakpszichológus | 122 | 803 | 1832 | 10 | 1687 | 9.3 | 15/15 | 3 | 4 | 4 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Igazságosság (`via.fairness`) | VIA-72 | B | kész | szakpszichológus | 154 | 690 | 1755 | 9 | 1677 | 5.9 | 15/15 | 3 | 4 | 4 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Vezetői készség (`via.leadership`) | VIA-72 | B | kész | szakpszichológus | 128 | 793 | 1730 | 9 | 1600 | 9.3 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Megbocsátás (`via.forgiveness`) | VIA-72 | B | kész | szakpszichológus | 140 | 889 | 1930 | 10 | 1787 | 8.9 | 15/15 | 3 | 4 | 7 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Alázat (`via.humility`) | VIA-72 | B | kész | szakpszichológus | 139 | 957 | 1852 | 10 | 1731 | 7.6 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Óvatosság (`via.prudence`) | VIA-72 | B | kész | szakpszichológus | 123 | 852 | 1769 | 9 | 1621 | 9.6 | 15/15 | 3 | 4 | 5 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Önszabályozás (`via.self_regulation`) | VIA-72 | B | kész | szakpszichológus | 123 | 826 | 1870 | 10 | 1731 | 9.6 | 15/15 | 3 | 4 | 6 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Szépség értékelése (`via.beauty`) | VIA-72 | B | kész | szakpszichológus | 128 | 813 | 1958 | 10 | 1817 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Hála (`via.gratitude`) | VIA-72 | B | kész | szakpszichológus | 129 | 862 | 1899 | 10 | 1745 | 9 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Remény (`via.hope`) | VIA-72 | B | kész | szakpszichológus | 150 | 783 | 1742 | 9 | 1592 | 9.8 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Humor (`via.humor`) | VIA-72 | B | kész | szakpszichológus | 135 | 602 | 1598 | 8 | 1491 | 7.4 | 15/15 | 3 | 4 | 3 | igen | 1 (matrix) | – | igen | igen | 2026-12-17 |
| Spiritualitás (`via.spirituality`) | VIA-72 | B | kész | szakpszichológus | 128 | 763 | 1693 | 9 | 1603 | 6.8 | 15/15 | 3 | 5 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Eros (szenvedélyes) (`las.eros`) | LAS-SF | B | kész | szakpszichológus | 128 | 1141 | 2185 | 11 | 2052 | 7.3 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Ludus (játékos) (`las.ludus`) | LAS-SF | B | kész | szakpszichológus | 137 | 817 | 1928 | 10 | 1778 | 9 | 15/15 | 3 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Storge (baráti) (`las.storge`) | LAS-SF | B | kész | szakpszichológus | 125 | 1077 | 2141 | 11 | 2019 | 6.8 | 15/15 | 4 | 4 | 9 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Pragma (gyakorlatias) (`las.pragma`) | LAS-SF | B | kész | szakpszichológus | 130 | 964 | 2188 | 11 | 2067 | 6.6 | 15/15 | 4 | 4 | 6 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Mania (birtokló) (`las.mania`) | LAS-SF | B | kész | szakpszichológus | 131 | 980 | 1981 | 10 | 1821 | 9.1 | 15/15 | 3 | 5 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Agape (önfeláldozó) (`las.agape`) | LAS-SF | B | kész | szakpszichológus | 123 | 1086 | 2170 | 11 | 2002 | 9 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Versengő (`tki.comp`) | Konfliktusmódok | B | kész | szakpszichológus | 124 | 737 | 1930 | 10 | 1839 | 6.5 | 15/15 | 3 | 5 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Együttműködő (`tki.coll`) | Konfliktusmódok | B | kész | szakpszichológus | 129 | 790 | 1875 | 10 | 1771 | 6.5 | 15/15 | 3 | 4 | 5 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Kompromisszumkereső (`tki.compr`) | Konfliktusmódok | B | kész | szakpszichológus | 137 | 771 | 1764 | 9 | 1699 | 4.9 | 15/15 | 4 | 4 | 4 | igen | 1 (matrix) | – | igen | igen | 2026-12-17 |
| Elkerülő (`tki.avoid`) | Konfliktusmódok | B | kész | szakpszichológus | 143 | 776 | 1741 | 9 | 1606 | 8.9 | 15/15 | 3 | 4 | 5 | igen | 2 (flow, matrix) | – | igen | igen | 2026-12-17 |
| Alkalmazkodó (`tki.acc`) | Konfliktusmódok | B | kész | szakpszichológus | 140 | 975 | 1897 | 10 | 1786 | 8.6 | 15/15 | 3 | 4 | 5 | igen | 2 (cycle, matrix) | – | igen | igen | 2026-12-17 |
| Önérvényesítés-index (`tki.assert`) | Konfliktusmódok | B | kész | szakpszichológus | 134 | 1002 | 1683 | 9 | 1562 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 2 (bands, flow) | igen | igen | igen | 2026-12-17 |
| Együttműködés-index (`tki.coop`) | Konfliktusmódok | B | kész | szakpszichológus | 143 | 997 | 1775 | 9 | 1663 | 7.9 | 15/15 | 3 | 4 | 4 | igen | 1 (matrix) | – | igen | igen | 2026-12-17 |
| Alapok átlaga (`gott.strength`) | Gottman-térkép | B | kész | szakpszichológus | 154 | 1152 | 2461 | 13 | 2280 | 9.2 | 15/15 | 3 | 4 | 9 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Négy lovas átlaga (`gott.risk`) | Gottman-térkép | B | kész | szakpszichológus | 160 | 956 | 1997 | 10 | 1837 | 9.6 | 15/15 | 3 | 4 | 7 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Szeretet-térkép (`gott.maps`) | Gottman-térkép | B | kész | szakpszichológus | 146 | 803 | 2031 | 11 | 1941 | 6.5 | 15/15 | 3 | 5 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Megbecsülés és csodálat (`gott.fond`) | Gottman-térkép | B | kész | szakpszichológus | 152 | 820 | 1864 | 10 | 1800 | 5.2 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Egymás felé fordulás (`gott.turn`) | Gottman-térkép | B | kész | szakpszichológus | 121 | 812 | 1721 | 9 | 1654 | 5.6 | 15/15 | 3 | 4 | 2 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Javítási kísérletek (`gott.repair`) | Gottman-térkép | B | kész | szakpszichológus | 121 | 712 | 1712 | 9 | 1656 | 5.2 | 15/15 | 3 | 4 | 5 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
| Kritika (`gott.crit`) | Gottman-térkép | B | kész | szakpszichológus | 128 | 704 | 1561 | 8 | 1496 | 6 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Megvetés (`gott.cont`) | Gottman-térkép | B | kész | szakpszichológus | 136 | 723 | 1679 | 9 | 1564 | 8.4 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Védekezés (`gott.def`) | Gottman-térkép | B | kész | szakpszichológus | 124 | 715 | 1624 | 9 | 1538 | 7.2 | 15/15 | 4 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Falazás (`gott.stone`) | Gottman-térkép | B | kész | szakpszichológus | 126 | 730 | 1619 | 9 | 1527 | 7.7 | 15/15 | 3 | 4 | 4 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Felfedező (`fti.exp`) | Fisher-temperamentum | B | kész | szakpszichológus | 127 | 898 | 2105 | 11 | 1972 | 7.9 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Építő (`fti.bld`) | Fisher-temperamentum | B | kész | szakpszichológus | 141 | 954 | 1936 | 10 | 1786 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Irányító (`fti.dir`) | Fisher-temperamentum | B | kész | szakpszichológus | 132 | 939 | 1944 | 10 | 1802 | 8.3 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Közvetítő (`fti.neg`) | Fisher-temperamentum | B | kész | szakpszichológus | 139 | 910 | 1889 | 10 | 1799 | 6.8 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Önirányítás (`pvq.SD`) | PVQ-21 | B | kész | szakpszichológus | 149 | 980 | 1760 | 9 | 1655 | 8 | 15/15 | 3 | 4 | 7 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Stimuláció (`pvq.ST`) | PVQ-21 | B | kész | szakpszichológus | 133 | 878 | 1752 | 9 | 1604 | 9.8 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Hedonizmus (`pvq.HE`) | PVQ-21 | B | kész | szakpszichológus | 134 | 671 | 1432 | 8 | 1329 | 8.3 | 15/15 | 3 | 4 | 6 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Teljesítmény (`pvq.AC`) | PVQ-21 | B | kész | szakpszichológus | 135 | 812 | 1569 | 8 | 1447 | 8.7 | 15/15 | 3 | 4 | 7 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Hatalom (`pvq.PO`) | PVQ-21 | B | kész | szakpszichológus | 126 | 785 | 1991 | 10 | 1854 | 8.4 | 15/15 | 3 | 4 | 5 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Biztonság (`pvq.SE`) | PVQ-21 | B | kész | szakpszichológus | 121 | 755 | 2059 | 11 | 1905 | 8.1 | 15/15 | 4 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Konformitás (`pvq.CO`) | PVQ-21 | B | kész | szakpszichológus | 136 | 719 | 2038 | 11 | 1890 | 8 | 15/15 | 3 | 4 | 5 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Hagyomány (`pvq.TR`) | PVQ-21 | B | kész | szakpszichológus | 134 | 799 | 1966 | 10 | 1804 | 9.3 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Jóindulat (`pvq.BE`) | PVQ-21 | B | kész | szakpszichológus | 141 | 844 | 1966 | 10 | 1804 | 9.1 | 15/15 | 3 | 4 | 6 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Univerzalizmus (`pvq.UN`) | PVQ-21 | B | kész | szakpszichológus | 121 | 824 | 1947 | 10 | 1803 | 8.4 | 15/15 | 3 | 4 | 6 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Nyitottság a változásra (`pvq.ho_OC`) | PVQ-21 | B | kész | szakpszichológus | 144 | 834 | 1931 | 10 | 1806 | 7.5 | 15/15 | 4 | 4 | 5 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Önérvényesítés (`pvq.ho_SE`) | PVQ-21 | B | kész | szakpszichológus | 127 | 945 | 2123 | 11 | 2013 | 6.7 | 15/15 | 4 | 4 | 6 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Megőrzés (`pvq.ho_CO`) | PVQ-21 | B | kész | szakpszichológus | 135 | 1013 | 2274 | 12 | 2097 | 8.7 | 15/15 | 3 | 4 | 7 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Önmeghaladás (`pvq.ho_ST`) | PVQ-21 | B | kész | szakpszichológus | 135 | 966 | 2374 | 12 | 2200 | 8.2 | 15/15 | 3 | 5 | 7 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Megfelelő (`ft.U`) | Négy tendencia | B | kész | szakpszichológus | 124 | 755 | 1933 | 10 | 1798 | 7.9 | 15/15 | 3 | 4 | 1 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kérdező (`ft.Q`) | Négy tendencia | B | kész | szakpszichológus | 132 | 727 | 1849 | 10 | 1725 | 7.6 | 15/15 | 3 | 4 | 1 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kötelességtudó (`ft.O`) | Négy tendencia | B | kész | szakpszichológus | 120 | 878 | 1847 | 10 | 1734 | 7.3 | 15/15 | 3 | 5 | 4 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
| Lázadó (`ft.R`) | Négy tendencia | B | kész | szakpszichológus | 124 | 837 | 1607 | 9 | 1528 | 6 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Tényfeltáró (`kolbe.ff`) | Cselekvési módok | B | kész | szakpszichológus | 123 | 942 | 1779 | 9 | 1666 | 8.2 | 15/15 | 3 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Rendszerező (`kolbe.ft`) | Cselekvési módok | B | kész | szakpszichológus | 192 | 851 | 1747 | 9 | 1636 | 8.2 | 15/15 | 4 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Gyorsindító (`kolbe.qs`) | Cselekvési módok | B | kész | szakpszichológus | 135 | 899 | 2133 | 11 | 2019 | 7 | 15/15 | 3 | 4 | 2 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Megvalósító (`kolbe.im`) | Cselekvési módok | B | kész | szakpszichológus | 129 | 825 | 1953 | 10 | 1893 | 4.4 | 15/15 | 3 | 4 | 1 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| MEQ-pontszám (`meq.total`) | MEQ | C | kész | szakpszichológus | 151 | 798 | 1845 | 10 | 1733 | 7.1 | 15/15 | 3 | 5 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| IPS összpontszám (`ips.total`) | IPS | C | kész | szakpszichológus | 122 | 910 | 1886 | 10 | 1776 | 7.1 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| DERS-SF összpontszám (`ders.total`) | DERS-SF | A | kész | szakpszichológus | 167 | 1535 | 3802 | 20 | 3508 | 9.5 | 15/15 | 3 | 5 | 13 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Korlátozott stratégiák (`ders.strat`) | DERS-SF | A | kész | szakpszichológus | 202 | 1511 | 3530 | 18 | 3287 | 8.3 | 15/15 | 3 | 4 | 17 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Érzelmek el nem fogadása (`ders.nonacc`) | DERS-SF | A | kész | szakpszichológus | 196 | 1619 | 3968 | 20 | 3654 | 9.2 | 15/15 | 4 | 5 | 16 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Impulzuskontroll (`ders.impulse`) | DERS-SF | A | kész | szakpszichológus | 170 | 1617 | 3740 | 19 | 3454 | 8.6 | 15/15 | 3 | 4 | 20 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
| Célirányos működés (`ders.goals`) | DERS-SF | A | kész | szakpszichológus | 164 | 1306 | 3229 | 17 | 2969 | 9.3 | 15/15 | 3 | 4 | 16 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Érzelmi tudatosság hiánya (`ders.aware`) | DERS-SF | A | kész | szakpszichológus | 160 | 1841 | 3816 | 20 | 3544 | 8.3 | 15/15 | 3 | 4 | 19 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Érzelmi tisztánlátás hiánya (`ders.clarity`) | DERS-SF | A | kész | szakpszichológus | 173 | 1672 | 3470 | 18 | 3193 | 9.1 | 15/15 | 3 | 4 | 24 | igen | 2 (flow, template) | – | igen | igen | 2026-12-17 |
| Önegyüttérzés (átlag) (`scs.total`) | SCS-SF | A | kész | szakpszichológus | 174 | 1842 | 4182 | 21 | 3852 | 9.5 | 15/15 | 3 | 4 | 17 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Önkedvesség (`scs.SK`) | SCS-SF | A | kész | szakpszichológus | 167 | 1403 | 3651 | 19 | 3395 | 8.1 | 15/15 | 3 | 5 | 13 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Önítélkezés (nyers) (`scs.SJ`) | SCS-SF | A | kész | szakpszichológus | 160 | 1396 | 3693 | 19 | 3429 | 8.1 | 15/15 | 3 | 4 | 12 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Közös emberi tapasztalat (`scs.CH`) | SCS-SF | A | kész | szakpszichológus | 155 | 1672 | 3931 | 20 | 3606 | 9.7 | 15/15 | 3 | 4 | 12 | igen | 2 (cycle, flow) | – | igen | igen | 2026-12-17 |
| Elszigeteltség (nyers) (`scs.IS`) | SCS-SF | A | kész | szakpszichológus | 170 | 1663 | 3662 | 19 | 3436 | 7.8 | 15/15 | 3 | 4 | 14 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Tudatos jelenlét (`scs.MI`) | SCS-SF | A | kész | szakpszichológus | 215 | 1716 | 4083 | 21 | 3779 | 8.5 | 15/15 | 3 | 4 | 19 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Túlazonosulás (nyers) (`scs.OI`) | SCS-SF | A | kész | szakpszichológus | 175 | 1463 | 3788 | 19 | 3498 | 8.8 | 15/15 | 3 | 4 | 16 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Érzelmi evés (`tfeq.EE`) | TFEQ-R18 | B | kész | szakpszichológus | 123 | 918 | 1982 | 10 | 1829 | 8.9 | 15/15 | 3 | 4 | 11 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kontrollálatlan evés (`tfeq.UE`) | TFEQ-R18 | B | kész | szakpszichológus | 123 | 870 | 1903 | 10 | 1767 | 8 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kognitív visszafogás (`tfeq.CR`) | TFEQ-R18 | B | kész | szakpszichológus | 129 | 942 | 2057 | 11 | 1912 | 7.9 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| A rész: jelzett tételek (`asrs.partA`) | ASRS v1.1 | C | kész | szakpszichológus | 101 | 853 | 1579 | 8 | 1511 | 6.1 | 15/15 | 3 | 4 | 5 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Figyelmetlenség (`asrs.inatt`) | ASRS v1.1 | B | kész | szakpszichológus | 130 | 940 | 1747 | 9 | 1627 | 8.6 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Hiperaktivitás / impulzivitás (`asrs.hyper`) | ASRS v1.1 | B | kész | szakpszichológus | 128 | 790 | 1678 | 9 | 1584 | 7.5 | 15/15 | 3 | 4 | 9 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| B rész: gyakori tünetek (`asrs.partB`) | ASRS v1.1 | C | kész | szakpszichológus | 92 | 598 | 1243 | 7 | 1156 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| PHQ-9 összpontszám (`phq9.total`) | PHQ-9 | C | kész | szakpszichológus | 125 | 1101 | 2224 | 12 | 2056 | 9 | 15/15 | 3 | 4 | 11 | igen | – | – | igen | igen | 2026-12-17 |
| GAD-7 összpontszám (`gad7.total`) | GAD-7 | C | kész | szakpszichológus | 116 | 683 | 1448 | 8 | 1351 | 9.3 | 15/15 | 3 | 4 | 7 | igen | 2 (cycle, venn) | – | igen | igen | 2026-12-17 |
| Önértékelés (RSES) (`rses.total`) | RSES | C | kész | szakpszichológus | 108 | 915 | 2151 | 11 | 1988 | 8.5 | 15/15 | 3 | 5 | 9 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Énhatékonyság (GSE) (`gse.total`) | GSE | C | kész | szakpszichológus | 114 | 839 | 1860 | 10 | 1751 | 7.1 | 15/15 | 3 | 4 | 5 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Ítélettől való félelem (BFNE-II) (`bfne.total`) | BFNE-II | C | kész | szakpszichológus | 104 | 724 | 1691 | 9 | 1596 | 7.3 | 15/15 | 3 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Gyakorlati önbizalom (átlag) (`obgy.total`) | Gyakorlati önbizalom | C | kész | szakpszichológus | 127 | 764 | 1814 | 10 | 1704 | 7.6 | 15/15 | 3 | 4 | 2 | igen | 2 (bands, wheel) | igen | igen | igen | 2026-12-17 |
| Kiállás magamért (`obgy.KI`) | Gyakorlati önbizalom | B | kész | szakpszichológus | 129 | 887 | 1942 | 10 | 1821 | 7.7 | 15/15 | 3 | 4 | 5 | igen | 2 (bands, flow) | igen | igen | igen | 2026-12-17 |
| Határok, nemet mondás (`obgy.HA`) | Gyakorlati önbizalom | B | kész | szakpszichológus | 149 | 1068 | 2410 | 13 | 2254 | 8 | 15/15 | 3 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kezdeményezés, kockázat (`obgy.KE`) | Gyakorlati önbizalom | B | kész | szakpszichológus | 145 | 896 | 1847 | 10 | 1740 | 7.7 | 15/15 | 3 | 4 | 4 | igen | 2 (bands, flow) | igen | igen | igen | 2026-12-17 |
| Hibák, kudarc kezelése (`obgy.HI`) | Gyakorlati önbizalom | B | kész | szakpszichológus | 145 | 828 | 1669 | 9 | 1539 | 8.9 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Láthatóság, elismerés (`obgy.LA`) | Gyakorlati önbizalom | B | kész | szakpszichológus | 138 | 1005 | 1770 | 9 | 1650 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Jóllét (`pulse.who5`) | Havi állapotfelmérés | C | kész | szakpszichológus | 116 | 671 | 1216 | 7 | 1162 | 6.7 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Stressz (`pulse.pss4`) | Havi állapotfelmérés | C | kész | szakpszichológus | 91 | 550 | 1140 | 6 | 1099 | 5.7 | 15/15 | 3 | 4 | 2 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kimerültség (`pulse.cbiP`) | Havi állapotfelmérés | C | kész | szakpszichológus | 129 | 716 | 1585 | 8 | 1458 | 9.3 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Magányosság (`pulse.ucla`) | Havi állapotfelmérés | C | kész | szakpszichológus | 109 | 635 | 1435 | 8 | 1355 | 7.6 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Alvás (`pulse.sleep`) | Havi állapotfelmérés | C | kész | szakpszichológus | 111 | 550 | 1280 | 7 | 1246 | 4.7 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Jóllét (WHO-5) (`who5.total`) | WHO-5 | C | kész | szakpszichológus | 104 | 821 | 1836 | 10 | 1750 | 7.2 | 15/15 | 3 | 4 | 5 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Észlelt stressz (PSS-10) (`pss.total`) | PSS-10 | C | kész | szakpszichológus | 80 | 684 | 1296 | 7 | 1196 | 9.8 | 15/15 | 3 | 5 | 7 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Tehetetlenség-érzés (`pss.H`) | PSS-10 | B | kész | szakpszichológus | 145 | 931 | 1698 | 9 | 1583 | 8.7 | 15/15 | 3 | 4 | 10 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Megküzdési bizalom hiánya (`pss.E`) | PSS-10 | B | kész | szakpszichológus | 136 | 859 | 1812 | 10 | 1723 | 6.7 | 15/15 | 3 | 4 | 10 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Személyes kiégés (`cbi.P`) | CBI | B | kész | szakpszichológus | 137 | 779 | 1987 | 10 | 1875 | 7.7 | 15/15 | 3 | 4 | 10 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Munkához kötött kiégés (`cbi.W`) | CBI | B | kész | szakpszichológus | 129 | 820 | 1763 | 9 | 1678 | 6.8 | 15/15 | 3 | 4 | 7 | igen | 1 (matrix) | – | igen | igen | 2026-12-17 |
| Reziliencia (BRS) (`brs.total`) | BRS | B | kész | szakpszichológus | 131 | 1000 | 2076 | 11 | 1959 | 7.2 | 15/15 | 3 | 4 | 9 | igen | 2 (bands, wheel) | igen | igen | igen | 2026-12-17 |
| Magányosság (UCLA-3) (`ucla.total`) | UCLA-3 | C | kész | szakpszichológus | 97 | 561 | 1199 | 6 | 1126 | 8.1 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Az értelem jelenléte (`mlq.P`) | MLQ | B | kész | szakpszichológus | 123 | 807 | 1861 | 10 | 1729 | 8.4 | 15/15 | 3 | 4 | 9 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Az értelem keresése (`mlq.S`) | MLQ | B | kész | szakpszichológus | 130 | 903 | 1810 | 10 | 1693 | 7.6 | 15/15 | 3 | 4 | 6 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Tudatos jelenlét (MAAS) (`maas.total`) | MAAS | B | kész | szakpszichológus | 146 | 993 | 1907 | 10 | 1788 | 7.1 | 15/15 | 3 | 4 | 8 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Alvásminőség (SCI) (`sci.total`) | SCI | C | kész | szakpszichológus | 93 | 681 | 1226 | 7 | 1175 | 6.4 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Nappali álmosság (Epworth) (`ess.total`) | Epworth | C | kész | szakpszichológus | 87 | 608 | 1062 | 6 | 999 | 8.2 | 15/15 | 3 | 4 | 3 | igen | 2 (bands, venn) | igen | igen | igen | 2026-12-17 |
| Testkép (BAS-2) (`bas.total`) | BAS-2 | C | kész | szakpszichológus | 115 | 654 | 1681 | 9 | 1565 | 8 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Munkahelyi bevonódás (UWES-9) (`uwes.total`) | UWES-9 | C | kész | szakpszichológus | 103 | 775 | 1674 | 9 | 1622 | 5.5 | 15/15 | 3 | 4 | 6 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Lendület (`uwes.VI`) | UWES-9 | B | kész | szakpszichológus | 133 | 992 | 2306 | 12 | 2138 | 8.5 | 15/15 | 4 | 4 | 6 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Elkötelezettség (`uwes.DE`) | UWES-9 | B | kész | szakpszichológus | 124 | 810 | 1999 | 10 | 1835 | 9.6 | 15/15 | 4 | 4 | 5 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Elmélyülés (`uwes.AB`) | UWES-9 | B | kész | szakpszichológus | 131 | 857 | 1873 | 10 | 1756 | 7.3 | 15/15 | 3 | 4 | 5 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Kitartás (Grit-S) (`grit.total`) | Grit-S | C | kész | szakpszichológus | 84 | 655 | 1509 | 8 | 1387 | 8.9 | 15/15 | 3 | 5 | 6 | igen | 2 (bands, matrix) | igen | igen | igen | 2026-12-17 |
| Az érdeklődés állandósága (`grit.CI`) | Grit-S | B | kész | szakpszichológus | 124 | 835 | 1893 | 10 | 1733 | 9.7 | 15/15 | 3 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Erőfeszítés kitartása (`grit.PE`) | Grit-S | B | kész | szakpszichológus | 141 | 680 | 1603 | 9 | 1506 | 7.9 | 15/15 | 3 | 4 | 8 | igen | 2 (cycle, venn) | – | igen | igen | 2026-12-17 |
| Magas mérce (`saps.S`) | SAPS | B | kész | szakpszichológus | 127 | 1042 | 1875 | 10 | 1760 | 7.1 | 15/15 | 3 | 4 | 8 | igen | 1 (matrix) | – | igen | igen | 2026-12-17 |
| Diszkrepancia (soha nem elég) (`saps.D`) | SAPS | B | kész | szakpszichológus | 134 | 920 | 1760 | 9 | 1653 | 7.4 | 15/15 | 3 | 4 | 7 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Énkép-tisztaság (SCCS) (`sccs.total`) | SCCS | C | kész | szakpszichológus | 89 | 785 | 1628 | 9 | 1562 | 5.7 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Élettel való elégedettség (SWLS) (`swls.total`) | SWLS | C | kész | szakpszichológus | 83 | 738 | 1540 | 8 | 1440 | 7.5 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Optimizmus (LOT-R) (`lotr.total`) | LOT-R | C | kész | szakpszichológus | 137 | 876 | 2022 | 11 | 1899 | 7.8 | 15/15 | 3 | 5 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Hála (GQ-6) (`gq6.total`) | GQ-6 | C | kész | szakpszichológus | 127 | 1194 | 2432 | 13 | 2254 | 8.3 | 15/15 | 3 | 4 | 5 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
| Autonómia – kielégülés (`bpns.AS`) | BPNSFS | B | kész | szakpszichológus | 145 | 1036 | 2097 | 11 | 1948 | 8.6 | 15/15 | 3 | 4 | 3 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Autonómia – frusztráció (`bpns.AF`) | BPNSFS | B | kész | szakpszichológus | 126 | 948 | 1980 | 10 | 1864 | 7.3 | 15/15 | 3 | 5 | 5 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Kapcsolódás – kielégülés (`bpns.RS`) | BPNSFS | B | kész | szakpszichológus | 123 | 814 | 1852 | 10 | 1776 | 5.1 | 15/15 | 3 | 4 | 4 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Kapcsolódás – frusztráció (`bpns.RF`) | BPNSFS | B | kész | szakpszichológus | 135 | 824 | 1969 | 10 | 1876 | 6.4 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kompetencia – kielégülés (`bpns.CS`) | BPNSFS | B | kész | szakpszichológus | 140 | 951 | 1687 | 9 | 1588 | 7.8 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kompetencia – frusztráció (`bpns.CF`) | BPNSFS | B | kész | szakpszichológus | 121 | 740 | 1579 | 8 | 1471 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| AUDIT összpontszám (`audit.total`) | AUDIT | C | kész | szakpszichológus | 108 | 909 | 1815 | 10 | 1669 | 9.4 | 15/15 | 3 | 4 | 5 | igen | – | – | igen | igen | 2026-12-17 |
| Fogyasztás (`audit.C`) | AUDIT | B | kész | szakpszichológus | 148 | 911 | 1996 | 10 | 1890 | 7 | 15/15 | 3 | 4 | 6 | igen | – | – | igen | igen | 2026-12-17 |
| Kontroll elvesztése (`audit.D`) | AUDIT | B | kész | szakpszichológus | 138 | 908 | 2074 | 11 | 1952 | 7.7 | 15/15 | 3 | 4 | 5 | igen | – | – | igen | igen | 2026-12-17 |
| Következmények (`audit.H`) | AUDIT | B | kész | szakpszichológus | 152 | 1080 | 2380 | 12 | 2242 | 7 | 15/15 | 3 | 4 | 8 | igen | – | – | igen | igen | 2026-12-17 |
| Problémás telefonhasználat (SAS-SV) (`sas.total`) | SAS-SV | C | kész | szakpszichológus | 128 | 795 | 1768 | 9 | 1647 | 8.1 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Önkontroll (BSCS) (`bscs.total`) | BSCS | C | kész | szakpszichológus | 118 | 790 | 1814 | 10 | 1715 | 7 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Észrevevés (`maia2.noticing`) | MAIA-2 | B | kész | szakpszichológus | 125 | 772 | 1774 | 9 | 1669 | 7.5 | 15/15 | 3 | 4 | 6 | igen | 1 (body) | – | igen | igen | 2026-12-17 |
| Nem-elterelődés (`maia2.not-distract`) | MAIA-2 | B | kész | szakpszichológus | 126 | 792 | 1750 | 9 | 1679 | 6.3 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Nem-aggódás (`maia2.not-worry`) | MAIA-2 | B | kész | szakpszichológus | 130 | 851 | 1669 | 9 | 1562 | 8.3 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Figyelem-szabályozás (`maia2.attention`) | MAIA-2 | B | kész | szakpszichológus | 130 | 683 | 1543 | 8 | 1460 | 7.1 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Érzelmi tudatosság (`maia2.emotional-aware`) | MAIA-2 | B | kész | szakpszichológus | 141 | 867 | 1831 | 10 | 1749 | 6 | 15/15 | 3 | 4 | 7 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Önszabályozás (`maia2.self-reg`) | MAIA-2 | B | kész | szakpszichológus | 130 | 782 | 1472 | 8 | 1398 | 7.4 | 15/15 | 3 | 4 | 6 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Test-hallgatás (`maia2.body-listen`) | MAIA-2 | B | kész | szakpszichológus | 138 | 839 | 1582 | 8 | 1499 | 7.7 | 15/15 | 3 | 4 | 6 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Bizalom (`maia2.trusting`) | MAIA-2 | B | kész | szakpszichológus | 136 | 832 | 1564 | 8 | 1525 | 3.8 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| SES — Szexuális izgalom (`sisses.ses`) | SIS/SES | B | kész | szakpszichológus | 123 | 983 | 2274 | 12 | 2117 | 7.5 | 15/15 | 3 | 4 | 8 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| SIS1 — Belső gátlás (`sisses.sis1`) | SIS/SES | B | kész | szakpszichológus | 120 | 963 | 2188 | 11 | 2067 | 6.1 | 15/15 | 3 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| SIS2 — Külső gátlás (`sisses.sis2`) | SIS/SES | B | kész | szakpszichológus | 129 | 852 | 1997 | 10 | 1906 | 5.7 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Szorongás (`kotodes.anx`) | Kötődési mélytérkép | A | kész | szakpszichológus | 208 | 1458 | 4490 | 23 | 4218 | 7.2 | 15/15 | 3 | 4 | 9 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
| Elkerülés (`kotodes.avo`) | Kötődési mélytérkép | A | kész | szakpszichológus | 185 | 1289 | 3864 | 20 | 3577 | 8.2 | 15/15 | 3 | 4 | 10 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Érzelmi Depriváció (`ysq.ed`) | YSQ-L | A | kész | szakpszichológus | 158 | 1217 | 3509 | 18 | 3287 | 7.2 | 15/15 | 3 | 4 | 8 | igen | 3 (bands, cycle, template) | igen | igen | igen | 2026-12-17 |
| Elhagyatottság / Instabilitás (`ysq.ab`) | YSQ-L | A | kész | szakpszichológus | 167 | 1124 | 3380 | 17 | 3119 | 8.5 | 15/15 | 3 | 5 | 8 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Bizalmatlanság / Abúzus (`ysq.ma`) | YSQ-L | A | kész | szakpszichológus | 185 | 1152 | 3607 | 19 | 3328 | 8.5 | 15/15 | 3 | 4 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Társas Izoláció (`ysq.si`) | YSQ-L | A | kész | szakpszichológus | 154 | 1182 | 3646 | 19 | 3429 | 6.9 | 15/15 | 3 | 4 | 12 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Fogyatékosság / Szégyen (`ysq.ds`) | YSQ-L | A | kész | szakpszichológus | 155 | 1192 | 3495 | 18 | 3261 | 7.7 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Társas Nemkívánatosság (`ysq.su`) | YSQ-L | A | kész | szakpszichológus | 167 | 1134 | 3531 | 18 | 3283 | 7.9 | 15/15 | 3 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Teljesítmény Kudarc (`ysq.fa`) | YSQ-L | A | kész | szakpszichológus | 166 | 1051 | 3377 | 17 | 3097 | 8.9 | 15/15 | 3 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-18 |
| Funkcionális Függőség (`ysq.di`) | YSQ-L | A | kész | szakpszichológus | 155 | 1103 | 3619 | 19 | 3347 | 8.3 | 15/15 | 3 | 4 | 4 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Sérülékenység (`ysq.vh`) | YSQ-L | A | kész | szakpszichológus | 150 | 1321 | 3687 | 19 | 3427 | 8.1 | 15/15 | 3 | 5 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Behálózottság (`ysq.em`) | YSQ-L | A | kész | szakpszichológus | 189 | 1161 | 3526 | 18 | 3273 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 2 (bands, cycle) | igen | igen | igen | 2026-12-17 |
| Leigázottság (`ysq.sb`) | YSQ-L | A | kész | szakpszichológus | 165 | 1124 | 3610 | 19 | 3281 | 9.9 | 15/15 | 4 | 4 | 5 | igen | 1 (flow) | – | igen | igen | 2026-12-17 |
| Önfeláldozás (`ysq.ss`) | YSQ-L | A | kész | szakpszichológus | 176 | 1157 | 3337 | 17 | 3077 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Érzelmi Gátoltság (`ysq.ei`) | YSQ-L | A | kész | szakpszichológus | 156 | 1182 | 3498 | 18 | 3282 | 7.3 | 15/15 | 3 | 4 | 5 | igen | 2 (bands, flow) | igen | igen | igen | 2026-12-17 |
| Könyörtelen Mércék (`ysq.us`) | YSQ-L | A | kész | szakpszichológus | 158 | 1152 | 3431 | 18 | 3158 | 8.5 | 15/15 | 4 | 4 | 5 | igen | 2 (cycle, flow) | – | igen | igen | 2026-12-17 |
| Feljogosítottság (`ysq.et`) | YSQ-L | A | kész | szakpszichológus | 192 | 992 | 3368 | 17 | 3087 | 9.2 | 15/15 | 3 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Elégtelen Önkontroll (`ysq.is`) | YSQ-L | A | kész | szakpszichológus | 156 | 1153 | 3345 | 17 | 3044 | 9.8 | 15/15 | 3 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Elismerés Keresése (`ysq.as`) | YSQ-L | A | kész | szakpszichológus | 161 | 1161 | 3422 | 18 | 3193 | 7.7 | 15/15 | 3 | 4 | 5 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Negativizmus (`ysq.np`) | YSQ-L | A | kész | szakpszichológus | 184 | 1274 | 3676 | 19 | 3437 | 7.7 | 15/15 | 4 | 4 | 4 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Büntető Készenlét (`ysq.pu`) | YSQ-L | A | kész | szakpszichológus | 175 | 1037 | 3587 | 18 | 3330 | 8.3 | 15/15 | 4 | 4 | 5 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Észlelt társas támogatás (MSPSS) (`mspss.total`) | MSPSS | C | kész | szakpszichológus | 86 | 547 | 1115 | 6 | 1026 | 9.8 | 15/15 | 3 | 4 | 8 | igen | 1 (wheel) | – | igen | igen | 2026-12-18 |
| Jelentős másik (`mspss.SO`) | MSPSS | B | kész | szakpszichológus | 132 | 725 | 1681 | 9 | 1542 | 9.3 | 15/15 | 3 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Család (`mspss.FA`) | MSPSS | B | kész | szakpszichológus | 143 | 746 | 1509 | 8 | 1399 | 9.3 | 15/15 | 3 | 4 | 9 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
| Barátok (`mspss.FR`) | MSPSS | B | kész | szakpszichológus | 140 | 736 | 1463 | 8 | 1399 | 6.5 | 15/15 | 3 | 4 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Párkapcsolati elégedettség (CSI-4) (`csi.total`) | CSI-4 | C | kész | szakpszichológus | 92 | 754 | 1361 | 7 | 1320 | 4.8 | 15/15 | 3 | 5 | 9 | igen | 2 (matrix, template) | – | igen | igen | 2026-12-17 |
| Munka → család konfliktus (`wfc.WIF`) | WIF/FIW | B | kész | szakpszichológus | 125 | 747 | 1446 | 8 | 1339 | 8.7 | 15/15 | 4 | 4 | 11 | igen | 1 (wheel) | – | igen | igen | 2026-12-17 |
| Család → munka konfliktus (`wfc.FIW`) | WIF/FIW | B | kész | szakpszichológus | 149 | 695 | 1707 | 9 | 1578 | 8.8 | 15/15 | 3 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Aggódás (PSWQ) (`pswq.total`) | PSWQ | C | kész | szakpszichológus | 108 | 810 | 2043 | 11 | 1938 | 6.5 | 15/15 | 2 | 3 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Töprengés (brooding) (`rrs.brood`) | RRS-10 | B | kész | szakpszichológus | 129 | 826 | 1887 | 10 | 1839 | 4.1 | 15/15 | 2 | 4 | 9 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Reflektálás (reflection) (`rrs.reflect`) | RRS-10 | B | kész | szakpszichológus | 142 | 740 | 1779 | 9 | 1731 | 4.3 | 15/15 | 2 | 4 | 7 | igen | 1 (bands) | igen | igen | igen | 2026-12-17 |
| Bizonytalanság-intolerancia (IUS-12) (`ius12.total`) | IUS-12 | C | kész | szakpszichológus | 127 | 781 | 1610 | 9 | 1542 | 6 | 15/15 | 2 | 3 | 8 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Prospektív szorongás (`ius12.pros`) | IUS-12 | C | kész | szakpszichológus | 104 | 578 | 1450 | 8 | 1367 | 6.4 | 15/15 | 2 | 3 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Inhibitoros szorongás (`ius12.inh`) | IUS-12 | C | kész | szakpszichológus | 103 | 531 | 1268 | 7 | 1207 | 6.1 | 15/15 | 2 | 4 | 6 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kötődési szorongás (ECR-RS) (`ecrrs.anx`) | ECR-RS | B | kész | szakpszichológus | 233 | 1057 | 1976 | 10 | 1865 | 7.3 | 15/15 | 2 | 3 | 7 | igen | 1 (cycle) | – | igen | igen | 2026-12-17 |
| Kötődési elkerülés (ECR-RS) (`ecrrs.avd`) | ECR-RS | B | kész | szakpszichológus | 143 | 870 | 1837 | 10 | 1691 | 9.6 | 15/15 | 2 | 4 | 7 | igen | 2 (cycle, template) | – | igen | igen | 2026-12-17 |
