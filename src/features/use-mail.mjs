// 10.70 · „Küldés e-mailben”: lusta modul (dinamikus import az app.mjs useRun-jából, a riportközpontból, a Beállításokból és a terapeutamódból).
// A riportfájl és a (lehetőleg jelszavas) mentésfájl csatolmányként megy a megosztási lapnak (Web Share, ha a böngésző fájlt is tud megosztani),
// különben a fájlok letöltődnek, és egy előre kitöltött mailto: levél nyílik meg (címzett nélkül). Az app nem küld hálózati kérést:
// a levelet a felhasználó levelezője küldi. A levél szövege rövid, nem diagnosztikai összefoglaló. Tilos bekerülnie: PHQ-9, AUDIT, DES-II adat,
// krízisre utaló eredmény részlete, nyers tételválasz, teljes név. Krízisre utaló eredménynél csak a nyugodt támogatási sor szerepel, eredményadat nélkül.
// A titkosítás a meglévő seal() (backup.mjs, psyche-aes-v1); a formátum és a kulcskezelés nem változott.
/* global File Blob */
import {seal} from '../../backup.mjs'
import {catalog as ml70C} from '../../catalog.mjs'
import {pickLang,dlg} from '../core/i18n.mjs'
import {esc} from '../core/format.mjs'
import {crisisKindsOfRow,HELPLINE,EMERGENCY} from './crisis.mjs'
export const ML70_MAX_BODY=1500
export const ML70_MIN_PASSWORD=12
// Ezeknél a kérdőíveknél a levélben sem a név, sem az eredmény nem szerepel (a csatolt fájlban igen, ha a felhasználó úgy dönt).
export const ML70_RESTRICTED=['phq9','audit','des']
const ML70_TEXT={
 hu:{
  subject:'PSYCHE önismereti összefoglaló',subjectOne:(n,d)=>`PSYCHE · ${n} · ${d}`,subjectBackup:'PSYCHE mentésfájl',subjectTherapist:'PSYCHE titkosított ügyfélfájl',
  one:(n,d)=>`Kitöltöttem a(z) ${n} önismereti kérdőívet (${d}).`,generic:'Önismereti kérdőívet töltöttem ki a PSYCHE alkalmazásban.',many:(c,d)=>`Önismereti riport a PSYCHE alkalmazásból (${d}), ${c} mérés.`,
  third:{low:'alsó',mid:'középső',high:'felső'},position:t=>`Az értékem a skála ${t} harmadába esik.`,multi:'Több skálán kaptam értéket, a részletek a csatolt riportfájlban vannak.',inFile:'Az eredmény részletei a csatolt riportfájlban vannak.',
  note:'Ez önismereti összegzés, nem diagnózis. A helyi fordítás nem validált.',backup:'Mentésfájl is tartozik hozzá.',
  attached:'A fájlok a levélhez vannak csatolva.',manual:'A fájlokat (riport, mentés) csatold a levélhez.',
  support:`Ha nehéz időszakot élsz át: ${HELPLINE.name}, ${HELPLINE.number}, ingyenes, éjjel-nappal. Sürgős veszélyben hívd a ${EMERGENCY}-t.`,
  therapist:'A csatolt fájl jelszóval titkosított PSYCHE ügyfélfájl. A jelszót ne ebben a levélben küldd el.',backupOnly:'A csatolt fájl a PSYCHE profilom mentése.'},
 en:{
  subject:'PSYCHE self-reflection summary',subjectOne:(n,d)=>`PSYCHE · ${n} · ${d}`,subjectBackup:'PSYCHE backup file',subjectTherapist:'PSYCHE encrypted client file',
  one:(n,d)=>`I completed the ${n} self-reflection questionnaire (${d}).`,generic:'I completed a self-reflection questionnaire in the PSYCHE app.',many:(c,d)=>`Self-reflection report from the PSYCHE app (${d}), ${c} measurements.`,
  third:{low:'lower',mid:'middle',high:'upper'},position:t=>`My value falls in the ${t} third of the scale.`,multi:'I have values on several scales; the details are in the attached report file.',inFile:'The details of the result are in the attached report file.',
  note:'This is a self-reflection summary, not a diagnosis. The local translation is not validated.',backup:'A backup file is included.',
  attached:'The files are attached to this message.',manual:'Please attach the files (report, backup) to this message.',
  support:`If you are going through a hard time: ${HELPLINE.name} (Hungary), ${HELPLINE.number}, free, around the clock. In immediate danger call ${EMERGENCY}.`,
  therapist:'The attached file is a password-encrypted PSYCHE client file. Do not send the password in this message.',backupOnly:'The attached file is a backup of my PSYCHE profile.'},
 de:{
  subject:'PSYCHE Selbstreflexions-Zusammenfassung',subjectOne:(n,d)=>`PSYCHE · ${n} · ${d}`,subjectBackup:'PSYCHE Sicherungsdatei',subjectTherapist:'PSYCHE verschlüsselte Klientendatei',
  one:(n,d)=>`Ich habe den Selbstreflexions-Fragebogen ${n} ausgefüllt (${d}).`,generic:'Ich habe in der PSYCHE-App einen Selbstreflexions-Fragebogen ausgefüllt.',many:(c,d)=>`Selbstreflexions-Bericht aus der PSYCHE-App (${d}), ${c} Messungen.`,
  third:{low:'unteren',mid:'mittleren',high:'oberen'},position:t=>`Mein Wert liegt im ${t} Drittel der Skala.`,multi:'Ich habe Werte auf mehreren Skalen; die Einzelheiten stehen in der angehängten Berichtsdatei.',inFile:'Die Einzelheiten des Ergebnisses stehen in der angehängten Berichtsdatei.',
  note:'Das ist eine Selbstreflexions-Zusammenfassung, keine Diagnose. Die lokale Übersetzung ist nicht validiert.',backup:'Eine Sicherungsdatei gehört dazu.',
  attached:'Die Dateien sind dieser Nachricht angehängt.',manual:'Bitte hänge die Dateien (Bericht, Sicherung) an diese Nachricht an.',
  support:`Wenn du eine schwere Zeit durchmachst: ${HELPLINE.name} (Ungarn), ${HELPLINE.number}, kostenlos, rund um die Uhr. Bei akuter Gefahr ruf die ${EMERGENCY} an.`,
  therapist:'Die angehängte Datei ist eine passwortverschlüsselte PSYCHE-Klientendatei. Sende das Passwort nicht in dieser Nachricht.',backupOnly:'Die angehängte Datei ist eine Sicherung meines PSYCHE-Profils.'}
}
const ml70day=t=>new Date(t).toISOString().slice(0,10)
// vezérlő- és sortörés-karakterek, szögletes zárójelek nélkül: a levél egyszerű szöveg, a cím- és fejléc-injektálás kizárva
const ml70clean=s=>String(s??'').replace(/[\u0000-\u001f\u007f<>]/g,' ').replace(/\s+/g,' ').trim()
export const ml70Crisis=rows=>rows.some(r=>crisisKindsOfRow(r).length>0)
const ml70Restricted=rows=>rows.some(r=>ML70_RESTRICTED.includes(r.id))
const ml70Name=(id,lang)=>{const m=ml70C[id];return ml70clean(lang==='hu'?m?.title:m?.n||m?.title)||'?'}
// A skála egyetlen értékének helye a saját tartományában, szóban (nem pontszám, nem sáv-határérték).
function ml70Third(r){
 const e=Object.entries(r.d||{}),one=r.d?.total||(e.length===1?e[0][1]:null)
 if(!one)return null
 const [,v,lo,hi]=one;if(![v,lo,hi].every(Number.isFinite)||hi<=lo)return null
 const s=(v-lo)/(hi-lo);return s<1/3?'low':s<2/3?'mid':'high'
}
// Hosszkorlát: mondathatáron vág, a támogatási sor (ha van) mindig megmarad.
export function ml70Cap(parts,max=ML70_MAX_BODY){
 const keep=parts.filter(Boolean)
 let t=keep.join('\n\n')
 while(t.length>max&&keep.length>1){const i=keep.findIndex(p=>!p.startsWith('!'));if(i<0)break;keep.splice(i,1);t=keep.join('\n\n')}
 t=t.replaceAll('\n\n!','\n\n').replace(/^!/,'')
 return t.length>max?t.slice(0,max-1)+'…':t
}
// Levél tárgya és törzse. rows: a mentett mérések sorai; kind: 'result' | 'backup' | 'therapist'.
export function mailText70({rows=[],lang='hu',manual=false,withBackup=false,kind='result',now=Date.now()}={}){
 const L=ML70_TEXT[ML70_TEXT[lang]?lang:'hu'],date=ml70day(now)
 if(kind==='therapist')return {subject:L.subjectTherapist,body:ml70Cap([L.therapist,manual?L.manual:L.attached])}
 if(kind==='backup'||!rows.length)return {subject:L.subjectBackup,body:ml70Cap([L.backupOnly,manual?L.manual:L.attached])}
 const attach=manual?L.manual:L.attached
 if(ml70Crisis(rows))return {subject:L.subject,body:ml70Cap([L.generic,'!'+L.support,attach])}
 if(ml70Restricted(rows)||rows.length>1){
  return {subject:L.subject,body:ml70Cap([rows.length>1?L.many(rows.length,date):L.generic,L.inFile,L.note,withBackup?L.backup:'',attach])}
 }
 const r=rows[0],name=ml70Name(r.id,lang),d=ml70day(r.time),t=ml70Third(r)
 return {subject:L.subjectOne(name,d),body:ml70Cap([L.one(name,d),t?L.position(L.third[t]):L.multi,L.note,withBackup?L.backup:'',attach])}
}
export const mailto70=({subject,body})=>'mailto:?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replace(/\r?\n/g,'\r\n'))
// A riportfájl a meglévő riport-export alakját követi ({version:1,measurements}); krízisre utaló mérésnél a támogatási blokk a fájlban is marad.
export function reportFile70(rows,{mask=false}={}){
 const measurements=rows.map(x=>({id:x.id,title:ml70C[x.id]?.title||x.id,date:new Date(x.time).toISOString(),summary:x.h||'',scales:Object.entries(x.d||{}).map(([key,[name,value,min,max]])=>({key,name,value,min,max}))}))
 const out={version:1,measurements:mask?measurements.map(({id,title,scales})=>({id,title,scales})):measurements}
 if(ml70Crisis(rows))out.support={helpline:HELPLINE.name,number:HELPLINE.number,emergency:EMERGENCY,note:'Ha nehéz időszakot élsz át, kérj segítséget: '+HELPLINE.number+' (ingyenes, éjjel-nappal). Sürgős veszélyben: '+EMERGENCY+'. Fordulj szakemberhez is.'}
 return out
}
const ml70mk=(text,name)=>new File([text],name,{type:'application/json'})
// Fájlok: riport (ha van) és mentés. A mentés jelszóval a meglévő seal()-lal titkosítva; jelszó nélkül a meglévő mentés alakja.
export async function files70({report,state,withBackup,password='',now=Date.now(),mk=ml70mk}={}){
 const out=[],d=ml70day(now)
 if(report)out.push(mk(JSON.stringify(report,null,2),'psyche-riport-'+d+'.json'))
 if(withBackup){
  if(password)out.push(mk(JSON.stringify(await seal(structuredClone(state),password)),'psyche-'+d+'.locked.json'))
  else out.push(mk(JSON.stringify({version:1,...state},null,2),'psyche-'+d+'.json'))
 }
 return out
}
export function canShareFiles70(files,nav=globalThis.navigator){
 try{return typeof nav?.share==='function'&&typeof nav.canShare==='function'&&!!nav.canShare({files})}catch{return false}
}
function ml70Download(file,doc){
 const a=doc.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'application/json'}));a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
const ml70wait=ms=>new Promise(r=>setTimeout(r,ms))
export function openMailto70(url,doc=document){const a=doc.createElement('a');a.href=url;a.click()}
// Küldés: 1. Web Share a fájlokkal; 2. tartalék: letöltés + mailto. Hálózati kérés nincs.
export async function deliver70({files,lang='hu',rows=[],withBackup=false,kind='result',nav=globalThis.navigator,doc=globalThis.document,wait=ml70wait}){
 if(canShareFiles70(files,nav)){
  const {subject,body}=mailText70({rows,lang,withBackup,kind,manual:false})
  try{await nav.share({files,title:subject,text:body});return {via:'share',subject,body}}
  catch(e){if(e&&e.name==='AbortError')return {via:'cancelled'}}
 }
 const {subject,body}=mailText70({rows,lang,withBackup,kind,manual:true}),url=mailto70({subject,body})
 for(const f of files){ml70Download(f,doc);await wait(250)}
 openMailto70(url,doc)
 return {via:'mailto',subject,body,url}
}
const ml70Icon='<svg class="mail70-i" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>'
// Felület. a: {el, getRows:()=>rows, getReport?:()=>object|null, state | getState:()=>state, kind?}; a getState a küldés pillanatában olvassa az állapotot (a csatolt mentés nem lehet régebbi, mint a képernyő); kind 'backup': csak mentés (Beállítások).
export function mountMail(a){
 const {el}=a;if(!el)return
 const curState=()=>typeof a.getState==='function'?a.getState():a.state
 const backupOnly=a.kind==='backup',getRows=a.getRows||(()=>[])
 el.innerHTML=`<section class="pane mail70" aria-labelledby="mail70h"><h3 id="mail70h">${ml70Icon} Küldés e-mailben</h3>
 <p>A levélbe rövid, nem diagnosztikai összefoglaló kerül, tételes válaszok nélkül. A részletek a csatolt fájlokban vannak. Az alkalmazás nem küld hálózati kérést: a levelet a leveleződ küldi el.</p>
 ${backupOnly?'':'<label class="mail70-opt"><input type="checkbox" id="mail70Bk"><span>A teljes profilmentés is (minden mérésed, jegyzeted, naplód)</span></label>'}
 <p id="mail70Leaves" role="status"></p>
 <div id="mail70Pw"><label>Jelszó a mentésfájlhoz (legalább ${ML70_MIN_PASSWORD} karakter)<input type="password" id="mail70P1" autocomplete="new-password"></label>
 <label>Jelszó ismét<input type="password" id="mail70P2" autocomplete="new-password"></label></div>
 <p id="mail70Warn" role="status"></p>
 <div class="tools"><button type="button" class="btn" id="mail70Go">${ml70Icon} Küldés e-mailben</button></div>
 <div id="mail70Out" role="status"></div></section>`
 const q=s=>el.querySelector(s),bk=()=>backupOnly||q('#mail70Bk').checked
 const warn=()=>{
  const on=bk(),pw=q('#mail70P1').value
  // 10.85 · mi hagyhatja el az eszközt: alapból csak a riport; a teljes profil külön, tudatos választás
  q('#mail70Leaves').textContent=backupOnly?'Az eszközt elhagyó fájl: a teljes profilmentés.':on?'Az eszközt elhagyó fájlok: a riport és a teljes profilmentés.':'Az eszközt elhagyó fájl: csak a riport (tételes válaszok nélkül). A teljes profil nem megy el.'
  q('#mail70Pw').hidden=!on
  q('#mail70Warn').textContent=!on?'':pw?'A mentésfájl jelszóval titkosítva megy.':'Jelszó nélkül a csatolmány olvasható lesz. Adj meg jelszót a titkosított mentéshez.'
 }
 ;[q('#mail70P1'),q('#mail70P2')].forEach(i=>i.oninput=warn);if(q('#mail70Bk'))q('#mail70Bk').onchange=warn
 warn()
 q('#mail70Go').onclick=async()=>{
  const b=q('#mail70Go'),out=q('#mail70Out'),withBackup=bk(),pw=q('#mail70P1').value
  out.textContent=''
  if(withBackup&&(pw||q('#mail70P2').value)){
   if(pw.length<ML70_MIN_PASSWORD){out.textContent=`A jelszó legalább ${ML70_MIN_PASSWORD} karakteres legyen.`;return}
   if(pw!==q('#mail70P2').value){out.textContent='A két jelszó eltér.';return}
  }
  if(withBackup&&!pw&&!confirm(dlg('A csatolmány olvasható lesz. Jelszó nélkül küldöd?')))return
  b.disabled=true
  try{
   const rows=getRows(),report=backupOnly?null:a.getReport?a.getReport():reportFile70(rows)
   const files=await files70({report,state:curState(),withBackup,password:withBackup?pw:''})
   const lang=pickLang(),r=await deliver70({files,lang,rows,withBackup,kind:backupOnly?'backup':'result'})
   if(!el.isConnected)return
   if(r.via==='cancelled')out.textContent='Megszakítottad, nem történt küldés.'
   else if(r.via==='share')out.textContent='A megosztás-lap lezárult. Ellenőrizd, hogy a levél a kívánt helyre ment.'
   else out.innerHTML=`<p>A fájlok letöltődtek, és megnyílt egy előre kitöltött levél.</p><ol><li>Keresd meg a letöltött fájlokat a Letöltések mappában.</li><li>Csatold őket a megnyílt levélhez.</li><li>Add meg a címzettet, és küldd el.</li></ol><p><a href="${esc(r.url)}">Ha a levél nem nyílt meg, nyisd meg újra</a></p>`
  }catch{out.textContent='Nem sikerült előkészíteni a fájlokat. Titkosításhoz HTTPS-kapcsolatot támogató böngésző kell.'}
  finally{b.disabled=false}
 }
}
// Terapeutamód: csak az eleve titkosított ügyfélfájl küldhető; a levélszövegben nincs ügyféladat.
export async function mailSealed70(file,{lang=pickLang(),nav,doc}={}){
 return deliver70({files:[file],lang,kind:'therapist',nav,doc})
}
Object.assign(globalThis.psycheUse??={},{mountMail,mailSealed70})
