// A caller supplies the complete allowed data set. Never read the browser profile here.
export function seriesFor(rows,id,key,anchor,days=0){
 const ref=anchor.d[key]
 if(!ref)return []
 const start=days?anchor.time-days*86400000:-Infinity
 return rows.filter(x=>x.id===id&&x.time>=start&&x.time<=anchor.time&&(x.revision??1)===(anchor.revision??1)&&Object.hasOwn(x.d,key)&&[0,2,3].every(n=>x.d[key][n]===ref[n]))
 .sort((a,b)=>a.time-b.time).map(x=>({time:x.time,value:x.d[key][1]}))
}
export function measures(series){
 if(!series.length)return null
 const first=series[0],last=series.at(-1),values=series.map(x=>x.value).sort((a,b)=>a-b),mid=values.length>>1
 return {first,last,delta:last.value-first.value,min:values[0],max:values.at(-1),median:values.length%2?values[mid]:(values[mid-1]+values[mid])/2}
}
export function reportPages(rows,limit=6){
 const pages=[]
 for(const x of rows){
  const blocks=Math.max(1,Math.ceil(x.scales.length/limit))
  for(let i=0;i<blocks;i++)pages.push({x,part:i+1,blocks,scales:x.scales.slice(i*limit,(i+1)*limit)})
 }
 return pages
}

// A chooseStep rank-értékeihez tartozó magyarázat: az ajánló és a #why nézet is ezt használja.
export const stepReasons=['Már elkezdted, a válaszaid megvannak.','Aktív célod kapcsolódik hozzá.','A kedvenceid között van.','Kapcsolódik a téma legutóbbi méréséhez.','A témán belül ez a legrövidebb elérhető új teszt.']
export const optionalTests=['phq9','gad7','asrs','audit','des','iief','pedt']
export function chooseStep({list,C,goals,favorites,started,answered,latest,linked,minutes,allow}){
  const target=new Set(goals.map(g=>g.id))
  const choices=list.map(k=>{
   const time=Math.max(1,Math.ceil(C[k].min*(C[k].count-answered(k))/C[k].count))
   const rank=started(k)?0:target.has(k)?1:favorites.includes(k)?2:linked===k?3:4
   return {k,time,rank}
  }).filter(({k})=>(allow||!optionalTests.includes(k))&&(started(k)||!latest(k))).sort((a,b)=>a.rank-b.rank||a.time-b.time)
  const pick=choices.find(c=>!minutes||c.time<=minutes)
  return {choices,pick}
}
