// Terapeutamód nézetei (docs/MASTER-PROMPT.md, 10/B pont). A saját profil állapotához nem nyúl:
// a saját `state`-et nem kapja meg, és semmit nem ír a saját tárolóba.
import {thEmpty,thSealVault,thOpenVault,thAddClient,thAddSession,thAssign,thUnassign,thRecordResult,thDeleteClient,thSortedClients,thSeries,thExportClient,thImportClient,thIdleLock,thOpenStore,TH_MIN_PASSWORD} from '../core/therapist.mjs'
const thS={vault:null,password:'',store:null,idle:null,sealed:undefined,busy:false}
const thEsc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const thDay=t=>new Date(t).toISOString().slice(0,10)
const THQ=s=>document.querySelector(s)

export const thIsOpen=()=>!!thS.vault
export function thLock(reason){
 thS.idle?.stop();thS.idle=null
 thS.vault=null;thS.password=''
 THQ('#thBadge')?.remove()
 document.body.classList.remove('thPrinting')
 if(location.hash.startsWith('#therapist')){document.body.classList.add('thDark');thS.onRender?.(reason||'Zárolva.')}
}
async function thPersist(){
 thS.sealed=await thSealVault(thS.vault,thS.password)
 await thS.store.save(thS.sealed)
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

function thShell(main,html){main.innerHTML='<section class="pane" id="thPane">'+html+'</section>'}

export async function therapistView({main,parts,tests,ensureTest,C,crisisKinds,crisisBlock,notice=()=>{}}){
 thS.store=thS.store||thOpenStore()
 thS.onRender=msg=>therapistView({main,parts:['therapist'],tests,ensureTest,C,crisisKinds,crisisBlock,notice}).then(()=>{if(msg){const p=THQ('#thMsg');if(p)p.textContent=msg}})
 if(thS.sealed===undefined)thS.sealed=(await thS.store.load())||null
 if(!thS.vault)return thGate(main,thS.sealed,()=>therapistView({main,parts,tests,ensureTest,C,crisisKinds,crisisBlock,notice}))
 document.body.classList.remove('thDark')
 const [,sub,id,act,extra]=parts
 const client=sub==='c'?thS.vault.clients[id]:null
 thBadge(client)
 const redo=()=>therapistView({main,parts,tests,ensureTest,C,crisisKinds,crisisBlock,notice})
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
   try{await thPersist();thStartIdle();redo()}catch(err){thS.vault=null;thS.password='';msg.textContent='A mentés nem sikerült: '+err.message}
  }
  return
 }
 thShell(main,`<h1>Terapeutamód · zárolt</h1><p>Az adatok titkosítva vannak.</p><form id="thUnlock"><label>Jelszó<input id="thPw" type="password" autocomplete="current-password" required></label><button class="btn">Feloldás</button><p role="status" id="thMsg"></p></form><p><a href="#settings">← Beállítások</a></p>`)
 THQ('#thUnlock').onsubmit=async e=>{
  e.preventDefault()
  const msg=THQ('#thMsg'),pw=THQ('#thPw').value
  try{thS.vault=await thOpenVault(sealed,pw);thS.password=pw;thStartIdle();redo()}
  catch(err){thS.vault=null;msg.textContent=err.message}
 }
}

function thList(main,{redo,go}){
 const v=thS.vault,list=thSortedClients(v)
 thShell(main,`<div class="row"><h1>Ügyfelek</h1><button class="tag" id="thLockNow">Zárolás</button></div>
<p>Kód és álnév alapján. Teljes nevet, elérhetőséget és születési dátumot nem tárolunk.</p>
${list.length?'<ul class="thList">'+list.map(c=>`<li><a href="#therapist/c/${thEsc(c.id)}">${thEsc(c.code)}${c.alias?' · '+thEsc(c.alias):''}</a> <small>${c.sessions.length} ülés · ${c.results.length} eredmény</small></li>`).join('')+'</ul>':'<p>Még nincs ügyfél.</p>'}
<h2>Új ügyfél</h2><form id="thNew"><label>Kód (pl. K-014)<input id="thCode" required maxlength="16"></label><label>Álnév (nem kötelező)<input id="thAlias" maxlength="30"></label><button class="btn">Felvétel</button></form>
<h2>Ügyfélfájl betöltése</h2><form id="thImp"><label>Titkosított ügyfélfájl<input type="file" id="thFile" accept="application/json,.json" required></label><label>A fájl jelszava<input id="thFpw" type="password" required></label><button class="btn">Betöltés</button></form>
<h2>Beállítások</h2><label>Zárolás inaktivitás után<select id="thIdle">${[1,5,10,15,30].map(m=>`<option value="${m}"${m===v.settings.idleMin?' selected':''}>${m} perc</option>`).join('')}</select></label>
<p role="status" id="thMsg"></p><p><a href="#settings">← Beállítások</a></p>`)
 THQ('#thLockNow').onclick=()=>thLock('Zárolva.')
 THQ('#thIdle').onchange=async e=>{v.settings.idleMin=Number(e.target.value);await thPersist();thStartIdle()}
 THQ('#thNew').onsubmit=async e=>{
  e.preventDefault()
  try{const id=thAddClient(v,{code:THQ('#thCode').value.trim(),alias:THQ('#thAlias').value});await thPersist();go('#therapist/c/'+id)}
  catch(err){THQ('#thMsg').textContent=err.message}
 }
 THQ('#thImp').onsubmit=async e=>{
  e.preventDefault()
  try{
   const file=JSON.parse(await THQ('#thFile').files[0].text())
   const id=await thImportClient(v,file,THQ('#thFpw').value);await thPersist();go('#therapist/c/'+id)
  }catch(err){THQ('#thMsg').textContent=err.message}
 }
}

function thClientView(main,c,{tests,C,crisisKinds,crisisBlock,redo,go}){
 const v=thS.vault
 const crises=c.results.filter(r=>r.crisis.length).slice(0,3).map(r=>crisisBlock(r.crisis,'therapist')).join('')
 const ids=Object.keys(C).filter(k=>C[k]?.title)
 const series=[...new Set(c.results.map(r=>r.test))].map(t=>{
  const rows=thSeries(c,t)
  return `<h3>${thEsc(C[t]?.title||t)}</h3><table><thead><tr><th>Dátum</th><th>${thEsc(rows[0]?.label||'Érték')}</th><th>Változás</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${thDay(r.time)}</td><td>${r.value??''}</td><td>${r.change==null?'–':(r.change>0?'+':'')+r.change}</td></tr>`).join('')}</tbody></table>`
 }).join('')
 thShell(main,`<div class="row"><h1>${thEsc(c.code)}${c.alias?' · '+thEsc(c.alias):''}</h1><button class="tag" id="thLockNow">Zárolás</button></div><p><a href="#therapist">← Ügyfelek</a></p>${crises}
<h2>Kérdőívek</h2>
<form id="thAsg"><label>Kioszt<select id="thTest">${ids.map(k=>`<option value="${thEsc(k)}">${thEsc(C[k].title)}</option>`).join('')}</select></label><button class="btn">Kiosztás</button></form>
${c.assigned.length?'<ul>'+c.assigned.map(t=>`<li>${thEsc(C[t]?.title||t)} <a class="tag" href="#therapist/c/${thEsc(c.id)}/fill/${thEsc(t)}">Kitöltés ezen az eszközön</a> <button class="tag" data-un="${thEsc(t)}">Visszavon</button></li>`).join('')+'</ul>':'<p>Nincs kiosztott kérdőív.</p>'}
<h2>Eredmények és trend</h2>${series||'<p>Még nincs eredmény.</p>'}
<h2>Ülésnapló</h2>
<form id="thSes"><label>Dátum<input type="date" id="sDate" value="${thDay(Date.now())}" required></label><label>Időtartam (perc)<input type="number" id="sMin" value="50" min="1" max="600" required></label><label>Séma- és módcímkék (vesszővel)<input id="sTags" maxlength="200"></label><label>Intenzitás (0–10)<input type="number" id="sInt" min="0" max="10"></label><label>Jegyzet<textarea id="sNote" rows="4" maxlength="5000"></textarea></label><label>Következő lépés<input id="sNext" maxlength="1000"></label><button class="btn">Ülés rögzítése</button></form>
${c.sessions.length?'<ol class="thSessions">'+c.sessions.map(s=>`<li><strong>${thEsc(s.date)}</strong> · ${s.minutes} perc${s.intensity!=null?' · intenzitás '+s.intensity:''}${s.tags.length?' · '+s.tags.map(thEsc).join(', '):''}${s.note?'<p>'+thEsc(s.note).replaceAll('\n','<br>')+'</p>':''}${s.next?'<p><em>Következő lépés:</em> '+thEsc(s.next)+'</p>':''} <button class="tag" data-del="${thEsc(s.id)}">Ülés törlése</button></li>`).join('')+'</ol>':'<p>Még nincs rögzített ülés.</p>'}
<h2>Kimenetek</h2><div class="tools"><button class="tag" id="thPdfC">Ügyfélnek (jegyzetek nélkül)</button><button class="tag" id="thPdfT">Terapeutának (jegyzetekkel)</button></div>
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
  if(!confirm('Biztosan törlöd ezt az ülést? Nem állítható vissza.'))return
  c.sessions=c.sessions.filter(s=>s.id!==b.dataset.del);await thPersist();redo()
 })
 const print=(withNotes)=>{
  const rows=c.results.slice().sort((a,b)=>a.time-b.time).map(r=>`<h3>${thEsc(C[r.test]?.title||r.test)} · ${thDay(r.time)}</h3><ul>${Object.values(r.d).map(x=>`<li>${thEsc(x[0])}: ${thEsc(x[1])}</li>`).join('')}</ul>`).join('')
  const notes=withNotes?'<h2>Ülésnapló</h2>'+c.sessions.map(s=>`<p><strong>${thEsc(s.date)}</strong> · ${s.minutes} perc · ${s.tags.map(thEsc).join(', ')}<br>${thEsc(s.note)}<br><em>${thEsc(s.next)}</em></p>`).join(''):''
  THQ('#thPrintArea').innerHTML=`<h1>${withNotes?'Terapeutának':'Ügyfélnek'} · ${thEsc(c.code)}</h1><p>Önismereti kérdőívek összesítője. Nem diagnózis.</p>${rows||'<p>Nincs eredmény.</p>'}${notes}`
  document.body.classList.add('thPrinting')
  window.print()
  setTimeout(()=>{document.body.classList.remove('thPrinting');THQ('#thPrintArea').innerHTML=''},500)
 }
 THQ('#thPdfC').onclick=()=>print(false)
 THQ('#thPdfT').onclick=()=>print(true)
 THQ('#thExp').onsubmit=async e=>{
  e.preventDefault()
  try{
   const file=await thExportClient(v,c.id,THQ('#thEpw').value)
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}));a.download='psyche-ugyfel-'+c.code+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
   msg('Az exportfájl elkészült. Az átadásáról te döntesz.')
  }catch(err){msg(err.message)}
 }
 THQ('#thDel').onsubmit=async e=>{
  e.preventDefault()
  if(THQ('#thDcode').value.trim()!==c.code){msg('A kód nem egyezik, a törlés nem történt meg.');return}
  if(!confirm('Végleges törlés: '+c.code+'. Az adat nem állítható vissza. Folytatod?'))return
  thDeleteClient(v,c.id);await thPersist();go('#therapist')
 }
}

async function thFill(main,c,testId,{tests,ensureTest,C,crisisKinds,persist,go}){
 thShell(main,'<p role="status">Kérdőív betöltése…</p>')
 try{await ensureTest(testId)}catch{thShell(main,'<p>A kérdőív nem érhető el.</p><a href="#therapist/c/'+thEsc(c.id)+'">← Vissza</a>');return}
 const t=tests[testId]
 if(!t){thShell(main,'<p>Ismeretlen kérdőív.</p>');return}
 thShell(main,`<h1>${thEsc(C[testId]?.title||testId)} · ${thEsc(c.code)}</h1><p>A válaszok csak a pontszámok kiszámításához kellenek, a tételes válaszok nem maradnak meg.</p><form id="thForm">${t.items.map(i=>`<fieldset><legend>${i.n}. ${thEsc(i.t)}</legend>${t.options(i).map(o=>`<label><input type="radio" name="q${i.n}" value="${thEsc(o.v)}" required> ${thEsc(o.l)}</label>`).join(' ')}</fieldset>`).join('')}<button class="btn">Kiértékelés és mentés</button><p role="status" id="thMsg"></p></form><a href="#therapist/c/${thEsc(c.id)}">← Mégse</a>`)
 THQ('#thForm').onsubmit=async e=>{
  e.preventDefault()
  const answers={}
  for(const i of t.items){const el=THQ(`input[name="q${i.n}"]:checked`);if(!el){THQ('#thMsg').textContent='Minden tételre válaszolj.';return};answers[i.n]=Number(el.value)}
  const r=t.evaluate(answers)
  const total=Array.isArray(r.d?.total)?Number(r.d.total[1]):NaN
  const crisis=crisisKinds(testId,{answers,total})
  thRecordResult(thS.vault,c.id,testId,{d:r.d,h:r.h,crisis,ext:r.ext})
  await persist();go('#therapist/c/'+c.id)
 }
}
