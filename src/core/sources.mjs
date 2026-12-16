// 10.59 · A forrásjegyzék lusta betöltése. A generált src/generated/sources.mjs (~140 KB) induláskor nem kerül a gráfba:
// a forrásokat használó nézetek (tudástár, fejezet, olvasó, enciklopédia) előbb await loadSources()-t hívnak.
// A sources8 egyetlen, élő objektum: betöltés után ugyanazt a [címke, típus, azonosító, év] alakot tartalmazza, mint korábban.
// Önálló PSYCHE.html: a generált modul beágyazott és a globalThis.psycheUse.sourcesData-ba regisztrál, ott nincs dinamikus import.
export const sources8={}
export let sourcesCheckedOn=null
let loading=null
export const sourcesLoaded=()=>Object.keys(sources8).length>0
export function loadSources(){
 if(sourcesLoaded())return Promise.resolve(sources8)
 const u=globalThis.psycheUse??={}
 loading??=(u.sourcesData?Promise.resolve():import('../generated/sources.mjs')).then(()=>{
  Object.assign(sources8,u.sourcesData.data);sourcesCheckedOn=u.sourcesData.checkedOn;return sources8
 }).finally(()=>{loading=null})
 return loading
}
