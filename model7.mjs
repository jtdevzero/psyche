import {clusters} from './atlas6.mjs'
import {patterns50} from './studio.mjs'
import {catalog} from './catalog.mjs'
export const clean7=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const date7=t=>new Date(t).toLocaleDateString('hu-HU')
export const fmt7=v=>v.toLocaleString('hu-HU',{maximumFractionDigits:2})
export const nav7=()=>'<div class="tabs50 nav7">'+[['model','Működésem'],['network','Kapcsolati háló'],['pairs7','Összefüggések'],['book7','Saját könyv'],['lab7','Önreflexió'],['themes','Megjelenés']].map(([k,v])=>'<a href="#'+k+'" '+(location.hash.split('/')[0]==='#'+k?'aria-current="page"':'')+'>'+v+'</a>').join('')+'</div>'
export const catalog7=clusters.flatMap(([label,,ids],group)=>ids.flatMap((id,i)=>ids.slice(i+1).map(peer=>({group,id,peer,label}))))
export function model7(history){
 const now=new Map(),previous=new Map()
 for(const row of [...history].sort((a,b)=>b.time-a.time)){
  if(!Object.hasOwn(catalog,row.id))continue
  if(!now.has(row.id))now.set(row.id,row)
  else if(!previous.has(row.id))previous.set(row.id,row)
 }
 const fired=patterns50([...now.values()]).fired
 const pairs=catalog7.filter(p=>now.has(p.id)&&now.has(p.peer))
 const topics=clusters.map(([label,question,ids,prompt],i)=>({label,question,ids,prompt,i,done:ids.filter(k=>now.has(k)),signals:fired.filter(f=>f.hits.some(s=>ids.includes(s.test)))}))
 return {now,previous,fired,pairs,topics}
}
export function measures7(record,prev){
 return Object.entries(record.d).map(([k,[name,v,lo,hi]])=>{
  const before=prev?.d[k],comparable=before&&[0,2,3].every(i=>before[i]===record.d[k][i])&&(prev.revision||1)===(record.revision||1)
  const diff=comparable?v-before[1]:0
  return '<div class="measure7"><span>'+clean7(name)+'</span><b>'+fmt7(v)+'</b><span class="rail6"><i style="width:'+Math.min(100,Math.max(0,100*(v-lo)/(hi-lo)))+'%"></i>'+(comparable?'<em style="left:'+Math.min(100,Math.max(0,100*(before[1]-lo)/(hi-lo)))+'%"></em>':'')+'</span><small>'+fmt7(lo)+' – '+fmt7(hi)+(comparable?' · előző '+fmt7(before[1])+' · eltérés '+(diff>0?'+':'')+fmt7(diff):'')+'</small></div>'
 }).join('')
}
export function source7(r){return '<a class="readChip" href="#result/'+r.time+'">'+clean7(catalog[r.id].n)+' · '+date7(r.time)+' ↗</a>'}
export function evidence7(f,m){
 const rows=f.hits.map(s=>{
  const rec=m.now.get(s.test)
  const values=(s.used||[]).filter(([id,k])=>id===s.test&&rec.d[k]).map(([,k])=>fmt7(rec.d[k][1]))
  return '<p>'+clean7(s.label)+(values.length?' · mért érték '+[...new Set(values)].join(', '):'')+' '+source7(rec)+'</p>'
 }).join('')
 return '<article class="scene43"><h3>'+clean7(f.r.title)+'</h3><p>'+clean7(f.r.text)+'</p>'+rows+'<strong>'+clean7(f.r.q)+'</strong><p>'+clean7(f.r.action)+'</p></article>'
}
export function network7(m,index,main){
 const t=m.topics[index],q=s=>main.querySelector(s)
 const names=t.ids.map(k=>catalog[k].n),n=names.length
 const vertices=t.ids.map((k,i)=>({k,x:210+139*Math.sin(i*Math.PI*2/n),y:200-131*Math.cos(i*Math.PI*2/n)}))
 const paths=vertices.map(({x,y,k})=>'<path d="M210 200L'+x+' '+y+'" stroke="'+(m.now.has(k)?'#72e0c3':'#7593ab')+'" stroke-dasharray="'+(m.now.has(k)?'none':'4 6')+'"/>').join('')
 const edges=vertices.flatMap((a,i)=>vertices.slice(i+1).map(b=>t.signals.some(f=>[a.k,b.k].every(k=>f.hits.some(s=>s.test===k)))?'<path d="M'+a.x+' '+a.y+' Q210 200 '+b.x+' '+b.y+'" stroke="#ffc37b" stroke-width="3" fill="none"/>':'')).join('')
 const nodes=vertices.map(({k,x,y},i)=>'<a href="#'+(m.now.has(k)?'result/'+m.now.get(k).time:'info/'+k)+'" aria-label="'+clean7(catalog[k].title)+'"><g transform="translate('+x+' '+y+')"><circle r="42" stroke="#9cdaca" stroke-opacity=".38" fill="#18384b"/><circle r="35" fill="'+(m.now.has(k)?'#87edcf':'#284962')+'"/><text fill="'+(m.now.has(k)?'#102331':'#f4fcff')+'" text-anchor="middle" y="4" font-size="'+(names[i].length>8?9:12)+'" font-weight="700">'+clean7(({kotodes:'Kötődés',tki:'TKI',imago:'Imágó'})[k]||names[i].split(' ')[0].slice(0,10))+'</text></g></a>').join('')
 const topicMenu=m.topics.map(o=>'<option value="'+o.i+'" '+(o===t?'selected':'')+'>'+clean7(o.label)+' · '+o.done.length+'/'+o.ids.length+'</option>').join('')
 main.innerHTML=nav7()+'<section class="pane"><h1>Kapcsolati háló</h1><label>Téma <select id="topic7">'+topicMenu+'</select></label><div class="split7"><div><div class="stage7"><svg viewBox="0 0 420 400" id="graph7" aria-label="Kapcsolódó tesztek"><g id="plane7">'+paths+edges+'<circle cx="210" cy="200" r="56" fill="#12596a" stroke="#96dfd4"/><text x="210" y="204" text-anchor="middle" fill="white" font-size="12">'+clean7(t.label)+'</text>'+nodes+'</g></svg></div><div class="tools"><button id="minus7" aria-label="Kicsinyítés">−</button><button id="reset7">Alaphelyzet</button><button id="plus7" aria-label="Nagyítás">+</button><button id="tilt7" aria-pressed="false">Térhatás</button></div><label id="rotation7" hidden>Forgatás <input type="range" min="-180" max="180" value="0" aria-label="Háló forgatása"></label></div><div><h2>'+clean7(t.question)+'</h2><p>A mentazöld kör kitöltött tesztet jelöl. Az arany ív azonos mintában szereplő jelzéseket köt össze. A szaggatott vonal kitöltetlen kérdőívhez vezet. A kapcsolat tematikus: azt jelzi, hogy a kérdőívek ugyanarra a témára utalnak, nem bizonyított statisztikai összefüggést.</p><p>Húzd el az ábrát, vagy válassz egy tesztet.</p>'+'<h3 class="muted">A háló szöveges változata</h3><div role="list" aria-label="A háló szöveges változata: a téma kérdőívei">'+t.ids.map(k=>m.now.has(k)?'<div role="listitem">'+source7(m.now.get(k))+'</div>':'<div role="listitem"><a class="readChip" href="#info/'+k+'">'+clean7(catalog[k].title)+'</a> <small>(még nincs mérés)</small></div>').join('')+'</div><p><a href="#pairs7/'+index+'">Kérdőívek egymás mellett →</a></p><a class="tl" href="#plan6/'+index+'">Gyakorlás →</a></div></div>'+t.signals.map(f=>evidence7(f,m)).join('')+'</section>'
 q('#topic7').onchange=e=>location.hash='network/'+e.target.value
 const plane=q('#plane7'),svg=q('#graph7')
 let z=1,x=0,y=0,start=null,moved=false,tilt=false
 const spin=q('#rotation7 input')
 const nodes7=Array.from(plane.querySelectorAll('a g'))
 const adjust=()=>{
  const angle=Number(spin.value)*Math.PI/180
  const projected=vertices.map(({x,y},i)=>{
   const dx=x-210,dz=tilt?55*Math.cos(i*2.4):0
   const depth=tilt?dx*Math.sin(angle)+dz*Math.cos(angle):0
   const f=540/(540-depth)
   const left=210+f*(tilt?dx*Math.cos(angle)-dz*Math.sin(angle):dx)
   const top=200+f*(y-200)
   nodes7[i].setAttribute('transform','translate('+left+' '+top+') scale('+f+')')
   return [left,top]
  })
  let j=0
  const paths=plane.querySelectorAll('path')
  projected.forEach(([x,y])=>paths[j++].setAttribute('d','M210 200L'+x+' '+y))
  vertices.forEach((v,i)=>vertices.slice(i+1).forEach((w,h)=>{
   if(t.signals.some(f=>[v.k,w.k].every(k=>f.hits.some(s=>s.test===k))))paths[j++].setAttribute('d','M'+projected[i].join(' ')+' Q210 200 '+projected[i+h+1].join(' '))
  }))
 }
 spin.oninput=adjust
 const draw=()=>{q('#rotation7').hidden=!tilt;adjust();plane.setAttribute('transform','translate('+(210+x)+' '+(200+y)+') scale('+z+') translate(-210 -200)');svg.style.transform=tilt?'perspective(740px) rotateX(27deg) rotateZ(-8deg)':'none';q('#tilt7').setAttribute('aria-pressed',String(tilt))}
 q('#plus7').onclick=()=>{z=Math.min(3,z+.25);draw()}
 q('#minus7').onclick=()=>{z=Math.max(.75,z-.25);draw()}
 q('#reset7').onclick=()=>{z=1;x=y=0;tilt=false;spin.value=0;draw()}
 q('#tilt7').onclick=()=>{tilt=!tilt;draw()}
 svg.onpointerdown=e=>{moved=false;start=[e.clientX,e.clientY,x,y]}
 svg.onpointermove=e=>{if(!start||!e.buttons)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];if(Math.abs(dx)+Math.abs(dy)<5)return;moved=true;svg.setPointerCapture(e.pointerId);x=start[2]+dx*420/svg.clientWidth;y=start[3]+dy*400/svg.clientHeight;draw()}
 svg.onpointerup=svg.onpointercancel=()=>start=null
 svg.addEventListener('click',e=>{if(moved&&e.detail)e.preventDefault()},true)
}
