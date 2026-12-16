// 10.52 · PWA-frissítésértesítő. Lusta modul: az app.mjs a service worker regisztrálása után tölti be.
/* global sessionStorage */
// Ha új service worker vár (waiting), egy szelíd, elhallgattatható sáv jelenik meg „Újratöltés” gombbal.
// Magától soha nem tölt újra (kitöltés közben adat veszhetne el): a skipWaiting csak a gomb után fut le a service workerben.
// A „később” elhallgatás csak az adott munkamenetre szól (sessionStorage), és nem része a mentésnek.
const MUTE='psyche-update-muted'
const muted=()=>{try{return sessionStorage.getItem(MUTE)==='1'}catch{return false}}
const mute=()=>{try{sessionStorage.setItem(MUTE,'1')}catch{}}
export function showUpdateBar(worker,{doc=document,reload=()=>location.reload(),sw=navigator.serviceWorker}={}){
 if(!worker||muted()||doc.getElementById('updateBar'))return null
 const bar=doc.createElement('div')
 bar.id='updateBar';bar.className='update52';bar.setAttribute('role','status')
 const text=doc.createElement('span');text.textContent='Új verzió elérhető. Mentsd el, amin éppen dolgozol, és csak utána töltsd újra.'
 const go=doc.createElement('button');go.type='button';go.className='btn';go.textContent='Újratöltés'
 const later=doc.createElement('button');later.type='button';later.textContent='Később'
 bar.append(text,go,later)
 later.onclick=()=>{mute();bar.remove()}
 go.onclick=()=>{
  go.disabled=true
  let done=false
  const finish=()=>{if(!done){done=true;reload()}}
  // az új service worker átveszi az irányítást, ekkor (és csak a gomb után) töltődik újra az oldal
  sw?.addEventListener('controllerchange',finish,{once:true})
  worker.postMessage({type:'SKIP_WAITING'})
 }
 doc.body.append(bar)
 return bar
}
// Figyeli a regisztrációt: már váró worker, vagy később települő új változat. Az első telepítésnél (nincs controller) nem szól.
export function watchUpdates(reg,{sw=navigator.serviceWorker,doc=document,reload}={}){
 if(!reg||!sw)return
 const opts={doc,reload,sw}
 const fresh=()=>{if(sw.controller&&reg.waiting)showUpdateBar(reg.waiting,opts)}
 fresh()
 reg.addEventListener('updatefound',()=>{
  const w=reg.installing
  w?.addEventListener('statechange',()=>{if(w.state==='installed')fresh()})
 })
 // hosszan nyitva tartott oldalnál időnként rákérdez az új változatra (csak a saját forrásra, nincs külső hívás)
 doc.addEventListener('visibilitychange',()=>{if(doc.visibilityState==='visible')reg.update().catch(()=>{})})
}
