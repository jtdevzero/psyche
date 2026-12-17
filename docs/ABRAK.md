# Fejezetábrák (10.73)

A fejezet markdownjában (magyar, en, de fájlban egyaránt) egy `~~~ábra <típus>` … `~~~` blokk. A megjelenítés `src/ui/figures.mjs`, a stílus a `style.css` „10.73” blokkja, a teszt `tests/figures-test.mjs`. Saját SVG-ikonok (`ikon:` kulcs), emoji nincs. Az ábra szövege a fejezet nyelvén áll, a szószámba és a közös szöveg mérésébe nem számít bele.

Kulcsok (`kulcs: érték`, soronként): `cím:` (kötelező, látható cím és név) · `leírás:` (egy-két mondat szöveges megfelelő; mondja ki, hogy elméleti modell/helyi beosztás, ha az) · `ikon:` (kompasz, ajto, elem, pajzs, hullam, lanc, szem, kor, lampa, ter) · `kiemelés:` (1-től számozott tételek, pl. `3` vagy `1,2`).

| Típus | Tételek | További kulcsok |
|---|---|---|
| `flow` | 2–7 × `lépés: címke \| rövid szöveg` | – |
| `cycle` | 3–6 × `lépés: címke \| rövid szöveg` (kör nyilakkal) | – |
| `matrix` | pontosan 4 × `negyed: címke \| megjegyzés` (sorrend: bal felső, jobb felső, bal alsó, jobb alsó) | `x:` és `y:` tengelynév (kötelező) |
| `bands` | 2–6 × `sáv: felső határ \| címke \| tartomány-szöveg` (a szélességet a határok adják; a 3. mező a kiírt tartomány a fejezet szavaival, pl. `9–13` vagy `14 felett`; ha hiányzik, nem látszik szám) | `min:` (alap 0) és `max:` (kötelező) |
| `bars` | 2–8 × `oszlop: címke \| érték \| maximum` | – |
| `wheel` | 3–12 × `szelet: címke \| megjegyzés` (körcikkek) | – |

Szabályok: a szerkezet (típus és tételek száma) a hu, en és de fájlban azonos (`build-index` ellenőrzi). `bands` és `bars` számai csak a kérdőívfájlból (`content/*.mjs`) vagy publikált forrásból jöhetnek, a fejezet „helyi sáv”-ként jelölje, ha nem publikált. Nincs ábra a Gyakorlatok és a „Mikor érdemes segítséget kérni?” szakaszban, a 116-123/112 szöveget tartalmazó szakaszban, és a phq9, des, audit fejezetekben. Az ábra nem személyes eredmény, hanem magyarázó rajz; a kitöltő pontját a már meglévő eredményoldali grafikonok mutatják.
