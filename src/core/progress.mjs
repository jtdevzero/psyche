// Olvasási haladás (10.18): fejezetenként egy `read-<fejezet>` kulcs a profil `log` objektumában, így a mentésbe és a visszaállításba is beleesik.
// Szöveg: "s:0,3,5;e:1" = elolvasott szakaszok; kipróbált gyakorlatok. Függőségmentes, a mentés-ellenőrzés is ezt használja.
export const progressKey=slug=>'read-'+slug
export const PROGRESS_RE=/^s:(\d{1,2}(?:,\d{1,2}){0,39})?;e:(\d{1,2}(?:,\d{1,2}){0,39})?$/
export const KEY_RE=/^read-([a-z0-9]+)\.([A-Za-z0-9]+)$/
const nums10=t=>t?t.split(',').map(Number):[]
export function parseProgress(text){
 const m=PROGRESS_RE.exec(String(text??''))
 return m?{s:new Set(nums10(m[1])),e:new Set(nums10(m[2]))}:{s:new Set(),e:new Set()}
}
export const fmtProgress=p=>'s:'+[...p.s].sort((a,b)=>a-b).join(',')+';e:'+[...p.e].sort((a,b)=>a-b).join(',')
export const readProgress=(log,slug)=>parseProgress(log?.[progressKey(slug)]?.text)
// Beállít egy elemet (kind: 's' szakasz, 'e' gyakorlat). Üres haladásnál a kulcs törlődik. Visszaadja az új állapotot.
export function setProgress(log,slug,kind,index,on,now=Date.now()){
 const p=readProgress(log,slug)
 p[kind][on?'add':'delete'](index)
 if(!p.s.size&&!p.e.size)delete log[progressKey(slug)]
 else log[progressKey(slug)]={time:now,text:fmtProgress(p),values:[]}
 return p
}
// Összegzés a könyvtárnak: hány fejezetben van haladás, melyik volt a legutóbbi
export function progressSummary(log){
 const rows=Object.entries(log||{}).filter(([k,v])=>KEY_RE.test(k)&&PROGRESS_RE.test(v?.text)).map(([k,v])=>({slug:k.slice(5),time:v.time,...parseProgress(v.text)}))
 return {rows,last:rows.sort((a,b)=>b.time-a.time)[0]?.slug||null,count:rows.length}
}
