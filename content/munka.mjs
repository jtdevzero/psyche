import {makeTest,H} from '../engine.mjs'

{


/* XV. Munka és célok — Utrechti munkahelyi bevonódás skála (UWES-9), Rövid Grit-skála (Grit-S), Rövid „Almost Perfect” skála (SAPS).
   A magyar szöveg saját fordítás. Az UWES és a Grit-S nem kereskedelmi célra ingyenesen használható. */
const UWES_SCALE=[{v:0,l:'soha'},{v:1,l:'szinte soha · évente néhányszor'},{v:2,l:'ritkán · havonta egyszer'},{v:3,l:'néha · havonta néhányszor'},{v:4,l:'gyakran · hetente'},{v:5,l:'nagyon gyakran · hetente többször'},{v:6,l:'mindig · minden nap'}];
const GRIT_SCALE=[{v:1,l:'egyáltalán nem jellemző rám'},{v:2,l:'nem nagyon jellemző'},{v:3,l:'kissé jellemző'},{v:4,l:'nagyrészt jellemző'},{v:5,l:'nagyon jellemző rám'}];
const SAPS_SCALE=[{v:1,l:'egyáltalán nem értek egyet'},{v:2,l:'nem értek egyet'},{v:3,l:'inkább nem'},{v:4,l:'semleges'},{v:5,l:'inkább igen'},{v:6,l:'egyetértek'},{v:7,l:'teljesen egyetértek'}];

/* ═══════════ 1. UWES-9 — MUNKAHELYI BEVONÓDÁS ═══════════ */
(function(){
/* Schaufeli & Bakker (2003) kézikönyv, UWES-9 összátlag: ≤1,77 nagyon alacsony · ≤2,88 alacsony · ≤4,66 átlagos · ≤5,50 magas · fölötte nagyon magas */
const band=m=>m>5.5?{l:'Nagyon magas bevonódás',c:'#10b981'}:m>4.66?{l:'Magas bevonódás',c:'#34d399'}:m>2.88?{l:'Átlagos bevonódás',c:'#60a5fa'}:m>1.77?{l:'Alacsony bevonódás',c:'#f59e0b'}:{l:'Nagyon alacsony bevonódás',c:'#e11d48'};
const C={VI:{name:'Lendület',color:'#d4a017',d:'energia és kitartás munka közben'},DE:{name:'Elkötelezettség',color:'#10b981',d:'lelkesedés, büszkeség, értelem'},AB:{name:'Elmélyülés',color:'#2563eb',d:'teljes figyelem, „flow”'}};
makeTest({
  id:'uwes',key:'uwes9-responses-v1',name:'Munkahelyi bevonódás (UWES-9)',c1:'#10b981',c2:'#d4a017',
  tab:'Bevonódás',tabSub:'UWES-9 · 9 item',scale:UWES_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Schaufeli, Bakker & Salanova (2006) · a helyi fordítás nem validált',
    eyebrow:'Utrecht Work Engagement Scale · rövid, 9 tételes változat',
    title:'Mennyire <em style="color:#10b981">töltődsz</em> a munkádban',
    lead:'A munkahelyi bevonódás a kiégés pozitív ellentéte: energikus, elkötelezett, elmélyült viszony a munkához. Három összetevője a <strong>lendület</strong>, az <strong>elkötelezettség</strong> és az <strong>elmélyülés</strong>. A vállalkozói munka, a tanulás vagy a fő elfoglaltságod is munkának számít.',
    intro:'<p><strong>Kitöltés:</strong> milyen gyakran érzed így magad a munkádban?</p><p>Eredmény: 0–6 átlag. A kézikönyv tájékozódó sávjai (nem magyar mintán): 2,88 alatt alacsony, 2,89–4,66 átlagos, 4,66 felett magas.</p>'},
  sections:[{title:'A munkádban',desc:'',items:[
    {s:'VI',t:'Munka közben csak úgy árad belőlem az energia.'},
    {s:'VI',t:'A munkámban erősnek és életerősnek érzem magam.'},
    {s:'DE',t:'Lelkes vagyok a munkámmal kapcsolatban.'},
    {s:'DE',t:'A munkám inspirál.'},
    {s:'VI',t:'Reggel, amikor felkelek, kedvem van dolgozni menni.'},
    {s:'AB',t:'Boldog vagyok, amikor intenzíven dolgozom.'},
    {s:'DE',t:'Büszke vagyok arra a munkára, amit végzek.'},
    {s:'AB',t:'Elmerülök a munkámban.'},
    {s:'AB',t:'Munka közben elragad a lendület.'}]}],
  score(R){const o={total:H.r2(R.allMean())};Object.keys(C).forEach(k=>o[k]=H.r2(R.mean(k)));return o;},
  sum(s){return {h:band(s.total).l,d:Object.assign({total:['Munkahelyi bevonódás (UWES-9)',s.total,0,6]},Object.fromEntries(Object.keys(C).map(k=>[k,[C[k].name,s[k],0,6]])))};},
});
})();

/* ═══════════ 2. GRIT-S — KITARTÁS ═══════════ */
(function(){
const band=m=>m>=4?{l:'Magas kitartás',c:'#34d399'}:m>=3?{l:'Közepes kitartás',c:'#60a5fa'}:{l:'Alacsony kitartás',c:'#f59e0b'};
const C={CI:{name:'Az érdeklődés állandósága',color:'#7c3aed'},PE:{name:'Erőfeszítés kitartása',color:'#d4a017'}};
makeTest({
  id:'grit',key:'grit-responses-v1',name:'Kitartás (Grit-S)',c1:'#d4a017',c2:'#7c3aed',
  tab:'Kitartás',tabSub:'Grit-S · 8 item',scale:GRIT_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Duckworth & Quinn (2009) · a helyi fordítás nem validált',
    eyebrow:'Short Grit Scale · Angela L. Duckworth & Patrick D. Quinn',
    title:'Mennyire <em style="color:#d4a017">tartasz ki</em> a céljaid mellett',
    lead:'A grit (állhatatosság) a hosszú távú célok iránti <strong>kitartás</strong> és <strong>szenvedély</strong> keveréke. Két összetevője: mennyire marad ugyanaz az érdeklődésed hónapokon, éveken át, és mennyire viszed végig az erőfeszítést akadályok ellenére.',
    intro:'<p><strong>Kitöltés:</strong> mennyire jellemzőek rád az alábbi állítások? Az érdeklődés állandóságára vonatkozó négy állítás fordított pontozású.</p><p>Eredmény: 1–5 átlag. Tájékozódó sávok: 3 alatt alacsony, 4 felett magas.</p>'},
  sections:[{title:'8 állítás',desc:'',items:[
    {s:'CI',t:'Az új ötletek és projektek néha elterelik a figyelmemet a korábbiakról.',r:true},
    {s:'PE',t:'A kudarcok nem vesznek el a kedvemtől.'},
    {s:'CI',t:'Előfordult, hogy egy ideig megszállottan foglalkoztam egy ötlettel vagy projekttel, de aztán elvesztettem iránta az érdeklődésemet.',r:true},
    {s:'PE',t:'Keményen dolgozom.'},
    {s:'CI',t:'Gyakran kitűzök egy célt, de később inkább egy másikat kezdek követni.',r:true},
    {s:'CI',t:'Nehezen tudok fókuszban maradni olyan projekteknél, amelyek befejezése néhány hónapnál tovább tart.',r:true},
    {s:'PE',t:'Amit elkezdek, azt befejezem.'},
    {s:'PE',t:'Szorgalmas vagyok.'}]}],
  score(R){return {total:H.r2(R.allMean()),CI:H.r2(R.mean('CI')),PE:H.r2(R.mean('PE'))};},
  sum(s){return {h:band(s.total).l,d:{total:['Kitartás (Grit-S)',s.total,1,5],CI:[C.CI.name,s.CI,1,5],PE:[C.PE.name,s.PE,1,5]}};},
});
})();

/* ═══════════ 3. SAPS — PERFEKCIONIZMUS ═══════════ */
(function(){
/* Rice, Richardson & Tueller (2014): magas mérce (S) és diszkrepancia (D), alskálánként 4–28. A profilhatárok itt tájékozódók: S ≥ 20, D ≥ 16. */
const P={
  mal:{l:'Megterhelő perfekcionizmus',c:'#e11d48',d:'Magas mércét állítasz, és közben gyakran érzed, hogy nem éred el. A kutatásokban ez a kombináció jár együtt a legtöbb stresszel, halogatással és lehangoltsággal: nem a magas mérce a gond, hanem az, hogy soha nem elég.'},
  ada:{l:'Magas mérce, elégedettséggel',c:'#10b981',d:'Magas mércét állítasz, és többnyire elégedett vagy azzal, amit elérsz. Ez a „magas mérce, megbocsátó hozzáállás” mintája, ami a kutatások szerint teljesítménnyel és jólléttel jár együtt.'},
  dis:{l:'Elégedetlenség magas mérce nélkül',c:'#f59e0b',d:'A mércéd nem kiemelkedően magas, mégis gyakran érzed, hogy nem vagy elég jó. Ilyenkor az elégedetlenség forrása inkább az önértékelés, mint az elvárás (lásd: RSES, SCS-SF).'},
  non:{l:'Nem perfekcionista',c:'#60a5fa',d:'Sem a mércéd nem kiemelkedően magas, sem az elégedetlenséged. Rugalmas viszonyban vagy a teljesítménnyel.'}};
makeTest({
  id:'saps',key:'saps-responses-v1',name:'Perfekcionizmus (SAPS)',c1:'#e11d48',c2:'#d4a017',
  tab:'Perfekcionizmus',tabSub:'SAPS · 8 item',scale:SAPS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Rice, Richardson & Tueller (2014) · a helyi fordítás nem validált',
    eyebrow:'Short Almost Perfect Scale · Kenneth G. Rice és mtsai',
    title:'Milyen a <em style="color:#e11d48">mérced</em> önmagaddal szemben',
    lead:'A perfekcionizmusnak két, egymástól független oldala van: a <strong>magas mérce</strong> (mit vársz el magadtól) és a <strong>diszkrepancia</strong> (mennyire érzed, hogy nem éred el). A magas mérce önmagában hajtóerő lehet; a gond a soha-nem-elég érzéssel kezdődik.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal?</p><p>Alskálánként 4–28. A profil a két alskála kombinációjából adódik (tájékozódó határok: magas mérce ≥ 20, diszkrepancia ≥ 16).</p>'},
  sections:[{title:'8 állítás',desc:'',items:[
    {s:'S',t:'Magasak az elvárásaim önmagammal szemben.'},
    {s:'D',t:'Úgy tűnik, hogy a legjobb teljesítményem sem elég soha.'},
    {s:'S',t:'Nagyon magas mércét állítok magam elé.'},
    {s:'D',t:'Szinte soha nem vagyok elégedett a teljesítményemmel.'},
    {s:'S',t:'A legjobbat várom el magamtól.'},
    {s:'D',t:'Gyakran vagyok frusztrált, mert nem érem el a céljaimat.'},
    {s:'S',t:'Erős belső késztetést érzek arra, hogy kiváló legyek.'},
    {s:'D',t:'Egy feladat befejezése után gyakran csalódott vagyok, mert tudom, hogy jobban is meg tudtam volna csinálni.'}]}],
  score(R){const S=R.sum('S'),D=R.sum('D'),hs=S>=20,hd=D>=16;return {S,D,p:hs&&hd?'mal':hs?'ada':hd?'dis':'non'};},
  sum(s){return {h:P[s.p].l,d:{S:['Magas mérce',s.S,4,28],D:['Diszkrepancia (soha nem elég)',s.D,4,28]}};},
});
})();

/* ═══════════ 4. WIF/FIW — MUNKA–CSALÁD KONFLIKTUS ═══════════ */
(function(){
/* Netemeyer, Boles & McMurrian (1996): öt tétel a munka → család (WIF), öt a család → munka (FIW) irányra; 7 fokozat, nincs fordított tétel, a magasabb érték több konfliktust jelent.
   A tételszöveg ellenőrzése: nyílt hozzáférésű közleményekben közölt angol tételek (content/sources.json: wfcItems). Publikált sávhatárt itt nem használunk.
   Nem azonos a Carlson-féle skálával, amelynek van publikált magyar validációja (Ádám és Konkoly Thege, 2017); azt itt nem másoljuk. */
const WFC_SCALE=Array.from({length:7},(_,i)=>({v:i+1,l:i===0?'1 · egyáltalán nem értek egyet':i===6?'7 · teljesen egyetértek':String(i+1)}));
const C={WIF:{name:'Munka → család konfliktus',color:'#d4a017'},FIW:{name:'Család → munka konfliktus',color:'#7c3aed'}};
makeTest({
  id:'wfc',key:'wfc-netemeyer-responses-v1',name:'Munka–család konfliktus (WIF/FIW)',c1:'#d4a017',c2:'#7c3aed',
  tab:'Munka és család',tabSub:'WIF/FIW · 10 item',scale:WFC_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Netemeyer, Boles & McMurrian (1996) · a helyi fordítás nem validált',
    eyebrow:'Work–Family Conflict és Family–Work Conflict skálák · két irányú konfliktus',
    title:'Mennyire <em style="color:#d4a017">ütközik</em> a munka és a magánélet',
    lead:'A skála két irányt különít el: amikor a munka akadályozza a családi vagy otthoni életet, és amikor a család vagy az otthoni élet akadályozza a munkát. Dolgozó felnőtteknek készült; a „család” ide tartozhat a partner, a gyerekek vagy az otthoni feladatok is. Nem kiégés- vagy hangulatmérő.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal? Ha éppen nem dolgozol, a legutóbbi munkahelyi vagy tanulmányi időszakodra gondolj.</p><p>Eredmény: két 1–7 átlag, magasabb = több konfliktus. Sávhatárt nem mutatunk, mert az eredeti közleményből nem tudtam ellenőrizni.</p>'},
  sections:[{title:'10 állítás',desc:'',items:[
    {s:'WIF',t:'A munkám követelményei beleszólnak az otthoni és a családi életembe.'},
    {s:'WIF',t:'Az az idő, amit a munkám elvesz, megnehezíti a családi kötelezettségeim teljesítését.'},
    {s:'WIF',t:'Az otthoni teendőim egy része azért marad el, mert a munkám sokat követel tőlem.'},
    {s:'WIF',t:'A munkám olyan feszültséget okoz, amely megnehezíti a családi feladataim ellátását.'},
    {s:'WIF',t:'A munkahelyi feladataim miatt módosítanom kell a családi programjaimon.'},
    {s:'FIW',t:'A családom vagy a párom igényei zavarják a munkával kapcsolatos tevékenységeimet.'},
    {s:'FIW',t:'El kell halasztanom munkahelyi teendőket, mert otthon is igénybe vesznek az időmet.'},
    {s:'FIW',t:'A munkahelyi dolgaim egy része azért marad el, mert a családom vagy a párom sokat igényel.'},
    {s:'FIW',t:'Az otthoni életem akadályozza a munkahelyi kötelességeimet, például a pontos beérkezést, a napi feladatok elvégzését vagy a túlórát.'},
    {s:'FIW',t:'A családi feszültség akadályozza, hogy jól végezzem a munkámat.'}]}],
  score(R){return {WIF:H.r2(R.mean('WIF')),FIW:H.r2(R.mean('FIW'))};},
  sum(s){const diff=s.WIF-s.FIW,h=Math.abs(diff)<0.5?'Kiegyenlített irányok':diff>0?'A munka → család irány a hangsúlyosabb':'A család → munka irány a hangsúlyosabb';
    return {h,d:Object.fromEntries(Object.keys(C).map(k=>[k,[C[k].name,s[k],1,7]]))};},
});
})();

}
