// Terapeutamód: adatmodell, titkosítás és külön tároló (docs/MASTER-PROMPT.md, 10/B pont).
// A tároló kizárólag a lezárt (AES-GCM) tárolót tartalmazza, titkosítatlan ügyféladat soha nem kerül a lemezre.
// Nincs hálózat, nincs szinkron. A saját profil tárolójától (psyche-v1 / psyche-v4-N) teljesen független.
export const TH_FORMAT='psyche-th-vault-v1'
export const TH_CLIENT_FORMAT='psyche-th-client-v1'
export const TH_TASK_FORMAT='psyche-th-task-v1'
export const TH_RETURN_FORMAT='psyche-th-return-v1'
export const TH_DB='psyche-therapist-v1'
export const TH_MIN_PASSWORD=12
export const TH_IDLE_DEFAULT=5
const thUtf8=new TextEncoder()
const thB64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
const thUnB64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
const thFail=msg=>{throw new Error(msg)}
// Importkorlátok: ugyanaz az 50 MB, mint a saját profil importjánál, és darabszám-korlát az ügyfélfájl elemeire.
export const TH_MAX_BYTES=50*1024*1024
export const TH_MAX_SESSIONS=5000,TH_MAX_RESULTS=5000,TH_MAX_TASKS=1000,TH_MAX_ASSIGNED=300
const thHas=(o,k)=>!!o&&typeof o==='object'&&Object.hasOwn(o,k)

async function thDerive(password,salt){
 const key=await crypto.subtle.importKey('raw',thUtf8.encode(password),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},key,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
// Új titkosítás NFC-vel; régi tároló nyitásához NFC, nyers, NFD sorrendben próbálunk (lásd backup.mjs passwordForms).
const thForms=password=>[...new Set([password.normalize('NFC'),password,password.normalize('NFD')])]
async function thSealJson(kind,format,data,password){
 if(typeof password==='string')password=password.normalize('NFC')
 if(typeof password!=='string'||password.length<TH_MIN_PASSWORD)thFail('A terapeutamód jelszava legalább '+TH_MIN_PASSWORD+' karakter.')
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},await thDerive(password,salt),thUtf8.encode(JSON.stringify({kind,data})))
 return {format,salt:thB64(salt),iv:thB64(iv),payload:thB64(new Uint8Array(bytes))}
}
async function thOpenJson(kind,format,file,password){
 if(file?.format!==format)thFail('Ez nem terapeutamódos fájl.')
 if(typeof file.payload!=='string'||file.payload.length>Math.ceil(TH_MAX_BYTES*4/3)+8)thFail('A fájl meghaladja az 50 MB-os importkorlátot.')
 const salt=thUnB64(file.salt),iv=thUnB64(file.iv)
 if(salt.length!==16||iv.length!==12)thFail('A fájl sérült.')
 let bytes
 const payload=thUnB64(file.payload)
 if(typeof password==='string')for(const form of thForms(password)){
  try{bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv},await thDerive(form,salt),payload);break}catch{}
 }
 if(!bytes)thFail('Hibás jelszó vagy sérült fájl.')
 const body=JSON.parse(new TextDecoder().decode(bytes))
 if(body.kind!==kind)thFail('A fájl típusa nem megfelelő.')
 return body.data
}

export const thEmpty=()=>({version:1,settings:{idleMin:TH_IDLE_DEFAULT,consent:false},clients:{}})
export const thSealVault=(vault,password)=>thSealJson('vault',TH_FORMAT,vault,password)
// Migráció: a 10.20 előtti tárolók (kiadott feladatok nélkül) adatvesztés nélkül, a `tasks` mező pótlásával töltődnek be.
export function thNormalizeVault(v){
 if(!v||typeof v!=='object'||typeof v.clients!=='object'||!v.clients)thFail('A tároló sérült.')
 v.settings={idleMin:TH_IDLE_DEFAULT,consent:false,...(v.settings||{})}
 for(const c of Object.values(v.clients)){
  if(!Array.isArray(c.sessions))c.sessions=[]
  if(!Array.isArray(c.assigned))c.assigned=[]
  if(!Array.isArray(c.results))c.results=[]
  if(!Array.isArray(c.tasks))c.tasks=[]
 }
 return v
}
export async function thOpenVault(file,password){
 return thNormalizeVault(await thOpenJson('vault',TH_FORMAT,file,password))
}

// Ügyfélazonosító: csak kód és álnév. Teljes név, e-mail, telefon, születési dátum nem tárolható.
const codeRe=/^[A-Za-z0-9][A-Za-z0-9-]{0,15}$/
export const thValidCode=c=>typeof c==='string'&&codeRe.test(c)
export function thCheckAlias(alias){
 const a=String(alias??'').trim()
 if(a.length>30)thFail('Az álnév legfeljebb 30 karakter.')
 if(/@|https?:|www\./i.test(a))thFail('Az álnév nem lehet e-mail-cím vagy hivatkozás.')
 if((a.match(/\d/g)||[]).length>=5)thFail('Az álnév nem tartalmazhat telefonszámot vagy dátumot.')
 return a
}
const thId=()=>'c'+Date.now().toString(36)+Array.from(crypto.getRandomValues(new Uint8Array(4)),b=>b.toString(16).padStart(2,'0')).join('')
export function thAddClient(vault,{code,alias=''}){
 if(!thValidCode(code))thFail('A kód 1–16 karakter lehet: betű, szám, kötőjel (pl. K-014).')
 const clean=thCheckAlias(alias)
 if(Object.values(vault.clients).some(c=>c.code.toLowerCase()===code.toLowerCase()))thFail('Ez a kód már létezik.')
 const id=thId()
 vault.clients[id]={id,code,alias:clean,created:Date.now(),sessions:[],assigned:[],results:[],tasks:[]}
 return id
}
const thClient=(vault,id)=>thHas(vault.clients,id)?vault.clients[id]:thFail('Ismeretlen ügyfél.')
const thTag=t=>String(t).trim().slice(0,30)
export function thAddSession(vault,cid,{date,minutes,tags=[],intensity,note='',next=''}){
 const c=thClient(vault,cid)
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))thFail('Az ülés dátuma ÉÉÉÉ-HH-NN.')
 const m=Number(minutes),i=intensity===''||intensity==null?null:Number(intensity)
 if(!Number.isFinite(m)||m<1||m>600)thFail('Az időtartam 1–600 perc.')
 if(i!==null&&!(Number.isInteger(i)&&i>=0&&i<=10))thFail('Az intenzitás 0–10 egész.')
 const s={id:'s'+Date.now().toString(36)+c.sessions.length,time:Date.now(),date,minutes:m,tags:tags.map(thTag).filter(Boolean).slice(0,8),intensity:i,note:String(note).slice(0,5000),next:String(next).slice(0,1000)}
 c.sessions.unshift(s)
 c.sessions.sort((a,b)=>b.date.localeCompare(a.date)||b.time-a.time)
 return s.id
}
export function thAssign(vault,cid,test){
 const c=thClient(vault,cid)
 if(!c.assigned.includes(test))c.assigned.push(test)
}
export function thUnassign(vault,cid,test){const c=thClient(vault,cid);c.assigned=c.assigned.filter(x=>x!==test)}
// Kitöltött kérdőív eredménye: csak a pontszámok és a sávok, a tételes válaszok nem maradnak meg.
export function thRecordResult(vault,cid,test,{d,h,crisis=[],ext}){
 const c=thClient(vault,cid)
 const r={id:'r'+Date.now().toString(36)+c.results.length,time:Date.now(),test,d:JSON.parse(JSON.stringify(d||{})),h:h||'',crisis:[...new Set(crisis)],...(ext?{ext:JSON.parse(JSON.stringify(ext))}:{})}
 c.results.unshift(r)
 return r.id
}
// Végleges törlés: az ügyfél minden adata kikerül a tárolóból. Az újrazárás (új só, új IV) felülírja a régi lezárt adatot.
export function thDeleteClient(vault,cid){
 thClient(vault,cid)
 delete vault.clients[cid]
}
export const thSortedClients=vault=>Object.values(vault.clients).sort((a,b)=>a.code.localeCompare(b.code,'hu'))
// Idősor: ugyanazon kérdőív ismételt kitöltései időrendben, az első mérőszám változásával.
export function thSeries(client,test){
 const rows=client.results.filter(r=>r&&r.test===test).sort((a,b)=>a.time-b.time)
 return rows.map((r,i)=>{
  const dd=thIsRec(r.d)?r.d:{},keys=Object.keys(dd).filter(k=>Array.isArray(dd[k])),first=keys[0]
  const num=a=>Number.isFinite(a?.[1])?a[1]:null
  const val=first?num(dd[first]):null,pd=i&&first&&thIsRec(rows[i-1].d)?rows[i-1].d[first]:null,prev=Array.isArray(pd)?num(pd):null
  return {id:r.id,time:r.time,label:first&&typeof dd[first][0]==='string'?dd[first][0]:'',value:val,change:prev==null||val==null?null:Math.round((val-prev)*100)/100}
 })
}

// Ügyfélenkénti export és import. Az exportfájl jelszóval védett, az importnál ütköző kód nem írható felül.
export const thExportClient=(vault,cid,password)=>thSealJson('client',TH_CLIENT_FORMAT,thClient(vault,cid),password)
export async function thImportClient(vault,file,password){
 const c=await thOpenJson('client',TH_CLIENT_FORMAT,file,password)
 if(!thValidCode(c?.code)||!Array.isArray(c.sessions)||!Array.isArray(c.results)||!Array.isArray(c.assigned))thFail('Az ügyfélfájl hibás.')
 thCheckAlias(c.alias)
 if(c.sessions.length>TH_MAX_SESSIONS||c.results.length>TH_MAX_RESULTS||c.assigned.length>TH_MAX_ASSIGNED||(Array.isArray(c.tasks)&&c.tasks.length>TH_MAX_TASKS))thFail('Az ügyfélfájl túl sok elemet tartalmaz (legfeljebb '+TH_MAX_SESSIONS+' ülés, '+TH_MAX_RESULTS+' eredmény, '+TH_MAX_TASKS+' feladat).')
 if(Object.values(vault.clients).some(x=>x.code.toLowerCase()===c.code.toLowerCase()))thFail('Ilyen kódú ügyfél már van a tárolóban.')
 const id=thId()
 vault.clients[id]={id,code:c.code,alias:c.alias||'',created:thTime(c.created),sessions:c.sessions.map(thImportSession).filter(Boolean),assigned:c.assigned.filter(t=>typeof t==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(t)),results:c.results.map(thImportResult).filter(Boolean),tasks:(Array.isArray(c.tasks)?c.tasks:[]).map(thImportTask).filter(Boolean)}
 return id
}

// Feladatkiadás és visszaadott fájl (F8). A feladatfájl és a visszaadott fájl is jelszóval titkosított, külön jelszóval.
// A feladat egyszer használható: a vissza nem vonható `nonce` az ügyfélnél tárolt kiadott feladatra mutat, a második betöltés elutasított.
// A visszaadott fájl csak pontszámokat és sávokat tartalmaz, tételes választ nem.
const thNonceRe=/^[0-9a-f]{32}$/,thTestRe=/^[A-Za-z0-9_-]{1,40}$/
const thCrisisKinds=['self-harm','severe-mood','substance']
// Importált elemek szűrése: csak a thAddSession, thRecordResult és thIssueTask által írt mezők maradnak meg; ismeretlen mező (pl. teljes név, e-mail) nem kerül a tárolóba.
const thJson=x=>JSON.parse(JSON.stringify(x))
// Idő: véges, pozitív és legfeljebb egy nappal a jövőben; minden más (pl. ±1e300, Date-tartományon kívüli) a mostani idő.
const thTime=t=>typeof t==='number'&&Number.isFinite(t)&&t>0&&t<=Date.now()+864e5?t:Date.now()
const thIsRec=x=>!!x&&typeof x==='object'&&!Array.isArray(x)
// Az eredmény `d` tábla: kulcs → [címke, érték, min, max]. Az érvénytelen elem kimarad; szöveg a számmezőkbe nem kerülhet.
function thCleanD(d){
 const out={}
 for(const [k,a] of Object.entries(d)){
  if(!/^[A-Za-z0-9_-]{1,40}$/.test(k)||k in Object.prototype||!Array.isArray(a)||a.length!==4||typeof a[0]!=='string'||![a[1],a[2],a[3]].every(x=>typeof x==='number'&&Number.isFinite(x)))continue
  out[k]=[a[0].slice(0,200),a[1],a[2],a[3]]
  if(Object.keys(out).length>=400)break
 }
 return out
}
function thImportSession(s){
 if(!s||typeof s!=='object'||!/^\d{4}-\d{2}-\d{2}$/.test(s.date||''))return null
 const m=Number(s.minutes),i=s.intensity==null?null:Number(s.intensity)
 if(!Number.isFinite(m)||m<1||m>600)return null
 return {id:String(s.id||'s'+Date.now().toString(36)).slice(0,40),time:thTime(s.time),date:s.date,minutes:m,tags:(Array.isArray(s.tags)?s.tags:[]).map(thTag).filter(Boolean).slice(0,8),intensity:i!==null&&Number.isInteger(i)&&i>=0&&i<=10?i:null,note:String(s.note??'').slice(0,5000),next:String(s.next??'').slice(0,1000)}
}
function thImportResult(r){
 if(!r||typeof r!=='object'||!thTestRe.test(r.test||'')||!thIsRec(r.d))return null
 return {id:String(r.id||'r'+Date.now().toString(36)).slice(0,40),time:thTime(r.time),test:r.test,d:thCleanD(r.d),h:String(r.h??'').slice(0,500),crisis:[...new Set((Array.isArray(r.crisis)?r.crisis:[]).filter(k=>thCrisisKinds.includes(k)))],...(thIsRec(r.ext)&&JSON.stringify(r.ext).length<=20000?{ext:thJson(r.ext)}:{})}
}
function thImportTask(t){
 if(!t||typeof t!=='object'||!thNonceRe.test(t.nonce||''))return null
 return {nonce:t.nonce,tests:(Array.isArray(t.tests)?t.tests:[]).filter(x=>thTestRe.test(x||'')).slice(0,60),issued:thTime(t.issued),used:t.used?thTime(t.used):null,revoked:!!t.revoked}
}
const thNonce=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
export async function thIssueTask(vault,cid,tests,password){
 const c=thClient(vault,cid)
 const list=[...new Set(tests)]
 if(!list.length||list.length>60||!list.every(t=>thTestRe.test(t)&&c.assigned.includes(t)))thFail('Csak a kiosztott kérdőívekből adhatsz ki feladatot.')
 const task={nonce:thNonce(),tests:list,issued:Date.now(),used:null,revoked:false}
 const file=await thSealJson('task',TH_TASK_FORMAT,{nonce:task.nonce,code:c.code,tests:list,issued:task.issued},password)
 c.tasks.push(task)
 return file
}
export function thRevokeTask(vault,cid,nonce){
 const t=thClient(vault,cid).tasks.find(x=>x.nonce===nonce)||thFail('Ismeretlen feladat.')
 if(t.used)thFail('A feladatot már felhasználták.')
 t.revoked=true
}
// Az ügyfél oldala: nincs tároló, a fájl megnyitása csak memóriában történik.
export async function thOpenTask(file,password){
 const d=await thOpenJson('task',TH_TASK_FORMAT,file,password)
 if(!d||!thNonceRe.test(d.nonce)||!thValidCode(d.code)||!Array.isArray(d.tests)||!d.tests.length||d.tests.length>60||!d.tests.every(t=>typeof t==='string'&&thTestRe.test(t)))thFail('A feladatfájl hibás.')
 return {nonce:d.nonce,code:d.code,tests:d.tests,issued:Number(d.issued)||0}
}
export function thCleanResult(r,allowed){
 if(!thIsRec(r)||typeof r.test!=='string'||!allowed.includes(r.test)||!thIsRec(r.d))thFail('A visszaadott eredmény hibás.')
 const d={}
 for(const [k,a] of Object.entries(r.d)){
  if(!/^[A-Za-z0-9_-]{1,40}$/.test(k)||k in Object.prototype||!Array.isArray(a)||a.length!==4||typeof a[0]!=='string'||a[0].length>200||![a[1],a[2],a[3]].every(Number.isFinite)||!(a[2]<a[3])||a[1]<a[2]-.001||a[1]>a[3]+.001)thFail('A visszaadott eredmény hibás.')
  d[k]=[a[0],a[1],a[2],a[3]]
 }
 if(!Object.keys(d).length||Object.keys(d).length>400)thFail('A visszaadott eredmény hibás.')
 const crisis=Array.isArray(r.crisis)?[...new Set(r.crisis)].filter(k=>thCrisisKinds.includes(k)):[]
 const out={test:r.test,d,h:typeof r.h==='string'?r.h.slice(0,2000):'',crisis}
 if(r.ext!=null){
  if(!thIsRec(r.ext)||JSON.stringify(r.ext).length>20000)thFail('A visszaadott eredmény hibás.')
  out.ext=JSON.parse(JSON.stringify(r.ext))
 }
 out.time=thTime(Number(r.time))
 return out
}
export async function thSealReturn(task,results,password){
 if(!Array.isArray(results)||!results.length)thFail('Nincs visszaadható eredmény.')
 const clean=results.map(r=>thCleanResult(r,task.tests))
 return thSealJson('return',TH_RETURN_FORMAT,{nonce:task.nonce,code:task.code,results:clean},password)
}
export async function thImportReturn(vault,file,password){
 const d=await thOpenJson('return',TH_RETURN_FORMAT,file,password)
 if(!d||!thNonceRe.test(d.nonce)||!Array.isArray(d.results)||!d.results.length||d.results.length>60)thFail('A visszaadott fájl hibás.')
 const c=Object.values(vault.clients).find(x=>Array.isArray(x.tasks)&&x.tasks.some(t=>t.nonce===d.nonce))||thFail('Ehhez a fájlhoz nincs kiadott feladat ebben a tárolóban.')
 const task=c.tasks.find(t=>t.nonce===d.nonce)
 if(c.code.toLowerCase()!==String(d.code).toLowerCase())thFail('A fájl kódja nem egyezik a feladat ügyfelével.')
 if(task.revoked)thFail('A feladatot visszavonták.')
 if(task.used)thFail('Ezt a feladatot már felhasználták: egy feladat egyszer használható.')
 const clean=d.results.map(r=>thCleanResult(r,task.tests))
 for(const r of clean){
  const id=thRecordResult(vault,c.id,r.test,{d:r.d,h:r.h,crisis:r.crisis,ext:r.ext})
  const row=c.results.find(x=>x.id===id);row.time=r.time;row.via='file'
 }
 task.used=Date.now()
 return {cid:c.id,count:clean.length,crisis:[...new Set(clean.flatMap(r=>r.crisis))]}
}

// Inaktivitási zárolás. A hívó köti be az eseményeket (touch), a lejáratkor onLock fut.
export function thIdleLock(minutes,onLock,{setTimer=setTimeout,clearTimer=clearTimeout}={}){
 let timer=null
 const ms=Math.max(1,Number(minutes)||TH_IDLE_DEFAULT)*60000
 const touch=()=>{if(timer)clearTimer(timer);timer=setTimer(()=>{timer=null;onLock()},ms)}
 const stop=()=>{if(timer)clearTimer(timer);timer=null}
 touch()
 return {touch,stop,ms}
}

// Optimista verziókezelés (10.67). A tároló egy `rev` számlálót őriz a lezárt rekord MELLETT (külön kulcs ugyanabban az
// objektumtárolóban), így a lezárt fájl és a titkosítás nem változik. Rev nélküli (10.67 előtti) tároló betöltésekor rev=0.
// Mentéskor a tárolt rev-nek egyeznie kell azzal, amelyből a fül dolgozott; eltérésnél ThConflict, felülírás nincs.
export const TH_CHANNEL='psyche-therapist-rev'
export class ThConflict extends Error{
 constructor(msg='Másik lapon módosult a terapeutamód tárolója. A mentés leállt, hogy ne vesszen el adat.'){super(msg);this.name='ThConflict'}
}
const thRevOf=x=>Number.isInteger(x)&&x>=0?x:0

// Külön IndexedDB-adatbázis, amely csak a lezárt tárolót (és a rev számlálót) őrzi. Az `idb` és a `channel` paraméter tesztben cserélhető.
// A BroadcastChannel azonos eredetű, hálózatot nem használ, és csak a rev számot küldi (adatot soha).
export function thOpenStore(idb=globalThis.indexedDB,{channel}={}){
 const ch=channel!==undefined?channel:(idb===globalThis.indexedDB&&typeof BroadcastChannel==='function'?new BroadcastChannel(TH_CHANNEL):null)
 const open=()=>new Promise((ok,no)=>{
  const req=idb.open(TH_DB,1)
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('vault'))req.result.createObjectStore('vault')}
  req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)
 })
 const withDb=async fn=>{
  const db=await open()
  try{return await new Promise((ok,no)=>{
   const tx=db.transaction('vault','readwrite'),store=tx.objectStore('vault');let out
   tx.oncomplete=()=>ok(out);tx.onerror=()=>no(tx.error);tx.onabort=()=>no(tx.error||new Error('A mentés megszakadt.'))
   fn(store,tx,v=>{out=v})
  })}finally{db.close()}
 }
 const notify=rev=>{try{ch?.postMessage({rev})}catch{/* az értesítés nem kritikus */}}
 return {
  // régi API: csak a lezárt rekord
  load:()=>withDb((s,tx,set)=>{const g=s.get('sealed');g.onsuccess=()=>set(g.result)}),
  // lezárt rekord és rev egy tranzakcióban
  read:()=>withDb((s,tx,set)=>{const o={sealed:undefined,rev:0};const a=s.get('sealed'),b=s.get('rev');a.onsuccess=()=>{o.sealed=a.result};b.onsuccess=()=>{o.rev=thRevOf(b.result)};set(o)}),
  // expected===undefined: régi hívó, nincs ellenőrzés (a rev ettől még nő)
  async save(sealed,expected){
   let next=0,clash=false
   try{
    await withDb((s,tx)=>{
     const g=s.get('rev')
     g.onsuccess=()=>{
      const cur=thRevOf(g.result)
      if(expected!==undefined&&cur!==expected){clash=true;tx.abort();return}
      next=cur+1;s.put(sealed,'sealed');s.put(next,'rev')
     }
    })
   }catch(e){if(clash)throw new ThConflict();throw e}
   notify(next);return next
  },
  // a törlés is növeli a rev-et, hogy egy régi állapotú lap ne írhasson vissza
  async wipe(){
   let next=0
   await withDb((s,tx)=>{const g=s.get('rev');g.onsuccess=()=>{next=thRevOf(g.result)+1;s.delete('sealed');s.put(next,'rev')}})
   notify(next);return next
  },
  onChange:cb=>{if(ch)ch.onmessage=e=>{const r=e?.data?.rev;if(Number.isInteger(r))cb(r)}},
  close:()=>{try{ch?.close()}catch{/* már zárva */}}
 }
}

// Háromutas összefésülés ütközésnél: `base` a fül utolsó ismert közös állapota, `local` a fül (nem mentett) állapota,
// `remote` a tárolóban lévő, másik lap által mentett állapot. Szabályok: új elem mindkét oldalról megmarad; a helyben
// törölt elem törölt marad; a másik lapon végleg törölt ügyfél nem támad fel (a törlés végleges); egyező azonosítójú,
// de különböző új elem új azonosítót kap, és ütköző új kód -2, -3… utótagot (így semmi nem vész el, a kód nem duplázódik).
export function thMergeVaults(base,local,remote){
 const B=thNormalizeVault(thJson(base||thEmpty())),L=thNormalizeVault(thJson(local)),R=thNormalizeVault(thJson(remote))
 const notes=[]
 const out=thJson(R)
 for(const k of Object.keys(L.settings))if(JSON.stringify(L.settings[k])!==JSON.stringify(B.settings[k]))out.settings[k]=L.settings[k]
 const byKey=(arr,key)=>new Map(arr.map(x=>[x[key],x]))
 const unionList=(b,l,r,key,order)=>{
  const bm=byKey(b,key),lm=byKey(l,key),rm=byKey(r,key),res=r.map(x=>x)
  for(const [id] of bm)if(!lm.has(id))res.splice(0,res.length,...res.filter(x=>x[key]!==id))
  for(const [id,item] of lm){
   if(bm.has(id)||(rm.has(id)&&JSON.stringify(rm.get(id))===JSON.stringify(item)))continue
   if(rm.has(id)){let n=2;let nid=id+'x'+n;while(rm.has(nid)||lm.has(nid))nid=id+'x'+(++n);res.push({...item,[key]:nid})}
   else res.push(item)
  }
  return order?res.sort(order):res
 }
 for(const id of Object.keys(L.clients)){
  if(thHas(B.clients,id)&&!thHas(R.clients,id))continue
  if(!thHas(B.clients,id)&&!thHas(R.clients,id)){
   const c=thJson(L.clients[id]);let code=c.code,n=2
   while(Object.values(out.clients).some(x=>x.code.toLowerCase()===code.toLowerCase())){const suf='-'+n++;code=c.code.slice(0,16-suf.length)+suf}
   if(code!==c.code){notes.push(c.code+' → '+code);c.code=code}
   out.clients[id]=c
  }
 }
 for(const id of Object.keys(R.clients)){
  const r=out.clients[id],l=thHas(L.clients,id)?L.clients[id]:undefined,b=thHas(B.clients,id)?B.clients[id]:undefined
  if(b&&!l){delete out.clients[id];continue}
  if(!l)continue
  const bb=b||{sessions:[],assigned:[],results:[],tasks:[]}
  for(const f of ['code','alias','created'])if(b&&JSON.stringify(l[f])!==JSON.stringify(b[f]))r[f]=l[f]
  r.sessions=unionList(bb.sessions,l.sessions,r.sessions,'id',(x,y)=>y.date.localeCompare(x.date)||y.time-x.time)
  r.results=unionList(bb.results,l.results,r.results,'id',(x,y)=>y.time-x.time)
  const lt=new Map(l.tasks.map(t=>[t.nonce,t]))
  r.tasks=unionList(bb.tasks,l.tasks,r.tasks,'nonce').map(t=>{const o=lt.get(t.nonce);return o?{...t,used:t.used??o.used??null,revoked:!!(t.revoked||o.revoked)}:t})
  const gone=new Set(bb.assigned.filter(t=>!l.assigned.includes(t)))
  r.assigned=[...new Set([...r.assigned,...l.assigned.filter(t=>!bb.assigned.includes(t))])].filter(t=>!gone.has(t))
 }
 return {vault:out,notes}
}

