// 11.01 · Bizonytalanság: ha egy mért érték egy megjelenített sáv határának közelében van, szelíd megjegyzés jelenik meg.
// Csak minőségi jelzés. Nincs mérési hiba, megbízhatósági intervallum vagy más számszerű bizonytalanság:
// a content/sources.json nem tartalmaz kérdőívenként ellenőrzött megbízhatósági adatot (alfa és szórás), és számot nem becsülünk.
// A pontozást, a fordított tételeket és a sávhatárokat nem érinti: a már megjelenített sávokat olvassa, újrapontozás nincs.
// Lusta modul (az eredményoldal tölti be). A függvények tiszta függvények, a betöltés a fillUncertainty-ben van.
import {crisisKindsOfRow,DES_SCREEN} from './crisis.mjs'

// Helyi megállapodás, nem klinikai érték: a hátralévő távolság legfeljebb egy válaszlépés, vagy a skála hatótávjának ennyi hányada.
export const NEAR_SHARE=0.05
export const NEAR_NOTE='Közel van a sáv határához; egy másik napon kicsit másképp is kijöhetne.'
export const NEAR_SCALES='Érintett skálák:'
// A krízisblokk küszöbei (crisis.mjs). Ezek közelében a megjegyzés nem jelenik meg: a jelzést nem relativizáljuk.
export const CRISIS_LIMIT={phq9:20,audit:20,des:DES_SCREEN}
const NO_BANDS=new Set(['ysq','imago']) // nincs sávhatár vagy nem sávos olvasat

const clean=x=>Math.round(x*1e6)/1e6
// A válaszlépcsőre igazított távolság: ennyi lépésnél messzebbre egyetlen értékkel sem jut el a mérés.
const snap=(T,step)=>step>0?Math.floor(T/step+1e-9)*step:T
export const nearLimit=(min,max,step=0)=>Math.max(step>0?step:0,NEAR_SHARE*(max-min))

// Egy érték „közel” van egy határhoz, ha a megengedett távolságon belül más sávba esne.
// classify: érték → sáv azonosítója (monoton), nem pontoz újra.
export function isNear(v,min,max,classify,step=0){
 if(![v,min,max].every(Number.isFinite)||!(max>min))return false
 const T=snap(nearLimit(min,max,step),step),c=classify(v)
 if(c===-1||c===undefined)return false
 return classify(clean(v-T))!==c||classify(clean(v+T))!==c
}

// ---- osztályozók: ugyanazok a sávok, amelyeket az eredményoldal mutat ----
export const cutClassifier=([c0,c1])=>v=>v>=c1?2:v<=c0?0:1 // reading-ui.mjs grade(): fejezet-/olvasati határok (cut)
export const thirdsClassifier=(min,max)=>v=>{const p=(v-min)/(max-min);return p>=.6667?2:p<=.3333?0:1} // a ponttartomány harmadai, mint a reading-ui.mjs grade()-ben
export const bandReadingsClassifier=(bandReadings,id,key)=>v=>bandReadings(id,key,v).findIndex(b=>b.active)
export const startsClassifier=starts=>v=>starts.filter(s=>s<=v+1e-9).length

// ---- a kérdőív saját sávjai (evaluate().h) és a legkisebb válaszlépés ----
// Csak olvassa a kiértékelést fiktív válaszokon; a pontozást nem módosítja. A bejárás a tests/band-limit-test.mjs módszerét követi.
const optsOf=(t,it)=>t.options(it).slice().sort((a,b)=>a.v-b.v)
const ansOf=(t,idx)=>Object.fromEntries(t.items.map((it,i)=>[it.n,optsOf(t,it)[idx[i]].v]))
const bandOf=(id,h)=>id==='ders'&&typeof h==='string'?(h.match(/\(([^)]+)\)\s*$/)||[])[1]:h
const evalIdx=(t,idx)=>{const r=t.evaluate(ansOf(t,idx));return {d:r.d,h:bandOf(t.id,r.h)}}

// Legkisebb pozitív változás, amit egyetlen tétel egy lépésnyi módosítása okoz (skálánként). 0, ha nem mérhető.
export function stepsOf(t){
 const base=t.items.map(()=>0),b0=evalIdx(t,base).d,out={}
 t.items.forEach((it,i)=>{
  if(optsOf(t,it).length<2)return
  const idx=base.slice();idx[i]=1
  let d;try{d=evalIdx(t,idx).d}catch{return}
  for(const k of Object.keys(b0)){
   const delta=Math.abs((d[k]?.[1]??NaN)-b0[k][1])
   if(delta>1e-9&&(!out[k]||delta<out[k]))out[k]=delta
  }
 })
 return out
}

// A kérdőív saját összpontszám-sávjainak kezdőértékei. null, ha az összpontszámnak nincs szöveges sávcímkéje.
export function engineStarts(t,key='total'){
 const first=evalIdx(t,t.items.map(()=>0))
 if(!first.d[key]||typeof first.h!=='string')return null
 const idx=t.items.map(()=>0)
 // minimumból indul: tételenként az a válasz, amelyik a legkisebb értéket adja
 for(let pass=0;pass<2;pass++)t.items.forEach((it,i)=>{
  let best=idx[i],bv=Infinity
  optsOf(t,it).forEach((_,j)=>{idx[i]=j;const v=evalIdx(t,idx).d[key][1];if(v<bv-1e-12){bv=v;best=j}})
  idx[i]=best
 })
 const last=t.items.map(it=>optsOf(t,it).length-1),dir=idx.map(v=>v===0?1:-1)
 const done=i=>dir[i]>0?idx[i]>=last[i]:idx[i]<=0
 let r=evalIdx(t,idx),cur=r.d[key][1];const seq=[{v:cur,h:r.h}]
 for(let guard=0;guard<5000;guard++){
  let moved=false
  for(let i=0;i<idx.length;i++){
   if(done(i))continue
   idx[i]+=dir[i]
   const r2=evalIdx(t,idx)
   if(r2.d[key][1]>cur+1e-12){cur=r2.d[key][1];seq.push({v:cur,h:r2.h});moved=true;break}
   idx[i]-=dir[i]
  }
  if(!moved){
   const i=idx.findIndex((_,j)=>!done(j));if(i<0)break
   idx[i]+=dir[i];const r2=evalIdx(t,idx)
   if(r2.d[key][1]>cur+1e-12)seq.push({v:cur=r2.d[key][1],h:r2.h})
  }
 }
 if(seq.some(p=>typeof p.h!=='string'||!p.h))return null
 // a címkében szereplő számot (pl. „összpontszám: 42 / 80”) nem tekintjük sávnak
 const norm=h=>h.replace(/[\d.,]+/g,'#')
 const starts=seq.filter((p,i)=>i>0&&norm(p.h)!==norm(seq[i-1].h)).map(p=>p.v)
 return starts.length?starts:null
}

// ---- egy eredménysor ----
// deps: {test, book, bandReadings}; mindegyik elhagyható (ami nincs, annak a sávjai nem számítanak).
// Visszatér: {skip:'crisis'|'none'|null, keys:[{key,label}]}
export function uncertaintyOf(row,deps={}){
 const none=skip=>({skip,keys:[]})
 if(!row||!row.d||NO_BANDS.has(row.id))return none('none')
 if(row.safety||crisisKindsOfRow(row).length)return none('crisis')
 const {test,book,bandReadings}=deps
 let steps={}
 if(test){try{steps=stepsOf(test)}catch{steps={}}}
 const keys=[],limit=CRISIS_LIMIT[row.id]
 for(const [key,val] of Object.entries(row.d)){
  if(!Array.isArray(val))continue
  const [label,v,min,max]=val,step=steps[key]||0
  // krízisküszöb közelében a megjegyzés nem jelenik meg (a krízisblokk élvez elsőbbséget)
  if(limit!==undefined&&key==='total'&&Number.isFinite(v)&&v>=limit-snap(nearLimit(min,max,step),step))return none('crisis')
  const classifiers=[]
  const bands=bandReadings?bandReadings(row.id,key,min):null
  if(bands)classifiers.push(bandReadingsClassifier(bandReadings,row.id,key))
  else{
   const sc=book?.skalak?.[row.id==='kotodes'?({anx:'anxiety',avo:'avoidance'}[key]||key):key]
   if(sc)classifiers.push(Array.isArray(sc.cut)&&sc.cut.length===2&&sc.cut.every(Number.isFinite)?cutClassifier(sc.cut):thirdsClassifier(min,max))
  }
  if(key==='total'&&test){
   let starts=null;try{starts=engineStarts(test,'total')}catch{starts=null}
   if(starts)classifiers.push(startsClassifier(starts))
  }
  if(classifiers.some(c=>isNear(v,min,max,c,step)))keys.push({key,label:String(label??key)})
 }
 return {skip:null,keys}
}

const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// Egy skála esetén csak a mondat; több skálánál alatta a skálák neve. Minden szöveg escape-elve.
export function uncertaintyHtml(info,single=false){
 if(!info||!info.keys.length)return ''
 const names=single?'':`<small class="unc11-names"><span>${NEAR_SCALES}</span> <b>${info.keys.map(k=>esc(k.label)).join(' · ')}</b></small>`
 return `<p class="unc11" role="note" data-unc="${info.keys.map(k=>esc(k.key)).join(' ')}"><span>${esc(NEAR_NOTE)}</span>${names?' '+names:''}</p>`
}

// Böngészős kapocs: betölti a kérdőívet, az olvasatot és a sávleírásokat, majd kitölti a helyet. Hiba esetén nem jelenít meg semmit.
export async function fillUncertainty({row,slot,ensureTest,stillHere=()=>true}){
 if(!row||!slot||!row.d||NO_BANDS.has(row.id)||row.safety||crisisKindsOfRow(row).length)return ''
 const [,book,bandsMod]=await Promise.all([
  Promise.resolve(ensureTest?.(row.id)).catch(()=>null),
  import('../../reading-index.mjs').then(m=>m.loadReading(row.id)).catch(()=>null),
  import('../../bands.mjs').catch(()=>null)
 ])
 const t=(await import('../../engine.mjs').catch(()=>null))?.tests?.[row.id]
 const html=uncertaintyHtml(uncertaintyOf(row,{test:t,book,bandReadings:bandsMod?.bandReadings}),Object.keys(row.d).length===1)
 if(html&&slot.isConnected&&stillHere())slot.innerHTML=html
 return html
}
