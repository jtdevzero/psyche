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
| Szószám összesen (egyedi bekezdésekkel) | 583 599 |
| Ebből nem közös szöveg | 542 709 |
| Közös szöveg aránya az egész oldalon | 8.3% |

| Szint | Skála | Minimumot teljesít | Átl. Röviden | Átl. Részletesen | Átl. Mélyebben | Átl. közös szöveg |
|---|---:|---:|---:|---:|---:|---:|
| A (min. 150 / 900 / 3000) | 55 | 55 | 174 | 1384 | 3617 | 9% |
| B (min. 120 / 500 / 1200) | 169 | 169 | 134 | 878 | 1878 | 8% |
| C (min. 80 / 300 / –) | 40 | 40 | 110 | 780 | 1682 | 7.6% |

## Források

Forrásjegyzék: 742 forrás, ebből ellenőrzött: 742. A forrásellenőrzés lefutott.

## Skálák

| Skála | Kérdőív | Szint | Státusz | Lektorálás | Röv. | Részl. | Mélyebb. | Olvasás (perc) | Egyedi szó | Közös % | Szakasz | Eset | Gyak. | Forrás | Min. | Frissítve |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Kötődési szorongás (`ecr.anx`) | ECR-R | A | mintafejezet | nincs | 195 | 1512 | 3441 | 18 | 3180 | 9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Kötődési elkerülés (`ecr.avd`) | ECR-R | A | mintafejezet | nincs | 192 | 1540 | 3510 | 18 | 3235 | 9.2 | 15/15 | 4 | 4 | 7 | igen | 2026-12-17 |
| Sebezhető gyermek (`smi.vuln`) | SMI | A | mintafejezet | nincs | 169 | 1652 | 3641 | 19 | 3332 | 9.4 | 15/15 | 4 | 4 | 14 | igen | 2026-12-17 |
| Dühös gyermek (`smi.angry`) | SMI | A | mintafejezet | nincs | 158 | 1906 | 3661 | 19 | 3356 | 9.4 | 15/15 | 3 | 4 | 15 | igen | 2026-12-17 |
| Impulzív gyermek (`smi.impulsive`) | SMI | A | mintafejezet | nincs | 211 | 1574 | 3744 | 19 | 3527 | 6.9 | 15/15 | 4 | 4 | 11 | igen | 2026-12-17 |
| Boldog gyermek (`smi.happy`) | SMI | A | mintafejezet | nincs | 175 | 1364 | 3357 | 17 | 3096 | 8.8 | 15/15 | 3 | 4 | 13 | igen | 2026-12-17 |
| Alávető (`smi.compliant`) | SMI | A | mintafejezet | nincs | 163 | 1297 | 3623 | 19 | 3346 | 8.5 | 15/15 | 4 | 4 | 10 | igen | 2026-12-17 |
| Elszakadó védő (`smi.detached`) | SMI | A | mintafejezet | nincs | 203 | 1387 | 3458 | 18 | 3222 | 8 | 15/15 | 3 | 4 | 10 | igen | 2026-12-17 |
| Elterelő öncsillapító (`smi.soother`) | SMI | A | mintafejezet | nincs | 189 | 1990 | 4033 | 21 | 3701 | 9.2 | 15/15 | 3 | 5 | 12 | igen | 2026-12-17 |
| Túlkompenzáló önfelfújó (`smi.grandiose`) | SMI | A | mintafejezet | nincs | 178 | 1781 | 4110 | 21 | 3803 | 8.6 | 15/15 | 3 | 4 | 17 | igen | 2026-12-17 |
| Támadó (`smi.bully`) | SMI | A | mintafejezet | nincs | 183 | 1905 | 3824 | 20 | 3528 | 8.8 | 15/15 | 3 | 4 | 12 | igen | 2026-12-17 |
| Büntető szülő (`smi.punitive`) | SMI | A | mintafejezet | nincs | 204 | 1538 | 3704 | 19 | 3380 | 9.5 | 15/15 | 3 | 4 | 10 | igen | 2026-12-17 |
| Követelő szülő (`smi.demanding`) | SMI | A | mintafejezet | nincs | 163 | 1286 | 3667 | 19 | 3382 | 8.6 | 15/15 | 4 | 5 | 9 | igen | 2026-12-17 |
| Egészséges felnőtt (`smi.healthy`) | SMI | A | mintafejezet | nincs | 190 | 1570 | 3293 | 17 | 3020 | 9.6 | 15/15 | 3 | 4 | 11 | igen | 2026-12-17 |
| Bölcs felnőtt (`smi.wise`) | SMI | A | mintafejezet | nincs | 189 | 1662 | 4099 | 21 | 3822 | 7.9 | 15/15 | 4 | 4 | 12 | igen | 2026-12-17 |
| TAS-20 összpontszám (`tas.total`) | TAS-20 | C | mintafejezet | nincs | 138 | 826 | 1801 | 10 | 1668 | 9.5 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Érzelmek azonosításának nehézsége (`tas.DIF`) | TAS-20 | B | mintafejezet | nincs | 125 | 839 | 1983 | 10 | 1821 | 9.5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Érzelmek leírásának nehézsége (`tas.DDF`) | TAS-20 | B | mintafejezet | nincs | 124 | 921 | 2014 | 11 | 1904 | 7.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Kifelé irányuló gondolkodás (`tas.EOT`) | TAS-20 | B | mintafejezet | nincs | 123 | 908 | 1967 | 10 | 1877 | 6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Erekciós Funkció (`iief.EF`) | IIEF-15 | B | mintafejezet | nincs | 141 | 961 | 1844 | 10 | 1731 | 8.2 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Orgazmusfunkció (`iief.OF`) | IIEF-15 | B | mintafejezet | nincs | 153 | 979 | 1858 | 10 | 1784 | 5.7 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Szexuális Vágy (`iief.SD`) | IIEF-15 | B | mintafejezet | nincs | 150 | 760 | 1725 | 9 | 1630 | 6.5 | 15/15 | 4 | 4 | 2 | igen | 2026-12-17 |
| Közösülési Elégedettség (`iief.IS`) | IIEF-15 | B | mintafejezet | nincs | 128 | 949 | 1741 | 9 | 1653 | 6.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Általános Elégedettség (`iief.OS`) | IIEF-15 | B | mintafejezet | nincs | 131 | 1002 | 1842 | 10 | 1693 | 10.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| PEDT összpontszám (`pedt.total`) | PEDT | C | mintafejezet | nincs | 134 | 1298 | 2793 | 14 | 2637 | 6.6 | 15/15 | 4 | 4 | 8 | igen | 2026-12-17 |
| Partneri vágy (`sdi.D`) | SDI-2 | B | mintafejezet | nincs | 155 | 1073 | 1881 | 10 | 1737 | 9.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Szóló vágy (`sdi.S`) | SDI-2 | B | mintafejezet | nincs | 125 | 790 | 1705 | 9 | 1614 | 7 | 15/15 | 4 | 4 | 3 | igen | 2026-12-17 |
| DES-II átlag (`des.total`) | DES-II | C | mintafejezet | nincs | 113 | 1176 | 2533 | 13 | 2337 | 9.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Abszorpció (`des.ABS`) | DES-II | B | mintafejezet | nincs | 155 | 803 | 1807 | 10 | 1696 | 7.9 | 15/15 | 3 | 5 | 6 | igen | 2026-12-17 |
| Amnézia (`des.AMN`) | DES-II | B | mintafejezet | nincs | 124 | 933 | 1877 | 10 | 1760 | 7.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Depersonalizáció / Derealizáció (`des.DPD`) | DES-II | B | mintafejezet | nincs | 124 | 853 | 1993 | 10 | 1856 | 8.8 | 15/15 | 3 | 5 | 5 | igen | 2026-12-17 |
| Szenvedélyes-Szerető (`ssss.PL`) | SSSS | B | mintafejezet | nincs | 123 | 1029 | 1904 | 10 | 1822 | 7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Erős-Független (`ssss.PI`) | SSSS | B | mintafejezet | nincs | 147 | 989 | 1988 | 10 | 1852 | 8.9 | 15/15 | 4 | 4 | 4 | igen | 2026-12-17 |
| Nyitott-Direkt (`ssss.OD`) | SSSS | B | mintafejezet | nincs | 154 | 935 | 2001 | 11 | 1893 | 6.9 | 15/15 | 4 | 4 | 3 | igen | 2026-12-17 |
| Szexuális elégedettség (`nsss.total`) | NSSS | C | mintafejezet | nincs | 125 | 1076 | 2420 | 13 | 2209 | 9.3 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Ego-fókuszú (`nsss.EGO`) | NSSS | B | mintafejezet | nincs | 140 | 1155 | 1996 | 10 | 1863 | 8.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Partner- és aktivitásfókuszú (`nsss.PA`) | NSSS | B | mintafejezet | nincs | 130 | 1001 | 1997 | 10 | 1826 | 10 | 15/15 | 4 | 4 | 4 | igen | 2026-12-17 |
| Szexuális Tudatosság (`saq.SC`) | SAQ | B | mintafejezet | nincs | 142 | 1086 | 2512 | 13 | 2304 | 9.3 | 15/15 | 4 | 5 | 5 | igen | 2026-12-17 |
| Szexuális Monitorozás (`saq.SM`) | SAQ | B | mintafejezet | nincs | 131 | 1064 | 2165 | 11 | 2017 | 8.4 | 15/15 | 4 | 4 | 6 | igen | 2026-12-17 |
| Vonzerő-Tudatosság (`saq.SA`) | SAQ | B | mintafejezet | nincs | 121 | 893 | 1792 | 9 | 1660 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Szexuális Asszertivitás (`saq.AS`) | SAQ | B | mintafejezet | nincs | 126 | 943 | 1994 | 10 | 1860 | 8.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Elismerő szavak (`love.A`) | Szeretetnyelvek | B | mintafejezet | nincs | 148 | 962 | 2116 | 11 | 1950 | 8.6 | 15/15 | 4 | 4 | 4 | igen | 2026-12-17 |
| Minőségi idő (`love.B`) | Szeretetnyelvek | B | mintafejezet | nincs | 142 | 948 | 1911 | 10 | 1759 | 8.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Ajándék elfogadása (`love.C`) | Szeretetnyelvek | B | mintafejezet | nincs | 150 | 862 | 2026 | 11 | 1893 | 7.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Szolgálat (`love.D`) | Szeretetnyelvek | B | mintafejezet | nincs | 153 | 986 | 2050 | 11 | 1896 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Fizikai érintés (`love.E`) | Szeretetnyelvek | B | mintafejezet | nincs | 127 | 953 | 2353 | 12 | 2189 | 8.1 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Sajnálat kifejezése (`apo.R`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 154 | 838 | 2014 | 11 | 1859 | 8.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Felelősség vállalása (`apo.A`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 134 | 800 | 2041 | 11 | 1935 | 6.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Jóvátétel (`apo.M`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 121 | 780 | 1984 | 10 | 1825 | 8.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Őszinte megbánás (`apo.P`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 130 | 902 | 2012 | 11 | 1915 | 6.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Bocsánat kérése (`apo.F`) | Bocsánatkérési nyelvek | B | mintafejezet | nincs | 132 | 959 | 1973 | 10 | 1813 | 9.4 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Biztonságérzet (`imago.n48`) | Imágó | B | mintafejezet | nincs | 122 | 1068 | 2269 | 12 | 2067 | 9.8 | 15/15 | 4 | 4 | 3 | igen | 2026-12-17 |
| Feltétel nélküli szeretet (`imago.n49`) | Imágó | B | mintafejezet | nincs | 134 | 1170 | 2314 | 12 | 2133 | 8.8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Elfogadás (`imago.n50`) | Imágó | B | mintafejezet | nincs | 129 | 960 | 2014 | 11 | 1829 | 10.5 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Meghallgatás (`imago.n51`) | Imágó | B | mintafejezet | nincs | 140 | 1060 | 2158 | 11 | 2012 | 7.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Autonómia (`imago.n52`) | Imágó | B | mintafejezet | nincs | 129 | 909 | 1881 | 10 | 1779 | 6.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-17 |
| Játékosság (`imago.n53`) | Imágó | B | mintafejezet | nincs | 153 | 928 | 1786 | 9 | 1669 | 7.7 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Érzelmi közelség (`imago.n54`) | Imágó | B | mintafejezet | nincs | 133 | 805 | 1791 | 9 | 1659 | 8.2 | 15/15 | 3 | 5 | 3 | igen | 2026-12-17 |
| Fizikai érintés (`imago.n55`) | Imágó | B | mintafejezet | nincs | 127 | 759 | 1694 | 9 | 1576 | 8.1 | 15/15 | 3 | 4 | 2 | igen | 2026-12-17 |
| Elismerés (`imago.n56`) | Imágó | B | mintafejezet | nincs | 124 | 803 | 1683 | 9 | 1582 | 7.4 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Vezetés (`imago.n57`) | Imágó | B | mintafejezet | nincs | 121 | 703 | 1530 | 8 | 1432 | 7.9 | 15/15 | 3 | 5 | 2 | igen | 2026-12-17 |
| Nyitottság (`bf.O`) | Big Five | A | mintafejezet | nincs | 155 | 946 | 3358 | 17 | 3039 | 10.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Lelkiismeretesség (`bf.C`) | Big Five | A | mintafejezet | nincs | 155 | 1081 | 3532 | 18 | 3288 | 7.7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Extraverzió (`bf.E`) | Big Five | A | mintafejezet | nincs | 163 | 1161 | 3364 | 17 | 3128 | 8.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Barátságosság (`bf.A`) | Big Five | A | mintafejezet | nincs | 173 | 1134 | 3387 | 17 | 3133 | 8.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Neuroticizmus (`bf.N`) | Big Five | A | mintafejezet | nincs | 165 | 1063 | 3349 | 17 | 3109 | 8.5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Kreativitás (`via.creativity`) | VIA-72 | B | mintafejezet | nincs | 130 | 893 | 1879 | 10 | 1757 | 7.8 | 15/15 | 3 | 5 | 5 | igen | 2026-12-17 |
| Kíváncsiság (`via.curiosity`) | VIA-72 | B | mintafejezet | nincs | 127 | 816 | 1670 | 9 | 1585 | 6.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Ítélőképesség (`via.judgment`) | VIA-72 | B | mintafejezet | nincs | 124 | 757 | 1669 | 9 | 1606 | 5.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Tanulás szeretete (`via.learning`) | VIA-72 | B | mintafejezet | nincs | 121 | 719 | 1594 | 8 | 1502 | 7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Bölcsesség / perspektíva (`via.perspective`) | VIA-72 | B | mintafejezet | nincs | 141 | 894 | 1789 | 9 | 1640 | 9.7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Bátorság (`via.bravery`) | VIA-72 | B | mintafejezet | nincs | 125 | 760 | 1613 | 9 | 1502 | 8.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Kitartás (`via.perseverance`) | VIA-72 | B | mintafejezet | nincs | 135 | 851 | 1558 | 8 | 1466 | 7.4 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Őszinteség (`via.honesty`) | VIA-72 | B | mintafejezet | nincs | 133 | 911 | 1765 | 9 | 1699 | 5.9 | 15/15 | 3 | 5 | 5 | igen | 2026-12-17 |
| Lelkesedés (`via.zest`) | VIA-72 | B | mintafejezet | nincs | 134 | 963 | 1962 | 10 | 1805 | 9.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Szeretet (`via.love`) | VIA-72 | B | mintafejezet | nincs | 138 | 1026 | 1880 | 10 | 1778 | 7.1 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Kedvesség (`via.kindness`) | VIA-72 | B | mintafejezet | nincs | 123 | 932 | 1800 | 9 | 1628 | 10.6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Szociális intelligencia (`via.social_iq`) | VIA-72 | B | mintafejezet | nincs | 126 | 819 | 1785 | 9 | 1683 | 6.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Csapatmunka (`via.teamwork`) | VIA-72 | B | mintafejezet | nincs | 122 | 803 | 1832 | 10 | 1687 | 9.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Igazságosság (`via.fairness`) | VIA-72 | B | mintafejezet | nincs | 154 | 690 | 1678 | 9 | 1609 | 5.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Vezetői készség (`via.leadership`) | VIA-72 | B | mintafejezet | nincs | 128 | 793 | 1730 | 9 | 1592 | 9.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Megbocsátás (`via.forgiveness`) | VIA-72 | B | mintafejezet | nincs | 141 | 891 | 1919 | 10 | 1752 | 10.1 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Alázat (`via.humility`) | VIA-72 | B | mintafejezet | nincs | 139 | 957 | 1779 | 9 | 1670 | 7.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Óvatosság (`via.prudence`) | VIA-72 | B | mintafejezet | nincs | 123 | 852 | 1769 | 9 | 1621 | 9.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Önszabályozás (`via.self_regulation`) | VIA-72 | B | mintafejezet | nincs | 123 | 826 | 1790 | 9 | 1672 | 8.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Szépség értékelése (`via.beauty`) | VIA-72 | B | mintafejezet | nincs | 128 | 813 | 1875 | 10 | 1741 | 8.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Hála (`via.gratitude`) | VIA-72 | B | mintafejezet | nincs | 129 | 862 | 1899 | 10 | 1745 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Remény (`via.hope`) | VIA-72 | B | mintafejezet | nincs | 150 | 783 | 1742 | 9 | 1589 | 9.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Humor (`via.humor`) | VIA-72 | B | mintafejezet | nincs | 135 | 602 | 1598 | 8 | 1491 | 7.4 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Spiritualitás (`via.spirituality`) | VIA-72 | B | mintafejezet | nincs | 128 | 763 | 1693 | 9 | 1602 | 6.9 | 15/15 | 3 | 5 | 6 | igen | 2026-12-17 |
| Eros (szenvedélyes) (`las.eros`) | LAS-SF | B | mintafejezet | nincs | 128 | 1141 | 2185 | 11 | 2057 | 7.1 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Ludus (játékos) (`las.ludus`) | LAS-SF | B | mintafejezet | nincs | 137 | 811 | 1922 | 10 | 1781 | 8.6 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Storge (baráti) (`las.storge`) | LAS-SF | B | mintafejezet | nincs | 125 | 1080 | 2144 | 11 | 2017 | 7 | 15/15 | 4 | 4 | 9 | igen | 2026-12-17 |
| Pragma (gyakorlatias) (`las.pragma`) | LAS-SF | B | mintafejezet | nincs | 130 | 964 | 2188 | 11 | 2067 | 6.6 | 15/15 | 4 | 4 | 6 | igen | 2026-12-17 |
| Mania (birtokló) (`las.mania`) | LAS-SF | B | mintafejezet | nincs | 131 | 974 | 1975 | 10 | 1825 | 8.7 | 15/15 | 3 | 5 | 7 | igen | 2026-12-17 |
| Agape (önfeláldozó) (`las.agape`) | LAS-SF | B | mintafejezet | nincs | 123 | 1086 | 2170 | 11 | 2007 | 8.8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Versengő (`tki.comp`) | Konfliktusmódok | B | mintafejezet | nincs | 124 | 737 | 1930 | 10 | 1839 | 6.5 | 15/15 | 3 | 5 | 3 | igen | 2026-12-17 |
| Együttműködő (`tki.coll`) | Konfliktusmódok | B | mintafejezet | nincs | 129 | 790 | 1875 | 10 | 1771 | 6.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Kompromisszumkereső (`tki.compr`) | Konfliktusmódok | B | mintafejezet | nincs | 137 | 771 | 1764 | 9 | 1699 | 4.9 | 15/15 | 4 | 4 | 4 | igen | 2026-12-17 |
| Elkerülő (`tki.avoid`) | Konfliktusmódok | B | mintafejezet | nincs | 143 | 776 | 1741 | 9 | 1611 | 8.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Alkalmazkodó (`tki.acc`) | Konfliktusmódok | B | mintafejezet | nincs | 140 | 975 | 1897 | 10 | 1786 | 8.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Önérvényesítés-index (`tki.assert`) | Konfliktusmódok | B | mintafejezet | nincs | 134 | 1002 | 1683 | 9 | 1557 | 9.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Együttműködés-index (`tki.coop`) | Konfliktusmódok | B | mintafejezet | nincs | 143 | 997 | 1775 | 9 | 1663 | 7.9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Alapok átlaga (`gott.strength`) | Gottman-térkép | B | mintafejezet | nincs | 154 | 1152 | 2461 | 13 | 2279 | 9.3 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Négy lovas átlaga (`gott.risk`) | Gottman-térkép | B | mintafejezet | nincs | 160 | 956 | 1997 | 10 | 1837 | 9.6 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Szeretet-térkép (`gott.maps`) | Gottman-térkép | B | mintafejezet | nincs | 146 | 803 | 2031 | 11 | 1941 | 6.5 | 15/15 | 3 | 5 | 5 | igen | 2026-12-17 |
| Megbecsülés és csodálat (`gott.fond`) | Gottman-térkép | B | mintafejezet | nincs | 152 | 820 | 1864 | 10 | 1800 | 5.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Egymás felé fordulás (`gott.turn`) | Gottman-térkép | B | mintafejezet | nincs | 121 | 812 | 1721 | 9 | 1662 | 5.2 | 15/15 | 3 | 4 | 2 | igen | 2026-12-17 |
| Javítási kísérletek (`gott.repair`) | Gottman-térkép | B | mintafejezet | nincs | 121 | 712 | 1712 | 9 | 1656 | 5.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Kritika (`gott.crit`) | Gottman-térkép | B | mintafejezet | nincs | 128 | 704 | 1561 | 8 | 1493 | 6.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Megvetés (`gott.cont`) | Gottman-térkép | B | mintafejezet | nincs | 136 | 723 | 1679 | 9 | 1565 | 8.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Védekezés (`gott.def`) | Gottman-térkép | B | mintafejezet | nincs | 124 | 715 | 1624 | 9 | 1533 | 7.5 | 15/15 | 4 | 4 | 3 | igen | 2026-12-17 |
| Falazás (`gott.stone`) | Gottman-térkép | B | mintafejezet | nincs | 126 | 730 | 1619 | 9 | 1527 | 7.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Felfedező (`fti.exp`) | Fisher-temperamentum | B | mintafejezet | nincs | 127 | 898 | 2105 | 11 | 1973 | 7.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Építő (`fti.bld`) | Fisher-temperamentum | B | mintafejezet | nincs | 141 | 954 | 1936 | 10 | 1786 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Irányító (`fti.dir`) | Fisher-temperamentum | B | mintafejezet | nincs | 132 | 939 | 1944 | 10 | 1802 | 8.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Közvetítő (`fti.neg`) | Fisher-temperamentum | B | mintafejezet | nincs | 139 | 910 | 1889 | 10 | 1799 | 6.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Önirányítás (`pvq.SD`) | PVQ-21 | B | mintafejezet | nincs | 149 | 980 | 1686 | 9 | 1587 | 7.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Stimuláció (`pvq.ST`) | PVQ-21 | B | mintafejezet | nincs | 133 | 878 | 1752 | 9 | 1602 | 9.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Hedonizmus (`pvq.HE`) | PVQ-21 | B | mintafejezet | nincs | 134 | 671 | 1352 | 7 | 1265 | 7.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Teljesítmény (`pvq.AC`) | PVQ-21 | B | mintafejezet | nincs | 135 | 812 | 1569 | 8 | 1447 | 8.7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Hatalom (`pvq.PO`) | PVQ-21 | B | mintafejezet | nincs | 126 | 785 | 1991 | 10 | 1854 | 8.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Biztonság (`pvq.SE`) | PVQ-21 | B | mintafejezet | nincs | 121 | 755 | 2059 | 11 | 1905 | 8.1 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Konformitás (`pvq.CO`) | PVQ-21 | B | mintafejezet | nincs | 136 | 719 | 2038 | 11 | 1890 | 8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Hagyomány (`pvq.TR`) | PVQ-21 | B | mintafejezet | nincs | 134 | 799 | 1966 | 10 | 1804 | 9.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Jóindulat (`pvq.BE`) | PVQ-21 | B | mintafejezet | nincs | 141 | 844 | 1966 | 10 | 1809 | 8.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Univerzalizmus (`pvq.UN`) | PVQ-21 | B | mintafejezet | nincs | 121 | 824 | 1947 | 10 | 1798 | 8.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Nyitottság a változásra (`pvq.ho_OC`) | PVQ-21 | B | mintafejezet | nincs | 144 | 834 | 1931 | 10 | 1806 | 7.5 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Önérvényesítés (`pvq.ho_SE`) | PVQ-21 | B | mintafejezet | nincs | 127 | 945 | 2123 | 11 | 2014 | 6.7 | 15/15 | 4 | 4 | 6 | igen | 2026-12-17 |
| Megőrzés (`pvq.ho_CO`) | PVQ-21 | B | mintafejezet | nincs | 135 | 1013 | 2274 | 12 | 2089 | 9.1 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Önmeghaladás (`pvq.ho_ST`) | PVQ-21 | B | mintafejezet | nincs | 135 | 966 | 2374 | 12 | 2200 | 8.2 | 15/15 | 3 | 5 | 7 | igen | 2026-12-17 |
| Megfelelő (`ft.U`) | Négy tendencia | B | mintafejezet | nincs | 124 | 755 | 1933 | 10 | 1798 | 7.9 | 15/15 | 3 | 4 | 1 | igen | 2026-12-17 |
| Kérdező (`ft.Q`) | Négy tendencia | B | mintafejezet | nincs | 132 | 727 | 1849 | 10 | 1718 | 7.9 | 15/15 | 3 | 4 | 1 | igen | 2026-12-17 |
| Kötelességtudó (`ft.O`) | Négy tendencia | B | mintafejezet | nincs | 120 | 878 | 1847 | 10 | 1735 | 7.2 | 15/15 | 3 | 5 | 4 | igen | 2026-12-17 |
| Lázadó (`ft.R`) | Négy tendencia | B | mintafejezet | nincs | 124 | 837 | 1607 | 9 | 1528 | 6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Tényfeltáró (`kolbe.ff`) | Cselekvési módok | B | mintafejezet | nincs | 123 | 942 | 1779 | 9 | 1666 | 8.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Rendszerező (`kolbe.ft`) | Cselekvési módok | B | mintafejezet | nincs | 192 | 851 | 1747 | 9 | 1631 | 8.5 | 15/15 | 4 | 4 | 3 | igen | 2026-12-17 |
| Gyorsindító (`kolbe.qs`) | Cselekvési módok | B | mintafejezet | nincs | 135 | 899 | 2133 | 11 | 2019 | 7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-17 |
| Megvalósító (`kolbe.im`) | Cselekvési módok | B | mintafejezet | nincs | 129 | 825 | 1953 | 10 | 1892 | 4.5 | 15/15 | 3 | 4 | 1 | igen | 2026-12-17 |
| MEQ-pontszám (`meq.total`) | MEQ | C | mintafejezet | nincs | 151 | 798 | 1845 | 10 | 1732 | 7.2 | 15/15 | 3 | 5 | 6 | igen | 2026-12-17 |
| IPS összpontszám (`ips.total`) | IPS | C | mintafejezet | nincs | 122 | 910 | 1886 | 10 | 1768 | 7.5 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| DERS-SF összpontszám (`ders.total`) | DERS-SF | A | mintafejezet | nincs | 167 | 1535 | 3802 | 20 | 3508 | 9.5 | 15/15 | 3 | 5 | 13 | igen | 2026-12-17 |
| Korlátozott stratégiák (`ders.strat`) | DERS-SF | A | mintafejezet | nincs | 202 | 1511 | 3530 | 18 | 3276 | 8.6 | 15/15 | 3 | 4 | 17 | igen | 2026-12-17 |
| Érzelmek el nem fogadása (`ders.nonacc`) | DERS-SF | A | mintafejezet | nincs | 196 | 1619 | 3968 | 20 | 3658 | 9.1 | 15/15 | 4 | 5 | 16 | igen | 2026-12-17 |
| Impulzuskontroll (`ders.impulse`) | DERS-SF | A | mintafejezet | nincs | 170 | 1617 | 3740 | 19 | 3457 | 8.6 | 15/15 | 3 | 4 | 20 | igen | 2026-12-17 |
| Célirányos működés (`ders.goals`) | DERS-SF | A | mintafejezet | nincs | 164 | 1306 | 3229 | 17 | 2969 | 9.3 | 15/15 | 3 | 4 | 16 | igen | 2026-12-17 |
| Érzelmi tudatosság hiánya (`ders.aware`) | DERS-SF | A | mintafejezet | nincs | 160 | 1841 | 3816 | 20 | 3543 | 8.4 | 15/15 | 3 | 4 | 19 | igen | 2026-12-17 |
| Érzelmi tisztánlátás hiánya (`ders.clarity`) | DERS-SF | A | mintafejezet | nincs | 173 | 1672 | 3470 | 18 | 3185 | 9.3 | 15/15 | 3 | 4 | 24 | igen | 2026-12-17 |
| Önegyüttérzés (átlag) (`scs.total`) | SCS-SF | A | mintafejezet | nincs | 174 | 1842 | 4182 | 21 | 3843 | 9.7 | 15/15 | 3 | 4 | 17 | igen | 2026-12-17 |
| Önkedvesség (`scs.SK`) | SCS-SF | A | mintafejezet | nincs | 167 | 1403 | 3651 | 19 | 3380 | 8.5 | 15/15 | 3 | 5 | 13 | igen | 2026-12-17 |
| Önítélkezés (nyers) (`scs.SJ`) | SCS-SF | A | mintafejezet | nincs | 160 | 1396 | 3693 | 19 | 3432 | 8.1 | 15/15 | 3 | 4 | 12 | igen | 2026-12-17 |
| Közös emberi tapasztalat (`scs.CH`) | SCS-SF | A | mintafejezet | nincs | 155 | 1672 | 3931 | 20 | 3601 | 9.8 | 15/15 | 3 | 4 | 12 | igen | 2026-12-17 |
| Elszigeteltség (nyers) (`scs.IS`) | SCS-SF | A | mintafejezet | nincs | 170 | 1663 | 3662 | 19 | 3412 | 8.4 | 15/15 | 3 | 4 | 14 | igen | 2026-12-17 |
| Tudatos jelenlét (`scs.MI`) | SCS-SF | A | mintafejezet | nincs | 215 | 1716 | 4083 | 21 | 3772 | 8.7 | 15/15 | 3 | 4 | 19 | igen | 2026-12-17 |
| Túlazonosulás (nyers) (`scs.OI`) | SCS-SF | A | mintafejezet | nincs | 175 | 1463 | 3788 | 19 | 3492 | 9 | 15/15 | 3 | 4 | 16 | igen | 2026-12-17 |
| Érzelmi evés (`tfeq.EE`) | TFEQ-R18 | B | mintafejezet | nincs | 123 | 918 | 1982 | 10 | 1836 | 8.5 | 15/15 | 3 | 4 | 11 | igen | 2026-12-17 |
| Kontrollálatlan evés (`tfeq.UE`) | TFEQ-R18 | B | mintafejezet | nincs | 123 | 870 | 1903 | 10 | 1767 | 8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Kognitív visszafogás (`tfeq.CR`) | TFEQ-R18 | B | mintafejezet | nincs | 129 | 942 | 2057 | 11 | 1912 | 7.9 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| A rész: jelzett tételek (`asrs.partA`) | ASRS v1.1 | C | mintafejezet | nincs | 101 | 853 | 1579 | 8 | 1506 | 6.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Figyelmetlenség (`asrs.inatt`) | ASRS v1.1 | B | mintafejezet | nincs | 130 | 940 | 1747 | 9 | 1627 | 8.6 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Hiperaktivitás / impulzivitás (`asrs.hyper`) | ASRS v1.1 | B | mintafejezet | nincs | 128 | 790 | 1678 | 9 | 1584 | 7.5 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| B rész: gyakori tünetek (`asrs.partB`) | ASRS v1.1 | C | mintafejezet | nincs | 92 | 598 | 1243 | 7 | 1156 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| PHQ-9 összpontszám (`phq9.total`) | PHQ-9 | C | mintafejezet | nincs | 125 | 1101 | 2224 | 12 | 2044 | 9.5 | 15/15 | 3 | 4 | 11 | igen | 2026-12-17 |
| GAD-7 összpontszám (`gad7.total`) | GAD-7 | C | mintafejezet | nincs | 116 | 683 | 1448 | 8 | 1351 | 9.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Önértékelés (RSES) (`rses.total`) | RSES | C | mintafejezet | nincs | 108 | 915 | 2151 | 11 | 1988 | 8.5 | 15/15 | 3 | 5 | 9 | igen | 2026-12-17 |
| Énhatékonyság (GSE) (`gse.total`) | GSE | C | mintafejezet | nincs | 114 | 839 | 1860 | 10 | 1746 | 7.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Ítélettől való félelem (BFNE-II) (`bfne.total`) | BFNE-II | C | mintafejezet | nincs | 104 | 724 | 1691 | 9 | 1604 | 6.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Gyakorlati önbizalom (átlag) (`obgy.total`) | Gyakorlati önbizalom | C | mintafejezet | nincs | 127 | 764 | 1814 | 10 | 1704 | 7.6 | 15/15 | 3 | 4 | 2 | igen | 2026-12-17 |
| Kiállás magamért (`obgy.KI`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 129 | 887 | 1942 | 10 | 1820 | 7.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Határok, nemet mondás (`obgy.HA`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 149 | 1068 | 2410 | 13 | 2254 | 8 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Kezdeményezés, kockázat (`obgy.KE`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 145 | 895 | 1844 | 10 | 1688 | 10.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Hibák, kudarc kezelése (`obgy.HI`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 145 | 828 | 1669 | 9 | 1524 | 9.8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Láthatóság, elismerés (`obgy.LA`) | Gyakorlati önbizalom | B | mintafejezet | nincs | 138 | 1005 | 1770 | 9 | 1656 | 8.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Jóllét (`pulse.who5`) | Havi állapotfelmérés | C | mintafejezet | nincs | 116 | 671 | 1216 | 7 | 1162 | 6.7 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Stressz (`pulse.pss4`) | Havi állapotfelmérés | C | mintafejezet | nincs | 91 | 550 | 1140 | 6 | 1099 | 5.7 | 15/15 | 3 | 4 | 2 | igen | 2026-12-17 |
| Kimerültség (`pulse.cbiP`) | Havi állapotfelmérés | C | mintafejezet | nincs | 129 | 716 | 1585 | 8 | 1448 | 9.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Magányosság (`pulse.ucla`) | Havi állapotfelmérés | C | mintafejezet | nincs | 109 | 635 | 1435 | 8 | 1350 | 8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Alvás (`pulse.sleep`) | Havi állapotfelmérés | C | mintafejezet | nincs | 111 | 550 | 1280 | 7 | 1246 | 4.7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Jóllét (WHO-5) (`who5.total`) | WHO-5 | C | mintafejezet | nincs | 104 | 821 | 1836 | 10 | 1750 | 7.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Észlelt stressz (PSS-10) (`pss.total`) | PSS-10 | C | mintafejezet | nincs | 80 | 684 | 1296 | 7 | 1197 | 9.7 | 15/15 | 3 | 5 | 7 | igen | 2026-12-17 |
| Tehetetlenség-érzés (`pss.H`) | PSS-10 | B | mintafejezet | nincs | 145 | 931 | 1698 | 9 | 1588 | 8.4 | 15/15 | 3 | 4 | 10 | igen | 2026-12-17 |
| Megküzdési bizalom hiánya (`pss.E`) | PSS-10 | B | mintafejezet | nincs | 136 | 859 | 1812 | 10 | 1723 | 6.7 | 15/15 | 3 | 4 | 10 | igen | 2026-12-17 |
| Személyes kiégés (`cbi.P`) | CBI | B | mintafejezet | nincs | 137 | 782 | 1984 | 10 | 1796 | 11.4 | 15/15 | 3 | 4 | 10 | igen | 2026-12-17 |
| Munkához kötött kiégés (`cbi.W`) | CBI | B | mintafejezet | nincs | 129 | 820 | 1763 | 9 | 1635 | 9.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Reziliencia (BRS) (`brs.total`) | BRS | B | mintafejezet | nincs | 131 | 1000 | 2076 | 11 | 1954 | 7.4 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Magányosság (UCLA-3) (`ucla.total`) | UCLA-3 | C | mintafejezet | nincs | 97 | 561 | 1199 | 6 | 1126 | 8.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Az értelem jelenléte (`mlq.P`) | MLQ | B | mintafejezet | nincs | 123 | 807 | 1861 | 10 | 1732 | 8.2 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Az értelem keresése (`mlq.S`) | MLQ | B | mintafejezet | nincs | 130 | 903 | 1810 | 10 | 1688 | 7.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Tudatos jelenlét (MAAS) (`maas.total`) | MAAS | B | mintafejezet | nincs | 146 | 993 | 1907 | 10 | 1788 | 7.1 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Alvásminőség (SCI) (`sci.total`) | SCI | C | mintafejezet | nincs | 93 | 681 | 1226 | 7 | 1163 | 7.3 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Nappali álmosság (Epworth) (`ess.total`) | Epworth | C | mintafejezet | nincs | 87 | 608 | 1062 | 6 | 999 | 8.2 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Testkép (BAS-2) (`bas.total`) | BAS-2 | C | mintafejezet | nincs | 115 | 654 | 1681 | 9 | 1562 | 8.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Munkahelyi bevonódás (UWES-9) (`uwes.total`) | UWES-9 | C | mintafejezet | nincs | 103 | 775 | 1674 | 9 | 1622 | 5.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Lendület (`uwes.VI`) | UWES-9 | B | mintafejezet | nincs | 133 | 992 | 2306 | 12 | 2127 | 9 | 15/15 | 4 | 4 | 6 | igen | 2026-12-17 |
| Elkötelezettség (`uwes.DE`) | UWES-9 | B | mintafejezet | nincs | 124 | 810 | 1999 | 10 | 1829 | 9.9 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Elmélyülés (`uwes.AB`) | UWES-9 | B | mintafejezet | nincs | 131 | 857 | 1873 | 10 | 1761 | 7 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Kitartás (Grit-S) (`grit.total`) | Grit-S | C | mintafejezet | nincs | 84 | 655 | 1509 | 8 | 1389 | 8.8 | 15/15 | 3 | 5 | 6 | igen | 2026-12-17 |
| Az érdeklődés állandósága (`grit.CI`) | Grit-S | B | mintafejezet | nincs | 124 | 835 | 1820 | 10 | 1669 | 9.4 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Erőfeszítés kitartása (`grit.PE`) | Grit-S | B | mintafejezet | nincs | 141 | 680 | 1603 | 9 | 1506 | 7.9 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Magas mérce (`saps.S`) | SAPS | B | mintafejezet | nincs | 127 | 1039 | 1869 | 10 | 1695 | 10.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Diszkrepancia (soha nem elég) (`saps.D`) | SAPS | B | mintafejezet | nincs | 134 | 914 | 1752 | 9 | 1592 | 10.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Énkép-tisztaság (SCCS) (`sccs.total`) | SCCS | C | mintafejezet | nincs | 89 | 785 | 1628 | 9 | 1562 | 5.7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Élettel való elégedettség (SWLS) (`swls.total`) | SWLS | C | mintafejezet | nincs | 83 | 738 | 1540 | 8 | 1444 | 7.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Optimizmus (LOT-R) (`lotr.total`) | LOT-R | C | mintafejezet | nincs | 137 | 876 | 2022 | 11 | 1906 | 7.4 | 15/15 | 3 | 5 | 4 | igen | 2026-12-17 |
| Hála (GQ-6) (`gq6.total`) | GQ-6 | C | mintafejezet | nincs | 127 | 1194 | 2432 | 13 | 2249 | 8.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Autonómia – kielégülés (`bpns.AS`) | BPNSFS | B | mintafejezet | nincs | 145 | 1036 | 2097 | 11 | 1933 | 9.3 | 15/15 | 3 | 4 | 3 | igen | 2026-12-17 |
| Autonómia – frusztráció (`bpns.AF`) | BPNSFS | B | mintafejezet | nincs | 126 | 948 | 1980 | 10 | 1844 | 8.3 | 15/15 | 3 | 5 | 5 | igen | 2026-12-17 |
| Kapcsolódás – kielégülés (`bpns.RS`) | BPNSFS | B | mintafejezet | nincs | 122 | 809 | 1834 | 10 | 1667 | 10.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Kapcsolódás – frusztráció (`bpns.RF`) | BPNSFS | B | mintafejezet | nincs | 132 | 823 | 1951 | 10 | 1784 | 10.2 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Kompetencia – kielégülés (`bpns.CS`) | BPNSFS | B | mintafejezet | nincs | 140 | 951 | 1687 | 9 | 1593 | 7.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Kompetencia – frusztráció (`bpns.CF`) | BPNSFS | B | mintafejezet | nincs | 121 | 740 | 1579 | 8 | 1471 | 8.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| AUDIT összpontszám (`audit.total`) | AUDIT | C | mintafejezet | nincs | 108 | 909 | 1815 | 10 | 1669 | 9.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Fogyasztás (`audit.C`) | AUDIT | B | mintafejezet | nincs | 148 | 911 | 1996 | 10 | 1892 | 6.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Kontroll elvesztése (`audit.D`) | AUDIT | B | mintafejezet | nincs | 138 | 908 | 2074 | 11 | 1947 | 7.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Következmények (`audit.H`) | AUDIT | B | mintafejezet | nincs | 152 | 1080 | 2380 | 12 | 2237 | 7.3 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Problémás telefonhasználat (SAS-SV) (`sas.total`) | SAS-SV | C | mintafejezet | nincs | 128 | 795 | 1768 | 9 | 1645 | 8.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Önkontroll (BSCS) (`bscs.total`) | BSCS | C | mintafejezet | nincs | 118 | 790 | 1814 | 10 | 1712 | 7.2 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Észrevevés (`maia2.noticing`) | MAIA-2 | B | mintafejezet | nincs | 125 | 772 | 1774 | 9 | 1669 | 7.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Nem-elterelődés (`maia2.not-distract`) | MAIA-2 | B | mintafejezet | nincs | 126 | 792 | 1750 | 9 | 1673 | 6.6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Nem-aggódás (`maia2.not-worry`) | MAIA-2 | B | mintafejezet | nincs | 130 | 851 | 1669 | 9 | 1562 | 8.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Figyelem-szabályozás (`maia2.attention`) | MAIA-2 | B | mintafejezet | nincs | 130 | 683 | 1543 | 8 | 1460 | 7.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Érzelmi tudatosság (`maia2.emotional-aware`) | MAIA-2 | B | mintafejezet | nincs | 141 | 867 | 1831 | 10 | 1745 | 6.2 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Önszabályozás (`maia2.self-reg`) | MAIA-2 | B | mintafejezet | nincs | 130 | 782 | 1472 | 8 | 1389 | 8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Test-hallgatás (`maia2.body-listen`) | MAIA-2 | B | mintafejezet | nincs | 138 | 839 | 1582 | 8 | 1493 | 8.1 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Bizalom (`maia2.trusting`) | MAIA-2 | B | mintafejezet | nincs | 134 | 836 | 1562 | 8 | 1421 | 10.3 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| SES — Szexuális izgalom (`sisses.ses`) | SIS/SES | B | mintafejezet | nincs | 123 | 983 | 2274 | 12 | 2112 | 7.7 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| SIS1 — Belső gátlás (`sisses.sis1`) | SIS/SES | B | mintafejezet | nincs | 120 | 963 | 2188 | 11 | 2067 | 6.1 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| SIS2 — Külső gátlás (`sisses.sis2`) | SIS/SES | B | mintafejezet | nincs | 129 | 852 | 1997 | 10 | 1906 | 5.7 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Szorongás (`kotodes.anx`) | Kötődési mélytérkép | A | mintafejezet | nincs | 208 | 1458 | 4490 | 23 | 4202 | 7.5 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Elkerülés (`kotodes.avo`) | Kötődési mélytérkép | A | mintafejezet | nincs | 185 | 1289 | 3864 | 20 | 3574 | 8.3 | 15/15 | 3 | 4 | 10 | igen | 2026-12-17 |
| Érzelmi Depriváció (`ysq.ed`) | YSQ-L | A | mintafejezet | nincs | 158 | 1217 | 3509 | 18 | 3252 | 8.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Elhagyatottság / Instabilitás (`ysq.ab`) | YSQ-L | A | mintafejezet | nincs | 167 | 1111 | 3363 | 17 | 3014 | 11.2 | 15/15 | 3 | 5 | 8 | igen | 2026-12-17 |
| Bizalmatlanság / Abúzus (`ysq.ma`) | YSQ-L | A | mintafejezet | nincs | 184 | 1138 | 3514 | 18 | 3175 | 10.4 | 15/15 | 3 | 4 | 7 | igen | 2026-12-17 |
| Társas Izoláció (`ysq.si`) | YSQ-L | A | mintafejezet | nincs | 154 | 1173 | 3623 | 19 | 3292 | 10.2 | 15/15 | 3 | 4 | 12 | igen | 2026-12-17 |
| Fogyatékosság / Szégyen (`ysq.ds`) | YSQ-L | A | mintafejezet | nincs | 152 | 1169 | 3381 | 17 | 3062 | 10.5 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Társas Nemkívánatosság (`ysq.su`) | YSQ-L | A | mintafejezet | nincs | 167 | 1134 | 3458 | 18 | 3202 | 8.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Teljesítmény Kudarc (`ysq.fa`) | YSQ-L | A | mintafejezet | nincs | 166 | 1051 | 3377 | 17 | 3079 | 9.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Funkcionális Függőség (`ysq.di`) | YSQ-L | A | mintafejezet | nincs | 155 | 1103 | 3539 | 18 | 3280 | 8 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Sérülékenység (`ysq.vh`) | YSQ-L | A | mintafejezet | nincs | 150 | 1321 | 3687 | 19 | 3411 | 8.5 | 15/15 | 3 | 5 | 5 | igen | 2026-12-17 |
| Behálózottság (`ysq.em`) | YSQ-L | A | mintafejezet | nincs | 189 | 1161 | 3444 | 18 | 3198 | 8.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Leigázottság (`ysq.sb`) | YSQ-L | A | mintafejezet | nincs | 165 | 1124 | 3529 | 18 | 3226 | 9.3 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Önfeláldozás (`ysq.ss`) | YSQ-L | A | mintafejezet | nincs | 176 | 1157 | 3337 | 17 | 3065 | 9 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Érzelmi Gátoltság (`ysq.ei`) | YSQ-L | A | mintafejezet | nincs | 155 | 1180 | 3491 | 18 | 3170 | 10.4 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Könyörtelen Mércék (`ysq.us`) | YSQ-L | A | mintafejezet | nincs | 158 | 1152 | 3431 | 18 | 3146 | 8.9 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Feljogosítottság (`ysq.et`) | YSQ-L | A | mintafejezet | nincs | 192 | 992 | 3368 | 17 | 3085 | 9.2 | 15/15 | 3 | 4 | 4 | igen | 2026-12-17 |
| Elégtelen Önkontroll (`ysq.is`) | YSQ-L | A | mintafejezet | nincs | 156 | 1153 | 3268 | 17 | 2971 | 9.8 | 15/15 | 3 | 4 | 6 | igen | 2026-12-17 |
| Elismerés Keresése (`ysq.as`) | YSQ-L | A | mintafejezet | nincs | 161 | 1149 | 3405 | 18 | 3088 | 10.2 | 15/15 | 3 | 4 | 5 | igen | 2026-12-17 |
| Negativizmus (`ysq.np`) | YSQ-L | A | mintafejezet | nincs | 184 | 1261 | 3663 | 19 | 3340 | 10 | 15/15 | 4 | 4 | 4 | igen | 2026-12-17 |
| Büntető Készenlét (`ysq.pu`) | YSQ-L | A | mintafejezet | nincs | 177 | 1029 | 3513 | 18 | 3186 | 10.3 | 15/15 | 4 | 4 | 5 | igen | 2026-12-17 |
| Észlelt társas támogatás (MSPSS) (`mspss.total`) | MSPSS | C | mintafejezet | nincs | 86 | 547 | 1115 | 6 | 1026 | 9.8 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Jelentős másik (`mspss.SO`) | MSPSS | B | mintafejezet | nincs | 132 | 725 | 1681 | 9 | 1542 | 9.3 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Család (`mspss.FA`) | MSPSS | B | mintafejezet | nincs | 143 | 746 | 1509 | 8 | 1399 | 9.3 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Barátok (`mspss.FR`) | MSPSS | B | mintafejezet | nincs | 140 | 736 | 1463 | 8 | 1404 | 6.1 | 15/15 | 3 | 4 | 8 | igen | 2026-12-17 |
| Párkapcsolati elégedettség (CSI-4) (`csi.total`) | CSI-4 | C | mintafejezet | nincs | 92 | 754 | 1361 | 7 | 1326 | 4.4 | 15/15 | 3 | 5 | 9 | igen | 2026-12-17 |
| Munka → család konfliktus (`wfc.WIF`) | WIF/FIW | B | mintafejezet | nincs | 125 | 747 | 1446 | 8 | 1339 | 8.7 | 15/15 | 4 | 4 | 11 | igen | 2026-12-17 |
| Család → munka konfliktus (`wfc.FIW`) | WIF/FIW | B | mintafejezet | nincs | 149 | 695 | 1707 | 9 | 1578 | 8.8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-17 |
| Aggódás (PSWQ) (`pswq.total`) | PSWQ | C | mintafejezet | nincs | 108 | 810 | 2043 | 11 | 1938 | 6.5 | 15/15 | 2 | 3 | 8 | igen | 2026-12-17 |
| Töprengés (brooding) (`rrs.brood`) | RRS-10 | B | mintafejezet | nincs | 129 | 826 | 1887 | 10 | 1839 | 4.1 | 15/15 | 2 | 4 | 9 | igen | 2026-12-17 |
| Reflektálás (reflection) (`rrs.reflect`) | RRS-10 | B | mintafejezet | nincs | 142 | 740 | 1779 | 9 | 1731 | 4.3 | 15/15 | 2 | 4 | 7 | igen | 2026-12-17 |
| Bizonytalanság-intolerancia (IUS-12) (`ius12.total`) | IUS-12 | C | mintafejezet | nincs | 127 | 781 | 1610 | 9 | 1542 | 6 | 15/15 | 2 | 3 | 8 | igen | 2026-12-17 |
| Prospektív szorongás (`ius12.pros`) | IUS-12 | C | mintafejezet | nincs | 104 | 578 | 1450 | 8 | 1367 | 6.4 | 15/15 | 2 | 3 | 7 | igen | 2026-12-17 |
| Inhibitoros szorongás (`ius12.inh`) | IUS-12 | C | mintafejezet | nincs | 103 | 531 | 1268 | 7 | 1207 | 6.1 | 15/15 | 2 | 4 | 6 | igen | 2026-12-17 |
| Kötődési szorongás (ECR-RS) (`ecrrs.anx`) | ECR-RS | B | mintafejezet | nincs | 234 | 1048 | 1966 | 10 | 1802 | 10 | 15/15 | 2 | 3 | 7 | igen | 2026-12-17 |
| Kötődési elkerülés (ECR-RS) (`ecrrs.avd`) | ECR-RS | B | mintafejezet | nincs | 143 | 870 | 1837 | 10 | 1693 | 9.5 | 15/15 | 2 | 4 | 7 | igen | 2026-12-17 |
