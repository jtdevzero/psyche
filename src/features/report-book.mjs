// A nyomtatható riportkönyv és a kapcsolódó kérdőívek térképe. Tiszta függvények: paraméterből dolgoznak, állapotot nem érnek el.
import {$} from '../core/dom.mjs'
import {esc,clean,stamp,fmt,dateOnly,deltaText} from '../core/format.mjs'
import {plot} from '../ui/charts-pure.mjs'
import {seriesFor,reportPages} from '../../analysis.mjs'
import {catalog as C} from '../../catalog.mjs'
import {clusters} from '../../atlas6.mjs'
import {crisisBlock} from './crisis.mjs'
// kindsOf(x): a mérés krízisjelzései (crisisKindsOfRow); a blokk a maszkolt riportban és minden oldalon megjelenik, nem kapcsolható ki.
export function reportBook(payload,mask=false,kindsOf=()=>[]){
 const pages=reportPages(payload)
 const rows=payload.map(x=>({id:x.id,time:Date.parse(x.date),d:Object.fromEntries(x.scales.map(s=>[s.key,[s.name,s.value,s.min,s.max]]))}))
 return pages.map(({x,part,blocks,scales},i)=>{
 const anchor=rows.find(r=>r.time===Date.parse(x.date))
 const values=scales.map(s=>({s,points:seriesFor(rows,x.id,s.key,anchor)}))
 const chart=!mask&&values.find(v=>v.points.length>1)
 return `<article class="paper"><div class="row"><strong>Ψ PSYCHE · Személyes riport</strong><small>${i+1} / ${pages.length} · ${payload.length} kijelölt mérés</small></div>
 <h2>${esc(x.title)}</h2><small>${mask?'Mérés · '+(payload.indexOf(x)+1):stamp(x.date)} · ${clean(C[x.id].ver)} ${blocks>1?' · '+part+'/'+blocks+'. rész':''}</small>
 <p>${mask?'':clean(x.summary)}</p>
 ${values.map(({s,points})=>`<div class="scoreline"><span>${clean(s.name)}</span><progress max="${s.max-s.min}" value="${s.value-s.min}"></progress><strong>${fmt(s.value)}</strong><small>${s.min} – ${s.max}${points.length>1?' · Δ '+deltaText(s.value-points.at(-2).value):''}</small></div>`).join('')||'Nincs külön skálaérték.'}
 ${chart?`<h3>${clean(chart.s.name)} · ${chart.points.length} mérés</h3>${plot(chart.points,chart.s.min,chart.s.max)}<small>${dateOnly(chart.points[0].time)} – ${dateOnly(anchor.time)} · Δ az előző kijelölt méréshez képest</small>`:''}
 <p>${clean(C[x.id].limit)}</p><b>${clean(C[x.id].q)}</b><p>Önreflexiós összesítés. Az eltérő skálák közvetlenül nem hasonlíthatók össze.</p>${crisisBlock(kindsOf(x))}</article>`
 }).join('')
}
export function relatedMap(id){
 const i=clusters.findIndex(c=>c[2].includes(id))
 return i<0?'':'<a class="overviewLink" href="#overview/'+i+'/'+id+'">'+clusters[i][0]+' · Kapcsolódó méréseim →</a>'
}
