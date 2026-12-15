import {makeTest,H} from '../engine.mjs'

{


const FREQ_ASRS=[{v:0,l:'soha'},{v:1,l:'ritkán'},{v:2,l:'néha'},{v:3,l:'gyakran'},{v:4,l:'nagyon gyakran'}];
const FREQ_2W=[{v:0,l:'egyáltalán nem'},{v:1,l:'néhány napon'},{v:2,l:'a napok több mint felében'},{v:3,l:'majdnem minden nap'}];
const SAFETY_HTML='<div class="callout" style="--cc:#fb7185"><p><strong>Fontos.</strong> Azt jelölted, hogy az elmúlt két hétben előfordultak olyan gondolataid, hogy jobb lenne meghalni, vagy hogy kárt tegyél magadban. Ez akkor is komoly jelzés, ha most éppen nem érzed erősnek. Kérlek, beszélj erről valakivel még ma: egy megbízható emberrel, a háziorvosoddal vagy pszichológussal.</p><p>Ha most nagyon nehéz, a <strong>Lelki Elsősegély Telefonszolgálat</strong> a <a href="tel:116123">116-123</a> számon éjjel-nappal, ingyenesen és névtelenül hívható. Ha közvetlen veszélyben vagy, hívd a <a href="tel:112">112</a>-t.</p></div>';

/* ═══════════ 1. ASRS v1.1 — FELNŐTTKORI ADHD-TÜNETEK ═══════════ */
(function(){
/* A rész (1–6): az 1–3. tételnél a „néha” (2), a 4–6.-nál a „gyakran” (3) vagy afölötti válasz számít; legalább 4 jelzett tétel = tünetkonzisztens. */
const A_CUT={1:2,2:2,3:2,4:3,5:3,6:3};
makeTest({
  id:'asrs',key:'asrs-responses-v1',name:'Felnőttkori ADHD-tünetek (ASRS v1.1)',c1:'#fbbf24',c2:'#f97316',
  tab:'Figyelem',tabSub:'ASRS v1.1 · 18 item',scale:FREQ_ASRS,
  header:{status:'valid',statusText:'Az eredeti szűrő validált · Kessler és mtsai (2005), WHO · a helyi fordítás nem validált',
    eyebrow:'Adult ADHD Self-Report Scale v1.1 · World Health Organization',
    title:'Hogyan működik a <em style="color:#fbbf24">figyelmed</em>',
    lead:'Az ASRS v1.1 a WHO felnőttkori ADHD-szűrője, a DSM 18 tünetéhez igazodva. Az első hat kérdés (A rész) maga a szűrő: ez jelzi a legjobban, érdemes-e szakemberrel alaposabban megnézni. A további tizenkettő (B rész) árnyalja a képet.',
    intro:'<p><strong>Kitöltés:</strong> az elmúlt <strong>6 hónapra</strong> gondolva, milyen gyakran fordult elő veled az alábbi? Ne a legjobb vagy legrosszabb napjaidra gondolj, hanem az általános működésedre.</p><p>A szűrő eredménye nem diagnózis. Az ADHD megállapításához szakember (pszichiáter, klinikai szakpszichológus) részletes vizsgálata kell, a gyerekkori tünetekkel együtt.</p>'},
  sections:[
    {title:'A rész — <em>szűrő</em>',desc:'',items:[
      {s:'in',t:'Milyen gyakran nehéz befejezni egy feladat utolsó részleteit, amikor a nehezén már túl vagy?'},
      {s:'in',t:'Milyen gyakran nehéz rendet tenni a dolgokban, amikor egy feladat szervezést igényel?'},
      {s:'in',t:'Milyen gyakran felejted el a megbeszélt időpontokat vagy kötelezettségeidet?'},
      {s:'in',t:'Ha egy feladat sok gondolkodást igényel, milyen gyakran kerülöd el vagy halogatod a nekikezdést?'},
      {s:'hy',t:'Milyen gyakran fészkelődsz vagy mozgatod a kezed, lábad, ha sokáig kell ülnöd?'},
      {s:'hy',t:'Milyen gyakran érzed magad túlpörögve, mintha egy motor hajtana, és muszáj lenne csinálnod valamit?'}]},
    {title:'B rész — <em>további tünetek</em>',desc:'',items:[
      {s:'in',t:'Milyen gyakran követsz el figyelmetlenségből hibát, ha unalmas vagy nehéz munkán dolgozol?'},
      {s:'in',t:'Milyen gyakran nehéz fenntartani a figyelmedet unalmas vagy ismétlődő munka közben?'},
      {s:'in',t:'Milyen gyakran nehéz arra figyelni, amit mondanak neked, akkor is, ha közvetlenül hozzád beszélnek?'},
      {s:'in',t:'Milyen gyakran teszel el dolgokat rossz helyre, vagy nehéz megtalálnod őket otthon vagy a munkahelyen?'},
      {s:'in',t:'Milyen gyakran zavar el a körülötted zajló mozgás vagy zaj?'},
      {s:'hy',t:'Milyen gyakran állsz fel megbeszélésen vagy más olyan helyzetben, ahol ülve kellene maradnod?'},
      {s:'hy',t:'Milyen gyakran érzed magad nyugtalannak, izgágának?'},
      {s:'hy',t:'Milyen gyakran nehéz lelazulni és pihenni, amikor van időd magadra?'},
      {s:'hy',t:'Milyen gyakran beszélsz túl sokat társaságban?'},
      {s:'hy',t:'Milyen gyakran fejezed be mások mondatát, mielőtt ők befejeznék?'},
      {s:'hy',t:'Milyen gyakran nehéz kivárni a sorodat, amikor ez lenne a dolgod?'},
      {s:'hy',t:'Milyen gyakran szakítasz félbe másokat, amikor el vannak foglalva?'}]}],
  score(R){
    const v=n=>R.items.find(i=>i.n===n).raw;
    const partA=[1,2,3,4,5,6].filter(n=>v(n)>=A_CUT[n]).length;
    const partB=R.items.filter(i=>i.n>=7&&i.raw>=3).length;
    return {partA,partB,inatt:R.sum('in'),hyper:R.sum('hy'),pos:partA>=4};
  },
  sum(s){return {h:s.pos?'A szűrő tünetkonzisztens ('+s.partA+'/6)':'A szűrő nem tünetkonzisztens ('+s.partA+'/6)',d:{
    partA:['A rész: jelzett tételek',s.partA,0,6],inatt:['Figyelmetlenség',s.inatt,0,36],hyper:['Hiperaktivitás / impulzivitás',s.hyper,0,36],partB:['B rész: gyakori tünetek',s.partB,0,12]}};},
});
})();

/* ═══════════ 2. PHQ-9 — LEHANGOLTSÁG ═══════════ */
(function(){
const band=t=>t>=20?{l:'Súlyos tünetek',c:'#fb7185'}:t>=15?{l:'Közepesen súlyos tünetek',c:'#f97316'}:t>=10?{l:'Közepes tünetek',c:'#fbbf24'}:t>=5?{l:'Enyhe tünetek',c:'#60a5fa'}:{l:'Minimális tünetek',c:'#34d399'};
makeTest({
  id:'phq9',key:'phq9-responses-v1',name:'Lehangoltság (PHQ-9)',c1:'#60a5fa',c2:'#818cf8',
  tab:'Hangulat',tabSub:'PHQ-9 · 9 item',scale:FREQ_2W,
  header:{status:'valid',statusText:'Az eredeti szűrő validált · Kroenke, Spitzer & Williams (2001) · a helyi fordítás nem validált',
    eyebrow:'Patient Health Questionnaire-9 · Kroenke, Spitzer & Williams (2001)',
    title:'Hogy <em style="color:#60a5fa">vagy</em> mostanában',
    lead:'A PHQ-9 a világon az egyik leggyakrabban használt depresszió-szűrő. Kilenc kérdése a depressziós epizód kilenc tünetét követi, az elmúlt két hétre vonatkozóan.',
    intro:'<p><strong>Kitöltés:</strong> az elmúlt <strong>2 hétben</strong> milyen gyakran zavartak az alábbi problémák?</p><p>A szűrő nem diagnózis. Ha az eredményed foglalkoztat, vagy a kérdések felkavartak, az eredmény alatt találsz elérhetőségeket.</p>'},
  sections:[{title:'Az elmúlt <em>két hét</em>',desc:'',items:[
    {s:'p',t:'Kevés érdeklődés vagy öröm abban, amit csinálsz.'},
    {s:'p',t:'Lehangoltság, levertség vagy reménytelenség érzése.'},
    {s:'p',t:'Elalvási vagy átalvási nehézség, vagy túl sok alvás.'},
    {s:'p',t:'Fáradtság vagy energiahiány.'},
    {s:'p',t:'Étvágytalanság vagy túlevés.'},
    {s:'p',t:'Rossz érzés önmagaddal kapcsolatban: hogy kudarcot vallottál, vagy cserben hagytad magad vagy a családodat.'},
    {s:'p',t:'Koncentrálási nehézség, például olvasás vagy tévénézés közben.'},
    {s:'p',t:'Olyan lassú mozgás vagy beszéd, hogy mások is észrevehették; vagy épp ellenkezőleg: olyan nyugtalanság, hogy a szokásosnál sokkal többet mozogtál.'},
    {s:'p',t:'Olyan gondolatok, hogy jobb lenne meghalni, vagy hogy valamilyen módon kárt tegyél magadban.'},
    {t:'Ha bármelyik problémát jelölted: mennyire nehezítették meg a munkádat, az otthoni teendőidet vagy a kapcsolataidat?',opts:[{t:'Egyáltalán nem'},{t:'Kissé'},{t:'Nagyon'},{t:'Rendkívül'}]}]}],
  score(R){const t=R.sum('p'),i9=R.items.find(i=>i.n===9).raw,f=R.picks[0]?R.picks[0].idx:null;return {total:t,band:band(t).l,i9,f};},
  sum(s){return {h:s.band,d:{total:['PHQ-9 összpontszám',s.total,0,27]},x:{i9:s.i9,f:s.f}};},
});
})();

/* ═══════════ 3. GAD-7 — SZORONGÁS ═══════════ */
(function(){
const band=t=>t>=15?{l:'Súlyos szorongás',c:'#fb7185'}:t>=10?{l:'Közepes szorongás',c:'#f97316'}:t>=5?{l:'Enyhe szorongás',c:'#fbbf24'}:{l:'Minimális szorongás',c:'#34d399'};
makeTest({
  id:'gad7',key:'gad7-responses-v1',name:'Szorongás (GAD-7)',c1:'#2dd4bf',c2:'#34d399',
  tab:'Szorongás',tabSub:'GAD-7 · 7 item',scale:FREQ_2W,
  header:{status:'valid',statusText:'Az eredeti szűrő validált · Spitzer és mtsai (2006) · a helyi fordítás nem validált',
    eyebrow:'Generalized Anxiety Disorder-7 · Spitzer, Kroenke, Williams & Löwe (2006)',
    title:'Mennyire <em style="color:#2dd4bf">feszült</em> a rendszered',
    lead:'A GAD-7 rövid szorongás-szűrő: hét kérdés az elmúlt két hét aggódásáról, feszültségéről és nyugtalanságáról. A generalizált szorongás mellett a pánik- és szociális szorongás szűrésére is használják.',
    intro:'<p><strong>Kitöltés:</strong> az elmúlt <strong>2 hétben</strong> milyen gyakran zavartak az alábbi problémák?</p>'},
  sections:[{title:'Az elmúlt <em>két hét</em>',desc:'',items:[
    {s:'p',t:'Idegesség, szorongás vagy feszültség érzése.'},
    {s:'p',t:'Nem tudod abbahagyni vagy kontrollálni az aggódást.'},
    {s:'p',t:'Túl sokat aggódsz különböző dolgok miatt.'},
    {s:'p',t:'Nehezen tudsz ellazulni.'},
    {s:'p',t:'Olyan nyugtalanság, hogy nehéz egy helyben maradni.'},
    {s:'p',t:'Könnyen bosszús vagy ingerlékeny leszel.'},
    {s:'p',t:'Félelem, mintha valami szörnyű történhetne.'}]}],
  score(R){const t=R.sum('p');return {total:t,band:band(t).l};},
  sum(s){return {h:s.band,d:{total:['GAD-7 összpontszám',s.total,0,21]}};},
});
})();

}
