// Minimális hamis IndexedDB a storage.mjs teszteléséhez (fiktív adat, nincs hálózat).
// Közös állomány a tests/*-test.mjs fájloknak. A tranzakció írásai a befejezéskor lépnek érvénybe, megszakításkor elvetődnek.
export function installFakeIdb(){
 const dbs=new Map()
 function open(name){
  const stores=dbs.get(name)||new Map();const fresh=!dbs.has(name);dbs.set(name,stores)
  const req={}
  queueMicrotask(()=>{
   const db={
    objectStoreNames:{contains:n=>stores.has(n)},
    createObjectStore:n=>{stores.set(n,stores.get(n)||new Map())},
    close(){},
    transaction:(n)=>{
     const tx={},store=stores.get(n),pending=[]
     let cnt=0,done=false
     const fin=()=>{
      if(done)return;done=true
      if(tx._ab){tx.onabort?.();return}
      for(const [op,k,x] of pending){op==='put'?store.set(k,structuredClone(x)):store.delete(k)}
      tx.oncomplete?.()
     }
     const run=fn=>(...a)=>{const r={};cnt++;queueMicrotask(()=>{if(!tx._ab){r.result=fn(...a);r.onsuccess?.()}if(--cnt===0)queueMicrotask(fin)});return r}
     tx.objectStore=()=>({
      get:run(k=>{for(let i=pending.length-1;i>=0;i--)if(pending[i][1]===k)return pending[i][0]==='put'?structuredClone(pending[i][2]):undefined;return store.has(k)?structuredClone(store.get(k)):undefined}),
      put:run((x,k)=>{pending.push(['put',k,x]);return k}),
      delete:run(k=>{pending.push(['delete',k])}),
      openCursor(){
       const keys=[...store.keys()];let i=0;const r={}
       const step=()=>{cnt++;queueMicrotask(()=>{r.result=i<keys.length?{key:keys[i],value:structuredClone(store.get(keys[i])),continue(){i++;step()}}:null;r.onsuccess?.();if(--cnt===0)queueMicrotask(fin)})}
       step();return r
      }})
     tx.abort=()=>{tx._ab=true}
     queueMicrotask(()=>{if(!cnt)fin()})
     return tx
    }}
   req.result=db
   if(fresh)req.onupgradeneeded?.()
   req.onsuccess?.()
  })
  return req
 }
 globalThis.indexedDB={open}
 return {dbs,raw:(name='psyche-v1',store='local')=>dbs.get(name)?.get(store)}
}
