// Minimális IndexedDB-hamisítvány a terapeutatároló teszteléséhez: közös adatbázis több „fül” között,
// a readwrite tranzakciók sorba rendezve futnak (mint a valódi IndexedDB-ben), az abort a tranzakció írásait eldobja.
export function fakeIdb(){
 const stores={},names=new Set(),log=[]
 let chain=Promise.resolve()
 const open=()=>{
  const req={}
  queueMicrotask(()=>{
   const db={objectStoreNames:{contains:n=>names.has(n)},createObjectStore:n=>{names.add(n);stores[n]=stores[n]||new Map()},close(){},
    transaction:(n,mode)=>{
     const tx={},store=stores[n],pending=[];let aborted=false,done=false,count=0
     const gate=mode==='readwrite'?chain:Promise.resolve()
     let release;const mine=new Promise(r=>{release=r});if(mode==='readwrite')chain=chain.then(()=>mine)
     const finish=()=>{
      if(done)return;done=true
      if(aborted)tx.onabort?.()
      else{for(const [op,k,x] of pending){if(op==='put'){log.push(JSON.stringify(x));store.set(k,structuredClone(x))}else store.delete(k)};tx.oncomplete?.()}
      release()
     }
     const settle=()=>{if(--count===0)queueMicrotask(finish)}
     const wrap=fn=>(...a)=>{
      const r={};count++
      gate.then(()=>queueMicrotask(()=>{
       if(aborted){settle();return}
       r.result=fn(...a);r.onsuccess?.();settle()
      }))
      return r
     }
     const peek=k=>{for(let i=pending.length-1;i>=0;i--)if(pending[i][1]===k)return pending[i][0]==='put'?structuredClone(pending[i][2]):undefined;return store.has(k)?structuredClone(store.get(k)):undefined}
     tx.objectStore=()=>({get:wrap(peek),put:wrap((x,k)=>{pending.push(['put',k,x]);return k}),delete:wrap(k=>{pending.push(['delete',k])})})
     tx.abort=()=>{aborted=true}
     if(mode==='readwrite')gate.then(()=>queueMicrotask(()=>{if(!count)finish()}))
     else queueMicrotask(()=>{if(!count)finish()})
     return tx
    }}
   req.result=db
   if(!names.has('vault'))req.onupgradeneeded?.()
   req.onsuccess?.()
  })
  return req
 }
 return {idb:{open},stores,log}
}
// Egyszerű BroadcastChannel-hamisítvány: azonos nevű csatornák egymásnak küldenek, magának nem.
export function fakeChannels(){
 const all=[]
 return ()=>{
  const ch={postMessage(d){for(const o of all)if(o!==ch)queueMicrotask(()=>o.onmessage?.({data:structuredClone(d)}))},close(){all.splice(all.indexOf(ch),1)},onmessage:null}
  all.push(ch);return ch
 }
}
