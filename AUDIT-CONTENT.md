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
| Szint-minimumot teljesítő skála | 74 / 248 (29.8%) |
| „Kész” státuszú fejezet | 0 |
| Mind a 15 szakaszt tartalmazó fejezet | 74 |
| Lektorált fejezet (belső vagy szakpszichológus) | 0 |
| Szószám összesen (egyedi bekezdésekkel) | 383 646 |
| Ebből nem közös szöveg | 225 874 |
| Közös szöveg aránya az egész oldalon | 41.8% |

| Szint | Skála | Minimumot teljesít | Átl. Röviden | Átl. Részletesen | Átl. Mélyebben | Átl. közös szöveg |
|---|---:|---:|---:|---:|---:|---:|
| A (min. 150 / 900 / 3000) | 55 | 55 | 173 | 1262 | 3287 | 8.4% |
| B (min. 120 / 500 / 1200) | 160 | 19 | 52 | 700 | 842 | 78.9% |
| C (min. 80 / 300 / –) | 33 | 0 | 47 | 611 | 653 | 62.4% |

## Források

Forrásjegyzék: 334 forrás, ebből ellenőrzött: 334. A forrásellenőrzés lefutott.

## Skálák

| Skála | Kérdőív | Szint | Státusz | Lektorálás | Röv. | Részl. | Mélyebb. | Olvasás (perc) | Egyedi szó | Közös % | Szakasz | Eset | Gyak. | Forrás | Min. | Frissítve |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Kötődési szorongás (`ecr.anx`) | ECR-R | A | mintafejezet | nincs | 195 | 1343 | 3069 | 16 | 2840 | 8.5 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Kötődési elkerülés (`ecr.avd`) | ECR-R | A | mintafejezet | nincs | 192 | 1395 | 3182 | 16 | 2975 | 8 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Sebezhető gyermek (`smi.vuln`) | SMI | A | mintafejezet | nincs | 169 | 1595 | 3178 | 16 | 2923 | 8.7 | 15/15 | 3 | 4 | 14 | igen | 2026-12-15 |
| Dühös gyermek (`smi.angry`) | SMI | A | mintafejezet | nincs | 158 | 1718 | 3369 | 17 | 3119 | 8.3 | 15/15 | 3 | 4 | 15 | igen | 2026-12-15 |
| Impulzív gyermek (`smi.impulsive`) | SMI | A | mintafejezet | nincs | 206 | 1426 | 3227 | 17 | 3034 | 6.9 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Boldog gyermek (`smi.happy`) | SMI | A | mintafejezet | nincs | 174 | 1481 | 3327 | 17 | 3167 | 5.6 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Alávető (`smi.compliant`) | SMI | A | mintafejezet | nincs | 163 | 1290 | 3403 | 18 | 3156 | 8 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Elszakadó védő (`smi.detached`) | SMI | A | mintafejezet | nincs | 202 | 1371 | 3258 | 17 | 2997 | 9.1 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Elterelő öncsillapító (`smi.soother`) | SMI | A | mintafejezet | nincs | 189 | 1834 | 3697 | 19 | 3428 | 8.2 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Túlkompenzáló önfelfújó (`smi.grandiose`) | SMI | A | mintafejezet | nincs | 178 | 1636 | 3641 | 19 | 3478 | 5.4 | 15/15 | 3 | 4 | 17 | igen | 2026-12-15 |
| Támadó (`smi.bully`) | SMI | A | mintafejezet | nincs | 183 | 1778 | 3500 | 18 | 3295 | 6.8 | 15/15 | 3 | 4 | 11 | igen | 2026-12-15 |
| Büntető szülő (`smi.punitive`) | SMI | A | mintafejezet | nincs | 204 | 1396 | 3491 | 18 | 3194 | 9.2 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Követelő szülő (`smi.demanding`) | SMI | A | mintafejezet | nincs | 163 | 1232 | 3173 | 16 | 2930 | 8.1 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Egészséges felnőtt (`smi.healthy`) | SMI | A | mintafejezet | nincs | 190 | 1529 | 3115 | 16 | 2859 | 9.4 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Bölcs felnőtt (`smi.wise`) | SMI | A | mintafejezet | nincs | 187 | 1498 | 3528 | 18 | 3333 | 6.4 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| TAS-20 összpontszám (`tas.total`) | TAS-20 | C | bevezető | nincs | 62 | 851 | 896 | 5 | 182 | 85 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Érzelmek azonosításának nehézsége (`tas.DIF`) | TAS-20 | B | bevezető | nincs | 57 | 835 | 876 | 5 | 162 | 86.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Érzelmek leírásának nehézsége (`tas.DDF`) | TAS-20 | B | bevezető | nincs | 51 | 805 | 849 | 5 | 139 | 88.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Kifelé irányuló gondolkodás (`tas.EOT`) | TAS-20 | B | bevezető | nincs | 57 | 833 | 879 | 5 | 162 | 86.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Erekciós Funkció (`iief.EF`) | IIEF-15 | B | bevezető | nincs | 57 | 838 | 881 | 5 | 175 | 85.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Orgazmusfunkció (`iief.OF`) | IIEF-15 | B | bevezető | nincs | 46 | 783 | 823 | 5 | 121 | 89.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szexuális Vágy (`iief.SD`) | IIEF-15 | B | bevezető | nincs | 48 | 787 | 827 | 5 | 119 | 89.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Közösülési Elégedettség (`iief.IS`) | IIEF-15 | B | bevezető | nincs | 45 | 782 | 824 | 5 | 114 | 89.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Általános Elégedettség (`iief.OS`) | IIEF-15 | B | bevezető | nincs | 51 | 793 | 833 | 5 | 120 | 89.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| PEDT összpontszám (`pedt.total`) | PEDT | C | bevezető | nincs | 50 | 776 | 818 | 5 | 686 | 39.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Partneri vágy (`sdi.D`) | SDI-2 | B | bevezető | nincs | 55 | 790 | 838 | 5 | 147 | 86.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szóló vágy (`sdi.S`) | SDI-2 | B | bevezető | nincs | 47 | 768 | 815 | 5 | 132 | 88 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| DES-II átlag (`des.total`) | DES-II | C | bevezető | nincs | 52 | 783 | 830 | 5 | 172 | 84.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Abszorpció (`des.ABS`) | DES-II | B | bevezető | nincs | 50 | 753 | 797 | 4 | 137 | 87.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Amnézia (`des.AMN`) | DES-II | B | bevezető | nincs | 48 | 748 | 793 | 4 | 141 | 87.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Depersonalizáció / Derealizáció (`des.DPD`) | DES-II | B | bevezető | nincs | 54 | 764 | 805 | 5 | 153 | 86.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szenvedélyes-Szerető (`ssss.PL`) | SSSS | B | bevezető | nincs | 49 | 748 | 788 | 4 | 162 | 84.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Erős-Független (`ssss.PI`) | SSSS | B | bevezető | nincs | 46 | 722 | 762 | 4 | 124 | 88.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Nyitott-Direkt (`ssss.OD`) | SSSS | B | bevezető | nincs | 43 | 722 | 763 | 4 | 129 | 87.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szexuális elégedettség (`nsss.total`) | NSSS | C | bevezető | nincs | 48 | 669 | 714 | 4 | 126 | 87.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Ego-fókuszú (`nsss.EGO`) | NSSS | B | bevezető | nincs | 44 | 660 | 701 | 4 | 120 | 87.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Partner- és aktivitásfókuszú (`nsss.PA`) | NSSS | B | bevezető | nincs | 46 | 660 | 703 | 4 | 125 | 87.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szexuális Tudatosság (`saq.SC`) | SAQ | B | bevezető | nincs | 49 | 686 | 729 | 4 | 130 | 87.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szexuális Monitorozás (`saq.SM`) | SAQ | B | bevezető | nincs | 44 | 683 | 726 | 4 | 120 | 88.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Vonzerő-Tudatosság (`saq.SA`) | SAQ | B | bevezető | nincs | 45 | 681 | 722 | 4 | 130 | 87.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szexuális Asszertivitás (`saq.AS`) | SAQ | B | bevezető | nincs | 46 | 688 | 727 | 4 | 126 | 87.6 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Elismerő szavak (`love.A`) | Szeretetnyelvek | B | bevezető | nincs | 38 | 707 | 750 | 4 | 138 | 86.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Minőségi idő (`love.B`) | Szeretetnyelvek | B | bevezető | nincs | 42 | 698 | 739 | 4 | 117 | 88.6 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Ajándék elfogadása (`love.C`) | Szeretetnyelvek | B | bevezető | nincs | 41 | 692 | 730 | 4 | 107 | 89.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szolgálat (`love.D`) | Szeretetnyelvek | B | bevezető | nincs | 45 | 712 | 757 | 4 | 138 | 86.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Fizikai érintés (`love.E`) | Szeretetnyelvek | B | bevezető | nincs | 46 | 707 | 752 | 4 | 130 | 87.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Sajnálat kifejezése (`apo.R`) | Bocsánatkérési nyelvek | B | bevezető | nincs | 44 | 681 | 727 | 4 | 122 | 87.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Felelősség vállalása (`apo.A`) | Bocsánatkérési nyelvek | B | bevezető | nincs | 41 | 679 | 720 | 4 | 121 | 88 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Jóvátétel (`apo.M`) | Bocsánatkérési nyelvek | B | bevezető | nincs | 38 | 667 | 707 | 4 | 109 | 89.1 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Őszinte megbánás (`apo.P`) | Bocsánatkérési nyelvek | B | bevezető | nincs | 34 | 660 | 697 | 4 | 104 | 89.5 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Bocsánat kérése (`apo.F`) | Bocsánatkérési nyelvek | B | bevezető | nincs | 44 | 676 | 714 | 4 | 115 | 88.6 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Biztonságérzet (`imago.n48`) | Imágó | B | bevezető | nincs | 34 | 753 | 789 | 4 | 69 | 93.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Feltétel nélküli szeretet (`imago.n49`) | Imágó | B | bevezető | nincs | 42 | 767 | 808 | 5 | 84 | 92.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Elfogadás (`imago.n50`) | Imágó | B | bevezető | nincs | 36 | 751 | 788 | 4 | 63 | 94.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Meghallgatás (`imago.n51`) | Imágó | B | bevezető | nincs | 36 | 757 | 797 | 4 | 76 | 93.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Autonómia (`imago.n52`) | Imágó | B | bevezető | nincs | 41 | 760 | 798 | 4 | 72 | 93.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Játékosság (`imago.n53`) | Imágó | B | bevezető | nincs | 35 | 758 | 797 | 4 | 73 | 93.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Érzelmi közelség (`imago.n54`) | Imágó | B | bevezető | nincs | 41 | 761 | 799 | 4 | 74 | 93.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Fizikai érintés (`imago.n55`) | Imágó | B | bevezető | nincs | 33 | 747 | 785 | 4 | 64 | 94.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Elismerés (`imago.n56`) | Imágó | B | bevezető | nincs | 35 | 752 | 789 | 4 | 66 | 94 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Vezetés (`imago.n57`) | Imágó | B | bevezető | nincs | 38 | 762 | 803 | 5 | 80 | 92.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Nyitottság (`bf.O`) | Big Five | A | mintafejezet | nincs | 155 | 912 | 3006 | 16 | 2765 | 8.9 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Lelkiismeretesség (`bf.C`) | Big Five | A | mintafejezet | nincs | 157 | 948 | 3076 | 16 | 2807 | 9.7 | 15/15 | 3 | 4 | 7 | igen | 2026-12-15 |
| Extraverzió (`bf.E`) | Big Five | A | mintafejezet | nincs | 163 | 946 | 3072 | 16 | 2832 | 8.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Barátságosság (`bf.A`) | Big Five | A | mintafejezet | nincs | 170 | 913 | 3072 | 16 | 2807 | 9.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Neuroticizmus (`bf.N`) | Big Five | A | mintafejezet | nincs | 172 | 913 | 3060 | 16 | 2823 | 9.1 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Kreativitás (`via.creativity`) | VIA-72 | B | bevezető | nincs | 38 | 667 | 701 | 4 | 99 | 89.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Kíváncsiság (`via.curiosity`) | VIA-72 | B | bevezető | nincs | 46 | 686 | 729 | 4 | 124 | 87.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Ítélőképesség (`via.judgment`) | VIA-72 | B | bevezető | nincs | 38 | 652 | 685 | 4 | 91 | 90.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Tanulás szeretete (`via.learning`) | VIA-72 | B | bevezető | nincs | 43 | 667 | 711 | 4 | 109 | 88.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Bölcsesség / perspektíva (`via.perspective`) | VIA-72 | B | bevezető | nincs | 48 | 679 | 722 | 4 | 115 | 88.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Bátorság (`via.bravery`) | VIA-72 | B | bevezető | nincs | 46 | 670 | 710 | 4 | 106 | 89.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Kitartás (`via.perseverance`) | VIA-72 | B | bevezető | nincs | 47 | 662 | 699 | 4 | 104 | 89.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Őszinteség (`via.honesty`) | VIA-72 | B | bevezető | nincs | 40 | 666 | 707 | 4 | 100 | 89.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Lelkesedés (`via.zest`) | VIA-72 | B | bevezető | nincs | 41 | 665 | 702 | 4 | 104 | 89.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szeretet (`via.love`) | VIA-72 | B | bevezető | nincs | 41 | 662 | 699 | 4 | 96 | 90 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Kedvesség (`via.kindness`) | VIA-72 | B | bevezető | nincs | 43 | 669 | 713 | 4 | 107 | 89.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szociális intelligencia (`via.social_iq`) | VIA-72 | B | bevezető | nincs | 41 | 658 | 695 | 4 | 95 | 90.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Csapatmunka (`via.teamwork`) | VIA-72 | B | bevezető | nincs | 45 | 659 | 697 | 4 | 99 | 89.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Igazságosság (`via.fairness`) | VIA-72 | B | bevezető | nincs | 47 | 668 | 708 | 4 | 101 | 89.6 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Vezetői készség (`via.leadership`) | VIA-72 | B | bevezető | nincs | 45 | 661 | 700 | 4 | 91 | 90.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Megbocsátás (`via.forgiveness`) | VIA-72 | B | bevezető | nincs | 52 | 692 | 736 | 4 | 130 | 86.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Alázat (`via.humility`) | VIA-72 | B | bevezető | nincs | 37 | 652 | 689 | 4 | 93 | 90.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Óvatosság (`via.prudence`) | VIA-72 | B | bevezető | nincs | 42 | 649 | 684 | 4 | 93 | 90.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Önszabályozás (`via.self_regulation`) | VIA-72 | B | bevezető | nincs | 41 | 667 | 706 | 4 | 114 | 88.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szépség értékelése (`via.beauty`) | VIA-72 | B | bevezető | nincs | 43 | 668 | 707 | 4 | 89 | 90.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Hála (`via.gratitude`) | VIA-72 | B | bevezető | nincs | 39 | 664 | 699 | 4 | 106 | 89.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Remény (`via.hope`) | VIA-72 | B | bevezető | nincs | 41 | 669 | 709 | 4 | 106 | 89.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Humor (`via.humor`) | VIA-72 | B | bevezető | nincs | 53 | 689 | 732 | 4 | 123 | 87.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Spiritualitás (`via.spirituality`) | VIA-72 | B | bevezető | nincs | 42 | 672 | 714 | 4 | 108 | 88.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Eros (szenvedélyes) (`las.eros`) | LAS-SF | B | bevezető | nincs | 41 | 714 | 752 | 4 | 144 | 86.7 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Ludus (játékos) (`las.ludus`) | LAS-SF | B | bevezető | nincs | 40 | 695 | 731 | 4 | 131 | 87.7 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Storge (baráti) (`las.storge`) | LAS-SF | B | bevezető | nincs | 35 | 679 | 716 | 4 | 108 | 89.7 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Pragma (gyakorlatias) (`las.pragma`) | LAS-SF | B | bevezető | nincs | 41 | 697 | 737 | 4 | 131 | 87.7 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Mania (birtokló) (`las.mania`) | LAS-SF | B | bevezető | nincs | 39 | 702 | 740 | 4 | 129 | 87.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Agape (önfeláldozó) (`las.agape`) | LAS-SF | B | bevezető | nincs | 39 | 692 | 732 | 4 | 128 | 87.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Versengő (`tki.comp`) | Konfliktusmódok | B | bevezető | nincs | 41 | 748 | 789 | 4 | 142 | 87.1 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Együttműködő (`tki.coll`) | Konfliktusmódok | B | bevezető | nincs | 38 | 731 | 770 | 4 | 131 | 87.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Kompromisszumkereső (`tki.compr`) | Konfliktusmódok | B | bevezető | nincs | 41 | 720 | 757 | 4 | 124 | 88.4 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Elkerülő (`tki.avoid`) | Konfliktusmódok | B | bevezető | nincs | 37 | 723 | 758 | 4 | 119 | 88.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Alkalmazkodó (`tki.acc`) | Konfliktusmódok | B | bevezető | nincs | 42 | 735 | 774 | 4 | 134 | 87.6 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Önérvényesítés-index (`tki.assert`) | Konfliktusmódok | B | bevezető | nincs | 45 | 691 | 732 | 4 | 81 | 92.2 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Együttműködés-index (`tki.coop`) | Konfliktusmódok | B | bevezető | nincs | 38 | 679 | 719 | 4 | 74 | 92.8 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Alapok átlaga (`gott.strength`) | Gottman-térkép | B | bevezető | nincs | 43 | 716 | 758 | 4 | 116 | 89.2 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Négy lovas átlaga (`gott.risk`) | Gottman-térkép | B | bevezető | nincs | 41 | 717 | 756 | 4 | 118 | 89 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Szeretet-térkép (`gott.maps`) | Gottman-térkép | B | bevezető | nincs | 41 | 722 | 764 | 4 | 118 | 89.1 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Megbecsülés és csodálat (`gott.fond`) | Gottman-térkép | B | bevezető | nincs | 38 | 705 | 739 | 4 | 99 | 90.7 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Egymás felé fordulás (`gott.turn`) | Gottman-térkép | B | bevezető | nincs | 41 | 723 | 760 | 4 | 120 | 88.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Javítási kísérletek (`gott.repair`) | Gottman-térkép | B | bevezető | nincs | 36 | 707 | 747 | 4 | 108 | 89.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Kritika (`gott.crit`) | Gottman-térkép | B | bevezető | nincs | 41 | 713 | 752 | 4 | 112 | 89.6 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Megvetés (`gott.cont`) | Gottman-térkép | B | bevezető | nincs | 35 | 705 | 743 | 4 | 103 | 90.3 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Védekezés (`gott.def`) | Gottman-térkép | B | bevezető | nincs | 42 | 705 | 743 | 4 | 105 | 90.2 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Falazás (`gott.stone`) | Gottman-térkép | B | bevezető | nincs | 42 | 708 | 748 | 4 | 107 | 89.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Felfedező (`fti.exp`) | Fisher-temperamentum | B | bevezető | nincs | 35 | 644 | 678 | 4 | 107 | 88.9 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Építő (`fti.bld`) | Fisher-temperamentum | B | bevezető | nincs | 37 | 657 | 695 | 4 | 125 | 87.3 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Irányító (`fti.dir`) | Fisher-temperamentum | B | bevezető | nincs | 40 | 660 | 697 | 4 | 125 | 87.3 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Közvetítő (`fti.neg`) | Fisher-temperamentum | B | bevezető | nincs | 36 | 665 | 702 | 4 | 132 | 86.7 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Önirányítás (`pvq.SD`) | PVQ-21 | B | bevezető | nincs | 37 | 711 | 745 | 4 | 105 | 90.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Stimuláció (`pvq.ST`) | PVQ-21 | B | bevezető | nincs | 39 | 704 | 740 | 4 | 99 | 90.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Hedonizmus (`pvq.HE`) | PVQ-21 | B | bevezető | nincs | 40 | 717 | 757 | 4 | 114 | 89.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Teljesítmény (`pvq.AC`) | PVQ-21 | B | bevezető | nincs | 41 | 708 | 746 | 4 | 101 | 90.6 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Hatalom (`pvq.PO`) | PVQ-21 | B | bevezető | nincs | 39 | 698 | 733 | 4 | 90 | 91.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Biztonság (`pvq.SE`) | PVQ-21 | B | bevezető | nincs | 37 | 701 | 735 | 4 | 95 | 91.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Konformitás (`pvq.CO`) | PVQ-21 | B | bevezető | nincs | 38 | 711 | 750 | 4 | 102 | 90.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Hagyomány (`pvq.TR`) | PVQ-21 | B | bevezető | nincs | 38 | 702 | 739 | 4 | 94 | 91.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Jóindulat (`pvq.BE`) | PVQ-21 | B | bevezető | nincs | 37 | 704 | 741 | 4 | 98 | 90.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Univerzalizmus (`pvq.UN`) | PVQ-21 | B | bevezető | nincs | 39 | 714 | 751 | 4 | 105 | 90.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Nyitottság a változásra (`pvq.ho_OC`) | PVQ-21 | B | bevezető | nincs | 38 | 658 | 694 | 4 | 63 | 93.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Önérvényesítés (`pvq.ho_SE`) | PVQ-21 | B | bevezető | nincs | 41 | 670 | 709 | 4 | 75 | 92.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Megőrzés (`pvq.ho_CO`) | PVQ-21 | B | bevezető | nincs | 34 | 662 | 699 | 4 | 70 | 93.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Önmeghaladás (`pvq.ho_ST`) | PVQ-21 | B | bevezető | nincs | 38 | 672 | 712 | 4 | 83 | 92 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Megfelelő (`ft.U`) | Négy tendencia | B | bevezető | nincs | 39 | 685 | 725 | 4 | 100 | 90.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Kérdező (`ft.Q`) | Négy tendencia | B | bevezető | nincs | 37 | 683 | 721 | 4 | 99 | 90.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Kötelességtudó (`ft.O`) | Négy tendencia | B | bevezető | nincs | 36 | 678 | 718 | 4 | 95 | 90.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Lázadó (`ft.R`) | Négy tendencia | B | bevezető | nincs | 38 | 680 | 717 | 4 | 95 | 90.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Tényfeltáró (`kolbe.ff`) | Cselekvési módok | B | bevezető | nincs | 37 | 692 | 726 | 4 | 123 | 88.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Rendszerező (`kolbe.ft`) | Cselekvési módok | B | bevezető | nincs | 40 | 697 | 735 | 4 | 131 | 87.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Gyorsindító (`kolbe.qs`) | Cselekvési módok | B | bevezető | nincs | 38 | 694 | 729 | 4 | 124 | 88.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Megvalósító (`kolbe.im`) | Cselekvési módok | B | bevezető | nincs | 37 | 680 | 720 | 4 | 109 | 89.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| MEQ-pontszám (`meq.total`) | MEQ | C | bevezető | nincs | 44 | 708 | 750 | 4 | 622 | 39.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| IPS összpontszám (`ips.total`) | IPS | C | bevezető | nincs | 47 | 728 | 766 | 4 | 628 | 40.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| DERS-SF összpontszám (`ders.total`) | DERS-SF | A | mintafejezet | nincs | 158 | 1342 | 3301 | 17 | 3032 | 10.1 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Korlátozott stratégiák (`ders.strat`) | DERS-SF | A | mintafejezet | nincs | 202 | 1372 | 3311 | 17 | 3049 | 9.2 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmek el nem fogadása (`ders.nonacc`) | DERS-SF | A | mintafejezet | nincs | 196 | 1489 | 3590 | 18 | 3263 | 10.4 | 15/15 | 3 | 4 | 15 | igen | 2026-12-15 |
| Impulzuskontroll (`ders.impulse`) | DERS-SF | A | mintafejezet | nincs | 170 | 1457 | 3491 | 18 | 3213 | 8.9 | 15/15 | 3 | 4 | 20 | igen | 2026-12-15 |
| Célirányos működés (`ders.goals`) | DERS-SF | A | mintafejezet | nincs | 164 | 1341 | 3146 | 16 | 2895 | 8.8 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmi tudatosság hiánya (`ders.aware`) | DERS-SF | A | mintafejezet | nincs | 160 | 1809 | 3632 | 19 | 3359 | 8.6 | 15/15 | 3 | 4 | 18 | igen | 2026-12-15 |
| Érzelmi tisztánlátás hiánya (`ders.clarity`) | DERS-SF | A | mintafejezet | nincs | 171 | 1572 | 3294 | 17 | 3062 | 8 | 15/15 | 3 | 4 | 24 | igen | 2026-12-15 |
| Önegyüttérzés (átlag) (`scs.total`) | SCS-SF | A | mintafejezet | nincs | 174 | 1727 | 3927 | 20 | 3686 | 7.7 | 15/15 | 3 | 4 | 16 | igen | 2026-12-14 |
| Önkedvesség (`scs.SK`) | SCS-SF | A | mintafejezet | nincs | 172 | 1426 | 3609 | 19 | 3338 | 8.6 | 15/15 | 3 | 4 | 13 | igen | 2026-12-15 |
| Önítélkezés (nyers) (`scs.SJ`) | SCS-SF | A | mintafejezet | nincs | 156 | 1381 | 3490 | 18 | 3300 | 6.4 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Közös emberi tapasztalat (`scs.CH`) | SCS-SF | A | mintafejezet | nincs | 160 | 1632 | 3746 | 19 | 3439 | 9.5 | 15/15 | 3 | 4 | 12 | igen | 2026-12-15 |
| Elszigeteltség (nyers) (`scs.IS`) | SCS-SF | A | mintafejezet | nincs | 170 | 1503 | 3421 | 18 | 3220 | 7.3 | 15/15 | 3 | 4 | 14 | igen | 2026-12-15 |
| Tudatos jelenlét (`scs.MI`) | SCS-SF | A | mintafejezet | nincs | 215 | 1627 | 3817 | 20 | 3589 | 7 | 15/15 | 3 | 4 | 18 | igen | 2026-12-15 |
| Túlazonosulás (nyers) (`scs.OI`) | SCS-SF | A | mintafejezet | nincs | 173 | 1440 | 3563 | 18 | 3369 | 6.4 | 15/15 | 3 | 4 | 16 | igen | 2026-12-15 |
| Érzelmi evés (`tfeq.EE`) | TFEQ-R18 | B | mintafejezet | nincs | 123 | 839 | 1791 | 9 | 1707 | 6 | 15/15 | 3 | 4 | 10 | igen | 2026-12-14 |
| Kontrollálatlan evés (`tfeq.UE`) | TFEQ-R18 | B | mintafejezet | nincs | 125 | 832 | 1798 | 9 | 1682 | 7.2 | 15/15 | 3 | 4 | 9 | igen | 2026-12-14 |
| Kognitív visszafogás (`tfeq.CR`) | TFEQ-R18 | B | mintafejezet | nincs | 129 | 823 | 1787 | 9 | 1687 | 6.5 | 15/15 | 3 | 4 | 9 | igen | 2026-12-14 |
| A rész: jelzett tételek (`asrs.partA`) | ASRS v1.1 | C | bevezető | nincs | 46 | 760 | 796 | 4 | 115 | 89.5 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Figyelmetlenség (`asrs.inatt`) | ASRS v1.1 | B | mintafejezet | nincs | 130 | 757 | 1525 | 8 | 1459 | 6 | 15/15 | 3 | 4 | 9 | igen | 2026-12-14 |
| Hiperaktivitás / impulzivitás (`asrs.hyper`) | ASRS v1.1 | B | mintafejezet | nincs | 128 | 700 | 1394 | 7 | 1303 | 8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-14 |
| B rész: gyakori tünetek (`asrs.partB`) | ASRS v1.1 | C | bevezető | nincs | 50 | 764 | 801 | 5 | 117 | 89.4 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| PHQ-9 összpontszám (`phq9.total`) | PHQ-9 | C | bevezető | nincs | 53 | 710 | 754 | 4 | 583 | 43.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| GAD-7 összpontszám (`gad7.total`) | GAD-7 | C | bevezető | nincs | 50 | 645 | 689 | 4 | 481 | 49.6 | 0/15 | 0 | 6 | 1 | nem | 2026-12-14 |
| Önértékelés (RSES) (`rses.total`) | RSES | C | bevezető | nincs | 54 | 650 | 693 | 4 | 511 | 47.6 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Énhatékonyság (GSE) (`gse.total`) | GSE | C | bevezető | nincs | 48 | 605 | 647 | 4 | 514 | 46.1 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Ítélettől való félelem (BFNE-II) (`bfne.total`) | BFNE-II | C | bevezető | nincs | 51 | 607 | 650 | 4 | 480 | 46.9 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Gyakorlati önbizalom (átlag) (`obgy.total`) | Gyakorlati önbizalom | C | bevezető | nincs | 48 | 579 | 621 | 4 | 126 | 86.2 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Kiállás magamért (`obgy.KI`) | Gyakorlati önbizalom | B | bevezető | nincs | 37 | 543 | 578 | 3 | 92 | 89.5 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Határok, nemet mondás (`obgy.HA`) | Gyakorlati önbizalom | B | bevezető | nincs | 44 | 555 | 592 | 3 | 100 | 88.7 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Kezdeményezés, kockázat (`obgy.KE`) | Gyakorlati önbizalom | B | bevezető | nincs | 38 | 546 | 584 | 3 | 90 | 89.7 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Hibák, kudarc kezelése (`obgy.HI`) | Gyakorlati önbizalom | B | bevezető | nincs | 43 | 560 | 599 | 3 | 105 | 88.2 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Láthatóság, elismerés (`obgy.LA`) | Gyakorlati önbizalom | B | bevezető | nincs | 41 | 561 | 600 | 3 | 97 | 89.1 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Jóllét (`pulse.who5`) | Havi állapotfelmérés | C | bevezető | nincs | 46 | 552 | 593 | 3 | 87 | 90 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Stressz (`pulse.pss4`) | Havi állapotfelmérés | C | bevezető | nincs | 39 | 539 | 580 | 3 | 87 | 89.9 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Kimerültség (`pulse.cbiP`) | Havi állapotfelmérés | C | bevezető | nincs | 43 | 539 | 579 | 3 | 82 | 90.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Magányosság (`pulse.ucla`) | Havi állapotfelmérés | C | bevezető | nincs | 38 | 530 | 567 | 3 | 75 | 91.2 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Alvás (`pulse.sleep`) | Havi állapotfelmérés | C | bevezető | nincs | 36 | 527 | 565 | 3 | 73 | 91.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Jóllét (WHO-5) (`who5.total`) | WHO-5 | C | bevezető | nincs | 49 | 622 | 664 | 4 | 489 | 47 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Észlelt stressz (PSS-10) (`pss.total`) | PSS-10 | C | bevezető | nincs | 43 | 601 | 643 | 4 | 489 | 45.8 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Tehetetlenség-érzés (`pss.H`) | PSS-10 | B | mintafejezet | nincs | 136 | 794 | 1469 | 8 | 1397 | 6.6 | 15/15 | 3 | 4 | 10 | igen | 2026-12-14 |
| Megküzdési bizalom hiánya (`pss.E`) | PSS-10 | B | mintafejezet | nincs | 136 | 753 | 1462 | 8 | 1423 | 4 | 15/15 | 3 | 4 | 10 | igen | 2026-12-14 |
| Személyes kiégés (`cbi.P`) | CBI | B | mintafejezet | nincs | 128 | 724 | 1659 | 9 | 1598 | 5.5 | 15/15 | 3 | 4 | 9 | igen | 2026-12-14 |
| Munkához kötött kiégés (`cbi.W`) | CBI | B | bevezető | nincs | 47 | 596 | 636 | 4 | 491 | 46 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Reziliencia (BRS) (`brs.total`) | BRS | B | mintafejezet | nincs | 126 | 835 | 1816 | 10 | 1732 | 6.2 | 15/15 | 3 | 4 | 9 | igen | 2026-12-14 |
| Magányosság (UCLA-3) (`ucla.total`) | UCLA-3 | C | bevezető | nincs | 46 | 562 | 608 | 4 | 425 | 52.2 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Az értelem jelenléte (`mlq.P`) | MLQ | B | mintafejezet | nincs | 123 | 848 | 1697 | 9 | 1615 | 6 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Az értelem keresése (`mlq.S`) | MLQ | B | mintafejezet | nincs | 130 | 758 | 1560 | 8 | 1476 | 6.5 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Tudatos jelenlét (MAAS) (`maas.total`) | MAAS | B | mintafejezet | nincs | 146 | 837 | 1630 | 9 | 1559 | 5.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Alvásminőség (SCI) (`sci.total`) | SCI | C | bevezető | nincs | 50 | 618 | 665 | 4 | 533 | 43 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Nappali álmosság (Epworth) (`ess.total`) | Epworth | C | bevezető | nincs | 46 | 533 | 575 | 3 | 424 | 49.1 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Testkép (BAS-2) (`bas.total`) | BAS-2 | C | bevezető | nincs | 49 | 570 | 618 | 4 | 463 | 49 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Munkahelyi bevonódás (UWES-9) (`uwes.total`) | UWES-9 | C | bevezető | nincs | 45 | 548 | 587 | 3 | 433 | 50.2 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Lendület (`uwes.VI`) | UWES-9 | B | mintafejezet | nincs | 133 | 836 | 1953 | 10 | 1838 | 6.9 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Elkötelezettség (`uwes.DE`) | UWES-9 | B | mintafejezet | nincs | 122 | 799 | 1864 | 10 | 1769 | 6.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Elmélyülés (`uwes.AB`) | UWES-9 | B | mintafejezet | nincs | 126 | 739 | 1754 | 9 | 1664 | 6 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Kitartás (Grit-S) (`grit.total`) | Grit-S | C | bevezető | nincs | 48 | 568 | 609 | 4 | 448 | 50.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Az érdeklődés állandósága (`grit.CI`) | Grit-S | B | mintafejezet | nincs | 124 | 750 | 1585 | 8 | 1516 | 5.7 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Erőfeszítés kitartása (`grit.PE`) | Grit-S | B | mintafejezet | nincs | 142 | 706 | 1437 | 8 | 1384 | 5.3 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Magas mérce (`saps.S`) | SAPS | B | bevezető | nincs | 45 | 553 | 595 | 3 | 103 | 88.6 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Diszkrepancia (soha nem elég) (`saps.D`) | SAPS | B | bevezető | nincs | 48 | 551 | 593 | 3 | 101 | 88.8 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Élettel való elégedettség (SWLS) (`swls.total`) | SWLS | C | bevezető | nincs | 46 | 525 | 567 | 3 | 417 | 49.5 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Optimizmus (LOT-R) (`lotr.total`) | LOT-R | C | bevezető | nincs | 47 | 503 | 545 | 3 | 390 | 52.7 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Hála (GQ-6) (`gq6.total`) | GQ-6 | C | bevezető | nincs | 46 | 480 | 525 | 3 | 386 | 50.9 | 0/15 | 0 | 4 | 2 | nem | 2026-12-14 |
| Autonómia – kielégülés (`bpns.AS`) | BPNSFS | B | bevezető | nincs | 38 | 505 | 546 | 3 | 80 | 90.5 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Autonómia – frusztráció (`bpns.AF`) | BPNSFS | B | bevezető | nincs | 37 | 498 | 536 | 3 | 74 | 91.1 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Kapcsolódás – kielégülés (`bpns.RS`) | BPNSFS | B | bevezető | nincs | 38 | 496 | 531 | 3 | 60 | 92.8 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Kapcsolódás – frusztráció (`bpns.RF`) | BPNSFS | B | bevezető | nincs | 38 | 505 | 540 | 3 | 73 | 91.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Kompetencia – kielégülés (`bpns.CS`) | BPNSFS | B | bevezető | nincs | 38 | 502 | 540 | 3 | 81 | 90.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Kompetencia – frusztráció (`bpns.CF`) | BPNSFS | B | bevezető | nincs | 40 | 503 | 540 | 3 | 81 | 90.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| AUDIT összpontszám (`audit.total`) | AUDIT | C | bevezető | nincs | 46 | 532 | 572 | 3 | 101 | 88 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Fogyasztás (`audit.C`) | AUDIT | B | bevezető | nincs | 44 | 523 | 563 | 3 | 96 | 88.6 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Kontroll elvesztése (`audit.D`) | AUDIT | B | bevezető | nincs | 47 | 534 | 576 | 3 | 107 | 87.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Következmények (`audit.H`) | AUDIT | B | bevezető | nincs | 45 | 524 | 563 | 3 | 96 | 88.6 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Problémás telefonhasználat (SAS-SV) (`sas.total`) | SAS-SV | C | bevezető | nincs | 40 | 507 | 551 | 3 | 426 | 49.9 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Önkontroll (BSCS) (`bscs.total`) | BSCS | C | bevezető | nincs | 42 | 479 | 519 | 3 | 366 | 54.4 | 0/15 | 0 | 5 | 2 | nem | 2026-12-14 |
| Észrevevés (`maia2.noticing`) | MAIA-2 | B | bevezető | nincs | 38 | 731 | 774 | 4 | 117 | 89.1 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Nem-elterelődés (`maia2.not-distract`) | MAIA-2 | B | bevezető | nincs | 46 | 756 | 801 | 5 | 151 | 86.3 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Nem-aggódás (`maia2.not-worry`) | MAIA-2 | B | bevezető | nincs | 47 | 741 | 783 | 4 | 128 | 88.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Figyelem-szabályozás (`maia2.attention`) | MAIA-2 | B | bevezető | nincs | 42 | 730 | 773 | 4 | 127 | 88.2 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Érzelmi tudatosság (`maia2.emotional-aware`) | MAIA-2 | B | bevezető | nincs | 48 | 745 | 791 | 4 | 131 | 87.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Önszabályozás (`maia2.self-reg`) | MAIA-2 | B | bevezető | nincs | 39 | 731 | 774 | 4 | 120 | 88.9 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Test-hallgatás (`maia2.body-listen`) | MAIA-2 | B | bevezető | nincs | 43 | 731 | 772 | 4 | 120 | 88.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Bizalom (`maia2.trusting`) | MAIA-2 | B | bevezető | nincs | 45 | 747 | 791 | 4 | 133 | 87.8 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| SES — Szexuális izgalom (`sisses.ses`) | SIS/SES | B | mintafejezet | nincs | 123 | 899 | 2045 | 11 | 1955 | 5 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| SIS1 — Belső gátlás (`sisses.sis1`) | SIS/SES | B | mintafejezet | nincs | 120 | 887 | 1986 | 10 | 1896 | 5.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| SIS2 — Külső gátlás (`sisses.sis2`) | SIS/SES | B | bevezető | nincs | 40 | 735 | 775 | 4 | 631 | 41.7 | 0/15 | 0 | 6 | 2 | nem | 2026-12-14 |
| Szorongás (`kotodes.anx`) | Kötődési mélytérkép | A | mintafejezet | nincs | 207 | 1449 | 4305 | 22 | 3994 | 8.2 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Elkerülés (`kotodes.avo`) | Kötődési mélytérkép | A | mintafejezet | nincs | 185 | 1247 | 3602 | 19 | 3344 | 8 | 15/15 | 3 | 4 | 10 | igen | 2026-12-15 |
| Érzelmi Depriváció (`ysq.ed`) | YSQ-L | A | mintafejezet | nincs | 158 | 1069 | 3179 | 16 | 2975 | 7.2 | 15/15 | 3 | 4 | 8 | igen | 2026-12-14 |
| Elhagyatottság / Instabilitás (`ysq.ab`) | YSQ-L | A | mintafejezet | nincs | 169 | 1046 | 3020 | 16 | 2746 | 9.7 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Bizalmatlanság / Abúzus (`ysq.ma`) | YSQ-L | A | mintafejezet | nincs | 153 | 979 | 3057 | 16 | 2792 | 9.3 | 15/15 | 3 | 4 | 8 | igen | 2026-12-15 |
| Társas Izoláció (`ysq.si`) | YSQ-L | A | mintafejezet | nincs | 156 | 1011 | 3019 | 16 | 2760 | 9.2 | 15/15 | 3 | 4 | 10 | igen | 2026-12-14 |
| Fogyatékosság / Szégyen (`ysq.ds`) | YSQ-L | A | mintafejezet | nincs | 152 | 1031 | 3003 | 16 | 2732 | 9.8 | 15/15 | 3 | 4 | 9 | igen | 2026-12-15 |
| Társas Nemkívánatosság (`ysq.su`) | YSQ-L | A | mintafejezet | nincs | 167 | 937 | 3156 | 16 | 2914 | 8.3 | 15/15 | 3 | 4 | 7 | igen | 2026-12-14 |
| Teljesítmény Kudarc (`ysq.fa`) | YSQ-L | A | mintafejezet | nincs | 163 | 980 | 3016 | 16 | 2760 | 8.9 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Funkcionális Függőség (`ysq.di`) | YSQ-L | A | mintafejezet | nincs | 155 | 939 | 3016 | 16 | 2830 | 6.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-14 |
| Sérülékenység (`ysq.vh`) | YSQ-L | A | mintafejezet | nincs | 150 | 978 | 3128 | 16 | 2890 | 8.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Behálózottság (`ysq.em`) | YSQ-L | A | mintafejezet | nincs | 174 | 950 | 3043 | 16 | 2826 | 7.6 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Leigázottság (`ysq.sb`) | YSQ-L | A | mintafejezet | nincs | 156 | 978 | 3107 | 16 | 2824 | 9.7 | 15/15 | 3 | 4 | 6 | igen | 2026-12-15 |
| Önfeláldozás (`ysq.ss`) | YSQ-L | A | mintafejezet | nincs | 175 | 979 | 3071 | 16 | 2802 | 9.1 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Érzelmi Gátoltság (`ysq.ei`) | YSQ-L | A | mintafejezet | nincs | 155 | 916 | 3001 | 16 | 2752 | 9.1 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Könyörtelen Mércék (`ysq.us`) | YSQ-L | A | mintafejezet | nincs | 161 | 981 | 3044 | 16 | 2797 | 8.8 | 15/15 | 3 | 4 | 5 | igen | 2026-12-15 |
| Feljogosítottság (`ysq.et`) | YSQ-L | A | mintafejezet | nincs | 192 | 944 | 3000 | 15 | 2793 | 7.5 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Elégtelen Önkontroll (`ysq.is`) | YSQ-L | A | mintafejezet | nincs | 156 | 916 | 3005 | 16 | 2777 | 8.4 | 15/15 | 3 | 4 | 6 | igen | 2026-12-14 |
| Elismerés Keresése (`ysq.as`) | YSQ-L | A | mintafejezet | nincs | 164 | 954 | 3067 | 16 | 2804 | 9.3 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
| Negativizmus (`ysq.np`) | YSQ-L | A | mintafejezet | nincs | 175 | 964 | 3057 | 16 | 2786 | 9.6 | 15/15 | 3 | 4 | 4 | igen | 2026-12-15 |
| Büntető Készenlét (`ysq.pu`) | YSQ-L | A | mintafejezet | nincs | 177 | 915 | 3099 | 16 | 2864 | 8.5 | 15/15 | 3 | 4 | 5 | igen | 2026-12-14 |
