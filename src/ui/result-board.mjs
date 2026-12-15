// Eredménytábla: nagy, szöveges alternatívával ellátott ábrák a skálaértékekhez.
// Minden megjelenő szöveg escape-elve kerül a kimenetbe; az ábrák nem összegeznek eltérő kérdőíveket.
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
function rbRow(key,[label,v,min,max],prior,index){
 const same=prior&&prior[0]===label&&prior[2]===min&&prior[3]===max
 const p=rbShare(v,min,max)*100
 return `<li><button class="lolli10" data-open6="${rbEsc(key)}" aria-label="${rbEsc(label)}: ${rbNum(v)}, a skála ${rbNum(min)}–${rbNum(max)}">
  <span class="lolli10-name">${index?`<i>${index}</i>`:''}${rbEsc(label)}</span><b>${rbNum(v)}</b>
  <span class="lolli10-rail" aria-hidden="true"><i style="width:${p.toFixed(1)}%"></i><u style="left:${p.toFixed(1)}%"></u>${same?`<em style="left:${(rbShare(prior[1],min,max)*100).toFixed(1)}%"></em>`:''}</span>
  <small>${rbNum(min)} – ${rbNum(max)}${same?` · korábban ${rbNum(prior[1])}`:''}</small></button></li>`
}
export function ysqBoard(r,old){
 const have=YSQ_DOMAINS.map(([k,name,keys])=>[k,name,keys.filter(x=>r.d[x])]).filter(x=>x[2].length)
 if(have.length<3)return ''
 const all=have.flatMap(x=>x[2]),top=[...all].sort((a,b)=>r.d[b][1]-r.d[a][1]).slice(0,3)
 const means=have.map(([k,name,keys])=>[k,name,keys.reduce((a,x)=>a+r.d[x][1],0)/keys.length])
 const overview=`<figure class="dom-overview10" aria-label="A tartományok skálaátlaga"><figcaption>Tartományok átlaga · egy pillantásra</figcaption>${means.map(([k,name,m])=>`<div class="dom-row10" data-dom="${k}"><span>${k}. ${rbEsc(name)}</span><b>${rbNum(m)}</b><span class="lolli10-rail" aria-hidden="true"><i style="width:${(rbShare(m,1,6)*100).toFixed(1)}%"></i></span></div>`).join('')}</figure>`
 return `<div class="board10 ysqboard10">${overview}<p class="lead10">A három legmagasabb átlagú skála: ${top.map(k=>`<b>${rbEsc(r.d[k][0])} · ${rbNum(r.d[k][1])}</b>`).join(', ')}. Ez az átlag sorrendje, nem diagnózis és nem biztos eredet.</p>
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
 const rings=[.25,.5,.75,1].map(k=>`<polygon points="${entries.map((_,i)=>pt(i,k).map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="currentColor" opacity="${k===1?.4:.18}"/>`).join('')
 const comparable=old&&entries.every(([key,x])=>[0,2,3].every(j=>old.d[key]?.[j]===x[j]))
 const labels=entries.map(([key,[label,v,min,max]],i)=>{
  const [x,y]=pt(i,1.2),a=Math.sin(i*2*Math.PI/n),anchor=Math.abs(a)<.25?'middle':a>0?'start':'end',ls=rbShort(label)
  return `<g><path d="M${cx} ${cy} L${pt(i,1)[0].toFixed(1)} ${pt(i,1)[1].toFixed(1)}" stroke="currentColor" opacity=".25"/><text text-anchor="${anchor}" x="${x.toFixed(1)}" y="${(y-(ls.length-1)*9).toFixed(1)}" class="rl10">${ls.map((l,j)=>`<tspan x="${x.toFixed(1)}" dy="${j?20:0}">${rbEsc(l)}</tspan>`).join('')}<tspan x="${x.toFixed(1)}" dy="22" class="rv10">${rbNum(v)}</tspan></text></g>`
 }).join('')
 const dots=entries.map(([key,[,v,min,max]],i)=>{const [x,y]=pt(i,rbShare(v,min,max));return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" class="rd10"/>`}).join('')
 const table=`<table class="sr"><caption>Skálaértékek</caption><tbody>${entries.map(([,[l,v,min,max]])=>`<tr><th>${rbEsc(l)}</th><td>${rbNum(v)} (${rbNum(min)}–${rbNum(max)})</td></tr>`).join('')}</tbody></table>`
 return `<div class="board10 radar10"><svg viewBox="-10 5 540 440" role="img" aria-label="Skálaprofil ${n} tengellyel; az értékek a lenti sorokban és a rejtett táblázatban is szerepelnek">${rings}${comparable?`<polygon points="${poly((k)=>rbShare(old.d[k][1],old.d[k][2],old.d[k][3]))}" fill="none" stroke="currentColor" stroke-dasharray="6 5" opacity=".7"/>`:''}<polygon points="${poly((k,v,min,max)=>rbShare(v,min,max))}" class="rp10"/>${dots}${labels}</svg>${table}${comparable?'<p class="note10">A szaggatott vonal a korábbi mérés ugyanazon a skálán.</p>':''}</div>`
}
export function listBoard(r,old){
 const entries=Object.entries(r.d)
 if(!entries.length)return ''
 return `<div class="board10 listboard10"><ul>${entries.map(([k,x],i)=>rbRow(k,x,old?.d[k],entries.length>1?i+1:0)).join('')}</ul></div>`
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
export function resultBoard(r,old){
 if(r.id==='ysq'){const b=ysqBoard(r,old);if(b)return b}
 if(r.id==='kotodes'){const b=attachmentBoard(r,old);if(b)return b+listBoard(r,old)}
 return radarBoard(r,old)+listBoard(r,old)
}

