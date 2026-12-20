import {tests} from './engine.mjs'
import {catalog} from './catalog.mjs'
import {ensureTest} from './loader.mjs'
import {KEY_RE,PROGRESS_RE,parseProgress,fmtProgress} from './src/core/progress.mjs'
function requireValid(value){if(!value)throw Error('Érvénytelen PSYCHE-mentés')}
function record(x){return !!x&&typeof x==='object'&&!Array.isArray(x)}
function moment(t){return Number.isSafeInteger(t)&&t>0&&t<=8640000000000000}
function studioState50(s){
 requireValid(record(s)&&['books','steps','ladder','focus'].every(k=>Array.isArray(s[k])))
 for(const k of ['books','steps'])requireValid(s[k].every(x=>typeof x==='string'&&x.length<=160))
 for(const k of ['ladder','focus'])requireValid(s[k].every(x=>record(x)&&typeof x.text==='string'&&x.text.length<=600&&typeof x.done==='boolean'&&(k!=='ladder'||Number.isInteger(x.level)&&x.level>=1&&x.level<=10)))
 requireValid(s.focus.filter(x=>!x.done).length<=3)
 return {books:[...new Set(s.books)],steps:[...new Set(s.steps)],ladder:s.ladder.map(({text,level,done})=>({text,level,done})),focus:s.focus.map(({text,done})=>({text,done}))}
}
function mergeStudio50(a,b){
 const res={}
 for(const k of ['books','steps'])res[k]=[...new Set([...(a?.[k]||[]),...(b?.[k]||[])])]
 for(const k of ['ladder','focus']){
  res[k]=[...(a?.[k]||[])]
  for(const entry of b?.[k]||[])if(!res[k].some(x=>x.text===entry.text&&x.done===entry.done&&x.level===entry.level))res[k].push(entry)
 }
 requireValid(res.focus.filter(x=>!x.done).length<=3)
 return res
}
// Pontozási verzió kérdőívenként: a kotodes 2-es verziója (10.71) javította a mentalizáció és a szerzett biztonság fordított pontozását.
export const ROUTE_LENS=[7,14,30]
// 10.96 · az útvonal-bejegyzés opcionális `meta` mezője; a modul nem külön fájl, hogy az induló modulok száma ne nőjön (a lusta útvonalnézet innen olvassa)
// A régi `{time,text,values}` alak változatlan, a `meta` nélküli bejegyzés érvényes marad.
// Régi alkalmazásverzió a `meta` mezőt az olvasáskor eldobja, a bejegyzés többi része (kulcs, values, text) betölthető marad.
//  paused   ÉÉÉÉ-HH-NN: a szünet kezdőnapja (hiányzik, ha a program fut)
//  skip     egész szám: a korábbi szünetek napjainak összege (a „mai nap” számításából kimarad)
//  goal     napi cél, rövid szabad szöveg (≤ 200)
//  practice gyakorlat: a program egyik lépésének címe vagy saját szöveg (≤ 200)
//  min      időkeret percben (1–600)
//  refl     opcionális reflexió napok szerint: {"0": "szöveg"} (a kulcs a nap sorszáma 0-tól, ≤ 1000 karakter, a program hosszáig)
const DAY_RE66=/^\d{4}-\d\d-\d\d$/
const realDay=s=>typeof s==='string'&&DAY_RE66.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
const isObj66=x=>!!x&&typeof x==='object'&&!Array.isArray(x)
export const META_KEYS66=['paused','skip','goal','practice','min','refl']
export function metaValid66(m,len){
 if(!isObj66(m))return false
 if(!Object.keys(m).every(k=>META_KEYS66.includes(k)))return false
 if('paused' in m&&!realDay(m.paused))return false
 if('skip' in m&&!(Number.isInteger(m.skip)&&m.skip>=0&&m.skip<=36500))return false
 for(const k of ['goal','practice'])if(k in m&&!(typeof m[k]==='string'&&m[k].length<=200))return false
 if('min' in m&&!(Number.isInteger(m.min)&&m.min>=1&&m.min<=600))return false
 if('refl' in m){
  if(!isObj66(m.refl))return false
  for(const [i,t] of Object.entries(m.refl))if(!(/^\d{1,2}$/.test(i)&&+i<len&&typeof t==='string'&&t.length<=1000))return false
 }
 return true
}
// Tiszta másolat: üres értékek elmaradnak, így a „semmi nem kötelező” a tárolásban is igaz; üres meta helyett undefined
export function cleanMeta66(m,len){
 if(!isObj66(m))return undefined
 const o={}
 if(realDay(m.paused))o.paused=m.paused
 if(Number.isInteger(m.skip)&&m.skip>0)o.skip=Math.min(m.skip,36500)
 for(const k of ['goal','practice'])if(typeof m[k]==='string'&&m[k].trim())o[k]=m[k].trim().slice(0,200)
 if(Number.isInteger(m.min)&&m.min>=1&&m.min<=600)o.min=m.min
 if(isObj66(m.refl)){
  const r={}
  for(const [i,t] of Object.entries(m.refl))if(/^\d{1,2}$/.test(i)&&+i<len&&typeof t==='string'&&t.trim())r[i]=t.trim().slice(0,1000)
  if(Object.keys(r).length)o.refl=r
 }
 return Object.keys(o).length?o:undefined
}
// Két oldal meta-ja egyesítésnél: a szüneteltetés állapota (paused, skip) a frissebb oldalé; a többi mezőnél a helyi érték nyer, a hiányzót a fájl pótolja;
// a reflexiók napok szerint egyesülnek. Ismételt egyesítés ugyanazt adja.
export function mergeMeta66(cur,inc,len,curNewer=true){
 const a=cleanMeta66(cur,len),b=cleanMeta66(inc,len)
 if(!a||!b)return a||b
 const o={...b,...a}
 if(b.refl||a.refl)o.refl={...b.refl,...a.refl}
 const win=curNewer?a:b
 delete o.paused;delete o.skip
 if(win.paused)o.paused=win.paused
 o.skip=win.skip||0
 return cleanMeta66(o,len)
}
export const scoringRevision=id=>id==='kotodes'?2:1
export function migrate7(data){
 for(const r of data.history)if(r.revision==null)r.revision=1
 return data
}
// 10.x · tűrő betöltés és átvezetett mezők
// A tűrő mód (`{tolerant:true}`) a feloldásnál fut: a jelenlegi kérdőív-definíciókkal nem egyező (vagy más okból érvénytelen) rekord nem dob hibát,
// hanem a `quarantine` tömbbe kerül ({kind,key?,value}), onnan mentéskor, exportkor és következő feloldáskor is visszajön, és sosem jelenik meg adatként.
// A biztonsági ellenőrzések (tiltott kulcsok, mélység, méret) a tűrő módban is szigorúak. A szigorú mód (import) változatlanul hibát dob.
export const KNOWN_TOP=['version','drafts','history','notes','goals','favorites','log','studio','capsules','quarantine']
// 11.00 · időkapszula: opcionális `capsules` tömb {time,open,text,opened?,reflection?,rtime?}; a lezárás felületi, nem kriptográfiai (lásd src/features/time-capsule.mjs)
export const CAPSULE_MAX_ITEMS=200,CAPSULE_TEXT_MAX=8000,CAPSULE_REFL_MAX=2000
const CAPSULE_KEYS=['time','open','text','opened','reflection','rtime']
const validDay=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d&&d>='2000-01-01'&&d<='2200-12-31'
export function cleanCapsule(x){
 if(!record(x)||!Object.keys(x).every(k=>CAPSULE_KEYS.includes(k)))return null
 if(!moment(x.time)||!validDay(x.open)||typeof x.text!=='string'||!x.text.trim()||x.text.length>CAPSULE_TEXT_MAX)return null
 if(x.opened!==undefined&&!moment(x.opened))return null
 if(x.reflection!==undefined&&(typeof x.reflection!=='string'||!x.reflection.trim()||x.reflection.length>CAPSULE_REFL_MAX||x.opened===undefined))return null
 if(x.rtime!==undefined&&(!moment(x.rtime)||x.reflection===undefined))return null
 return Object.fromEntries(CAPSULE_KEYS.filter(k=>x[k]!==undefined).map(k=>[k,x[k]]))
}
const EXTRA_KEY_RE=/^[A-Za-z][A-Za-z0-9_-]{0,39}$/
export const EXTRA_MAX_KEYS=32,EXTRA_MAX_BYTES=4*1024*1024,QUARANTINE_MAX_BYTES=16*1024*1024,QUARANTINE_MAX_ITEMS=5000
export const QUARANTINE_KINDS=['draft','history','notes','goals','favorites','log','studio','extra']
// JSON-biztos érték: nincs __proto__/constructor/prototype kulcs, véges szám, korlátos mélység
function jsonSafe(v,depth=0){
 if(depth>40)return false
 if(v===null||typeof v==='string'||typeof v==='boolean')return true
 if(typeof v==='number')return Number.isFinite(v)
 if(Array.isArray(v))return v.every(x=>jsonSafe(x,depth+1))
 if(record(v))return Object.keys(v).every(k=>k!=='__proto__'&&k!=='constructor'&&k!=='prototype')&&Object.values(v).every(x=>jsonSafe(x,depth+1))
 return false
}
const sizeOf=v=>JSON.stringify(v).length
function readQuarantine(list){
 requireValid(Array.isArray(list)&&list.length<=QUARANTINE_MAX_ITEMS)
 const out=[],seen=new Set()
 for(const x of list){
  requireValid(record(x)&&QUARANTINE_KINDS.includes(x.kind)&&(x.key===undefined||typeof x.key==='string'&&x.key.length<=200)&&x.value!==undefined&&jsonSafe(x.value))
  const row={kind:x.kind,...(x.key!==undefined?{key:x.key}:{}),value:structuredClone(x.value)},id=JSON.stringify(canon(row))
  if(!seen.has(id)){seen.add(id);out.push(row)}
 }
 requireValid(sizeOf(out)<=QUARANTINE_MAX_BYTES)
 return out
}
// A korábban félretett rekordok visszakerülnek a gyűjteményekbe, és újra végigmennek az ellenőrzésen: ha a definíciók közben visszaálltak, újra érvényesek.
function reinject(file){
 const f={...file,drafts:{...file.drafts},history:[...file.history],notes:[...file.notes],...(Array.isArray(file.favorites)?{favorites:[...file.favorites]}:{}),...(Array.isArray(file.goals)?{goals:[...file.goals]}:{}),...(record(file.log)?{log:{...file.log}}:{}),...(Array.isArray(file.capsules)?{capsules:[...file.capsules]}:{})}
 const keep=[]
 for(const x of readQuarantine(file.quarantine)){
  const {kind,key,value}=x
  if(kind==='draft'&&key&&!(key in f.drafts))f.drafts[key]=value
  else if(kind==='history'&&Array.isArray(f.history))f.history.push(value)
  else if(kind==='notes')f.notes.push(value)
  else if(kind==='goals'&&f.goals)f.goals.push(value)
  else if(kind==='favorites'&&f.favorites)f.favorites.push(value)
  else if(kind==='log'&&key&&f.log&&!(key in f.log))f.log[key]=value
  else if(kind==='extra'&&key==='capsules'&&record(value)&&(f.capsules===undefined||Array.isArray(f.capsules)))f.capsules=[...(f.capsules||[]),value]
  else keep.push(x)
 }
 return {file:f,keep}
}
export function readProfile(file,opts={}){
 const tolerant=!!opts.tolerant
 requireValid(record(file)&&file.version===1&&record(file.drafts)&&Array.isArray(file.history)&&Array.isArray(file.notes))
 let held=[]
 if(file.quarantine!==undefined){
  if(tolerant){const r=reinject(file);file=r.file;held=r.keep}
  else held=readQuarantine(file.quarantine)
 }
 const q=[...held]
 function attempt(kind,key,value,fn){
  if(!tolerant)return fn()
  try{return fn()}catch(e){
   if(!record(value)&&!Array.isArray(value)&&typeof value!=='string'&&typeof value!=='number'&&typeof value!=='boolean'&&value!==null)throw e
   if(!jsonSafe(value))throw Error('Érvénytelen PSYCHE-mentés: nem biztonságos tartalom')
   q.push({kind,...(key!=null?{key}:{}),value:structuredClone(value)})
  }
 }
 const drafts={}
 for(const [id,d] of Object.entries(file.drafts))attempt('draft',id,d,()=>{
  requireValid(Object.hasOwn(catalog,id)&&record(d)&&record(d.a))
  const t=tests[id],a={}
  requireValid(Number.isInteger(d.pos)&&d.pos>=0&&d.pos<t.items.length)
  for(const [k,v] of Object.entries(d.a)){
   const i=t.items[Number(k)-1]
   requireValid(i&&String(i.n)===k&&Number.isInteger(v)&&v>=0&&v<t.options(i).length)
   a[k]=v
  }
  const flags=d.flags??[]
  requireValid(Array.isArray(flags)&&flags.every(n=>Number.isInteger(n)&&n>=1&&n<=t.items.length))
  drafts[id]={a,pos:d.pos,updated:moment(d.updated)?d.updated:0}
  if(d.flags!=null)drafts[id].flags=[...new Set(flags)].sort((a,b)=>a-b)
 })
 const seen=new Set()
 const history=file.history.map(x=>attempt('history',null,x,()=>{
  requireValid(record(x)&&moment(x.time)&&!seen.has(x.time)&&typeof x.id==='string'&&Object.hasOwn(catalog,x.id)&&record(x.d))
  requireValid((x.h==null||typeof x.h==='string')&&typeof x.safety==='boolean')
  const d={}
  for(const [k,a] of Object.entries(x.d)){
   requireValid(/^[A-Za-z0-9_-]+$/.test(k)&&!(k in Object.prototype)&&Array.isArray(a)&&a.length===4)
   const [label,v,lo,hi]=a
   requireValid(typeof label==='string'&&[v,lo,hi].every(Number.isFinite)&&lo<hi&&v>=lo-.001&&v<=hi+.001)
   d[k]=a
  }
  const row={time:x.time,id:x.id,h:x.h,d,safety:x.safety}
  if(x.revision!=null){requireValid(x.revision===1||(x.revision===2&&x.id==='kotodes'));row.revision=x.revision}
  if(x.id==='kotodes'&&x.detail!=null){
   requireValid(Array.isArray(x.detail)&&x.detail.length===23&&x.detail.every((n,i)=>i<12?Number.isFinite(n)&&n>=0&&n<=100:typeof n==='boolean'))
   row.detail=x.detail.slice()
  }
  if(x.ext!=null){
   // YSQ kiegészítő mutató: skálánként az 5–6-os válaszok száma és a tételek száma (nem határérték)
   requireValid(x.id==='ysq'&&record(x.ext)&&record(x.ext.high))
   const high={}
   for(const [k,v] of Object.entries(x.ext.high)){
    requireValid(/^[a-z]{2}$/.test(k)&&Array.isArray(v)&&v.length===2&&Number.isInteger(v[0])&&Number.isInteger(v[1])&&v[0]>=0&&v[0]<=v[1]&&v[1]<=50)
    high[k]=[v[0],v[1]]
   }
   row.ext={high}
  }
  if(x.id==='imago'&&x.x!=null){
   requireValid(record(x.x))
   row.x={}
   for(const k of ['need','wound','neg']){
    const values=x.x[k]
    requireValid(Array.isArray(values)&&values.length<=3&&values.every(v=>typeof v==='string'&&v.length<=800))
    row.x[k]=values.slice()
   }
  }
  seen.add(x.time)
  return row
 })).filter(Boolean)
 const notes=file.notes.map(x=>attempt('notes',null,x,()=>{
  requireValid(record(x)&&moment(x.time)&&(x.id===null||typeof x.id==='string'&&Object.hasOwn(catalog,x.id))&&typeof x.text==='string')
  const note={time:x.time,id:x.id,text:x.text}
  if(x.step!=null){requireValid(x.id&&Number.isInteger(x.step)&&x.step>=0&&x.step<7);note.step=x.step}
  return note
 })).filter(Boolean)
 const favRaw=file.favorites??[]
 requireValid(Array.isArray(favRaw))
 const favorites=favRaw.filter(k=>attempt('favorites',null,k,()=>{requireValid(typeof k==='string'&&Object.hasOwn(catalog,k));return true}))
 const goalsRaw=file.goals??[]
 requireValid(Array.isArray(goalsRaw))
 const goals=goalsRaw.filter(g=>attempt('goals',null,g,()=>{requireValid(record(g)&&moment(g.time)&&typeof g.id==='string'&&Object.hasOwn(catalog,g.id)&&typeof g.done==='boolean'&&typeof g.text==='string'&&g.text.length<=250&&typeof g.due==='string'&&/^(?:\d{4,}-\d\d-\d\d)?$/.test(g.due));return true}))
 const log={}
 if(file.log!=null){
  requireValid(record(file.log))
  for(const [key,x] of Object.entries(file.log))attempt('log',key,x,()=>{
   // 10.77 · ismeretlen, de épp alakú napló-kulcs: valószínűleg újabb kiadás mentése; a fájlt nem fogadjuk el (nem dobunk el adatot csendben), de az üzenet megmondja az okot
   if(!/^(day|wheel|exercise|custom|checkin|route)-/.test(key)&&!KEY_RE.test(key)&&/^[a-z][a-z0-9]*-[0-9a-z-]+$/.test(key)&&record(x))throw Error('Érvénytelen PSYCHE-mentés: ismeretlen napló-kulcs ('+key.split('-')[0]+'-…), a fájl újabb kiadásból származhat; frissítsd az alkalmazást')
   requireValid((/^(day|wheel|exercise|custom|checkin|route)-[0-9-]+$/.test(key)||KEY_RE.test(key)&&Object.hasOwn(catalog,key.slice(5).split('.')[0]))&&record(x)&&(moment(x.time)||key.startsWith('exercise-7-')&&Number.isSafeInteger(x.time)&&x.time>=-2209075200000&&x.time<=0)&&typeof x.text==='string'&&x.text.length<=8000&&Array.isArray(x.values)&&x.values.length<=30&&x.values.every(v=>Number.isInteger(v)&&v>=0&&v<=10))
   requireValid(!key.startsWith('day-')||x.values.length===7)
   requireValid(!key.startsWith('wheel-')||x.values.length===8)
   requireValid(!key.startsWith('checkin-')||x.values.length===3)
   // 10.65 · 14 napos útvonal: `route-ÉÉÉÉ-HH-NN` (kezdőnap), values = 14 elem (0 = nincs kész, 1 = kész), text = útvonal-azonosító
   // 10.85 · az útvonal hossza 7, 14 vagy 30 nap lehet (a hossz a values hossza); a 14 napos mentések változatlanul érvényesek
   // 10.90 · J6: a 7 és 30 napos útvonal kulcsa hossz-utótagot kap (`route-ÉÉÉÉ-HH-NN-7`, `-30`), az utótag a values hosszával egyezik; a régi, utótag nélküli kulcsok (14, korábban 7/30 is) érvényesek maradnak
   requireValid(!key.startsWith('route-')||ROUTE_LENS.includes(x.values.length)&&x.values.every(v=>v<=1)&&/^[a-z0-9]{1,12}$/.test(x.text)&&(key.length===16||key.endsWith('-'+x.values.length)&&/^route-\d{4}-\d\d-\d\d-(?:7|30)$/.test(key)))
   // 10.96 · opcionális `meta` (szüneteltetés, napi cél, gyakorlat, időkeret, reflexió): csak útvonalon, ismert mezőkkel; a `meta` nélküli (régi) bejegyzés változatlanul érvényes
   requireValid(x.meta===undefined||key.startsWith('route-')&&metaValid66(x.meta,x.values.length))
   if(key.startsWith('day-')||key.startsWith('wheel-')||key.startsWith('checkin-')||key.startsWith('route-')){
    const day=key.startsWith('route-')?key.slice(6,16):key.slice(key.indexOf('-')+1)
    requireValid(/^\d{4}-\d\d-\d\d$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day)
   }else if(key.startsWith('exercise-'))requireValid(/^exercise-(?:[0-9]|1\d)-\d+$/.test(key))
   else if(key.startsWith('read-'))requireValid(PROGRESS_RE.test(x.text)&&x.values.length===0)
   else requireValid(key==='custom-0'||/^custom-1-\d+$/.test(key)&&Object.hasOwn(catalog,x.text)||key==='custom-2'&&x.values.length===3&&x.values.every(v=>v<=1)||/^custom-3-[0-2]$/.test(key)&&x.values.length===0)
   log[key]={time:x.time,text:x.text,values:x.values,...(x.meta!==undefined&&cleanMeta66(x.meta,x.values.length)?{meta:cleanMeta66(x.meta,x.values.length)}:{})}
  })
 }
 let capsules
 if(file.capsules!==undefined){
  const raw=file.capsules
  if(Array.isArray(raw)){
   capsules=[];const times=new Set()
   for(const c of raw)attempt('extra','capsules',c,()=>{
    const y=cleanCapsule(c)
    requireValid(y&&!times.has(y.time)&&capsules.length<CAPSULE_MAX_ITEMS)
    times.add(y.time);capsules.push(y)
   })
   capsules.sort((a,b)=>b.time-a.time)
  }else attempt('extra','capsules',raw,()=>requireValid(false))
 }
 let studio
 if(file.studio)attempt('studio',null,file.studio,()=>{studio=studioState50(file.studio)})
 // ismeretlen legfelső szintű mezők: kulcs- és méretkorláttal változatlanul átvezetve (újabb kiadás mezője nem vész el)
 const extra={}
 const extraKeys=Object.keys(file).filter(k=>!KNOWN_TOP.includes(k))
 requireValid(extraKeys.length<=EXTRA_MAX_KEYS)
 for(const k of extraKeys){
  requireValid(EXTRA_KEY_RE.test(k)&&!(k in Object.prototype)&&jsonSafe(file[k]))
  extra[k]=structuredClone(file[k])
 }
 requireValid(sizeOf(extra)<=EXTRA_MAX_BYTES)
 requireValid(q.length<=QUARANTINE_MAX_ITEMS&&sizeOf(q)<=QUARANTINE_MAX_BYTES)
 return {...extra,...(studio?{studio}:{}),...(capsules?{capsules}:{}),...(q.length?{quarantine:readQuarantine(q)}:{}),...(file.log?{log}:{}),favorites:[...new Set(favorites)],drafts,history,notes,goals:goals.map(({time,id,text,due,done})=>({time,id,text,due,done}))}
}
// A napló összefésülésénél a meglévő érték nyer, kivéve az olvasási haladást: ott a két oldal elolvasott részei egyesülnek.
function mergeLog(current={},incoming={}){
 const log={...incoming,...current}
 for(const k of Object.keys(log)){
  if(!incoming[k]||!current[k])continue
  if(k.startsWith('route-')){
   // a két oldal kész napjai egyesülnek
   // eltérő hosszú vagy azonosítójú útvonal ugyanazon a kezdőnapon: nem keverjük össze, a helyi marad (a fájl útvonala a fájlban megmarad)
   if(current[k].values.length!==incoming[k].values.length||current[k].text!==incoming[k].text)continue
   const meta=mergeMeta66(current[k].meta,incoming[k].meta,current[k].values.length,current[k].time>=incoming[k].time)
   log[k]={time:Math.max(current[k].time,incoming[k].time),text:current[k].text,values:current[k].values.map((v,i)=>Math.max(v,incoming[k].values[i]||0)),...(meta?{meta}:{})}
   continue
  }
  if(!KEY_RE.test(k))continue
  const a=parseProgress(current[k].text),b=parseProgress(incoming[k].text)
  log[k]={time:Math.max(current[k].time,incoming[k].time),text:fmtProgress({s:new Set([...a.s,...b.s]),e:new Set([...a.e,...b.e])}),values:[]}
 }
 return log
}
const canon=x=>Array.isArray(x)?x.map(canon):record(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x
const same=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b))
const draftBody=d=>({a:d.a,pos:d.pos,flags:d.flags||[]})
const answers=d=>Object.keys(d.a).length
// Piszkozatok tartalom szerinti összevetése. Azonos válaszok (az `updated`, a pozíció és a jelölés nem számít): nincs teendő.
// Ha nincs ellentmondó válasz (azonos tételre azonos érték), az egyesítés a két oldal válaszainak uniója, így semmi nem vész el.
// Ha ugyanarra a tételre eltér a válasz: ütközés. Az automatikus nyertes a több válaszú, azonos számnál a (mindkét oldalon megadott, eltérő) frissebb `updated`;
// egyébként nincs automatikus nyertes, és az import-előnézetben választani kell.
export function draftConflicts(current,incoming){
 const out=[]
 for(const [id,inc] of Object.entries(incoming.drafts||{})){
  const cur=current.drafts?.[id]
  if(!cur||same(cur.a,inc.a))continue // azonos válaszok: a pozíció és a jelölés eltérése nem tartalmi ütközés, a helyi marad
  const clash=Object.keys(inc.a).filter(k=>k in cur.a&&cur.a[k]!==inc.a[k]).map(Number).sort((a,b)=>a-b)
  const info=d=>({n:answers(d),updated:d.updated||0,pos:d.pos})
  let auto=null
  if(clash.length){
   if(answers(cur)!==answers(inc))auto=answers(inc)>answers(cur)?'file':'local'
   else if(cur.updated>0&&inc.updated>0&&cur.updated!==inc.updated)auto=inc.updated>cur.updated?'file':'local'
  }
  out.push({id,kind:clash.length?'clash':'union',local:info(cur),file:info(inc),clash,auto,needsChoice:!!clash.length&&!auto})
 }
 return out
}
const mergeFlags=(a,b)=>[...new Set([...(a||[]),...(b||[])])].sort((x,y)=>x-y)
// 10.80 · tételenkénti egyesítés: a csak egy oldalon lévő válasz mindig megmarad, a jelölések rendezett uniója egyesül.
// choices[id] lehet 'local'|'file' (az adott piszkozat összes vitás tételére) vagy {tételszám:'local'|'file'} (tételenként).
function mergeDrafts(current={},incoming={},choices={}){
 const res={}
 for(const [id,d] of Object.entries(incoming))res[id]=structuredClone(d)
 for(const [id,cur] of Object.entries(current)){
  const inc=incoming[id]
  if(!inc){res[id]=structuredClone(cur);continue}
  const [c]=draftConflicts({drafts:{[id]:cur}},{drafts:{[id]:inc}})
  const flags=mergeFlags(cur.flags,inc.flags)
  if(!c){ // azonos válaszok: a helyi marad, de a fájlban lévő jelölések is bekerülnek
   res[id]=structuredClone(cur)
   if(flags.length!==(cur.flags||[]).length)res[id].flags=flags
   continue
  }
  const pick=choices[id]||c.auto||'local',perItem=record(pick)?pick:null
  const side=q=>(perItem?perItem[q]:pick)||c.auto||'local'
  const a={...inc.a,...cur.a}
  for(const q of c.clash)a[q]=(side(q)==='file'?inc:cur).a[q]
  const fileWins=c.clash.length&&c.clash.filter(q=>side(q)==='file').length*2>c.clash.length
  const m={a,pos:c.kind==='union'?Math.max(cur.pos,inc.pos):(fileWins?inc:cur).pos,updated:Math.max(cur.updated||0,inc.updated||0)}
  if(flags.length||cur.flags||inc.flags)m.flags=flags
  res[id]=m
 }
 return res
}
// 10.81 · az import terve tiszta függvényből: ugyanezt használja az előnézet, az alkalmazás gomb és a teszt (nincs DOM, nincs írás).
// found = draftConflicts(current,data); choices = {piszkozat: 'local'|'file'|{tétel:'local'|'file'}}
export function planImport(current,data,choices={},found=draftConflicts(current,data)){
 // 10.91 · J5: az automatikus nyertes csak javaslat (c.auto), a vitás tételt kifejezett döntés oldja fel: nincs döntés, nincs alkalmazás
 const open=found.reduce((n,c)=>n+(c.kind==='clash'?c.clash.filter(q=>!(record(choices[c.id])?choices[c.id][q]:choices[c.id])).length:0),0)
 const pending=mergeProfile(current,data,choices),delta=diffProfile(current,pending)
 // 10.91 · J6 (első lépés): azonos kezdőnapú, de eltérő hosszú vagy azonosítójú program a jelenlegi séma szerint nem egyesül, a helyi marad; az előnézet megnevezi a kihagyottat
 const skipped=Object.keys(data.log||{}).filter(k=>k.startsWith('route-')&&current.log?.[k]&&(current.log[k].values.length!==data.log[k].values.length||current.log[k].text!==data.log[k].text))
  .map(k=>({key:k,local:{days:current.log[k].values.length,done:current.log[k].values.filter(Boolean).length},file:{days:data.log[k].values.length,done:data.log[k].values.filter(Boolean).length}}))
 return {pending,delta,open,skipped,hasChanges:delta.added.length+delta.modified.length>0,canApply:open===0}
}
// 10.80 · közös változáslista a jelenlegi és a függő profil között: ugyanezt használja az előnézet és az alkalmazás gomb.
// Új időbélyeg, sorrend vagy pozícióváltozás önmagában nem változás. A célok azonosítója az idő (az `id` a kérdőívet jelöli, azonos kérdőívhez több cél is tartozhat).
export function diffProfile(current,pending){
 const out={added:[],modified:[]}
 for(const [id,d] of Object.entries(pending.drafts||{})){
  const cur=current.drafts?.[id]
  if(!cur)out.added.push('draft:'+id)
  else if(!same(cur.a,d.a)||!same(cur.flags||[],d.flags||[]))out.modified.push('draft:'+id+(same(cur.a,d.a)?':flags':''))
 }
 for(const [k,x] of Object.entries(pending.log||{})){
  const cur=current.log?.[k]
  if(!cur)out.added.push('log:'+k)
  else if(!same({text:cur.text,values:cur.values,meta:cur.meta},{text:x.text,values:x.values,meta:x.meta}))out.modified.push('log:'+k)
 }
 const keys=(list,f)=>new Set((list||[]).map(f))
 {const have=new Set((current.quarantine||[]).map(quarantineKey));for(const x of pending.quarantine||[])if(!have.has(quarantineKey(x)))out.added.push('quarantine:'+x.kind+(x.key?':'+x.key:''))}
 for(const [name,list,f] of [['capsules',pending.capsules,x=>x.time],['history',pending.history,x=>x.time],['notes',pending.notes,x=>x.time],['goals',pending.goals,x=>x.time],['favorites',pending.favorites,x=>x]]){
  const have=keys(current[name],f)
  for(const x of list||[])if(!have.has(f(x)))out.added.push(name+':'+f(x))
 }
 return out
}
// Idő szerint azonosított elemek (mérés, jegyzet, cél). Azonos idő és azonos tartalom: ismétlés, kimarad.
// Azonos idő, eltérő tartalom: a fájl eleme nem veszhet el, ezért a legközelebbi szabad ezredmásodpercre kerül (ismételt importnál nem duplázódik).
function addByTime(a,b){
 const byTime=new Map(a.map(x=>[x.time,x])),out=[...a]
 for(const x of b){
  let t=x.time
  while(byTime.has(t)){
   if(same({...byTime.get(t),time:0},{...x,time:0})){t=null;break}
   t++
  }
  if(t===null)continue
  const item=t===x.time?x:{...x,time:t}
  byTime.set(t,item);out.push(item)
 }
 return out.sort((p,q)=>q.time-p.time)
}
// Időkapszulák: azonosító a készítés ideje; azonos levélnél a hiányzó megnyitás/önreflexió kiegészül, eltérő levélnél mindkettő marad
function mergeCapsules(a=[],b=[]){
 const out=a.map(x=>({...x})),by=new Map(out.map(x=>[x.time,x]))
 for(const x of b){
  let t=x.time
  while(by.has(t)){
   const cur=by.get(t)
   if(cur.text===x.text&&cur.open===x.open){
    if(cur.opened===undefined&&x.opened!==undefined)cur.opened=x.opened
    if(cur.reflection===undefined&&x.reflection!==undefined){cur.reflection=x.reflection;if(x.rtime!==undefined)cur.rtime=x.rtime}
    t=null;break
   }
   t++
  }
  if(t===null)continue
  const item={...x,time:t};by.set(t,item);out.push(item)
 }
 return out.sort((p,q)=>q.time-p.time)
}
const extrasOf=x=>Object.fromEntries(Object.entries(x||{}).filter(([k])=>!KNOWN_TOP.includes(k)))
const quarantineKey=x=>JSON.stringify(canon(x))
function mergeQuarantine(a=[],b=[]){
 const seen=new Set(),out=[]
 for(const x of [...a,...b]){const id=quarantineKey(x);if(!seen.has(id)){seen.add(id);out.push(x)}}
 return out
}
export function mergeProfile(current,incoming,choices={}){
 const quarantine=mergeQuarantine(current.quarantine,incoming.quarantine)
 return {...extrasOf(incoming),...extrasOf(current),...(quarantine.length?{quarantine}:{}),...(current.capsules?.length||incoming.capsules?.length?{capsules:mergeCapsules(current.capsules,incoming.capsules)}:{}),...(current.studio||incoming.studio?{studio:mergeStudio50(current.studio,incoming.studio)}:{}),...(incoming.log||current.log?{log:mergeLog(current.log,incoming.log)}:{}),favorites:[...new Set([...(current.favorites||[]),...(incoming.favorites||[])])],goals:addByTime(current.goals||[],incoming.goals||[]),drafts:mergeDrafts(current.drafts,incoming.drafts,choices),history:addByTime(current.history,incoming.history),notes:addByTime(current.notes,incoming.notes)}
}
const utf8=new TextEncoder()
function encode(bytes){
 let s=''
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return btoa(s)
}
function decode(s){return Uint8Array.from(atob(s),x=>x.charCodeAt(0))}
// Jelszóalakok: új titkosítás mindig NFC-vel készül; a régi (normalizálatlan) mentések nyitásához sorban
// NFC, nyers, NFD alakot próbálunk (ismétlődés nélkül). Hibás jelszónál mindhárom elbukik.
export const passwordForms=password=>[...new Set([password.normalize('NFC'),password,password.normalize('NFD')])]
async function derive(password,salt){
 const key=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},key,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function seal(data,password){
 password=password.normalize('NFC')
 requireValid(password.length>=12)
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},await derive(password,salt),utf8.encode(JSON.stringify({version:1,...data})))
 return {format:'psyche-aes-v1',salt:encode(salt),iv:encode(iv),payload:encode(new Uint8Array(bytes))}
}
// opts.tolerant: feloldás és ellenőrző visszaolvasás (lásd readProfile); az import alapból szigorú
export async function unpack(file,password,opts={}){
 const tolerant=!!opts.tolerant
 async function ready(data){
  const ids=[...Object.keys(data?.drafts||{}),...(Array.isArray(data?.quarantine)?data.quarantine.filter(x=>x?.kind==='draft'&&typeof x.key==='string').map(x=>x.key):[])]
  if(tolerant)await Promise.all(ids.map(id=>Promise.resolve().then(()=>ensureTest(id)).catch(()=>{})))
  else await Promise.all(Object.keys(data?.drafts||{}).map(ensureTest))
  return readProfile(data,{tolerant})
 }
 if(file?.format!=='psyche-aes-v1')return ready(file)
 const salt=decode(file.salt),iv=decode(file.iv)
 requireValid(salt.length===16&&iv.length===12)
 const payload=decode(file.payload)
 let bytes,last
 for(const form of passwordForms(password)){
  try{bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv},await derive(form,salt),payload);break}catch(e){last=e}
 }
 if(!bytes)throw last
 return ready(JSON.parse(new TextDecoder().decode(bytes)))
}

// Próbavisszaállítás (F9): a mentés teljes ellenőrzése és összevetése a jelenlegi profillal, írás nélkül.
// Megmondja, mi van a fájlban, mi kerülne hozzá egyesítéskor, és mit veszítene a jelenlegi profil a teljes visszaállításkor.
export function profileCounts(x){
 return {measurements:x.history.length,notes:x.notes.length,drafts:Object.keys(x.drafts).length,favorites:x.favorites.length,goals:x.goals.length,observations:Object.keys(x.log||{}).length,...(x.capsules?.length?{capsules:x.capsules.length}:{})}
}
export function dryRestore(current,incoming){
 const stable=JSON.stringify(canon(readProfile(JSON.parse(JSON.stringify({version:1,...incoming})))))===JSON.stringify(canon(incoming))
 const file=profileCounts(incoming),have=profileCounts(current)
 let merged=null
 try{merged=mergeProfile(current,incoming)}catch{}
 const lost=(a,b,key)=>{const k=new Set(b.map(key));return a.filter(x=>!k.has(key(x))).length}
 const byContent=x=>JSON.stringify(canon(x))
 // piszkozatok tartalom szerint: nincs a fájlban · a fájlban kevesebb válasszal · egyébként eltér
 const dr={missing:0,shorter:0,changed:0,same:0,answersLost:0}
 for(const [id,c] of Object.entries(current.drafts)){
  const f=incoming.drafts[id]
  if(!f){dr.missing++;dr.answersLost+=answers(c);continue}
  if(same(draftBody(c),draftBody(f))){dr.same++;continue}
  if(same(c.a,f.a)){dr.changed++;continue} // csak a pozíció vagy a jelölés tér el: nincs elvesző válasz
  dr.answersLost+=Object.keys(c.a).filter(k=>f.a[k]!==c.a[k]).length
  if(answers(f)<answers(c))dr.shorter++;else dr.changed++
 }
 const conflicts=draftConflicts(current,incoming)
 return {
  stable,
  file,
  current:have,
  mergeable:!!merged,
  added:merged?Object.fromEntries(Object.entries(profileCounts(merged)).map(([k,n])=>[k,n-(have[k]||0)])):null,
  // piszkozatok tartalom szerint (a próba nem ír a profilba)
  draftsFull:dr,
  draftConflicts:conflicts,
  // a teljes visszaállítás felülírja a profilt: ezek a jelenlegi elemek nincsenek a fájlban
  lostOnFullRestore:{
   measurements:lost(current.history,incoming.history,byContent),
   notes:lost(current.notes,incoming.notes,byContent),
   drafts:dr.missing,
   goals:lost(current.goals,incoming.goals,byContent),
   favorites:current.favorites.filter(k=>!incoming.favorites.includes(k)).length,
   observations:Object.keys(current.log||{}).filter(k=>!(k in (incoming.log||{}))).length,
   ...((current.capsules||[]).length?{capsules:lost(current.capsules,incoming.capsules||[],byContent)}:{})
  }
 }
}
