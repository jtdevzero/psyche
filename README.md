# PSYCHE · 1.0 RC1

59 kérdőív, 1 443 tétel, 17 témakör. Keresés, vezetett utak, automatikus helyi mentés, újramérés, napló, PDF-nyomtatás és JSON-export.

A Térkép megmutatja, melyik témakört érintetted. A mérési diagram az adott eredményig legfeljebb 12 azonos skálájú kitöltést mutat sorrendben. A kapcsolódó tesztek szerkesztett tematikus ajánlások. A rendszer nem számít korrelációt vagy összesített személyiségpontot.

A futtatás és az előzetes korlátai a [fejlesztői leírásban](DEVELOPMENT.md) találhatók. A `node bundle.mjs` önálló, internet nélkül is megnyitható PSYCHE.html fájlt készít. A helyi HTML és a kiszolgált weboldal adatai külön tárolódhatnak.

A korábbi mentések átvétele szándékosan kimarad. A kérdőívek forrása a [korábbi projekt](https://github.com/jtdevzero/onismeret). A felület összegzett pontértékeket mutat, a teljes korábbi mélyelemzés nem része ennek a kiadásnak.


A Tudástár az eredeti adatlapok között keres. A Riportok nézetben a szűrő módosítása törli a kijelölést. A riport JSON-fájl kizárólag kijelölt méréseket tartalmaz. Az Adatok menü teljes exportja a naplót és a megkezdett kitöltéseket is tartalmazza.

A [kiadási ellenőrzés](AUDIT.md) újragenerálásához futtasd a `node audit.mjs` parancsot. A megjelenés beállítása a böngészőben marad. A személyes medián az adott skála előző legfeljebb 11 azonos tartományú mérését használja. Az önreflexiós kérdések forrása a korábbi projekt mélyelemzése, a YSQ-L kérdései új szövegek.