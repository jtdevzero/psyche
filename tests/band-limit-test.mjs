// Sávhatárok regressziós vizsgálata: nincs hézag, nincs átfedés, a határ két oldalán stabil a besorolás.
// Három forrást néz: (1) a kérdőívek saját sávjait (evaluate().h az összes elérhető összpontszámra),
// (2) a bands.mjs sávleírásait (bandReadings), (3) az eredményszövegek `cut` határait (readings-*.mjs).
// Csak fiktív válaszok. A pontozást és a sávokat ez a teszt nem módosítja.
import assert from 'node:assert/strict'
import {tests} from '../bank.mjs'
import {bandReadings} from '../bands.mjs'
import {loadReading} from '../reading-index.mjs'

const KNOWN=[] // ismert eltérések: {id, what, detail}; a CI zöld marad, a lista a kimenetben látszik
const known=(id,what,detail)=>{KNOWN.push({id,what,detail})}
let checks=0
const ok=(c,m)=>{checks++;assert.ok(c,m)}

// ---------- 1. kérdőív-sávok: az összes elérhető összpontszám végigjárása ----------
// A válaszlépcső a pontérték szerint növekvő (egyes kérdőíveknél a megjelenítési sorrend csökkenő pontértékű)
const optsOf=(t,it)=>t.options(it).slice().sort((a,b)=>a.v-b.v)
const ansOf=(t,idx)=>Object.fromEntries(t.items.map((it,i)=>[it.n,optsOf(t,it)[idx[i]].v]))
// A DERS-SF címkéje a legnagyobb alskálát is tartalmazza; a sáv a zárójeles rész.
const bandOf=(id,h)=>id==='ders'&&typeof h==='string'?(h.match(/\(([^)]+)\)\s*$/)||[])[1]:h
const evalIdx=(t,idx)=>{const r=t.evaluate(ansOf(t,idx));return {d:r.d,h:bandOf(t.id,r.h)}}
// Minimumból indul: tételenként az az opció, amelyik a legkisebb összpontszámot adja
function minIdx(t,key){
 const idx=t.items.map(()=>0)
 for(let pass=0;pass<2;pass++)t.items.forEach((it,i)=>{
  let best=idx[i],bv=Infinity
  optsOf(t,it).forEach((_,j)=>{idx[i]=j;const v=evalIdx(t,idx).d[key][1];if(v<bv-1e-12){bv=v;best=j}})
  idx[i]=best
 })
 return idx
}
// Egy út a minimumtól a maximumig: mindig az első olyan tételt emeli, amelyik növeli az összpontszámot.
// A `reverse` megfordítja a tételsorrendet, így más válaszkészlettel jut ugyanazokhoz az összpontszámokhoz.
function walk(t,key,reverse){
 const idx=minIdx(t,key),order=t.items.map((_,i)=>i);if(reverse)order.reverse()
 // fordított tételnél a minimum a skála tetején van: a pontszám a válasz csökkentésével nő
 const last=t.items.map(it=>optsOf(t,it).length-1),dir=idx.map((v,i)=>v===0?1:-1)
 const done=i=>dir[i]>0?idx[i]>=last[i]:idx[i]<=0
 let r=evalIdx(t,idx),cur=r.d[key][1];const seq=[{v:cur,h:r.h}]
 for(let guard=0;guard<5000;guard++){
  let moved=false
  for(const i of order){
   if(done(i))continue
   idx[i]+=dir[i]
   const r2=evalIdx(t,idx)
   if(r2.d[key][1]>cur+1e-12){cur=r2.d[key][1];seq.push({v:cur,h:r2.h});moved=true;break}
   idx[i]-=dir[i]
  }
  if(!moved){ // a pontszámot nem változtató tételek (pl. kiegészítő kérdések) léptetése
   const i=order.find(j=>!done(j));if(i===undefined)break
   idx[i]+=dir[i];const r2=evalIdx(t,idx)
   if(r2.d[key][1]>cur+1e-12){cur=r2.d[key][1];seq.push({v:cur,h:r2.h})}
  }
 }
 return seq
}
// Közölt (publikált) határok néhány kérdőívre: a sáv első összpontszáma. Kézi forrásellenőrzés kell hozzájuk
// (lásd a jelentést); a teszt azt rögzíti, hogy a motor ezeket a határokat követi.
const PUBLISHED={
 phq9:{what:'Kroenke és mtsai (2001)',starts:[0,5,10,15,20]},
 gad7:{what:'Spitzer és mtsai (2006)',starts:[0,5,10,15]},
 audit:{what:'WHO AUDIT kézikönyv',starts:[0,8,16,20]},
 ess:{what:'Johns (1991)',starts:[0,11,13,16]},
 swls:{what:'Diener (SWLS pontozási útmutató)',starts:[5,10,15,20,21,26,31]},
 tas:{what:'Bagby és mtsai (1994)',starts:[20,52,61]},
 pedt:{what:'Symonds és mtsai (2007)',starts:[0,9,11]}
}
const bandStarts=seq=>seq.filter((p,i)=>i===0||p.h!==seq[i-1].h)
let bandedTotals=0
const engineStarts={},achievable={}
for(const [id,t] of Object.entries(tests)){
 const first=evalIdx(t,t.items.map(()=>0))
 if(!first.d.total)continue
 const fwd=walk(t,'total',false),bwd=walk(t,'total',true)
 ok(fwd.length>=2,id+': az összpontszám nem járható be')
 // a bejárás a teljes tartományt lefedi
 ok(Math.abs(fwd[0].v-first.d.total[2])<1e-9||fwd[0].v>=first.d.total[2],id+': minimum a tartományon kívül')
 ok(fwd.at(-1).v<=first.d.total[3]+1e-9,id+': maximum a tartományon kívül')
 // pontszámonként egy sáv: két különböző válaszútvonal azonos összpontszámra azonos besorolást ad
 const byV=new Map(fwd.map(p=>[p.v,p.h]))
 for(const p of bwd)if(byV.has(p.v))ok(byV.get(p.v)===p.h,`${id}: ${p.v} pont eltérő sávot kapott más válaszsorrenddel: "${byV.get(p.v)}" / "${p.h}"`)
 if(fwd.every(p=>p.h===undefined))continue // nincs szöveges sávcímke (pl. csak pontszám)
 bandedTotals++
 for(const p of fwd)ok(typeof p.h==='string'&&p.h.length>0,`${id}: ${p.v} pontnál nincs sávcímke (hézag)`)
 // átfedés/hézag: egy sávcímke egyetlen összefüggő szakaszt alkot a pontszámtengelyen
 const starts=bandStarts(fwd),seen=new Set()
 for(const s of starts){ok(!seen.has(s.h),`${id}: a(z) "${s.h}" sáv két külön szakaszon is megjelenik (átfedés a ${s.v} pontnál)`);seen.add(s.h)}
 // a pontszám növekedtével a sáv sorszáma nem csökken: a címkék sorrendje a kezdőpontok sorrendje (monoton)
 for(let i=1;i<starts.length;i++)ok(starts[i].v>starts[i-1].v,id+': nem monoton sávhatár')
 // határ-1, határ, határ+1 (az elérhető szomszédos pontszámokkal)
 for(let i=1;i<starts.length;i++){
  const at=fwd.findIndex(p=>p.v===starts[i].v)
  ok(at>0,id)
  const below=fwd[at-1],on=fwd[at],above=fwd[at+1]
  ok(below.h!==on.h,`${id}: ${below.v}→${on.v} nem vált sávot`)
  ok(below.h===starts[i-1].h,`${id}: a határ alatti pont (${below.v}) nem az előző sávban van`)
  if(above&&(i+1>=starts.length||above.v<starts[i+1].v))ok(above.h===on.h,`${id}: a határ feletti pont (${above.v}) elhagyta a sávot`)
 }
 engineStarts[id]=starts.map(s=>s.v);achievable[id]=fwd.map(p=>p.v)
 // közölt határok
 const pub=PUBLISHED[id]
 if(pub){
  const got=starts.map(s=>s.v)
  assert.deepEqual(got,pub.starts,`${id}: a sávhatárok eltérnek a rögzített közölt határoktól (${pub.what}). Határt csak forrással alátámasztva, regressziós teszttel és pontozási verzióval módosíts.`)
  checks++
 }
}
ok(bandedTotals>=20,'túl kevés sávos összpontszámot találtam: '+bandedTotals)

// ---------- 2. bands.mjs: bandReadings ----------
const bandSets=[
 ['maia2',['noticing','not-distract','not-worry','attention','emotional-aware','self-reg','body-listen','trusting'],0,5],
 ['sisses',['ses','sis1','sis2'],1,4],
 ['kotodes',['anx','avo'],0,100]
]
for(const [id,keys,lo,hi] of bandSets)for(const key of keys){
 const n=bandReadings(id,key,lo).length
 ok(n>=4,id+'.'+key+': kevés sáv')
 const act=v=>bandReadings(id,key,v).map((b,i)=>b.active?i:-1).filter(i=>i>=0)
 // a határok a felső szomszéd sávjába tartoznak (alsó határ zárt); a tartomány két vége is lefedett
 const cuts=[]
 const list=bandReadings(id,key,lo)
 for(const b of list){
  const m=b.range.replace(/,/g,'.').match(/^([\d.]+) – (< )?([\d.]+)$/);ok(m,id+'.'+key+': értelmezhetetlen tartomány: '+b.range)
  cuts.push(Number(m[1]));if(b===list.at(-1))cuts.push(Number(m[3]))
 }
 ok(cuts[0]===lo&&cuts.at(-1)===hi,`${id}.${key}: a sávok nem fedik le a ${lo}–${hi} tartományt (${cuts})`)
 for(let i=1;i<cuts.length;i++)ok(cuts[i]>cuts[i-1],`${id}.${key}: nem növekvő sávhatárok (${cuts})`)
 const eps=(hi-lo)/1e4
 cuts.forEach((c,i)=>{
  if(i===0){assert.deepEqual(act(c),[0],`${id}.${key}: alsó vég`);return}
  if(i===cuts.length-1){assert.deepEqual(act(c),[i-1],`${id}.${key}: a felső vég a legfelső sávban van`);assert.deepEqual(act(c-eps),[i-1]);return}
  assert.deepEqual(act(c-eps),[i-1],`${id}.${key}: ${c}-eps`)
  assert.deepEqual(act(c),[i],`${id}.${key}: ${c}`)
  assert.deepEqual(act(c+eps),[i],`${id}.${key}: ${c}+eps`)
  checks+=3
 })
 // sűrű végigpásztázás: minden értékhez pontosan egy sáv tartozik
 for(let s=0;s<=2000;s++){const v=lo+(hi-lo)*s/2000;assert.equal(act(v).length,1,`${id}.${key}: ${v} pontnál ${act(v).length} aktív sáv`)}
 checks++
 for(const b of bandReadings(id,key,lo))ok(typeof b.text==='string'&&b.text.length>20,`${id}.${key}: üres sávszöveg (${b.label})`)
}
// kívül eső és hiányzó érték: nincs aktív sáv, és nem dob hibát
assert.deepEqual(bandReadings('maia2','noticing',-1).filter(b=>b.active),[])
assert.deepEqual(bandReadings('maia2','noticing',NaN).filter(b=>b.active),[])
assert.equal(bandReadings('phq9','total',5),null)

// ---------- 3. eredményszövegek: `cut` és harmadolás ----------
const bookIds=['maia2','tas','ecr','smi','des','iief','pedt','sdi','kotodes','ssss','nsss','saq','sisses','love','apo','imago','bf','via','lotr','gq6','bpns','audit','sas','bscs','ysq']
const alias={anxiety:'anx',avoidance:'avo'}
let cutCount=0
for(const id of bookIds){
 const book=await loadReading(id),t=tests[id]
 ok(book,id+': nincs eredményszöveg')
 const d0=t.evaluate(ansOf(t,t.items.map(()=>0))).d
 for(const [k,sc] of Object.entries(book.skalak||{})){
  const dk=id==='kotodes'?(alias[k]||k):k,d=d0[dk]
  // a kötődés „earned” értéke a részletmutatókban (detail) van, nem a d kimenetben: nem hiba
  if(!d&&id==='kotodes'&&k==='earned')continue
  if(!d){known(id,'a(z) "'+k+'" szövegkulcsnak nincs megfelelő pontszámkulcsa a kiértékelésben',{key:k});continue}
  const [,,lo,hi]=d
  if(sc.cut){
   cutCount++
   ok(Array.isArray(sc.cut)&&sc.cut.length===2&&sc.cut.every(Number.isFinite),`${id}.${k}: hibás cut`)
   const [c0,c1]=sc.cut
   ok(c0<c1,`${id}.${k}: a két határ átfed vagy fordított: ${c0}, ${c1}`)
   ok(c0>=lo&&c1<=hi,`${id}.${k}: a határ a skálán (${lo}–${hi}) kívül van: ${c0}, ${c1}`)
   // a három osztály a határok körül: ≤c0 alsó, ≥c1 felső, közte közepes; minden érték pontosan egybe esik
   const cls=v=>v>=c1?'hi':v<=c0?'lo':'mid'
   for(const v of [c0-1,c0,c0+1,c1-1,c1,c1+1]){const n=(v>=c1)+(v<=c0)
    ok(n<=1,`${id}.${k}: ${v} egyszerre alsó és felső osztály`)}
   ok(cls(c0)==='lo'&&cls(c1)==='hi'&&cls((c0+c1)/2)==='mid',id+'.'+k)
   // összevetés a kérdőív saját sávjaival: a „felső” osztály kezdete a motor egyik sávhatára is
   if(k==='total'&&engineStarts[id]){
    // a cut tizedes érték is lehet (átlagos skála): az első elérhető érték a határon vagy felette számít
    const firstHi=achievable[id].find(v=>v>=c1-1e-9)
    assert.ok(engineStarts[id].includes(firstHi),`${id}.total: az eredményszöveg felső határa (cut ${c1}) nem esik egybe a kiértékelés egyetlen sávhatárával sem (${engineStarts[id]})`)
    checks++
   }
  }
  for(const x of ['lo','mid','hi'])if(!sc[x])known(id+'.'+k,'hiányzó '+x+' szöveg'+(sc.cut?' (cut)':' (harmadolás)'),{})
 }
}
ok(cutCount>=15,'kevés cut: '+cutCount)


// ---------- 4. eredményoldal és fejezet-sávok egyezése (10.76) ----------
// Ahol a fejezet ábrája helyi (nem publikált) beosztást ad, az eredményoldal alsó/közepes/felső olvasatának
// ugyanazt a határt kell használnia, nem a tartomány harmadait. A pontozás nem változik, csak az olvasat osztálya.
// lo: az alsó osztály felső vége · hi: a felső osztály kezdete (a fejezet sávjaiból)
const CHAPTER_BANDS={
 'smi.healthy':{lo:2.99,hi:4},'smi.impulsive':{lo:2.99,hi:4},
 'tas.DDF':{lo:9,hi:14},
 'sdi.S':{lo:19,hi:29},'sdi.D':{lo:25,hi:39},
 'via.bravery':{lo:7,hi:12},'via.creativity':{lo:7,hi:12},'via.curiosity':{lo:7,hi:12},'via.gratitude':{lo:6,hi:11},
 'uwes.total':{lo:2.88,hi:4.66},
 'las.eros':{lo:2.99,hi:4},'las.ludus':{lo:2.99,hi:4},'las.storge':{lo:2.99,hi:4},'las.pragma':{lo:2.99,hi:4},'las.mania':{lo:2.99,hi:4},'las.agape':{lo:2.99,hi:4}
}
for(const [key,exp] of Object.entries(CHAPTER_BANDS)){
 const [id,k]=key.split('.'),book=await loadReading(id)
 const sc=book&&book.skalak&&book.skalak[k]
 ok(sc&&Array.isArray(sc.cut),key+': hiányzik a cut, az eredményoldal harmadolna')
 ok(sc.cut[0]===exp.lo&&sc.cut[1]===exp.hi,`${key}: cut ${sc.cut} ≠ a fejezet sávjai ${exp.lo}, ${exp.hi}`)
}
// UWES: az eredményoldal olvasata és a kézikönyvi ötosztályú sáv ugyanazon a határon vált (az átlag k/9 vagy k/3 lehet)
{
 const book=await loadReading('uwes'),[c0,c1]=book.skalak.total.cut
 const band=m=>m>5.5?5:m>4.66?4:m>2.88?3:m>1.77?2:1 // content/munka.mjs: ≤4,66 átlagos, fölötte magas
 for(let n=0;n<=54;n++){const m=n/9,cls=m>=c1?'hi':m<=c0?'lo':'mid'
  ok(cls==='hi'===(band(m)>=4)&&(cls==='lo')===(band(m)<=2),'uwes átlag '+m.toFixed(3)+': az olvasat és a sáv eltér')}
}

// ---------- kimenet ----------
if(KNOWN.length){
 console.log('ISMERT ELTÉRÉSEK ('+KNOWN.length+'): nem hibásítják a tesztet, de javítandók')
 for(const k of KNOWN)console.log(' -',k.id+':',k.what,JSON.stringify(k.detail))
}
console.log(`OK: sávhatárok – ${checks} ellenőrzés, ${bandedTotals} sávos összpontszám, ${cutCount} cut`)
