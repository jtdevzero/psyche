// 11.01 · Kézzel rajzolt hatás (választható, alapból ki; lusta modul, csak bekapcsolt állapotban töltődik a charts-pure.mjs-ből és a Beállításokból).
// Az SVG-vonalak koordinátáit az ábra azonosítójából seedelt, kis eltolással rajzolja át: ugyanaz az ábra mindig ugyanúgy néz ki, a pontok sorrendje és az
// adatpontok (polyline/polygon csúcsai, jelölő körök) száma nem változik, a szöveg, az aria és a szöveges változat érintetlen. Eszközszintű kulcs (psyche-hand11),
// nem része a mentésnek. Kikapcsolva ez a modul be sem töltődik, a kimenet bájtra azonos a korábbival; animáció nincs.
const on=()=>{try{return localStorage.getItem('psyche-hand11')==='1'}catch{return false}}
export const HAND_AMP={fig:1.6,precise:.8} // viewBox-egység; a pontossági tengelyű diagramokon (idősor, radar) 1,2 px alatt marad
const hSeed=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const hRng=a=>()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const hn=v=>String(Math.round(v*100)/100)
// d: csak M L H V A Z (abszolút és relatív); más parancsnál (görbe) változatlan marad. A hosszú egyenes szakaszba egy közbenső pont kerül.
export function handPath(d,rnd,amp){
 const tk=[...d.matchAll(/([MLHVAZmlhvaz])([^MLHVAZmlhvaz]*)/g)]
 if(/[^MLHVAZmlhvaz\d\s.,-]/.test(d))return d
 const j=()=>(rnd()*2-1)*amp
 let out='',cx=0,cy=0,sx=0,sy=0
 const pt=(x,y)=>hn(x+j())+' '+hn(y+j())
 for(const [,c,a] of tk){
  const n=(a.match(/-?\d*\.?\d+/g)||[]).map(Number),rel=c>='a',C=c.toUpperCase()
  if(C==='Z'){out+='z';cx=sx;cy=sy;continue}
  if(C==='H'||C==='V'){for(const v of n){const x=C==='H'?(rel?cx+v:v):cx,y=C==='V'?(rel?cy+v:v):cy;out+=seg(cx,cy,x,y);cx=x;cy=y}continue}
  if(C==='A'){for(let i=0;i+6<n.length;i+=7){const x=rel?cx+n[i+5]:n[i+5],y=rel?cy+n[i+6]:n[i+6];out+='A'+n[i]+' '+n[i+1]+' '+n[i+2]+' '+n[i+3]+' '+n[i+4]+' '+pt(x,y);cx=x;cy=y}continue}
  for(let i=0;i+1<n.length;i+=2){const x=rel?cx+n[i]:n[i],y=rel?cy+n[i+1]:n[i+1];if(C==='M'&&i===0){out+='M'+pt(x,y);sx=x;sy=y}else out+=seg(cx,cy,x,y);cx=x;cy=y}
 }
 function seg(x0,y0,x1,y1){const m=Math.hypot(x1-x0,y1-y0)>40?'L'+pt((x0+x1)/2,(y0+y1)/2):'';return m+'L'+pt(x1,y1)}
 return out
}
// svg: egy kész SVG-szöveg. A <defs> (nyílhegy) és az ikonok (.fig-ic) érintetlenek; a szöveg-elemek sosem.
export function handSvg(svg,id,amp=HAND_AMP.fig){
 const rnd=hRng(hSeed(id))
 return svg.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/g,s=>{
  if(/class="fig-ic"/.test(s))return s
  const head=s.match(/^<svg\b[^>]*>/)[0],rest=s.slice(head.length).split(/(<defs>[\s\S]*?<\/defs>)/)
  const body=rest.map(part=>part.startsWith('<defs>')?part:part
   .replace(/<path\b([^>]*?)\sd="([^"]*)"/g,(m,a,d)=>'<path'+a+' d="'+handPath(d,rnd,amp)+'"')
   .replace(/<(polyline|polygon)\b([^>]*?)\spoints="([^"]*)"/g,(m,t,a,p)=>'<'+t+a+' points="'+p.replace(/(-?\d*\.?\d+)([ ,]+)(-?\d*\.?\d+)/g,(q,x,sp,y)=>hn(+x+(rnd()*2-1)*amp)+sp+hn(+y+(rnd()*2-1)*amp))+'"')
   .replace(/<circle\b([^>]*?class="fig-[^"]*"[^>]*?)>/g,(m,a)=>'<circle'+a.replace(/\b(cx|cy|r)="(-?[\d.]+)"/g,(q,n,v)=>n+'="'+hn(+v+(rnd()*2-1)*amp/2)+'"')+'>')).join('')
  return head.replace('<svg','<svg data-hand="1"')+body
 })
}

// DOM-lépés: a már kirajzolt ábrákat és diagramokat (fejezetábra, idősor, radar) egyszer átrajzolja, és a figure/svg data-hand jelölést kap a CSS-hez.
export function handPass(root=document){
 if(!on())return
 root.querySelectorAll('.fig10:not([data-hand])').forEach(f=>{
  const id=(f.className.match(/figt-(\w+)/)||[])[1]+'|'+f.getAttribute('aria-label')
  f.querySelectorAll('svg:not(.fig-ic):not([data-hand])').forEach((s,i)=>{s.outerHTML=handSvg(s.outerHTML,id+'#'+i,HAND_AMP.fig)})
  f.setAttribute('data-hand','1')
 })
 root.querySelectorAll('svg.timeplot:not([data-hand]),.radar svg:not([data-hand])').forEach(s=>{if(!s.closest('.fig10'))s.outerHTML=handSvg(s.outerHTML,s.classList.contains('timeplot')?'plot|'+s.getAttribute('aria-label'):'radar|bf',HAND_AMP.precise)})
}
function start(){
 if(typeof document==='undefined'||globalThis.__handObs)return
 let q=false;const run=()=>{q=false;handPass()}
 globalThis.__handObs=new MutationObserver(()=>{if(!q){q=true;queueMicrotask(run)}})
 globalThis.__handObs.observe(document.body??document.documentElement,{childList:true,subtree:true});handPass()
}
;(globalThis.psycheUse??={}).hand=start
if(typeof document!=='undefined')start()
