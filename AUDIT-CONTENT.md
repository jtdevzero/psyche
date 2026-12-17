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
| „Kész” státuszú fejezet | 0 |
| Mind a 15 szakaszt tartalmazó fejezet | 264 |
| Lektorált fejezet (belső vagy szakpszichológus) | 0 |
| Szószám összesen (egyedi bekezdésekkel) | 515 664 |
| Ebből nem közös szöveg | 481 927 |
| Közös szöveg aránya az egész oldalon | 7.7% |

| Szint | Skála | Minimumot teljesít | Átl. Röviden | Átl. Részletesen | Átl. Mélyebben | Átl. közös szöveg |
|---|---:|---:|---:|---:|---:|---:|
| A (min. 150 / 900 / 3000) | 55 | 55 | 173 | 1262 | 3285 | 8% |
| B (min. 120 / 500 / 1200) | 169 | 169 | 132 | 777 | 1645 | 7.6% |
| C (min. 80 / 300 / –) | 40 | 40 | 109 | 634 | 1426 | 7.4% |

## Források

Forrásjegyzék: 714 forrás, ebből ellenőrzött: 714. A forrásellenőrzés lefutott.

## Skálák

| Skála | Kérdőív | Szint | Státusz | Lektorálás | Röv. | Részl. | Mélyebb. | Olvasás (perc) | Egyedi szó | Közös % | Szakasz | Eset | Gyak. | Forrás | Min. | Frissítve |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Kötődési szorongás (`ecr.anx`) | ECR-R | A | mintafejezet | nincs | 195 | 1343 | 3069 | 16 | 2812 | 9.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Kötődési elkerülés (`ecr.avd`) | ECR-R | A | mintafejezet | nincs | 192 | 1395 | 3182 | 16 | 2911 | 9.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Sebezhető gyermek (`smi.vuln`) | SMI | A | mintafejezet | nincs | 169 | 1580 | 3150 | 16 | 2938 | 7.3 | 15/15 | 3 | 4 | 14 | igen | 2026-12-15 |
| Dühös gyermek (`smi.angry`) | SMI | A | mintafejezet | nincs | 158 | 1906 | 3661 | 19 | 3386 | 8.6 | 15/15 | 3 | 4 | 15 | igen | 2026-12-15 |
| Impulzív gyermek (`smi.impulsive`) | SMI | A | mintafejezet | nincs | 206 | 1423 | 3224 | 17 | 3043 | 6.5 | 15/15 | 3 | 4 | 10 | igen | 2026-12-16 |
| Boldog gyermek (`smi.happy`) | SMI | A | mintafejezet | nincs | 174 | 1481 | 3327 | 17 | 3087 | 8 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Alávető (`smi.compliant`) | SMI | A | mintafejezet | nincs | 163 | 1259 | 3354 | 17 | 3117 | 7.8 | 15/15 | 3 | 4 | 12 | igen | 2026-12-16 |
| Elszakadó védő (`smi.detached`) | SMI | A | mintafejezet | nincs | 203 | 1336 | 3209 | 17 | 3008 | 7.4 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Elterelő öncsillapító (`smi.soother`) | SMI | A | mintafejezet | nincs | 189 | 1834 | 3697 | 19 | 3451 | 7.6 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Túlkompenzáló önfelfújó (`smi.grandiose`) | SMI | A | mintafejezet | nincs | 178 | 1632 | 3637 | 19 | 3422 | 6.9 | 15/15 | 3 | 4 | 17 | igen | 2026-12-16 |
| Támadó (`smi.bully`) | SMI | A | mintafejezet | nincs | 183 | 1778 | 3500 | 18 | 3245 | 8.3 | 15/15 | 3 | 4 | 11 | igen | 2026-12-15 |
| Büntető szülő (`smi.punitive`) | SMI | A | mintafejezet | nincs | 204 | 1355 | 3433 | 18 | 3157 | 8.8 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Követelő szülő (`smi.demanding`) | SMI | A | mintafejezet | nincs | 163 | 1217 | 3143 | 16 | 2928 | 7.3 | 15/15 | 3 | 4 | 10 | igen | 2026-12-16 |
| Egészséges felnőtt (`smi.healthy`) | SMI | A | mintafejezet | nincs | 190 | 1475 | 3046 | 16 | 2812 | 8.9 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Bölcs felnőtt (`smi.wise`) | SMI | A | mintafejezet | nincs | 187 | 1498 | 3528 | 18 | 3323 | 6.6 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| TAS-20 összpontszám (`tas.total`) | TAS-20 | C | mintafejezet | nincs | 138 | 670 | 1534 | 8 | 1414 | 9.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Érzelmek azonosításának nehézsége (`tas.DIF`) | TAS-20 | B | mintafejezet | nincs | 125 | 798 | 1942 | 10 | 1787 | 9.1 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Érzelmek leírásának nehézsége (`tas.DDF`) | TAS-20 | B | mintafejezet | nincs | 124 | 772 | 1789 | 9 | 1687 | 7.1 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Kifelé irányuló gondolkodás (`tas.EOT`) | TAS-20 | B | mintafejezet | nincs | 123 | 741 | 1722 | 9 | 1634 | 6.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Erekciós Funkció (`iief.EF`) | IIEF-15 | B | mintafejezet | nincs | 141 | 759 | 1568 | 8 | 1461 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Orgazmusfunkció (`iief.OF`) | IIEF-15 | B | mintafejezet | nincs | 130 | 641 | 1352 | 7 | 1312 | 4.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Szexuális Vágy (`iief.SD`) | IIEF-15 | B | mintafejezet | nincs | 134 | 651 | 1377 | 7 | 1303 | 6.3 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Közösülési Elégedettség (`iief.IS`) | IIEF-15 | B | mintafejezet | nincs | 129 | 643 | 1349 | 7 | 1274 | 6.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Általános Elégedettség (`iief.OS`) | IIEF-15 | B | mintafejezet | nincs | 131 | 875 | 1625 | 9 | 1518 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| PEDT összpontszám (`pedt.total`) | PEDT | C | mintafejezet | nincs | 134 | 1027 | 2353 | 12 | 2216 | 6.7 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Partneri vágy (`sdi.D`) | SDI-2 | B | mintafejezet | nincs | 131 | 903 | 1655 | 9 | 1539 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Szóló vágy (`sdi.S`) | SDI-2 | B | mintafejezet | nincs | 125 | 772 | 1439 | 8 | 1347 | 8.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| DES-II átlag (`des.total`) | DES-II | C | mintafejezet | nincs | 113 | 964 | 2190 | 11 | 2055 | 7.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Abszorpció (`des.ABS`) | DES-II | B | mintafejezet | nincs | 125 | 667 | 1487 | 8 | 1386 | 8.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Amnézia (`des.AMN`) | DES-II | B | mintafejezet | nincs | 124 | 673 | 1438 | 8 | 1342 | 7.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Depersonalizáció / Derealizáció (`des.DPD`) | DES-II | B | mintafejezet | nincs | 130 | 709 | 1649 | 9 | 1568 | 6.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Szenvedélyes-Szerető (`ssss.PL`) | SSSS | B | mintafejezet | nincs | 123 | 820 | 1543 | 8 | 1478 | 7.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Erős-Független (`ssss.PI`) | SSSS | B | mintafejezet | nincs | 123 | 920 | 1763 | 9 | 1631 | 9.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-16 |
| Nyitott-Direkt (`ssss.OD`) | SSSS | B | mintafejezet | nincs | 130 | 835 | 1688 | 9 | 1602 | 6.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-16 |
| Szexuális elégedettség (`nsss.total`) | NSSS | C | mintafejezet | nincs | 125 | 911 | 2061 | 11 | 1892 | 8.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Ego-fókuszú (`nsss.EGO`) | NSSS | B | mintafejezet | nincs | 140 | 956 | 1809 | 10 | 1678 | 9.1 | 15/15 | 3 | 4 | 4 | igen | 2026-12-16 |
| Partner- és aktivitásfókuszú (`nsss.PA`) | NSSS | B | mintafejezet | nincs | 141 | 937 | 1816 | 10 | 1705 | 7.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-16 |
| Szexuális Tudatosság (`saq.SC`) | SAQ | B | mintafejezet | nincs | 142 | 943 | 2055 | 11 | 1905 | 8.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Szexuális Monitorozás (`saq.SM`) | SAQ | B | mintafejezet | nincs | 131 | 925 | 1887 | 10 | 1746 | 8.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Vonzerő-Tudatosság (`saq.SA`) | SAQ | B | mintafejezet | nincs | 121 | 731 | 1532 | 8 | 1444 | 7.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-16 |
| Szexuális Asszertivitás (`saq.AS`) | SAQ | B | mintafejezet | nincs | 126 | 836 | 1752 | 9 | 1644 | 7.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Elismerő szavak (`love.A`) | Szeretetnyelvek | B | mintafejezet | nincs | 148 | 840 | 1768 | 9 | 1670 | 6.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Minőségi idő (`love.B`) | Szeretetnyelvek | B | mintafejezet | nincs | 138 | 760 | 1697 | 9 | 1592 | 7.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Ajándék elfogadása (`love.C`) | Szeretetnyelvek | B | mintafejezet | nincs | 132 | 743 | 1722 | 9 | 1587 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Szolgálat (`love.D`) | Szeretetnyelvek | B | mintafejezet | nincs | 136 | 776 | 1739 | 9 | 1622 | 7.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Fizikai érintés (`love.E`) | Szeretetnyelvek | B | mintafejezet | nincs | 127 | 846 | 2111 | 11 | 1965 | 8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Sajnálat kifejezése (`apo.R`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 155 | 800 | 1997 | 10 | 1890 | 6.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Felelősség vállalása (`apo.A`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 134 | 731 | 1835 | 10 | 1728 | 7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Jóvátétel (`apo.M`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 121 | 780 | 1984 | 10 | 1827 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Őszinte megbánás (`apo.P`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 144 | 884 | 1895 | 10 | 1793 | 7.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Bocsánat kérése (`apo.F`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 132 | 808 | 1769 | 9 | 1634 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Biztonságérzet (`imago.n48`) | Imágó | B | mintafejezet | nincs | 122 | 1011 | 2082 | 11 | 1919 | 8.7 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Feltétel nélküli szeretet (`imago.n49`) | Imágó | B | mintafejezet | nincs | 134 | 994 | 2119 | 11 | 1958 | 8.7 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Elfogadás (`imago.n50`) | Imágó | B | mintafejezet | nincs | 120 | 937 | 2024 | 11 | 1857 | 9.6 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Meghallgatás (`imago.n51`) | Imágó | B | mintafejezet | nincs | 140 | 1029 | 2102 | 11 | 1977 | 6.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-16 |
| Autonómia (`imago.n52`) | Imágó | B | mintafejezet | nincs | 129 | 800 | 1709 | 9 | 1634 | 5.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Játékosság (`imago.n53`) | Imágó | B | mintafejezet | nincs | 133 | 723 | 1515 | 8 | 1405 | 8.4 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Érzelmi közelség (`imago.n54`) | Imágó | B | mintafejezet | nincs | 133 | 752 | 1535 | 8 | 1430 | 7.9 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Fizikai érintés (`imago.n55`) | Imágó | B | mintafejezet | nincs | 127 | 690 | 1468 | 8 | 1376 | 7.2 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Elismerés (`imago.n56`) | Imágó | B | mintafejezet | nincs | 124 | 739 | 1456 | 8 | 1371 | 7.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-16 |
| Vezetés (`imago.n57`) | Imágó | B | mintafejezet | nincs | 121 | 686 | 1361 | 7 | 1276 | 7.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-16 |
| Nyitottság (`bf.O`) | Big Five | A | mintafejezet | nincs | 155 | 912 | 3006 | 16 | 2778 | 8.5 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Lelkiismeretesség (`bf.C`) | Big Five | A | mintafejezet | nincs | 156 | 941 | 3055 | 16 | 2878 | 6.6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Extraverzió (`bf.E`) | Big Five | A | mintafejezet | nincs | 163 | 946 | 3072 | 16 | 2854 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Barátságosság (`bf.A`) | Big Five | A | mintafejezet | nincs | 173 | 909 | 3052 | 16 | 2844 | 7.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Neuroticizmus (`bf.N`) | Big Five | A | mintafejezet | nincs | 165 | 909 | 3052 | 16 | 2888 | 6.7 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Kreativitás (`via.creativity`) | VIA-72 | B | mintafejezet | nincs | 130 | 730 | 1547 | 8 | 1435 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kíváncsiság (`via.curiosity`) | VIA-72 | B | mintafejezet | nincs | 127 | 697 | 1468 | 8 | 1397 | 6.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Ítélőképesség (`via.judgment`) | VIA-72 | B | mintafejezet | nincs | 124 | 702 | 1524 | 8 | 1449 | 6.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Tanulás szeretete (`via.learning`) | VIA-72 | B | mintafejezet | nincs | 121 | 668 | 1497 | 8 | 1414 | 6.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Bölcsesség / perspektíva (`via.perspective`) | VIA-72 | B | mintafejezet | nincs | 141 | 907 | 1612 | 9 | 1504 | 8.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-16 |
| Bátorság (`via.bravery`) | VIA-72 | B | mintafejezet | nincs | 129 | 735 | 1415 | 8 | 1300 | 9.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Kitartás (`via.perseverance`) | VIA-72 | B | mintafejezet | nincs | 135 | 771 | 1400 | 7 | 1327 | 6.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Őszinteség (`via.honesty`) | VIA-72 | B | mintafejezet | nincs | 133 | 780 | 1430 | 8 | 1369 | 6.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-16 |
| Lelkesedés (`via.zest`) | VIA-72 | B | mintafejezet | nincs | 134 | 871 | 1749 | 9 | 1622 | 8.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-16 |
| Szeretet (`via.love`) | VIA-72 | B | mintafejezet | nincs | 132 | 865 | 1668 | 9 | 1548 | 8.8 | 15/15 | 3 | 4 | 7 | igen | 2026-12-16 |
| Kedvesség (`via.kindness`) | VIA-72 | B | mintafejezet | nincs | 132 | 863 | 1646 | 9 | 1536 | 8 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Szociális intelligencia (`via.social_iq`) | VIA-72 | B | mintafejezet | nincs | 126 | 838 | 1629 | 9 | 1550 | 5.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-16 |
| Csapatmunka (`via.teamwork`) | VIA-72 | B | mintafejezet | nincs | 122 | 705 | 1509 | 8 | 1412 | 8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Igazságosság (`via.fairness`) | VIA-72 | B | mintafejezet | nincs | 154 | 647 | 1399 | 7 | 1345 | 5 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Vezetői készség (`via.leadership`) | VIA-72 | B | mintafejezet | nincs | 128 | 718 | 1469 | 8 | 1388 | 6.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Megbocsátás (`via.forgiveness`) | VIA-72 | B | mintafejezet | nincs | 130 | 774 | 1612 | 9 | 1506 | 8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Alázat (`via.humility`) | VIA-72 | B | mintafejezet | nincs | 139 | 816 | 1603 | 9 | 1500 | 7.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Óvatosság (`via.prudence`) | VIA-72 | B | mintafejezet | nincs | 123 | 746 | 1456 | 8 | 1348 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Önszabályozás (`via.self_regulation`) | VIA-72 | B | mintafejezet | nincs | 126 | 771 | 1548 | 8 | 1433 | 8.8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Szépség értékelése (`via.beauty`) | VIA-72 | B | mintafejezet | nincs | 128 | 807 | 1655 | 9 | 1551 | 7.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Hála (`via.gratitude`) | VIA-72 | B | mintafejezet | nincs | 128 | 750 | 1725 | 9 | 1589 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Remény (`via.hope`) | VIA-72 | B | mintafejezet | nincs | 136 | 670 | 1545 | 8 | 1429 | 8.5 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Humor (`via.humor`) | VIA-72 | B | mintafejezet | nincs | 135 | 594 | 1337 | 7 | 1248 | 7.3 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Spiritualitás (`via.spirituality`) | VIA-72 | B | mintafejezet | nincs | 128 | 677 | 1387 | 7 | 1316 | 6.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Eros (szenvedélyes) (`las.eros`) | LAS-SF | B | mintafejezet | nincs | 127 | 905 | 1856 | 10 | 1739 | 7.5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Ludus (játékos) (`las.ludus`) | LAS-SF | B | mintafejezet | nincs | 137 | 887 | 1757 | 9 | 1631 | 8.3 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Storge (baráti) (`las.storge`) | LAS-SF | B | mintafejezet | nincs | 125 | 871 | 1713 | 9 | 1613 | 6.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Pragma (gyakorlatias) (`las.pragma`) | LAS-SF | B | mintafejezet | nincs | 131 | 828 | 1789 | 9 | 1705 | 5.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Mania (birtokló) (`las.mania`) | LAS-SF | B | mintafejezet | nincs | 124 | 910 | 1866 | 10 | 1736 | 8.1 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Agape (önfeláldozó) (`las.agape`) | LAS-SF | B | mintafejezet | nincs | 123 | 885 | 1833 | 10 | 1717 | 7.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Versengő (`tki.comp`) | Konfliktusmódok | B | mintafejezet | nincs | 124 | 755 | 1731 | 9 | 1637 | 6.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Együttműködő (`tki.coll`) | Konfliktusmódok | B | mintafejezet | nincs | 129 | 727 | 1641 | 9 | 1554 | 6.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kompromisszumkereső (`tki.compr`) | Konfliktusmódok | B | mintafejezet | nincs | 137 | 695 | 1515 | 8 | 1448 | 5.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Elkerülő (`tki.avoid`) | Konfliktusmódok | B | mintafejezet | nincs | 143 | 697 | 1532 | 8 | 1410 | 8.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Alkalmazkodó (`tki.acc`) | Konfliktusmódok | B | mintafejezet | nincs | 140 | 907 | 1601 | 9 | 1515 | 8.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Önérvényesítés-index (`tki.assert`) | Konfliktusmódok | B | mintafejezet | nincs | 134 | 870 | 1470 | 8 | 1359 | 9.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Együttműködés-index (`tki.coop`) | Konfliktusmódok | B | mintafejezet | nincs | 143 | 997 | 1775 | 9 | 1682 | 6.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Alapok átlaga (`gott.strength`) | Gottman-térkép | B | mintafejezet | nincs | 151 | 1036 | 2379 | 12 | 2223 | 8.1 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Négy lovas átlaga (`gott.risk`) | Gottman-térkép | B | mintafejezet | nincs | 160 | 956 | 1997 | 10 | 1846 | 9.1 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Szeretet-térkép (`gott.maps`) | Gottman-térkép | B | mintafejezet | nincs | 146 | 734 | 1688 | 9 | 1611 | 6.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Megbecsülés és csodálat (`gott.fond`) | Gottman-térkép | B | mintafejezet | nincs | 139 | 671 | 1569 | 8 | 1522 | 4.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Egymás felé fordulás (`gott.turn`) | Gottman-térkép | B | mintafejezet | nincs | 121 | 716 | 1530 | 8 | 1487 | 4.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Javítási kísérletek (`gott.repair`) | Gottman-térkép | B | mintafejezet | nincs | 121 | 681 | 1498 | 8 | 1450 | 5.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kritika (`gott.crit`) | Gottman-térkép | B | mintafejezet | nincs | 122 | 624 | 1341 | 7 | 1290 | 5.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Megvetés (`gott.cont`) | Gottman-térkép | B | mintafejezet | nincs | 136 | 658 | 1409 | 8 | 1332 | 7.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Védekezés (`gott.def`) | Gottman-térkép | B | mintafejezet | nincs | 124 | 684 | 1373 | 7 | 1278 | 9 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Falazás (`gott.stone`) | Gottman-térkép | B | mintafejezet | nincs | 125 | 731 | 1421 | 8 | 1353 | 6.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Felfedező (`fti.exp`) | Fisher-temperamentum | B | mintafejezet | nincs | 127 | 894 | 1897 | 10 | 1817 | 5.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Építő (`fti.bld`) | Fisher-temperamentum | B | mintafejezet | nincs | 141 | 813 | 1697 | 9 | 1578 | 7.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Irányító (`fti.dir`) | Fisher-temperamentum | B | mintafejezet | nincs | 132 | 823 | 1730 | 9 | 1609 | 7.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Közvetítő (`fti.neg`) | Fisher-temperamentum | B | mintafejezet | nincs | 139 | 813 | 1658 | 9 | 1575 | 6.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Önirányítás (`pvq.SD`) | PVQ-21 | B | mintafejezet | nincs | 142 | 755 | 1462 | 8 | 1383 | 6.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Stimuláció (`pvq.ST`) | PVQ-21 | B | mintafejezet | nincs | 133 | 713 | 1392 | 7 | 1303 | 7.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Hedonizmus (`pvq.HE`) | PVQ-21 | B | mintafejezet | nincs | 134 | 623 | 1299 | 7 | 1199 | 8.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Teljesítmény (`pvq.AC`) | PVQ-21 | B | mintafejezet | nincs | 135 | 725 | 1379 | 7 | 1290 | 7.5 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Hatalom (`pvq.PO`) | PVQ-21 | B | mintafejezet | nincs | 126 | 754 | 1906 | 10 | 1798 | 6.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Biztonság (`pvq.SE`) | PVQ-21 | B | mintafejezet | nincs | 121 | 629 | 1751 | 9 | 1618 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Konformitás (`pvq.CO`) | PVQ-21 | B | mintafejezet | nincs | 136 | 668 | 1770 | 9 | 1650 | 7.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Hagyomány (`pvq.TR`) | PVQ-21 | B | mintafejezet | nincs | 134 | 799 | 1966 | 10 | 1822 | 8.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Jóindulat (`pvq.BE`) | PVQ-21 | B | mintafejezet | nincs | 141 | 758 | 1791 | 9 | 1664 | 8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Univerzalizmus (`pvq.UN`) | PVQ-21 | B | mintafejezet | nincs | 121 | 716 | 1749 | 9 | 1605 | 9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Nyitottság a változásra (`pvq.ho_OC`) | PVQ-21 | B | mintafejezet | nincs | 144 | 683 | 1652 | 9 | 1541 | 7.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Önérvényesítés (`pvq.ho_SE`) | PVQ-21 | B | mintafejezet | nincs | 127 | 687 | 1654 | 9 | 1561 | 6.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Megőrzés (`pvq.ho_CO`) | PVQ-21 | B | mintafejezet | nincs | 135 | 895 | 2144 | 11 | 1988 | 8.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Önmeghaladás (`pvq.ho_ST`) | PVQ-21 | B | mintafejezet | nincs | 129 | 790 | 1897 | 10 | 1775 | 7.5 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Megfelelő (`ft.U`) | Négy tendencia | B | mintafejezet | nincs | 124 | 700 | 1757 | 9 | 1686 | 5.1 | 15/15 | 3 | 4 | 1 | igen | 2026-12-15 |
| Kérdező (`ft.Q`) | Négy tendencia | B | mintafejezet | nincs | 132 | 649 | 1668 | 9 | 1565 | 7.1 | 15/15 | 3 | 4 | 1 | igen | 2026-12-16 |
| Kötelességtudó (`ft.O`) | Négy tendencia | B | mintafejezet | nincs | 120 | 839 | 1613 | 9 | 1504 | 8.1 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Lázadó (`ft.R`) | Négy tendencia | B | mintafejezet | nincs | 124 | 728 | 1452 | 8 | 1384 | 5.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Tényfeltáró (`kolbe.ff`) | Cselekvési módok | B | mintafejezet | nincs | 123 | 723 | 1361 | 7 | 1259 | 9.4 | 15/15 | 3 | 4 | 1 | igen | 2026-12-16 |
| Rendszerező (`kolbe.ft`) | Cselekvési módok | B | mintafejezet | nincs | 122 | 725 | 1412 | 8 | 1312 | 9.3 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Gyorsindító (`kolbe.qs`) | Cselekvési módok | B | mintafejezet | nincs | 144 | 893 | 2115 | 11 | 1987 | 7.6 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Megvalósító (`kolbe.im`) | Cselekvési módok | B | mintafejezet | nincs | 129 | 825 | 1953 | 10 | 1897 | 4.2 | 15/15 | 3 | 4 | 1 | igen | 2026-12-15 |
| MEQ-pontszám (`meq.total`) | MEQ | C | mintafejezet | nincs | 132 | 699 | 1607 | 9 | 1499 | 7.8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| IPS összpontszám (`ips.total`) | IPS | C | mintafejezet | nincs | 122 | 653 | 1500 | 8 | 1399 | 7.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| DERS-SF összpontszám (`ders.total`) | DERS-SF | A | mintafejezet | nincs | 167 | 1335 | 3310 | 17 | 3066 | 9.2 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Korlátozott stratégiák (`ders.strat`) | DERS-SF | A | mintafejezet | nincs | 202 | 1387 | 3317 | 17 | 3078 | 8.4 | 15/15 | 3 | 4 | 17 | igen | 2026-12-16 |
| Érzelmek el nem fogadása (`ders.nonacc`) | DERS-SF | A | mintafejezet | nincs | 196 | 1551 | 3660 | 19 | 3361 | 9.5 | 15/15 | 3 | 4 | 16 | igen | 2026-12-16 |
| Impulzuskontroll (`ders.impulse`) | DERS-SF | A | mintafejezet | nincs | 170 | 1451 | 3481 | 18 | 3226 | 8.3 | 15/15 | 3 | 4 | 20 | igen | 2026-12-15 |
| Célirányos működés (`ders.goals`) | DERS-SF | A | mintafejezet | nincs | 164 | 1281 | 3087 | 16 | 2860 | 8.4 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmi tudatosság hiánya (`ders.aware`) | DERS-SF | A | mintafejezet | nincs | 160 | 1727 | 3530 | 18 | 3316 | 7.1 | 15/15 | 3 | 4 | 18 | igen | 2026-12-15 |
| Érzelmi tisztánlátás hiánya (`ders.clarity`) | DERS-SF | A | mintafejezet | nincs | 173 | 1672 | 3470 | 18 | 3216 | 8.4 | 15/15 | 3 | 4 | 24 | igen | 2026-12-15 |
| Önegyüttérzés (átlag) (`scs.total`) | SCS-SF | A | mintafejezet | nincs | 174 | 1741 | 3941 | 20 | 3622 | 9.7 | 15/15 | 3 | 4 | 16 | igen | 2026-12-16 |
| Önkedvesség (`scs.SK`) | SCS-SF | A | mintafejezet | nincs | 167 | 1374 | 3544 | 18 | 3297 | 8.1 | 15/15 | 3 | 4 | 13 | igen | 2026-12-16 |
| Önítélkezés (nyers) (`scs.SJ`) | SCS-SF | A | mintafejezet | nincs | 156 | 1384 | 3493 | 18 | 3279 | 7.1 | 15/15 | 3 | 4 | 12 | igen | 2026-12-16 |
| Közös emberi tapasztalat (`scs.CH`) | SCS-SF | A | mintafejezet | nincs | 155 | 1590 | 3690 | 19 | 3422 | 8.6 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Elszigeteltség (nyers) (`scs.IS`) | SCS-SF | A | mintafejezet | nincs | 170 | 1503 | 3421 | 18 | 3191 | 8.1 | 15/15 | 3 | 4 | 14 | igen | 2026-12-15 |
| Tudatos jelenlét (`scs.MI`) | SCS-SF | A | mintafejezet | nincs | 215 | 1627 | 3817 | 20 | 3547 | 8.1 | 15/15 | 3 | 4 | 19 | igen | 2026-12-16 |
| Túlazonosulás (nyers) (`scs.OI`) | SCS-SF | A | mintafejezet | nincs | 173 | 1440 | 3563 | 18 | 3311 | 8 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmi evés (`tfeq.EE`) | TFEQ-R18 | B | mintafejezet | nincs | 123 | 839 | 1791 | 9 | 1657 | 8.8 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Kontrollálatlan evés (`tfeq.UE`) | TFEQ-R18 | B | mintafejezet | nincs | 125 | 832 | 1798 | 9 | 1665 | 8.2 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Kognitív visszafogás (`tfeq.CR`) | TFEQ-R18 | B | mintafejezet | nincs | 129 | 823 | 1787 | 9 | 1658 | 8.1 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| A rész: jelzett tételek (`asrs.partA`) | ASRS v1.1 | C | mintafejezet | nincs | 101 | 631 | 1278 | 7 | 1220 | 6.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Figyelmetlenség (`asrs.inatt`) | ASRS v1.1 | B | mintafejezet | nincs | 130 | 757 | 1525 | 8 | 1422 | 8.4 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Hiperaktivitás / impulzivitás (`asrs.hyper`) | ASRS v1.1 | B | mintafejezet | nincs | 128 | 699 | 1397 | 7 | 1304 | 8.2 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| B rész: gyakori tünetek (`asrs.partB`) | ASRS v1.1 | C | mintafejezet | nincs | 92 | 538 | 1123 | 6 | 1054 | 7.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| PHQ-9 összpontszám (`phq9.total`) | PHQ-9 | C | mintafejezet | nincs | 125 | 930 | 1930 | 10 | 1784 | 9 | 15/15 | 3 | 4 | 11 | igen | 2026-12-16 |
| GAD-7 összpontszám (`gad7.total`) | GAD-7 | C | mintafejezet | nincs | 116 | 588 | 1305 | 7 | 1229 | 8.1 | 15/15 | 3 | 4 | 7 | igen | 2026-12-16 |
| Önértékelés (RSES) (`rses.total`) | RSES | C | mintafejezet | nincs | 108 | 707 | 1804 | 10 | 1659 | 8.8 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Énhatékonyság (GSE) (`gse.total`) | GSE | C | mintafejezet | nincs | 114 | 641 | 1539 | 8 | 1441 | 7.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-16 |
| Ítélettől való félelem (BFNE-II) (`bfne.total`) | BFNE-II | C | mintafejezet | nincs | 104 | 590 | 1499 | 8 | 1395 | 8.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Gyakorlati önbizalom (átlag) (`obgy.total`) | Gyakorlati önbizalom | C | mintafejezet | nincs | 118 | 622 | 1517 | 8 | 1394 | 9.6 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Kiállás magamért (`obgy.KI`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 129 | 825 | 1469 | 8 | 1391 | 6.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Határok, nemet mondás (`obgy.HA`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 148 | 920 | 1835 | 10 | 1706 | 8.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Kezdeményezés, kockázat (`obgy.KE`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 142 | 786 | 1610 | 9 | 1501 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Hibák, kudarc kezelése (`obgy.HI`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 145 | 846 | 1620 | 9 | 1496 | 8.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Láthatóság, elismerés (`obgy.LA`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 130 | 758 | 1457 | 8 | 1353 | 8.9 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Jóllét (`pulse.who5`) | Havi állapotfelmérés | C | mintafejezet | nincs | 109 | 490 | 1017 | 6 | 982 | 5.6 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Stressz (`pulse.pss4`) | Havi állapotfelmérés | C | mintafejezet | nincs | 91 | 470 | 975 | 5 | 949 | 4.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Kimerültség (`pulse.cbiP`) | Havi állapotfelmérés | C | mintafejezet | nincs | 129 | 579 | 1404 | 8 | 1309 | 7.8 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Magányosság (`pulse.ucla`) | Havi állapotfelmérés | C | mintafejezet | nincs | 109 | 524 | 1179 | 6 | 1126 | 6.1 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Alvás (`pulse.sleep`) | Havi állapotfelmérés | C | mintafejezet | nincs | 103 | 518 | 1172 | 6 | 1133 | 5.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Jóllét (WHO-5) (`who5.total`) | WHO-5 | C | mintafejezet | nincs | 104 | 684 | 1674 | 9 | 1599 | 7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-16 |
| Észlelt stressz (PSS-10) (`pss.total`) | PSS-10 | C | mintafejezet | nincs | 80 | 528 | 954 | 5 | 890 | 8.8 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Tehetetlenség-érzés (`pss.H`) | PSS-10 | B | mintafejezet | nincs | 136 | 817 | 1508 | 8 | 1402 | 9 | 15/15 | 3 | 4 | 10 | igen | 2026-12-16 |
| Megküzdési bizalom hiánya (`pss.E`) | PSS-10 | B | mintafejezet | nincs | 136 | 753 | 1462 | 8 | 1370 | 7.6 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Személyes kiégés (`cbi.P`) | CBI | B | mintafejezet | nincs | 137 | 761 | 1715 | 9 | 1606 | 8.1 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Munkához kötött kiégés (`cbi.W`) | CBI | B | mintafejezet | nincs | 129 | 754 | 1593 | 8 | 1508 | 7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Reziliencia (BRS) (`brs.total`) | BRS | B | mintafejezet | nincs | 126 | 834 | 1815 | 10 | 1687 | 8.5 | 15/15 | 3 | 4 | 9 | igen | 2026-12-16 |
| Magányosság (UCLA-3) (`ucla.total`) | UCLA-3 | C | mintafejezet | nincs | 96 | 489 | 900 | 5 | 841 | 8.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Az értelem jelenléte (`mlq.P`) | MLQ | B | mintafejezet | nincs | 123 | 850 | 1699 | 9 | 1568 | 8.8 | 15/15 | 3 | 4 | 8 | igen | 2026-12-16 |
| Az értelem keresése (`mlq.S`) | MLQ | B | mintafejezet | nincs | 130 | 761 | 1563 | 8 | 1437 | 9.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-16 |
| Tudatos jelenlét (MAAS) (`maas.total`) | MAAS | B | mintafejezet | nincs | 146 | 837 | 1630 | 9 | 1541 | 6.3 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Alvásminőség (SCI) (`sci.total`) | SCI | C | mintafejezet | nincs | 96 | 493 | 960 | 5 | 897 | 8.1 | 15/15 | 3 | 4 | 4 | igen | 2026-12-16 |
| Nappali álmosság (Epworth) (`ess.total`) | Epworth | C | mintafejezet | nincs | 87 | 464 | 873 | 5 | 816 | 8.5 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Testkép (BAS-2) (`bas.total`) | BAS-2 | C | mintafejezet | nincs | 101 | 602 | 1502 | 8 | 1397 | 8.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Munkahelyi bevonódás (UWES-9) (`uwes.total`) | UWES-9 | C | mintafejezet | nincs | 103 | 558 | 1251 | 7 | 1188 | 6.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Lendület (`uwes.VI`) | UWES-9 | B | mintafejezet | nincs | 133 | 836 | 1953 | 10 | 1810 | 8.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Elkötelezettség (`uwes.DE`) | UWES-9 | B | mintafejezet | nincs | 122 | 799 | 1864 | 10 | 1712 | 9.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Elmélyülés (`uwes.AB`) | UWES-9 | B | mintafejezet | nincs | 126 | 741 | 1756 | 9 | 1627 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-16 |
| Kitartás (Grit-S) (`grit.total`) | Grit-S | C | mintafejezet | nincs | 84 | 535 | 1243 | 7 | 1182 | 5.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Az érdeklődés állandósága (`grit.CI`) | Grit-S | B | mintafejezet | nincs | 124 | 757 | 1597 | 8 | 1489 | 8 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Erőfeszítés kitartása (`grit.PE`) | Grit-S | B | mintafejezet | nincs | 142 | 706 | 1437 | 8 | 1356 | 7.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Magas mérce (`saps.S`) | SAPS | B | mintafejezet | nincs | 127 | 750 | 1356 | 7 | 1237 | 9.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Diszkrepancia (soha nem elég) (`saps.D`) | SAPS | B | mintafejezet | nincs | 136 | 792 | 1426 | 8 | 1327 | 8.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Énkép-tisztaság (SCCS) (`sccs.total`) | SCCS | C | mintafejezet | nincs | 90 | 590 | 1369 | 7 | 1291 | 7.1 | 15/15 | 3 | 4 | 7 | igen | 2026-12-16 |
| Élettel való elégedettség (SWLS) (`swls.total`) | SWLS | C | mintafejezet | nincs | 83 | 535 | 1231 | 7 | 1130 | 9.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Optimizmus (LOT-R) (`lotr.total`) | LOT-R | C | mintafejezet | nincs | 139 | 736 | 1743 | 9 | 1638 | 7.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-16 |
| Hála (GQ-6) (`gq6.total`) | GQ-6 | C | mintafejezet | nincs | 127 | 1018 | 2170 | 11 | 1992 | 9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-16 |
| Autonómia – kielégülés (`bpns.AS`) | BPNSFS | B | mintafejezet | nincs | 146 | 932 | 1957 | 10 | 1823 | 8.3 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Autonómia – frusztráció (`bpns.AF`) | BPNSFS | B | mintafejezet | nincs | 126 | 772 | 1661 | 9 | 1538 | 8.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Kapcsolódás – kielégülés (`bpns.RS`) | BPNSFS | B | mintafejezet | nincs | 122 | 766 | 1662 | 9 | 1530 | 9 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Kapcsolódás – frusztráció (`bpns.RF`) | BPNSFS | B | mintafejezet | nincs | 132 | 818 | 1746 | 9 | 1605 | 9.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kompetencia – kielégülés (`bpns.CS`) | BPNSFS | B | mintafejezet | nincs | 140 | 753 | 1387 | 7 | 1300 | 8.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Kompetencia – frusztráció (`bpns.CF`) | BPNSFS | B | mintafejezet | nincs | 121 | 704 | 1326 | 7 | 1244 | 7.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| AUDIT összpontszám (`audit.total`) | AUDIT | C | mintafejezet | nincs | 108 | 684 | 1580 | 8 | 1466 | 8.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Fogyasztás (`audit.C`) | AUDIT | B | mintafejezet | nincs | 148 | 831 | 1871 | 10 | 1785 | 5.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Kontroll elvesztése (`audit.D`) | AUDIT | B | mintafejezet | nincs | 140 | 791 | 1788 | 9 | 1689 | 6.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Következmények (`audit.H`) | AUDIT | B | mintafejezet | nincs | 135 | 935 | 1994 | 10 | 1895 | 5.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Problémás telefonhasználat (SAS-SV) (`sas.total`) | SAS-SV | C | mintafejezet | nincs | 128 | 660 | 1631 | 9 | 1514 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Önkontroll (BSCS) (`bscs.total`) | BSCS | C | mintafejezet | nincs | 118 | 720 | 1595 | 8 | 1487 | 7.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Észrevevés (`maia2.noticing`) | MAIA-2 | B | mintafejezet | nincs | 125 | 712 | 1530 | 8 | 1428 | 8.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-16 |
| Nem-elterelődés (`maia2.not-distract`) | MAIA-2 | B | mintafejezet | nincs | 126 | 734 | 1456 | 8 | 1371 | 7.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Nem-aggódás (`maia2.not-worry`) | MAIA-2 | B | mintafejezet | nincs | 131 | 671 | 1354 | 7 | 1250 | 9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-16 |
| Figyelem-szabályozás (`maia2.attention`) | MAIA-2 | B | mintafejezet | nincs | 130 | 637 | 1330 | 7 | 1246 | 8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-16 |
| Érzelmi tudatosság (`maia2.emotional-aware`) | MAIA-2 | B | mintafejezet | nincs | 140 | 784 | 1613 | 9 | 1521 | 7.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-16 |
| Önszabályozás (`maia2.self-reg`) | MAIA-2 | B | mintafejezet | nincs | 130 | 693 | 1334 | 7 | 1262 | 7.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Test-hallgatás (`maia2.body-listen`) | MAIA-2 | B | mintafejezet | nincs | 138 | 655 | 1354 | 7 | 1270 | 8.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Bizalom (`maia2.trusting`) | MAIA-2 | B | mintafejezet | nincs | 137 | 643 | 1278 | 7 | 1172 | 9.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| SES — Szexuális izgalom (`sisses.ses`) | SIS/SES | B | mintafejezet | nincs | 123 | 899 | 2045 | 11 | 1935 | 5.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| SIS1 — Belső gátlás (`sisses.sis1`) | SIS/SES | B | mintafejezet | nincs | 120 | 896 | 1992 | 10 | 1876 | 6.5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| SIS2 — Külső gátlás (`sisses.sis2`) | SIS/SES | B | mintafejezet | nincs | 120 | 773 | 1866 | 10 | 1799 | 4.8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Szorongás (`kotodes.anx`) | Kötődési mélytérkép | A | mintafejezet | nincs | 207 | 1449 | 4305 | 22 | 4042 | 7.1 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Elkerülés (`kotodes.avo`) | Kötődési mélytérkép | A | mintafejezet | nincs | 185 | 1236 | 3594 | 18 | 3328 | 8.2 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Érzelmi Depriváció (`ysq.ed`) | YSQ-L | A | mintafejezet | nincs | 158 | 1069 | 3183 | 16 | 3019 | 5.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-16 |
| Elhagyatottság / Instabilitás (`ysq.ab`) | YSQ-L | A | mintafejezet | nincs | 167 | 1040 | 3002 | 16 | 2757 | 8.8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-16 |
| Bizalmatlanság / Abúzus (`ysq.ma`) | YSQ-L | A | mintafejezet | nincs | 153 | 954 | 3022 | 16 | 2792 | 8.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-16 |
| Társas Izoláció (`ysq.si`) | YSQ-L | A | mintafejezet | nincs | 156 | 1018 | 3017 | 16 | 2784 | 8.4 | 15/15 | 3 | 4 | 10 | igen | 2026-12-16 |
| Fogyatékosság / Szégyen (`ysq.ds`) | YSQ-L | A | mintafejezet | nincs | 152 | 1075 | 3027 | 16 | 2784 | 8.8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-16 |
| Társas Nemkívánatosság (`ysq.su`) | YSQ-L | A | mintafejezet | nincs | 167 | 937 | 3156 | 16 | 2929 | 7.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Teljesítmény Kudarc (`ysq.fa`) | YSQ-L | A | mintafejezet | nincs | 165 | 984 | 3022 | 16 | 2796 | 7.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Funkcionális Függőség (`ysq.di`) | YSQ-L | A | mintafejezet | nincs | 155 | 939 | 3016 | 16 | 2793 | 7.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Sérülékenység (`ysq.vh`) | YSQ-L | A | mintafejezet | nincs | 150 | 978 | 3128 | 16 | 2905 | 7.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Behálózottság (`ysq.em`) | YSQ-L | A | mintafejezet | nincs | 174 | 959 | 3052 | 16 | 2855 | 6.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-16 |
| Leigázottság (`ysq.sb`) | YSQ-L | A | mintafejezet | nincs | 156 | 976 | 3102 | 16 | 2868 | 8.2 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Önfeláldozás (`ysq.ss`) | YSQ-L | A | mintafejezet | nincs | 175 | 970 | 3059 | 16 | 2845 | 7.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-16 |
| Érzelmi Gátoltság (`ysq.ei`) | YSQ-L | A | mintafejezet | nincs | 155 | 916 | 3001 | 16 | 2742 | 9.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Könyörtelen Mércék (`ysq.us`) | YSQ-L | A | mintafejezet | nincs | 158 | 994 | 3045 | 16 | 2858 | 6.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-16 |
| Feljogosítottság (`ysq.et`) | YSQ-L | A | mintafejezet | nincs | 192 | 944 | 3000 | 15 | 2749 | 8.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Elégtelen Önkontroll (`ysq.is`) | YSQ-L | A | mintafejezet | nincs | 156 | 916 | 3005 | 16 | 2775 | 8.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Elismerés Keresése (`ysq.as`) | YSQ-L | A | mintafejezet | nincs | 161 | 960 | 3063 | 16 | 2836 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Negativizmus (`ysq.np`) | YSQ-L | A | mintafejezet | nincs | 175 | 983 | 3073 | 16 | 2858 | 7.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Büntető Készenlét (`ysq.pu`) | YSQ-L | A | mintafejezet | nincs | 177 | 915 | 3099 | 16 | 2869 | 8.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Észlelt társas támogatás (MSPSS) (`mspss.total`) | MSPSS | C | mintafejezet | nincs | 86 | 420 | 850 | 5 | 798 | 7.6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-16 |
| Jelentős másik (`mspss.SO`) | MSPSS | B | mintafejezet | nincs | 132 | 725 | 1681 | 9 | 1574 | 7.5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-16 |
| Család (`mspss.FA`) | MSPSS | B | mintafejezet | nincs | 143 | 597 | 1237 | 7 | 1157 | 8.1 | 15/15 | 3 | 4 | 8 | igen | 2026-12-16 |
| Barátok (`mspss.FR`) | MSPSS | B | mintafejezet | nincs | 130 | 572 | 1213 | 7 | 1163 | 5.8 | 15/15 | 3 | 4 | 8 | igen | 2026-12-16 |
| Párkapcsolati elégedettség (CSI-4) (`csi.total`) | CSI-4 | C | mintafejezet | nincs | 92 | 568 | 1079 | 6 | 1051 | 4 | 15/15 | 3 | 4 | 9 | igen | 2026-12-16 |
| Munka → család konfliktus (`wfc.WIF`) | WIF/FIW | B | mintafejezet | nincs | 125 | 616 | 1254 | 7 | 1155 | 9.1 | 15/15 | 3 | 4 | 11 | igen | 2026-12-16 |
| Család → munka konfliktus (`wfc.FIW`) | WIF/FIW | B | mintafejezet | nincs | 149 | 695 | 1707 | 9 | 1598 | 7.6 | 15/15 | 3 | 4 | 9 | igen | 2026-12-16 |
| Aggódás (PSWQ) (`pswq.total`) | PSWQ | C | mintafejezet | nincs | 108 | 762 | 1790 | 9 | 1709 | 5.8 | 15/15 | 2 | 3 | 7 | igen | 2026-12-16 |
| Töprengés (brooding) (`rrs.brood`) | RRS-10 | B | mintafejezet | nincs | 129 | 807 | 1685 | 9 | 1647 | 3.9 | 15/15 | 2 | 3 | 9 | igen | 2026-12-16 |
| Reflektálás (reflection) (`rrs.reflect`) | RRS-10 | B | mintafejezet | nincs | 131 | 709 | 1596 | 8 | 1555 | 3.8 | 15/15 | 2 | 3 | 7 | igen | 2026-12-16 |
| Bizonytalanság-intolerancia (IUS-12) (`ius12.total`) | IUS-12 | C | mintafejezet | nincs | 127 | 664 | 1434 | 8 | 1384 | 4.8 | 15/15 | 2 | 3 | 8 | igen | 2026-12-16 |
| Prospektív szorongás (`ius12.pros`) | IUS-12 | C | mintafejezet | nincs | 104 | 470 | 1173 | 6 | 1095 | 7.2 | 15/15 | 2 | 3 | 6 | igen | 2026-12-16 |
| Inhibitoros szorongás (`ius12.inh`) | IUS-12 | C | mintafejezet | nincs | 103 | 437 | 1044 | 6 | 1013 | 4.1 | 15/15 | 2 | 3 | 6 | igen | 2026-12-16 |
| Kötődési szorongás (ECR-RS) (`ecrrs.anx`) | ECR-RS | B | mintafejezet | nincs | 149 | 753 | 1618 | 9 | 1512 | 8.5 | 15/15 | 2 | 3 | 7 | igen | 2026-12-16 |
| Kötődési elkerülés (ECR-RS) (`ecrrs.avd`) | ECR-RS | B | mintafejezet | nincs | 143 | 636 | 1377 | 7 | 1285 | 8.3 | 15/15 | 2 | 3 | 7 | igen | 2026-12-16 |
