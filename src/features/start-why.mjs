// 10.38 · „Hol kezdjem” útvonalak (#start) és a „Miért ezt ajánljuk?” magyarázat (#why).
// Az útvonalak a meglévő katalógust (C), a kitöltési állapotot és az analysis.mjs szabályait használják újra.
// A magyarázat csak a ténylegesen futó szabályokból készül: chooseStep (stepReasons, optionalTests) és rankScales.
// Nem diagnosztizál; a pontszámok az útvonal sorrendjét nem befolyásolják. Minden megjelenő szöveg escape-elve.
import {chooseStep,optionalTests,stepReasons} from '../../analysis.mjs'
import {crisisKindsOfRow,crisisBlock} from './crisis.mjs'
import {rankScales} from './result-extras.mjs'
const e10s=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// Célhoz kötött útvonalak: [kérdőív, indoklás]. Szűrő- és érzékeny kérdőív (optionalTests) nem szerepelhet bennük.
export const START_ROUTES=[
 {id:'uj',title:'Új vagyok, mit töltsek ki először?',intro:'Három rövid mérés: egy gyors állapotkép, a stressz és a személyiség fő dimenziói. Ezekből indulhat a többi.',steps:[
  ['who5','Öt kérdés, egy perc: gyors kép arról, hogyan telt az elmúlt két hét.'],
  ['pss','Megmutatja, mennyire érzed terhelőnek az utóbbi időszakot, ezt a többi eredménynél is érdemes szem előtt tartani.'],
  ['bf','A hosszabb mérés: az öt fő személyiségdimenzió ad keretet a későbbi eredményekhez.']]},
 {id:'parkapcsolat',title:'Párkapcsolati minta érdekel',intro:'Kötődés, szeretetnyelv és bocsánatkérés: három nézőpont arra, hogyan kapcsolódsz közeli emberekhez.',steps:[
  ['ecr','A kötődési szorongás és elkerülés két tengelyén mutatja a közelséghez fűződő jellemző viszonyt.'],
  ['love','Azt nézi, milyen gesztusokból érzed leginkább, hogy fontos vagy; párban is jól összevethető.'],
  ['apo','A konfliktus utáni helyreállítás módjait mutatja, ezért az előző kettő után ad további támpontot.']]},
 {id:'stressz',title:'Stressz és kimerültség',intro:'A terhelés, a kiégés, a megküzdőerő és az alvás együtt ad képet arról, mi fogyasztja és mi tölti az energiádat.',steps:[
  ['pss','Az észlelt stressz szintje: ebből látszik, mennyire érzed kontrollálhatatlannak a hétköznapokat.'],
  ['cbi','A kimerültség személyes, munkához és ügyfelekhez kötődő oldalát különíti el.'],
  ['brs','A rugalmas talpra állás képességét méri, ami ellensúlya lehet az előző két eredménynek.'],
  ['sci','Az alvás a stressz egyik gyakori kísérője, ezért érdemes külön megnézni.']]},
 {id:'onkritika',title:'Önkritika és önértékelés',intro:'Hogyan szólsz magadhoz, mennyire becsülöd magad, és mennyire félsz mások ítéletétől.',steps:[
  ['scs','Az önmagaddal szembeni hang: kedvesség, kritika és közös emberi tapasztalat.'],
  ['rses','Az általános önértékelés rövid, sokat használt mérőeszköze, így egy pillanatnyi képet ad.'],
  ['bfne','Az ítélettől való félelem megmutathatja, mennyi önkritika jön a mások várt véleményéből.']]}
]
export const routeMinutes=(route,C)=>route.steps.reduce((n,[k])=>n+C[k].min,0)
// Egy útvonal állapota: állomásonként kész / folyamatban / következő; a következő az első nem kész állomás.
export function routeStatus(route,{C,latest,started,answered}){
 const steps=route.steps.map(([k,why])=>({k,why,min:C[k].min,done:!!latest(k)&&!started(k),started:!!started(k),answered:started(k)?answered(k):0}))
 const todo=steps.filter(s=>!s.done)
 const next=todo.find(s=>s.started)||todo[0]||null
 return {steps,next,done:steps.length-todo.length,remaining:todo.reduce((n,s)=>n+s.min,0)}
}
// Legutóbbi mérésenként a krízisjelzések: ha van, az oldal tetején a támogatási blokk áll, és az útvonalak javaslata háttérbe kerül.
export function crisisKindsOfHistory(history){
 const seen=new Set(),kinds=[]
 for(const row of history){if(seen.has(row.id))continue;seen.add(row.id);kinds.push(...crisisKindsOfRow(row))}
 return [...new Set(kinds)]
}
const stepLink=(s,latest)=>s.started?'#test/'+s.k:s.done?'#result/'+latest(s.k).time:'#info/'+s.k
export function startView({state,C,latest,started,answered}){
 const kinds=crisisKindsOfHistory(state.history),deps={C,latest,started,answered}
 return `<section class="pane start10s"><span class="tag">HOL KEZDJEM</span><h1>Rövid útvonalak</h1>
 <p>Válassz egy célt: megmutatjuk a kérdőívek sorrendjét, az időigényt és azt is, miért ebben a sorrendben. Az útvonal nem diagnózis, és a pontszámaid nem módosítják a sorrendet.</p>
 ${crisisBlock(kinds)}
 ${START_ROUTES.map(route=>{
  const st=routeStatus(route,deps)
  return `<section class="pane sp" id="route-${route.id}"><div class="row"><h2>${e10s(route.title)}</h2><span class="tag">${st.done} / ${st.steps.length} kész</span></div>
  <p>${e10s(route.intro)}</p><p><small>${st.remaining?'Hátralévő idő · kb. '+st.remaining+' perc':'Az útvonal minden tesztjét kitöltötted.'} · összesen kb. ${routeMinutes(route,C)} perc</small></p>
  <ol class="route10s">${st.steps.map(s=>`<li><a href="${stepLink(s,latest)}"><b>${e10s(C[s.k].title)}</b></a> <small>kb. ${s.min} perc${s.started?' · folyamatban '+s.answered+' / '+C[s.k].count:s.done?' · kész':''}</small><br><span>${e10s(s.why)}</span></li>`).join('')}</ol>
  ${st.next?`<a class="btn" href="${stepLink(st.next,latest)}">${st.next.started?'Folytatás':'Kezdés'} · ${e10s(C[st.next.k].title)} →</a>`:`<a class="btn" href="#portrait">Saját térkép megnyitása →</a>`}</section>`
 }).join('')}
 <p><a class="tag" href="#center">Mi fér bele ma? →</a> <a class="tag" href="#paths">Olvasási utak →</a> <a class="tag" href="#why">Miért ezt ajánljuk? →</a> <a class="tag" href="#route">14 napos útvonal →</a></p></section>`
}
// A témánkénti következő lépés magyarázata: ugyanaz a chooseStep fut, mint a #center nézetben, a rangot mondatba fordítva.
export function explainSteps({list,C,state,latest,started,answered,related=()=>null,allow=false,minutes=0}){
 const goals=state.goals.filter(g=>!g.done),row=state.history.find(x=>list.includes(x.id))
 const {choices,pick}=chooseStep({list,C,goals,favorites:state.favorites,started,answered,latest,linked:row&&related(row.id),minutes,allow})
 return {pick:pick?.k||null,hidden:allow?[]:list.filter(k=>optionalTests.includes(k)&&(started(k)||!latest(k))),
  steps:choices.map(c=>({k:c.k,time:c.time,rank:c.rank,reason:stepReasons[c.rank]})),lastRow:row||null}
}
// A legutóbbi mérés gyakorlatajánlójának magyarázata: a skálák kitöltöttség szerinti sorrendje, a fejezet meglétével.
export function explainExercise(r,hasChapter){
 if(!r)return {kind:'none',rows:[]}
 if(r.safety||crisisKindsOfRow(r).length)return {kind:'safety',rows:[]}
 const rows=rankScales(r).slice(0,3).map(s=>({...s,pct:Math.round(s.p*100),chapter:!!hasChapter(r.id+'.'+s.key)}))
 return {kind:'scales',rows}
}
export const RULE_LIST=[
 ...stepReasons.map((t,i)=>({n:i+1,text:t})),
]
export function whyView({state,C,clusters,index,latest,started,answered,hasChapter,related}){
 const i=Math.max(0,Math.min(clusters.length-1,Number.isInteger(index)?index:0))
 const [title,question,list]=clusters[i]
 const ex=explainSteps({list,C,state,latest,started,answered,related})
 const r=state.history.find(x=>!x.safety&&!crisisKindsOfRow(x).length)||state.history[0]
 const xe=explainExercise(r,hasChapter)
 const kinds=crisisKindsOfHistory(state.history)
 return `<section class="pane why10s"><span class="tag">MIÉRT EZT AJÁNLJUK?</span><h1>Az ajánlások szabályai</h1>
 <p>Itt azt látod, mit tett az oldal a saját adataiddal. Csak a ténylegesen futó szabályok szerepelnek, és a pontszámaid nem befolyásolják a következő teszt sorrendjét.</p>
 ${crisisBlock(kinds)}
 <section class="pane sp"><h2>Következő lépés a témában</h2>
 <nav aria-label="Téma">${clusters.map(([n],j)=>`<a class="tag" href="#why/${j}"${j===i?' aria-current="page"':''}>${e10s(n)}</a>`).join(' ')}</nav>
 <p><b>${e10s(title)}</b> · ${e10s(question)}</p>
 ${ex.steps.length?`<ol class="why10s-steps">${ex.steps.map(s=>`<li${s.k===ex.pick?' data-pick="1"':''}><b>${e10s(C[s.k].title)}</b> · kb. ${s.time} perc<br><span>${s.k===ex.pick?'<b>Ajánlott most.</b> ':''}${e10s(s.reason)}</span></li>`).join('')}</ol>`:'<p>Ebben a témában nincs további, még nem kitöltött kérdőív.</p>'}
 ${ex.hidden.length?`<p><small>A szűrők és érzékeny kérdőívek (${ex.hidden.map(k=>e10s(C[k].n)).join(', ')}) csak akkor kerülnek az ajánlásba, ha a #center nézetben külön engedélyezed.</small></p>`:''}
 <a class="tag" href="#center/${i}">Megnyitás a „Mi fér bele ma?” nézetben →</a></section>
 <section class="pane sp"><h2>Gyakorlat a legutóbbi méréshez</h2>
 ${xe.kind==='none'?'<p>Még nincs mérésed, ezért gyakorlatot sem ajánlunk.</p>':xe.kind==='safety'?'<p>A legutóbbi eredménynél támogatást ajánlunk gyakorlat helyett.</p>':`<p>${e10s(C[r.id].title)}: a skálák a tartományuk kitöltöttsége szerint kerülnek sorba. A rendszer a legmagasabb arányú skálánál keres gyakorlatot, és ha ahhoz nincs, a következőre lép.</p>
 <ol class="why10s-scales">${xe.rows.map((s,j)=>`<li><b>${e10s(s.label)}</b> · a tartomány ${s.pct}%-án · ${s.chapter?'van hozzá fejezet':'még nincs hozzá fejezet'}${j===0?' · ezzel kezdjük':''}</li>`).join('')}</ol>`}
 <p><small>Ha ugyanazt a kérdőívet többször töltötted ki, a korábbi mérések száma szerint a fejezet következő gyakorlata jön.</small></p></section>
 <details class="pane sp"><summary>A szabályok teljes listája</summary>
 <p>A következő lépés rangsora, felülről lefelé:</p><ol>${RULE_LIST.map(x=>`<li>${e10s(x.text)}</li>`).join('')}</ol>
 <p>Azonos rangnál a kevesebb hátralévő idő áll előbb. Ha időkeretet adsz meg, az ennél hosszabb tesztek kimaradnak.</p></details>
 <p><a class="tag" href="#start">Hol kezdjem? →</a> <a class="tag" href="#center">Mi fér bele ma? →</a></p></section>`
}
// Az útválasztó belépési pontja (lustán töltődik); az eredményt csak akkor írja ki, ha közben nem váltottál nézetet.
export function renderStartWhy({view,id,hash,main,...deps}){
 if(location.hash!==hash)return
 main.innerHTML=view==='start'?startView(deps):whyView({...deps,index:Number(id)||0})
}
