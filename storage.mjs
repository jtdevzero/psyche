import {seal,unpack} from './backup.mjs'
export async function connectStore(onStale,slot='1'){
 const db=await new Promise((ok,no)=>{
  const req=indexedDB.open(slot==='1'?'psyche-v1':'psyche-v4-'+slot,2)
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('local'))req.result.createObjectStore('local')}
  req.onsuccess=()=>ok(req.result)
  req.onerror=no
  req.onblocked=()=>onStale('Zárd be a régi PSYCHE-lapokat, majd frissíts.')
 })
 db.onversionchange=()=>{db.close();onStale('Új kiadás érkezett. Frissítsd az oldalt.')}
 const records=new Map()
 await new Promise((ok,no)=>{
  const tx=db.transaction('local'),cursor=tx.objectStore('local').openCursor()
  cursor.onsuccess=()=>{const c=cursor.result;if(c){records.set(c.key,c.value);c.continue()}}
  tx.oncomplete=ok;tx.onabort=no
 })
 let rev=records.get('rev')||0,pass='',vault=records.get('vault'),queue=Promise.resolve(),blocked=false
 const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('psyche-v4-'+slot):null
 function conflict(){blocked=true;onStale('Másik lapon változott a profil. A mentés leállt. Frissíts a folytatáshoz.')}
 // A csatorna üzenete csak jelzés: bármely azonos eredetű szkript küldhet bele, ezért nem hiszünk neki, hanem a tárolt rev-vel vetjük össze.
 // Új lapok {rev} objektumot küldenek; a régi lapok sima számot, ezért a kompatibilitás miatt mindkettőt küldjük, és a sima egész számot is elfogadjuk (ellenőrzéssel).
 const idbRev=()=>new Promise(ok=>{
  try{const g=db.transaction('local').objectStore('local').get('rev');g.onsuccess=()=>ok(Number.isInteger(g.result)?g.result:0);g.onerror=()=>ok(null)}catch{ok(null)}
 })
 if(channel)channel.onmessage=async e=>{
  const d=e?.data,r=d!==null&&typeof d==='object'?d.rev:d
  if(blocked||!Number.isInteger(r)||r<0||r<=rev)return
  const stored=await idbRev()
  if(stored!==null&&stored>rev)conflict()
 }
 const flat=s=>{
  const map=new Map()
  for(const [k,v] of Object.entries(s)){
   if(k==='drafts')for(const [id,d] of Object.entries(v))map.set('draft/'+id,d)
   else if(['history','notes','goals'].includes(k))v.forEach((x,i)=>map.set(k+'/'+x.time+(map.has(k+'/'+x.time)?'-'+i:''),x))
   else map.set('field/'+k,v)
  }
  return map
 }
 function read(){
  if(records.has('profile'))return structuredClone(records.get('profile'))
  const s={drafts:{},history:[],notes:[],goals:[],favorites:[]}
  for(const [key,value] of records){
   const [kind,id]=key.split('/')
   if(kind==='field')s[id]=structuredClone(value)
   else if(kind==='draft')s.drafts[id]=structuredClone(value)
   else if(['history','notes','goals'].includes(kind))s[kind].push(structuredClone(value))
  }
  for(const k of ['history','notes','goals'])s[k].sort((a,b)=>b.time-a.time)
  return s
 }
 function write(data,password=pass){
  const copy=structuredClone(data)
  const task=queue.then(async()=>{
   if(blocked)throw Error('conflict')
   const encrypted=password?await seal(copy,password):null
   if(encrypted&&password!==pass)await unpack(encrypted,password,{tolerant:true})
   const next=encrypted?new Map([['vault',encrypted]]):flat(copy)
   await new Promise((ok,no)=>{
    const tx=db.transaction('local','readwrite'),os=tx.objectStore('local'),r=os.get('rev')
    r.onsuccess=()=>{
     if((r.result||0)!==rev){tx.abort();conflict();return}
     for(const k of records.keys())if(k!=='rev'&&!next.has(k))os.delete(k)
     for(const [k,v] of next)if(JSON.stringify(v)!==JSON.stringify(records.get(k)))os.put(v,k)
     os.put(rev+1,'rev')
    }
    tx.onabort=()=>no(Error('save'));tx.oncomplete=ok
   })
   records.clear();for(const [k,v] of next)records.set(k,v)
   vault=encrypted;pass=password;rev++;channel?.postMessage({rev});channel?.postMessage(rev)
  })
  queue=task.catch(()=>{})
  return task
 }
 return {get encrypted(){return !!vault},read,write,flush:()=>queue,get vault(){return vault},async unlock(p){const data=await unpack(vault,p,{tolerant:true});pass=p;return data}}
}
