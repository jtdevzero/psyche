// 10.50 · Mentés-biztonság a Beállításokban: utolsó mentés ideje, emlékeztető kapcsolója, tartós tárhely kérése (csak gombnyomásra),
// mentés megosztása a rendszer megosztás-lapján (ha a böngésző tudja), különben letöltés. Lusta modul: csak a Beállítások nézetben töltődik.
// Az utolsó mentés ideje eszközszintű localStorage kulcs (nem része a mentésnek), lásd reminders.mjs. Nincs hálózati küldés.
/* global File */
import {esc} from '../core/format.mjs'
import {backupDevice,markBackup,BK50_DAYS} from './reminders.mjs'
const MB50=1048576,DAY50=86400000
const num50=(v,d=0)=>v.toLocaleString('hu-HU',{maximumFractionDigits:d,useGrouping:false})
export function backupAge(last,now=Date.now()){return last?Math.max(0,Math.floor((now-last)/DAY50)):null}
export function usageText(est){
 if(!est||!(est.quota>0))return ''
 const used=Math.round((est.usage||0)/MB50),q=est.quota/MB50
 return q>=1024?`${used} MB használatban, kb. ${num50(q/1024,q>=10240?0:1)} GB elérhető`:`${used} MB használatban, kb. ${Math.round(q)} MB elérhető`
}
export const exportText50=state=>JSON.stringify({version:1,...state},null,2)
const fileName50=now=>'psyche-'+new Date(now).toISOString().slice(0,10)+'.json'
export function canShareFile(nav=globalThis.navigator,mk=(t,n)=>new File([t],n,{type:'application/json'})){
 try{return typeof nav?.share==='function'&&typeof nav.canShare==='function'&&nav.canShare({files:[mk('{}','psyche.json')]})}catch{return false}
}
export async function shareBackup(state,{nav=globalThis.navigator,now=Date.now(),mk=(t,n)=>new File([t],n,{type:'application/json'})}={}){
 const file=mk(exportText50(state),fileName50(now))
 try{await nav.share({files:[file],title:'PSYCHE mentés'});return 'shared'}
 catch(e){return e&&e.name==='AbortError'?'cancelled':'failed'}
}
export function persistState(nav=globalThis.navigator){
 return Promise.resolve().then(async()=>{
  if(!nav?.storage?.persisted)return {supported:false,persisted:false,est:null}
  const persisted=await nav.storage.persisted()
  const est=nav.storage.estimate?await nav.storage.estimate().catch(()=>null):null
  return {supported:true,persisted:!!persisted,est}
 }).catch(()=>({supported:false,persisted:false,est:null}))
}
function bkCard50(dev,share){
 const days=backupAge(dev.last)
 const last=days===null?'<span>Ezen az eszközön még nem mentettél.</span>'
  :`<span>Utolsó mentés:</span> <time datetime="${esc(new Date(dev.last).toISOString())}">${esc(new Date(dev.last).toLocaleDateString('hu-HU'))}</time> · <span>${days?esc(days)+' napja':'ma'}</span>`
 return `<h3>Mentés-biztonság</h3>
 <p id="bkLast" role="status">${last}</p>
 <p>Az utolsó mentés idejét csak ez a böngésző tudja, a mentési fájlban nincs benne.</p>
 <label class="rem10-opt"><input type="checkbox" id="bkRem" ${dev.off?'':'checked'}><span>Emlékeztessen a kezdőlapon, ha ${BK50_DAYS} napnál régebben mentettem</span></label>
 <h3>Tartós tárhely</h3>
 <p id="bkPersist" role="status">Állapot ellenőrzése…</p><p id="bkQuota"></p>
 <div class="tools"><button type="button" id="bkAsk" hidden>Tartós tárhely kérése</button>${share?'<button type="button" id="bkShare">Mentés megosztása</button>':''}</div>
 <div id="bkMail"></div>
 ${share?'<p id="bkShareMsg" role="status"></p><p><small>A megosztott fájl titkosítatlan. Jelszavas változathoz használd a titkosított mentést.</small></p>':''}`
}
export async function mountBackupSafety(ctx,el){
 if(!el)return
 const dev=backupDevice(ctx.slot),share=canShareFile()
 el.innerHTML=bkCard50(dev,share)
 const q=s=>el.querySelector(s)
 const paint=async()=>{
  const s=await persistState()
  if(!el.isConnected)return
  q('#bkPersist').textContent=!s.supported?'A böngésződ nem támogatja a tartós tárhely kérését.':s.persisted?'A böngésző tartósnak jelölte ezt a tárat, ezért nem törli magától, ha fogy a hely.':'A tár nem tartós: szűk tárhelynél a böngésző törölheti. Kérheted tartósnak, de a böngésző dönt, és ez nem garancia.'
  q('#bkQuota').textContent=usageText(s.est)
  q('#bkAsk').hidden=!(s.supported&&!s.persisted&&typeof navigator.storage.persist==='function')
 }
 (globalThis.psycheUse?.mountMail?Promise.resolve():import('./use-mail.mjs')).then(()=>globalThis.psycheUse.mountMail({el:q('#bkMail'),getState:()=>ctx.state,kind:'backup'})).catch(()=>{})
 paint()
 q('#bkAsk').onclick=async()=>{
  const b=q('#bkAsk');b.disabled=true
  let ok=false;try{ok=await navigator.storage.persist()}catch{}
  b.disabled=false;await paint()
  if(!ok&&el.isConnected)q('#bkPersist').textContent='A böngésző most nem adta meg a tartós tárhelyet. Ez nem hiba, a mentési fájl így is megóvja az adataidat.'
 }
 q('#bkRem').onchange=e=>{try{if(!ctx.temporary){if(e.target.checked)localStorage.removeItem('psyche-bk-off');else localStorage.setItem('psyche-bk-off','1')}}catch{}}
 if(share)q('#bkShare').onclick=async()=>{
  const m=q('#bkShareMsg'),b=q('#bkShare');b.disabled=true
  const r=await shareBackup(ctx.state)
  b.disabled=false
  if(r==='shared'){markBackup(ctx.temporary,ctx.slot);m.textContent='A megosztás-lap lezárult. Ellenőrizd, hogy a fájl a kívánt helyre került.'}
  else if(r==='cancelled')m.textContent='Megszakítottad, nem történt mentés.'
  else{
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([exportText50(ctx.state)],{type:'application/json'}));a.download=fileName50(Date.now());a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
   markBackup(ctx.temporary,ctx.slot);m.textContent='A megosztás nem sikerült, ezért fájlként letöltöttük.'
  }
  const d=backupDevice(ctx.slot),n=backupAge(d.last)
  if(d.last)q('#bkLast').innerHTML=`<span>Utolsó mentés:</span> <time>${esc(new Date(d.last).toLocaleDateString('hu-HU'))}</time> · <span>${n?esc(n)+' napja':'ma'}</span>`
 }
}
const useMod50=globalThis.psycheUse??={}
useMod50.backupSafety=(ctx,el)=>mountBackupSafety(ctx,el)
