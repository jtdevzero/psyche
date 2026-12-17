import {makeTest,H} from '../engine.mjs'

{


const SCALE5=[{v:1,l:'egyáltalán nem'},{v:2,l:'inkább nem'},{v:3,l:'részben'},{v:4,l:'inkább igen'},{v:5,l:'teljesen'}];

/* ═══════════ 1. SCHWARTZ PVQ-21 ═══════════ */
(function(){
const V={
  SD:{name:'Önirányítás',en:'Self-Direction',color:'#a78bfa',ho:'OC',desc:'Független gondolkodás és cselekvés, választás, alkotás, felfedezés.'},
  ST:{name:'Stimuláció',en:'Stimulation',color:'#f472b6',ho:'OC',desc:'Izgalom, újdonság, kihívás az életben.'},
  HE:{name:'Hedonizmus',en:'Hedonism',color:'#fb7185',ho:'OC',desc:'Öröm, élvezet, érzéki kielégülés.'},
  AC:{name:'Teljesítmény',en:'Achievement',color:'#fbbf24',ho:'SE',desc:'Személyes siker, a kompetencia bizonyítása a társas mércék szerint.'},
  PO:{name:'Hatalom',en:'Power',color:'#f97316',ho:'SE',desc:'Társas státusz, presztízs, kontroll emberek és erőforrások felett.'},
  SE:{name:'Biztonság',en:'Security',color:'#60a5fa',ho:'CO',desc:'A társadalom, a kapcsolatok és az én biztonsága, harmóniája, stabilitása.'},
  CO:{name:'Konformitás',en:'Conformity',color:'#818cf8',ho:'CO',desc:'Olyan cselekvések kerülése, amelyek másokat felzaklatnak vagy normát sértenek.'},
  TR:{name:'Hagyomány',en:'Tradition',color:'#94a3b8',ho:'CO',desc:'A kultúra, a vallás vagy a család szokásainak tisztelete és vállalása.'},
  BE:{name:'Jóindulat',en:'Benevolence',color:'#34d399',ho:'ST',desc:'A közeli emberek jóllétének megőrzése és növelése.'},
  UN:{name:'Univerzalizmus',en:'Universalism',color:'#2dd4bf',ho:'ST',desc:'Megértés, tolerancia, minden ember és a természet jólléte.'}
};
const HO={
  OC:{name:'Nyitottság a változásra',color:'#a78bfa',keys:['SD','ST','HE']},
  SE:{name:'Önérvényesítés',color:'#fbbf24',keys:['AC','PO']},
  CO:{name:'Megőrzés',color:'#60a5fa',keys:['SE','CO','TR']},
  ST:{name:'Önmeghaladás',color:'#34d399',keys:['BE','UN']}
};
const PVQ_SCALE=[{v:1,l:'egyáltalán nem hasonlít'},{v:2,l:'nem hasonlít'},{v:3,l:'kicsit hasonlít'},{v:4,l:'valamennyire'},{v:5,l:'hasonlít'},{v:6,l:'nagyon hasonlít'}];
makeTest({
  id:'pvq',key:'pvq21-responses-v1',name:'Schwartz-értékek (PVQ-21)',c1:'#fbbf24',c2:'#f59e0b',
  tab:'Értékek',tabSub:'Schwartz PVQ-21 · 21 item',scale:PVQ_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · European Social Survey-változat · a helyi fordítás nem validált',
    eyebrow:'Portrait Values Questionnaire · Schwartz (1992, 2003) · ESS',
    title:'Mit tartasz <em style="color:#fbbf24">valóban fontosnak</em>',
    lead:'Shalom Schwartz értékelmélete a legszélesebb körben tesztelt értékmodell: 80+ országban igazolták, hogy <strong>10 alapérték</strong> kör alakban rendeződik. A szomszédos értékek összeférnek, a szemközti értékek feszülnek egymásnak. Nem azt méri, mit <em>mondasz</em> fontosnak, hanem hogy mennyire hasonlítasz olyan emberekre, akiknek ezek fontosak.',
    intro:'<p><strong>Kitöltés:</strong> minden állítás egy embert ír le. Döntsd el, <strong>mennyire hasonlít rád ez a személy</strong>. 1 = egyáltalán nem hasonlít · 6 = nagyon hasonlít.</p><p><strong>Pontozás:</strong> a válaszokat a saját átlagodhoz viszonyítva (centrálva) értékeljük, mert az értékek <em>egymáshoz képesti</em> sorrendje számít, nem az, hogy általában magasra vagy alacsonyra pontozol.</p>'},
  sections:[{title:'Mennyire hasonlít rád ez a személy?',desc:'21 portré.',items:[
    {s:'SD',t:'Fontos számára, hogy új ötletekkel álljon elő és kreatív legyen. Szereti a dolgokat a saját, eredeti módján csinálni.'},
    {s:'PO',t:'Fontos számára, hogy gazdag legyen. Sok pénzt és drága dolgokat szeretne.'},
    {s:'UN',t:'Fontosnak tartja, hogy a világon minden embert egyenlően kezeljenek. Úgy gondolja, mindenkinek egyenlő esélyt kell kapnia az életben.'},
    {s:'AC',t:'Nagyon fontos számára, hogy megmutassa a képességeit. Azt szeretné, hogy az emberek csodálják azt, amit csinál.'},
    {s:'SE',t:'Fontos számára, hogy biztonságos környezetben éljen. Kerül mindent, ami veszélyeztetheti a biztonságát.'},
    {s:'ST',t:'Szereti a meglepetéseket, és mindig új dolgokat keres, amiket csinálhat. Fontosnak tartja, hogy sokféle dolgot kipróbáljon az életben.'},
    {s:'CO',t:'Úgy gondolja, az embereknek azt kell tenniük, amit mondanak nekik. Szerinte mindig be kell tartani a szabályokat, akkor is, ha senki sem figyel.'},
    {s:'UN',t:'Fontos számára, hogy meghallgassa a tőle különböző embereket. Akkor is meg akarja érteni őket, ha nem ért velük egyet.'},
    {s:'TR',t:'Fontos számára, hogy alázatos és szerény legyen. Igyekszik nem magára vonni a figyelmet.'},
    {s:'HE',t:'Fontos számára, hogy jól érezze magát. Szereti kényeztetni magát.'},
    {s:'SD',t:'Fontos számára, hogy maga döntsön arról, mit csinál. Szeret szabad lenni, és nem függeni másoktól.'},
    {s:'BE',t:'Nagyon fontos számára, hogy segítsen a körülötte élőknek. Törődni akar a jóllétükkel.'},
    {s:'AC',t:'Fontos számára, hogy nagyon sikeres legyen. Reméli, hogy az emberek elismerik az eredményeit.'},
    {s:'SE',t:'Fontos számára, hogy az állam minden fenyegetéssel szemben garantálja a biztonságát. Azt akarja, hogy az állam erős legyen, és meg tudja védeni a polgárait.'},
    {s:'ST',t:'Kalandokat keres, és szeret kockázatot vállalni. Izgalmas életet szeretne.'},
    {s:'CO',t:'Fontos számára, hogy mindig helyesen viselkedjen. El akarja kerülni, hogy bármit tegyen, amit mások helytelennek tartanának.'},
    {s:'PO',t:'Fontos számára, hogy mások tiszteljék. Azt akarja, hogy az emberek azt tegyék, amit mond.'},
    {s:'BE',t:'Fontos számára, hogy hűséges legyen a barátaihoz. Oda akarja adni magát a hozzá közel állóknak.'},
    {s:'UN',t:'Erősen hiszi, hogy az embereknek vigyázniuk kell a természetre. Fontos számára a környezet védelme.'},
    {s:'TR',t:'Fontos számára a hagyomány. Igyekszik követni a vallása vagy a családja által átadott szokásokat.'},
    {s:'HE',t:'Minden alkalmat megragad, hogy jól szórakozzon. Fontos számára, hogy olyan dolgokat csináljon, amelyek örömet okoznak neki.'}]}],
  score(R){
    const mrat=R.allMean();const o={mrat:H.r2(mrat),raw:{},c:{},ho:{}};
    Object.keys(V).forEach(k=>{o.raw[k]=H.r2(R.mean(k));o.c[k]=H.r2(R.mean(k)-mrat);});
    Object.keys(HO).forEach(k=>{const vals=R.items.filter(i=>HO[k].keys.includes(i.s)).map(i=>i.v);o.ho[k]=H.r2(H.mean(vals)-mrat);});
    return o;},
  sum(s){const k=Object.keys(V).sort((a,b)=>s.c[b]-s.c[a]);const d=Object.fromEntries(Object.keys(V).map(x=>[x,[V[x].name,s.c[x],-3,3]]));Object.keys(HO).forEach(x=>d['ho_'+x]=[HO[x].name,s.ho[x],-3,3]);return {h:k.slice(0,3).map(x=>V[x].name).join(', '),d};},
});
})();

/* ═══════════ 2. NÉGY TENDENCIA (Rubin-modell) ═══════════ */
(function(){
const T={
  U:{name:'Megfelelő',en:'Upholder',color:'#34d399',rule:'Teljesíti a külső és a belső elvárásokat is.',
    desc:'Tudja, mit várnak tőle, és teljesíti, a saját magának tett ígéreteket is. Fegyelmezett, megbízható, önjáró.',
    risk:'Merevség, szorongás, ha szabályt szeg (akár értelmetlent is), és türelmetlenség a „nem teljesítőkkel”.',
    strat:['Tiszta, leírt szabályok és ütemterv: nálad a kimondott szabály maga a motor.','Tervezz be tudatosan „szabálytalan” időt, különben a rutin rabja leszel.','Kérdezd meg: ezt a szabályt azért tartom, mert jó, vagy csak azért, mert szabály?']},
  Q:{name:'Kérdező',en:'Questioner',color:'#60a5fa',rule:'Minden elvárást megkérdőjelez, és csak azt teljesíti, amit megindokoltnak tart. Így minden elvárásból belső elvárás lesz.',
    desc:'A logika, a hatékonyság és az igazolás hajtja. Ha meggyőződött, rendíthetetlen, ha nem, semmi nem mozdítja.',
    risk:'Elemzési bénultság: a tökéletes információ keresése helyettesíti a döntést. Mások szemében nehézkes lehet.',
    strat:['Minden célnál írd le a MIÉRT-et: nálad ez a motor.','Adj magadnak kutatási határidőt („péntekig gyűjtök, utána döntök”).','Ha elakadsz, kérdezd meg: a hiányzó információ tényleg megváltoztatná a döntést?']},
  O:{name:'Kötelességtudó',en:'Obliger',color:'#fbbf24',rule:'A külső elvárásokat könnyen teljesíti, a belsőket (saját magának tett ígéreteket) nehezen.',
    desc:'Ha más számít rá, általában teljesít. Ha csak saját magának ígérte, a terv könnyebben elakad. Rubin szerint ez a leggyakoribb tendencia.',
    risk:'Kiégés és „kötelességtudó lázadás”: sok évnyi mások kiszolgálása után hirtelen, látszólag ok nélkül megtagad valamit.',
    strat:['<strong>Külső elszámoltathatóság</strong> minden saját célhoz: edzőtárs, coach, nyilvános vállalás, fizetett határidő.','Keretezd át: „nem magamért csinálom, hanem hogy példát mutassak / hogy ne hagyjam cserben azokat, akik rám számítanak”.','Figyeld a lázadás előjeleit: a neheztelés jelzi, hogy túl sokat adsz.']},
  R:{name:'Lázadó',en:'Rebel',color:'#fb7185',rule:'Ellenáll a külső és a belső elvárásoknak is. Azt teszi, amit most akar, a maga módján.',
    desc:'A szabadság, a választás és az identitás hajtja. Ha megmondják, mit tegyen, pont azt nem akarja, akkor sem, ha saját magának mondta.',
    risk:'A hosszú távú célok, rutinok és határidők tartós nehézséget jelentenek. Környezete kiszámíthatatlannak láthatja.',
    strat:['Identitáskeretezés: nem „edzenem kell”, hanem „olyan ember vagyok, aki mozog”.','Választás, nem kötelesség: adj magadnak több opciót, és döntsd el a pillanatban.','Kihívásként fogalmazd meg: „Szerintük nem tudom megcsinálni. Majd meglátjuk.”']}
};
const Q=[
  ['Újévi fogadalmat teszel. Mi történik általában?',{U:'Ha elhatároztam, tartom. Tulajdonképpen fogadalom nélkül is tartanám.',Q:'Csak akkor vállalok, ha értelmét látom. A január 1. amúgy is önkényes dátum.',O:'Lelkesen kezdem, de ha senki nem számít rám, lassan elhal.',R:'Nem szeretem a fogadalmakat: megkötnek, és épp ettől nem akarom.'}],
  ['Egy ügyfél vagy a főnököd határidőt ad egy feladatra.',{U:'Határidőre megcsinálom, gond nélkül.',Q:'Megcsinálom, ha látom, miért pont akkor kell. Ha nem, rákérdezek.',O:'Megcsinálom, sőt, a külső határidő a legjobb motivációm.',R:'Ha kötelezőnek érzem, ellenállok. Akkor csinálom meg, amikor én akarom.'}],
  ['Saját magadnak tűzöl ki egy célt (pl. heti 3 edzés), és senki nem ellenőriz.',{U:'Tartom, mert megígértem magamnak.',Q:'Tartom, ha meggyőztem magam, hogy ez a legjobb terv.',O:'Nehezen tartom. Kell egy edzőtárs, vagy valaki, aki számon kér.',R:'Akkor edzek, ha kedvem van. A „heti 3” nekem már teher.'}],
  ['Valaki azt mondja: „Ezt így szokás csinálni.”',{U:'Rendben, ha ez a szabály, követem.',Q:'Miért? Ha nincs jó indok, a saját módomon csinálom.',O:'Követem, főleg ha zavarna másokat, ha nem tenném.',R:'Pont ettől lesz kedvem máshogy csinálni.'}],
  ['Mi fáraszt ki leginkább?',{U:'Ha mások nem tartják be a megállapodást vagy a szabályokat.',Q:'Az önkényes, megindokolatlan döntések és a pazarlás.',O:'Hogy mindig másoknak teszek eleget, és magamra nem marad időm.',R:'Ha megmondják, mit csináljak és mikor.'}],
  ['Mit mondanak rólad a közeli ismerőseid?',{U:'Megbízható, fegyelmezett, néha kicsit merev.',Q:'Sokat kérdez, mindennek alaposan utánanéz.',O:'Mindig lehet rá számítani, de magát elhanyagolja.',R:'Szabad szellem, nem lehet rá semmit ráerőltetni.'}],
  ['A csapatban egy új szoftvert kell bevezetni.',{U:'A bevezetési terv szerint megtanulom.',Q:'Előbb utánanézek: tényleg ez a legjobb eszköz?',O:'Megtanulom, mert a csapat számít rám.',R:'Ha rám erőltetik, a régi módszernél maradok, ameddig lehet.'}],
  ['Hogyan viszonyulsz a teendőlistákhoz?',{U:'Imádom, a kipipálás a legjobb érzés.',Q:'Csak akkor használom, ha tényleg hatékonyabbá tesz.',O:'Akkor működik, ha valakinek be is kell számolnom róla.',R:'Ha leírom, onnantól már nem akarom megcsinálni.'}],
  ['Az orvosod életmódváltást javasol.',{U:'Követem a javaslatot.',Q:'Elolvasom a kutatásokat, és ha meggyőznek, csinálom.',O:'Nekem az segít, ha a családom vagy egy csoport is benne van.',R:'Ha én döntöm el, hogy akarom, megy. Ha előírják, nem.'}],
  ['Mi a legerősebb motivátorod?',{U:'A kötelesség és a saját mércém.',Q:'A logika és az indoklás.',O:'Az elszámoltathatóság és mások elvárásai.',R:'A szabadság, a választás és az, hogy ki vagyok.'}],
  ['Ha megszegsz egy megállapodást, annak oka leginkább…',{U:'Ritkán szegem meg. Ha mégis, erős bűntudatom van.',Q:'Menet közben rájöttem, hogy nincs értelme.',O:'Mások dolga előrébb került.',R:'Nem volt kedvem, és nekem ez elég ok.'}],
  ['Egy kolléga önkényesen előír egy új folyamatot.',{U:'Betartom, ha hivatalos.',Q:'Addig kérdezek, amíg nem kapok meggyőző választ.',O:'Betartom, hogy ne legyen konfliktus, de bosszant.',R:'Keresek egy kerülő utat.'}]
];
const codes=['U','Q','O','R'];
makeTest({
  id:'ft',key:'four-tendencies-responses-v1',name:'Négy tendencia',c1:'#60a5fa',c2:'#818cf8',
  tab:'Négy tendencia',tabSub:'Rubin-modell · 12 helyzet',
  header:{status:'model',statusText:'Modell-alapú saját helyzetkérdőív · nem Rubin hivatalos kvíze',
    eyebrow:'The Four Tendencies · Gretchen Rubin (2017)',
    title:'Hogyan reagálsz az <em style="color:#60a5fa">elvárásokra</em>',
    lead:'Rubin keretrendszere egyetlen kérdésre épít: hogyan reagálsz a <strong>külső elvárásokra</strong> (határidő, kérés, szabály) és a <strong>belső elvárásokra</strong> (saját magadnak tett ígéretek)? A két igen/nem válasz négy tendenciát ad. Ez az egyik leggyakorlatiasabb eszköz arra, <em>miért nem tartod be a saját terveidet</em>.',
    intro:'<p><strong>Fontos:</strong> a keretrendszer nem tudományosan validált, pszichometriai kutatás alig van róla. Hasznos önmegfigyelési modell. Rubin hivatalos kvíze szerzői jogvédett, ez <strong>saját, 12 helyzetből álló változat</strong>.</p><p><strong>Kitöltés:</strong> mindegyik helyzetnél válaszd azt, ami <em>ténylegesen</em> történni szokott, ne azt, amit szeretnél.</p>'},
  sections:[{title:'12 helyzet',desc:'Egy válasz helyzetenként.',items:Q.map(([t,o],i)=>{
    const rot=codes.slice(i%4).concat(codes.slice(0,i%4));
    return {t,opts:rot.map(c=>({t:o[c],s:c}))};})}],
  score(R){const c={U:0,Q:0,O:0,R:0};R.picks.forEach(p=>c[p.opt.s]++);
    const sorted=codes.slice().sort((a,b)=>c[b]-c[a]);
    return {counts:c,primary:sorted[0],secondary:sorted[1],outer:c.U+c.O,inner:c.U+c.Q};},
  sum(s){return {h:T[s.primary].name+' ('+T[s.primary].en+')',d:Object.fromEntries(codes.map(x=>[x,[T[x].name,s.counts[x],0,12]])),x:{primary:s.primary,secondary:s.secondary}};},
});
})();

/* ═══════════ 3. CSELEKVÉSI MÓDOK (Kolbe-modell) ═══════════ */
(function(){
const M={
  ff:{name:'Tényfeltáró',en:'Fact Finder',color:'#60a5fa',
    init:'Kezdeményező: információgyűjtéssel indítasz. Adatok, háttér, precedens, pontos definíció nélkül nem mozdulsz.',
    acc:'Rugalmas: annyi információt gyűjtesz, amennyi a helyzethez kell, se többet, se kevesebbet.',
    prev:'Ellenálló: egyszerűsítesz, a lényegre ugrasz, a részletek elvesznek. Mások túl felületesnek vagy elhamarkodottnak találhatják a döntéseidet.'},
  ft:{name:'Rendszerező',en:'Follow Thru',color:'#34d399',
    init:'Kezdeményező: struktúrát, rendszert, sorrendet építesz. Egy dolgot végigviszel, mielőtt a következőbe kezdesz.',
    acc:'Rugalmas: alkalmazkodsz a meglévő rendszerekhez, és szükség esetén szervezel.',
    prev:'Ellenálló: a rendszerek megkötnek, egyszerre sok szálon futsz, nem sorrendben. Gyakori ára: sok elkezdett, kevés lezárt dolog.'},
  qs:{name:'Gyorsindító',en:'Quick Start',color:'#fbbf24',
    init:'Kezdeményező: kísérletezel, improvizálsz, kockázatot vállalsz, határidő-nyomás alatt pörögsz. Sok indítás.',
    acc:'Rugalmas: nyitott vagy a változásra, de nem kergeted.',
    prev:'Ellenálló: stabilizálsz, a kockázatot csökkented, és a rögtönzést kerülöd. Kell a terv, mielőtt lépsz.'},
  im:{name:'Megvalósító',en:'Implementor',color:'#fb7185',
    init:'Kezdeményező: kézzel, fizikailag, térben gondolkodsz. Prototípus, modell, tárgy kell ahhoz, hogy megérts valamit.',
    acc:'Rugalmas: ha kell, fizikailag is dolgozol, de nem ez a fő csatornád.',
    prev:'Ellenálló: fejben, fogalmakban, digitálisan dolgozol. A kézzelfogható megvalósítást inkább delegálod.'}
};
makeTest({
  id:'kolbe',key:'action-modes-responses-v1',name:'Cselekvési módok',c1:'#fbbf24',c2:'#fb7185',
  tab:'Cselekvési módok',tabSub:'Kolbe-modell · 24 item',scale:SCALE5,
  header:{status:'model',statusText:'Modell-alapú saját itemkészlet · nem a hivatalos Kolbe A Index',
    eyebrow:'Konatív cselekvési módok · Kathy Kolbe (1990) modellje alapján',
    title:'Hogyan <em style="color:#fbbf24">kezdesz neki</em>',
    lead:'Kolbe a gondolkodás (kogníció) és az érzelmek (affektus) mellett a <strong>konációt</strong> méri: az ösztönös cselekvési módot, azt, <em>ahogyan</em> nekiállsz valaminek, ha szabad kezet kapsz. Négy mód van, mindegyikben lehetsz <strong>kezdeményező</strong> (7–10), <strong>rugalmas</strong> (4–6) vagy <strong>ellenálló</strong> (1–3). Egyik sem jobb a másiknál.',
    intro:'<p><strong>Fontos:</strong> a hivatalos Kolbe A Index fizetős, kényszerválasztós, szerzői jogvédett eszköz (kolbe.com). Ez <strong>saját, a négy módra írt 24 tételes Likert-változat</strong>, az 1–10-es skálára vetítve. Tájékoztató profil, nem Kolbe-eredmény.</p><p><strong>Kitöltés:</strong> arra gondolj, hogyan cselekszel, amikor <em>szabadon</em> csinálhatod a magad módján, ne arra, hogyan „kell” a munkahelyen. 1 = egyáltalán nem · 5 = teljesen.</p>'},
  sections:[{title:'Amikor szabad kezet kapok…',desc:'24 állítás, négy móddal keverve. Néhány fordított pontozású.',items:[
    {s:'ff',t:'Döntés előtt alaposan utánajárok minden részletnek.'},
    {s:'ft',t:'Rendszereket, sablonokat, folyamatokat építek.'},
    {s:'qs',t:'Szívesen belevágok új dolgokba akkor is, ha még nem látom a végét.'},
    {s:'im',t:'Szívesen dolgozom a kezemmel, fizikai tárgyakkal.'},
    {s:'ff',t:'Szeretek adatokat, hátteret, korábbi példákat gyűjteni.'},
    {s:'ft',t:'Egy dolgot végigviszek, mielőtt a következőbe kezdek.'},
    {s:'qs',t:'Improvizálok, menet közben találom ki a megoldást.'},
    {s:'im',t:'Modellt vagy prototípust építek, hogy megértsek valamit.'},
    {s:'ff',t:'Inkább a lényeg érdekel, a részletek untatnak.',r:true},
    {s:'ft',t:'A rendszerek és beosztások megkötnek.',r:true},
    {s:'qs',t:'Határidő-nyomás alatt dolgozom a legjobban.'},
    {s:'im',t:'Tartós, kézzelfogható eredményt akarok létrehozni.'},
    {s:'ff',t:'Kevés információ alapján is gyorsan döntök.',r:true},
    {s:'ft',t:'Egyszerre sok dolgot csinálok, nem sorban.',r:true},
    {s:'qs',t:'Kísérletezem és kockázatot vállalok, hogy kiderüljön, mi működik.'},
    {s:'im',t:'Inkább fejben vagy digitálisan dolgozom, mint fizikailag.',r:true},
    {s:'ff',t:'Összehasonlítom az opciókat, mielőtt választok.'},
    {s:'ft',t:'Ütemtervet készítek, és a lépések logikus sorrendjére figyelek.'},
    {s:'qs',t:'Nem szeretek rögtönözni, kell a terv, mielőtt lépek.',r:true},
    {s:'im',t:'Nem vagyok ügyes a kézzel végzett feladatokban.',r:true},
    {s:'ff',t:'Pontosan, precízen fogalmazok, és ezt másoktól is elvárom.'},
    {s:'ft',t:'Zavar, ha a dolgok nincsenek a helyükön.'},
    {s:'qs',t:'A bizonytalanság megterhel, stabilitást keresek.',r:true},
    {s:'im',t:'A tér, a mozgás, az anyagok és a szerszámok érdekelnek.'}]}],
  score(R){const o={};Object.keys(M).forEach(k=>{const m=R.mean(k);o[k]=Math.round((m-1)/4*9+1);});return o;},
  sum(s){return {h:'Profil: '+Object.keys(M).map(k=>s[k]).join('–'),d:Object.fromEntries(Object.keys(M).map(k=>[k,[M[k].name,s[k],1,10]]))};},
});
})();

/* ═══════════ 4. MEQ — REGGELI/ESTI KRONOTÍPUS ═══════════ */
(function(){
const o=(t,v)=>({t,v});
const ITEMS=[
  {t:'Ha teljesen szabadon tervezhetnéd a napod, mikor kelnél fel?',opts:[o('5:00 – 6:30',5),o('6:30 – 7:45',4),o('7:45 – 9:45',3),o('9:45 – 11:00',2),o('11:00 – 12:00 (vagy később)',1)]},
  {t:'Ha teljesen szabadon tervezhetnéd az estéd, mikor feküdnél le?',opts:[o('20:00 – 21:00',5),o('21:00 – 22:15',4),o('22:15 – 0:30',3),o('0:30 – 1:45',2),o('1:45 – 3:00 (vagy később)',1)]},
  {t:'Ha reggel adott időpontban kell kelned, mennyire függsz az ébresztőórától?',opts:[o('Egyáltalán nem',4),o('Kicsit',3),o('Eléggé',2),o('Nagyon',1)]},
  {t:'Mennyire könnyű reggel felkelned (ha nem váratlanul ébresztenek)?',opts:[o('Egyáltalán nem könnyű',1),o('Nem túl könnyű',2),o('Elég könnyű',3),o('Nagyon könnyű',4)]},
  {t:'Mennyire vagy éber az ébredés utáni első fél órában?',opts:[o('Egyáltalán nem',1),o('Kicsit',2),o('Elég éber',3),o('Nagyon éber',4)]},
  {t:'Mennyire vagy éhes az ébredés utáni első fél órában?',opts:[o('Egyáltalán nem',1),o('Kicsit',2),o('Elég éhes',3),o('Nagyon éhes',4)]},
  {t:'Hogyan érzed magad az ébredés utáni első fél órában?',opts:[o('Nagyon fáradt',1),o('Elég fáradt',2),o('Elég friss',3),o('Nagyon friss',4)]},
  {t:'Ha másnap nincs semmi dolgod, a szokásoshoz képest mikor fekszel le?',opts:[o('Ritkán vagy soha nem később',4),o('Kevesebb mint 1 órával később',3),o('1–2 órával később',2),o('Több mint 2 órával később',1)]},
  {t:'Egy barátod heti kétszer reggel 7 és 8 között edzést javasol. Milyen formában lennél?',opts:[o('Jó formában',4),o('Elfogadható formában',3),o('Nehezen menne',2),o('Nagyon nehezen menne',1)]},
  {t:'Este hány órakor érzed magad fáradtnak, alvásra késznek?',opts:[o('20:00 – 21:00',5),o('21:00 – 22:15',4),o('22:15 – 0:45',3),o('0:45 – 2:00',2),o('2:00 – 3:00',1)]},
  {t:'Egy 2 órás, szellemileg megterhelő vizsgán akarsz a csúcson lenni. Melyik idősávot választod?',opts:[o('8:00 – 10:00',6),o('11:00 – 13:00',4),o('15:00 – 17:00',2),o('19:00 – 21:00',0)]},
  {t:'Ha este 23:00-kor feküdnél le, mennyire lennél fáradt?',opts:[o('Egyáltalán nem',0),o('Kicsit',2),o('Elég fáradt',3),o('Nagyon fáradt',5)]},
  {t:'Egy alkalommal a szokásosnál több órával később fekszel le, de másnap nem kell adott időben kelned. Mi a legvalószínűbb?',opts:[o('A szokott időben ébredek, és nem alszom vissza',4),o('A szokott időben ébredek, utána szundikálok',3),o('A szokott időben ébredek, de visszaalszom',2),o('Csak a szokásosnál később ébredek',1)]},
  {t:'Egy éjjel hajnali 4 és 6 között ébren kell lenned (pl. ügyelet). Másnap nincs dolgod. Mit csinálsz?',opts:[o('Csak az ügyelet után fekszem le',1),o('Előtte szundítok, utána alszom',2),o('Előtte jól kialszom magam, utána szundítok',3),o('Csak előtte alszom',4)]},
  {t:'2 óra nehéz fizikai munkát kell végezned. Melyik idősávot választanád?',opts:[o('8:00 – 10:00',4),o('11:00 – 13:00',3),o('15:00 – 17:00',2),o('19:00 – 21:00',1)]},
  {t:'Heti kétszer 22:00 és 23:00 között kellene edzened. Milyen formában lennél?',opts:[o('Jó formában',1),o('Elfogadható formában',2),o('Nehezen menne',3),o('Nagyon nehezen menne',4)]},
  {t:'Szabadon választhatod meg az 5 órás munkaidőd kezdetét (a munka érdekes, teljesítmény szerint fizetnek). Mikor kezdenéd?',opts:[o('4:00 és 8:00 között',5),o('8:00 és 9:00 között',4),o('9:00 és 14:00 között',3),o('14:00 és 17:00 között',2),o('17:00 és 4:00 között',1)]},
  {t:'Szerinted a nap melyik szakaszában érzed magad a legjobban?',opts:[o('5:00 – 8:00',5),o('8:00 – 10:00',4),o('10:00 – 17:00',3),o('17:00 – 22:00',2),o('22:00 – 5:00',1)]},
  {t:'Az emberek „reggeli” és „esti” típusúak. Te melyiknek tartod magad?',opts:[o('Egyértelműen reggeli típus',6),o('Inkább reggeli, mint esti',4),o('Inkább esti, mint reggeli',2),o('Egyértelműen esti típus',0)]}
];
const CAT=[
  {min:70,name:'Határozottan reggeli típus',en:'Definite morning',color:'#fbbf24',peak:'kb. 6:00–10:00',
    desc:'A tested korán ébred, és a délelőtti órákban vagy a csúcson. Este korán fáradsz, a késői programok sokba kerülnek.'},
  {min:59,name:'Mérsékelten reggeli típus',en:'Moderate morning',color:'#f59e0b',peak:'kb. 7:30–11:30',
    desc:'Reggel viszonylag könnyen indulsz, a délelőtt a legjobb szellemi idősávod. Rugalmas vagy, de a korai ritmus a természetes.'},
  {min:42,name:'Köztes típus',en:'Intermediate',color:'#34d399',peak:'kb. 9:30–13:30',
    desc:'Nincs szélsőséges preferenciád, így ez a legrugalmasabb kronotípus. A csúcsod jellemzően késő délelőtt van.'},
  {min:31,name:'Mérsékelten esti típus',en:'Moderate evening',color:'#818cf8',peak:'kb. 11:00–14:00 és késő délután',
    desc:'Reggel lassan indulsz, a délután és a kora este erősebb. A korai kötelezettségek tartós alvásadósságot okozhatnak.'},
  {min:0,name:'Határozottan esti típus',en:'Definite evening',color:'#a78bfa',peak:'kb. 16:00–22:00',
    desc:'A belső órád jelentősen késik. A 9–5-ös ritmus számodra folyamatos „társas jet-lag”: a biológiai és a társadalmi idő eltérése.'}
];
makeTest({
  id:'meq',key:'meq-responses-v1',name:'Kronotípus (MEQ)',c1:'#818cf8',c2:'#a78bfa',
  tab:'Kronotípus',tabSub:'MEQ · 19 item',
  header:{status:'valid',statusText:'Az eredeti skála validált · Horne & Östberg (1976) · a helyi fordítás nem validált',
    eyebrow:'Morningness–Eveningness Questionnaire · Horne & Östberg (1976)',
    title:'Mikor vagy a <em style="color:#818cf8">csúcson</em>',
    lead:'A MEQ a kronobiológia legtöbbet használt önkitöltős eszköze. Megmutatja, hová esik a <strong>belső órád</strong> a reggeli–esti skálán. A kronotípusban az örökletes hajlam is szerepet játszik, de a fény, a rutin és az életkor is alakítja: nem pusztán akarat kérdése, ezért érdemes a munkarendet, ahol lehet, a saját ritmusodhoz is igazítani.',
    intro:'<p><strong>Kitöltés:</strong> arra gondolj, hogyan érezted magad <strong>az elmúlt néhány hétben</strong>, és hogyan döntenél, ha teljesen szabad lennél. Ne a jelenlegi kötelező napirended alapján válaszolj.</p><p>Összpontszám: 16–86. A magasabb érték reggelibb típust jelez.</p>'},
  sections:[{title:'19 kérdés',desc:'Egy válasz kérdésenként.',items:ITEMS}],
  score(R){const total=H.sum(R.picks.map(p=>p.opt.v));const cat=CAT.find(c=>total>=c.min);return {total,cat:cat.name};},
  sum(s){return {h:s.cat,d:{total:['MEQ-pontszám',s.total,16,86]}};},
});
})();

}
