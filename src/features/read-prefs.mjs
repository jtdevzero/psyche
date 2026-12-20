// 10.51 · Olvashatóság: betűméret, sorköz, nagy kontraszt. Lusta modul (a Beállításokból töltődik), a globalThis.psycheUse jegyzékbe regisztrál.
// Eszközszintű localStorage-kulcs, NEM része a mentésnek. A korai alkalmazást a read-boot.js végzi; itt a kezelőfelület és ugyanaz a normalizálás van.
import {esc} from '../core/format.mjs'
import {handOn,handSet} from '../ui/charts-pure.mjs'
export const RP_KEY='psyche-read51'
export const RP_SIZES=[100,115,130],RP_LINES=[0,1,2],RP_CONTRAST=['auto','on','off']
export const rpNormalize=raw=>{
 let o=raw;if(typeof raw==='string'){try{o=JSON.parse(raw)}catch{o=null}}
 o=o&&typeof o==='object'?o:{}
 return {fs:RP_SIZES.includes(o.fs)?o.fs:100,lh:RP_LINES.includes(o.lh)?o.lh:0,hc:RP_CONTRAST.includes(o.hc)?o.hc:'auto'}
}
export const rpLoad=()=>{try{return rpNormalize(localStorage.getItem(RP_KEY))}catch{return rpNormalize(null)}}
export const rpSave=p=>{try{localStorage.setItem(RP_KEY,JSON.stringify(rpNormalize(p)));return true}catch{return false}}
// a nagy kontraszt tényleges állapota: kézi be/ki, vagy automatikusan a rendszer prefers-contrast: more beállítása
export const rpContrastOn=(p,system)=>p.hc==='on'||(p.hc!=='off'&&!!system)
export function rpApply(p,root=document.documentElement,system=!!globalThis.matchMedia?.('(prefers-contrast: more)').matches){
 root.setAttribute('data-fs',p.fs);root.setAttribute('data-lh',p.lh);root.setAttribute('data-hc',rpContrastOn(p,system)?'on':'off')
}
const RP_GROUPS=[
 ['fs','Betűméret',[[100,'100%'],[115,'115%'],[130,'130%']]],
 ['lh','Sorköz',[[0,'Normál'],[1,'Tágas'],[2,'Nagyon tágas']]],
 ['hc','Nagy kontraszt',[['auto','Rendszer szerint'],['on','Be'],['off','Ki']]]
]
export function rpHtml(p){
 return `<section class="pane rp51" id="rp51"><h3>Olvashatóság</h3><p>Betűméret, sorköz és kontraszt. Csak ezen az eszközön érvényes, nem kerül a mentésbe.</p>`+
 RP_GROUPS.map(([k,title,opts])=>`<div class="rp51-g" role="group" aria-labelledby="rp51-${k}"><h4 id="rp51-${k}">${esc(title)}</h4><div class="tools">`+
  opts.map(([v,label])=>`<button type="button" class="${p[k]===v?'btn':'tag'}" data-rp="${k}" data-v="${esc(v)}" aria-pressed="${p[k]===v}">${esc(label)}</button>`).join('')+`</div></div>`).join('')+
 `<p class="rp51-s"><button type="button" class="tag" data-rp-reset>Alapértékek</button></p></section>`
}
// 11.01 · Kézzel rajzolt ábrák: külön, eszközszintű kulcs (psyche-hand11), alapból ki; az ábrák a következő kirajzolásukkor veszik át
export function handHtml(on){
 return `<section class="pane rp51" id="hand11"><h3>Kézzel rajzolt ábrák</h3><p>Az ábrák és a diagramok vonalai enyhén remegő, tollrajzszerű hatást kapnak. Az értékek, a címkék és a szöveges változat nem változnak. Csak ezen az eszközön érvényes, nem kerül a mentésbe. Az ábrák a következő megnyitáskor rajzolódnak át.</p>`+
 `<div class="rp51-g" role="group" aria-labelledby="hand11-t"><h4 id="hand11-t">Kézzel rajzolt hatású ábrák</h4><div class="tools">`+
 [[0,'Ki'],[1,'Be']].map(([v,label])=>`<button type="button" class="${!!v===on?'btn':'tag'}" data-hand="${v}" aria-pressed="${!!v===on}">${esc(label)}</button>`).join('')+`</div></div></section>`
}
export function mountReadPrefs(el){
 if(!el)return
 let p=rpLoad()
 const draw=()=>{
  el.innerHTML=rpHtml(p)+handHtml(handOn())
  el.querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>{
   const k=b.dataset.rp,v=k==='hc'?b.dataset.v:Number(b.dataset.v)
   p=rpNormalize({...p,[k]:v});rpSave(p);rpApply(p);draw();el.querySelector(`[data-rp="${k}"][aria-pressed="true"]`)?.focus()
  })
  el.querySelectorAll('[data-hand]').forEach(b=>b.onclick=()=>{const v=b.dataset.hand==='1';handSet(v);if(v)import('../ui/hand.mjs').catch(()=>{});draw();el.querySelector('[data-hand][aria-pressed="true"]')?.focus()})
  el.querySelector('[data-rp-reset]').onclick=()=>{p=rpNormalize(null);rpSave(p);rpApply(p);draw();el.querySelector('[data-rp-reset]')?.focus()}
 }
 draw()
}
;(globalThis.psycheUse??={}).readPrefs=mountReadPrefs
