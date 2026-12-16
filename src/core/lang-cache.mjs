// Az angol és német szövegek (fejezetek, kérdőív-fordítások) offline használatához: nyelvváltás után, szabad időben egyszer lekérjük őket,
// a service worker (sw.js) a válaszokat a verziózott gyorsítótárba teszi. Nincs adatküldés, csak a saját fájljaink letöltése.
// hosszabb szövegek (content/i18n/<nyelv>/prose/<csoport>.json): csoportok a kinyerés és a lefedettség sorrendjében
export const PROSE_GROUPS=['rules','reflect','exercises','library','essays','scenes','cases']
export const langFiles=(lang,instruments,testIds)=>lang==='hu'?[]:[
  './content/i18n/'+lang+'/ui.json',
  './content/i18n/'+lang+'/results.json',
  './src/features/crisis-i18n.mjs',
  ...PROSE_GROUPS.map(g=>'./content/i18n/'+lang+'/prose/'+g+'.json'),
  ...instruments.map(i=>'./src/generated/ch-'+lang+'-'+i+'.mjs'),
  ...testIds.map(i=>'./content/i18n/'+lang+'/tests/'+i+'.json')
]
// Egyszer fut nyelvenként és tartalomverzióként. Adatspóroló módban, offline állapotban és file: alatt nem fut.
export async function prefetchLanguage(lang,instruments,testIds,version,{fetcher=fetch,storage=globalThis.localStorage,idle=cb=>(globalThis.requestIdleCallback||(f=>setTimeout(f,1500)))(cb)}={}){
  if(lang==='hu'||globalThis.location?.protocol==='file:'||globalThis.navigator?.onLine===false||globalThis.navigator?.connection?.saveData)return 0
  const key='psyche-lang-cache-'+lang
  try{if(storage?.getItem(key)===version)return 0}catch{}
  await new Promise(r=>idle(r))
  let done=0
  for(const f of langFiles(lang,instruments,testIds)){
    try{const r=await fetcher(f);if(r.ok){await r.arrayBuffer();done++}else return done}catch{return done}
  }
  try{storage?.setItem(key,version)}catch{}
  return done
}
