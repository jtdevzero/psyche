// Független referenciapontozó a PSYCHE regressziós tesztjeihez.
// Szándékosan NEM használja a motort (engine.mjs makeTest/evaluate), a content/*.mjs score() és sum() függvényeit,
// sem a H segédet. Csak a kérdőív DEFINÍCIÓJÁT olvassa (tételek, skálacsoport, fordított jelölés, válaszértékek),
// és a publikált pontozási szabályt írja le újra egyszerű aritmetikával.
// Visszatérés: {kulcs: érték}, ugyanazokkal a kulcsokkal, mint a motor `d` kimenete.
const sum=a=>a.reduce((x,y)=>x+y,0)
const mean=a=>a.length?sum(a)/a.length:0
const r1=x=>Math.round(x*10)/10
const r2=x=>Math.round(x*100)/100

export const isReversed=it=>!!(it.r||it.reverse)
const group=it=>it.s??it.domain??''

function ctxOf(def,answers){
 // answers: tömb, a 0. elem az 1. tétel
 const items=def.items
 const scaleOf=it=>(it.scale||def.scale||[]).map(o=>o.v)
 const raw=it=>answers[it.n-1]
 const val=it=>{
  if(!isReversed(it))return raw(it)
  const v=scaleOf(it);return Math.min(...v)+Math.max(...v)-raw(it)
 }
 const inG=(...g)=>items.filter(it=>g.includes(group(it)))
 return {items,raw,val,inG,
  S:(...g)=>sum(inG(...g).map(val)),
  M:(...g)=>mean(inG(...g).map(val)),
  rawM:(...g)=>mean(inG(...g).map(raw)),
  all:()=>items.map(val),
  // opciós (választós) tételek: a kiválasztott opció definíciója
  opt:it=>(it.opts||[]).find((o,i)=>(o.v??i)===raw(it))}
}
const keys=(ks,f)=>c=>Object.fromEntries(ks.map(k=>[k,f(k,c)]))
const sums=ks=>keys(ks,(k,c)=>c.S(k))
const means=ks=>keys(ks,(k,c)=>c.M(k))
const means2=ks=>keys(ks,(k,c)=>r2(c.M(k)))
const counts=cs=>c=>Object.fromEntries(cs.map(k=>[k,c.items.filter(it=>it.opts&&it.opts.length&&c.raw(it)===k).length]))
const tot=(f=x=>x)=>c=>f(sum(c.all()))

const RECIPES={
 ecr:c=>({anx:c.M('anx'),avd:c.M('avd')}),
 smi:means(['vuln','angry','impulsive','happy','compliant','detached','soother','grandiose','bully','punitive','demanding','healthy','wise']),
 tas:c=>({total:sum(c.all()),...sums(['DIF','DDF','EOT'])(c)}),
 iief:sums(['EF','OF','SD','IS','OS']),
 pedt:c=>({total:sum(c.all())}),
 sdi:sums(['D','S']),
 des:c=>({total:mean(c.all()),ABS:c.M('ABS'),AMN:c.M('AMN'),DPD:c.M('DPD')}),
 ssss:sums(['PL','PI','OD']),
 nsss:c=>({total:sum(c.all()),...sums(['EGO','PA'])(c)}),
 saq:sums(['SC','SM','SA','AS']),
 love:c=>Object.fromEntries(['A','B','C','D','E'].map(k=>[k,c.items.filter(it=>c.raw(it)===k).length])),
 apo:c=>Object.fromEntries(['R','A','M','P','F'].map(k=>[k,c.items.filter(it=>c.raw(it)===k).length])),
 imago:c=>{
  // az 5 legnagyobb jelölt szükséglet (NEED), csökkenő sorrendben, stabil rendezéssel; 0 nem jelenik meg
  const top=c.inG('NEED').map(it=>({n:it.n,v:c.raw(it)||0})).sort((a,b)=>b.v-a.v).filter(x=>x.v>0).slice(0,5)
  return Object.fromEntries(top.map(x=>['n'+x.n,x.v]))
 },
 bf:sums(['O','C','E','A','N']),
 via:keys(['creativity','curiosity','judgment','learning','perspective','bravery','perseverance','honesty','zest','love','kindness','social_iq','teamwork','fairness','leadership','forgiveness','humility','prudence','self_regulation','beauty','gratitude','hope','humor','spirituality'],(k,c)=>c.S(k)),
 las:means2(['eros','ludus','storge','pragma','mania','agape']),
 tki:c=>{
  const o=Object.fromEntries(['comp','coll','compr','avoid','acc'].map(k=>[k,r2(c.M(k))]))
  o.assert=r2((o.comp+o.coll)/2-(o.avoid+o.acc)/2)
  o.coop=r2((o.coll+o.acc)/2-(o.comp+o.avoid)/2)
  return o
 },
 gott:c=>{
  const SS=['maps','fond','turn','repair'],HR=['crit','cont','def','stone']
  const o=Object.fromEntries([...SS,...HR].map(k=>[k,r2(c.M(k))]))
  o.strength=r2(mean(SS.map(k=>o[k])));o.risk=r2(mean(HR.map(k=>o[k])))
  return o
 },
 fti:sums(['exp','bld','dir','neg']),
 pvq:c=>{
  const V=['SD','ST','HE','AC','PO','SE','CO','TR','BE','UN'],mrat=mean(c.all())
  const HO={OC:['SD','ST','HE'],SE:['AC','PO'],CO:['SE','CO','TR'],ST:['BE','UN']}
  const o=Object.fromEntries(V.map(k=>[k,r2(c.M(k)-mrat)]))
  for(const [k,g] of Object.entries(HO))o['ho_'+k]=r2(mean(c.inG(...g).map(c.val))-mrat)
  return o
 },
 ft:c=>{
  const o={U:0,Q:0,O:0,R:0}
  for(const it of c.items){const op=c.opt(it);if(op&&op.s in o)o[op.s]++}
  return o
 },
 kolbe:keys(['ff','ft','qs','im'],(k,c)=>Math.round((c.M(k)-1)/4*9+1)),
 meq:c=>({total:sum(c.items.map(it=>c.opt(it).v))}),
 ips:c=>({total:c.S('p')}),
 ders:c=>{
  const G=['strat','nonacc','impulse','goals','aware','clarity']
  return {total:sum(G.map(k=>c.S(k))),...sums(G)(c)}
 },
 scs:c=>{
  const pos={SK:1,CH:1,MI:1,SJ:0,IS:0,OI:0}
  const o={total:r2(mean(c.all()))}
  // a negatív alskálák a nyers (nem fordított) átlagot mutatják
  for(const [k,p] of Object.entries(pos))o[k]=r2(p?c.M(k):c.rawM(k))
  return o
 },
 tfeq:c=>{
  const N={EE:3,UE:9,CR:6},o={}
  for(const k of Object.keys(N)){
   const raw=sum(c.inG(k).map(it=>c.opt(it).v))
   o[k]=Math.round((raw-N[k])/(3*N[k])*100)
  }
  return o
 },
 asrs:c=>{
  // ASRS-v1.1 A rész: 1–3. tétel küszöb „néha” (2), 4–6. tétel küszöb „gyakran” (3)
  const cut=[2,2,2,3,3,3]
  return {
   partA:c.items.filter(it=>it.n<=6&&c.raw(it)>=cut[it.n-1]).length,
   inatt:c.S('in'),hyper:c.S('hy'),
   partB:c.items.filter(it=>it.n>=7&&c.raw(it)>=3).length}
 },
 // az 1–9. tétel adja a pontszámot; a 10. a funkcionális nehézség, nem számít bele
 phq9:c=>({total:sum(c.items.filter(it=>it.n<=9).map(c.raw))}),
 gad7:c=>({total:c.S('p')}),
 rses:c=>({total:c.S('p')}),
 gse:c=>({total:c.S('p')}),
 bfne:c=>({total:c.S('p')}),
 obgy:c=>({total:r2(mean(c.all())),...means2(['KI','HA','KE','HI','LA'])(c)}),
 pulse:c=>({who5:c.S('W')*4,pss4:c.S('S'),cbiP:r1(c.M('B')),ucla:c.S('L'),sleep:sum(c.items.filter(it=>it.n>=19).map(c.raw))}),
 who5:c=>({total:c.S('p')*4}),
 pss:c=>({total:c.S('h')+c.S('e'),H:c.S('h'),E:c.S('e')}),
 cbi:c=>({P:r1(c.M('P')),W:r1(c.M('W'))}),
 brs:c=>({total:r2(c.M('p'))}),
 sccs:c=>({total:r2(c.M('p'))}),
 pswq:c=>({total:c.S('p')}),
 rrs:sums(['brood','reflect']),
 ius12:c=>({total:c.S('pros','inh'),pros:c.S('pros'),inh:c.S('inh')}),
 ecrrs:c=>({anx:r2(c.M('anx')),avd:r2(c.M('avd'))}),
 ucla:c=>({total:c.S('p')}),
 mspss:c=>({total:r2(c.M('SO','FA','FR')),SO:r2(c.M('SO')),FA:r2(c.M('FA')),FR:r2(c.M('FR'))}),
 csi:c=>({total:c.S('p')}),
 wfc:c=>({WIF:r2(c.M('WIF')),FIW:r2(c.M('FIW'))}),
 mlq:sums(['P','S']),
 maas:c=>({total:r2(c.M('p'))}),
 sci:c=>({total:sum(c.items.map(c.raw))}),
 ess:c=>({total:c.S('p')}),
 bas:c=>({total:r2(c.M('p'))}),
 uwes:c=>({total:r2(mean(c.all())),...means2(['VI','DE','AB'])(c)}),
 grit:c=>({total:r2(mean(c.all())),...means2(['CI','PE'])(c)}),
 saps:sums(['S','D']),
 swls:c=>({total:c.S('p')}),
 lotr:c=>({total:c.S('O')}),
 gq6:c=>({total:c.S('p')}),
 bpns:keys(['AS','AF','RS','RF','CS','CF'],(k,c)=>r2(c.M(k))),
 audit:c=>{
  const r=(a,b)=>sum(c.items.filter(it=>it.n>=a&&it.n<=b).map(c.raw))
  return {total:r(1,10),C:r(1,3),D:r(4,6),H:r(7,10)}
 },
 sas:c=>({total:c.S('p')}),
 bscs:c=>({total:r2(c.M('p'))}),
 maia2:means(['noticing','not-distract','not-worry','attention','emotional-aware','self-reg','body-listen','trusting']),
 sisses:means(['ses','sis1','sis2']),
 ysq:means(['ed','ab','ma','si','ds','su','fa','di','vh','em','sb','ss','ei','us','et','is','as','np','pu']),
 kotodes:c=>{
  // 1–7 skála, fordított tétel: 8 - v; szekció átlag 0–100-ra normálva
  const sec=g=>Math.round((c.M(g)-1)/6*100)
  return {anx:sec('anxiety'),avo:sec('avoidance')}
 }
}
export const instrumentsWithRecipe=Object.keys(RECIPES)
export function referenceScore(def,answers){
 const f=RECIPES[def.id]
 if(!f)throw new Error('Nincs referenciapontozó: '+def.id)
 return f(ctxOf(def,answers))
}
