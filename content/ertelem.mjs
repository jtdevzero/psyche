import {makeTest,H} from '../engine.mjs'

{


/* XIII. Kapcsolódás, értelem, jelenlét — UCLA-3 magányosság-skála, Élet értelme kérdőív (MLQ), Tudatos jelenlét skála (MAAS).
   Mind szabadon használható, validált eszköz; a magyar szöveg saját fordítás. */
const UCLA_SCALE=[{v:1,l:'szinte soha'},{v:2,l:'néha'},{v:3,l:'gyakran'}];
const MLQ_SCALE=[{v:1,l:'teljesen hamis'},{v:2,l:'többnyire hamis'},{v:3,l:'kissé hamis'},{v:4,l:'nem tudom eldönteni'},{v:5,l:'kissé igaz'},{v:6,l:'többnyire igaz'},{v:7,l:'teljesen igaz'}];
const MAAS_SCALE=[{v:1,l:'szinte mindig'},{v:2,l:'nagyon gyakran'},{v:3,l:'elég gyakran'},{v:4,l:'elég ritkán'},{v:5,l:'nagyon ritkán'},{v:6,l:'szinte soha'}];

/* ═══════════ 1. UCLA-3 — MAGÁNYOSSÁG ═══════════ */
(function(){
const band=t=>t>=6?{l:'Gyakori magányosság',c:'#e11d48'}:t>=4?{l:'Alkalmi magányosság',c:'#f59e0b'}:{l:'Ritka magányosság',c:'#34d399'};
makeTest({
  id:'ucla',key:'ucla3-responses-v1',name:'Magányosság (UCLA-3)',c1:'#7c3aed',c2:'#2563eb',
  tab:'Kapcsolódás',tabSub:'UCLA-3 · 3 item',scale:UCLA_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Hughes és mtsai (2004) · a helyi fordítás nem validált',
    eyebrow:'Three-Item Loneliness Scale · a UCLA Loneliness Scale rövid változata',
    title:'Mennyire érzed magad <em style="color:#a78bfa">kapcsolódva</em>',
    lead:'A magányosság nem azonos az egyedülléttel: azt jelenti, hogy a kapcsolataid nem adják meg azt a közelséget, amire szükséged van. Lehet valaki sok ember között magányos, és egyedül is kapcsolódott. Ez a három kérdés a nagy nemzetközi kutatások (pl. idősödés- és egészségvizsgálatok) standard magányosság-mérője.',
    intro:'<p><strong>Kitöltés:</strong> az utóbbi időre gondolva, milyen gyakran érzed az alábbiakat?</p><p>Összpontszám: 3–9. A kutatásokban gyakran használt határ: 6 vagy afölött gyakori magányosság.</p>'},
  sections:[{title:'Milyen gyakran <em>érzed…</em>',desc:'',items:[
    {s:'p',t:'…hogy hiányzik a társaság?'},
    {s:'p',t:'…hogy kimaradsz, nem vesznek be?'},
    {s:'p',t:'…hogy elszigetelt vagy másoktól?'}]}],
  score(R){const t=R.sum('p');return {total:t,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['Magányosság (UCLA-3)',s.total,3,9]}};},
});
})();

/* ═══════════ 2. MLQ — AZ ÉLET ÉRTELME ═══════════ */
(function(){
/* Steger (2006): jelenlét (P) és keresés (S), 5–35; a szerző által javasolt határ: 24 felett magas */
const hi=v=>v>24;
const QUAD={
  PS:{l:'Megtalált és tovább kereső értelem',d:'Érzed, hogy van értelme az életednek, és közben nyitott vagy arra, hogy mélyítsd vagy továbbgondold. Ez gyakran az aktív, fejlődő élethelyzetek mintája.'},
  P:{l:'Megtalált értelem',d:'Érzed, hogy van értelme az életednek, és most nem foglalkoztat különösebben a keresés. A kutatásokban ez jár együtt a legmagasabb elégedettséggel.'},
  S:{l:'Kereső',d:'Most kevésbé érzed, hogy az életednek világos értelme van, és aktívan keresed. Ez gyakori átmeneti időszakokban (váltás, veszteség, új életszakasz), és önmagában a változás motorja lehet.'},
  N:{l:'Nem foglalkoztat',d:'Most kevéssé érzed az élet értelmét, és nem is keresed aktívan. Ez lehet tudatos, gyakorlatias életszemlélet, de lehet kimerültség vagy lehangoltság jele is; ezt a többi skála (WHO-5, PHQ-9) segít elkülöníteni.'}};
makeTest({
  id:'mlq',key:'mlq-responses-v1',name:'Az élet értelme (MLQ)',c1:'#d4a017',c2:'#7c3aed',
  tab:'Értelem',tabSub:'MLQ · 10 item',scale:MLQ_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Steger és mtsai (2006) · a helyi fordítás nem validált',
    eyebrow:'Meaning in Life Questionnaire · Michael F. Steger',
    title:'Mennyire érzed <em style="color:#d4a017">értelmesnek</em> az életed',
    lead:'Az MLQ két dolgot külön mér: mennyire <strong>érzed jelen</strong> az értelmet az életedben, és mennyire <strong>keresed</strong> azt. A kettő független: lehet valaki egyszerre megtalálta és tovább kereső, és lehet, hogy egyik sem jellemző rá.',
    intro:'<p><strong>Kitöltés:</strong> szánj egy pillanatot arra, mi teszi számodra fontossá az életed. Mennyire igazak rád az alábbi állítások? Egy állítás fordított pontozású.</p><p>Alskálánként 5–35. A szerző javaslata szerint 24 felett magas.</p>'},
  sections:[{title:'10 állítás',desc:'',items:[
    {s:'P',t:'Értem, mi az életem értelme.'},
    {s:'S',t:'Keresek valamit, amitől az életem értelmesnek érződik.'},
    {s:'S',t:'Mindig keresem az életem célját.'},
    {s:'P',t:'Az életemnek világos célja van.'},
    {s:'P',t:'Jól tudom, mitől értelmes az életem.'},
    {s:'P',t:'Megtaláltam egy kielégítő életcélt.'},
    {s:'S',t:'Mindig keresek valamit, amitől az életem jelentőségteljesnek érződik.'},
    {s:'S',t:'Keresem az életem célját vagy küldetését.'},
    {s:'P',t:'Az életemnek nincs világos célja.',r:true},
    {s:'S',t:'Keresem az életem értelmét.'}]}],
  score(R){const P=R.sum('P'),S=R.sum('S'),q=hi(P)&&hi(S)?'PS':hi(P)?'P':hi(S)?'S':'N';return {P,S,q};},
  sum(s){return {h:QUAD[s.q].l,d:{P:['Az értelem jelenléte',s.P,5,35],S:['Az értelem keresése',s.S,5,35]}};},
});
})();

/* ═══════════ 3. MAAS — TUDATOS JELENLÉT ═══════════ */
(function(){
const band=m=>m>=4.5?{l:'Erős jelenlét',c:'#34d399'}:m>3?{l:'Közepes jelenlét',c:'#60a5fa'}:{l:'Gyakori robotpilóta',c:'#f59e0b'};
makeTest({
  id:'maas',key:'maas-responses-v1',name:'Tudatos jelenlét (MAAS)',c1:'#10b981',c2:'#2563eb',
  tab:'Jelenlét',tabSub:'MAAS · 15 item',scale:MAAS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Brown & Ryan (2003) · a helyi fordítás nem validált',
    eyebrow:'Mindful Attention Awareness Scale · Kirk Warren Brown & Richard M. Ryan',
    title:'Mennyire vagy <em style="color:#10b981">jelen</em>',
    lead:'A MAAS a tudatos jelenlétet a hétköznapi figyelemként méri: mennyire veszed észre, mit csinálsz, mit érzel, kivel beszélsz, vagy mennyire mész „robotpilótán”. Nem meditációs tudást mér, hanem a mindennapi figyelmet.',
    intro:'<p><strong>Kitöltés:</strong> milyen gyakran fordulnak elő veled az alábbiak? A valós tapasztalatodra gondolj, ne arra, aminek lennie kellene.</p><p>Eredmény: 1–6 átlag, magasabb = több jelenlét. Normaérték helyett tájékozódó sávok: 3 vagy alatta gyakori robotpilóta, 4,5 felett erős jelenlét.</p>'},
  sections:[{title:'Milyen gyakran <em>fordul elő</em>',desc:'',items:[
    {s:'p',t:'Átélhetek egy érzelmet úgy, hogy csak később tudatosodik bennem.'},
    {s:'p',t:'Eltörök vagy kiöntök dolgokat, mert figyelmetlen vagyok, vagy máson jár az eszem.'},
    {s:'p',t:'Nehezen tudok arra figyelni, ami éppen történik.'},
    {s:'p',t:'Sietve megyek oda, ahová tartok, és nem figyelek arra, mit tapasztalok útközben.'},
    {s:'p',t:'Nem veszem észre a testi feszültséget vagy kellemetlenséget, amíg az nagyon fel nem hívja magára a figyelmet.'},
    {s:'p',t:'Szinte azonnal elfelejtem valakinek a nevét, miután először bemutatkozott.'},
    {s:'p',t:'Úgy tűnik, mintha „automata üzemmódban” működnék, és nem nagyon tudatosítanám, mit csinálok.'},
    {s:'p',t:'Végigrohanok a tevékenységeimen anélkül, hogy igazán figyelnék rájuk.'},
    {s:'p',t:'Annyira a célra koncentrálok, hogy elveszítem a kapcsolatot azzal, amit éppen most csinálok érte.'},
    {s:'p',t:'Gépiesen végzem a munkámat vagy a feladataimat, anélkül, hogy tudatában lennék, mit csinálok.'},
    {s:'p',t:'Azon kapom magam, hogy fél füllel hallgatok valakit, közben pedig mást csinálok.'},
    {s:'p',t:'„Robotpilóta-üzemmódban” vezetek vagy közlekedem, aztán nem tudom, hogyan értem oda.'},
    {s:'p',t:'Azon kapom magam, hogy a jövővel vagy a múlttal foglalkozom.'},
    {s:'p',t:'Azon kapom magam, hogy figyelem nélkül csinálok dolgokat.'},
    {s:'p',t:'Úgy nassolok, hogy közben észre sem veszem, hogy eszem.'}]}],
  score(R){const m=H.r2(R.mean('p'));return {total:m,band:band(m).l};},
  sum(s){return {h:s.band,d:{total:['Tudatos jelenlét (MAAS)',s.total,1,6]}};},
});
})();

/* ═══════════ 4. MSPSS — ÉSZLELT TÁRSAS TÁMOGATÁS ═══════════ */
(function(){
/* Zimet, Dahlem, Zimet & Farley (1988): 12 tétel, 7 fokozat; családi (3, 4, 8, 11), baráti (6, 7, 9, 12) és jelentős másik (1, 2, 5, 10) alskála, átlagpontozás. Fordított tétel nincs.
   A tételszöveg ellenőrzése: nyílt hozzáférésű közleményekben közölt angol tételek (lásd content/sources.json: mspssItems, mspssScale). Publikált sávhatárt itt nem használunk. */
const MSPSS_SCALE=[{v:1,l:'nagyon erősen nem értek egyet'},{v:2,l:'erősen nem értek egyet'},{v:3,l:'kissé nem értek egyet'},{v:4,l:'semleges'},{v:5,l:'kissé egyetértek'},{v:6,l:'erősen egyetértek'},{v:7,l:'nagyon erősen egyetértek'}];
const C={SO:{name:'Jelentős másik',color:'#a78bfa'},FA:{name:'Család',color:'#d4a017'},FR:{name:'Barátok',color:'#34d399'}};
makeTest({
  id:'mspss',key:'mspss-responses-v1',name:'Észlelt társas támogatás (MSPSS)',c1:'#2563eb',c2:'#34d399',
  tab:'Támogatás',tabSub:'MSPSS · 12 item',scale:MSPSS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Zimet és mtsai (1988) · a helyi fordítás nem validált',
    eyebrow:'Multidimensional Scale of Perceived Social Support · Zimet, Dahlem, Zimet & Farley',
    title:'Mennyire érzed, hogy <em style="color:#34d399">számíthatsz</em> másokra',
    lead:'Az MSPSS nem azt méri, hányan vannak körülötted, és azt sem, mennyi segítséget kaptál valójában, hanem azt, hogy szerinted mennyire számíthatsz a támogatásra. Három forrást különít el: egy jelentős másikat, a családot és a barátokat. Nem terápiás eszköz, és nem diagnózis.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal? Ha egy forrás nincs az életedben (például nincs élő családod), a válaszod attól még azt fejezze ki, mennyire érzed igaznak az állítást.</p><p>Eredmény: alskálánként és összesen 1–7 átlag, magasabb = több észlelt támogatás. A szerzői sávhatárokat az eredeti közleményből nem tudtam ellenőrizni, ezért sávot nem mutatunk; az átlagok leíró jellegűek.</p>'},
  sections:[{title:'12 állítás',desc:'',items:[
    {s:'SO',t:'Van egy különleges ember, aki ott van mellettem, amikor szükségem van rá.'},
    {s:'SO',t:'Van egy különleges ember, akivel megoszthatom az örömeimet és a bánatomat.'},
    {s:'FA',t:'A családom igazán igyekszik segíteni nekem.'},
    {s:'FA',t:'Megkapom a családomtól az érzelmi segítséget és támogatást, amelyre szükségem van.'},
    {s:'SO',t:'Van egy különleges emberem, aki valódi vigaszforrás számomra.'},
    {s:'FR',t:'A barátaim igazán igyekeznek segíteni nekem.'},
    {s:'FR',t:'Számíthatok a barátaimra, amikor rosszra fordulnak a dolgok.'},
    {s:'FA',t:'Beszélhetek a problémáimról a családommal.'},
    {s:'FR',t:'Vannak barátaim, akikkel megoszthatom az örömeimet és a bánatomat.'},
    {s:'SO',t:'Van az életemben egy különleges ember, akit érdekelnek az érzéseim.'},
    {s:'FA',t:'A családom hajlandó segíteni, ha döntést kell hoznom.'},
    {s:'FR',t:'Beszélhetek a problémáimról a barátaimmal.'}]}],
  score(R){const o={total:H.r2(R.allMean())};Object.keys(C).forEach(k=>o[k]=H.r2(R.mean(k)));return o;},
  sum(s){const k=Object.keys(C).sort((a,b)=>s[b]-s[a]),even=s[k[0]]-s[k[2]]<0.5;
    return {h:even?'Kiegyenlített támogatási források':'Legerősebb észlelt forrás: '+C[k[0]].name,d:Object.assign({total:['Észlelt társas támogatás (MSPSS)',s.total,1,7]},Object.fromEntries(Object.keys(C).map(x=>[x,[C[x].name,s[x],1,7]])))};},
});
})();

}
