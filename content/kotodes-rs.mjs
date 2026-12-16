import {makeTest,H} from '../engine.mjs'

{
/* ECR-RS (Experiences in Close Relationships – Relationship Structures): 9 tétel × 4 kapcsolat = 36 válasz.
   Nem azonos az ECR-R-rel (36 tétel, párkapcsolati kötődés): a pontszámok nem hasonlíthatók össze.
   Tételek, fordított tételek (1–4.) és skála: nyílt hozzáférésű közleményekből ellenőrizve (content/sources.json). */
const AGREE7=[{v:1,l:'1 – egyáltalán nem értek egyet'},{v:2,l:'2'},{v:3,l:'3'},{v:4,l:'4'},{v:5,l:'5'},{v:6,l:'6'},{v:7,l:'7 – teljesen egyetértek'}];
const ITEMS=[
 ['avd','Segít, ha nehéz időkben ehhez a személyhez fordulhatok.',true],
 ['avd','A problémáimat és aggodalmaimat általában megbeszélem ezzel a személlyel.',true],
 ['avd','Ezzel a személlyel át szoktam beszélni a dolgokat.',true],
 ['avd','Könnyen rá tudok támaszkodni erre a személyre.',true],
 ['avd','Nem érzem magam kényelmesen, ha meg kell nyílnom ennek a személynek.',false],
 ['avd','Inkább nem mutatom meg ennek a személynek, mit érzek legbelül.',false],
 ['anx','Gyakran aggódom amiatt, hogy ez a személy valójában nem törődik velem.',false],
 ['anx','Félek, hogy ez a személy elhagyhat.',false],
 ['anx','Aggódom, hogy ez a személy nem törődik velem annyira, mint én vele.',false]
];
const TARGETS=[
 ['mother','Anya','Gondolj az anyádra vagy arra, aki az anyai szerepet töltötte be az életedben.'],
 ['father','Apa','Gondolj az apádra vagy arra, aki az apai szerepet töltötte be az életedben.'],
 ['partner','Partner','Gondolj a jelenlegi vagy a legutóbbi párodra (romantikus partnerre).'],
 ['friend','Barát','Gondolj a legjobb barátodra vagy barátnődre.']
];
const f=x=>H.r2(x);
makeTest({
  id:'ecrrs',key:'ecrrs-responses-v1',name:'Kötődés kapcsolatonként (ECR-RS)',c1:'#e11d48',c2:'#7c3aed',
  tab:'Kötődés kapcsolatonként',tabSub:'ECR-RS · 4 × 9 állítás',scale:AGREE7,
  header:{status:'valid',statusText:'Az eredeti skála validált · Fraley, Heffernan, Vicary & Brumbaugh (2011) · a helyi fordítás nem validált',
    eyebrow:'Experiences in Close Relationships – Relationship Structures · Fraley, Heffernan, Vicary & Brumbaugh',
    title:'Kötődés <em style="color:#e11d48">kapcsolatonként</em>: anya, apa, partner, barát',
    lead:'Az ECR-RS ugyanazt a kilenc állítást négy fontos kapcsolatra külön teszi fel. Kötődési szorongást (félelem attól, hogy a másik nem törődik veled) és kötődési elkerülést (kényelmetlenség a közelséggel és a rászorulással) mér. Nem azonos az ECR-R-rel: másik szerkezetű eszköz, ezért a két eszköz pontszáma nem hasonlítható össze.',
    intro:'<p><strong>Kitöltés:</strong> négy rövid rész következik, mindegyikben ugyanaz a kilenc állítás, egy-egy kapcsolatra. Jelöld 1-től 7-ig, mennyire értesz egyet az adott személyre. Ha valaki már nem él, vagy nincs ilyen szereped az életedben, arra gondolj, aki legközelebb áll ehhez a szerephez.</p><p>Eredmény: kötődési szorongás és kötődési elkerülés, mindkettő 1–7 átlag a négy kapcsolat átlagából, valamint kapcsolatonkénti bontás. Az 1–4. állítás fordított pontozású. Sávhatárt nem közlünk, a két dimenzió nem típusokba sorol.</p>'},
  sections:TARGETS.map(([k,name,desc])=>({title:name,desc,items:ITEMS.map(([s,t,r])=>({s,t,r:r||undefined,g:k}))})),
  score(R){
   const by={};
   R.items.forEach((it,i)=>{const g=TARGETS[Math.floor(i/9)][0],s=ITEMS[i%9][0];((by[g]??={})[s]??=[]).push(it.v)});
   const per={};
   for(const [g] of TARGETS)per[g]={anx:f(H.mean(by[g].anx)),avd:f(H.mean(by[g].avd))};
   return {anx:f(R.mean('anx')),avd:f(R.mean('avd')),per};
  },
  sum(s){
   const split=TARGETS.map(([k,n])=>n.toLowerCase()+' '+s.per[k].anx.toFixed(1)+'/'+s.per[k].avd.toFixed(1)).join(' · ');
   return {h:'Szorongás '+s.anx.toFixed(1)+' · elkerülés '+s.avd.toFixed(1)+' (kapcsolatonként szorongás/elkerülés: '+split+')',d:{anx:['Kötődési szorongás (ECR-RS)',s.anx,1,7],avd:['Kötődési elkerülés (ECR-RS)',s.avd,1,7]}};
  },
});
}
