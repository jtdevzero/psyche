export const tests={}
export const H={mean:a=>a.length?H.sum(a)/a.length:0,sum:a=>a.reduce((x,y)=>x+y,0),r1:x=>Math.round(x*10)/10,r2:x=>Math.round(x*100)/100,clamp:(x,a,b)=>Math.max(a,Math.min(b,x))}
export function makeTest(cfg){
 const items=cfg.sections.flatMap(sec=>sec.items.map(it=>({...it,sec}))).map((it,i)=>({...it,n:i+1}))
 const options=it=>(it.opts||it.scale||cfg.scale).map((o,i)=>({v:o.v??i,l:o.l??o.t}))
 tests[cfg.id]={...cfg,items,options,evaluate(responses){
 if(items.some(it=>!options(it).some(o=>o.v===responses[it.n])))throw Error('Hiányos válaszok')
 function optIdx(it,raw){if(raw===undefined)return undefined;const i=it.opts.findIndex(o=>o.v!==undefined&&o.v===raw);return i>-1?i:raw;}
 function buildR(){
    const R={items:[],scales:{},picks:[]};
    items.forEach(it=>{
      const raw=responses[it.n];
      if(it.opts){const idx=optIdx(it,raw),opt=it.opts[idx];R.picks.push({item:it,opt,idx});R.items.push({n:it.n,t:it.t,raw,opt:opt&&opt.t});return;}
      const vals=(it.scale||cfg.scale).map(s=>s.v),lo=Math.min(...vals),hi=Math.max(...vals);
      const v=it.r?(lo+hi)-raw:raw;
      R.items.push({n:it.n,s:it.s,t:it.t,raw,v,r:!!it.r});
      (R.scales[it.s]=R.scales[it.s]||[]).push(v);
    });
    R.mean=s=>H.mean(R.scales[s]||[]);
    R.sum=s=>H.sum(R.scales[s]||[]);
    R.allMean=()=>H.mean(R.items.map(i=>i.v).filter(v=>v!==undefined));
    return R;
  }
 const R=buildR(),s=cfg.score(R)
 return cfg.sum(s,R)
 }}
}
