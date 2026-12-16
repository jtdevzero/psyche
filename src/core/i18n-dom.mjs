import {PROSE_GROUPS} from './lang-cache.mjs'
// összetett címkék ('A × B · hiányzó mérés') elválasztói
export const PROSE_SEP=/( · | × | — )/
// Felületi szövegek fordítása futásidőben: pontos egyezés a magyar szövegre (szóköz-normalizálva).
// A felhasználó saját szövegei (textarea, input érték) érintetlenek; hiányzó szótárbejegyzésnél a magyar marad.
const DOM_ATTRS=['placeholder','aria-label','title','alt']
const DOM_SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','NOSCRIPT','INPUT'])
const domNorm=s=>s.replace(/\s+/g,' ').trim()
export function makeTranslator(dict,{dot=false}={}){
  const map=new Map(Object.entries(dict).map(([k,v])=>[domNorm(k),v]))
  const stats={hit:0,miss:0}
  // minták: a szám helyére {n} kerül (pl. "{n} szó · kb. {n} perc olvasás"); a számok sorrendben visszakerülnek.
  // Tizedes vesszős szám (3,5) egy darab {n}; az angolban a tizedesvessző ponttá válik (dot).
  const fill=(pv,nums)=>{let i=0;return pv.replace(/\{n\}/g,()=>{const x=nums[i++]??'';return dot?x.replace(',','.'):x})}
  const one=t=>{
    const v=map.get(t)
    if(v&&typeof v==='string')return v
    if(!/\d/.test(t))return null
    // a magyar számokból álló dátum (2025. 12. 06. 10:23) idegen nyelven ISO alakban jelenik meg
    const d=/^(\d{4})\. (\d{1,2})\. (\d{1,2})\.(?: (\d{1,2}:\d{2}))?$/.exec(t)
    if(d)return `${d[1]}-${d[2].padStart(2,'0')}-${d[3].padStart(2,'0')}${d[4]?' '+d[4]:''}`
    for(const re of [/\d+(?:,\d+)?/g,/\d+/g]){
      const nums=[];const key=t.replace(re,m=>{nums.push(m);return '{n}'})
      const pv=map.get(key);if(typeof pv==='string')return fill(pv,nums)
    }
    return null
  }
  // összetett címke ("A × B · hiányzó mérés"): ha egészében nincs találat, a részek külön fordulnak
  const tr=s=>{
    const t=domNorm(s),v=one(t)
    if(v)return v
    const parts=t.split(PROSE_SEP);if(parts.length<2)return null
    let hit=0;const out=parts.map((p,i)=>{if(i%2)return p;const r=p?one(p):null;if(r)hit++;return r??p})
    return hit?out.join(''):null
  }
  function node(n){
    if(n.nodeType===3){
      const p=n.parentElement;if(!p||DOM_SKIP.has(p.tagName)||p.closest('[data-no-i18n]'))return
      const t=domNorm(n.nodeValue);if(!t)return
      const v=tr(t);if(v&&v===t)stats.hit++;else if(v){const nv=n.nodeValue;n.nodeValue=/^\s*/.exec(nv)[0]+v+/\s*$/.exec(nv)[0];stats.hit++}else stats.miss++
    }else if(n.nodeType===1&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'&&!n.closest('[data-no-i18n]')){
      // a mezők tulajdonságai (placeholder, aria-label) fordíthatók, az értékük és a szövegük nem
      for(const a of DOM_ATTRS){const v=n.getAttribute(a);if(v){const t=tr(v);if(t&&t!==v)n.setAttribute(a,t)}}
      if(!DOM_SKIP.has(n.tagName))for(const c of n.childNodes)node(c)
    }
  }
  // hosszabb szövegek (prose): a felületi szótár felülírja az átfedést
  const extend=d=>{for(const [k,v] of Object.entries(d)){const n=domNorm(k);if(!map.has(n))map.set(n,v)}}
  return {node,stats,tr,extend}
}
export async function startDomTranslation(lang,root=document.body,fetcher=fetch){
  if(lang==='hu'||globalThis.location?.protocol==='file:')return null
  // felületi szótár (ui.json) és az eredményoldalak szövegei (results.json); az utóbbi csak kiegészít
  let dict={}
  for(const f of ['results','ui'])try{const r=await fetcher(`./content/i18n/${lang}/${f}.json`);if(r.ok)dict={...dict,...await r.json()}}catch{}
  if(!Object.keys(dict).length)return null
  const T=makeTranslator(dict,{dot:lang==='en'});let busy=false
  const run=()=>{busy=true;T.node(root);const t=T.tr(document.title);if(t)document.title=t;busy=false}
  run()
  // hosszabb szövegek (szabályok, gyakorlatok, esszék…): az első megjelenítés után, csoportonként, szabad időben; hiányzó fájl esetén a magyar marad
  const later=cb=>(globalThis.requestIdleCallback||(f=>setTimeout(f,50)))(cb)
  T.prose=(async()=>{for(const g of PROSE_GROUPS){await new Promise(r=>later(r));try{const r=await fetcher(`./content/i18n/${lang}/prose/${g}.json`);if(r.ok){T.extend(await r.json());run()}}catch{}}})()
  new MutationObserver(ms=>{if(busy)return;busy=true;for(const m of ms){if(m.type==='characterData')T.node(m.target);else for(const n of m.addedNodes)T.node(n)};busy=false}).observe(root,{childList:true,subtree:true,characterData:true})
  return T
}
