// 10.19 · Eredmény: összkép sor, két mérés összevetése („Mi változott?”), gyakorlatajánló.
// Tiszta függvények: minden megjelenő szöveg escape-elve, a pontozást nem érintik, eltérő skálákat nem vetnek össze.
import {crisisKindsOfRow} from './crisis.mjs'
const esc19a=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num19a=v=>Number(v).toLocaleString('hu-HU',{maximumFractionDigits:2})
const signed19a=v=>(v>0?'+':v<0?'−':'')+num19a(Math.abs(v))
const share19a=(v,min,max)=>Math.max(0,Math.min(1,(v-min)/(max-min)))
const pct19a=p=>Math.round(p*100)+'%'
export const revisionOf=r=>r?.revision??1
// Közös, helyi megállapodású küszöb: a skála tartományának ennyi hányada alatti eltérést „közel azonosnak” nevezzük. Nem klinikai érték.
export const SMALL_CHANGE=0.05

// Két skálaérték csak akkor vethető össze, ha a név, az alsó és a felső határ is azonos.
export const sameScale=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[2]===b[2]&&a[3]===b[3]

// Összevetés: azonos kérdőív és azonos pontozási verzió kell; skálánként az azonos tartomány.
export function compareRows(a,b){
 const sameInstrument=a.id===b.id,sameRevision=revisionOf(a)===revisionOf(b)
 const keys=[...new Set([...Object.keys(a.d),...Object.keys(b.d)])]
 const rows=keys.map(key=>{
  const x=a.d[key],y=b.d[key]
  if(!sameInstrument)return {key,label:(x||y)[0],ok:false,reason:'instrument'}
  if(!sameRevision)return {key,label:(x||y)[0],ok:false,reason:'revision'}
  if(!x||!y)return {key,label:(x||y)[0],ok:false,reason:'missing'}
  if(!sameScale(x,y))return {key,label:y[0],ok:false,reason:'range'}
  const delta=y[1]-x[1],rel=(y[1]-x[1])/(x[3]-x[2])
  return {key,label:x[0],ok:true,from:x[1],to:y[1],min:x[2],max:x[3],delta,rel}
 })
 return {rows,ok:rows.filter(r=>r.ok),skipped:rows.filter(r=>!r.ok),sameInstrument,sameRevision}
}
const REASONS={instrument:'eltérő kérdőív',revision:'eltérő pontozási verzió',missing:'csak az egyik mérésben szerepel',range:'eltérő skálatartomány'}
export const reasonText=r=>REASONS[r]||r
// Egy mondatos összefoglaló: számokból épül, értékítélet nélkül.
export function changeSentence(cmp){
 const rows=cmp.ok
 if(!rows.length)return 'Nincs közös, összevethető skála a két mérés között.'
 const up=rows.filter(r=>r.rel>SMALL_CHANGE),down=rows.filter(r=>r.rel<-SMALL_CHANGE),same=rows.length-up.length-down.length
 const top=[...rows].sort((p,q)=>Math.abs(q.rel)-Math.abs(p.rel)||p.key.localeCompare(q.key))[0]
 const parts=[]
 if(up.length)parts.push(up.length+' skálán magasabb')
 if(down.length)parts.push(down.length+' skálán alacsonyabb')
 if(same)parts.push(same+' skálán közel azonos')
 const lead=Math.abs(top.rel)>SMALL_CHANGE?` A legnagyobb eltérés: ${top.label}, ${signed19a(top.delta)} pont (a skála tartományának ${pct19a(Math.abs(top.rel))}-a).`:' Egyik skálán sincs számottevő eltérés.'
 return `A második mérés ${parts.join(', ')} az elsőnél.${lead}`
}
export const CHANGE_NOTE='A „közel azonos” a skála tartományának 5%-a alatti eltérés; ez helyi megállapodás, nem klinikai érték. Mérési ingadozás és az éppen aktuális helyzet is okozhat eltérést, ezért a változás nem biztos javulás vagy romlás.'

// Két mérés, skálánként: kör az előzőnek, tömör pont a mostaninak; az értékek szövegben is szerepelnek.
export function changeBoard(a,b,stamp=t=>new Date(t).toLocaleDateString('hu-HU')){
 const cmp=compareRows(a,b)
 const list=cmp.ok.map(r=>{
  const p0=share19a(r.from,r.min,r.max)*100,p1=share19a(r.to,r.min,r.max)*100
  const dir=r.rel>SMALL_CHANGE?'↑ magasabb':r.rel<-SMALL_CHANGE?'↓ alacsonyabb':'≈ közel azonos'
  return `<li class="chg10" data-key="${esc19a(r.key)}"><div class="chg10-head"><strong>${esc19a(r.label)}</strong><span class="chg10-delta">${signed19a(r.delta)} pont · ${dir}</span></div>
  <span class="lolli10-rail" aria-hidden="true"><i style="width:${p1.toFixed(1)}%"></i><em style="left:${p0.toFixed(1)}%"></em><u style="left:${p1.toFixed(1)}%"></u></span>
  <small>${esc19a(stamp(a.time))}: ${num19a(r.from)} → ${esc19a(stamp(b.time))}: ${num19a(r.to)} · skála ${num19a(r.min)}–${num19a(r.max)}</small></li>`
 }).join('')
 const skipped=cmp.skipped.length?`<p class="note10">Nem vethető össze: ${cmp.skipped.map(r=>esc19a(r.label)+' ('+reasonText(r.reason)+')').join('; ')}.</p>`:''
 return `<section class="board10 change10" aria-label="Mi változott?"><h3>Mi változott?</h3><p class="lead10" data-role="sentence">${esc19a(changeSentence(cmp))}</p>${list?`<ul>${list}</ul>`:''}${skipped}<p class="note10">${esc19a(CHANGE_NOTE)}</p></section>`
}

// YSQ: az 5–6-os válaszok arányának változása; kiegészítő mutató, nem határérték.
export function ysqHighChange(a,b){
 if(a.id!=='ysq'||!a.ext?.high||!b.ext?.high||revisionOf(a)!==revisionOf(b))return ''
 const rows=Object.keys(b.ext.high).filter(k=>a.ext.high[k]&&a.d[k]&&b.d[k]).map(k=>{
  const [n0,m0]=a.ext.high[k],[n1,m1]=b.ext.high[k];return {k,label:b.d[k][0],p0:m0?n0/m0:0,p1:m1?n1/m1:0,n0,m0,n1,m1}
 }).filter(r=>r.p0!==r.p1).sort((x,y)=>Math.abs(y.p1-y.p0)-Math.abs(x.p1-x.p0)).slice(0,5)
 if(!rows.length)return ''
 return `<section class="board10 change10"><h4>Kiegészítő mutató: az 5–6-os válaszok aránya</h4><ul>${rows.map(r=>`<li class="chg10"><div class="chg10-head"><strong>${esc19a(r.label)}</strong><span class="chg10-delta">${r.n0}/${r.m0} (${pct19a(r.p0)}) → ${r.n1}/${r.m1} (${pct19a(r.p1)})</span></div></li>`).join('')}</ul><p class="note10">Ez a mutató az átlag mellett kiegészítő információ, nem határérték és nem diagnózis. A legnagyobb eltérésű öt sémát mutatjuk.</p></section>`
}

// ÖSSZKÉP sor: három jelzés az eredmény tetején. Mindhárom a skálán belüli helyzetet vagy a változást írja le, nem diagnózis.
export function overviewSignals(r,old,count=1){
 const list=Object.entries(r.d).map(([key,[label,v,min,max]])=>({key,label,v,min,max,p:share19a(v,min,max)})).sort((a,b)=>b.p-a.p||a.key.localeCompare(b.key))
 if(!list.length)return []
 const out=[],top=list[0]
 out.push({role:'high',title:list.length>1?'A skálán belül a legmagasabb':'Az értéked',key:top.key,main:top.label,value:`${num19a(top.v)} (${num19a(top.min)}–${num19a(top.max)})`,sub:`a skála tartományának ${pct19a(top.p)}-a`})
 const cmp=old&&old.id===r.id?compareRows(old,r):null
 const moved=cmp?[...cmp.ok].sort((a,b)=>Math.abs(b.rel)-Math.abs(a.rel)||a.key.localeCompare(b.key))[0]:null
 if(moved)out.push({role:'change',title:'Legnagyobb változás az előző mérés óta',key:moved.key,main:moved.label,value:`${signed19a(moved.delta)} pont`,sub:Math.abs(moved.rel)>SMALL_CHANGE?`${num19a(moved.from)} → ${num19a(moved.to)}`:'közel azonos (helyi 5%-os megállapodás)'})
 else out.push({role:'change',title:'Változás',key:'',main:old?'Nem vethető össze':'Első mérésed',value:'–',sub:old?'az előző mérés pontozása vagy skálatartománya eltér':'a változás a következő méréstől látható'})
 if(r.id==='ysq'&&r.ext?.high){
  const hi=Object.entries(r.ext.high).filter(([k,[n]])=>r.d[k]&&n>0).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1]||a[0].localeCompare(b[0]))[0]
  if(hi)out.push({role:'extra',title:'Legtöbb 5–6-os válasz (kiegészítő mutató)',key:hi[0],main:r.d[hi[0]][0],value:`${hi[1][0]}/${hi[1][1]}`,sub:`${pct19a(hi[1][0]/hi[1][1])} · nem határérték`})
 }
 if(out.length<3){
  if(list.length>1){const lo=list.at(-1);out.push({role:'low',title:'A skálán belül a legalacsonyabb',key:lo.key,main:lo.label,value:`${num19a(lo.v)} (${num19a(lo.min)}–${num19a(lo.max)})`,sub:`a skála tartományának ${pct19a(lo.p)}-a`})}
  else out.push({role:'count',title:'Mérések száma',key:'',main:'Ennél a kérdőívnél',value:String(count),sub:count>1?'idősor a lenti ábrán':'a második méréstől látható az idősor'})
 }
 return out.slice(0,3)
}
export function overviewRow(r,old,count=1){
 const sig=overviewSignals(r,old,count)
 if(!sig.length)return ''
 const body=s=>`<span class="sig10-t">${esc19a(s.title)}</span><b class="sig10-m">${esc19a(s.main)}</b><span class="sig10-v">${esc19a(s.value)}</span><small>${esc19a(s.sub)}</small>`
 return `<section class="sum10" aria-label="Összkép">${sig.map(s=>s.key?`<button type="button" class="sig10" data-role="${s.role}" data-open6="${esc19a(s.key)}">${body(s)}</button>`:`<div class="sig10" data-role="${s.role}">${body(s)}</div>`).join('')}<p class="sum10-note">Ez a három jelzés a skálán belüli helyzetet és a változást mutatja. Nem diagnózis és nem értékítélet.</p></section>`
}

// Gyakorlatajánló: a legerősebb jelzéshez tartozó (fejezettel rendelkező) skála gyakorlatai közül egyet kínál.
// A sorszám a korábbi mérések számából jön, így ismétléskor a következő gyakorlat látszik. Veszélyjelzéses eredménynél nem ajánl.
const inline19a=t=>esc19a(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
export function exercisesOf(ch){
 if(!ch?.sections)return []
 const sec=ch.sections.find(s=>/^(gyakorlat|exercise|[uü]bung)/i.test(s.h))||ch.sections[13]
 if(!sec)return []
 const out=[]
 for(const b of sec.blocks){
  if(b.k==='h3'){out.push({title:b.t.replace(/^\d+\.\s*/,''),paras:[]});continue}
  if(out.length&&b.k==='p')out.at(-1).paras.push(b.t)
 }
 return out.filter(x=>x.paras.length)
}
export function pickExercise(ch,seed=0){
 const list=exercisesOf(ch);if(!list.length)return null
 const ex=list[((seed%list.length)+list.length)%list.length]
 const meta=ex.paras.find(p=>/^\*[^*]+:\*/.test(p)&&!/^\*(biztonsági|safety|sicherheit)/i.test(p))
 const safety=ex.paras.find(p=>/^\*(biztonsági|safety|sicherheit)/i.test(p))
 const body=ex.paras.find(p=>p!==meta&&p!==safety)
 return {title:ex.title,meta:meta||'',body:body||'',safety:safety||'',index:list.indexOf(ex),total:list.length}
}
// A skálák sorrendje a tartomány kitöltöttsége szerint; a gyakorlatajánló és a #why nézet is ezt használja.
export const rankScales=r=>Object.entries(r.d).map(([key,[label,v,min,max]])=>({key,label,p:share19a(v,min,max)})).sort((a,b)=>b.p-a.p||a.key.localeCompare(b.key))
export function recommendation(r,getChapter,priorCount=0){
 if(!r||r.safety||crisisKindsOfRow(r).length)return null
 const list=rankScales(r)
 for(const s of list){
  const ch=getChapter(r.id+'.'+s.key)
  const ex=ch&&pickExercise(ch,priorCount)
  if(ex)return {key:s.key,label:s.label,slug:r.id+'.'+s.key,chapterTitle:ch.title,...ex}
 }
 return null
}
export function recommendationCard(rec,id){
 if(!rec)return ''
 return `<section class="rec10" aria-label="Gyakorlat a legerősebb jelzéshez"><span class="tag">GYAKORLAT A LEGMAGASABB SKÁLÁHOZ</span><h3>${esc19a(rec.title)}</h3><p class="rec10-for">Ehhez a skálához: <b>${esc19a(rec.label)}</b> · fejezet: <span>${esc19a(rec.chapterTitle)}</span> · <span>${rec.index+1}. a ${rec.total} gyakorlatból</span></p>
 ${rec.meta?`<p class="rec10-meta">${inline19a(rec.meta)}</p>`:''}${rec.body?`<p>${inline19a(rec.body)}</p>`:''}${rec.safety?`<p class="rec10-safe">${inline19a(rec.safety)}</p>`:''}
 <p class="rec10-note">Ez nem terápia és nem diagnózis. Ha a gyakorlat nyugtalanító érzést kelt, hagyd abba, és beszélj egy bizalmas emberrel vagy szakemberrel.</p>
 <div class="tools"><a class="btn" href="#chapter9/${esc19a(id)}/${esc19a(rec.key)}">A teljes fejezet és a többi gyakorlat →</a><a class="tag" href="#notes/${esc19a(id)}">Feljegyzem a naplóban →</a></div></section>`
}
