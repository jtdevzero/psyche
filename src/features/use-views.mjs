// 10.40 · Használat: haladásnézet és globális kereső. Lustán töltődik (dinamikus import az app.mjs-ből), induláskor nem kerül a gráfba; a nézetek a globalThis.psycheUse jegyzékbe regisztrálnak.
// A tiszta modellfüggvények DOM nélkül tesztelhetők; a nézetek a kapott `main` elembe írnak, minden szöveg escape-elve.
import {esc} from '../core/format.mjs'
import {mountCsv} from './csv-export.mjs'
import {fold,buildIndex,searchIndex,snippet} from './reader.mjs'
import {progressSummary} from '../core/progress.mjs'
import {chapterSlugs,loadChapter,getChapter,hasChapter} from './chapter.mjs'
import {chapterIndex} from '../generated/chapters.mjs'
import {scaleLabels} from '../../examples8.mjs'
import {concepts8} from '../../glossary8.mjs'
import {clusters} from '../../atlas6.mjs'
import {catalog} from '../../catalog.mjs'
// --- haladás ---
const dayKey40=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const dayNum40=k=>{const [y,m,d]=k.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/86400000)}
// Naplózott napok: napi állapot, check-in, jegyzet, kitöltött kérdőív. A „sorozat” egymást követő napok száma; a mai nap hiánya nem szakítja meg (a tegnapi még számít).
export function activityDays(state,now=Date.now()){
 const set=new Set()
 for(const k of Object.keys(state.log||{}))if(/^(day|checkin)-\d{4}-\d\d-\d\d$/.test(k))set.add(k.replace(/^[a-z]+-/,''))
 for(const n of state.notes||[])if(Number.isFinite(n.time))set.add(dayKey40(n.time))
 for(const r of state.history||[])if(Number.isFinite(r.time))set.add(dayKey40(r.time))
 const nums=[...set].map(dayNum40).sort((a,b)=>a-b),today=dayNum40(dayKey40(now))
 let longest=0,run=0,prev=null
 for(const n of nums){run=prev!==null&&n===prev+1?run+1:1;longest=Math.max(longest,run);prev=n}
 let current=0,at=nums.includes(today)?today:today-1
 while(nums.includes(at)){current++;at--}
 return {total:nums.length,last30:nums.filter(n=>n>today-30&&n<=today).length,current,longest}
}
export function progressModel(state,now=Date.now()){
 const ids=Object.keys(catalog),doneIds=new Set((state.history||[]).map(r=>r.id).filter(id=>catalog[id]))
 const drafts=ids.filter(id=>!doneIds.has(id)&&state.drafts?.[id]&&Object.keys(state.drafts[id].a||{}).length).map(id=>({id,answered:Object.keys(state.drafts[id].a).length,count:catalog[id].count}))
 const draftIds=new Set(drafts.map(d=>d.id))
 const todo=ids.filter(id=>!doneIds.has(id)&&!draftIds.has(id))
 const sum=progressSummary(state.log),sections=sum.rows.reduce((n,r)=>n+r.s.size,0),exercises=sum.rows.reduce((n,r)=>n+r.e.size,0)
 return {
  total:ids.length,done:doneIds.size,drafts,untouched:todo.length,minutes:todo.reduce((n,id)=>n+(catalog[id].min||0),0),
  topics:clusters.map(([name,,list])=>({name,done:list.filter(id=>doneIds.has(id)).length,total:list.length})),
  reading:{chapters:sum.count,of:Object.keys(chapterIndex).length,sections,exercises,recent:sum.rows.slice().sort((a,b)=>b.time-a.time).slice(0,5)},
  activity:activityDays(state,now),notes:(state.notes||[]).length
 }
}
const label40=slug=>{const [a,b]=slug.split('.');return scaleLabels[a]?.[b]||chapterIndex[slug]?.title||slug}
const href40=slug=>'#chapter9/'+slug.split('.').join('/')
export function progressHtml(m){
 const none=!m.done&&!m.drafts.length&&!m.reading.chapters&&!m.activity.total&&!m.notes
 const q=`<section class="pane" aria-labelledby="pq40"><h2 id="pq40">Kérdőívek</h2>`+(m.done||m.drafts.length?
  `<p>${m.done} / ${m.total} kérdőív kitöltve</p><progress max="${m.total}" value="${m.done}" aria-label="Kitöltött kérdőívek"></progress><p>${m.drafts.length} félbehagyva · ${m.untouched} még nem kezdett${m.untouched?` · a hátralévők kb. ${m.minutes} percet kérnek`:''}.</p>`
  :`<p>Még nem töltöttél ki kérdőívet. Nincs sürgős sorrend: válassz egy témát, ami most érdekel.</p><a class="btn" href="#center">Segíts tesztet választani</a>`)+
  (m.drafts.length?`<h3>Félbehagyott</h3><ul class="list40">${m.drafts.map(d=>`<li><a href="#test/${esc(d.id)}">${esc(catalog[d.id].title)}</a> <small>${d.answered} / ${d.count} válasz</small></li>`).join('')}</ul>`:'')+
  (m.done?`<h3>Témák szerint</h3><ul class="list40">${m.topics.map(t=>`<li>${esc(t.name)} <progress max="${t.total}" value="${t.done}" aria-label="${esc(t.name)}"></progress> <small>${t.done} / ${t.total}</small></li>`).join('')}</ul>`:'')+`</section>`
 const r=m.reading
 const read=`<section class="pane" aria-labelledby="pr40"><h2 id="pr40">Olvasás</h2>`+(r.chapters?
  `<p>${r.chapters} fejezetben van haladásod a ${r.of}-ból. ${r.sections} elolvasott szakasz · ${r.exercises} kipróbált gyakorlat.</p><progress max="${r.of}" value="${r.chapters}" aria-label="Elkezdett fejezetek"></progress><h3>Legutóbb olvasott</h3><ul class="list40">${r.recent.map(x=>`<li><a href="${href40(x.slug)}">${esc(label40(x.slug))}</a> <small>${x.s.size} szakasz</small></li>`).join('')}</ul>`
  :`<p>Még nem olvastál fejezetet. Az Olvasóban témák szerint találsz anyagot, kitöltés nélkül is.</p><a class="btn" href="#library10">Olvasó megnyitása</a>`)+`</section>`
 const a=m.activity
 const act=`<section class="pane" aria-labelledby="pa40"><h2 id="pa40">Napló és sorozatok</h2>`+(a.total||m.notes?
  `<p>${a.last30} naplózott nap az utolsó 30-ból · ${m.notes} jegyzet.</p><p>Egymást követő napok: jelenleg ${a.current}, eddigi leghosszabb ${a.longest}.</p><p><small>A sorozat csak tájékoztatás. A kihagyott nap nem hiba, és semmit nem nulláz le.</small></p><div class="tools"><a class="tag" href="#timeline">Idővonal →</a><a class="tag" href="#series">Mérések idősora →</a><a class="tag" href="#notes">Napló →</a></div>`
  :`<p>Még nincs naplózott nap. Egy napi check-in tíz másodperc.</p><a class="btn" href="#checkin">Napi check-in</a>`)+`</section>`
 return `<h1>Haladás</h1><p>Itt látod, hol tartasz. Nincs cél és nincs határidő: ez csak tájékoztatás.</p>`+(none?'<p class="empty40">Még üres, ami természetes. Bármelyik lépés után itt fog látszani.</p>':'')+`<div id="progress40">${q}${read}${act}</div>`
}
const useMod40=globalThis.psycheUse??={}
useMod40.progressView=({main,state})=>{main.innerHTML=progressHtml(progressModel(state))}
// --- keresés ---
// Index: kérdőívek, skálák, tudástár-fogalmak, fejezetcímek, napló. Ékezet- és kisbetű-független, minden szónak szerepelnie kell.
export function catalogIndex(notes=[]){
 const rows=[],add=(kind,title,sub,href,extra='')=>rows.push({kind,title,sub,href,t:fold(title),norm:fold(title+' '+sub+' '+extra)})
 for(const [id,c] of Object.entries(catalog))add('Kérdőív',c.title,c.cat,'#info/'+id,c.n+' '+id+' '+c.what)
 for(const [id,labels] of Object.entries(scaleLabels))for(const [k,l] of Object.entries(labels))add('Skála',l,catalog[id]?.n||id,'#read/'+id+'/'+encodeURIComponent(k),id)
 concepts8.forEach(([,title,desc],i)=>add('Tudástár',title,'Fogalom','#concept8/'+i,desc))
 for(const [slug,c] of Object.entries(chapterIndex))add('Fejezet',c.title,catalog[c.instrument]?.n||c.instrument,href40(slug),slug+' '+label40(slug))
 notes.forEach(n=>{const first=String(n.text||'').split('\n').find(x=>x.trim())||'';add('Napló',first.length>70?first.slice(0,69)+'…':first,(n.id&&catalog[n.id]?.title)||'Reflexió','#notes',n.text)})
 return rows
}
export const KINDS40=['Kérdőív','Skála','Fejezet','Tudástár','Napló']
export function searchCatalog(rows,q,per=10){
 const ws=fold(q).split(/\s+/).filter(w=>w.length>=2),out=Object.fromEntries(KINDS40.map(k=>[k,{items:[],count:0}]))
 if(!ws.length)return out
 for(const r of rows){
  if(!ws.every(w=>r.norm.includes(w)))continue
  const g=out[r.kind];g.count++
  g.items.push({...r,score:ws.reduce((s,w)=>s+(r.t.startsWith(w)?3:new RegExp('(^|[^a-z0-9])'+w.replace(/[^a-z0-9]/g,'')).test(r.t)?2:r.t.includes(w)?1:0),0)})
 }
 for(const g of Object.values(out)){g.items.sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,'hu'));g.items=g.items.slice(0,per)}
 return out
}
// Fejezetszöveg: csak kérésre töltődik (a csomagok lusták); a jegyzék nyelvenként egyszer készül.
let textIndex40=null
export const textIndexReady=()=>!!textIndex40
export async function ensureTextIndex(progress=()=>{}){
 if(textIndex40)return textIndex40
 const bySlug=new Map()
 for(const s of chapterSlugs()){const i=chapterIndex[s].instrument;if(!bySlug.has(i))bySlug.set(i,s)}
 const first=[...bySlug.values()];let n=0
 for(let i=0;i<first.length;i+=4){await Promise.all(first.slice(i,i+4).map(s=>loadChapter(s).then(()=>progress(++n,first.length))))}
 textIndex40=buildIndex(Object.fromEntries(chapterSlugs().filter(hasChapter).map(x=>[x,getChapter(x)]).filter(([,c])=>c)))
 return textIndex40
}
export function searchText(q,limit=15){return textIndex40?searchIndex(textIndex40,q,limit):[]}
const norm40=s=>fold(s)
const qFromHash40=()=>{const p=location.hash.split('/');try{return decodeURIComponent(p.slice(1).join('/'))}catch{return ''}}
useMod40.searchView=({main,state})=>{
 const rows=catalogIndex(state.notes||[])
 main.innerHTML=`<h1>Keresés</h1><p>Kérdőívek, skálák, fejezetek, a tudástár és a saját naplód között. Ékezet nélkül is működik.</p>
 <div id="search40"><label>Mit keresel?<input id="q40" type="search" autocomplete="off" placeholder="Például rágódas, alvas, kotodes" value="${esc(qFromHash40())}"></label>
 <p id="count40" role="status"></p><div id="res40"></div>
 <section class="pane"><h2>Fejezetek teljes szövege</h2><p>A fejezetek szövege nem töltődik be előre. Ha ide is keresnél, a gomb betölti őket (egyszer, ezen az eszközön).</p><button type="button" id="deep40">Keresés a fejezetek szövegében is</button><p id="deepst40" role="status"></p><ul id="deepres40" class="list40"></ul></section></div>`
 const box=main.querySelector('#q40'),res=main.querySelector('#res40'),cnt=main.querySelector('#count40'),deep=main.querySelector('#deepres40'),dst=main.querySelector('#deepst40'),btn=main.querySelector('#deep40')
 let deepOn=textIndexReady(),timer
 if(deepOn)btn.hidden=true
 const run=()=>{
  const q=box.value,g=searchCatalog(rows,q)
  const total=KINDS40.reduce((n,k)=>n+g[k].count,0)
  if(!norm40(q).trim()){cnt.textContent='';res.innerHTML='';deep.innerHTML='';dst.textContent=''}
  else{
   cnt.textContent=total?total+' találat':'Nincs találat. Próbálj rövidebb szót vagy kevesebb szót.'
   res.innerHTML=KINDS40.filter(k=>g[k].count).map(k=>`<section class="pane"><h2>${esc(k)} <small>${g[k].count}${g[k].count>g[k].items.length?' · az első '+g[k].items.length:''}</small></h2><ul class="list40">${g[k].items.map(r=>`<li><a href="${esc(r.href)}">${esc(r.title)}</a> <small>${esc(r.sub)}</small></li>`).join('')}</ul></section>`).join('')
   if(deepOn){
    const t=searchText(q,15)
    dst.textContent=t.length?t.length+' fejezet a teljes szövegben':'A teljes szövegben nincs találat.'
    const ws=norm40(q).split(/\s+/).filter(w=>w.length>=2)
    deep.innerHTML=t.map(r=>{const [pre,hit,post]=snippet(r.text,r.at,ws[0].length);return `<li><a href="${href40(r.slug)}/deep/s${r.i}">${esc(label40(r.slug))}</a> <small>${esc(r.h)}</small><p>${esc(pre)}<mark>${esc(hit)}</mark>${esc(post)}</p></li>`}).join('')
   }
  }
  try{history.replaceState(null,'','#search'+(q.trim()?'/'+encodeURIComponent(q.trim()):''))}catch{}
 }
 box.oninput=()=>{clearTimeout(timer);timer=setTimeout(run,120)}
 box.onkeydown=e=>{if(e.key==='Escape'){box.value='';run()}}
 btn.onclick=async()=>{
  btn.disabled=true;dst.textContent='Fejezetek betöltése…'
  try{await ensureTextIndex((n,t)=>{dst.textContent='Fejezetek betöltése: '+n+' / '+t})}catch{dst.textContent='A fejezetek nem töltődtek be. Ellenőrizd a kapcsolatot.';btn.disabled=false;return}
  deepOn=true;btn.hidden=true;run()
 }
 run();box.focus()
}
useMod40.csvMount=({el,rows,C})=>mountCsv(el,rows,C)
