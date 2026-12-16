// Az app állandó szövegtáblái (útvonalak, kérdések, tanfolyamok, hivatkozások, gyakorlatok). Csak adat, függvény nélkül.
export const paths=[
 ['Hogy vagyok most?','Jóllét, stressz és feltöltődés',['who5','pss','brs']],
 ['Mi mozgat?','Személyiség, értékek és célok',['bf','pvq','grit']],
 ['Hogyan kapcsolódom?','Kötődés, közelség és szükségletek',['ecr','ucla','bpns']],
 ['Mit jelez a testem?','Testérzetek, alvás és figyelem',['maia2','sci','maas']]
]
export const prompts=[
 'Idézz fel egy pillanatot, amikor a tested előbb jelzett, mint hogy meg tudtad volna nevezni az érzést. Mi segített észrevenni?',
 'Gondolj két különböző kapcsolatra. Melyikben könnyebb segítséget kérned, és mi teszi ezt lehetővé?',
 'Mely körülmények között érezted magad leginkább biztonságban és szabadnak a döntésben?',
 'Mely elvárásokat érzed a sajátodnak, és melyek érkeznek inkább kívülről?',
 'Mi volt a legutóbbi gesztus, amelyből érezted, hogy figyelnek rád? Hogyan mondanád el ezt a másiknak?',
 'Keress egy helyzetet, ahol jellemző volt rád ez a vonás, majd egy ellenpéldát. Mi változott a két helyzet között?',
 'Egy korábbi nézeteltérés során mi segített újra meghallani egymást?',
 'Nézd meg a múlt heti naptáradat. Melyik program tükrözte legjobban azt, ami most fontos neked?',
 'Mi történt közvetlenül azelőtt, hogy egy szándékodat sikerült vagy nem sikerült megvalósítani?',
 'Mikor volt könnyebb figyelni a vizsgált időszakban? Mi volt más akkor a környezetedben?',
 'Ugyanazt mondanád egy barátodnak is, amit egy hibád után magadnak mondtál?',
 'Melyik nap volt leginkább feltöltő a vizsgált időszakban? Melyik részét ismételnéd meg?',
 'Kivel vagy milyen tevékenység közben érezted, hogy igazán jelen vagy?',
 'Hasonlíts össze két eltérő reggelt. Mi történt az előző estéken, és hogyan indult a két nap?',
 'Melyik feladat után maradt energiád, és mi az, amin változtatnál a következő hasonló munkánál?',
 'Melyik erőforrásodra támaszkodtál a héten? Mi segített abban, hogy elérhető legyen?',
 'Idézz fel egy konkrét alkalmat. Mi indította el a szokást, és mit adott neked abban a pillanatban?'
]
export const courses=[
 ['Egyensúly','Feltöltődés','Pihenés','Figyelem','Mozgás','Alvási rutin','Képernyőidő','Környezet','Saját idő','Terhelés','Öröm'],
 ['Kapcsolódás','Figyelmes hallgatás','Segítségkérés','Bizalom','Visszajelzés','Határok','Türelem','Együttműködés','Nézeteltérés','Köszönet','Közös idő'],
 ['Iránytű','Kíváncsiság','Értékek','Döntések','Kezdeményezés','Kitartás','Rugalmasság','Tanulás','Bátorság','Önállóság','Prioritások']
]
export const stages=['Figyeld meg','Próbáld ki','Vidd tovább']
export const references={
 brs:['A hat válasz átlagában a 2., 4. és 6. tétel fordított. A magyar szöveg egyenértékűségét ez nem igazolja.',['BRS · pontozás','https://scholar.harvard.edu/files/bettina.hoeppner/files/the_brief_resilience_scale_brs.pdf#page=1']],
 gse:['A tíz tétel összege 10 és 40 közé esik. A forrás a pontozás ellenőrzésére szolgál.',['GSE · Freie Universität Berlin','https://userpage.fu-berlin.de/~health/faq_gse.pdf#page=2']],
 rses:['Az eredeti skála felhasználási tájékoztatója külön olvasható. A fordítás jogállását és validitását külön kell vizsgálni.',['University of Maryland · RSES','https://socy.umd.edu/about-us/using-rosenberg-self-esteem-scale']],
 uwes:['A rövid változat kilenc válaszának átlagát mutatjuk. A kézikönyv normái nem tekinthetők személyes határértékeknek.',['UWES · kézikönyv','https://www.wilmarschaufeli.nl/publications/Schaufeli/Test%20Manuals/Test_manual_UWES_English.pdf#page=36']],
 maia2:['Az UCSF pontozási útmutatójával egyezik a kilenc fordított tétel (5–12 és 15) és a skálánkénti átlagolás. Ez a pontozási szabály ellenőrzése. A fordítás külön vizsgálandó.', ['UCSF · MAIA-2 útmutató','https://osher.ucsf.edu/sites/osher.ucsf.edu/files/inline-files/MAIA-2-H.pdf#page=2']],
 swls:['Öt állítás, hét válaszfokozat és 5–35 pontos összegzés. A ponttartomány megegyezik a forráséval, a magyar szöveg önálló fordítás.', ['SWLS · eredeti kérdőív','https://eddiener.com/wp-content/uploads/2024/09/SWLS-Scale.pdf']],
 gq6:['A 3. és 6. tételt fordítva pontozzuk. A Berkeley útmutatója átlagot közöl, a PSYCHE a hat érték összegét tárolja. Az összeg hatoda adja az átlagot.', ['Berkeley · GQ-6','https://ggsc.berkeley.edu/images/uploads/The_Gratitude_Questionnaire.pdf']],
 bf:['Az IPIP tételei szabadon használhatók. A jelenlegi 60 magyar tétel eredeti azonosítói hiányoznak, így a pontos változat és annak megbízhatósága nem igazolt.', ['IPIP · felhasználási feltételek','https://ipip.ori.org/newPermission.htm']],
 who5:['Az öt válasz összege négyszeres szorzóval kerül a 0–100-as skálára. Az időszak és a pontozás egyezik a WHO-nál közzétett magyar változattal. Mind az öt tétel megfogalmazása eltér.', ['WHO · magyar kérdőív, PDF','https://cdn.who.int/media/docs/default-source/mental-health/five-well-being-index-%28who-5%29/who-5_hungarian.pdf']],
 pss:['Stauder és Konkolÿ Thege 2006-os mintájában a tíztételes változat belső konzisztenciája 0,85 volt (Cronbach-alfa). A PSYCHE saját fordítására ez az érték nem vihető át. A felhasználási engedély még nincs igazolva.', ['Magyar vizsgálat · 2006','https://real.mtak.hu/58534/'],['Engedélykérés · Carnegie Mellon','https://www.cmu.edu/dietrich/psychology/stress-immunity-disease-lab/scales/index.html']]
}
export const weekPrompts=[
 ['Figyelem','Melyik pillanatban érezted ma igazán jelen magad?'],
 ['Energia','Mi töltött fel ma, és mi vitt el több energiát a vártnál?'],
 ['Kapcsolódás','Melyik beszélgetés maradt meg benned? Miért?'],
 ['Határok','Mire szerettél volna ma több vagy kevesebb időt szánni?'],
 ['Erősségek','Melyik tulajdonságod segített ma egy konkrét helyzetben?'],
 ['Kísérlet','Mi volt a héten egy apró változtatás, amit kipróbáltál?'],
 ['Visszatekintés','Mit vinnél át ebből a hétből a következőbe?']
]
export const practiceActions=[
 'Tervezz be öt perc pihenőt egy zsúfolt napszakban. Figyeld meg, mi változik utána.',
 'Kérj egy számodra kényelmes, apró segítséget valakitől, akiben megbízol.',
 'Egy feladat előtt írd le, mit mondanál egy barátodnak ugyanebben a helyzetben. Próbáld magadnak is elmondani.',
 'Válassz egy fontos értéket, és szánj tíz percet egy hozzá illő tevékenységre.',
 'Egy hétköznapi tevékenység közben figyelj meg három hangot vagy színt a környezetedben.',
 'Egy könnyen kezelhető helyzetben válaszd szét, mi történt ténylegesen, és mit gondoltál róla.',
 'Egy beszélgetésben foglald össze a saját szavaiddal, amit hallottál, és kérdezz rá, jól értetted-e.',
 'Fogalmazz meg magadnak egy mondatot egy személyes határodról. Eldöntheted, megtartod-e magadnak.',
 'Keress egy apró változtatást, amitől kényelmesebben érzed magad, például igazíts a székeden.',
 'Válassz egy mostanában bevált készséget, és alkalmazd egy másik, kis feladatban.',
 'Tegyél egy rövid, figyelmet igénylő feladatot arra az időre, amikor általában éberebb vagy.',
 'Ismételj meg egy apró örömet az elmúlt hétből, és jegyezd fel, milyen volt most.',
 'Egy hétköznapi szokás előtt állj meg egy pillanatra, és jegyezd fel, mi indította el.'
]
export const practiceLabels=['Helyzet','Megfigyelés','Kivétel','Szükséglet','Kísérlet','Visszajelzés','Összegzés']
export const traits={
 O:['Nyitottság','Mikor választasz új ötletet a már bevált megoldás helyett?','Próbálj ki két eltérő módszert ugyanarra az apró feladatra. Melyik működött jobban?'],
 C:['Lelkiismeretesség','Mennyire segít, ha előre megtervezed egy feladat lépéseit?','Írj fel egy rövid tervet, és hagyj benne helyet egy váratlan változásnak.'],
 E:['Extraverzió','Melyik társas helyzetben szoktál kezdeményezni?','Figyeld meg, hogyan változik az energiaszinted egy közös program és egy csendes óra után.'],
 A:['Barátságosság','Mit teszel, ha a másik igénye eltér a sajátodtól?','Egy beszélgetésben foglald össze a másik álláspontját, majd mondd el a saját kérésedet is.'],
 N:['Neuroticizmus','Milyen helyzetekben veszed észre hamar a feszültséget?','Válassz egy közelmúltbeli eseményt. Írd le külön, mi történt és mire számítottál előtte.']
}
