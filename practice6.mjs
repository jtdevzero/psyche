const reflections6=[
 ['Határok','Mikor marad időd magadra?',['Kérés után hagytam magamnak időt dönteni.','Jeleztem, ha egy vállalás nem fért bele.','Egyértelműen megmondtam, miben tudok segíteni.','A pihenésre szánt időmet is figyelembe vettem.'],'A következő kérésre válaszolj egy konkrét időponttal, amikor visszajelzel.'],
 ['Döntések','Mi alapján választasz?',['Megneveztem a számomra fontos szempontokat.','Megkerestem, milyen információ hiányzik.','Meghallgattam egy eltérő véleményt.','Kitűztem egy időpontot a döntéshez.'],'Egy kisebb döntés előtt írd le a két legfontosabb szempontodat.'],
 ['Visszajelzés','Hogyan fogadod mások észrevételeit?',['Konkrét példát kértem egy általános megjegyzéshez.','Visszakérdeztem, jól értettem-e a másikat.','Elkülönítettem a történteket a feltételezéseimtől.','Megneveztem egy dolgot, amit legközelebb kipróbálok.'],'Kérj egy példát arra is, amit érdemes ugyanígy folytatnod.'],
 ['Figyelmi szokások','Mi segít elmélyülni?',['Kijelöltem egyetlen feladatot a kezdéshez.','Félretettem a zavaró értesítéseket.','Megszakítás után feljegyeztem, hol tartottam.','Szünetet tartottam két eltérő feladat között.'],'Próbálj ki tíz perc zavartalan munkát, majd jegyezd fel, mi segített.']
]
const prompts6=[
 'Idézz fel egy konkrét helyzetet. Hol voltál, és mi történt?',
 'Melyik részletet vetted észre először? Mit vettél észre később?',
 'Fejezd be a mondatot. Akkor arra lett volna szükségem, hogy…',
 'Milyen más magyarázat lehet a történtekre?',
 'Mit kérnél egy hozzád közel álló embertől?',
 'Válassz egy lépést, amely öt perc alatt megtehető. Mi történt, amikor kipróbáltad?',
 'Mit ismételnél meg a következő héten, és mit hagynál el?'
]
export function practice6({main,state,view,id,groups,C,save,esc,stamp,latest,route}){
 const find=s=>main.querySelector(s)
 const idx=groups[+id]&&Number.isInteger(+id)?+id:0
 const [name,question,keys,reflection]=groups[idx]
 const action=(path,text)=>'<a class="readChip" href="#'+esc(path)+'">'+esc(text)+'</a>'
 const add=text=>{state.notes.unshift({time:Date.now(),id:null,text});save()}
 const head='<div class="tabs50">'+action('portrait','Térkép')+action('plan6/'+idx,'Útvonal')+action('reflect6','Önreflexió')+action('journal6','Időrendi napló')+'</div>'
 if(view==='journal6'){
  const rows=[...state.history.map(r=>({time:r.time,title:C[r.id].title,body:r.h,path:'result/'+r.time,type:'Mérés'})),...state.notes.map(n=>({time:n.time,title:n.id?C[n.id].n:'Saját jegyzet',body:n.text,path:'timeline',type:'Napló'})),...state.goals.map(g=>({time:g.time,title:C[g.id].n,body:g.text,path:'profile/'+g.id,type:'Cél'}))].sort((a,b)=>b.time-a.time)
  main.innerHTML=head+'<section class="pane"><h1>Időrendi napló</h1><input type="search" id="search6" aria-label="Keresés az idővonalon" placeholder="Keresés"><div id="events6"></div></section>'
  const show=()=>{find('#events6').innerHTML=rows.filter(x=>[x.title,x.body,x.type].join(' ').toLowerCase().includes(find('#search6').value.toLowerCase())).map(x=>'<article class="event6"><small>'+x.type+' · '+esc(stamp(x.time))+'</small><h3>'+esc(x.title)+'</h3><p class="note">'+esc(x.body)+'</p>'+action(x.path,'Megnyitás')+'</article>').join('')||'<p>Nincs megjeleníthető bejegyzés.</p>'}
  find('#search6').oninput=show;show();return
 }
 if(view==='reflect6'){
  const current=reflections6[+id]||reflections6[0],choices=['Nem volt ilyen helyzet','Egyszer sem','Néha','Gyakran']
  main.innerHTML=head+'<section class="pane"><small>SAJÁT ÖNREFLEXIÓ · 4 RÖVID KÉRDŐÍV</small><h1>'+current[1]+'</h1><p>Gondolj az elmúlt hétre. Ezek a saját készítésű kérdéssorok naplózáshoz készültek, nincs pontszám vagy szakmai besorolás.</p><div class="tabs50">'+reflections6.map(([t],i)=>action('reflect6/'+i,t)).join('')+'</div><form id="reflectForm6">'+current[2].map((t,i)=>'<fieldset class="scene43"><legend>'+t+'</legend>'+choices.map((l,j)=>'<label class="choice6"><input required type="radio" name="r'+i+'" value="'+j+'"> '+l+'</label>').join('')+'</fieldset>').join('')+'<button class="btn">Áttekintés</button></form><div id="reflection6"></div></section>'
  const form=find('#reflectForm6')
  form.onchange=()=>find('#reflection6').replaceChildren()
  form.onsubmit=e=>{
   e.preventDefault()
   const fd=new FormData(form),lines=current[2].map((t,i)=>t+' · '+choices[+fd.get('r'+i)])
   const out=find('#reflection6')
   out.innerHTML='<h2>A heted</h2>'+lines.map(x=>'<p>'+esc(x)+'</p>').join('')+'<article class="scene43">'+current[3]+'</article><button id="keep6">Válaszok mentése a naplóba</button>'
   find('#keep6').onclick=()=>{add(current[0]+'\n'+lines.join('\n')+'\n'+current[3]);location.hash='journal6'}
   out.scrollIntoView({block:'start'})
  };return
 }
 const length=Number(location.hash.split('/')[2]),days=[30,60,90].includes(length)?length:30
 const prefix='Útvonal · '+name+' · '+days+' nap · '
 const done=new Set(state.notes.filter(n=>n.text.startsWith(prefix)).map(n=>Number(n.text.slice(prefix.length).split('.')[0])))
 const next=Array.from({length:days},(_,i)=>i+1).find(n=>!done.has(n))
 const k=keys.filter(k=>!latest(k)).sort((x,y)=>C[x].min-C[y].min)[0]||keys[0]
 const phase=next<=days/3?'Megfigyelés':next<=2*days/3?'Kísérletezés':'Visszatekintés'
 const topic=keys[Math.floor(((next||1)-1)/7)%keys.length]
 const prompt=next%7===0?reflection:prompts6[(next-1)%7]
 main.innerHTML=head+'<section class="pane"><small>SAJÁT TEMPÓBAN · EGY BEJEGYZÉS EGY LÉPÉS</small><h1>'+esc(name)+'</h1><p>'+esc(question)+'</p><select aria-label="Téma" id="area6">'+groups.map(([n],i)=>'<option value="'+i+'" '+(idx===i?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select><div class="tabs50">'+[30,60,90].map(n=>action('plan6/'+idx+'/'+n,n+' nap')).join('')+'</div><h2>'+done.size+' / '+days+' nap</h2><progress max="'+days+'" value="'+done.size+'"></progress>'+
 (next?'<form class="scene43" id="step6"><small>'+phase+' · '+next+'. nap</small><h3>'+esc(C[topic].title)+'</h3><label>'+esc(prompt)+'<textarea required rows="4" maxlength="2500"></textarea></label><button class="btn">Naplózás és továbblépés</button></form>':'<h2>Végigértél az útvonalon.</h2>')+
 '<h3>Kapcsolódó kérdőív</h3>'+action(latest(k)?'result/'+latest(k).time:'info/'+k,C[k].title)+'<p>'+action('journal6','Naplóbejegyzések')+'</p></section>'
 find('#area6').onchange=e=>location.hash='plan6/'+e.target.value+'/'+days
 if(next)find('#step6').onsubmit=e=>{e.preventDefault();const body=find('#step6 textarea').value.trim();if(body){add(prefix+next+'. nap · '+C[topic].n+'\n'+prompt+'\n'+body);route()}}
}
