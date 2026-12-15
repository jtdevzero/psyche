import {makeTest,H} from '../engine.mjs'

{


/* Havi állapotfelmérés — WHO-5 (5), PSS-4 (4), CBI személyes kiégés (6), UCLA-3 (3), SCI-02 (2) = 20 kérdés.
   Egyetlen kitöltés, egyetlen mentett rekord ('pulse'), amely öt mutatót tárol; az eredmény a havi idővonal. */
const P_WHO=[{v:0,l:'egyszer sem'},{v:1,l:'néha'},{v:2,l:'az idő kevesebb mint felében'},{v:3,l:'az idő több mint felében'},{v:4,l:'az idő nagy részében'},{v:5,l:'mindig'}];
const P_PSS=[{v:0,l:'soha'},{v:1,l:'szinte soha'},{v:2,l:'néha'},{v:3,l:'elég gyakran'},{v:4,l:'nagyon gyakran'}];
const P_CBI=[{v:0,l:'soha / szinte soha'},{v:25,l:'ritkán'},{v:50,l:'néha'},{v:75,l:'gyakran'},{v:100,l:'mindig'}];
const P_UCLA=[{v:1,l:'szinte soha'},{v:2,l:'néha'},{v:3,l:'gyakran'}];
const P_HELP='<p>Ha most nagyon nehéz: <strong>Lelki Elsősegély Telefonszolgálat, <a href="tel:116123">116-123</a></strong> (ingyenes, éjjel-nappal, névtelenül hívható). Közvetlen veszélyben: <a href="tel:112">112</a>.</p>';

/* mutatók: kulcs, név, tartomány, irány (+1: magasabb = jobb), hol érdemes mélyebben megnézni */
const PULSE_M=[
  {k:'who5',n:'Jóllét',min:0,max:100,dir:1,link:'jollet.html#test-who5',fmt:v=>String(v)},
  {k:'pss4',n:'Stressz',min:0,max:16,dir:-1,link:'jollet.html#test-pss',fmt:v=>String(v)},
  {k:'cbiP',n:'Kimerültség',min:0,max:100,dir:-1,link:'jollet.html#test-cbi',fmt:v=>String(v)},
  {k:'ucla',n:'Magányosság',min:3,max:9,dir:-1,link:'ertelem.html#test-ucla',fmt:v=>String(v)},
  {k:'sleep',n:'Alvás',min:0,max:8,dir:1,link:'alvas.html#test-sci',fmt:v=>String(v)}];

/* havi emlékeztető naptárfájlként (minden hónap ugyanazon a napján) */


(function(){
makeTest({
  id:'pulse',key:'pulse-responses-v1',renewAfterDays:20,name:'Havi állapotfelmérés',c1:'#10b981',c2:'#2563eb',
  tab:'Havi állapot',tabSub:'20 kérdés',scale:P_WHO,
  header:{status:'valid',statusText:'Validált rövid skálák alapján · helyi összeállítás, nem validált',
    eyebrow:'WHO-5 · PSS-4 · CBI személyes · UCLA-3 · SCI-02',
    title:'Havi <em style="color:#10b981">állapotkép</em>',
    lead:'Húsz kérdés öt területről. Nem diagnózis, hanem havi pillanatkép: az a hasznos benne, hogyan változik hónapról hónapra.',
    intro:'<p><strong>Kitöltés:</strong> minden blokk elején ott áll, melyik időszakra gondolj (két hét, egy hónap vagy az utóbbi idő). Kb. 5 perc.</p><p>Ha valamelyik mutató tartósan rossz irányba megy, az eredmény jelzi, és megmutatja, melyik részletes teszt segít tovább.</p>'},
  sections:[
    {title:'Jóllét · <em>az elmúlt két hét</em>',desc:'WHO-5',items:[
      {s:'W',t:'Jókedvű és vidám voltam.'},
      {s:'W',t:'Nyugodt és ellazult voltam.'},
      {s:'W',t:'Aktívnak és energikusnak éreztem magam.'},
      {s:'W',t:'Frissen és kipihenten ébredtem.'},
      {s:'W',t:'A mindennapjaim tele voltak olyan dolgokkal, amelyek érdekeltek.'}]},
    {title:'Stressz · <em>az elmúlt hónap</em>',desc:'PSS-4 · Milyen gyakran…',items:[
      {s:'S',scale:P_PSS,t:'…érezted úgy, hogy nem tudod irányítani az életed fontos dolgait?'},
      {s:'S',scale:P_PSS,r:true,t:'…voltál biztos abban, hogy meg tudod oldani a személyes problémáidat?'},
      {s:'S',scale:P_PSS,r:true,t:'…érezted úgy, hogy a dolgok a kedved szerint alakulnak?'},
      {s:'S',scale:P_PSS,t:'…érezted úgy, hogy a nehézségek annyira felhalmozódtak, hogy nem tudod leküzdeni őket?'}]},
    {title:'Kimerültség · <em>az utóbbi idő</em>',desc:'Koppenhágai kiégés-kérdőív, személyes alskála',items:[
      {s:'B',scale:P_CBI,t:'Milyen gyakran érzed magad fáradtnak?'},
      {s:'B',scale:P_CBI,t:'Milyen gyakran vagy fizikailag kimerült?'},
      {s:'B',scale:P_CBI,t:'Milyen gyakran vagy érzelmileg kimerült?'},
      {s:'B',scale:P_CBI,t:'Milyen gyakran gondolod azt, hogy „ezt már nem bírom tovább”?'},
      {s:'B',scale:P_CBI,t:'Milyen gyakran érzed magad elcsigázottnak?'},
      {s:'B',scale:P_CBI,t:'Milyen gyakran érzed magad gyengének és betegségre hajlamosnak?'}]},
    {title:'Kapcsolódás · <em>az utóbbi idő</em>',desc:'UCLA-3 · Milyen gyakran érzed…',items:[
      {s:'L',scale:P_UCLA,t:'…hogy hiányzik a társaság?'},
      {s:'L',scale:P_UCLA,t:'…hogy kimaradsz, nem vesznek be?'},
      {s:'L',scale:P_UCLA,t:'…hogy elszigetelt vagy másoktól?'}]},
    {title:'Alvás · <em>az elmúlt hónap</em>',desc:'SCI rövid változat',items:[
      {s:'Z',t:'Hetente hány éjszakán van gondod az alvással?',opts:[{t:'0–1',v:4},{t:'2',v:3},{t:'3',v:2},{t:'4',v:1},{t:'5–7',v:0}]},
      {s:'Z',t:'Mennyire zavart általában a rossz alvás?',opts:[{t:'egyáltalán nem',v:4},{t:'kicsit',v:3},{t:'valamennyire',v:2},{t:'nagyon',v:1},{t:'rendkívül',v:0}]}]}],
  score(R){
    const sleep=H.sum(R.items.filter(i=>i.n>=19).map(i=>i.raw||0));
    return {who5:R.sum('W')*4,pss4:R.sum('S'),cbiP:H.r1(R.mean('B')),ucla:R.sum('L'),sleep};
  },
  sum(s){
    const worst=PULSE_M.map(m=>({m,bad:m.dir>0?(m.max-s[m.k])/(m.max-m.min):(s[m.k]-m.min)/(m.max-m.min)})).sort((a,b)=>b.bad-a.bad)[0];
    return {h:'Jóllét '+s.who5+' · stressz '+s.pss4+' · legnagyobb terhelés: '+worst.m.n.toLowerCase(),
      d:Object.fromEntries(PULSE_M.map(m=>[m.k,[m.n,s[m.k],m.min,m.max]]))};
  },
});
})();

}
