// 10.57 · Riportközpont, Összkép (overview) és Témaatlasz (map): lusta modul (dinamikus import az app.mjs useRun-jából; globalThis.psycheUse.reportsView). Viselkedése változatlan, a krízisjelzés a riportelőnézetben megmarad.
import {$,main} from '../core/dom.mjs'
import {esc,clean,stamp,fmt,dateOnly,deltaText} from '../core/format.mjs'
import {catalog as C} from '../../catalog.mjs'
import {clusters} from '../../atlas6.mjs'
import {crisisKindsOfRow,crisisBlock} from './crisis.mjs'
import {reportBook} from './report-book.mjs'
import {prompts} from './tables.mjs'
import {mountCsv} from './csv-export.mjs'
import {mountMail,reportFile70} from './use-mail.mjs'
export function mountReports({state,latest}){
 const rows=state.history,ids=Object.keys(C)
 if(!rows.length){main.innerHTML='<section class="panel"><h2>Riportok</h2><p>Az első kitöltés után itt választhatod ki a riportba kerülő méréseket.</p><a class="btn" href="#home">Tesztet választok</a></section>';return}
 main.innerHTML=`<div class="screen"><span class="tag">SAJÁT MÉRÉSEK</span><h1>Riportközpont</h1>
 <p>Jelöld ki a megosztani kívánt méréseket. A napló, a tételes válaszok és a félbehagyott tesztek kimaradnak. A letöltött fájl titkosítatlan.</p>
 <div class="tools"><select id="scope" aria-label="Teszt kiválasztása"><option value="">Minden kérdőív</option>${ids.filter(id=>latest(id)).map(id=>'<option value="'+id+'">'+esc(C[id].title)+'</option>').join('')}</select><button id="recent">Tesztenként a legutóbbi</button><button id="none">Kijelölés törlése</button></div>
 <label><input id="maskReport" type="checkbox"> Csak skálák · dátumok, mérési összefoglalók és idősorok nélkül (PDF és JSON)</label><p>A skálaértékek önmagukban is érzékenyek. Megosztás előtt ellenőrizd az előnézetet és kapcsold ki a böngésző nyomtatási fejléceit.</p><div id="choices"></div>
 <p><a class="btn" id="toSheet" href="#sheet">Vidd el a terapeutádhoz · egyoldalas összefoglaló</a></p>
 <div class="tools"><span id="selected" role="status"></span><button class="btn" id="pdf">Nyomtatás / PDF</button><button id="json">Kijelöltek JSON-fájlba</button></div><div id="csvSlot"></div><div id="mailSlot"></div></div><div id="report"></div>`
 const picked=new Set()
 let payload=[]
 function preview(){
  payload=rows.filter(x=>picked.has(x.time)).map(x=>({id:x.id,title:C[x.id].title,date:new Date(x.time).toISOString(),summary:x.h||'',scales:Object.entries(x.d).map(([key,[name,value,min,max]])=>({key,name,value,min,max}))}))
  $('#selected').textContent=payload.length+' mérés kijelölve'
  $('#pdf').disabled=$('#json').disabled=!payload.length
  const kindsByDate=new Map(rows.filter(x=>picked.has(x.time)).map(x=>[new Date(x.time).toISOString(),crisisKindsOfRow(x)]))
  $('#report').innerHTML=payload.length?reportBook(payload,$('#maskReport').checked,x=>kindsByDate.get(x.date)||[]):'<p>Jelölj ki egy mérést az előnézethez.</p>'
 }
 function choices(){
  const id=$('#scope').value
  const visible=rows.filter(r=>!id||id===r.id)
  $('#choices').innerHTML=visible.map(r=>`<label><input type="checkbox" value="${r.time}" ${picked.has(r.time)?'checked':''}><span>${esc(C[r.id].title)}</span><small>${stamp(r.time)}</small></label>`).join('')
  $('#recent').onclick=()=>{picked.clear();visible.filter(r=>latest(r.id)===r).forEach(r=>picked.add(r.time));choices()}
  preview()
 }
 $('#maskReport').onchange=preview
 $('#scope').onchange=()=>{picked.clear();choices()}
 $('#none').onclick=()=>{picked.clear();choices()}
 $('#choices').onchange=e=>{const b=e.target;b.checked?picked.add(+b.value):picked.delete(+b.value);preview()}
 $('#pdf').onclick=()=>window.print()
 $('#json').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,measurements:$('#maskReport').checked?payload.map(({id,title,scales})=>({id,title,scales})):payload},null,2)],{type:'application/json'}))
  a.download='psyche-riport.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 mountMail({el:$('#mailSlot'),state,getRows:()=>rows.filter(x=>picked.has(x.time)),getReport:()=>payload.length?reportFile70(rows.filter(x=>picked.has(x.time)),{mask:$('#maskReport').checked}):null})
 choices();mountCsv($('#csvSlot'),()=>rows.filter(x=>picked.has(x.time)),C)
}
export function mountSynthesis({raw,state,latest,started,validTheme,timeline,bindTimeline}){
 const index=location.hash==='#overview/4/bscs'?12:validTheme(raw)?Number(raw):0
 const [title,question,list,reflection]=clusters[index]
 const completed=list.filter(id=>latest(id)),pending=list.filter(id=>!latest(id))
 const focus=location.hash.split('/')[2],id=list.includes(focus)?focus:completed[0]||list[0],row=latest(id)
 const others=completed.filter(k=>k!==id),second=others[0]
 const point=(k,i)=>{
  const a=i*2*Math.PI/list.length,x=180+128*Math.sin(a),y=175-117*Math.cos(a)
  return `<a href="#overview/${index}/${k}" aria-label="${i+1}. ${esc(C[k].title)} · ${latest(k)?'kitöltve':'üres'}"><circle cx="${x}" cy="${y}" r="32" fill="${id===k?'#ffdead':latest(k)?'#91d6c1':'#344e65'}" stroke="#9ebbc2"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="${id===k||latest(k)?'#142739':'white'}" font-size="12" font-weight="600">${i+1}</text></a>`
 }
 main.innerHTML=`<span class="tag">ÖSSZKÉP · ${completed.length} / ${list.length} KÉRDŐÍV</span><h1>${question}</h1>
 <select id="themePicker" aria-label="Témakör">${clusters.map(([n,,members],i)=>`<option value="${i}" ${index===i?'selected':''}>${n} · ${members.filter(k=>latest(k)).length}/${members.length}</option>`).join('')}</select>
 <div class="tools themeList">${clusters.map(([n,,members],i)=>`<a class="${i===index?'btn':'tag'}" aria-current="${i===index?'page':'false'}" href="#overview/${i}">${n} · ${members.filter(k=>latest(k)).length}/${members.length}</a>`).join('')}</div>
 <div class="profilegrid"><section class="constellation"><svg viewBox="0 0 360 340" role="group" aria-label="Témakörhöz kapcsolódó kérdőívek">
 ${list.map((k,i)=>`<path d="M180 175L${180+128*Math.sin(i*2*Math.PI/list.length)} ${175-117*Math.cos(i*2*Math.PI/list.length)}" stroke="#a9c5cd" stroke-dasharray="4 5"/>`).join('')}
 <circle cx="180" cy="175" r="68" fill="#183344" stroke="#628c92"/><text x="180" y="170" text-anchor="middle" fill="#fff" font-family="Georgia" font-size="17">${title}</text><text x="180" y="194" text-anchor="middle" fill="#9adacb">${completed.length} / ${list.length}</text>${list.map(point).join('')}</svg>
 ${list.map((k,i)=>`<a class="nodeLink" aria-current="${id===k}" href="#overview/${index}/${k}"><b>${i+1}</b><span>${esc(C[k].title)}</span><small>${latest(k)?'✓':C[k].min+' p'}</small></a>`).join('')}
 <p>A vonalak a közös témát jelzik. A zöld pontok kitöltött tesztek, az arany pont a kiválasztott kérdőív.</p></section>
 <section class="pane"><small>${row?stamp(row.time):'Még nincs mérés'}</small><h2>${esc(C[id].title)}</h2><p>${clean(C[id].what)}</p>
 ${crisisBlock(crisisKindsOfRow(row))}${row?`<h3>${clean(row.h||'Skálaértékek')}</h3>${timeline(row)}<p>${clean(C[id].limit)}</p><a class="tag" href="#result/${row.time}">Részletes eredmény →</a>`:`<a class="btn" href="#info/${id}">${started(id)?'Folytatás':'Kitöltés'} · ${C[id].min} perc</a>`}
 </section></div>
 <section class="pane sp"><span class="tag">A TÉMA TÖBB OLDALRÓL</span>
 <h3>${reflection}</h3>
 ${completed.length?`<div class="grid">${completed.map(k=>{
 const r=latest(k),before=state.history.find(x=>x.id===k&&x.time<r.time)
 const keys=Object.keys(r.d),key=keys.includes('total')?'total':keys[0],d=r.d[key],prior=before?.d[key]
 return `<a class="card" href="#overview/${index}/${k}"><small>${dateOnly(r.time)} · ${esc(C[k].n)}</small><h3>${d?clean(d[0])+' · '+fmt(d[1]):clean(r.h)}</h3>
 ${d?`<small>Skála · ${d[2]}–${d[3]} ${prior&&[0,2,3].every(i=>prior[i]===d[i])?' · Előzőhöz képest '+deltaText(d[1]-prior[1]):''}</small>`:''}<p>${clean(C[k].q)}</p></a>`
 }).join('')}</div><p>Mindegyik kártyán a legutóbbi mérés összpontszáma vagy első skálája szerepel. Az eltérő időpontok és skálák miatt ezekből nem számítunk közös pontszámot.</p>`:'<p>Az első kitöltésed után itt látod a legutóbbi méréseid rövid összefoglalóját.</p>'}
 ${row&&second?`<p><b>${esc(C[id].n)} és ${esc(C[second].n)}</b> · ${dateOnly(row.time)} és ${dateOnly(latest(second).time)}</p><p>${clean(C[id].period)} / ${clean(C[second].period)} Melyik helyzetre gondoltál mindkét alkalommal, és miben tért el a két időszak?</p>`:''}
 <div class="tools"><a class="btn" href="#notes/overview/${index}">Válasz a naplóban</a>${pending.length?`<a class="tag" href="#info/${pending[0]}">Következő · ${esc(C[pending[0]].n)} →</a>`:''}<a class="tag" href="#reports">Riport készítése →</a></div></section>`
 $('#themePicker').onchange=e=>location.hash='overview/'+e.target.value
 if(row)bindTimeline(row)
}
let lensIx57=0
export function mountAtlas(a){
 const {topic,topics,state,latest,card}=a,ids=Object.keys(C)
 const modes=['Kitöltött tesztek','Ismételt tesztek','Nyitott célok','Kapcsolódó jegyzetek']
 const units=list=>[
  list.filter(id=>latest(id)).length,
  list.filter(id=>state.history.filter(r=>r.id===id).length>1).length,
  state.goals.filter(g=>!g.done&&list.includes(g.id)).length,
  state.notes.filter(x=>list.includes(x.id)).length
 ][lensIx57]
 const done=ids.filter(id=>latest(id)),groups=topics.map(cat=>ids.filter(id=>C[id].cat===cat))
 const n=topics.indexOf(topic),group=groups[n]
 const sector=(i,list)=>{
  const a=i*2*Math.PI/groups.length,c=units(list)
  return `<a href="#map/${i}" aria-label="${i+1}. ${esc(topics[i])}"><circle cx="${150+113*Math.sin(a)}" cy="${150-113*Math.cos(a)}" r="17" fill="${i===n?'#ffdaa2':c?'#9ae1d0':'#464d78'}"/><text x="${150+113*Math.sin(a)}" y="${154-113*Math.cos(a)}" text-anchor="middle" fill="${i===n||c?'#182544':'white'}" font-size="12">${i+1}</text></a>`
 }
 main.innerHTML=`<div class="tools">${modes.map((name,i)=>`<button data-lens="${i}" aria-pressed="${lensIx57===i}" class="${lensIx57===i?'chosen':''}">${name}</button>`).join('')}</div><section class="hero atlas"><svg viewBox="0 0 300 300" role="group" aria-label="Témakörök"><circle cx="150" cy="150" r="113" fill="none" stroke="#929ac0"/>${groups.map((list,i)=>sector(i,list)).join('')}<text x="150" y="156" font-family="Georgia" font-size="38" fill="white" text-anchor="middle">${units(ids)}${lensIx57<2?' / '+ids.length:''}</text><text x="150" y="177" fill="#ced4ff" text-anchor="middle" font-size="10">${modes[lensIx57].toUpperCase()}</text></svg><article><span class="tag">SAJÁT TÉRKÉP · ${state.history.length} MÉRÉS</span><h2>${esc(topic)}</h2><p>${prompts[n]}</p><small>A türkiz pontok a kiválasztott nézetben adatot tartalmazó témák. Az arany pont a kiválasztott témád.</small></article></section>
 <div class="explore"><aside>${groups.map((list,i)=>`<a class="${i===n?'current':''}" href="#map/${i}"><strong>${i+1}</strong><span>${esc(topics[i])}</span><small>${units(list)}${lensIx57<2?'/'+list.length:''}</small></a>`).join('')}</aside>
 <section><div class="row"><h1 class="h2v h3v">${esc(topic)}</h1><select id="theme" aria-label="Témakör">${topics.map((x,i)=>'<option value="'+i+'" '+(n===i?'selected':'')+'>'+(i+1)+'. '+esc(x)+'</option>').join('')}</select></div>
 <p>${modes[lensIx57]} · ${units(group)}</p>
 ${lensIx57===2?state.goals.filter(g=>!g.done&&group.includes(g.id)).map(g=>`<a class="card sp" href="#profile/${g.id}"><small>${esc(C[g.id].title)}</small>${esc(g.text)}</a>`).join(''):lensIx57===3?state.notes.filter(x=>group.includes(x.id)).map(x=>`<details class="entry"><summary>${esc(C[x.id].n)} · ${stamp(x.time)}</summary><p class="note">${esc(x.text)}</p></details>`).join(''):''}
 ${group.filter(id=>lensIx57===0||units([id])>0).map(id=>{const r=latest(id);return r?`<article class="card sp"><small>${stamp(r.time)}</small><h3>${esc(C[id].title)}</h3><p>${clean(r.h||C[id].what)}</p><div class="row"><a class="btn" href="#result/${r.time}">Mérés megnyitása</a><a href="#info/${id}">Ismétlés →</a></div></article>`:'<div class="sp">'+card(id)+'</div>'}).join('')}</section></div>`
 main.querySelectorAll('[data-lens]').forEach(b=>b.onclick=()=>{lensIx57=Number(b.dataset.lens);mountAtlas(a)})
 $('#theme').onchange=e=>location.hash='map/'+e.target.value
}
;Object.assign(globalThis.psycheUse??={},{reportsView:mountReports,synthesisView:mountSynthesis,atlasView:mountAtlas})
