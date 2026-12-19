// Eredménytábla: nagy, szöveges alternatívával ellátott ábrák a skálaértékekhez.
// Minden megjelenő szöveg escape-elve kerül a kimenetbe; az ábrák nem összegeznek eltérő kérdőíveket.
import {crisisKindsOfRow} from '../features/crisis.mjs'
const rbEsc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const rbNum=v=>v.toLocaleString('hu-HU',{maximumFractionDigits:2})
// A YSQ-skálák tartománya: a readings-ysq.mjs metaadatával azonos (teszt őrzi az egyezést).
export const YSQ_DOMAINS=[
 ['I','Elszakítottság és elutasítás',['ed','ab','ma','si','ds','su']],
 ['II','Károsult autonómia és teljesítmény',['fa','di','vh','em']],
 ['III','Károsult határok',['et','is']],
 ['IV','Másokra irányultság',['sb','ss','as']],
 ['V','Túlzott éberség és gátoltság',['ei','us','np','pu']]
]
const rbShare=(v,min,max)=>Math.max(0,Math.min(1,(v-min)/(max-min)))
function rbRow(key,[label,v,min,max],prior,index,plain=false){
 const same=prior&&prior[0]===label&&prior[2]===min&&prior[3]===max
 const p=rbShare(v,min,max)*100
 const [open,close]=plain?['<div class="lolli10 plain10">','</div>']:[`<button class="lolli10" data-open6="${rbEsc(key)}">`,'</button>']
 return `<li>${open}
  <span class="lolli10-name">${index?`<i>${index}</i>`:''}${rbEsc(label)}</span><b>${rbNum(v)}</b>
  <span class="lolli10-rail" aria-hidden="true"><i style="width:${p.toFixed(1)}%"></i><u style="left:${p.toFixed(1)}%"></u>${same?`<em style="left:${(rbShare(prior[1],min,max)*100).toFixed(1)}%"></em>`:''}</span>
  <small>${rbNum(min)} – ${rbNum(max)}${same?` · korábban ${rbNum(prior[1])}`:''}</small>${close}</li>`
}
export function ysqBoard(r,old){
 const have=YSQ_DOMAINS.map(([k,name,keys])=>[k,name,keys.filter(x=>r.d[x])]).filter(x=>x[2].length)
 if(have.length<3)return ''
 const all=have.flatMap(x=>x[2])
 const means=have.map(([k,name,keys])=>[k,name,keys.reduce((a,x)=>a+r.d[x][1],0)/keys.length])
 const overview=`<figure class="dom-overview10" aria-label="A tartományok skálaátlaga"><figcaption>Tartományok átlaga · egy pillantásra</figcaption>${means.map(([k,name,m])=>`<div class="dom-row10" data-dom="${k}"><span>${k}. ${rbEsc(name)}</span><b>${rbNum(m)}</b><span class="lolli10-rail" aria-hidden="true"><i style="width:${(rbShare(m,1,6)*100).toFixed(1)}%"></i></span></div>`).join('')}</figure>`
 return `<div class="board10 ysqboard10">${overview}<p class="lead10">A YSQ-ban az átlag mellett az 5–6-os válaszok aránya is kiegészítő mutató; egyik sem határérték, és nem mutat biztos eredetet.</p>
 ${have.map(([k,name,keys])=>{
  const mean=keys.reduce((s,x)=>s+r.d[x][1],0)/keys.length
  return `<section class="domain10" data-dom="${k}"><h4><span>${k}. ${rbEsc(name)}</span><small>skálák átlaga ${rbNum(mean)}</small></h4><ul>${keys.map(x=>rbRow(x,r.d[x],old?.d[x],all.indexOf(x)+1)).join('')}</ul></section>`
 }).join('')}</div>`
}
function rbShort(label){
 const words=String(label).split(/\s+/),lines=['']
 for(const w of words){if((lines.at(-1)+' '+w).trim().length>16&&lines.at(-1))lines.push(w);else lines[lines.length-1]=(lines.at(-1)+' '+w).trim()}
 return lines.slice(0,2).map(l=>l.length>19?l.slice(0,18)+'…':l)
}
export function radarBoard(r,old){
 const entries=Object.entries(r.d),n=entries.length
 if(n<3||n>8)return ''
 const cx=260,cy=215,R=150,pt=(i,k)=>[cx+Math.sin(i*2*Math.PI/n)*R*k,cy-Math.cos(i*2*Math.PI/n)*R*k]
 const poly=f=>entries.map(([key,[,v,min,max]],i)=>pt(i,f(key,v,min,max)).map(x=>x.toFixed(1)).join(',')).join(' ')
 const rings=[.25,.5,.75,1].map(k=>`<polygon points="${entries.map((_,i)=>pt(i,k).map(x=>x.toFixed(1)).join(',')).join(' ')}" class="rg10"/>`).join('')
 const comparable=old&&entries.every(([key,x])=>[0,2,3].every(j=>old.d[key]?.[j]===x[j]))
 // közös előtag („Szükséglet: ”) a címkékből kihagyva: a rejtett táblázat és a sávok a teljes nevet adják
 const pre=entries.length>2&&entries.every(([,[l]])=>/^[^:]{3,24}:\s+\S/.test(l))&&new Set(entries.map(([,[l]])=>l.slice(0,l.indexOf(':')+1))).size===1?entries[0][1][0].match(/^[^:]+:\s+/)[0]:''
 const labels=entries.map(([key,[label,v,min,max]],i)=>{
  const [x,y]=pt(i,1.2),a=Math.sin(i*2*Math.PI/n),anchor=Math.abs(a)<.25?'middle':a>0?'start':'end',ls=rbShort(pre?label.slice(pre.length):label)
  return `<g><path d="M${cx} ${cy} L${pt(i,1)[0].toFixed(1)} ${pt(i,1)[1].toFixed(1)}" class="rg10"/><text text-anchor="${anchor}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="rl10">${ls.map((l,j)=>`<tspan x="${x.toFixed(1)}" dy="${j?'1.2em':(-(ls.length-1)*.6)+'em'}">${rbEsc(l)}</tspan>`).join('')}<tspan x="${x.toFixed(1)}" dy="1.3em" class="rv10">${rbNum(v)}</tspan></text></g>`
 }).join('')
 const dots=entries.map(([key,[,v,min,max]],i)=>{const [x,y]=pt(i,rbShare(v,min,max));return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" class="rd10"/>`}).join('')
 const table=`<table class="sr"><caption>Skálaértékek</caption><tbody>${entries.map(([,[l,v,min,max]])=>`<tr><th>${rbEsc(l)}</th><td>${rbNum(v)} (${rbNum(min)}–${rbNum(max)})</td></tr>`).join('')}</tbody></table>`
 return `<div class="board10 radar10"><svg viewBox="-90 5 700 440" role="img" aria-label="Skálaprofil ${n} tengellyel; az értékek a lenti sorokban és a rejtett táblázatban is szerepelnek">${rings}${comparable?`<polygon points="${poly((k)=>rbShare(old.d[k][1],old.d[k][2],old.d[k][3]))}" fill="none" stroke="currentColor" stroke-dasharray="6 5" opacity=".7"/>`:''}<polygon points="${poly((k,v,min,max)=>rbShare(v,min,max))}" class="rp10"/>${dots}${labels}</svg>${table}${comparable?'<p class="note10">A szaggatott vonal a korábbi mérés ugyanazon a skálán.</p>':''}</div>`
}
// plain=true: nem interaktív sorok (nyomtatható profilkártya), gomb helyett csoport
export function listBoard(r,old,plain=false){
 const entries=Object.entries(r.d)
 if(!entries.length)return ''
 return `<div class="board10 listboard10"><ul>${entries.map(([k,x],i)=>rbRow(k,x,old?.d[k],entries.length>1?i+1:0,plain)).join('')}</ul></div>`
}
export function attachmentBoard(r,old){
 const a=r.d.anx,v=r.d.avo
 if(!a||!v)return ''
 const X=x=>60+x*4.2,Y=y=>400-y*3.6,pointFor=(x,fill,cls)=>`<circle cx="${X(x.d.avo[1])}" cy="${Y(x.d.anx[1])}" r="${cls?12:9}" class="${cls?'now10':'was10'}"/>`
 return `<div class="board10 attach10"><svg viewBox="0 0 520 460" role="img" aria-label="Kötődési térkép: szorongás ${rbNum(a[1])}, elkerülés ${rbNum(v[1])}, mindkettő 0–100; a negyedek határa 40">
 <rect x="60" y="40" width="420" height="360" rx="12" class="plane10"/><path d="M${X(40)} 40V400M60 ${Y(40)}H480" stroke="currentColor" stroke-dasharray="6 6" opacity=".45"/>
 <text x="72" y="66" class="rl10">Szorongó</text><text x="470" y="66" text-anchor="end" class="rl10">Szorongó–elkerülő</text><text x="72" y="388" class="rl10">Biztonságos</text><text x="470" y="388" text-anchor="end" class="rl10">Elkerülő</text>
 <text x="270" y="440" text-anchor="middle" class="rl10">Elkerülés →</text><text transform="translate(20 220) rotate(-90)" text-anchor="middle" class="rl10">Szorongás →</text>
 ${old&&old.d.anx&&old.d.avo?pointFor(old,false,false):''}${pointFor(r,true,true)}</svg><p class="note10">Szorongás ${rbNum(a[1])} · elkerülés ${rbNum(v[1])}${old?.d.anx&&old?.d.avo?` · korábban ${rbNum(old.d.anx[1])} / ${rbNum(old.d.avo[1])} (üres kör)`:''}. A 40 pontos határ helyi megállapodás, nem klinikai érték.</p></div>`
}
// 1. Kiemelések: a skálán belüli helyzet szerinti legmagasabb és legalacsonyabb három skála (nem diagnózis, nem értékítélet).
export function highlights(r){
 const list=Object.entries(r.d).map(([k,[label,v,min,max]])=>({k,label,v,p:rbShare(v,min,max)})).sort((a,b)=>b.p-a.p||a.k.localeCompare(b.k))
 if(list.length<4)return ''
 const chip=(x,cls)=>`<button type="button" class="chip10 ${cls}" data-open6="${rbEsc(x.k)}">${rbEsc(x.label)} <b>${rbNum(x.v)}</b></button>`
 return `<div class="hl10"><p><span>A saját skáláján belül a legmagasabb</span>${list.slice(0,3).map(x=>chip(x,'hi10')).join('')}</p><p><span>A legalacsonyabb</span>${list.slice(-3).reverse().map(x=>chip(x,'lo10')).join('')}</p><small>Ez a sorrend a skálán belüli helyet mutatja, nem diagnózis és nem értékítélet.</small></div>`
}
// 2. Idősor kis panelekben: csak azonos nevű, azonos tartományú és azonos pontozású (revision) mérések kerülnek egy panelre.
export function trendPanels(rows,stamp=t=>new Date(t).toLocaleDateString('hu-HU')){
 const sorted=[...rows].sort((a,b)=>a.time-b.time)
 if(sorted.length<2)return ''
 const last=sorted.at(-1)
 const panels=Object.entries(last.d).map(([k,[label,,min,max]])=>{
  const pts=sorted.filter(x=>x.d[k]&&x.d[k][0]===label&&x.d[k][2]===min&&x.d[k][3]===max&&(x.revision??1)===(last.revision??1)).map(x=>({t:x.time,v:x.d[k][1]}))
  if(pts.length<2)return ''
  const W=200,H=70,X=i=>10+i*(W-20)/(pts.length-1),Y=v=>H-10-rbShare(v,min,max)*(H-20)
  const d=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.v).toFixed(1)).join('')
  const diff=pts.at(-1).v-pts[0].v
  return `<figure class="tp10"><figcaption>${rbEsc(label)}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${rbEsc(label)}: ${pts.length} mérés, ${rbNum(pts[0].v)} → ${rbNum(pts.at(-1).v)}, a skála ${rbNum(min)}–${rbNum(max)}"><path d="M10 ${H-10}H${W-10}" stroke="currentColor" opacity=".25"/><path d="${d}" fill="none" class="tl10"/>${pts.map((p,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${i===pts.length-1?5:3.5}" class="${i===pts.length-1?'td10 now':'td10'}"><title>${rbEsc(stamp(p.t))} · ${rbNum(p.v)}</title></circle>`).join('')}</svg><small>${rbNum(pts[0].v)} → <b>${rbNum(pts.at(-1).v)}</b> · ${diff>0?'+':''}${rbNum(diff)} · ${pts.length} mérés</small></figure>`
 }).filter(Boolean)
 if(!panels.length)return ''
 return `<section class="board10 trends10"><h3>Változás időben</h3><p>Azonos skálán és azonos pontozással mért értékek. Az eltérés mérési ingadozás is lehet, nem biztos változás.</p><div class="tpgrid10">${panels.join('')}</div></section>`
}
// 10.39 · Egységes eredménysablon: kérdőívtípusonként választott elrendezés, közös szerkezettel:
// első mondat · ábra (resultBoard) · sáv-magyarázat (scoreFold) · mit jelent / mit nem jelent · következő lépés.
// A pontozást és a sávhatárokat nem érinti; a mondatok számokból és skálanevekből épülnek, értékítélet nélkül.
export function resultLayout(r){
 const n=Object.keys(r?.d||{}).length
 return !n?'none':r.id==='ysq'?'schema':n<2?'single':n<=8?'profile':'filter'
}
const rtSpread=r=>Object.values(r.d).map(([label,v,min,max])=>({label,v,p:rbShare(v,min,max)})).sort((a,b)=>b.p-a.p||a.label.localeCompare(b.label,'hu'))
const rtVal=x=>`<b>${rbEsc(x.label)}</b> (${rbNum(x.v)})`
export function resultLead(r){
 const lay=resultLayout(r);if(lay==='none')return ''
 const list=rtSpread(r),hi=list[0],lo=list.at(-1)
 const body=lay==='single'?`<span>Az értéked</span> ${rtVal(hi)} <span>a skálán</span> ${rbNum(Object.values(r.d)[0][2])}–${rbNum(Object.values(r.d)[0][3])}`
  :lay==='schema'?`<span>A sémaskálák közül a legmagasabb átlag:</span> ${rtVal(hi)} · <span>a legalacsonyabb:</span> ${rtVal(lo)}`
  :`<span>A skálán belül a legmagasabb:</span> ${rtVal(hi)} · <span>a legalacsonyabb:</span> ${rtVal(lo)}`
 return `<p class="rt10-lead" data-layout="${lay}">${body}</p>`
}
const RT_TEXT={
 single:['A pontszám azt mutatja, hol áll a válaszaid összege a skálán; a sávok a közölt értelmezési tartományokat jelzik.','Nem diagnózis és nem jóslat: a napi állapotod és a kitöltés hangulata is befolyásolja.','Jegyezd fel, mit vettél észre, és néhány hét múlva mérj újra.','notes','Feljegyzem a naplóban'],
 profile:['A profil azt mutatja, melyik skálán mennyire magas vagy alacsony az értéked a saját skáláján belül.','Nem rangsor és nem típusbesorolás; csak az azonos skálán mért értékek vethetők össze.','Nézd meg a legmagasabb skála magyarázatát, és válassz egy kis gyakorlatot.','profile','Kapcsolódási térkép és saját célok'],
 filter:['Sok skála egy képen: a kiemelések a skálán belüli legmagasabb és legalacsonyabb értékeket mutatják.','Nem mondja meg, melyik skála fontosabb; a kiemelés csak kiindulópont a részletes soroknál.','Kattints egy skálára, olvasd el a magyarázatát, és egyszerre egy-két skálával foglalkozz.','profile','Kapcsolódási térkép és saját célok'],
 schema:['A tartományok és a skálák átlaga azt mutatja, mely témák érintenek többet; az 5–6-os válaszok aránya kiegészítő mutató.','Nem határérték, nem diagnózis, és nem bizonyít biztos gyermekkori eseményt; az eredet több útvonalon is magyarázható.','Válassz egy sémát a kézikönyvből, és olvasd el a feltételes eredettörténetét.','read','A séma-kézikönyv']
}
export function resultGuide(r){
 const lay=resultLayout(r);if(lay==='none')return ''
 const [yes,no,step,route,label]=RT_TEXT[lay]
 const next=r.safety||crisisKindsOfRow(r).length?'<p>A fenti támogatási blokk az első lépés; beszélj egy bizalmas emberrel vagy szakemberrel.</p>':`<p>${step}</p><a class="tag" href="#${route}/${rbEsc(r.id)}"><span>${label}</span> →</a>`
 return `<section class="rt10-guide" data-layout="${lay}" aria-label="Hogyan olvasd ezt az eredményt"><div><h4>Mit jelent</h4><p>${yes}</p></div><div><h4>Mit nem jelent</h4><p>${no}</p></div><div><h4>Következő lépés</h4>${next}</div></section>`
}
export function resultBoard(r,old){
 const hl=highlights(r)
 if(r.id==='ysq'){const b=ysqBoard(r,old);if(b)return hl+b}
 if(r.id==='kotodes'){const b=attachmentBoard(r,old);if(b)return b+listBoard(r,old)}
 return hl+radarBoard(r,old)+listBoard(r,old)
}

