import {makeTest,H} from '../engine.mjs'

{


/* XII. Jóllét és stressz — WHO-5, PSS-10, Koppenhágai kiégés-kérdőív (CBI), Rövid reziliencia-skála (BRS).
   Mind szabadon használható, validált eszköz; a magyar szöveg saját fordítás. */
const WHO5_SCALE=[{v:0,l:'egyszer sem'},{v:1,l:'néha'},{v:2,l:'az idő kevesebb mint felében'},{v:3,l:'az idő több mint felében'},{v:4,l:'az idő nagy részében'},{v:5,l:'mindig'}];
const PSS_SCALE=[{v:0,l:'soha'},{v:1,l:'szinte soha'},{v:2,l:'néha'},{v:3,l:'elég gyakran'},{v:4,l:'nagyon gyakran'}];
const CBI_FREQ=[{v:0,l:'soha / szinte soha'},{v:25,l:'ritkán'},{v:50,l:'néha'},{v:75,l:'gyakran'},{v:100,l:'mindig'}];
const CBI_DEG=[{v:0,l:'nagyon kis mértékben'},{v:25,l:'kis mértékben'},{v:50,l:'közepesen'},{v:75,l:'nagy mértékben'},{v:100,l:'nagyon nagy mértékben'}];
const BRS_SCALE=[{v:1,l:'egyáltalán nem értek egyet'},{v:2,l:'nem értek egyet'},{v:3,l:'semleges'},{v:4,l:'egyetértek'},{v:5,l:'teljesen egyetértek'}];
const HELP_LINE='<p>Ha most nagyon nehéz: <strong>Lelki Elsősegély Telefonszolgálat, <a href="tel:116123">116-123</a></strong> (ingyenes, éjjel-nappal, névtelenül hívható). Közvetlen veszélyben: <a href="tel:112">112</a>.</p>';

/* ═══════════ 1. WHO-5 — JÓLLÉT ═══════════ */
(function(){
/* nyers pontszám 0–25, ×4 = 0–100. ≤50 (nyers <13) gyenge jóllét; ≤28 (nyers ≤7) esetén depresszió-szűrés javasolt (Topp és mtsai, 2015) */
const band=p=>p<=28?{l:'Nagyon alacsony jóllét',c:'#e11d48'}:p<=48?{l:'Alacsony jóllét',c:'#f59e0b'}:p<=72?{l:'Közepes jóllét',c:'#60a5fa'}:{l:'Jó közérzet',c:'#34d399'};
makeTest({
  id:'who5',key:'who5-responses-v1',name:'Jóllét (WHO-5)',c1:'#10b981',c2:'#d4a017',
  tab:'Közérzet',tabSub:'WHO-5 · 5 item',scale:WHO5_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · WHO (1998), Topp és mtsai (2015) · a helyi fordítás nem validált',
    eyebrow:'WHO-5 Well-Being Index · World Health Organization',
    title:'Milyen most a <em style="color:#10b981">közérzeted</em>',
    lead:'Öt kérdés az elmúlt két hétről: mennyire voltál jókedvű, nyugodt, energikus, kipihent, és mennyire voltak a napjaid érdekesek. A világ egyik legtöbbet használt jóllét-mérője; a kutatások szerint érzékenyen jelzi a lehangoltságot is.',
    intro:'<p><strong>Kitöltés:</strong> az elmúlt <strong>két hétre</strong> gondolva, mennyire igazak rád az alábbi állítások?</p><p>Eredmény: 0–100 (a nyers pontszám négyszerese). 50 alatt gyenge jóllétről, 28 vagy alatta erősen csökkent jóllétről beszélünk, ilyenkor érdemes a PHQ-9 kérdőívet is kitölteni.</p>'},
  sections:[{title:'Az elmúlt <em>két hét</em>',desc:'',items:[
    {s:'p',t:'Jókedvű és vidám voltam.'},
    {s:'p',t:'Nyugodt és ellazult voltam.'},
    {s:'p',t:'Aktívnak és energikusnak éreztem magam.'},
    {s:'p',t:'Frissen és kipihenten ébredtem.'},
    {s:'p',t:'A mindennapjaim tele voltak olyan dolgokkal, amelyek érdekeltek.'}]}],
  score(R){const raw=R.sum('p'),pct=raw*4;return {raw,total:pct,band:band(pct).l};},
  sum(s){return {h:s.band,d:{total:['Jóllét (WHO-5)',s.total,0,100]}};},
});
})();

/* ═══════════ 2. PSS-10 — ÉSZLELT STRESSZ ═══════════ */
(function(){
const band=t=>t>=27?{l:'Magas észlelt stressz',c:'#e11d48'}:t>=14?{l:'Közepes észlelt stressz',c:'#f59e0b'}:{l:'Alacsony észlelt stressz',c:'#34d399'};
makeTest({
  id:'pss',key:'pss10-responses-v1',name:'Észlelt stressz (PSS-10)',c1:'#f59e0b',c2:'#e11d48',
  tab:'Stressz',tabSub:'PSS-10 · 10 item',scale:PSS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Cohen, Kamarck & Mermelstein (1983) · a helyi fordítás nem validált',
    eyebrow:'Perceived Stress Scale · Sheldon Cohen',
    title:'Mennyire érzed <em style="color:#f59e0b">túlterheltnek</em> magad',
    lead:'A PSS nem azt méri, mennyi stresszes esemény ért, hanem azt, hogy <strong>mennyire élted meg kiszámíthatatlannak, kontrollálhatatlannak és túl soknak</strong> az életedet az elmúlt hónapban. Ugyanaz a helyzet az egyiknek kihívás, a másiknak túlterhelés.',
    intro:'<p><strong>Kitöltés:</strong> az elmúlt <strong>hónapban</strong> milyen gyakran érezted vagy gondoltad az alábbiakat? Négy kérdés fordított pontozású.</p><p>Összpontszám: 0–40. Gyakran használt tájékozódó sávok: 0–13 alacsony, 14–26 közepes, 27–40 magas észlelt stressz.</p>'},
  sections:[{title:'Az elmúlt <em>hónap</em>',desc:'Milyen gyakran…',items:[
    {s:'h',t:'…voltál felzaklatott valami váratlan esemény miatt?'},
    {s:'h',t:'…érezted úgy, hogy nem tudod irányítani az életed fontos dolgait?'},
    {s:'h',t:'…érezted magad idegesnek és stresszesnek?'},
    {s:'e',t:'…voltál biztos abban, hogy meg tudod oldani a személyes problémáidat?',r:true},
    {s:'e',t:'…érezted úgy, hogy a dolgok a kedved szerint alakulnak?',r:true},
    {s:'h',t:'…érezted úgy, hogy nem tudsz megbirkózni mindazzal, amit el kellett végezned?'},
    {s:'e',t:'…tudtad kezelni az életedben előforduló bosszúságokat?',r:true},
    {s:'e',t:'…érezted úgy, hogy ura vagy a helyzetnek?',r:true},
    {s:'h',t:'…dühített fel valami, ami rajtad kívül álló okból történt?'},
    {s:'h',t:'…érezted úgy, hogy a nehézségek annyira felhalmozódtak, hogy nem tudod leküzdeni őket?'}]}],
  score(R){const h=R.sum('h'),e=R.sum('e'),t=h+e;return {total:t,H:h,E:e,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['Észlelt stressz (PSS-10)',s.total,0,40],H:['Tehetetlenség-érzés',s.H,0,24],E:['Megküzdési bizalom hiánya',s.E,0,16]}};},
});
})();

/* ═══════════ 3. CBI — KOPPENHÁGAI KIÉGÉS-KÉRDŐÍV ═══════════ */
(function(){
const band=m=>m>=75?{l:'Magas',c:'#e11d48'}:m>=50?{l:'Közepes',c:'#f59e0b'}:{l:'Alacsony',c:'#34d399'};
makeTest({
  id:'cbi',key:'cbi-responses-v1',name:'Kiégés (CBI)',c1:'#e11d48',c2:'#7c3aed',
  tab:'Kiégés',tabSub:'CBI · 13 item',scale:CBI_FREQ,
  header:{status:'valid',statusText:'Az eredeti skála validált · Kristensen és mtsai (2005) · a helyi fordítás nem validált',
    eyebrow:'Copenhagen Burnout Inventory · személyes és munkához kötött kiégés',
    title:'Mennyire <em style="color:#e11d48">merültél ki</em>',
    lead:'A Koppenhágai kiégés-kérdőív a kiégést a tartós testi és lelki kimerültségként határozza meg, és külön méri, mennyire vagy kimerült <strong>általában</strong>, és mennyire <strong>a munkád miatt</strong>. A különbség sokat elárul: máshol van a teendő, ha a munka merít le, és máshol, ha minden.',
    intro:'<p><strong>Kitöltés:</strong> az utóbbi időre gondolva válaszolj. A munkára vonatkozó kérdéseknél a vállalkozói munka, a tanulás vagy a fő elfoglaltságod is munkának számít.</p><p>Eredmény: alskálánként 0–100 átlag. 50 felett közepes, 75 felett magas kiégésről beszélünk.</p>'},
  sections:[
    {title:'Személyes <em>kiégés</em>',desc:'Általános testi és lelki kimerültség, a munkától függetlenül.',items:[
      {s:'P',t:'Milyen gyakran érzed magad fáradtnak?'},
      {s:'P',t:'Milyen gyakran vagy fizikailag kimerült?'},
      {s:'P',t:'Milyen gyakran vagy érzelmileg kimerült?'},
      {s:'P',t:'Milyen gyakran gondolod azt, hogy „ezt már nem bírom tovább”?'},
      {s:'P',t:'Milyen gyakran érzed magad elcsigázottnak?'},
      {s:'P',t:'Milyen gyakran érzed magad gyengének és betegségre hajlamosnak?'}]},
    {title:'Munkához kötött <em>kiégés</em>',desc:'Az a kimerültség, amelyet a munkádnak tulajdonítasz.',items:[
      {s:'W',t:'Érzelmileg kimerítő a munkád?',scale:CBI_DEG},
      {s:'W',t:'Kiégettnek érzed magad a munkád miatt?',scale:CBI_DEG},
      {s:'W',t:'Frusztrál a munkád?',scale:CBI_DEG},
      {s:'W',t:'Milyen gyakran érzed magad elcsigázottnak a munkanap végén?'},
      {s:'W',t:'Milyen gyakran vagy kimerült már reggel, ha egy újabb munkanapra gondolsz?'},
      {s:'W',t:'Milyen gyakran érzed úgy, hogy minden munkaóra fárasztó számodra?'},
      {s:'W',t:'Milyen gyakran van elég energiád a családra és a barátokra a szabadidődben?',r:true}]}],
  score(R){const P=H.r1(R.mean('P')),W=H.r1(R.mean('W'));return {P,W,band:band(Math.max(P,W)).l};},
  sum(s){return {h:'Személyes: '+band(s.P).l.toLowerCase()+' · munkához kötött: '+band(s.W).l.toLowerCase(),d:{P:['Személyes kiégés',s.P,0,100],W:['Munkához kötött kiégés',s.W,0,100]}};},
});
})();

/* ═══════════ 4. BRS — RÖVID REZILIENCIA-SKÁLA ═══════════ */
(function(){
const band=m=>m>4.3?{l:'Magas reziliencia',c:'#34d399'}:m>=3?{l:'Átlagos reziliencia',c:'#60a5fa'}:{l:'Alacsony reziliencia',c:'#f59e0b'};
makeTest({
  id:'brs',key:'brs-responses-v1',name:'Reziliencia (BRS)',c1:'#2563eb',c2:'#10b981',
  tab:'Reziliencia',tabSub:'BRS · 6 item',scale:BRS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Smith és mtsai (2008) · a helyi fordítás nem validált',
    eyebrow:'Brief Resilience Scale · Smith, Dalen, Wiggins, Tooley, Christopher & Bernard (2008)',
    title:'Milyen gyorsan <em style="color:#60a5fa">állsz talpra</em>',
    lead:'A BRS a reziliencia legszűkebb, legmérhetőbb jelentését vizsgálja: <strong>mennyire gyorsan jössz helyre</strong> egy stresszes esemény vagy kudarc után. Nem azt, hogy mennyire vagy erős, hanem hogy mennyire rugalmas.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal? Három állítás fordított pontozású.</p><p>Eredmény: 1–5 átlag. A szerzők tájékozódó sávjai: 3,00 alatt alacsony, 3,00–4,30 átlagos, 4,30 felett magas.</p>'},
  sections:[{title:'6 állítás',desc:'',items:[
    {s:'p',t:'Nehéz időszakok után általában gyorsan talpra állok.'},
    {s:'p',t:'Nehezen vészelem át a stresszes eseményeket.',r:true},
    {s:'p',t:'Nem tart sokáig, hogy helyrejöjjek egy stresszes esemény után.'},
    {s:'p',t:'Nehezen jövök helyre, ha valami rossz történik.',r:true},
    {s:'p',t:'A nehéz időszakokon általában különösebb gond nélkül jutok át.'},
    {s:'p',t:'Hosszú időbe telik, mire túlteszem magam az életem kudarcain.',r:true}]}],
  score(R){const m=H.r2(R.mean('p'));return {total:m,band:band(m).l};},
  sum(s){return {h:s.band,d:{total:['Reziliencia (BRS)',s.total,1,5]}};},
});
})();

}
