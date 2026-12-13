import {tests} from './bank.mjs'
function requireValid(value){if(!value)throw Error('Érvénytelen PSYCHE-mentés')}
function record(x){return !!x&&typeof x==='object'&&!Array.isArray(x)}
function moment(t){return Number.isSafeInteger(t)&&t>0&&t<=8640000000000000}
export function readProfile(file){
 requireValid(record(file)&&file.version===1&&record(file.drafts)&&Array.isArray(file.history)&&Array.isArray(file.notes))
 const drafts={}
 for(const [id,d] of Object.entries(file.drafts)){
  requireValid(Object.hasOwn(tests,id)&&record(d)&&record(d.a))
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
 }
 const seen=new Set()
 const history=file.history.map(x=>{
  requireValid(record(x)&&moment(x.time)&&!seen.has(x.time)&&typeof x.id==='string'&&Object.hasOwn(tests,x.id)&&record(x.d))
  seen.add(x.time)
  requireValid((x.h==null||typeof x.h==='string')&&typeof x.safety==='boolean')
  const d={}
  for(const [k,a] of Object.entries(x.d)){
   requireValid(/^[A-Za-z0-9_-]+$/.test(k)&&!(k in Object.prototype)&&Array.isArray(a)&&a.length===4)
   const [label,v,lo,hi]=a
   requireValid(typeof label==='string'&&[v,lo,hi].every(Number.isFinite)&&lo<hi&&v>=lo-.001&&v<=hi+.001)
   d[k]=a
  }
  return {time:x.time,id:x.id,h:x.h,d,safety:x.safety}
 })
 const notes=file.notes.map(x=>{
  requireValid(record(x)&&moment(x.time)&&(x.id===null||typeof x.id==='string'&&Object.hasOwn(tests,x.id))&&typeof x.text==='string')
  return {time:x.time,id:x.id,text:x.text}
 })
 const favorites=file.favorites??[]
 requireValid(Array.isArray(favorites)&&favorites.every(k=>typeof k==='string'&&Object.hasOwn(tests,k)))
 const goals=file.goals??[]
 requireValid(Array.isArray(goals))
 for(const g of goals)requireValid(record(g)&&moment(g.time)&&typeof g.id==='string'&&Object.hasOwn(tests,g.id)&&typeof g.done==='boolean'&&typeof g.text==='string'&&g.text.length<=250&&typeof g.due==='string'&&/^(?:\d{4,}-\d\d-\d\d)?$/.test(g.due))
 return {favorites:[...new Set(favorites)],drafts,history,notes,goals:goals.map(({time,id,text,due,done})=>({time,id,text,due,done}))}
}
export function mergeProfile(current,incoming){
 const add=(a,b)=>{const seen=new Set(a.map(x=>x.time));return [...a,...b.filter(x=>!seen.has(x.time))].sort((a,b)=>b.time-a.time)}
 return {favorites:[...new Set([...(current.favorites||[]),...(incoming.favorites||[])])],goals:add(current.goals||[],incoming.goals||[]),drafts:{...incoming.drafts,...current.drafts},history:add(current.history,incoming.history),notes:add(current.notes,incoming.notes)}
}
const utf8=new TextEncoder()
function encode(bytes){
 let s=''
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return btoa(s)
}
function decode(s){return Uint8Array.from(atob(s),x=>x.charCodeAt(0))}
async function derive(password,salt){
 const key=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},key,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function seal(data,password){
 requireValid(password.length>=12)
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},await derive(password,salt),utf8.encode(JSON.stringify({version:1,...data})))
 return {format:'psyche-aes-v1',salt:encode(salt),iv:encode(iv),payload:encode(new Uint8Array(bytes))}
}
export async function unpack(file,password){
 if(file?.format!=='psyche-aes-v1')return readProfile(file)
 const salt=decode(file.salt),iv=decode(file.iv)
 requireValid(salt.length===16&&iv.length===12)
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv},await derive(password,salt),decode(file.payload))
 return readProfile(JSON.parse(new TextDecoder().decode(bytes)))
}
