import {makeTest,H} from '../engine.mjs'

{


/* XVI. Erőforrások — Élettel való elégedettség (SWLS), optimizmus (LOT-R), hála (GQ-6), alapszükségletek (BPNSFS).
   Kutatási és nem kereskedelmi célra szabadon használható skálák; a magyar szöveg saját fordítás. */
const AGREE7=[{v:1,l:'egyáltalán nem értek egyet'},{v:2,l:'nem értek egyet'},{v:3,l:'inkább nem értek egyet'},{v:4,l:'semleges'},{v:5,l:'inkább egyetértek'},{v:6,l:'egyetértek'},{v:7,l:'teljesen egyetértek'}];
const LOT_SCALE=[{v:0,l:'egyáltalán nem értek egyet'},{v:1,l:'nem értek egyet'},{v:2,l:'semleges'},{v:3,l:'egyetértek'},{v:4,l:'teljesen egyetértek'}];
const BPN_SCALE=[{v:1,l:'egyáltalán nem igaz'},{v:2,l:'inkább nem igaz'},{v:3,l:'részben igaz'},{v:4,l:'inkább igaz'},{v:5,l:'teljesen igaz'}];

/* ═══════════ 1. SWLS — ÉLETTEL VALÓ ELÉGEDETTSÉG ═══════════ */
(function(){
/* Diener: 31–35 rendkívül elégedett · 26–30 elégedett · 21–25 kissé elégedett · 20 semleges · 15–19 kissé elégedetlen · 10–14 elégedetlen · 5–9 rendkívül elégedetlen */
const band=t=>t>=31?{l:'Rendkívül elégedett',c:'#10b981'}:t>=26?{l:'Elégedett',c:'#34d399'}:t>=21?{l:'Kissé elégedett',c:'#60a5fa'}:t===20?{l:'Semleges',c:'#94a3b8'}:t>=15?{l:'Kissé elégedetlen',c:'#f59e0b'}:t>=10?{l:'Elégedetlen',c:'#f97316'}:{l:'Rendkívül elégedetlen',c:'#e11d48'};
makeTest({
  id:'swls',key:'swls-responses-v1',name:'Élettel való elégedettség (SWLS)',c1:'#10b981',c2:'#d4a017',
  tab:'Elégedettség',tabSub:'SWLS · 5 item',scale:AGREE7,
  header:{status:'valid',statusText:'Az eredeti skála validált · Diener és mtsai (1985) · a helyi fordítás nem validált',
    eyebrow:'Satisfaction With Life Scale · Ed Diener',
    title:'Mennyire vagy <em style="color:#10b981">elégedett</em> az életeddel',
    lead:'Az SWLS a szubjektív jóllét kognitív oldalát méri: amikor egészében ránézel az életedre, mennyire tartod jónak a saját mércéd szerint. Nem a mai hangulatot, hanem az összképet.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal?</p><p>Összpontszám: 5–35. A szerző sávjai: 20 semleges, 21–25 kissé elégedett, 26–30 elégedett, 31 felett rendkívül elégedett.</p>'},
  sections:[{title:'5 állítás',desc:'',items:[
    {s:'p',t:'Az életem a legtöbb szempontból közel áll az ideálishoz.'},
    {s:'p',t:'Az életkörülményeim kiválóak.'},
    {s:'p',t:'Elégedett vagyok az életemmel.'},
    {s:'p',t:'Eddig megkaptam azokat a fontos dolgokat, amelyeket az élettől akartam.'},
    {s:'p',t:'Ha újraélhetném az életemet, szinte semmin nem változtatnék.'}]}],
  score(R){const t=R.sum('p');return {total:t,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['Élettel való elégedettség (SWLS)',s.total,5,35]}};},
});
})();

/* ═══════════ 2. LOT-R — OPTIMIZMUS ═══════════ */
(function(){
const band=t=>t>=19?{l:'Optimista',c:'#10b981'}:t>=14?{l:'Mérsékelten optimista',c:'#60a5fa'}:{l:'Pesszimista beállítódás',c:'#f59e0b'};
makeTest({
  id:'lotr',key:'lotr-responses-v1',name:'Optimizmus (LOT-R)',c1:'#d4a017',c2:'#10b981',
  tab:'Optimizmus',tabSub:'LOT-R · 10 item',scale:LOT_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Scheier, Carver & Bridges (1994) · a helyi fordítás nem validált',
    eyebrow:'Life Orientation Test – Revised · Michael F. Scheier & Charles S. Carver',
    title:'Mennyire <em style="color:#d4a017">várod a jót</em>',
    lead:'A LOT-R a diszpozicionális optimizmust méri: azt az általános várakozást, hogy a jövőben inkább jó dolgok történnek veled, mint rosszak. A kutatások szerint az optimizmus nem naivitás: aktívabb megküzdéssel és jobb egészséggel jár.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal? A tíz állításból négy csak töltelék (a valódi kérdések elfedésére szolgál, nem számít bele), három fordított pontozású.</p><p>Összpontszám: 0–24. Tájékozódó sávok (helyi megegyezés, nem publikált határértékek): 0–13 alacsony, 14–18 közepes, 19–24 magas.</p>'},
  sections:[{title:'10 állítás',desc:'',items:[
    {s:'O',t:'Bizonytalan időkben általában a legjobbra számítok.'},
    {s:'F',t:'Könnyen el tudok lazulni.'},
    {s:'O',t:'Ha valami elromolhat, nálam el is romlik.',r:true},
    {s:'O',t:'Mindig optimista vagyok a jövőmet illetően.'},
    {s:'F',t:'Nagyon élvezem a barátaim társaságát.'},
    {s:'F',t:'Fontos számomra, hogy elfoglalt legyek.'},
    {s:'O',t:'Szinte soha nem számítok arra, hogy a dolgok az én kedvem szerint alakulnak.',r:true},
    {s:'F',t:'Nem borulok ki könnyen.'},
    {s:'O',t:'Ritkán számítok arra, hogy jó dolgok történnek velem.',r:true},
    {s:'O',t:'Összességében több jó dolgot várok, mint rosszat.'}]}],
  score(R){const t=R.sum('O');return {total:t,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['Optimizmus (LOT-R)',s.total,0,24]}};},
});
})();

/* ═══════════ 3. GQ-6 — HÁLA ═══════════ */
(function(){
/* Tájékozódás egy 1224 fős felnőtt minta eloszlása alapján (McCullough és mtsai): ≤35 alsó negyed · 36–38 alsó fél · 39–41 felső fél · 42 felső nyolcad */
const band=t=>t>=39?{l:'Erős hála-beállítódás',c:'#10b981'}:t>=36?{l:'Közepes hála-beállítódás',c:'#60a5fa'}:{l:'Ritkábban megélt hála',c:'#f59e0b'};
makeTest({
  id:'gq6',key:'gq6-responses-v1',name:'Hála (GQ-6)',c1:'#d4a017',c2:'#e11d48',
  tab:'Hála',tabSub:'GQ-6 · 6 item',scale:AGREE7,
  header:{status:'valid',statusText:'Az eredeti skála validált · McCullough, Emmons & Tsang (2002) · a helyi fordítás nem validált',
    eyebrow:'Gratitude Questionnaire-6 · Michael E. McCullough & Robert A. Emmons',
    title:'Mennyire van jelen a <em style="color:#d4a017">hála</em>',
    lead:'A GQ-6 a hálát mint beállítódást méri: milyen gyakran, milyen erősen és hány dolog iránt érzel hálát. A kutatások szerint a hála az egyik legerősebb, gyakorlással is fejleszthető jóllét-forrás.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal? Két állítás fordított pontozású.</p><p>Összpontszám: 6–42. Tájékozódásként egy amerikai felnőtt minta eloszlása: 35 vagy alatta az alsó negyed, 39 felett a felső fél.</p>'},
  sections:[{title:'6 állítás',desc:'',items:[
    {s:'p',t:'Nagyon sok mindenért lehetek hálás az életemben.'},
    {s:'p',t:'Ha fel kellene sorolnom mindazt, amiért hálás vagyok, nagyon hosszú lista lenne.'},
    {s:'p',t:'Ha körülnézek a világban, nem sok mindent látok, amiért hálás lehetnék.',r:true},
    {s:'p',t:'Sokféle embernek vagyok hálás.'},
    {s:'p',t:'Ahogy idősödöm, egyre jobban meg tudom becsülni azokat az embereket, eseményeket és helyzeteket, amelyek az életem részei voltak.'},
    {s:'p',t:'Hosszú idő telhet el, mire hálát érzek valami vagy valaki iránt.',r:true}]}],
  score(R){const t=R.sum('p');return {total:t,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['Hála (GQ-6)',s.total,6,42]}};},
});
})();

/* ═══════════ 4. BPNSFS — ALAPSZÜKSÉGLETEK ═══════════ */
(function(){
const N={A:{name:'Autonómia',d:'szabadság, választás, a saját értékeid szerinti élet',color:'#2563eb'},R:{name:'Kapcsolódás',d:'szeretet, törődés, valahová tartozás',color:'#e11d48'},C:{name:'Kompetencia',d:'hatékonyság, ügyesség, a feladatok megoldása',color:'#d4a017'}};
const K=['A','R','C'];
makeTest({
  id:'bpns',key:'bpnsfs-responses-v1',name:'Alapszükségletek (BPNSFS)',c1:'#2563eb',c2:'#d4a017',
  tab:'Alapszükségletek',tabSub:'BPNSFS · 24 item',scale:BPN_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Chen és mtsai (2015) · a helyi fordítás nem validált',
    eyebrow:'Basic Psychological Need Satisfaction and Frustration Scale · önmeghatározás-elmélet',
    title:'Megkapják-e a <em style="color:#60a5fa">lelki alapszükségleteid</em>, amire szükségük van',
    lead:'Az önmeghatározás-elmélet (Deci & Ryan) szerint három lelki alapszükséglet van: <strong>autonómia</strong> (a saját döntéseid szerint élsz), <strong>kapcsolódás</strong> (fontos vagy valakinek, és ő neked) és <strong>kompetencia</strong> (ügyesnek, hatékonynak érzed magad). Mindhármat külön méri a kielégülés és a frusztráció oldaláról: a kettő nem ugyanaz.',
    intro:'<p><strong>Kitöltés:</strong> az életedre általában gondolva, mennyire igazak rád az alábbi állítások?</p><p>Eredmény: hat alskála, mindegyik 1–5 átlag. A kielégülés magasabb értéke, a frusztráció alacsonyabb értéke kedvező.</p>'},
  sections:[{title:'24 állítás',desc:'',items:[
    {s:'AS',t:'Úgy érzem, választhatok, és szabad vagyok abban, amibe belefogok.'},
    {s:'AF',t:'A legtöbb dologról, amit csinálok, úgy érzem, hogy „muszáj”.'},
    {s:'RS',t:'Úgy érzem, azoknak, akik fontosak nekem, én is fontos vagyok.'},
    {s:'RF',t:'Úgy érzem, kirekesztenek abból a csoportból, ahová tartozni szeretnék.'},
    {s:'CS',t:'Biztos vagyok benne, hogy jól tudom csinálni a dolgokat.'},
    {s:'CF',t:'Komolyan kételkedem abban, hogy jól tudom-e csinálni a dolgokat.'},
    {s:'AS',t:'Úgy érzem, a döntéseim azt tükrözik, amit valóban akarok.'},
    {s:'AF',t:'Úgy érzem, sok olyan dologra kényszerítenek, amit magamtól nem választanék.'},
    {s:'RS',t:'Kapcsolódom olyan emberekhez, akik törődnek velem, és akikkel én is törődöm.'},
    {s:'RF',t:'Úgy érzem, akik fontosak nekem, hidegek és távolságtartók velem.'},
    {s:'CS',t:'Ügyesnek érzem magam abban, amit csinálok.'},
    {s:'CF',t:'Sok teljesítményemben csalódott vagyok.'},
    {s:'AS',t:'Úgy érzem, a döntéseim azt fejezik ki, aki valójában vagyok.'},
    {s:'AF',t:'Nyomást érzek, hogy túl sok mindent csináljak.'},
    {s:'RS',t:'Közel érzem magam és kapcsolódom azokhoz, akik fontosak nekem.'},
    {s:'RF',t:'Az a benyomásom, hogy akikkel időt töltök, nem kedvelnek.'},
    {s:'CS',t:'Képesnek érzem magam arra, hogy elérjem a céljaimat.'},
    {s:'CF',t:'Bizonytalannak érzem magam a képességeimben.'},
    {s:'AS',t:'Úgy érzem, azt csinálom, ami valóban érdekel.'},
    {s:'AF',t:'A mindennapjaim kötelességek láncolatának tűnnek.'},
    {s:'RS',t:'Melegséget érzek azokkal, akikkel időt töltök.'},
    {s:'RF',t:'Úgy érzem, a kapcsolataim csak felszínesek.'},
    {s:'CS',t:'Úgy érzem, sikeresen meg tudok oldani nehéz feladatokat is.'},
    {s:'CF',t:'Kudarcnak érzem magam a hibáim miatt.'}]}],
  score(R){const o={};K.forEach(k=>{o[k+'S']=H.r2(R.mean(k+'S'));o[k+'F']=H.r2(R.mean(k+'F'));});return o;},
  sum(s){
    const worst=K.slice().sort((a,b)=>(s[a+'S']-s[a+'F'])-(s[b+'S']-s[b+'F']))[0];
    return {h:'Leginkább frusztrált: '+N[worst].name.toLowerCase(),d:Object.fromEntries(K.flatMap(k=>[[k+'S',[N[k].name+' – kielégülés',s[k+'S'],1,5]],[k+'F',[N[k].name+' – frusztráció',s[k+'F'],1,5]]]))};
  },
});
})();

}
