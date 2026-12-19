// Terapeutamód nézetei (docs/MASTER-PROMPT.md, 10/B pont). A saját profil állapotához nem nyúl:
// a saját `state`-et nem kapja meg, és semmit nem ír a saját tárolóba.
/* global File, prompt */
import {thEmpty,thSealVault,thOpenVault,thAddClient,thAddSession,thAssign,thUnassign,thRecordResult,thDeleteClient,thSortedClients,thSeries,thExportClient,thImportClient,thIdleLock,thOpenStore,thIssueTask,thRevokeTask,thImportReturn,thMergeVaults,TH_MIN_PASSWORD,TH_MAX_BYTES} from '../core/therapist.mjs'
import {thReportHtml} from './therapist-report.mjs'
import {dlg} from '../core/i18n.mjs'
const thS={vault:null,password:'',store:null,idle:null,sealed:undefined,busy:false,rev:0,base:'',conflict:false,stale:false,main:null,redo:null}
const thEsc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const thDay=t=>{const d=new Date(t);if(Number.isNaN(d.getTime()))return '–';d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)} // helyi nap, nem UTC
// A memóriából törlünk mindent, ami az egész tároló nyílt szövegét tartaná (a `base` a teljes tároló JSON-ja).
const thWipeMem=()=>{thS.vault=null;thS.password='';thS.base='';thS.redo=null}
// Importfájl beolvasása: ugyanaz az 50 MB-os korlát, mint a saját profil importjánál; a beolvasás előtt ellenőrizzük a méretet.
async function thReadJson(input){
 const f=input.files?.[0]
 if(!f)throw new Error('Nincs kiválasztott fájl.')
 if(f.size>TH_MAX_BYTES)throw new Error('A fájl meghaladja az 50 MB-os importkorlátot.')
 return JSON.parse(await f.text())
}
const THQ=s=>document.querySelector(s)

export const thIsOpen=()=>!!thS.vault
// Tesztfogó: csak azt mondja meg, marad-e nyílt szöveg a memóriában (tartalmat nem ad vissza).
export const thMemProbe=()=>({vault:!!thS.vault,password:thS.password.length,base:thS.base.length,redo:!!thS.redo})
export function thLock(reason){
 thS.idle?.stop();thS.idle=null
 thWipeMem();thS.conflict=false;thS.stale=false;thS.sealed=undefined
 THQ('#thBadge')?.remove()
 document.body.classList.remove('thPrinting')
 if(location.hash.startsWith('#therapist')){document.body.classList.add('thDark');thS.onRender?.(reason||'Zárolva.')}
}
// Mentés optimista verzióval: ha a tárolóban másik lap mentett közben, nem írunk felül (ThConflict), hanem az ütközési nézet jelenik meg.
// Igaz, ha a mentés megtörtént; hamis, ha ütközés miatt leállt (a helyi változás a memóriában marad, amíg a felhasználó dönt).
async function thPersist(){
 if(thS.conflict){thConflictView();return false}
 const sealed=await thSealVault(thS.vault,thS.password)
 try{thS.rev=await thS.store.save(sealed,thS.rev)}
 catch(err){if(err?.name==='ThConflict'){thS.conflict=true;thConflictView();return false}throw err}
 thS.sealed=sealed;thS.base=JSON.stringify(thS.vault);thS.stale=false
 return true
}
function thConflictView(msg=''){
 const main=thS.main;if(!main)return
 document.body.classList.add('thDark')
 thShell(main,`<h1>Másik lapon módosult az adat</h1><section class="taskBox" role="alert"><p>A terapeutamód tárolóját közben egy másik böngészőlapon is módosították. Hogy ne vesszen el semmi, <strong>a mentés leállt</strong>, és semmit nem írtunk felül. Válassz, hogyan folytatod:</p>
<ul><li><strong>Összefésülés</strong>: a két lap módosítása egyesül. Az új ügyfelek, ülések és eredmények mindkét oldalról megmaradnak. Amit az egyik lapon végleg töröltek, az törölt marad.</li><li><strong>Újratöltés</strong>: a másik lap mentett állapotát tölti be. Ezen a lapon a még nem mentett módosításaid <strong>elvesznek</strong>.</li></ul>
<p><button class="btn" id="thMerge">Összefésülés</button> <button class="tag" id="thReload">Újratöltés (a nem mentett módosításom elvész)</button></p><p role="status" id="thMsg">${thEsc(msg)}</p></section>`,true)
 THQ('#thMerge').onclick=()=>thResolve('merge')
 THQ('#thReload').onclick=()=>thResolve('reload')
 THQ('#thMerge').focus()
}
async function thResolve(how){
 const btns=document.querySelectorAll('#thMerge,#thReload');btns.forEach(b=>{b.disabled=true})
 try{
  const r=await thS.store.read()
  let remote
  try{remote=await thOpenVault(r.sealed,thS.password)}
  catch{
   // a másik lap más jelszóval zárta le: csak a jelszavas feloldás marad
   thWipeMem();thS.sealed=r.sealed||null;thS.rev=r.rev;thS.conflict=false;thS.stale=false;thS.idle?.stop();thS.idle=null
   thS.onRender?.('A másik lap más jelszóval mentette a tárolót. Oldd fel azzal, a nem mentett módosításod nem került át.');return
  }
  let note='Újratöltve a másik lap mentett állapota.'
  if(how==='merge'){
   const m=thMergeVaults(thS.base?JSON.parse(thS.base):null,thS.vault,remote)
   thS.vault=m.vault;thS.rev=r.rev
   note='Összefésülve, mindkét lap módosítása megmaradt.'+(m.notes.length?' Ütköző kód átnevezve: '+m.notes.join(', ')+'.':'')
   thS.conflict=false
   if(!(await thPersist()))return
  }else{thS.vault=remote;thS.rev=r.rev;thS.sealed=r.sealed;thS.base=JSON.stringify(remote);thS.conflict=false;thS.stale=false}
  thS.idle?.touch();thS.redo?.().then(()=>{const p=THQ('#thMsg');if(p)p.textContent=note})
 }catch(err){btns.forEach(b=>{b.disabled=false});const p=THQ('#thMsg');if(p)p.textContent='Nem sikerült: '+err.message}
}
// Másik lap mentett: zárolt lapon a következő megnyitáskor újra olvasunk, feloldott lapon jelzés és kézi frissítés (a helyi nézetet nem írjuk át váratlanul).
function thRemoteChanged(rev){
 if(rev<=thS.rev)return
 if(!thS.vault){thS.sealed=undefined;return}
 if(thS.conflict)return
 thS.stale=true
 if(THQ('#thPane')&&!THQ('#thStale'))THQ('#thPane').insertAdjacentHTML('afterbegin',thStaleHtml());thBindStale()
}
const thStaleHtml=()=>'<p role="status" id="thStale" class="tag">Másik lapon módosult a terapeutamód adata. <button class="btn" id="thRefresh">Frissítés</button></p>'
function thBindStale(){
 const b=THQ('#thRefresh');if(!b)return
 b.onclick=async()=>{
  if(JSON.stringify(thS.vault)!==thS.base){thS.conflict=true;thConflictView();return}
  try{
   const r=await thS.store.read();thS.vault=await thOpenVault(r.sealed,thS.password);thS.rev=r.rev;thS.sealed=r.sealed;thS.base=JSON.stringify(thS.vault);thS.stale=false
   thS.redo?.()
  }catch(err){b.textContent='Nem sikerült: '+err.message}
 }
}
function thStartIdle(){
 thS.idle?.stop()
 thS.idle=thIdleLock(thS.vault.settings.idleMin,()=>thLock('Inaktivitás miatt zárolva.'))
 if(!thS.bound){thS.bound=true;for(const ev of ['pointerdown','keydown','scroll'])addEventListener(ev,thTouch,{passive:true})}
}
function thTouch(){thS.idle?.touch()}
function thBadge(client){
 let b=THQ('#thBadge')
 if(!b){b=document.createElement('span');b.id='thBadge';b.className='tag';b.setAttribute('role','status');THQ('header')?.append(b)}
 b.textContent='Terapeutamód'+(client?' · '+client.code:'')
}

const THNOTICE=`<section class="taskBox"><h3>Mielőtt bekapcsolod</h3>
<p>A terapeutamód más emberek egészségügyi jellegű adatait kezeli. Ilyenkor te lehetsz az adatkezelő: az ügyfél tájékoztatása és hozzájárulása a te felelősséged. A PSYCHE nem tanúsított egészségügyi szoftver, és ez a szöveg nem jogi állásfoglalás. Kérj tanácsot a szakmai kamarádtól vagy jogásztól, ha bizonytalan vagy.</p>
<ul><li>Az adatok csak ezen az eszközön, külön titkosított tárolóban vannak. Nincs felhő, szinkron vagy e-mail küldés.</li><li>A tároló jelszava nélkül az adat nem olvasható. <strong>A jelszót nem tudjuk visszaállítani.</strong></li><li>Teljes név, elérhetőség és születési dátum nem tárolható: csak kód és álnév.</li><li>A törlés végleges.</li></ul></section>`

export function thShell(main,html,noBanner){main.innerHTML='<section class="pane" id="thPane">'+(thS.stale&&!noBanner?thStaleHtml():'')+html+'</section>';thBindStale()}

export async function therapistView({main,parts,tests,ensureTest,C,crisisKinds,crisisBlock,notice=()=>{}}){
 thS.main=main
 if(!thS.store){thS.store=thOpenStore();thS.store.onChange(thRemoteChanged)}
 thS.onRender=msg=>therapistView({main,parts:['therapist'],tests,ensureTest,C,crisisKinds,crisisBlock,notice}).then(()=>{if(msg){const p=THQ('#thMsg');if(p)p.textContent=msg}})
 if(thS.sealed===undefined){const r=await thS.store.read();thS.sealed=r.sealed||null;thS.rev=r.rev}
 if(!thS.vault)return thGate(main,thS.sealed,()=>therapistView({main,parts,tests,ensureTest,C,crisisKinds,crisisBlock,notice}))
 if(thS.conflict)return thConflictView()
 document.body.classList.remove('thDark')
 const [,sub,id,act,extra]=parts
 const client=sub==='c'&&Object.hasOwn(thS.vault.clients,id)?thS.vault.clients[id]:null
 thBadge(client)
 const redo=()=>therapistView({main,parts,tests,ensureTest,C,crisisKinds,crisisBlock,notice})
 thS.redo=redo
 const go=h=>{location.hash=h}
 if(sub==='c'&&!client)return go('#therapist')
 if(client&&act==='fill'&&extra)return thFill(main,client,extra,{tests,ensureTest,C,crisisKinds,persist:thPersist,go})
 if(client)return thClientView(main,client,{tests,C,crisisKinds,crisisBlock,redo,go})
 return thList(main,{redo,go,C})
}

function thGate(main,sealed,redo){
 document.body.classList.add('thDark')
 if(!sealed){
  thShell(main,`<h1>Terapeutamód</h1>${THNOTICE}<form id="thSetup"><label>Új jelszó (legalább ${TH_MIN_PASSWORD} karakter)<input id="thPw" type="password" autocomplete="new-password" minlength="${TH_MIN_PASSWORD}" required></label><label>Jelszó újra<input id="thPw2" type="password" autocomplete="new-password" required></label><label><input id="thOk" type="checkbox" required> Elolvastam, és vállalom az adatkezelői felelősséget.</label><button class="btn">Bekapcsolás</button><p role="status" id="thMsg"></p></form><p><a href="#settings">← Beállítások</a></p>`)
  THQ('#thSetup').onsubmit=async e=>{
   e.preventDefault()
   const pw=THQ('#thPw').value,msg=THQ('#thMsg')
   if(pw.length<TH_MIN_PASSWORD){msg.textContent='A jelszó legalább '+TH_MIN_PASSWORD+' karakter.';return}
   if(pw!==THQ('#thPw2').value){msg.textContent='A két jelszó nem egyezik.';return}
   thS.vault=thEmpty();thS.vault.settings.consent=true;thS.password=pw
   try{if(await thPersist()){thStartIdle();redo()}}catch(err){thWipeMem();msg.textContent='A mentés nem sikerült: '+err.message}
  }
  return
 }
 thShell(main,`<h1>Terapeutamód · zárolt</h1><p>Az adatok titkosítva vannak.</p><form id="thUnlock"><label>Jelszó<input id="thPw" type="password" autocomplete="current-password" required></label><button class="btn">Feloldás</button><p role="status" id="thMsg"></p></form><p><a href="#settings">← Beállítások</a></p>`)
 THQ('#thUnlock').onsubmit=async e=>{
  e.preventDefault()
  const msg=THQ('#thMsg'),pw=THQ('#thPw').value
  try{thS.vault=await thOpenVault(sealed,pw);thS.password=pw;thS.base=JSON.stringify(thS.vault);thS.stale=false;thStartIdle();redo()}
  catch(err){thWipeMem();msg.textContent=err.message}
 }
}

function thList(main,{redo,go}){
 const v=thS.vault,list=thSortedClients(v)
 thShell(main,`<div class="row"><h1>Ügyfelek</h1><button class="tag" id="thLockNow">Zárolás</button></div>
<p>Kód és álnév alapján. Teljes nevet, elérhetőséget és születési dátumot nem tárolunk.</p>
${list.length?'<ul class="thList">'+list.map(c=>`<li><a href="#therapist/c/${thEsc(c.id)}">${thEsc(c.code)}${c.alias?' · '+thEsc(c.alias):''}</a> <small>${c.sessions.length} ülés · ${c.results.length} eredmény</small> <button type="button" class="tag danger" data-thdel="${thEsc(c.id)}">Ügyfél végleges törlése</button></li>`).join('')+'</ul>':'<p>Még nincs ügyfél.</p>'}
<h2>Új ügyfél</h2><form id="thNew"><label>Kód (pl. K-014)<input id="thCode" required maxlength="16"></label><label>Álnév (nem kötelező)<input id="thAlias" maxlength="30"></label><button class="btn">Felvétel</button></form>
<h2>Ügyfélfájl betöltése</h2><form id="thImp"><label>Titkosított ügyfélfájl<input type="file" id="thFile" accept="application/json,.json" required></label><label>A fájl jelszava<input id="thFpw" type="password" required></label><button class="btn">Betöltés</button></form>
<h2>Visszaadott feladatfájl betöltése</h2><p>Az ügyfél által kitöltött, titkosított visszaadott fájl. Egy kiadott feladat egyszer használható.</p><form id="thRet"><label>Visszaadott fájl<input type="file" id="thRfile" accept="application/json,.json" required></label><label>A fájl jelszava<input id="thRpw" type="password" autocomplete="off" required></label><button class="btn">Betöltés</button></form>
<h2>Beállítások</h2><label>Zárolás inaktivitás után<select id="thIdle">${[1,5,10,15,30].map(m=>`<option value="${m}"${m===v.settings.idleMin?' selected':''}>${m} perc</option>`).join('')}</select></label>
<p role="status" id="thMsg"></p><p><a href="#settings">← Beállítások</a></p>`)
 THQ('#thLockNow').onclick=()=>thLock('Zárolva.')
 main.querySelectorAll('[data-thdel]').forEach(b=>b.onclick=async()=>{
  const id=b.dataset.thdel,c=Object.hasOwn(v.clients,id)?v.clients[id]:null
  if(!c)return
  const typed=prompt(dlg('A végleges törléshez írd be a kódot: {code}',{code:c.code}))
  if(typed===null)return
  if(typed.trim()!==c.code){THQ('#thMsg').textContent='A kód nem egyezik, a törlés nem történt meg.';return}
  if(!confirm(dlg('Végleges törlés: {code}. Az adat nem állítható vissza. Folytatod?',{code:c.code})))return
  try{thDeleteClient(v,id);await thPersist();redo()}catch(err){THQ('#thMsg').textContent=err.message}
 })
 THQ('#thIdle').onchange=async e=>{v.settings.idleMin=Number(e.target.value);await thPersist();thStartIdle()}
 THQ('#thNew').onsubmit=async e=>{
  e.preventDefault()
  try{const id=thAddClient(v,{code:THQ('#thCode').value.trim(),alias:THQ('#thAlias').value});await thPersist();go('#therapist/c/'+id)}
  catch(err){THQ('#thMsg').textContent=err.message}
 }
 THQ('#thRet').onsubmit=async e=>{
  e.preventDefault()
  try{
   const file=await thReadJson(THQ('#thRfile'))
   const r=await thImportReturn(v,file,THQ('#thRpw').value);await thPersist();go('#therapist/c/'+r.cid)
  }catch(err){THQ('#thMsg').textContent=err.message}
 }
 THQ('#thImp').onsubmit=async e=>{
  e.preventDefault()
  try{
   const file=await thReadJson(THQ('#thFile'))
   const id=await thImportClient(v,file,THQ('#thFpw').value);await thPersist();go('#therapist/c/'+id)
  }catch(err){THQ('#thMsg').textContent=err.message}
 }
}

function thDownload(file,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
export function thFormHtml(t,title,code,{cancel}){
 return `<h1>${thEsc(title)} · ${thEsc(code)}</h1><p>A válaszok csak a pontszámok kiszámításához kellenek, a tételes válaszok nem maradnak meg.</p><form id="thForm">${t.items.map(i=>`<fieldset><legend>${i.n}. ${thEsc(i.t)}</legend>${t.options(i).map(o=>`<label><input type="radio" name="q${i.n}" value="${thEsc(o.v)}" required> ${thEsc(o.l)}</label>`).join(' ')}</fieldset>`).join('')}<button class="btn">Kiértékelés és mentés</button><p role="status" id="thMsg"></p></form>${cancel}`
}
export function thReadAnswers(t){
 const answers={}
 for(const i of t.items){const el=THQ(`input[name="q${i.n}"]:checked`);if(!el)return null;answers[i.n]=Number(el.value)}
 return answers
}

function thClientView(main,c,{tests,C,crisisKinds,crisisBlock,redo,go}){
 const v=thS.vault
 const crises=c.results.filter(r=>r.crisis.length).slice(0,3).map(r=>crisisBlock(r.crisis,'therapist')).join('')
 const ids=Object.keys(C).filter(k=>C[k]?.title)
 const series=[...new Set(c.results.map(r=>r.test))].map(t=>{
  const rows=thSeries(c,t)
  return `<h3>${thEsc(C[t]?.title||t)}</h3><table><thead><tr><th>Dátum</th><th>${thEsc(rows[0]?.label||'Érték')}</th><th>Változás</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${thDay(r.time)}</td><td>${thEsc(r.value==null?'':String(r.value))}</td><td>${r.change==null?'–':(r.change>0?'+':'')+r.change}</td></tr>`).join('')}</tbody></table>`
 }).join('')
 thShell(main,`<div class="row"><h1>${thEsc(c.code)}${c.alias?' · '+thEsc(c.alias):''}</h1><button class="tag" id="thLockNow">Zárolás</button></div><p><a href="#therapist">← Ügyfelek</a></p>${crises}
<h2>Kérdőívek</h2>
<form id="thAsg"><label>Kioszt<select id="thTest">${ids.map(k=>`<option value="${thEsc(k)}">${thEsc(C[k].title)}</option>`).join('')}</select></label><button class="btn">Kiosztás</button></form>
${c.assigned.length?'<ul>'+c.assigned.map(t=>`<li>${thEsc(C[t]?.title||t)} <a class="tag" href="#therapist/c/${thEsc(c.id)}/fill/${thEsc(t)}">Kitöltés ezen az eszközön</a> <button class="tag" data-un="${thEsc(t)}">Visszavon</button></li>`).join('')+'</ul>':'<p>Nincs kiosztott kérdőív.</p>'}
<h2>Feladat kiadása fájlban</h2><p>Az ügyfél a PSYCHE Beállításai között a „Feladat kitöltése terapeuta fájljából” oldalon nyitja meg, kitölti, és titkosított visszaadott fájlt küld. A feladat egyszer használható. A fájl átadása a te külön döntésed, a PSYCHE semmit nem küld el.</p>
<form id="thIssue"><label>A feladatfájl jelszava (legalább ${TH_MIN_PASSWORD} karakter, külön csatornán add meg az ügyfélnek)<input id="thIpw" type="password" autocomplete="new-password" required></label><button class="btn"${c.assigned.length?'':' disabled'}>Feladatfájl letöltése (${c.assigned.length} kérdőív)</button></form>
${c.tasks.length?'<ul class="thTasks">'+c.tasks.map(k=>`<li>${thDay(k.issued)} · ${k.tests.map(x=>thEsc(C[x]?.title||x)).join(', ')} · <strong>${k.used?'felhasználva '+thDay(k.used):k.revoked?'visszavonva':'nyitott'}</strong>${k.used||k.revoked?'':` <button class="tag" data-revoke="${thEsc(k.nonce)}">Visszavon</button>`}</li>`).join('')+'</ul>':''}
<h2>Eredmények és trend</h2>${series||'<p>Még nincs eredmény.</p>'}
<h2>Ülésnapló</h2>
<form id="thSes"><label>Dátum<input type="date" id="sDate" value="${thDay(Date.now())}" required></label><label>Időtartam (perc)<input type="number" id="sMin" value="50" min="1" max="600" required></label><label>Séma- és módcímkék (vesszővel)<input id="sTags" maxlength="200"></label><label>Intenzitás (0–10)<input type="number" id="sInt" min="0" max="10"></label><label>Jegyzet<textarea id="sNote" rows="4" maxlength="5000"></textarea></label><label>Következő lépés<input id="sNext" maxlength="1000"></label><button class="btn">Ülés rögzítése</button></form>
${c.sessions.length?'<ol class="thSessions">'+c.sessions.map(s=>`<li><strong>${thEsc(s.date)}</strong> · ${s.minutes} perc${s.intensity!=null?' · intenzitás '+s.intensity:''}${s.tags.length?' · '+s.tags.map(thEsc).join(', '):''}${s.note?'<p>'+thEsc(s.note).replaceAll('\n','<br>')+'</p>':''}${s.next?'<p><em>Következő lépés:</em> '+thEsc(s.next)+'</p>':''} <button class="tag" data-del="${thEsc(s.id)}">Ülés törlése</button></li>`).join('')+'</ol>':'<p>Még nincs rögzített ülés.</p>'}
<h2>Kimenetek</h2><p>A böngésző nyomtatási nézete nyílik meg, ahol a „Mentés PDF-be” célt is választhatod. Az ügyfélnek szóló változatban nincs ülésjegyzet.</p><div class="tools"><button class="tag" id="thPdfC">Ügyfélnek (jegyzetek nélkül)</button><button class="tag" id="thPdfT">Terapeutának (jegyzetekkel)</button></div>
<h2>Export és törlés</h2>
<form id="thExp"><label>Az exportfájl jelszava (legalább ${TH_MIN_PASSWORD} karakter)<input id="thEpw" type="password" autocomplete="new-password" required></label><button class="btn">Titkosított ügyfélfájl letöltése</button></form>
<form id="thDel"><label>A végleges törléshez írd be a kódot: <strong>${thEsc(c.code)}</strong><input id="thDcode" autocomplete="off"></label><button class="btn danger">Ügyfél végleges törlése</button></form>
<p role="status" id="thMsg"></p><div id="thPrintArea" aria-hidden="true"></div>`)
 const msg=t=>{THQ('#thMsg').textContent=t}
 THQ('#thLockNow').onclick=()=>thLock('Zárolva.')
 THQ('#thAsg').onsubmit=async e=>{e.preventDefault();thAssign(v,c.id,THQ('#thTest').value);await thPersist();redo()}
 main.querySelectorAll('[data-un]').forEach(b=>b.onclick=async()=>{thUnassign(v,c.id,b.dataset.un);await thPersist();redo()})
 THQ('#thSes').onsubmit=async e=>{
  e.preventDefault()
  try{
   thAddSession(v,c.id,{date:THQ('#sDate').value,minutes:THQ('#sMin').value,tags:THQ('#sTags').value.split(','),intensity:THQ('#sInt').value,note:THQ('#sNote').value,next:THQ('#sNext').value})
   await thPersist();redo()
  }catch(err){msg(err.message)}
 }
 main.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{
  if(!confirm(dlg('Biztosan törlöd ezt az ülést? Nem állítható vissza.')))return
  c.sessions=c.sessions.filter(s=>s.id!==b.dataset.del);await thPersist();redo()
 })
 THQ('#thIssue').onsubmit=async e=>{
  e.preventDefault()
  try{
   const file=await thIssueTask(v,c.id,c.assigned,THQ('#thIpw').value)
   await thPersist()
   thDownload(file,'psyche-feladat-'+c.code+'.json')
   redo()
  }catch(err){msg(err.message)}
 }
 main.querySelectorAll('[data-revoke]').forEach(b=>b.onclick=async()=>{thRevokeTask(v,c.id,b.dataset.revoke);await thPersist();redo()})
 const print=withNotes=>{
  const area=THQ('#thPrintArea'),titles=Object.fromEntries(Object.keys(C).filter(k=>C[k]?.title).map(k=>[k,C[k].title]))
  area.innerHTML=thReportHtml(c,{titles,withNotes,crisisBlock})
  document.body.classList.add('thPrinting')
  const done=()=>{document.body.classList.remove('thPrinting');area.innerHTML=''}
  addEventListener('afterprint',done,{once:true})
  window.print()
 }
 THQ('#thPdfC').onclick=()=>print(false)
 THQ('#thPdfT').onclick=()=>print(true)
 THQ('#thExp').onsubmit=async e=>{
  e.preventDefault()
  try{
   const file=await thExportClient(v,c.id,THQ('#thEpw').value)
   thDownload(file,'psyche-ugyfel-'+c.code+'.json')
   msg('Az exportfájl elkészült. Az átadásáról te döntesz.')
   if(!THQ('#thMail'))THQ('#thMsg').insertAdjacentHTML('afterend','<div class="tools"><button type="button" class="tag" id="thMail">Küldés e-mailben (titkosított fájl)</button></div><p><small>Csak a jelszóval titkosított ügyfélfájl megy el. A levélszövegben nincs ügyféladat; a jelszót másik csatornán add át.</small></p>')
   THQ('#thMail').onclick=async()=>{
    try{if(!globalThis.psycheUse?.mailSealed70)await import('./use-mail.mjs');const r=await globalThis.psycheUse.mailSealed70(new File([JSON.stringify(file)],'psyche-ugyfel-'+c.code+'.json',{type:'application/json'}));if(r.via==='cancelled')msg('Megszakítottad, nem történt küldés.')}catch{msg('A küldés nem sikerült.')}
   }
  }catch(err){msg(err.message)}
 }
 THQ('#thDel').onsubmit=async e=>{
  e.preventDefault()
  if(THQ('#thDcode').value.trim()!==c.code){msg('A kód nem egyezik, a törlés nem történt meg.');return}
  if(!confirm(dlg('Végleges törlés: {code}. Az adat nem állítható vissza. Folytatod?',{code:c.code})))return
  thDeleteClient(v,c.id);await thPersist();go('#therapist')
 }
}

async function thFill(main,c,testId,{tests,ensureTest,C,crisisKinds,persist,go}){
 thShell(main,'<p role="status">Kérdőív betöltése…</p>')
 try{await ensureTest(testId)}catch{thShell(main,'<p>A kérdőív nem érhető el.</p><a href="#therapist/c/'+thEsc(c.id)+'">← Vissza</a>');return}
 const t=tests[testId]
 if(!t){thShell(main,'<p>Ismeretlen kérdőív.</p>');return}
 thShell(main,thFormHtml(t,C[testId]?.title||testId,c.code,{cancel:`<a href="#therapist/c/${thEsc(c.id)}">← Mégse</a>`}))
 THQ('#thForm').onsubmit=async e=>{
  e.preventDefault()
  const answers=thReadAnswers(t)
  if(!answers){THQ('#thMsg').textContent='Minden tételre válaszolj.';return}
  const r=t.evaluate(answers)
  const total=Array.isArray(r.d?.total)?Number(r.d.total[1]):NaN
  const crisis=crisisKinds(testId,{answers,total})
  thRecordResult(thS.vault,c.id,testId,{d:r.d,h:r.h,crisis,ext:r.ext})
  await persist();go('#therapist/c/'+c.id)
 }
}
