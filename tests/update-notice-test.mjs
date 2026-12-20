// 11.00 · frissítésértesítő: a watchUpdates idempotens (egyszeri figyelők), a gomb időkorlát után újra használható magyarázattal,
// és ha másik lap váltott új service workerre, ez a lap szól (de nem tölt újra magától). Hamis DOM, böngésző nem kell.
import assert from 'node:assert/strict'
const store={};globalThis.sessionStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v}}
const {showUpdateBar,watchUpdates}=await import('../src/features/update-notice.mjs')
const el=tag=>{const e={tag,children:[],listeners:{},attrs:{},disabled:false,textContent:'',isConnected:true,
 append(...c){e.children.push(...c)},setAttribute(k,v){e.attrs[k]=v},remove(){e.isConnected=false}};return e}
const mkDoc=()=>{const d={body:el('body'),listeners:{},visibilityState:'visible',
 createElement:el,getElementById:id=>d.body.children.find(c=>c.id===id&&c.isConnected)||null,
 addEventListener(t,f){(d.listeners[t]??=[]).push(f)}};return d}
const mkTarget=()=>({listeners:{},addEventListener(t,f){(this.listeners[t]??=[]).push(f)},fire(t){(this.listeners[t]||[]).forEach(f=>f())}})
const count=t=>t.listeners
// 1) idempotens watchUpdates
{
 const doc=mkDoc(),sw=Object.assign(mkTarget(),{controller:{}}),reg=Object.assign(mkTarget(),{waiting:null,installing:null,update:async()=>{}})
 for(let i=0;i<5;i++)watchUpdates(reg,{doc,sw,reload:()=>{}})
 assert.equal((reg.listeners.updatefound||[]).length,1,'egy updatefound-figyelő')
 assert.equal((doc.listeners.visibilitychange||[]).length,1,'egy visibilitychange-figyelő')
 assert.equal((sw.listeners.controllerchange||[]).length,1,'egy controllerchange-figyelő')
 // a váró worker a későbbi hívásra is megjelenik, egy sávval
 reg.waiting={postMessage(){}};watchUpdates(reg,{doc,sw,reload:()=>{}});watchUpdates(reg,{doc,sw,reload:()=>{}})
 assert.equal(doc.body.children.filter(c=>c.id==='updateBar').length,1,'egy sáv')
}
// 2) másik lap váltott (a modulszintű selfSwap jelző még hamis): figyelmeztető sáv, nincs automatikus újratöltés; első telepítésnél (nincs controller) nincs sáv
{
 const doc=mkDoc(),sw=Object.assign(mkTarget(),{controller:{}}),reg=Object.assign(mkTarget(),{update:async()=>{}});let reloaded=0
 watchUpdates(reg,{doc,sw,reload:()=>reloaded++})
 sw.fire('controllerchange')
 const bar=doc.getElementById('updateBar');assert.ok(bar,'másik lapon történt frissítés: sáv');assert.equal(reloaded,0,'nincs automatikus újratöltés')
 assert.match(bar.children[0].textContent,/Másik lapon/);bar.children[1].onclick();assert.equal(reloaded,1)
 const doc2=mkDoc(),sw2=mkTarget(),reg2=Object.assign(mkTarget(),{update:async()=>{}})
 watchUpdates(reg2,{doc:doc2,sw:sw2,reload:()=>{}});sw2.fire('controllerchange')
 assert.equal(doc2.getElementById('updateBar'),null,'az első telepítésnél (nincs controller) nincs sáv')
}
// 3) időkorlát: a gomb újra engedélyezett, magyarázó szöveg
{
 const doc=mkDoc(),sw=mkTarget();let posted=null,reloaded=0
 const bar=showUpdateBar({postMessage:m=>{posted=m}},{doc,sw,reload:()=>reloaded++,timeout:30})
 const [text,go]=bar.children
 go.onclick();assert.equal(go.disabled,true);assert.deepEqual(posted,{type:'SKIP_WAITING'})
 await new Promise(r=>setTimeout(r,80))
 assert.equal(go.disabled,false,'időkorlát után a gomb újra engedélyezett')
 assert.match(text.textContent,/nem fejeződött be/);assert.equal(reloaded,0)
 // a késői átvétel még újratölt
 sw.fire('controllerchange');assert.equal(reloaded,1)
}
// 4) időben jövő átvétel: nincs magyarázat, nincs időzítő-mellékhatás
{
 const doc=mkDoc(),sw=mkTarget();let reloaded=0
 const bar=showUpdateBar({postMessage(){}},{doc,sw,reload:()=>reloaded++,timeout:30})
 bar.children[1].onclick();sw.fire('controllerchange');await new Promise(r=>setTimeout(r,80))
 assert.equal(reloaded,1);assert.match(bar.children[0].textContent,/Új verzió elérhető/)
}
console.log('OK: update-notice – idempotens figyelők, időkorlát utáni újraengedélyezés, másik lapon váltott worker jelzése')
