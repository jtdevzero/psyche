// 10.52 · PWA-frissítésértesítő. Lusta modul: az app.mjs a service worker regisztrálása után tölti be.
/* global sessionStorage */
// Ha új service worker vár (waiting), egy szelíd, elhallgattatható sáv jelenik meg „Újratöltés” gombbal.
// Magától soha nem tölt újra (kitöltés közben adat veszhetne el): a skipWaiting csak a gomb után fut le a service workerben.
// 11.00 · a watchUpdates idempotens (regisztrációnként egyszer köt figyelőt); ha a Újratöltés után nem jön átvétel, a gomb újra működik és magyarázat jelenik meg; ha másik lap váltott új service workerre, ez a lap (régi JS-sel) szól.
// A „később” elhallgatás csak az adott munkamenetre szól (sessionStorage), és nem része a mentésnek.
const MUTE='psyche-update-muted'
const muted=()=>{try{return sessionStorage.getItem(MUTE)==='1'}catch{return false}}
const mute=()=>{try{sessionStorage.setItem(MUTE,'1')}catch{}}
const SWAP_TIMEOUT=8000
let selfSwap=false // ezen a lapon a gomb indította az átvételt: ilyenkor nem kell külön „másik lapon frissült” sáv
export function showUpdateBar(worker,{doc=document,reload=()=>location.reload(),sw=navigator.serviceWorker,timeout=SWAP_TIMEOUT}={}){
 if(!worker||muted()||doc.getElementById('updateBar'))return null
 const bar=doc.createElement('div')
 bar.id='updateBar';bar.className='update52';bar.setAttribute('role','status')
 const text=doc.createElement('span');text.textContent='Új verzió elérhető. Mentsd el, amin éppen dolgozol, és csak utána töltsd újra.'
 const go=doc.createElement('button');go.type='button';go.className='btn';go.textContent='Újratöltés'
 const later=doc.createElement('button');later.type='button';later.textContent='Később'
 bar.append(text,go,later)
 later.onclick=()=>{mute();bar.remove()}
 go.onclick=()=>{
  go.disabled=true;selfSwap=true
  let done=false
  const finish=()=>{if(!done){done=true;clearTimeout(timer);reload()}}
  // ha az átvétel nem jön (pl. másik lap tartja a régi változatot, vagy lassú a hálózat), a gomb újra használható, és megmondjuk, mit tegyen a felhasználó
  const timer=setTimeout(()=>{if(done||!bar.isConnected)return;selfSwap=false;go.disabled=false;text.textContent='A frissítés nem fejeződött be. Ha az Újratöltés nem működik, zárd be a többi PSYCHE-lapot, vagy töltsd újra kézzel.'},timeout)
  // az új service worker átveszi az irányítást, ekkor (és csak a gomb után) töltődik újra az oldal
  sw?.addEventListener('controllerchange',finish,{once:true})
  worker.postMessage({type:'SKIP_WAITING'})
 }
 doc.body.append(bar)
 return bar
}
// Másik lap váltott új service workerre: ez a lap még a régi JS-t futtatja az új gyorsítótárral. Nem töltünk újra magától (adatvesztés), de szólunk.
export function showStaleBar({doc=document,reload=()=>location.reload()}={}){
 if(doc.getElementById('updateBar'))return null
 const bar=doc.createElement('div')
 bar.id='updateBar';bar.className='update52';bar.setAttribute('role','status')
 const text=doc.createElement('span');text.textContent='Másik lapon új verzióra frissült az alkalmazás. Mentsd el, amin éppen dolgozol, és töltsd újra ezt a lapot.'
 const go=doc.createElement('button');go.type='button';go.className='btn';go.textContent='Újratöltés';go.onclick=()=>reload()
 bar.append(text,go);doc.body.append(bar)
 return bar
}
// Figyeli a regisztrációt: már váró worker, vagy később települő új változat. Az első telepítésnél (nincs controller) nem szól.
// Idempotens: ugyanarra a regisztrációra többszöri hívás nem ad újabb figyelőt, csak újra megnézi a váró workert.
const watched=new WeakMap()
export function watchUpdates(reg,{sw=navigator.serviceWorker,doc=document,reload}={}){
 if(!reg||!sw)return
 const prev=watched.get(reg);if(prev){prev();return}
 const hadController=!!sw.controller
 const opts={doc,reload,sw}
 const fresh=()=>{if(sw.controller&&reg.waiting)showUpdateBar(reg.waiting,opts)}
 watched.set(reg,fresh)
 const track=w=>w?.addEventListener('statechange',()=>{if(w.state==='installed')fresh()})
 fresh();track(reg.installing)
 reg.addEventListener('updatefound',()=>track(reg.installing))
 // hosszan nyitva tartott oldalnál időnként rákérdez az új változatra (csak a saját forrásra, nincs külső hívás)
 doc.addEventListener('visibilitychange',()=>{if(doc.visibilityState==='visible')reg.update().catch(()=>{})})
 sw.addEventListener?.('controllerchange',()=>{if(hadController&&!selfSwap)showStaleBar({doc,reload})})
}
