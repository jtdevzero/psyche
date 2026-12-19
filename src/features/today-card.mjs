// 10.99 · „Mai kártya” a kezdőlap tetején: egyetlen javasolt következő lépés. Lusta modul (csak a #today nézet tölti be).
// Nincs új ajánló: a sorrend a meglévő szabályokra épül (chooseStep és stepReasons az analysis.mjs-ből, a 7/14/30 napos útvonal nextDay66-ja,
// a dueReminders újramérési jelzése). Nincs sorozat, pontszám, határidő-nyomás. Ha a legutóbbi eredmény krízisjelzést ad, a kártya nem ad feladatot.
import {esc} from '../core/format.mjs'
import {chooseStep,stepReasons} from '../../analysis.mjs'
import {activeRoute66,ROUTES66,elapsed66,nextDay66} from './use-route.mjs'
import {crisisKindsOfRow} from './crisis.mjs'
const DAY=86400000
// Az utolsó eredmény, vagy 14 napon belüli krízisjelzésű sor (a PHQ-9 / AUDIT / DES-II): ilyenkor nem javaslunk új feladatot.
export function crisisRowFor(history,now=Date.now()){
 const rows=history||[]
 return (rows[0]&&crisisKindsOfRow(rows[0]).length?rows[0]:null)||rows.find(r=>now-r.time<=14*DAY&&crisisKindsOfRow(r).length)||null
}
// ctx: {state,ids,C,started,answered,latest,related,dueKinds,activePractice,practiceDone,today,now}
// Eredmény: {type,k?,title,why,href,label,row?} – egyetlen lépés
export function todayCardModel(ctx){
 const {state,ids,C,started,answered,latest,related,dueKinds=[],activePractice,now=Date.now()}=ctx
 const row=crisisRowFor(state.history,now)
 if(row)return {type:'crisis',row,title:'Ma most nem javaslok új feladatot',why:'A legutóbbi eredményed mellé inkább támogatást ajánlunk: az alábbi blokkban találod, kihez fordulhatsz.',href:'result/'+row.time,label:'Eredmény megnyitása'}
 const goals=(state.goals||[]).filter(g=>!g.done),last=state.history?.[0]
 const step=list=>chooseStep({list,C,goals,favorites:state.favorites||[],started,answered,latest,linked:last&&related?related(last.id):undefined,minutes:0,allow:false})
 const test=(pick,why)=>({type:'test',k:pick.k,rank:pick.rank,title:C[pick.k].title,why,href:(started(pick.k)?'test/':'info/')+pick.k,label:started(pick.k)?'Folytatom':'Megnézem'})
 const all=step(ids).pick
 // 1. félbehagyott kérdőív
 if(all&&all.rank===0)return test(all,stepReasons[0])
 // 2. a futó 7/14/30 napos útvonal mai lépése (szünet alatt nem)
 const act=activeRoute66(state.log||{})
 if(act){
  const [key,x]=act,R=ROUTES66[x.values.length]
  if(!x.meta?.paused){
   const d=nextDay66(x,elapsed66(key,ctx.today,x.values.length,x.meta))
   if(d!=null){const [t,,href,label]=R.days[d];return {type:'route',title:t,why:'A '+R.name+' útvonalad '+(d+1)+'. lépése ('+x.values.filter(Boolean).length+' / '+x.values.length+' kész).',href,label}}
  }
 }
 // 3. a 7 napos önreflexiós program következő napja
 if(activePractice)return {type:'practice',k:activePractice.id,title:C[activePractice.id].title,why:'A 7 napos önreflexiós programod következő napja ('+(activePractice.day+1)+'. nap).',href:'notes/'+activePractice.id+'/day-'+activePractice.day,label:'Megnyitom'}
 // 4. aktív cél vagy kedvenc kérdőív
 if(all&&all.rank<=2)return test(all,stepReasons[all.rank])
 // 5. esedékes újramérés
 if(dueKinds.includes(2)&&last&&C[last.id])return {type:'remeasure',k:last.id,title:C[last.id].title,why:'Az utolsó mérésed óta több mint 30 nap telt el, egy újramérés megmutatja, mi változott.',href:'info/'+last.id,label:'Megnézem'}
 // 6. üres profil: egy szelíd első kérdőív (a WHO-5, ugyanazzal a chooseStep-pel)
 if(!state.history?.length&&ids.includes('who5')){
  const p=step(['who5']).pick
  if(p)return {...test(p,'Öt kérdés, kb. egy perc: kiindulópont, nem diagnózis.'),type:'first',label:'Elkezdem'}
 }
 // 7. kapcsolódó vagy legrövidebb új kérdőív
 if(all)return test(all,all.rank===3?stepReasons[3]:'Rövid, és még nem töltötted ki.')
 return {type:'none',title:'Mára nincs külön javasolt lépés',why:'A kérdőíveket már körbejártad; nézd át a profilodat, vagy válassz magad.',href:'portrait',label:'Profilom megnyitása'}
}
export function todayCardHtml(m,{crisisBlock,crisisKindsOfRow:kinds}={}){
 const crisis=m.type==='crisis'
 return `<section class="pane todayCard" id="todayCard" aria-labelledby="todayCardH" data-card="${esc(m.type)}"><small>MAI KÁRTYA</small>
 <h2 id="todayCardH">${esc(m.title)}</h2><p class="todayWhy">${esc(m.why)}</p>
 ${crisis&&crisisBlock?crisisBlock(kinds(m.row)):''}
 <div class="tools"><a class="${crisis?'todayAlt':'btn'}" id="todayGo" href="#${esc(m.href)}">${esc(m.label)} →</a>${crisis?'':'<a class="todayAlt" href="#center">Mást választok</a>'}</div></section>`
}
