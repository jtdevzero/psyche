# PSYCHE – mi marad a teljességhez (terv és ötletek)

Állapot a 10.17-es ágon (szkriptkimenetből: `audit/content.json`, `audit/sources.json`):
248/248 skálához van fejezet, 674 forrás (mind PubMed-egyeztetett), 0 „kész” fejezet, 0 szakmailag átnézett fejezet.
Ez a dokumentum javaslat; ami emberi lépést igényel, külön jelölöm (👤).

## 1. Tartalmi teljesség (első prioritás)
| # | Mi hiányzik | Állapot | Mit tudok én | Mi kell hozzá |
|---|---|---|---|---|
| 1 | „Kész” státusz | 0/248 | a kapu feltételei (15 szakasz, <10% közös szöveg, ellenőrzött forrás) szkriptből ellenőrizhetők | 👤 a „kész” jelölést érdemes szakmai átnézéshez kötni |
| 2 | Szakmai átnézés | 0/248 | átnézési lista, kényes fejezetek előre (DES, PHQ-9, AUDIT, szexuális témák, Gottman-erőszakjelzések) | 👤 pszichológus |
| 3 | A-szintű mélység | 55 A, 160 B, 33 C | a legfontosabb B fejezetek A-szintre (3000+ szó): Big Five alskálák, kötődés, VIA-erősségek | idő, forrás |
| 4 | Pontozás és határértékek | helyi konvenciók jelölve | az eredeti közleményekhez kötés, ahol PubMedben elérhető | 👤 a teljes szövegű cikkek, ahol nincs absztrakt |
| 5 | Magyar validáció | egyik új skálánál sincs ismert | a „nem találtam” jelzés egységesítése, keresés magyar adatbázisban (PubMed-en kívül) | 👤 magyar szakirodalom (MTMT, Magyar Pszichológiai Szemle) |
| 6 | Tudástár | 401 szócikk | hiányzó fogalmak, „mi nem” oldalak, kapcsolatok térképe | – |
| 7 | Nyelvi minőség | 174 új fejezet írta ügynök | független nyelvi átnézés, ismétlődő nyitások, tegező hang | 👤 anyanyelvi olvasó a mintavételhez |
| 8 | Források frissessége | 674, ellenőrzés: 2026-12-15 | havi automatikus újraellenőrzés, hivatkozás-ellenőrzés | – |

## 2. Termék: ami a használatot teljessé teszi
1. **Útvonalak** („hol kezdjem”): 6 téma, mindegyikhez 3–5 kérdőív és fejezet sorrendben.
2. **Programok**: 7/14/30 napos mini-kúrák egy skála köré (például „Elhagyatottság: 14 nap”), napi egy gyakorlat, napló-kérdéssel.
3. **Napi 10 másodperces check-in** (hangulat, alvás, energia), és ennek vetítése az idősorokra.
4. **Eredmény → ajánlás**: a legerősebb jelzéshez egy gyakorlat, egy fejezet, egy napló-kérdés.
5. **Olvasó**: fülek, haladásjelző, nyomtatás.
6. **Kereső és szószedet** mindenhol.
7. **Éves visszatekintés**: egy oldalas, nyomtatható „évkönyv” a saját adataidból.

## 3. Out-of-the-box ötletek
- **Páros mód barátoknak**: két ember külön tölti ki ugyanazt a kérdőívet, a két eredményfájlt (titkosítva, szerver nélkül) összeteszik, és az app csak a közös és eltérő jelzéseket mutatja. Beszélgetéskártyákkal.
- **Megmagyarázó szabályok**: „Miért magas együtt az elhagyatottság és a kapcsolati szorongás?” – helyi, szabályalapú magyarázat a fejezetekből, nem nyelvi modell, ezért hálózat nélkül és ellenőrizhetően működik.
- **Szakembernek vagy magadnak szóló összefoglaló**: egyetlen, anonimizálható szöveg- vagy PDF-export (mit mértél, mikor, mi változott, mik a kérdéseid). Terapeutamódhoz kapcsolva.
- **Térkép**: az egész tudás egy interaktív gráf (kérdőív – fejezet – gyakorlat – szócikk), szűrhető a saját eredményeid szerint.
- **Nyugtató eszköztár**: légzés- és földelő gyakorlatok időzítővel, offline, a krízisblokk mellett.
- **Napi gondolat**: egy rövid, forrással ellátott idézet a fejezetekből, értesítés nélkül, csak nyitáskor.
- **„Mi változott?”**: két mérés összevetése azonos konstruktumnál, egy mondatos összefoglalóval.

## 4. Adat és biztonság
- Titkosított mentés alapértelmezettként ajánlva, jelszóváltás, emlékeztető, ha régen volt mentés.
- Próbavisszaállítás (a mentés ellenőrzése adatvesztés nélkül).
- Naplóbejegyzések külön titkosítása opcionálisan.
- Terapeutamód: titkosított feladatkiadás és visszaadott fájl, ügyfélenkénti végleges törlés tesztelve nagy adaton.
- 👤 Adatkezelési tájékoztató és jogi áttekintés, ha a barátokon kívül más is használja (GDPR, nem orvosi eszköz).

## 5. Technika és minőség
- Fejezetek lusta betöltése műszerenként (ma egyben 5,5 MB).
- `app.mjs` szétbontása modulokra.
- axe és Lighthouse CI-ben, teljesítménybüdzsé.
- Képernyőolvasós és mobilos végigjárás (👤 eszközön).
- Merge utáni éles ellenőrzés automatikusan.
- PWA-frissítési értesítő („új verzió elérhető”).
- Verziózott tartalomváltozásnapló fejezetenként.

## 6. Javasolt ütemezés
| Kiadás | Tartalom |
|---|---|
| 10.17 | Minőségkapu: közös szöveg 10% alatt, validációs fejlécek, `stamp-sw`, forrás-dátum, Velten-javítás |
| 10.18 | Olvasó: fülek, haladásjelző, gyakorlatkártyák, rétegcímkék, szószedet, kereső, útvonalak |
| 10.19 | Eredmény és idősor: összkép, két mérés összevetése, gyakorlatajánló, profilkártya, check-in, emlékeztetők |
| 10.20 | Terapeutamód, PDF, próbavisszaállítás |
| 10.21 | Technika: lusta betöltés, `app.mjs` bontás, axe/Lighthouse, éles ellenőrzés |
| 10.22+ | Programok (7/14/30 nap), megmagyarázó szabályok, térkép, évkönyv |
| folyamatos | 👤 szakmai átnézés, A-szintű mélyítés, magyar validációs keresés |

## 7. Amit nem tudok egyedül
1. Szakmai (pszichológus) átnézés és a „szakpszichológus” jelölés.
2. Valódi mobil- és képernyőolvasós kipróbálás.
3. A 116-123 és 112 számok ellenőrzése: a tulajdonos 2026-12-16-án jelezte, hogy a számok megfelelőek (a tulajdonos megerősítése, nem az ügynök hivatalos forrásból végzett ellenőrzése: a két hivatalos oldal ebből a környezetből nem érhető el). A számok így a kiadási jelentésekben „a tulajdonos által ellenőrzött” jelzést kapnak; a hivatalos oldallal való utolsó egyeztetés a projekt lezárásakor megismétlendő.
4. Jogi és adatvédelmi vélemény, ha a használat kiterjed.


## Döntések (felhasználói válasz)

- Egyszemélyes platform marad: a páros mód elvetve.
- Felolvasó mód: nem kell.
- A 116-123 és 112 számokat a tulajdonos ellenőrizte (2026-12-16, a tulajdonos saját közlése, nem ügynöki forrásellenőrzés); a kiadási jelentésekben „a tulajdonos által ellenőrzött” jelzéssel szerepelnek, a hivatalos oldallal való egyeztetés a projekt lezárásakor megismétlendő.
