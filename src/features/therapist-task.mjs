// Az ügyfél oldala (F8): a terapeuta titkosított feladatfájlját megnyitja, kitölti a kérdőíveket, és titkosított visszaadott fájlt tölt le.
// Nincs tároló: minden csak a memóriában van, az oldal újratöltésekor elvész. A tételes válaszok nem kerülnek a fájlba, csak a pontszámok.
import {thOpenTask,thSealReturn,TH_MIN_PASSWORD} from '../core/therapist.mjs'
import {thShell,thFormHtml,thReadAnswers} from './therapist.mjs'
const thTkEsc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const thTkQ=s=>document.querySelector(s)
const thTk={task:null,results:{}}

export async function thTaskView({main,tests,ensureTest,C,crisisKinds,crisisBlock}){
 const redo=()=>thTaskView({main,tests,ensureTest,C,crisisKinds,crisisBlock})
 const title=id=>C[id]?.title||id
 if(!thTk.task){
  thShell(main,`<h1>Feladat kitöltése</h1><p>A terapeutától kapott titkosított feladatfájlt itt nyithatod meg. A válaszaid nem kerülnek tárolásra, a visszaadott fájlba csak a pontszámok kerülnek, és azt csak te és a terapeutád tudja megnyitni.</p><form id="thTkOpen"><label>Feladatfájl<input type="file" id="thTkFile" accept="application/json,.json" required></label><label>A fájl jelszava<input type="password" id="thTkPw" autocomplete="off" required></label><button class="btn">Megnyitás</button><p role="status" id="thMsg"></p></form><p><a href="#settings">← Beállítások</a></p>`)
  thTkQ('#thTkOpen').onsubmit=async e=>{
   e.preventDefault()
   try{
    thTk.task=await thOpenTask(JSON.parse(await thTkQ('#thTkFile').files[0].text()),thTkQ('#thTkPw').value);thTk.results={}
    redo()
   }catch(err){thTkQ('#thMsg').textContent=err.message}
  }
  return
 }
 const task=thTk.task,done=Object.keys(thTk.results),parts=location.hash.slice(1).split('/')
 if(parts[1]==='fill'&&task.tests.includes(parts[2])&&!thTk.results[parts[2]]){
  const id=parts[2]
  thShell(main,'<p role="status">Kérdőív betöltése…</p>')
  try{await ensureTest(id)}catch{thShell(main,'<p>A kérdőív nem érhető el.</p><a href="#thtask">← Vissza</a>');return}
  const t=tests[id]
  if(!t){thShell(main,'<p>Ismeretlen kérdőív.</p><a href="#thtask">← Vissza</a>');return}
  thShell(main,thFormHtml(t,title(id),task.code,{cancel:'<a href="#thtask">← Mégse</a>'}))
  thTkQ('#thForm').onsubmit=e=>{
   e.preventDefault()
   const answers=thReadAnswers(t)
   if(!answers){thTkQ('#thMsg').textContent='Minden tételre válaszolj.';return}
   const r=t.evaluate(answers),total=Array.isArray(r.d?.total)?Number(r.d.total[1]):NaN
   thTk.results[id]={test:id,d:r.d,h:r.h,crisis:crisisKinds(id,{answers,total}),ext:r.ext,time:Date.now()}
   location.hash='#thtask'
  }
  return
 }
 const crisis=[...new Set(Object.values(thTk.results).flatMap(r=>r.crisis))]
 const all=task.tests.every(t=>thTk.results[t])
 thShell(main,`<h1>Feladat · ${thTkEsc(task.code)}</h1><p>Töltsd ki az alábbi kérdőíveket. Az oldal újratöltése törli a válaszaidat, mert semmi nem kerül tárolásra.</p>
<ul class="thTasks">${task.tests.map(t=>`<li>${thTkEsc(title(t))} · ${thTk.results[t]?'<strong>kész</strong>':`<a class="tag" href="#thtask/fill/${thTkEsc(t)}">Kitöltés</a>`}</li>`).join('')}</ul>
${crisisBlock(crisis,'self')}
${all?`<h2>Visszaadott fájl</h2><p>Add meg a jelszót, amellyel a visszaadott fájl titkosítva lesz (legalább ${TH_MIN_PASSWORD} karakter). Ezt a jelszót a terapeutáddal egyeztesd, a fájl nélküle nem nyitható meg.</p><form id="thTkSeal"><label>A visszaadott fájl jelszava<input type="password" id="thTkPw2" autocomplete="new-password" required></label><button class="btn">Titkosított fájl letöltése</button></form>`:`<p>${done.length}/${task.tests.length} kérdőív kész.</p>`}
<p role="status" id="thMsg"></p><p><button class="tag" id="thTkReset">Kilépés a feladatból</button></p>`)
 thTkQ('#thTkReset').onclick=()=>{thTk.task=null;thTk.results={};redo()}
 const seal=thTkQ('#thTkSeal')
 if(seal)seal.onsubmit=async e=>{
  e.preventDefault()
  try{
   const file=await thSealReturn(task,task.tests.map(t=>thTk.results[t]),thTkQ('#thTkPw2').value)
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}));a.download='psyche-visszaadott-'+task.code+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
   thTkQ('#thMsg').textContent='A visszaadott fájl letöltése elindult. A fájl átadása a te döntésed.'
  }catch(err){thTkQ('#thMsg').textContent=err.message}
 }
}
