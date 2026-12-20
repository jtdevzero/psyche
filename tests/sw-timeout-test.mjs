// 11.00 · a service worker hálózat-első ága időkorláttal esik vissza a gyorsítótárra (lógó hálózat), a gyorsítótár nélküli fájl pedig vár a hálózatra.
// A sw.js-t vm-ben futtatjuk, hamis self/caches/fetch objektumokkal; böngésző nem kell. Csak fiktív adat.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const src=readFileSync(new URL('../sw.js',import.meta.url),'utf8')
const m=src.match(/const NET_TIMEOUT=(\d+)/);assert.ok(m,'NET_TIMEOUT hiányzik')
const TIMEOUT=+m[1];assert.ok(TIMEOUT>=3000&&TIMEOUT<=8000,'ésszerű időkorlát (3–8 s): '+TIMEOUT)
const handlers={}
const store=new Map()
const mkCache=name=>({match:async u=>store.get(name+'|'+u),put:async(u,r)=>{store.set(name+'|'+u,r)},addAll:async()=>{}})
let fetchImpl
const calls=[]
const base='https://x.test/'
const sandbox={
 self:{addEventListener:(t,f)=>{handlers[t]??=[];handlers[t].push(f)},registration:{scope:base},location:{origin:'https://x.test'},clients:{claim:async()=>{}},skipWaiting(){}},
 caches:{open:async n=>mkCache(n),keys:async()=>[],delete:async()=>true},
 fetch:(req,init)=>{calls.push(init);return fetchImpl(req,init)},
 Response:class{constructor(b,o={}){this.body=b;this.ok=(o.status??200)<400}static error(){const r=new this(null,{status:500});r.error=true;r.ok=false;return r}},
 Request:class{},URL,AbortController,setTimeout,clearTimeout,Promise
}
sandbox.self.fetch=sandbox.fetch
vm.createContext(sandbox);vm.runInContext(src,sandbox)
const cacheName=src.match(/const cacheName='([^']+)'/)[1]
const respond=async url=>{
 let p;const e={request:{url,method:'GET',mode:'cors'},respondWith:x=>{p=x},waitUntil(){}}
 handlers.fetch.forEach(h=>h(e));return p
}
const hangs=(req,init)=>new Promise((_,rej)=>init?.signal?.addEventListener('abort',()=>rej(new Error('abort'))))
// 1) gyorsítótárazott fájl + lógó hálózat → az időkorlát után a gyorsítótár adja
store.set(cacheName+'|'+base+'app.mjs',{cached:true,ok:true})
fetchImpl=hangs
let t0=Date.now(),r=await respond(base+'app.mjs')
assert.equal(r.cached,true,'időkorlát után a gyorsítótár válaszol')
let dt=Date.now()-t0;assert.ok(dt>=TIMEOUT-100&&dt<TIMEOUT+1500,'a visszaesés az időkorláton belül történik: '+dt+' ms')
assert.ok(calls.at(-1).signal,'a kérés AbortSignallal fut')
// 2) gyorsítótár nélkül nincs időkorlát (nincs mire visszaesni): a lassú, de megérkező válasz átmegy
calls.length=0
fetchImpl=(req,init)=>new Promise(res=>setTimeout(()=>res({ok:true,fresh:true}),300))
r=await respond(base+'style.css')
assert.equal(r.fresh,true);assert.equal(calls.at(-1).signal,undefined,'gyorsítótár nélkül nincs időkorlát')
// 3) gyors hálózat: a friss válasz nyer
store.set(cacheName+'|'+base+'index.html',{cached:true,ok:true})
fetchImpl=async()=>({ok:true,fresh:true})
r=await respond(base+'index.html');assert.equal(r.fresh,true)
// 4) offline (azonnali hiba) → gyorsítótár
fetchImpl=async()=>{throw new TypeError('offline')}
r=await respond(base+'index.html');assert.equal(r.cached,true)
// 5) nyelvi csomag: ugyanez
store.set('psyche-lang|'+base+'content/i18n/en/ui.json',{cached:true,ok:true})
fetchImpl=hangs;t0=Date.now()
r=await respond(base+'content/i18n/en/ui.json');assert.equal(r.cached,true,'nyelvi fájl időkorlát után a gyorsítótárból')
console.log('OK: sw időkorlát – '+TIMEOUT+' ms, gyorsítótárra esik vissza (statikus és nyelvi ág), gyorsítótár nélkül vár, offline tartalék változatlan')
