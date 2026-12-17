// Fejezetábrák (10.73): a fejezet markdownjában ~~~ábra <típus> blokk, ebből tiszta HTML/SVG, minden szöveg escape-elve.
// Saját, egységes vonalikon-készlet (emoji nincs). Az ábra szövege a fejezet nyelvén áll; a szöveges lista (ol/ul) a képernyőolvasónak is teljes.
// bands: `sáv: felső határ | címke | tartomány-szöveg` (a szélességet a határok adják; a kiírt tartomány a 3. mező, egész számú összegnél a fejezet saját szavaival, pl. „9–13”).
// Típusok: flow (lépéssor), cycle (kör, nyilakkal), matrix (2×2), bands (sávok egy skálán), bars (vízszintes oszlopok), wheel (körcikkek).
import {esc} from '../core/format.mjs'
import {plot,radar} from './charts-pure.mjs'
import {comparablePoints} from '../features/series.mjs'
export const FIG_TYPES=['flow','cycle','matrix','bands','bars','wheel','venn','body','template']
export const FIG_ICONS={
 kompasz:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 ajto:'<path d="M6 21V4h9v17M4 21h16"/><path d="M12.5 12.5h.01M17 9l3 3-3 3M20 12h-6"/>',
 elem:'<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11v3M7 11.5v2"/>',
 pajzs:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
 hullam:'<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>',
 lanc:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 szem:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 kor:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4h-4"/>',
 lampa:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 ter:'<path d="M4 20V10l8-6 8 6v10zM10 20v-6h4v6"/>'
}
const figIcon=n=>FIG_ICONS[n]?'<svg class="fig-ic" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+FIG_ICONS[n]+'</svg>':''
const figSnum=n=>Math.max(-1e6,Math.min(1e6,Number(String(n).replace(',','.').replace('−','-'))||0))
const figNum=n=>Math.max(0,Math.min(1e6,Number(String(n).replace(',','.'))||0))
const figHl=(b,i)=>(b.hl||[]).includes(i+1)
function figFlow(b){
 return '<ol class="fig-flow">'+b.items.map((r,i)=>'<li><span class="fig-n" aria-hidden="true">'+(i+1)+'</span><span class="fig-t"><b>'+esc(r[0])+'</b>'+(r[1]?'<span>'+esc(r[1])+'</span>':'')+'</span></li>').join('')+'</ol>'
}
function figRing(n,r,cx,cy,k){const a=-Math.PI/2+2*Math.PI*k/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]}
function figCycle(b){
 const n=b.items.length,R=62,C=80,nodes=b.items.map((_,k)=>figRing(n,R,C,C,k))
 const arcs=nodes.map((p,k)=>{const q=nodes[(k+1)%n],a0=-Math.PI/2+2*Math.PI*(k+.2)/n,a1=-Math.PI/2+2*Math.PI*(k+.8)/n;const x0=C+R*Math.cos(a0),y0=C+R*Math.sin(a0),x1=C+R*Math.cos(a1),y1=C+R*Math.sin(a1);return '<path d="M'+x0.toFixed(1)+' '+y0.toFixed(1)+'A'+R+' '+R+' 0 0 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+'" marker-end="url(#fig-arr)"/>'}).join('')
 const dots=nodes.map((p,k)=>'<g><circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="13" class="fig-node'+(figHl(b,k)?' on':'')+'"/><text x="'+p[0].toFixed(1)+'" y="'+(p[1]+4.5).toFixed(1)+'" text-anchor="middle" class="fig-nt">'+(k+1)+'</text></g>').join('')
 return '<div class="fig-cyc"><svg viewBox="0 0 160 160" width="170" height="170" aria-hidden="true" focusable="false"><defs><marker id="fig-arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4 0 8z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.6" class="fig-arcs">'+arcs+'</g>'+dots+'</svg>'
  +'<ol class="fig-leg">'+b.items.map(r=>'<li><b>'+esc(r[0])+'</b>'+(r[1]?' <span>'+esc(r[1])+'</span>':'')+'</li>').join('')+'</ol></div>'
}
function figMatrix(b){
 const q=[0,1,2,3].map(i=>b.items[i]||['',''])
 return '<div class="fig-mx"><span class="fig-ax fig-ay">'+esc(b.y)+' ↑</span><div class="fig-grid">'+q.map((r,i)=>'<div class="fig-q'+(figHl(b,i)?' on':'')+'"><b>'+esc(r[0])+'</b>'+(r[1]?'<span>'+esc(r[1])+'</span>':'')+'</div>').join('')+'</div><span class="fig-ax fig-axx">'+esc(b.x)+' →</span></div>'
}
function figBands(b){
 const lo=figSnum(b.min),hi=figSnum(b.max)||100;let prev=lo
 const segs=b.items.map((r,i)=>{const to=Math.min(hi,Math.max(prev,figSnum(r[0]))),w=Math.max(hi>lo?100*(to-prev)/(hi-lo):0,16),s='<li style="flex:'+w.toFixed(2)+' 1 0" data-i="'+(i%5)+'" data-to="'+to+'"><b>'+esc(r[1])+'</b>'+(r[2]?'<span>'+esc(r[2])+'</span>':'')+'</li>';prev=to;return s}).join('')
 return '<ol class="fig-bands" data-lo="'+lo+'" data-hi="'+hi+'" aria-label="'+esc(b.title)+'">'+segs+'</ol>'
}
function figBars(b){
 return '<ul class="fig-bars">'+b.items.map(r=>{const v=figNum(r[1]),m=figNum(r[2])||100;return '<li><span class="fig-bl">'+esc(r[0])+'</span><span class="fig-bt" aria-hidden="true"><i style="width:'+Math.min(100,100*v/m).toFixed(1)+'%"></i></span><span class="fig-bv">'+v+' / '+m+'</span></li>'}).join('')+'</ul>'
}
function figWheel(b){
 const n=b.items.length,R=70,r=34,C=80
 const pt=(a,rad)=>(C+rad*Math.cos(a)).toFixed(1)+' '+(C+rad*Math.sin(a)).toFixed(1)
 const segs=b.items.map((_,k)=>{const a0=-Math.PI/2+2*Math.PI*k/n+.02,a1=-Math.PI/2+2*Math.PI*(k+1)/n-.02,am=(a0+a1)/2,lg=a1-a0>Math.PI?1:0
  return '<g><path class="fig-seg'+(figHl(b,k)?' on':'')+'" d="M'+pt(a0,R)+'A'+R+' '+R+' 0 '+lg+' 1 '+pt(a1,R)+'L'+pt(a1,r)+'A'+r+' '+r+' 0 '+lg+' 0 '+pt(a0,r)+'z"/><text class="fig-nt" x="'+(C+(R+r)/2*Math.cos(am)).toFixed(1)+'" y="'+(C+(R+r)/2*Math.sin(am)+4.5).toFixed(1)+'" text-anchor="middle">'+(k+1)+'</text></g>'}).join('')
 return '<div class="fig-cyc"><svg viewBox="0 0 160 160" width="190" height="190" aria-hidden="true" focusable="false">'+segs+'</svg><ol class="fig-leg">'+b.items.map((r,i)=>'<li'+(figHl(b,i)?' class="on"':'')+'><b>'+esc(r[0])+'</b>'+(r[1]?' <span>'+esc(r[1])+'</span>':'')+'</li>').join('')+'</ol></div>'
}

// venn: `halmaz: címke | leírás` (2–3), `metszet: címke | leírás` (0–1, a közös rész). Sorok: [címke,leírás,'h'|'m'].
function figVenn(b){
 const sets=b.items.filter(r=>r[2]==='h'),inter=b.items.find(r=>r[2]==='m'),n=sets.length
 const cs=n===2?[[88,80],[152,80]]:[[100,68],[140,68],[120,102]],R=n===2?52:42
 const lbl=n===2?[[62,84],[178,84]]:[[84,52],[156,52],[120,128]]
 const circ=cs.map((c,i)=>'<circle class="fig-vc fig-vc'+i+'" cx="'+c[0]+'" cy="'+c[1]+'" r="'+R+'"/>').join('')
 const nums=sets.map((_,i)=>'<text class="fig-nt" x="'+lbl[i][0]+'" y="'+(lbl[i][1]+4.5)+'" text-anchor="middle">'+(i+1)+'</text>').join('')+(inter?'<text class="fig-nt" x="120" y="'+(n===2?84.5:82.5)+'" text-anchor="middle">'+(n+1)+'</text>':'')
 const rows=sets.concat(inter?[inter]:[])
 return '<div class="fig-cyc"><svg viewBox="0 0 240 160" width="220" height="147" aria-hidden="true" focusable="false">'+circ+nums+'</svg><ol class="fig-leg">'+rows.map((r,i)=>'<li'+(r[2]==='m'?' class="on"':'')+'><b>'+esc(r[0])+'</b>'+(r[1]?' <span>'+esc(r[1])+'</span>':'')+'</li>').join('')+'</ol></div>'
}
// body: `zóna: kulcs | címke | leírás`; a kulcs a sematikus alak helye (nem anatómiai ábra, nem testtérkép-diagnózis).
export const FIG_ZONES={fej:[60,28],nyak:[60,60],váll:[32,82],mellkas:[60,92],has:[60,120],medence:[60,148],kar:[22,114],kéz:[18,148],láb:[48,198]}
function figBody(b){
 const dots=b.items.map((r,i)=>{const z=FIG_ZONES[r[0]]||[60,120];return '<g><circle cx="'+z[0]+'" cy="'+z[1]+'" r="10" class="fig-node'+(figHl(b,i)?' on':'')+'"/><text x="'+z[0]+'" y="'+(z[1]+4.5)+'" text-anchor="middle" class="fig-nt">'+(i+1)+'</text></g>'}).join('')
 const sil='<circle cx="60" cy="28" r="17" class="fig-sil"/><path class="fig-sil" d="M44 68h32l8 12-6 74H42l-6-74z"/><path class="fig-sil" d="M36 80l-14 42 6 34M84 80l14 42-6 34M48 154l-4 46M72 154l4 46" fill="none"/>'
 return '<div class="fig-cyc"><svg viewBox="0 0 120 216" width="130" height="234" aria-hidden="true" focusable="false">'+sil+dots+'</svg><ol class="fig-leg">'+b.items.map((r,i)=>'<li'+(figHl(b,i)?' class="on"':'')+'><b>'+esc(r[1])+'</b>'+(r[2]?' <span>'+esc(r[2])+'</span>':'')+'</li>').join('')+'</ol></div>'
}
// template: `mező: címke | súgó` (1–6); kitölthető, a „Mentés” a meglévő jegyzetek közé ír (note: {id:null,text,time}).
function figTemplate(b){
 return '<form class="fig-tpl" data-tpl="'+esc(b.title)+'">'+b.items.map(r=>'<label class="fig-f"><b>'+esc(r[0])+'</b>'+(r[1]?'<small>'+esc(r[1])+'</small>':'')+'<textarea rows="2" maxlength="2000" data-f="'+esc(r[0])+'"></textarea></label>').join('')+'<div class="fig-ta"><button type="button" class="btn" data-tpl-save>Mentés a jegyzeteimbe</button><small role="status" data-tpl-note></small></div><p class="fig-tn">Csak ezen az eszközön marad, a jegyzeteid között találod meg.</p></form>'
}
const FIG_RENDER={flow:figFlow,cycle:figCycle,matrix:figMatrix,bands:figBands,bars:figBars,wheel:figWheel,venn:figVenn,body:figBody,template:figTemplate}
export function figureHtml(b){
 const f=FIG_RENDER[b.type];if(!f||!Array.isArray(b.items))return ''
 return '<figure class="fig10 figt-'+esc(b.type)+'" role="group" aria-label="'+esc(b.title)+'"><figcaption>'+figIcon(b.icon)+'<span><b>'+esc(b.title)+'</b>'+(b.desc?'<small>'+esc(b.desc)+'</small>':'')+'</span></figcaption>'+f(b)+'</figure>'
}
// ~~~ábra blokk törzse → blokk (a build-index.mjs hívja; hibákat a visszaadott errors tömb tartalmazza)
export function parseFigure(type,lines){
 const errors=[],b={k:'fig',type,title:'',desc:'',items:[],hl:[]}
 if(!FIG_TYPES.includes(type))errors.push('ismeretlen ábratípus: '+type)
 for(const raw of lines){
  const m=/^([^:]+):\s*(.*)$/.exec(raw.trim());if(!m)continue
  const k=m[1].trim().toLowerCase(),v=m[2].trim()
  if(k==='cím')b.title=v
  else if(k==='leírás')b.desc=v
  else if(k==='ikon'){if(!FIG_ICONS[v])errors.push('ismeretlen ábra-ikon: '+v);b.icon=v}
  else if(k==='kiemelés')b.hl=v.split(/[ ,]+/).map(Number).filter(n=>n>0)
  else if(k==='x'||k==='y')b[k]=v
  else if(k==='min'||k==='max')b[k]=v
  else if(['lépés','negyed','szelet','sáv','oszlop','zóna','mező'].includes(k))b.items.push(v.split('|').map(s=>s.trim()))
  else if(k==='halmaz'||k==='metszet'){const r=v.split('|').map(s=>s.trim());while(r.length<2)r.push('');r[2]=k==='halmaz'?'h':'m';b.items.push(r)}
  else errors.push('ismeretlen ábrakulcs: '+k)
 }
 if(!b.title)errors.push('az ábrának kell cím')
 const n=b.items.length,need={flow:[2,7],cycle:[3,6],matrix:[4,4],bands:[2,6],bars:[2,8],wheel:[3,12],body:[2,9],template:[1,6]}[type]
 if(need&&(n<need[0]||n>need[1]))errors.push('az ábra tételeinek száma '+n+', kell: '+need.join('–'))
 if(type==='matrix'&&(!b.x||!b.y))errors.push('a matrix ábrához x és y kell')
 if(type==='venn'){const h=b.items.filter(r=>r[2]==='h').length,m=b.items.length-h;if(h<2||h>3)errors.push('a venn ábrához 2–3 halmaz kell');if(m>1)errors.push('a venn ábrán legfeljebb egy metszet lehet')}
 if(type==='body')for(const r of b.items)if(!(r[0] in FIG_ZONES))errors.push('ismeretlen testzóna: '+r[0])
 if(type==='bands'&&b.max==null)errors.push('a bands ábrához max kell')
 return {block:b,errors}
}

// ---- Saját mérés az ábra mellett (10.75): vonalzó, idősor, Big Five radar; csak a megnyitott „Saját eredményem” blokkban ----
const figFnum=n=>String(Math.round(n*100)/100).replace('.',',')
// fig: {lo,hi,tos:[felső határok]} a fejezet sávábrájának data-attribútumaiból
export function figRuler(v,fig){
 if(!fig||!Array.isArray(v)||!Number.isFinite(v[1])||v[2]!==fig.lo||v[3]!==fig.hi||!(fig.hi>fig.lo))return ''
 const pos=x=>Math.max(0,Math.min(100,100*(x-fig.lo)/(fig.hi-fig.lo))).toFixed(1)
 const ticks=(fig.tos||[]).slice(0,-1).map(t=>'<i class="tk" style="left:'+pos(t)+'%"></i>').join('')
 return '<div class="mine10"><div class="ruler10" role="img" aria-label="'+esc('Az utolsó mért érték: '+figFnum(v[1])+', a skála '+figFnum(fig.lo)+' és '+figFnum(fig.hi)+' között')+'"><span class="rl"></span>'+ticks+'<i class="mk" style="left:'+pos(v[1])+'%"></i><span class="ends"><span>'+figFnum(fig.lo)+'</span><span>'+figFnum(fig.hi)+'</span></span></div><p><small>A pont az utolsó mért értéked a skálán, a függőleges vonalak a fejezet ábrájának sávhatárai. A hely nem minősítés.</small></p></div>'
}
export function figSeries(history,id,key){
 const m=comparablePoints(history,id,key);if(!m||m.pts.length<2)return ''
 return '<div class="mine10"><p><small>Eddigi méréseid ugyanezen a skálán (azonos pontozási verzió):</small></p>'+plot(m.pts.map(p=>({time:p.time,value:p.v})),m.min,m.max)+'</div>'
}
// Big Five: ugyanaz a radar, mint az eredményoldalon (csak a bf eszközre értelmezett), az utolsó és az előző mérés
export function latestTwo(history,id){const rows=(history||[]).filter(r=>r.id===id).sort((a,b)=>b.time-a.time);return [rows[0],rows[1]]}
export function figRadar(history,id){if(id!=='bf')return '';const [cur,old]=latestTwo(history,id);return cur?radar(cur,old,true):''}
