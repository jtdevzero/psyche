import {resultBoard} from './src/ui/result-board.mjs'
// The ring represents coverage only. No cross-test aggregate score.
export function responseStyle6(test,answers){
 const options=test.options(test.items[0]),n=options.length
 if(n<3||n>11)return ''
 const counts=Array(n).fill(0)
 for(const item of test.items){
  if(answers[item.n]==null)continue
  const opts=test.options(item)
  if(opts.length!==n||opts.some((o,j)=>o.l!==options[j].l||o.v!==options[j].v))continue
  counts[answers[item.n]]++
 }
 const size=counts.reduce((a,b)=>a+b,0)
 if(size<8)return ''
 const most=Math.max(...counts)/size,ends=(counts[0]+counts[n-1])/size
 const mid=(counts[Math.floor(n/2)]+(n%2?0:counts[n/2-1]))/size
 const pct=x=>Math.round(x*100)+'%'
 const msg=most>=.85?pct(most)+' ugyanaz a válasz.':ends>=.85?pct(ends)+' a skála két szélén van.':mid>=.7?pct(mid)+' a skála közepére esik.':''
 return msg?'<aside class="summary50"><b>Válaszminta · '+size+' összevethető tétel</b><p>'+msg+' Ha ez tükrözi a tapasztalataidat, hagyd így. Ha siettél, mentés előtt még áttekintheted a válaszaidat.</p></aside>':''
}
export function hero6(){
 const lines=Array.from({length:32},(_,i)=>{
  const y=65+i*4
  return '<path d="M-15 '+(y+22)+' Q88 '+(y-90)+' 179 '+y+' T385 '+(y-16)+' T540 '+(y-30)+'" stroke="url(#wave6)" stroke-width="1.25" fill="none" transform="rotate('+(i*.68-10)+' 240 130)"/>'
 }).join('')
 return '<svg class="homeArt6" viewBox="0 0 480 270" aria-hidden="true"><defs><linearGradient id="wave6"><stop stop-color="#83f2d4" stop-opacity="0"/><stop offset=".32" stop-color="#83f2d4"/><stop offset=".75" stop-color="#c1b6ff"/><stop offset="1" stop-color="#c1b6ff" stop-opacity="0"/></linearGradient><radialGradient id="dawn6"><stop stop-color="#ffebba"/><stop offset="1" stop-color="#f6af75"/></radialGradient></defs><circle cx="266" cy="127" r="118" fill="none" stroke="#abd3e0" stroke-dasharray="1 6"/><circle cx="266" cy="127" r="89" fill="none" stroke="#e7fff8" opacity=".22"/><circle cx="266" cy="116" r="53" fill="url(#dawn6)"/>'+lines+'<circle cx="355" cy="127" r="5" fill="#b5acff"/><circle cx="192" cy="35" r="4" fill="#bff8e1"/></svg>'
}
const safe6=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num6=v=>v.toLocaleString('hu-HU',{maximumFractionDigits:2})
const colors6=['#69e2c3','#a3c7ff','#f7c77f','#cca9fb','#ffad9e']
const polar6=(a,r)=>[180+Math.sin(a)*r,180-Math.cos(a)*r].map(n=>n.toFixed(2)).join(' ')
export function compass6(groups,latest,index=0){
 const n=groups.length,step=2*Math.PI/n
 return '<svg class="compass6" viewBox="0 0 360 360" role="group" aria-label="Témák és kitöltöttség"><defs><radialGradient id="glow6"><stop stop-color="#4fb0a3" stop-opacity=".38"/><stop offset="1" stop-color="#102637" stop-opacity="0"/></radialGradient></defs><circle cx="180" cy="180" r="180" fill="url(#glow6)"/>'+
 [49,77,102,128,157].map(r=>'<circle cx="180" cy="180" r="'+r+'" fill="none" stroke="#bce6ed" stroke-opacity=".15" stroke-dasharray="2 5"/>').join('')+
 groups.map(([name,,list],i)=>{
  const a=i*step,b=step*.42,c=colors6[i%5],count=list.filter(k=>latest(k)).length
  const wedge=(r,R)=>'M'+polar6(a-b,r)+' L'+polar6(a-b,R)+' A'+R+' '+R+' 0 0 1 '+polar6(a+b,R)+' L'+polar6(a+b,r)+' A'+r+' '+r+' 0 0 0 '+polar6(a-b,r)+'Z'
  const [x,y]=polar6(a,157).split(' ')
  return `<a href="#portrait/${i}" aria-label="${i+1}. ${safe6(name)} · ${count}/${list.length}" aria-current="${index===i?'true':'false'}"><title>${safe6(name)}</title><path d="${wedge(55,140)}" fill="${c}" fill-opacity="${index===i?.32:.1}" stroke="${c}" stroke-opacity="${index===i?1:.35}"/>${list.map((k,j)=>'<path d="'+wedge(59+80*j/list.length,56+80*(j+1)/list.length)+'" fill="'+c+'" opacity="'+(latest(k)?1:.12)+'"/>').join('')}<circle cx="${x}" cy="${y}" r="14" fill="${index===i?c:'#234055'}"/><text x="${x}" y="${+y+4}" text-anchor="middle" fill="${index===i?'#122934':'white'}" font-size="12">${i+1}</text></a>`
 }).join('')+'<g transform="translate(180 180)" fill="none" stroke="#87ead5" stroke-width="1.4">'+Array.from({length:8},(_,i)=>'<ellipse rx="14" ry="38" transform="rotate('+i*22.5+')"/>').join('')+'</g></svg>'
}
export function portrait6(groups,latest,C,index,hits,stamp){
 const i=Number.isInteger(index)&&groups[index]?index:0
 const [name,question,list]=groups[i],complete=list.filter(k=>latest(k)),pending=list.filter(k=>!latest(k)).sort((a,b)=>C[a].min-C[b].min)
 const related=hits.filter(f=>f.hits.some(h=>list.includes(h.test)))
 return `<section class="atlas6"><div>${compass6(groups,latest,i)}</div><div class="detail6"><small>ÖNISMERETI TÉRKÉP · ${i+1} / ${groups.length}</small><h2>${safe6(name)}</h2><p>${safe6(question)}</p><p><strong>${complete.length} / ${list.length}</strong> kitöltött kérdőív · A színes mezők a kitöltést jelzik.</p>
 <div class="tools">${complete.map(k=>'<a href="#result/'+latest(k).time+'">'+safe6(C[k].n)+(stamp?' · '+safe6(stamp(latest(k).time)):'')+' ↗</a>').join(' ')}</div>
 ${related.length?'<a href="#patterns">'+related.length+' kapcsolódó mintázat →</a>':''}
 ${complete.length?'<p class="muted">Minden megnevezett mérés a legutóbbi eredményed a saját dátumával. Egy mérésből nem számolunk változást; ahhoz legalább két mérés kell ugyanazzal a kérdőívvel.</p>':''}
 <div class="tools">${pending.length?'<a class="btn" href="#info/'+pending[0]+'">'+safe6(C[pending[0]].n)+' · '+C[pending[0]].min+' perc →</a>':''}<a href="#overview/${i}">Téma megnyitása →</a></div>
 <label>Terület kiválasztása <select id="theme6">${groups.map(([n],j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+(j+1)+' · '+safe6(n)+'</option>').join('')}</select></label></div></section>
 <div class="tabs50"><a href="#summary6">Személyes összegzés</a><a href="#plan6/${i}">Fejlődési útvonal</a><a href="#journal6">Közös idővonal</a><a href="#demo6">Mintaprofil</a></div>`
}
export function scaleMap6(r,old){
 if(!Object.keys(r.d).length)return ''
 return '<section class="map6 map10"><h3>Skálatérkép</h3><p>Az ábra az adott skálán belüli helyet mutatja. '+(old?'A korábbi mérés jelölése azonos skálán jelenik meg. ':'')+'Válassz egy sort a magyarázathoz.</p>'+resultBoard(r,old)+'</section>'
}
export function bindMap6(main){
 main.querySelectorAll('[data-open6]').forEach(button=>button.onclick=()=>{
  const card=[...main.querySelectorAll('[data-scale]')].find(x=>x.dataset.scale===button.dataset.open6)
  if(card){card.open=true;card.querySelector('summary').focus();card.scrollIntoView({block:'start'})}
 })
}
export function wheelSummary6(history,groups,C,hits,stamp){
 const last=k=>history.find(r=>r.id===k)
 return '<section class="pane summaryPage6"><small>PSYCHE / SZEMÉLYES ÁTTEKINTÉS</small><h1>Az én térképem</h1><p>'+history.length+' mérés · '+Object.keys(C).filter(k=>last(k)).length+' különböző kérdőív</p><div class="tools"><button id="print6">Nyomtatás / PDF</button><a href="#reports">Válogatott riport</a></div><h2>Visszatérő minták</h2><p>Az összefüggések önreflexiós lehetőségek. Különböző időpontok eredményeiből is származhatnak.</p>'+
 (hits.map(({r,hits:signals})=>'<article class="scene43"><h3>'+safe6(r.title)+'</h3><p>'+safe6(r.text)+'</p><p>'+signals.map(s=>safe6(s.label)+' · '+safe6(stamp(last(s.test).time))).join('<br>')+'</p><b>'+safe6(r.q)+'</b><p>'+safe6(r.action)+'</p></article>').join('')||'<p>Még nincs több kérdőívvel alátámasztott jelzés.</p>')+
 '<h2>Területeim</h2>'+groups.map(([name,,keys,reflection],i)=>'<article class="summaryBlock6"><h3>'+safe6(name)+'</h3>'+keys.filter(k=>last(k)).map(k=>'<p><a href="#result/'+last(k).time+'">'+safe6(C[k].n)+' · '+safe6(stamp(last(k).time))+'</a> — '+safe6(last(k).h)+'</p>').join('')+'<p>'+safe6(reflection)+'</p><a href="#plan6/'+i+'">Gyakorlás →</a></article>').join('')+'</section>'
}

export const clusters=[
 ['Feltöltődés','Mikor marad energiám a nap végére?',['who5','pss','brs','sci','cbi','wfc'],'Gondolj egy sűrű hétre. Hogyan alakult a pihenésed és a közérzeted ugyanezeken a napokon?'],
 ['Kapcsolatok','Mi segít közel maradni másokhoz?',['ecr','kotodes','ecrrs','ucla','bpns','tki','mspss'],'Melyik helyzetben volt könnyű támogatást kérni, és mikor maradtál inkább egyedül a feladattal?'],
 ['Önbizalom','Hogyan állok magam mellett?',['rses','gse','scs','bfne','obgy','sccs'],'Egy nehéz feladatnál mit gondoltál a képességeidről, és hogyan szóltál magadhoz utána?'],
 ['Irány és cél','Mihez igazítom a döntéseimet?',['bf','pvq','grit','mlq','uwes'],'Írj le egy döntést, amelyben a személyes értékeid és a kitartásod is szerepet kapott.'],
 ['Figyelem','Mit veszek észre magamon?',['maia2','maas','ders','tas'],'Melyik testi jelzésre figyeltél fel utoljára, és mit tettél utána?'],
 ['Belső minták','Hogyan reagálok nehéz helyzetekben?',['ysq','smi','des','phq9','gad7','pswq','rrs','ius12'],'Mi történt legutóbb, amikor egy ismerős reakciódat vetted észre? Mi segített abban a pillanatban?'],
 ['Párbeszéd','Hogyan mutatom ki, hogy fontos vagy nekem?',['love','apo','imago','las','gott','csi'],'Mikor érezted utoljára, hogy megértettétek egymást? Mit tettetek ezért mindketten?'],
 ['Intimitás','Mikor érzem magam biztonságban a közelségben?',['ssss','sisses','sdi','nsss','saq'],'Milyen körülmények között tudsz szabadon beszélni a vágyaidról és a határaidról?'],
 ['Testélmény','Hogyan viszonyulok a testem jelzéseihez?',['bas','tfeq','iief','pedt'],'Mikor tudtál legutóbb elvárások nélkül figyelni arra, amit a tested jelzett?'],
 ['Erősségek','Hogyan fogok hozzá egy kihíváshoz?',['via','fti','ft','kolbe','saps'],'Melyik erősségedre támaszkodtál egy friss feladatban? Mikor érezted késznek a munkát?'],
 ['Napi ritmus','Mikor tudok a legjobban figyelni?',['meq','ess','ips','asrs'],'Melyik napszakban indult a legkönnyebben a munka, és mi segített elkezdeni?'],
 ['Életminőség','Mi ad most örömet a hétköznapokban?',['pulse','swls','lotr','gq6'],'Melyik apró eseményre emlékszel szívesen ebből a hónapból? Mit ismételnél meg belőle?'],
 ['Szokások','Mi alakítja a mindennapi szokásaimat?',['sas','audit','bscs'],'Mikor választottál tudatosan mást a megszokott reakciód helyett? Mi könnyítette meg a döntést?']
]

