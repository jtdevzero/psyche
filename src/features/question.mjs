// 10.86 · A kérdőív-kitöltő nézet (kérdés, válaszok, Eszközök, élő részpontok, automatikus továbblépés) az app.mjs-ből kiemelve.
// Lusta modul (globalThis.psycheUse.createQuestion), induláskor nem töltődik. Viselkedés változatlan. Az app állapotát a `ctx` élő getterei adják (mint a settings.mjs-ben); a közös, módosuló állapot a `questionState`.
import {$} from '../core/dom.mjs'
import {esc,clean} from '../core/format.mjs'
import {partial} from '../../partial.mjs'
import {scoreFold,bookFold} from '../../reading-ui.mjs'
import {crisisKinds,crisisBlock} from './crisis.mjs'
import {imagoPreview} from './fragments.mjs'
const liveTests=new Set()
export function createQuestion(ctx){
 // questionState (automatikus továbblépés, késleltetés, visszavonás, Eszközök nyitva) és questionTimings az app.mjs-é: a previewTest és a billentyűkezelő is használja
 const {main,panel,save,notice,answered,flagLabel,toggleFlag,C,questionState,questionTimings}=ctx
function livePanel(t,d){
 const {groups,answers}=partial(t,d.a)
 if(!answers.length)return 'Az első válasz után frissül. Az előnézet befolyásolhatja a további válaszaidat.'
 const recent=groups.filter(g=>g.n<g.total).sort((a,b)=>b.n/b.total-a.n/a.total)
 const completed=groups.filter(g=>g.n===g.total)
 const rows=[...recent,...completed.reverse()].slice(0,3)
 if(!rows.length)return (t.id==='imago'?imagoPreview(t,d.a):'Nincs még pontozható válasz.')+bookFold(t.id)
 return rows.map(g=>scoreFold(t.id,g,{t,draft:d})).join('')+`<small>Előzetes értékek · ${completed.length} lezárt skála. <a href="#preview/${t.id}">Összes részlet →</a></small>`
}
function question(id){
 const [, ,source,mode]=location.hash.split('/')
 const returnToReview=source==='review'&&['flag','gap','done','all'].includes(mode)
 const overview='review/'+id+'/'+(returnToReview?mode:'all')
 const t=ctx.tests[id],m=C[id],d=ctx.state.drafts[id]??={a:{},pos:0},i=t.items[d.pos],opts=t.options(i),last=d.pos===m.count-1
 const began=Date.now(),pace=questionTimings.get(id)||m.min*60000/m.count
 const eta=Math.max(0,Math.ceil((m.count-answered(id))*pace/60000))
 const missing=t.items.findIndex(x=>d.a[x.n]==null)
 const selected=d.a[i.n],safety=id==='phq9'&&d.a[9]>0
 panel(`<h1 class=sr>${esc(m.title)}</h1><div class="qhead"><a href="#info/${id}" class="tag" aria-label="Szünet: vissza a kérdőív leírásához">← Szünet</a><small>${i.n} / ${m.count} · ~${eta} perc</small><button class="tag" id="partsBtn" aria-controls="liveScores" aria-expanded="${liveTests.has(id)}">Részpontok</button>
 <details id="qtools" class="qtoolsbox" ${questionState.toolsOpen?'open':''}><summary>Eszközök</summary>
 <div class="row quiztools"><button id="zen7" aria-pressed="false">Fókusz</button><button id="fullscreen7">Teljes képernyő</button><label><input id="auto" type="checkbox" ${questionState.automatic?'checked':''}> Automatikus továbblépés</label><label>Tempó <select id="delay4" aria-label="Továbblépés ideje"><option value="0">Azonnal</option><option value="180">0,18 mp</option><option value="500">0,5 mp</option><option value="1000">1 mp</option></select></label></div>
 <div class="row markbar"><button id="mark" aria-pressed="${!!d.flags?.includes(i.n)}">${flagLabel(d,i.n)}</button><a class="tag" id="reviewLink" href="#${returnToReview?overview:'review/'+id}">Áttekintés · ${d.flags?.length||0} jelölt</a><a class="tag" href="#preview/${id}">${missing<0?'Eredmény':'Részeredmény'} ↗</a></div>
 <small>1–9 válaszadás · Backspace visszavonás</small>
 <details id="jump"><summary>Kérdések · ${m.count-Object.keys(d.a).length} megválaszolatlan</summary><p>A színes gombok a megválaszolt kérdéseket jelölik.</p><div class="jumpgrid"></div>${missing>=0?'<button id="gap">Első üres kérdés →</button>':''}</details>
 </details>
 <details id="liveScores" class="livebox" ${liveTests.has(id)?'open':''}><summary>Élő részpontok</summary><div aria-live="polite"></div></details></div>
 <progress value="${Object.keys(d.a).length}" max="${m.count}" aria-label="Haladás"></progress>
 <div class="qbody" data-len="${i.t.length>220?'xl':i.t.length>130?'l':'s'}">
 ${!returnToReview&&i.n>1&&(i.n-1)%30===0?'<a class="tag" href="#info/'+id+'">Tartanál szünetet? Folytathatod később →</a>':''}
 <small class="qsec">${esc(m.n)} · ${clean(i.sec.title||m.period)}</small>${i.sec.desc?'<p class="qdesc">'+clean(i.sec.desc)+'</p>':''}
 <h3 id="prompt7" tabindex="-1">${clean(i.t)}</h3>
 ${crisisBlock(crisisKinds(id,{answers:d.a}))}
 </div>
 <div class="qdock"><div role="radiogroup" aria-labelledby="prompt7" id="optgroup">${opts.map((o,j)=>`<button class="option ${selected===j?'chosen':''}" role="radio" aria-checked="${selected===j}" tabindex="${(selected==null?j===0:selected===j)?0:-1}" data-opt="${j}"><b>${j+1}</b> ${clean(o.l)}</button>`).join('')}</div>
 <div class="row sp qnav"><button id="prev" ${d.pos?'':'disabled'}>← Előző</button><button id="undo4" ${questionState.undo4?.d===d?'':'disabled'}>↶ Visszavonás</button><button class="btn" id="next" ${selected==null?'disabled':''}>${returnToReview?'Vissza az áttekintéshez':missing<0?'Kiértékelés':last?'Hiányzó válasz →':'Tovább →'}</button></div></div>`)
 $('#qtools').ontoggle=e=>{questionState.toolsOpen=e.currentTarget.open}
 $('#qtools').onkeydown=e=>{if(e.key==='Escape'&&e.currentTarget.open){e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus()}}
 const zen=$('#zen7')
 zen.setAttribute('aria-pressed',String(document.body.classList.contains('zen7')))
 zen.onclick=()=>{zen.setAttribute('aria-pressed',String(document.body.classList.toggle('zen7')));$('#prompt7').focus()}
 const fullScreen=$('#fullscreen7')
 fullScreen.hidden=!document.fullscreenEnabled
 const label7=()=>{fullScreen.textContent=document.fullscreenElement?'Kilépés a teljes képernyőből':'Teljes képernyő'}
 label7()
 document.onfullscreenchange=label7
 fullScreen.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('A böngésző nem engedte a teljes képernyőt.')}}
 // 10.82 · a nézetet csak akkor görgetjük vissza, ha a kérdés feje kicsúszott a látványból (rövid kérdésről rövidre nem ugrik a lap)
 const move=pos=>{d.pos=pos;d.updated=Date.now();save();question(id);main.focus({preventScroll:true});const r=$('.qhead').getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight)window.scrollTo(0,0)}
 $('#delay4').value=String(questionState.delay4)
 $('#delay4').onchange=e=>questionState.delay4=+e.target.value
 $('#undo4').onclick=()=>{
  if(questionState.undo4?.d!==d)return
  const {pos,old,n}=questionState.undo4;questionState.undo4=null
  if(old==null)delete d.a[n];else d.a[n]=old
  move(pos)
 }
 $('#auto').onchange=e=>{questionState.automatic=e.target.checked;try{if(!ctx.temporary)localStorage.setItem('psyche-auto',questionState.automatic?'on':'off')}catch{}}
 const live=$('#liveScores')
 const paint=()=>{if(!live.isConnected)return;if(live.open){liveTests.add(id);live.querySelector('div').innerHTML=livePanel(t,d)}else liveTests.delete(id)}
 live.ontoggle=paint;paint()
 // 10.82 · közvetlen gomb: egy érintés nyitja/zárja az élő részpontokat (az Eszközök panelt nem kell kinyitni; a kérdés és a válasz nem változik)
 const partsBtn=$('#partsBtn')
 partsBtn.onclick=()=>{live.open=!live.open;partsBtn.setAttribute('aria-expanded',String(live.open))}
 live.addEventListener('toggle',()=>partsBtn.setAttribute('aria-expanded',String(live.open)))
 $('#mark').onclick=e=>{
  toggleFlag(d,i.n)
  e.currentTarget.textContent=flagLabel(d,i.n)
  e.currentTarget.setAttribute('aria-pressed',String(d.flags.includes(i.n)))
  $('#reviewLink').textContent='Áttekintés · '+d.flags.length+' jelölt'
  const cell=main.querySelector('[data-index="'+d.pos+'"]')
  if(cell)cell.classList.toggle('marked',d.flags.includes(i.n))
 }
 const jump=$('#jump')
 jump.ontoggle=()=>{
  if(!jump.open)return
  $('.jumpgrid').innerHTML=t.items.map((x,j)=>`<button data-index="${j}" aria-label="${x.n}. kérdés, ${d.a[x.n]==null?'üres':'kész'}" class="${d.a[x.n]!=null?'chosen':''} ${d.flags?.includes(x.n)?'marked':''}" aria-current="${d.pos===j}">${x.n}</button>`).join('')
  $('.jumpgrid').onclick=e=>{if(e.target.dataset.index!=null)move(+e.target.dataset.index)}
  if($('#gap'))$('#gap').onclick=()=>move(missing)
 }
 $('#optgroup').onkeydown=e=>{
  const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key]
  if(!k||e.altKey||e.ctrlKey||e.metaKey)return
  const bs=[...e.currentTarget.querySelectorAll('[data-opt]')],n=bs.indexOf(document.activeElement)
  if(n<0)return
  e.preventDefault()
  const t=bs[(n+k+bs.length)%bs.length]
  bs.forEach(x=>x.tabIndex=-1);t.tabIndex=0;t.focus()
 }
 main.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
  if(!b.isConnected)return
  questionState.undo4={d,pos:d.pos,n:i.n,old:selected}
  const elapsed=Date.now()-began
  if(elapsed>400&&elapsed<120000)questionTimings.set(id,questionTimings.has(id)?pace*.7+elapsed*.3:elapsed)
  d.updated=Date.now();d.a[i.n]=Number(b.dataset.opt)
  if(questionState.automatic&&!(id==='phq9'&&i.n===9&&d.a[9]>0)){
   save()
   const origin=location.hash
   b.classList.add('chosen')
   main.querySelectorAll('[data-opt]').forEach(x=>x.disabled=true)
   setTimeout(()=>{
   if(!b.isConnected||location.hash!==origin||ctx.locked||ctx.stale)return
   if(returnToReview){save();location.replace('#'+overview);return}
   const gap=t.items.findIndex(x=>d.a[x.n]==null)
   if(gap<0){save();location.hash='preview/'+id;return}
   const after=t.items.findIndex((x,n)=>n>d.pos&&d.a[x.n]==null)
   move(after<0?gap:after)
   },questionState.delay4)
   return
  }
  save();question(id);$('#next').focus({preventScroll:true})
 })
 $('#prev').onclick=()=>move(d.pos-1)
 $('#next').onclick=()=>{
  if(returnToReview){location.replace('#'+overview);return}
  if(missing<0){location.hash='preview/'+id;return}
  move(last?missing:d.pos+1)
 }
}
 return question
}
Object.assign(globalThis.psycheUse??={},{createQuestion})
