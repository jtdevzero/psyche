import {PROSE_GROUPS,PROSE_SEP} from './i18n-prose.mjs'
// Felületi szövegek fordítása futásidőben: pontos egyezés a magyar szövegre (szóköz-normalizálva).
// A felhasználó saját szövegei (textarea, input érték) érintetlenek; hiányzó szótárbejegyzésnél a magyar marad.
const DOM_ATTRS=['placeholder','aria-label','title','alt']
const DOM_SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','NOSCRIPT','INPUT'])
const domNorm=s=>s.replace(/\s+/g,' ').trim()
export function makeTranslator(dict){
  const map=new Map(Object.entries(dict).map(([k,v])=>[domNorm(k),v]))
  const stats={hit:0,miss:0}
  // minták: a szám helyére {n} kerül (pl. "{n} szó · kb. {n} perc olvasás"); a számok sorrendben visszakerülnek
  const one=t=>{
    const v=map.get(t)
    if(v&&typeof v==='string')return v
    if(!/\d/.test(t))return null
    const nums=[];const key=t.replace(/\d+/g,m=>{nums.push(m);return '{n}'})
    const pv=map.get(key);if(typeof pv!=='string')return null
    let i=0;return pv.replace(/\{n\}/g,()=>nums[i++]??'')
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
      const v=tr(t);if(v){n.nodeValue=n.nodeValue.replace(t,()=>v);stats.hit++}else stats.miss++
    }else if(n.nodeType===1&&!DOM_SKIP.has(n.tagName)&&!n.closest('[data-no-i18n]')){
      for(const a of DOM_ATTRS){const v=n.getAttribute(a);if(v){const t=tr(v);if(t)n.setAttribute(a,t)}}
      for(const c of n.childNodes)node(c)
    }
  }
  return {node,stats,tr}
}
export async function startDomTranslation(lang,root=document.body,fetcher=fetch){
  if(lang==='hu'||globalThis.location?.protocol==='file:')return null
  let dict={};try{const r=await fetcher(`./content/i18n/${lang}/ui.json`);if(r.ok)dict=await r.json()}catch{}
  // hosszabb szövegek (szabályok, gyakorlatok, esszék…): külön fájlok, a felületi szótár felülírja az átfedést
  const prose=await Promise.all(PROSE_GROUPS.map(async g=>{try{const r=await fetcher(`./content/i18n/${lang}/prose/${g}.json`);return r.ok?await r.json():{}}catch{return {}}}))
  dict=Object.assign({},...prose,dict)
  if(!Object.keys(dict).length)return null
  const T=makeTranslator(dict);let busy=false
  const run=()=>{busy=true;T.node(root);const t=T.tr(document.title);if(t)document.title=t;busy=false}
  run()
  new MutationObserver(ms=>{if(busy)return;busy=true;for(const m of ms){if(m.type==='characterData')T.node(m.target);else for(const n of m.addedNodes)T.node(n)};busy=false}).observe(root,{childList:true,subtree:true,characterData:true})
  return T
}
