// Tudástár fordítása (10.27): a magyar adat a forrás, az en és de szöveg külön fájlokban (content/i18n/<nyelv>/kb/*.json) érkezik.
// A fordítás a betöltött adatszerkezeteket helyben írja át, így minden nézet (enciklopédia, olvasó, keresés) ugyanazt a szöveget használja.
// Hiányzó vagy üres fordításnál a magyar szöveg marad. A szöveg továbbra is a nézetek escape-elő függvényein át jut az oldalra.
export const KB_FILES=['concepts','cases','schema','probes','scenes','essays','labels']
const FILE_OF={schemaCases:'schema',compare:'schema',schemaProbes:'schema'}
export const kbFileOf=path=>{const g=path.split('.')[0];return FILE_OF[g]||g}
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
// A fordítható szövegek helye: [útvonal, olvasó, író]. Az útvonal stabil kulcs a fordításfájlokban.
export function kbSlots(d){
  const out=[]
  const at=(path,o,k)=>{if(typeof o?.[k]==='string')out.push([path,()=>o[k],v=>{o[k]=v}])}
  d.concepts8.forEach((r,i)=>range(1,3).forEach(j=>at(`concepts.${i}.${j}`,r,j)))
  for(const [id,r] of Object.entries(d.cases8))range(1,7).forEach(j=>at(`cases.${id}.${j}`,r,j))
  for(const [slug,r] of Object.entries(d.schemaCases8))range(1,7).forEach(j=>at(`schemaCases.${slug}.${j}`,r,j))
  for(const [key,r] of Object.entries(d.compare81))range(1,r.length-1).forEach(j=>at(`compare.${key}.${j}`,r,j))
  for(const slug of Object.keys(d.probes8))at(`probes.${slug}`,d.probes8,slug)
  for(const slug of Object.keys(d.schemaProbes8))at(`schemaProbes.${slug}`,d.schemaProbes8,slug)
  for(const [slug,r] of Object.entries(d.fieldScenes))range(0,2).forEach(j=>at(`scenes.${slug}.${j}`,r,j))
  for(const slug of Object.keys(d.essays10))at(`essays.${slug}`,d.essays10,slug)
  for(const [id,o] of Object.entries(d.scaleLabels))for(const k of Object.keys(o))at(`labels.${id}.${k}`,o,k)
  return out
}
export function kbLeaves(d){return Object.fromEntries(kbSlots(d).map(([p,get])=>[p,get()]))}
// Az átfedés ráhelyezése; visszaadja az alkalmazott és a hiányzó szövegek számát.
export function kbApply(d,map){
  let applied=0,missing=0
  for(const [p,,set] of kbSlots(d)){
    const v=map&&map[p]
    if(typeof v==='string'&&v.trim()){set(v);applied++}else missing++
  }
  return {applied,missing}
}
// A 411 szócikk és a hozzájuk tartozó szövegek útvonalai: 94 fogalom, 62 kérdőív, 255 skála.
export function kbArticles(d){
  const rows=[]
  d.concepts8.forEach((_,i)=>rows.push([`fogalom:${i}`,range(1,3).map(j=>`concepts.${i}.${j}`)]))
  for(const id of Object.keys(d.cases8))rows.push([`kérdőív:${id}`,range(1,7).map(j=>`cases.${id}.${j}`)])
  for(const slug of Object.keys(d.fieldScenes)){
    const [id,key]=slug.split('.')
    const p=[...range(0,2).map(j=>`scenes.${slug}.${j}`),d.probes8[slug]!=null?`probes.${slug}`:`schemaProbes.${slug}`,`essays.${slug}`,`labels.${id}.${key}`]
    if(d.schemaCases8[slug])p.push(...range(1,7).map(j=>`schemaCases.${slug}.${j}`))
    if(id==='ysq'&&d.compare81[key])p.push(...range(1,d.compare81[key].length-1).map(j=>`compare.${key}.${j}`))
    rows.push([`skála:${slug}`,p])
  }
  return rows
}
// Szerkezeti ellenőrzés egy szövegpárra: azonos {helyőrzők}, nincs nyers HTML, nincs magyar maradék.
const ph=s=>(s.match(/\{[^}]+\}/g)||[]).sort().join('|')
export function kbProblems(path,src,tr){
  const e=[]
  if(typeof tr!=='string'||!tr.trim())return ['hiányzó']
  if(/[<>]/.test(tr)&&!/[<>]/.test(src))e.push('nyers HTML')
  if(ph(src)!==ph(tr))e.push('helyőrző eltér')
  if(/[őűŐŰáÁíÍóÓúÚ]/.test(tr))e.push('magyar ékezetes maradék')
  if(tr===src&&src.split(/\s+/).length>=4&&/\p{L}{5,}/u.test(src)&&!/^[\p{Lu}\d\s–·\-.,%/()+:]+$/u.test(src))e.push('lefordítatlan')
  return e
}
