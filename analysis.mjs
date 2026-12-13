// A caller supplies the complete allowed data set. Never read the browser profile here.
export function seriesFor(rows,id,key,anchor,days=0){
 const ref=anchor.d[key]
 if(!ref)return []
 const start=days?anchor.time-days*86400000:-Infinity
 return rows.filter(x=>x.id===id&&x.time>=start&&x.time<=anchor.time&&Object.hasOwn(x.d,key)&&[0,2,3].every(n=>x.d[key][n]===ref[n]))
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
