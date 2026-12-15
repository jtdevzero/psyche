import {makeTest,H} from '../engine.mjs'

{


/* XIV. Alvás és test — Sleep Condition Indicator (SCI), Epworth Sleepiness Scale (ESS), Body Appreciation Scale-2 (BAS-2).
   A magyar szöveg saját fordítás. Az ESS nem kereskedelmi, egyéni használatra ingyenes (© M. W. Johns). */
const ESS_SCALE=[{v:0,l:'soha nem alszom el'},{v:1,l:'kis eséllyel'},{v:2,l:'közepes eséllyel'},{v:3,l:'nagy eséllyel'}];
const BAS_SCALE=[{v:1,l:'soha'},{v:2,l:'ritkán'},{v:3,l:'néha'},{v:4,l:'gyakran'},{v:5,l:'mindig'}];
const SCI_TIME=[{t:'0–15 perc',v:4},{t:'16–30 perc',v:3},{t:'31–45 perc',v:2},{t:'46–60 perc',v:1},{t:'több mint 60 perc',v:0}];
const SCI_IMPACT=[{t:'egyáltalán nem',v:4},{t:'kicsit',v:3},{t:'valamennyire',v:2},{t:'nagyon',v:1},{t:'rendkívül',v:0}];

/* ═══════════ 1. SCI — ALVÁSMINŐSÉG ═══════════ */
(function(){
/* Espie és mtsai (2014): 0–32, magasabb = jobb alvás; 16 vagy alatta valószínű álmatlanság */
const band=t=>t<=16?{l:'Valószínű álmatlanság',c:'#e11d48'}:t<=24?{l:'Közepes alvásproblémák',c:'#f59e0b'}:{l:'Jó alvás',c:'#34d399'};
makeTest({
  id:'sci',key:'sci-responses-v1',name:'Alvásminőség (SCI)',c1:'#2563eb',c2:'#7c3aed',
  tab:'Alvás',tabSub:'SCI · 8 item',scale:[],
  header:{status:'valid',statusText:'Az eredeti skála validált · Espie és mtsai (2014) · a helyi fordítás nem validált',
    eyebrow:'Sleep Condition Indicator · Colin A. Espie',
    title:'Mennyire jól <em style="color:#60a5fa">alszol</em>',
    lead:'Az SCI az álmatlanság (inszomnia) nemzetközi diagnosztikai szempontjaira épülő rövid kérdőív: elalvás, éjszakai ébrenlét, gyakoriság, minőség, nappali hatás és időtartam. Arra is jó, hogy a változást kövesd, ha valamit módosítasz az alvásodon.',
    intro:'<p><strong>Kitöltés:</strong> gondolj egy <strong>átlagos éjszakára az elmúlt hónapban</strong>.</p><p>Összpontszám: 0–32, magasabb = jobb alvás. 16 vagy alatta valószínű álmatlanság; ilyenkor érdemes orvossal beszélni, mert jól kezelhető.</p>'},
  sections:[
    {title:'Egy átlagos <em>éjszaka</em>',desc:'',items:[
      {s:'p',t:'Mennyi idő alatt alszol el?',opts:SCI_TIME},
      {s:'p',t:'Ha éjjel felébredsz, összesen mennyi ideig vagy ébren?',opts:SCI_TIME},
      {s:'p',t:'Hetente hány éjszakán van gondod az alvással?',opts:[{t:'0–1',v:4},{t:'2',v:3},{t:'3',v:2},{t:'4',v:1},{t:'5–7',v:0}]},
      {s:'p',t:'Milyen az alvásod minősége?',opts:[{t:'nagyon jó',v:4},{t:'jó',v:3},{t:'átlagos',v:2},{t:'rossz',v:1},{t:'nagyon rossz',v:0}]}]},
    {title:'Az alvás <em>hatása</em>',desc:'Az elmúlt hónapban mennyire…',items:[
      {s:'p',t:'…befolyásolta a rossz alvás a hangulatodat, az energiádat vagy a kapcsolataidat?',opts:SCI_IMPACT},
      {s:'p',t:'…befolyásolta a koncentrációdat, a teljesítményedet vagy azt, hogy napközben ébren tudj maradni?',opts:SCI_IMPACT},
      {s:'p',t:'…zavart általában a rossz alvás?',opts:SCI_IMPACT},
      {s:'p',t:'Mióta van gondod az alvással?',opts:[{t:'nincs gondom, vagy kevesebb mint egy hónapja',v:4},{t:'1–2 hónapja',v:3},{t:'3–6 hónapja',v:2},{t:'7–12 hónapja',v:1},{t:'több mint egy éve',v:0}]}]}],
  score(R){const t=H.sum(R.items.map(i=>i.raw||0));const w=R.items.filter(i=>i.raw<=1).map(i=>i.n);return {total:t,weak:w,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['Alvásminőség (SCI)',s.total,0,32]}};},
});
})();

/* ═══════════ 2. EPWORTH — NAPPALI ÁLMOSSÁG ═══════════ */
(function(){
const band=t=>t>=16?{l:'Súlyos nappali álmosság',c:'#e11d48'}:t>=13?{l:'Közepes nappali álmosság',c:'#f97316'}:t>=11?{l:'Enyhe nappali álmosság',c:'#f59e0b'}:{l:'Normál tartomány',c:'#34d399'};
makeTest({
  id:'ess',key:'ess-responses-v1',name:'Nappali álmosság (Epworth)',c1:'#7c3aed',c2:'#2563eb',
  tab:'Álmosság',tabSub:'Epworth · 8 helyzet',scale:ESS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Johns (1991) · a helyi fordítás nem validált',
    eyebrow:'Epworth Sleepiness Scale · Murray W. Johns',
    title:'Mennyire vagy <em style="color:#a78bfa">álmos</em> napközben',
    lead:'Az Epworth-skála azt méri, mekkora eséllyel bóbiskolnál el hétköznapi helyzetekben. Nem a fáradtságot (kimerültség, energiahiány), hanem a tényleges <strong>elalvási hajlamot</strong>. Magas értéke gyakran alvási apnoe, kevés alvás vagy más alvászavar jele.',
    intro:'<p><strong>Kitöltés:</strong> mekkora eséllyel bóbiskolnál el, vagy aludnál el az alábbi helyzetekben (nem csak fáradtnak éreznéd magad)? Az utóbbi időbeli szokásos életedre gondolj. Ha valamelyik helyzetben mostanában nem voltál, képzeld el, hogyan hatna rád.</p><p>Összpontszám: 0–24. 10 vagy alatta normál; 11–12 enyhe, 13–15 közepes, 16 vagy afölött súlyos nappali álmosság.</p>'},
  sections:[{title:'8 hétköznapi <em>helyzet</em>',desc:'',items:[
    {s:'p',t:'Ülve olvasok.'},
    {s:'p',t:'Tévét nézek.'},
    {s:'p',t:'Tétlenül ülök nyilvános helyen (pl. színházban, értekezleten).'},
    {s:'p',t:'Utasként ülök egy autóban egy órán át, szünet nélkül.'},
    {s:'p',t:'Délután lefekszem pihenni, ha a körülmények engedik.'},
    {s:'p',t:'Ülök és beszélgetek valakivel.'},
    {s:'p',t:'Csendben ülök egy alkohol nélküli ebéd után.'},
    {s:'p',t:'Autóban ülök, és néhány percre megállok a forgalomban.'}]}],
  score(R){const t=R.sum('p');return {total:t,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['Nappali álmosság (Epworth)',s.total,0,24]}};},
});
})();

/* ═══════════ 3. BAS-2 — TESTKÉP ═══════════ */
(function(){
const band=m=>m>=4?{l:'Elfogadó, értékelő testkép',c:'#34d399'}:m>=3?{l:'Vegyes testkép',c:'#60a5fa'}:{l:'Kritikus testkép',c:'#f59e0b'};
makeTest({
  id:'bas',key:'bas2-responses-v1',name:'Testkép (BAS-2)',c1:'#10b981',c2:'#d4a017',
  tab:'Testkép',tabSub:'BAS-2 · 10 item',scale:BAS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Tylka & Wood-Barcalow (2015) · a helyi fordítás nem validált',
    eyebrow:'Body Appreciation Scale-2 · Tracy L. Tylka & Nichole L. Wood-Barcalow',
    title:'Hogyan viszonyulsz a <em style="color:#10b981">testedhez</em>',
    lead:'A BAS-2 nem azt kérdezi, mennyire vagy elégedett a kinézeteddel, hanem a <strong>pozitív testképet</strong>: mennyire tiszteled, fogadod el és figyeled a tested szükségleteit, függetlenül attól, hogy megfelel-e az elvárt ideálnak. Nőknek és férfiaknak egyaránt.',
    intro:'<p><strong>Kitöltés:</strong> milyen gyakran igazak rád az alábbi állítások?</p><p>Eredmény: 1–5 átlag, magasabb = elfogadóbb testkép. Tájékozódó sávok: 3 alatt kritikus, 4 felett elfogadó.</p>'},
  sections:[{title:'10 állítás',desc:'',items:[
    {s:'p',t:'Tisztelem a testemet.'},
    {s:'p',t:'Jól érzem magam a testemmel.'},
    {s:'p',t:'Úgy érzem, a testemnek van legalább néhány jó tulajdonsága.'},
    {s:'p',t:'Pozitívan viszonyulok a testemhez.'},
    {s:'p',t:'Figyelek a testem szükségleteire.'},
    {s:'p',t:'Szeretetet érzek a testem iránt.'},
    {s:'p',t:'Értékelem a testem különböző, egyedi jellegzetességeit.'},
    {s:'p',t:'A viselkedésemen látszik, hogy pozitívan viszonyulok a testemhez; például felemelt fejjel, mosolyogva járok.'},
    {s:'p',t:'Kényelmesen érzem magam a testemben.'},
    {s:'p',t:'Szépnek, vonzónak érzem magam akkor is, ha különbözöm a médiában látott vonzó emberektől.'}]}],
  score(R){const m=H.r2(R.mean('p'));return {total:m,band:band(m).l};},
  sum(s){return {h:s.band,d:{total:['Testkép (BAS-2)',s.total,1,5]}};},
});
})();

}
