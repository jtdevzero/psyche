// A hosszabb szövegek forrásai: kódbeli adatszerkezetek (modul-exportok) és futó oldal útvonalai csoportonként.
// Használja: tools/i18n-extract-prose.mjs (kinyerés) és tests/prose-i18n-test.mjs (az adat-eredetű szövegek naprakészsége).
import {proseFragments as fragments} from '../src/core/i18n-prose.mjs'
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const walk=(o,out,keys)=>{
 if(typeof o==='string')out.push(o)
 else if(Array.isArray(o))o.forEach(x=>walk(x,out,keys))
 else if(o&&typeof o==='object')for(const [k,v] of Object.entries(o))if(!keys||Array.isArray(v)||typeof v==='object'||keys.includes(k))walk(v,out,keys)
}
// adatforrások: [modul, kiolvasó, vágás] – a kiolvasó a modul exportjaiból sztringlistát ad
const data=(file,pick,split)=>async()=>{const out=[];walk(pick(await import('../'+file)),out,pick.keys);return out.flatMap(s=>fragments(s,split))}
const key=(fn,keys)=>Object.assign(fn,{keys})
export const GROUPS={
 rules:{routes:['patterns'],data:[data('studio.mjs',key(m=>m.patterns50([]).all.map(r=>({title:r.title,text:r.text,q:r.q,action:r.action,sig:r.sig.map(s=>s.label)})),['title','text','q','action']))]},
 reflect:{routes:[...range(21,i=>'lab7/'+i),'reflect6','journal6'],data:[data('topics7.mjs',m=>m.topics7.map(([t,,q,p])=>[t,q,p]),/\||\n/)]},
 exercises:{routes:[...range(20,i=>'exercise/'+i),'practice','program',...range(3,i=>'plan6/'+i),'plan9','center'],data:[
  data('life.mjs',m=>m.exercises.map(([t,q,o])=>[t,q,o]),/\||\n/),
  data('resource6.mjs',m=>[m.ex50,m.preset50,Object.values(m.areas50).map(a=>a.n)]),
  data('studio9.mjs',m=>m.lessons9.map(([a,b,,c])=>[a,b,c]))]},
 library:{routes:['library10','studio9','insight9','compare','more','today','home','paths','training','partners','focus','books',...range(13,i=>'pairs7/'+i),'model','network/1','book7','themes'],data:[
  data('guide.mjs',m=>m.guide),
  data('depth8.mjs',m=>[m.lenses8,m.stages8,m.guide8])]},
 essays:{routes:[],data:[data('essays10.mjs',m=>[m.essays10,m.story10,m.abandonment10,m.trust10],/\n#?/)]},
 scenes:{routes:[],data:[data('examples8.mjs',m=>[m.fieldScenes,m.scaleLabels])]},
 cases:{routes:[],data:[
  data('cases8.mjs',m=>Object.values(m.cases8).map(v=>v.slice(1))),
  data('schema8.mjs',m=>[Object.values(m.schemaCases8).map(v=>v.slice(1)),m.compare81]),
  data('questions8.mjs',m=>[m.probes8,m.schemaProbes8])]}
}
