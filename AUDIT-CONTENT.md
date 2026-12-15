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
| Skálák | 248 |
| Szint-minimumot teljesítő skála | 248 / 248 (100%) |
| „Kész” státuszú fejezet | 0 |
| Mind a 15 szakaszt tartalmazó fejezet | 248 |
| Lektorált fejezet (belső vagy szakpszichológus) | 0 |
| Szószám összesen (egyedi bekezdésekkel) | 492 420 |
| Ebből nem közös szöveg | 453 662 |
| Közös szöveg aránya az egész oldalon | 9% |

| Szint | Skála | Minimumot teljesít | Átl. Röviden | Átl. Részletesen | Átl. Mélyebben | Átl. közös szöveg |
|---|---:|---:|---:|---:|---:|---:|
| A (min. 150 / 900 / 3000) | 55 | 55 | 173 | 1262 | 3287 | 9.8% |
| B (min. 120 / 500 / 1200) | 160 | 160 | 132 | 778 | 1646 | 8.6% |
| C (min. 80 / 300 / –) | 33 | 33 | 110 | 650 | 1463 | 8.5% |

## Források

Forrásjegyzék: 674 forrás, ebből ellenőrzött: 674. A forrásellenőrzés lefutott.

## Skálák

| Skála | Kérdőív | Szint | Státusz | Lektorálás | Röv. | Részl. | Mélyebb. | Olvasás (perc) | Egyedi szó | Közös % | Szakasz | Eset | Gyak. | Forrás | Min. | Frissítve |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Kötődési szorongás (`ecr.anx`) | ECR-R | A | mintafejezet | nincs | 195 | 1343 | 3069 | 16 | 2819 | 9.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Kötődési elkerülés (`ecr.avd`) | ECR-R | A | mintafejezet | nincs | 192 | 1395 | 3182 | 16 | 2923 | 9.6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Sebezhető gyermek (`smi.vuln`) | SMI | A | mintafejezet | nincs | 169 | 1595 | 3178 | 16 | 2869 | 10.3 | 15/15 | 3 | 4 | 14 | igen | 2026-12-15 |
| Dühös gyermek (`smi.angry`) | SMI | A | mintafejezet | nincs | 158 | 1718 | 3369 | 17 | 3091 | 9.1 | 15/15 | 3 | 4 | 15 | igen | 2026-12-15 |
| Impulzív gyermek (`smi.impulsive`) | SMI | A | mintafejezet | nincs | 206 | 1426 | 3227 | 17 | 3003 | 7.9 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Boldog gyermek (`smi.happy`) | SMI | A | mintafejezet | nincs | 174 | 1481 | 3327 | 17 | 3070 | 8.5 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Alávető (`smi.compliant`) | SMI | A | mintafejezet | nincs | 163 | 1290 | 3403 | 18 | 3089 | 10 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Elszakadó védő (`smi.detached`) | SMI | A | mintafejezet | nincs | 202 | 1371 | 3258 | 17 | 2948 | 10.6 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Elterelő öncsillapító (`smi.soother`) | SMI | A | mintafejezet | nincs | 189 | 1834 | 3697 | 19 | 3398 | 9 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Túlkompenzáló önfelfújó (`smi.grandiose`) | SMI | A | mintafejezet | nincs | 178 | 1636 | 3641 | 19 | 3399 | 7.6 | 15/15 | 3 | 4 | 17 | igen | 2026-12-15 |
| Támadó (`smi.bully`) | SMI | A | mintafejezet | nincs | 183 | 1778 | 3500 | 18 | 3242 | 8.3 | 15/15 | 3 | 4 | 11 | igen | 2026-12-15 |
| Büntető szülő (`smi.punitive`) | SMI | A | mintafejezet | nincs | 204 | 1396 | 3491 | 18 | 3098 | 11.9 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Követelő szülő (`smi.demanding`) | SMI | A | mintafejezet | nincs | 163 | 1232 | 3173 | 16 | 2862 | 10.3 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Egészséges felnőtt (`smi.healthy`) | SMI | A | mintafejezet | nincs | 190 | 1529 | 3115 | 16 | 2791 | 11.6 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Bölcs felnőtt (`smi.wise`) | SMI | A | mintafejezet | nincs | 187 | 1498 | 3528 | 18 | 3284 | 7.7 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| TAS-20 összpontszám (`tas.total`) | TAS-20 | C | mintafejezet | nincs | 138 | 670 | 1534 | 8 | 1407 | 9.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Érzelmek azonosításának nehézsége (`tas.DIF`) | TAS-20 | B | mintafejezet | nincs | 126 | 793 | 1930 | 10 | 1719 | 11.9 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Érzelmek leírásának nehézsége (`tas.DDF`) | TAS-20 | B | mintafejezet | nincs | 124 | 772 | 1789 | 9 | 1701 | 6.3 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Kifelé irányuló gondolkodás (`tas.EOT`) | TAS-20 | B | mintafejezet | nincs | 123 | 741 | 1722 | 9 | 1630 | 6.5 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Erekciós Funkció (`iief.EF`) | IIEF-15 | B | mintafejezet | nincs | 141 | 759 | 1568 | 8 | 1454 | 9.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Orgazmusfunkció (`iief.OF`) | IIEF-15 | B | mintafejezet | nincs | 130 | 641 | 1352 | 7 | 1313 | 4.1 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Szexuális Vágy (`iief.SD`) | IIEF-15 | B | mintafejezet | nincs | 134 | 651 | 1377 | 7 | 1287 | 7.4 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Közösülési Elégedettség (`iief.IS`) | IIEF-15 | B | mintafejezet | nincs | 129 | 643 | 1349 | 7 | 1264 | 7.5 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Általános Elégedettség (`iief.OS`) | IIEF-15 | B | mintafejezet | nincs | 131 | 875 | 1625 | 9 | 1515 | 8.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| PEDT összpontszám (`pedt.total`) | PEDT | C | mintafejezet | nincs | 134 | 1027 | 2353 | 12 | 2175 | 8.5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Partneri vágy (`sdi.D`) | SDI-2 | B | mintafejezet | nincs | 131 | 903 | 1655 | 9 | 1539 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Szóló vágy (`sdi.S`) | SDI-2 | B | mintafejezet | nincs | 125 | 772 | 1439 | 8 | 1341 | 8.6 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| DES-II átlag (`des.total`) | DES-II | C | mintafejezet | nincs | 113 | 964 | 2190 | 11 | 2017 | 9.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Abszorpció (`des.ABS`) | DES-II | B | mintafejezet | nincs | 125 | 667 | 1487 | 8 | 1370 | 9.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Amnézia (`des.AMN`) | DES-II | B | mintafejezet | nincs | 124 | 673 | 1438 | 8 | 1310 | 9.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Depersonalizáció / Derealizáció (`des.DPD`) | DES-II | B | mintafejezet | nincs | 130 | 698 | 1623 | 9 | 1477 | 10.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Szenvedélyes-Szerető (`ssss.PL`) | SSSS | B | mintafejezet | nincs | 123 | 820 | 1543 | 8 | 1481 | 7.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Erős-Független (`ssss.PI`) | SSSS | B | mintafejezet | nincs | 123 | 920 | 1763 | 9 | 1632 | 9.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Nyitott-Direkt (`ssss.OD`) | SSSS | B | mintafejezet | nincs | 130 | 835 | 1688 | 9 | 1599 | 6.9 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Szexuális elégedettség (`nsss.total`) | NSSS | C | mintafejezet | nincs | 125 | 904 | 2054 | 11 | 1822 | 11.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Ego-fókuszú (`nsss.EGO`) | NSSS | B | mintafejezet | nincs | 140 | 956 | 1809 | 10 | 1684 | 8.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Partner- és aktivitásfókuszú (`nsss.PA`) | NSSS | B | mintafejezet | nincs | 141 | 937 | 1816 | 10 | 1717 | 6.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Szexuális Tudatosság (`saq.SC`) | SAQ | B | mintafejezet | nincs | 142 | 943 | 2055 | 11 | 1893 | 8.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Szexuális Monitorozás (`saq.SM`) | SAQ | B | mintafejezet | nincs | 131 | 925 | 1887 | 10 | 1735 | 9.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Vonzerő-Tudatosság (`saq.SA`) | SAQ | B | mintafejezet | nincs | 121 | 731 | 1532 | 8 | 1444 | 7.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Szexuális Asszertivitás (`saq.AS`) | SAQ | B | mintafejezet | nincs | 126 | 836 | 1752 | 9 | 1624 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Elismerő szavak (`love.A`) | Szeretetnyelvek | B | mintafejezet | nincs | 148 | 840 | 1768 | 9 | 1653 | 7.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Minőségi idő (`love.B`) | Szeretetnyelvek | B | mintafejezet | nincs | 138 | 760 | 1697 | 9 | 1580 | 8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Ajándék elfogadása (`love.C`) | Szeretetnyelvek | B | mintafejezet | nincs | 132 | 743 | 1722 | 9 | 1593 | 8.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Szolgálat (`love.D`) | Szeretetnyelvek | B | mintafejezet | nincs | 136 | 776 | 1739 | 9 | 1606 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Fizikai érintés (`love.E`) | Szeretetnyelvek | B | mintafejezet | nincs | 127 | 846 | 2111 | 11 | 1956 | 8.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Sajnálat kifejezése (`apo.R`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 155 | 800 | 1997 | 10 | 1871 | 7.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Felelősség vállalása (`apo.A`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 134 | 731 | 1835 | 10 | 1722 | 7.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Jóvátétel (`apo.M`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 121 | 695 | 1746 | 9 | 1617 | 8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Őszinte megbánás (`apo.P`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 144 | 884 | 1895 | 10 | 1772 | 8.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Bocsánat kérése (`apo.F`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 132 | 808 | 1769 | 9 | 1640 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Biztonságérzet (`imago.n48`) | Imágó | B | mintafejezet | nincs | 122 | 1011 | 2082 | 11 | 1917 | 8.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Feltétel nélküli szeretet (`imago.n49`) | Imágó | B | mintafejezet | nincs | 134 | 994 | 2119 | 11 | 1937 | 9.7 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Elfogadás (`imago.n50`) | Imágó | B | mintafejezet | nincs | 120 | 937 | 2024 | 11 | 1861 | 9.4 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Meghallgatás (`imago.n51`) | Imágó | B | mintafejezet | nincs | 140 | 1024 | 2096 | 11 | 1962 | 7.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Autonómia (`imago.n52`) | Imágó | B | mintafejezet | nincs | 129 | 800 | 1709 | 9 | 1609 | 7.2 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Játékosság (`imago.n53`) | Imágó | B | mintafejezet | nincs | 133 | 723 | 1515 | 8 | 1402 | 8.6 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Érzelmi közelség (`imago.n54`) | Imágó | B | mintafejezet | nincs | 133 | 752 | 1535 | 8 | 1415 | 8.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Fizikai érintés (`imago.n55`) | Imágó | B | mintafejezet | nincs | 127 | 685 | 1454 | 8 | 1325 | 9.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Elismerés (`imago.n56`) | Imágó | B | mintafejezet | nincs | 124 | 739 | 1456 | 8 | 1367 | 7.5 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Vezetés (`imago.n57`) | Imágó | B | mintafejezet | nincs | 121 | 686 | 1361 | 7 | 1260 | 8.8 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Nyitottság (`bf.O`) | Big Five | A | mintafejezet | nincs | 155 | 912 | 3006 | 16 | 2743 | 9.7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Lelkiismeretesség (`bf.C`) | Big Five | A | mintafejezet | nincs | 157 | 948 | 3076 | 16 | 2761 | 11.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Extraverzió (`bf.E`) | Big Five | A | mintafejezet | nincs | 163 | 946 | 3072 | 16 | 2821 | 9.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Barátságosság (`bf.A`) | Big Five | A | mintafejezet | nincs | 170 | 913 | 3072 | 16 | 2774 | 10.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Neuroticizmus (`bf.N`) | Big Five | A | mintafejezet | nincs | 172 | 913 | 3060 | 16 | 2767 | 10.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Kreativitás (`via.creativity`) | VIA-72 | B | mintafejezet | nincs | 130 | 730 | 1547 | 8 | 1444 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kíváncsiság (`via.curiosity`) | VIA-72 | B | mintafejezet | nincs | 127 | 697 | 1468 | 8 | 1404 | 5.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Ítélőképesség (`via.judgment`) | VIA-72 | B | mintafejezet | nincs | 124 | 702 | 1524 | 8 | 1451 | 6.1 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Tanulás szeretete (`via.learning`) | VIA-72 | B | mintafejezet | nincs | 121 | 668 | 1497 | 8 | 1403 | 7.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Bölcsesség / perspektíva (`via.perspective`) | VIA-72 | B | mintafejezet | nincs | 141 | 905 | 1611 | 9 | 1472 | 10.1 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Bátorság (`via.bravery`) | VIA-72 | B | mintafejezet | nincs | 129 | 735 | 1415 | 8 | 1309 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Kitartás (`via.perseverance`) | VIA-72 | B | mintafejezet | nincs | 135 | 771 | 1400 | 7 | 1326 | 6.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Őszinteség (`via.honesty`) | VIA-72 | B | mintafejezet | nincs | 133 | 780 | 1430 | 8 | 1355 | 7.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Lelkesedés (`via.zest`) | VIA-72 | B | mintafejezet | nincs | 134 | 871 | 1749 | 9 | 1620 | 8.8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Szeretet (`via.love`) | VIA-72 | B | mintafejezet | nincs | 132 | 864 | 1667 | 9 | 1549 | 8.8 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Kedvesség (`via.kindness`) | VIA-72 | B | mintafejezet | nincs | 132 | 863 | 1646 | 9 | 1530 | 8.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Szociális intelligencia (`via.social_iq`) | VIA-72 | B | mintafejezet | nincs | 126 | 838 | 1629 | 9 | 1531 | 7.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Csapatmunka (`via.teamwork`) | VIA-72 | B | mintafejezet | nincs | 122 | 705 | 1509 | 8 | 1396 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Igazságosság (`via.fairness`) | VIA-72 | B | mintafejezet | nincs | 154 | 647 | 1399 | 7 | 1345 | 5 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Vezetői készség (`via.leadership`) | VIA-72 | B | mintafejezet | nincs | 128 | 718 | 1469 | 8 | 1382 | 7.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Megbocsátás (`via.forgiveness`) | VIA-72 | B | mintafejezet | nincs | 131 | 772 | 1606 | 9 | 1462 | 10.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Alázat (`via.humility`) | VIA-72 | B | mintafejezet | nincs | 139 | 816 | 1603 | 9 | 1492 | 8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Óvatosság (`via.prudence`) | VIA-72 | B | mintafejezet | nincs | 123 | 740 | 1453 | 8 | 1319 | 10.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Önszabályozás (`via.self_regulation`) | VIA-72 | B | mintafejezet | nincs | 126 | 771 | 1548 | 8 | 1422 | 9.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Szépség értékelése (`via.beauty`) | VIA-72 | B | mintafejezet | nincs | 128 | 807 | 1655 | 9 | 1537 | 8.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Hála (`via.gratitude`) | VIA-72 | B | mintafejezet | nincs | 133 | 748 | 1723 | 9 | 1553 | 10.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Remény (`via.hope`) | VIA-72 | B | mintafejezet | nincs | 136 | 670 | 1545 | 8 | 1419 | 9.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Humor (`via.humor`) | VIA-72 | B | mintafejezet | nincs | 135 | 594 | 1337 | 7 | 1243 | 7.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-15 |
| Spiritualitás (`via.spirituality`) | VIA-72 | B | mintafejezet | nincs | 128 | 677 | 1387 | 7 | 1317 | 6.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Eros (szenvedélyes) (`las.eros`) | LAS-SF | B | mintafejezet | nincs | 126 | 901 | 1846 | 10 | 1627 | 12.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Ludus (játékos) (`las.ludus`) | LAS-SF | B | mintafejezet | nincs | 137 | 878 | 1734 | 9 | 1534 | 12.5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Storge (baráti) (`las.storge`) | LAS-SF | B | mintafejezet | nincs | 124 | 868 | 1711 | 9 | 1540 | 11 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Pragma (gyakorlatias) (`las.pragma`) | LAS-SF | B | mintafejezet | nincs | 120 | 823 | 1785 | 9 | 1614 | 10.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Mania (birtokló) (`las.mania`) | LAS-SF | B | mintafejezet | nincs | 124 | 910 | 1866 | 10 | 1731 | 8.3 | 15/15 | 3 | 4 | 9 | igen | 2026-12-14 |
| Agape (önfeláldozó) (`las.agape`) | LAS-SF | B | mintafejezet | nincs | 123 | 885 | 1833 | 10 | 1697 | 8.8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Versengő (`tki.comp`) | Konfliktusmódok | B | mintafejezet | nincs | 124 | 755 | 1731 | 9 | 1624 | 7.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Együttműködő (`tki.coll`) | Konfliktusmódok | B | mintafejezet | nincs | 129 | 727 | 1641 | 9 | 1551 | 6.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kompromisszumkereső (`tki.compr`) | Konfliktusmódok | B | mintafejezet | nincs | 137 | 695 | 1515 | 8 | 1442 | 5.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Elkerülő (`tki.avoid`) | Konfliktusmódok | B | mintafejezet | nincs | 143 | 697 | 1532 | 8 | 1403 | 9.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Alkalmazkodó (`tki.acc`) | Konfliktusmódok | B | mintafejezet | nincs | 140 | 904 | 1599 | 8 | 1481 | 10.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Önérvényesítés-index (`tki.assert`) | Konfliktusmódok | B | mintafejezet | nincs | 134 | 870 | 1470 | 8 | 1357 | 9.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Együttműködés-index (`tki.coop`) | Konfliktusmódok | B | mintafejezet | nincs | 143 | 873 | 1518 | 8 | 1424 | 7.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Alapok átlaga (`gott.strength`) | Gottman-térkép | B | mintafejezet | nincs | 151 | 1036 | 2379 | 12 | 2204 | 8.9 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Négy lovas átlaga (`gott.risk`) | Gottman-térkép | B | mintafejezet | nincs | 160 | 839 | 1914 | 10 | 1781 | 8.6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Szeretet-térkép (`gott.maps`) | Gottman-térkép | B | mintafejezet | nincs | 146 | 734 | 1688 | 9 | 1610 | 6.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Megbecsülés és csodálat (`gott.fond`) | Gottman-térkép | B | mintafejezet | nincs | 139 | 671 | 1569 | 8 | 1517 | 5.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Egymás felé fordulás (`gott.turn`) | Gottman-térkép | B | mintafejezet | nincs | 123 | 704 | 1519 | 8 | 1382 | 11 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Javítási kísérletek (`gott.repair`) | Gottman-térkép | B | mintafejezet | nincs | 121 | 681 | 1498 | 8 | 1405 | 8.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kritika (`gott.crit`) | Gottman-térkép | B | mintafejezet | nincs | 122 | 618 | 1337 | 7 | 1221 | 10.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Megvetés (`gott.cont`) | Gottman-térkép | B | mintafejezet | nincs | 136 | 651 | 1393 | 7 | 1278 | 9.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Védekezés (`gott.def`) | Gottman-térkép | B | mintafejezet | nincs | 124 | 684 | 1373 | 7 | 1273 | 9.3 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Falazás (`gott.stone`) | Gottman-térkép | B | mintafejezet | nincs | 125 | 731 | 1421 | 8 | 1340 | 7.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Felfedező (`fti.exp`) | Fisher-temperamentum | B | mintafejezet | nincs | 127 | 894 | 1897 | 10 | 1816 | 5.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Építő (`fti.bld`) | Fisher-temperamentum | B | mintafejezet | nincs | 141 | 813 | 1697 | 9 | 1565 | 8.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Irányító (`fti.dir`) | Fisher-temperamentum | B | mintafejezet | nincs | 132 | 823 | 1730 | 9 | 1598 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Közvetítő (`fti.neg`) | Fisher-temperamentum | B | mintafejezet | nincs | 138 | 815 | 1653 | 9 | 1513 | 10 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Önirányítás (`pvq.SD`) | PVQ-21 | B | mintafejezet | nincs | 142 | 755 | 1462 | 8 | 1372 | 7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Stimuláció (`pvq.ST`) | PVQ-21 | B | mintafejezet | nincs | 133 | 713 | 1392 | 7 | 1308 | 6.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Hedonizmus (`pvq.HE`) | PVQ-21 | B | mintafejezet | nincs | 134 | 623 | 1299 | 7 | 1198 | 8.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Teljesítmény (`pvq.AC`) | PVQ-21 | B | mintafejezet | nincs | 135 | 725 | 1379 | 7 | 1290 | 7.5 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Hatalom (`pvq.PO`) | PVQ-21 | B | mintafejezet | nincs | 126 | 754 | 1906 | 10 | 1768 | 8.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Biztonság (`pvq.SE`) | PVQ-21 | B | mintafejezet | nincs | 121 | 623 | 1741 | 9 | 1585 | 9.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Konformitás (`pvq.CO`) | PVQ-21 | B | mintafejezet | nincs | 134 | 655 | 1751 | 9 | 1586 | 10 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Hagyomány (`pvq.TR`) | PVQ-21 | B | mintafejezet | nincs | 134 | 657 | 1777 | 9 | 1626 | 9.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Jóindulat (`pvq.BE`) | PVQ-21 | B | mintafejezet | nincs | 141 | 758 | 1791 | 9 | 1654 | 8.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Univerzalizmus (`pvq.UN`) | PVQ-21 | B | mintafejezet | nincs | 121 | 716 | 1749 | 9 | 1606 | 9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Nyitottság a változásra (`pvq.ho_OC`) | PVQ-21 | B | mintafejezet | nincs | 144 | 682 | 1653 | 9 | 1503 | 10.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Önérvényesítés (`pvq.ho_SE`) | PVQ-21 | B | mintafejezet | nincs | 127 | 687 | 1654 | 9 | 1556 | 6.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Megőrzés (`pvq.ho_CO`) | PVQ-21 | B | mintafejezet | nincs | 136 | 895 | 2140 | 11 | 1949 | 10 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Önmeghaladás (`pvq.ho_ST`) | PVQ-21 | B | mintafejezet | nincs | 136 | 796 | 1894 | 10 | 1693 | 11.7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Megfelelő (`ft.U`) | Négy tendencia | B | mintafejezet | nincs | 125 | 698 | 1760 | 9 | 1584 | 10.9 | 15/15 | 3 | 4 | 1 | igen | 2026-12-14 |
| Kérdező (`ft.Q`) | Négy tendencia | B | mintafejezet | nincs | 132 | 649 | 1668 | 9 | 1536 | 8.8 | 15/15 | 3 | 4 | 1 | igen | 2026-12-14 |
| Kötelességtudó (`ft.O`) | Négy tendencia | B | mintafejezet | nincs | 120 | 839 | 1613 | 9 | 1479 | 9.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Lázadó (`ft.R`) | Négy tendencia | B | mintafejezet | nincs | 124 | 728 | 1452 | 8 | 1381 | 6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Tényfeltáró (`kolbe.ff`) | Cselekvési módok | B | mintafejezet | nincs | 123 | 723 | 1361 | 7 | 1278 | 8.1 | 15/15 | 3 | 4 | 1 | igen | 2026-12-14 |
| Rendszerező (`kolbe.ft`) | Cselekvési módok | B | mintafejezet | nincs | 122 | 725 | 1412 | 8 | 1306 | 9.7 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Gyorsindító (`kolbe.qs`) | Cselekvési módok | B | mintafejezet | nincs | 144 | 893 | 2115 | 11 | 1982 | 7.8 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Megvalósító (`kolbe.im`) | Cselekvési módok | B | mintafejezet | nincs | 129 | 733 | 1828 | 10 | 1746 | 5.9 | 15/15 | 3 | 4 | 1 | igen | 2026-12-14 |
| MEQ-pontszám (`meq.total`) | MEQ | C | mintafejezet | nincs | 132 | 699 | 1607 | 9 | 1500 | 7.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| IPS összpontszám (`ips.total`) | IPS | C | mintafejezet | nincs | 122 | 653 | 1500 | 8 | 1406 | 7.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| DERS-SF összpontszám (`ders.total`) | DERS-SF | A | mintafejezet | nincs | 158 | 1342 | 3301 | 17 | 2966 | 12 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Korlátozott stratégiák (`ders.strat`) | DERS-SF | A | mintafejezet | nincs | 202 | 1372 | 3311 | 17 | 2962 | 11.8 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmek el nem fogadása (`ders.nonacc`) | DERS-SF | A | mintafejezet | nincs | 196 | 1489 | 3590 | 18 | 3195 | 12.2 | 15/15 | 3 | 4 | 15 | igen | 2026-12-15 |
| Impulzuskontroll (`ders.impulse`) | DERS-SF | A | mintafejezet | nincs | 170 | 1457 | 3491 | 18 | 3161 | 10.3 | 15/15 | 3 | 4 | 20 | igen | 2026-12-15 |
| Célirányos működés (`ders.goals`) | DERS-SF | A | mintafejezet | nincs | 164 | 1341 | 3146 | 16 | 2831 | 10.8 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmi tudatosság hiánya (`ders.aware`) | DERS-SF | A | mintafejezet | nincs | 160 | 1809 | 3632 | 19 | 3294 | 10.4 | 15/15 | 3 | 4 | 18 | igen | 2026-12-15 |
| Érzelmi tisztánlátás hiánya (`ders.clarity`) | DERS-SF | A | mintafejezet | nincs | 171 | 1572 | 3294 | 17 | 2988 | 10.2 | 15/15 | 3 | 4 | 24 | igen | 2026-12-15 |
| Önegyüttérzés (átlag) (`scs.total`) | SCS-SF | A | mintafejezet | nincs | 174 | 1727 | 3927 | 20 | 3619 | 9.4 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Önkedvesség (`scs.SK`) | SCS-SF | A | mintafejezet | nincs | 172 | 1426 | 3609 | 19 | 3267 | 10.6 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Önítélkezés (nyers) (`scs.SJ`) | SCS-SF | A | mintafejezet | nincs | 156 | 1381 | 3490 | 18 | 3254 | 7.7 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Közös emberi tapasztalat (`scs.CH`) | SCS-SF | A | mintafejezet | nincs | 160 | 1632 | 3746 | 19 | 3381 | 11 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Elszigeteltség (nyers) (`scs.IS`) | SCS-SF | A | mintafejezet | nincs | 170 | 1503 | 3421 | 18 | 3138 | 9.6 | 15/15 | 3 | 4 | 14 | igen | 2026-12-15 |
| Tudatos jelenlét (`scs.MI`) | SCS-SF | A | mintafejezet | nincs | 215 | 1627 | 3817 | 20 | 3525 | 8.7 | 15/15 | 3 | 4 | 18 | igen | 2026-12-15 |
| Túlazonosulás (nyers) (`scs.OI`) | SCS-SF | A | mintafejezet | nincs | 173 | 1440 | 3563 | 18 | 3291 | 8.6 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmi evés (`tfeq.EE`) | TFEQ-R18 | B | mintafejezet | nincs | 123 | 839 | 1791 | 9 | 1661 | 8.5 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Kontrollálatlan evés (`tfeq.UE`) | TFEQ-R18 | B | mintafejezet | nincs | 125 | 832 | 1798 | 9 | 1656 | 8.7 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Kognitív visszafogás (`tfeq.CR`) | TFEQ-R18 | B | mintafejezet | nincs | 129 | 823 | 1787 | 9 | 1653 | 8.4 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| A rész: jelzett tételek (`asrs.partA`) | ASRS v1.1 | C | mintafejezet | nincs | 99 | 632 | 1279 | 7 | 1170 | 10.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Figyelmetlenség (`asrs.inatt`) | ASRS v1.1 | B | mintafejezet | nincs | 130 | 757 | 1525 | 8 | 1403 | 9.6 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Hiperaktivitás / impulzivitás (`asrs.hyper`) | ASRS v1.1 | B | mintafejezet | nincs | 128 | 700 | 1394 | 7 | 1259 | 11.1 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| B rész: gyakori tünetek (`asrs.partB`) | ASRS v1.1 | C | mintafejezet | nincs | 92 | 538 | 1123 | 6 | 1037 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| PHQ-9 összpontszám (`phq9.total`) | PHQ-9 | C | mintafejezet | nincs | 125 | 929 | 1929 | 10 | 1781 | 9.1 | 15/15 | 3 | 4 | 11 | igen | 2026-12-14 |
| GAD-7 összpontszám (`gad7.total`) | GAD-7 | C | mintafejezet | nincs | 116 | 588 | 1309 | 7 | 1239 | 7.6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Önértékelés (RSES) (`rses.total`) | RSES | C | mintafejezet | nincs | 108 | 707 | 1804 | 10 | 1652 | 9.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Énhatékonyság (GSE) (`gse.total`) | GSE | C | mintafejezet | nincs | 114 | 638 | 1539 | 8 | 1416 | 9.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Ítélettől való félelem (BFNE-II) (`bfne.total`) | BFNE-II | C | mintafejezet | nincs | 104 | 590 | 1499 | 8 | 1407 | 7.4 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Gyakorlati önbizalom (átlag) (`obgy.total`) | Gyakorlati önbizalom | C | mintafejezet | nincs | 118 | 622 | 1517 | 8 | 1395 | 9.5 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Kiállás magamért (`obgy.KI`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 129 | 828 | 1465 | 8 | 1338 | 10.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Határok, nemet mondás (`obgy.HA`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 148 | 920 | 1835 | 10 | 1700 | 9.1 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Kezdeményezés, kockázat (`obgy.KE`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 142 | 786 | 1610 | 9 | 1500 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Hibák, kudarc kezelése (`obgy.HI`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 145 | 846 | 1620 | 9 | 1485 | 9.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Láthatóság, elismerés (`obgy.LA`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 130 | 759 | 1454 | 8 | 1314 | 11.4 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Jóllét (`pulse.who5`) | Havi állapotfelmérés | C | mintafejezet | nincs | 101 | 479 | 1005 | 6 | 927 | 9.8 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Stressz (`pulse.pss4`) | Havi állapotfelmérés | C | mintafejezet | nincs | 91 | 470 | 975 | 5 | 929 | 6.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-14 |
| Kimerültség (`pulse.cbiP`) | Havi állapotfelmérés | C | mintafejezet | nincs | 129 | 579 | 1404 | 8 | 1307 | 8 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Magányosság (`pulse.ucla`) | Havi állapotfelmérés | C | mintafejezet | nincs | 109 | 524 | 1179 | 6 | 1118 | 6.8 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Alvás (`pulse.sleep`) | Havi állapotfelmérés | C | mintafejezet | nincs | 103 | 518 | 1172 | 6 | 1128 | 5.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Jóllét (WHO-5) (`who5.total`) | WHO-5 | C | mintafejezet | nincs | 104 | 685 | 1675 | 9 | 1595 | 7.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Észlelt stressz (PSS-10) (`pss.total`) | PSS-10 | C | mintafejezet | nincs | 80 | 528 | 954 | 5 | 884 | 9.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Tehetetlenség-érzés (`pss.H`) | PSS-10 | B | mintafejezet | nincs | 136 | 794 | 1469 | 8 | 1319 | 11.8 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Megküzdési bizalom hiánya (`pss.E`) | PSS-10 | B | mintafejezet | nincs | 136 | 753 | 1462 | 8 | 1378 | 7 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Személyes kiégés (`cbi.P`) | CBI | B | mintafejezet | nincs | 128 | 724 | 1659 | 9 | 1471 | 13 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Munkához kötött kiégés (`cbi.W`) | CBI | B | mintafejezet | nincs | 129 | 754 | 1593 | 8 | 1475 | 9.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Reziliencia (BRS) (`brs.total`) | BRS | B | mintafejezet | nincs | 126 | 835 | 1816 | 10 | 1685 | 8.7 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Magányosság (UCLA-3) (`ucla.total`) | UCLA-3 | C | mintafejezet | nincs | 96 | 495 | 900 | 5 | 829 | 9.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Az értelem jelenléte (`mlq.P`) | MLQ | B | mintafejezet | nincs | 123 | 848 | 1697 | 9 | 1577 | 8.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Az értelem keresése (`mlq.S`) | MLQ | B | mintafejezet | nincs | 130 | 758 | 1560 | 8 | 1453 | 7.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Tudatos jelenlét (MAAS) (`maas.total`) | MAAS | B | mintafejezet | nincs | 146 | 837 | 1630 | 9 | 1530 | 7 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Alvásminőség (SCI) (`sci.total`) | SCI | C | mintafejezet | nincs | 96 | 493 | 960 | 5 | 893 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Nappali álmosság (Epworth) (`ess.total`) | Epworth | C | mintafejezet | nincs | 87 | 464 | 873 | 5 | 819 | 8.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Testkép (BAS-2) (`bas.total`) | BAS-2 | C | mintafejezet | nincs | 101 | 602 | 1502 | 8 | 1389 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Munkahelyi bevonódás (UWES-9) (`uwes.total`) | UWES-9 | C | mintafejezet | nincs | 103 | 558 | 1251 | 7 | 1191 | 6.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Lendület (`uwes.VI`) | UWES-9 | B | mintafejezet | nincs | 133 | 836 | 1953 | 10 | 1807 | 8.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Elkötelezettség (`uwes.DE`) | UWES-9 | B | mintafejezet | nincs | 122 | 799 | 1864 | 10 | 1717 | 8.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Elmélyülés (`uwes.AB`) | UWES-9 | B | mintafejezet | nincs | 126 | 739 | 1754 | 9 | 1610 | 9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kitartás (Grit-S) (`grit.total`) | Grit-S | C | mintafejezet | nincs | 84 | 535 | 1243 | 7 | 1173 | 6.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Az érdeklődés állandósága (`grit.CI`) | Grit-S | B | mintafejezet | nincs | 124 | 750 | 1585 | 8 | 1443 | 10.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Erőfeszítés kitartása (`grit.PE`) | Grit-S | B | mintafejezet | nincs | 142 | 706 | 1437 | 8 | 1350 | 7.6 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Magas mérce (`saps.S`) | SAPS | B | mintafejezet | nincs | 127 | 750 | 1356 | 7 | 1242 | 9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Diszkrepancia (soha nem elég) (`saps.D`) | SAPS | B | mintafejezet | nincs | 136 | 792 | 1426 | 8 | 1330 | 8.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Élettel való elégedettség (SWLS) (`swls.total`) | SWLS | C | mintafejezet | nincs | 83 | 535 | 1231 | 7 | 1135 | 8.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Optimizmus (LOT-R) (`lotr.total`) | LOT-R | C | mintafejezet | nincs | 139 | 735 | 1742 | 9 | 1617 | 8.9 | 15/15 | 3 | 4 | 3 | igen | 2026-12-14 |
| Hála (GQ-6) (`gq6.total`) | GQ-6 | C | mintafejezet | nincs | 127 | 1015 | 2167 | 11 | 1972 | 9.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Autonómia – kielégülés (`bpns.AS`) | BPNSFS | B | mintafejezet | nincs | 143 | 914 | 1943 | 10 | 1764 | 10.6 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Autonómia – frusztráció (`bpns.AF`) | BPNSFS | B | mintafejezet | nincs | 126 | 772 | 1661 | 9 | 1549 | 8.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Kapcsolódás – kielégülés (`bpns.RS`) | BPNSFS | B | mintafejezet | nincs | 122 | 769 | 1661 | 9 | 1511 | 10.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-15 |
| Kapcsolódás – frusztráció (`bpns.RF`) | BPNSFS | B | mintafejezet | nincs | 132 | 818 | 1746 | 9 | 1597 | 9.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Kompetencia – kielégülés (`bpns.CS`) | BPNSFS | B | mintafejezet | nincs | 141 | 758 | 1400 | 7 | 1280 | 10.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Kompetencia – frusztráció (`bpns.CF`) | BPNSFS | B | mintafejezet | nincs | 121 | 704 | 1326 | 7 | 1250 | 7.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| AUDIT összpontszám (`audit.total`) | AUDIT | C | mintafejezet | nincs | 108 | 684 | 1580 | 8 | 1463 | 8.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Fogyasztás (`audit.C`) | AUDIT | B | mintafejezet | nincs | 148 | 831 | 1871 | 10 | 1779 | 6.2 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Kontroll elvesztése (`audit.D`) | AUDIT | B | mintafejezet | nincs | 140 | 791 | 1788 | 9 | 1692 | 6.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Következmények (`audit.H`) | AUDIT | B | mintafejezet | nincs | 135 | 935 | 1994 | 10 | 1889 | 6.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Problémás telefonhasználat (SAS-SV) (`sas.total`) | SAS-SV | C | mintafejezet | nincs | 128 | 660 | 1631 | 9 | 1510 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Önkontroll (BSCS) (`bscs.total`) | BSCS | C | mintafejezet | nincs | 118 | 720 | 1595 | 8 | 1486 | 8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Észrevevés (`maia2.noticing`) | MAIA-2 | B | mintafejezet | nincs | 125 | 714 | 1532 | 8 | 1434 | 8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Nem-elterelődés (`maia2.not-distract`) | MAIA-2 | B | mintafejezet | nincs | 126 | 734 | 1456 | 8 | 1365 | 7.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Nem-aggódás (`maia2.not-worry`) | MAIA-2 | B | mintafejezet | nincs | 131 | 675 | 1351 | 7 | 1236 | 9.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Figyelem-szabályozás (`maia2.attention`) | MAIA-2 | B | mintafejezet | nincs | 130 | 638 | 1331 | 7 | 1240 | 8.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Érzelmi tudatosság (`maia2.emotional-aware`) | MAIA-2 | B | mintafejezet | nincs | 140 | 783 | 1612 | 9 | 1526 | 6.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Önszabályozás (`maia2.self-reg`) | MAIA-2 | B | mintafejezet | nincs | 130 | 693 | 1334 | 7 | 1264 | 7.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Test-hallgatás (`maia2.body-listen`) | MAIA-2 | B | mintafejezet | nincs | 138 | 655 | 1354 | 7 | 1264 | 8.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Bizalom (`maia2.trusting`) | MAIA-2 | B | mintafejezet | nincs | 137 | 643 | 1278 | 7 | 1168 | 9.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| SES — Szexuális izgalom (`sisses.ses`) | SIS/SES | B | mintafejezet | nincs | 123 | 899 | 2045 | 11 | 1919 | 6.7 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| SIS1 — Belső gátlás (`sisses.sis1`) | SIS/SES | B | mintafejezet | nincs | 120 | 887 | 1986 | 10 | 1776 | 11.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| SIS2 — Külső gátlás (`sisses.sis2`) | SIS/SES | B | mintafejezet | nincs | 120 | 773 | 1866 | 10 | 1778 | 5.9 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Szorongás (`kotodes.anx`) | Kötődési mélytérkép | A | mintafejezet | nincs | 207 | 1449 | 4305 | 22 | 3968 | 8.8 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Elkerülés (`kotodes.avo`) | Kötődési mélytérkép | A | mintafejezet | nincs | 185 | 1247 | 3602 | 19 | 3261 | 10.3 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Érzelmi Depriváció (`ysq.ed`) | YSQ-L | A | mintafejezet | nincs | 158 | 1069 | 3179 | 16 | 2960 | 7.6 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Elhagyatottság / Instabilitás (`ysq.ab`) | YSQ-L | A | mintafejezet | nincs | 169 | 1046 | 3020 | 16 | 2724 | 10.4 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Bizalmatlanság / Abúzus (`ysq.ma`) | YSQ-L | A | mintafejezet | nincs | 153 | 979 | 3057 | 16 | 2752 | 10.6 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Társas Izoláció (`ysq.si`) | YSQ-L | A | mintafejezet | nincs | 156 | 1011 | 3019 | 16 | 2717 | 10.6 | 15/15 | 3 | 4 | 10 | igen | 2026-12-14 |
| Fogyatékosság / Szégyen (`ysq.ds`) | YSQ-L | A | mintafejezet | nincs | 152 | 1031 | 3003 | 16 | 2716 | 10.3 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Társas Nemkívánatosság (`ysq.su`) | YSQ-L | A | mintafejezet | nincs | 167 | 937 | 3156 | 16 | 2886 | 9.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Teljesítmény Kudarc (`ysq.fa`) | YSQ-L | A | mintafejezet | nincs | 163 | 980 | 3016 | 16 | 2708 | 10.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Funkcionális Függőség (`ysq.di`) | YSQ-L | A | mintafejezet | nincs | 155 | 939 | 3016 | 16 | 2795 | 7.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Sérülékenység (`ysq.vh`) | YSQ-L | A | mintafejezet | nincs | 150 | 978 | 3128 | 16 | 2880 | 8.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Behálózottság (`ysq.em`) | YSQ-L | A | mintafejezet | nincs | 174 | 950 | 3043 | 16 | 2807 | 8.2 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Leigázottság (`ysq.sb`) | YSQ-L | A | mintafejezet | nincs | 156 | 978 | 3107 | 16 | 2783 | 11 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Önfeláldozás (`ysq.ss`) | YSQ-L | A | mintafejezet | nincs | 175 | 979 | 3071 | 16 | 2754 | 10.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Érzelmi Gátoltság (`ysq.ei`) | YSQ-L | A | mintafejezet | nincs | 155 | 916 | 3001 | 16 | 2727 | 9.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Könyörtelen Mércék (`ysq.us`) | YSQ-L | A | mintafejezet | nincs | 161 | 981 | 3044 | 16 | 2749 | 10.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Feljogosítottság (`ysq.et`) | YSQ-L | A | mintafejezet | nincs | 192 | 944 | 3000 | 15 | 2722 | 9.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Elégtelen Önkontroll (`ysq.is`) | YSQ-L | A | mintafejezet | nincs | 156 | 916 | 3005 | 16 | 2761 | 8.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Elismerés Keresése (`ysq.as`) | YSQ-L | A | mintafejezet | nincs | 164 | 954 | 3067 | 16 | 2775 | 10.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Negativizmus (`ysq.np`) | YSQ-L | A | mintafejezet | nincs | 175 | 964 | 3057 | 16 | 2724 | 11.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Büntető Készenlét (`ysq.pu`) | YSQ-L | A | mintafejezet | nincs | 177 | 915 | 3099 | 16 | 2854 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
