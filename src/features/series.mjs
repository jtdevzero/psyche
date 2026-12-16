// 10.19 · Idősor-nézet: témánként, azonos skálán, jegyzetekkel (mi történt azon a héten) és a napi check-in heti átlagával.
// Csak azonos kérdőív, azonos skálanév, azonos tartomány és azonos pontozási verzió kerül egy ábrára.
const esc19c=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num19c=v=>Number(v).toLocaleString('hu-HU',{maximumFractionDigits:2})
const DAY19c=86400000
export const CHECKIN_LABELS=['Hangulat','Energia','Alvás']
export const checkinKey=day=>'checkin-'+day
// A check-in 1–5 gombos bevitele 2–10 közötti páros értékre képződik (a mentés 0–10 egész számot vár).
export const checkinValue=choice=>Math.max(1,Math.min(5,Math.round(choice)))*2
export function checkinRows(log={}){
 return Object.entries(log).filter(([k,x])=>/^checkin-\d{4}-\d\d-\d\d$/.test(k)&&Array.isArray(x.values)&&x.values.length===3)
  .map(([k,x])=>({date:k.slice(8),time:Date.UTC(+k.slice(8,12),+k.slice(13,15)-1,+k.slice(16,18)),values:x.values})).sort((a,b)=>a.time-b.time)
}
const weekStart19c=t=>{const d=new Date(t);return t-((d.getUTCDay()+6)%7)*DAY19c}
// Heti átlagok (hétfői kezdéssel) a [from,to] időszakra; a hiányos hét is átlagolódik a meglévő napokból.
export function weeklyCheckins(log,from,to){
 const buckets=new Map()
 for(const r of checkinRows(log)){
  const w=weekStart19c(r.time);if(w+7*DAY19c<from||w>to)continue
  const b=buckets.get(w)||{start:w,n:0,sum:[0,0,0]};b.n++;r.values.forEach((v,i)=>b.sum[i]+=v);buckets.set(w,b)
 }
 return [...buckets.values()].sort((a,b)=>a.start-b.start).map(b=>({start:b.start,n:b.n,mean:b.sum.map(s=>s/b.n)}))
}
// Egy skála összevethető mérései: a legutóbbi mérés skálájával azonos név, tartomány és pontozási verzió.
export function comparablePoints(history,id,key){
 const rows=history.filter(x=>x.id===id&&x.d[key]).sort((a,b)=>a.time-b.time)
 const last=rows.at(-1);if(!last)return null
 const ref=last.d[key],rev19c=last.revision??1
 const pts=rows.filter(x=>[0,2,3].every(i=>x.d[key][i]===ref[i])&&(x.revision??1)===rev19c).map(x=>({t:x.time,v:x.d[key][1],time:x.time}))
 return {label:ref[0],min:ref[2],max:ref[3],pts}
}
const clip19c=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1)+'…':s}
// Események: jegyzetek, kitöltött gyakorlatok, célok. Kívülről kapja a tartalmat, a függvény csak szűr és escape-el.
export function eventsInWeek(events,t,days=7){
 return events.filter(e=>e.t<=t+DAY19c&&e.t>t-days*DAY19c).sort((a,b)=>b.t-a.t)
}
export function seriesFigure({label,min,max,pts,events=[],weeks=[],stamp=t=>new Date(t).toLocaleDateString('hu-HU'),idx=0}){
 if(pts.length<2)return ''
 const W=480,H=250,L=52,R=14,T=16,B=weeks.length?112:60
 const t0=pts[0].t,t1=pts.at(-1).t,span=Math.max(1,t1-t0),plotH=H-T-B
 const X=t=>L+(W-L-R)*(t-t0)/span,Y=v=>T+plotH*(1-(v-min)/(max-min))
 const path=pts.map((p,i)=>(i?'L':'M')+X(p.t).toFixed(1)+' '+Y(p.v).toFixed(1)).join('')
 const inRange=events.filter(e=>e.t>=t0-7*DAY19c&&e.t<=t1+DAY19c)
 const marks=inRange.slice(0,60).map(e=>{const x=Math.max(L,Math.min(W-R,X(e.t)));return `<path d="M${x.toFixed(1)} ${H-B+10}l5 8l-5 8l-5 -8z" class="se10-ev"><title>${esc19c(stamp(e.t))} · ${esc19c(e.kind)}: ${esc19c(clip19c(e.text,80))}</title></path>`}).join('')
 const stripTop=H-B+34,rowH=22
 const strip=weeks.length?CHECKIN_LABELS.map((name,i)=>{
  const y=stripTop+i*(rowH+4)
  const cells=weeks.map(w=>{
   const a=Math.max(L,X(Math.max(w.start,t0))),b=Math.min(W-R,X(Math.min(w.start+7*DAY19c,t1)));if(b<=a)return ''
   return `<rect x="${a.toFixed(1)}" y="${y}" width="${(b-a).toFixed(1)}" height="${rowH}" rx="3" class="se10-cell" style="opacity:${(.15+.85*w.mean[i]/10).toFixed(2)}"><title>${esc19c(name)} · ${esc19c(stamp(w.start))} körüli hét: ${num19c(w.mean[i])} / 10 (${w.n} nap)</title></rect>`
  }).join('')
  return `<text x="${L-6}" y="${y+15}" text-anchor="end" class="se10-t">${esc19c(name.slice(0,3))}.</text>${cells}`
 }).join(''):''
 const grid=[0,.5,1].map(f=>{const v=min+(max-min)*f;return `<path d="M${L} ${Y(v).toFixed(1)}H${W-R}" stroke="currentColor" opacity=".18"/><text x="${L-6}" y="${(Y(v)+5).toFixed(1)}" text-anchor="end" class="se10-t">${num19c(v)}</text>`}).join('')
 const dots=pts.map((p,i)=>`<circle cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${i===pts.length-1?7:5}" class="${i===pts.length-1?'se10-d now':'se10-d'}"><title>${esc19c(stamp(p.t))} · ${num19c(p.v)}</title></circle>`).join('')
 const diff=pts.at(-1).v-pts[0].v
 const summary=`${esc19c(label)}: ${pts.length} mérés, ${esc19c(stamp(t0))} és ${esc19c(stamp(t1))} között, ${num19c(pts[0].v)} → ${num19c(pts.at(-1).v)}, a skála ${num19c(min)}–${num19c(max)}; ${inRange.length} jegyzet az időszakban`
 const table=`<table class="sr"><caption>${esc19c(label)} · mérések</caption><thead><tr><th>Időpont</th><th>Érték</th></tr></thead><tbody>${pts.map(p=>`<tr><td>${esc19c(stamp(p.t))}</td><td>${num19c(p.v)}</td></tr>`).join('')}</tbody></table>`
 const perPoint=pts.map(p=>{
  const ev=eventsInWeek(events,p.t),ci=weeks.find(w=>p.t>=w.start&&p.t<w.start+7*DAY19c)
  return `<details class="se10-wk"><summary>${esc19c(stamp(p.t))} · ${num19c(p.v)} · mi történt azon a héten? (${ev.length} bejegyzés${ci?', check-in: '+CHECKIN_LABELS.map((n,i)=>n.toLowerCase()+' '+num19c(ci.mean[i])).join(', '):''})</summary>${ev.length?`<ul>${ev.slice(0,8).map(e=>`<li><small>${esc19c(stamp(e.t))} · ${esc19c(e.kind)}</small> ${e.href?`<a href="#${esc19c(e.href)}">${esc19c(clip19c(e.text,140))}</a>`:esc19c(clip19c(e.text,140))}</li>`).join('')}</ul>`:'<p>Erre a hétre nincs jegyzet vagy gyakorlat.</p>'}</details>`
 }).join('')
 return `<figure class="se10" data-idx="${idx}"><figcaption>${esc19c(label)}</figcaption>
 <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${summary}">${grid}<path d="${path}" fill="none" class="se10-l"/>${dots}${marks}${strip}</svg>${table}
 <p class="se10-key"><span class="se10-k1"></span> mérések · <span class="se10-k2">◆</span> jegyzet vagy gyakorlat${weeks.length?' · sávok: napi check-in heti átlaga (sötétebb = magasabb)':''}</p>
 <p class="se10-sum"><b>${num19c(pts[0].v)} → ${num19c(pts.at(-1).v)}</b> (${diff>0?'+':diff<0?'−':''}${num19c(Math.abs(diff))}) · ${pts.length} mérés. Az eltérés mérési ingadozás is lehet, nem biztos változás.</p>${perPoint}</figure>`
}
