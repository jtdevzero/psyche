// SVG-diagramok tiszta része (idősor, Big Five radar): DOM nélkül, így Node-tesztben is betölthető. Az eseménykötés a charts.mjs-ben van.
import {fmt,stamp} from '../core/format.mjs'
import {traits} from '../features/tables.mjs'

// 11.01 · Kézzel rajzolt hatás kapcsolója (eszközszintű kulcs, nem része a mentésnek, alapból ki). A motor lusta modul (hand.mjs), csak bekapcsolva töltődik.
export const HAND_KEY='psyche-hand11'
export const handOn=()=>{try{return localStorage.getItem(HAND_KEY)==='1'}catch{return false}}
export const handSet=on=>{try{on?localStorage.setItem(HAND_KEY,'1'):localStorage.removeItem(HAND_KEY);return true}catch{return false}}
if(handOn())(globalThis.psycheUse?.hand?Promise.resolve():import('./hand.mjs')).catch(()=>{})
export function plot(points,lo,hi){
 if(points.length<2)return ''
 const span=points.at(-1).time-points[0].time||1
 const coords=points.map(p=>[12+416*(p.time-points[0].time)/span,94-80*(p.value-lo)/(hi-lo)])
 return `<svg class="timeplot" viewBox="0 0 440 110" role="img" aria-label="Időarányos diagram. ${points.length} mérés, ${lo} és ${hi} közötti skálán.">
 ${[14,54,94].map(y=>'<path stroke="currentColor" opacity=".17" d="M12 '+y+'H428"/>').join('')}
 <polyline fill="none" stroke="currentColor" stroke-width="2.5" points="${coords.join(' ')}"/>
 ${coords.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="4" fill="currentColor"><title>${stamp(points[j].time)} · ${fmt(points[j].value)}</title></circle>`).join('')}</svg>`
}
export function radar(current,old,plain){
 const keys=Object.keys(traits)
 const usable=x=>keys.every(k=>x?.d[k]?.[2]===12&&x.d[k][3]===60)
 if(!usable(current))return ''
 const point=(i,r)=>[180+Math.sin(i*2*Math.PI/5)*r,170-Math.cos(i*2*Math.PI/5)*r]
 const shape=x=>keys.map((k,i)=>point(i,typeof x==='number'?x:(x.d[k][1]-12)*2.5)).join(' ')
 return `<section class="radar"><h3>Az öt vonásod</h3><svg viewBox="0 0 360 328" role="img" aria-label="Big Five, a középpont 12, a külső vonal 60 pont">
 ${[30,60,90,120].map(r=>`<polygon points="${shape(r)}" class="rg10"/>`).join('')}
 ${keys.map((k,i)=>`<path d="M180 170L${point(i,120)}" class="rg10"/><text x="${point(i,146)[0]}" y="${point(i,146)[1]+5}" text-anchor="middle" fill="currentColor">${k}</text>`).join('')}
 ${usable(old)?`<polygon id="oldShape" points="${shape(old)}" stroke="#b37c3a" stroke-dasharray="6 4" stroke-width="3" fill="none"/>`:''}
 <polygon points="${shape(current)}" stroke="var(--blue)" fill="var(--blue)" fill-opacity=".16" stroke-width="3"/>
 ${keys.map((k,i)=>{const [x,y]=point(i,(current.d[k][1]-12)*2.5);return `<circle cx="${x}" cy="${y}" r="5" fill="var(--blue)"/>`}).join('')}</svg>
 ${usable(old)&&!plain?'<label><input id="compareBF" type="checkbox" checked> Előző mérés · szaggatott vonal</label>':''}
 <p>Belül 12, kívül 60 pont. A vonalak 12 pontonként követik egymást. A távolság a saját skálapontodat mutatja, népességi rangsor nélkül.</p>
 ${plain?`<p>${keys.map(k=>`${k} ${fmt(current.d[k][1])}`).join(' · ')}</p>`:`<div class="traitbar">${keys.map(k=>`<button data-trait="${k}" aria-pressed="false">${k} · ${fmt(current.d[k][1])}</button>`).join('')}</div>
 <div id="reading" aria-live="polite"></div>`}</section>`
}
