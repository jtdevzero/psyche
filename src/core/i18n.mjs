// Többnyelvűség: a magyar a forrásnyelv, az en és de fordítások átfedésként (overlay) érkeznek.
// Hiányzó fordításnál a magyar szöveg jelenik meg, és a felület jelzi, hogy nincs lefordítva.
export const LANGS=['hu','en','de']
// a kód által logikai kulcsként használt mezők: soha nem fordíthatók
const I18N_CODE=new Set(['tag','optional','domain','status'])
const I18N_SKIP=new Set(['id','key','c1','c2','v','n','s','r','sec','items'])
// A kérdőív-objektum lefordítható szöveges levelei: kulcs = pont-elválasztott útvonal.
export function textLeaves(o,p='',out={}){
  if(typeof o==='string'){if(/\p{L}/u.test(o)&&!/^(valid|screen|research)$/.test(o))out[p]=o;return out}
  if(Array.isArray(o)){o.forEach((x,i)=>textLeaves(x,p+'.'+i,out));return out}
  if(o&&typeof o==='object')for(const [k,v] of Object.entries(o)){
    if(typeof v==='function'||(!p&&I18N_SKIP.has(k))||(p&&k==='sec')||k==='c1'||k==='c2'||k==='id'||k==='key'||k==='v'||k==='s'||k==='r'||k==='n'||I18N_CODE.has(k))continue
    textLeaves(v,p?p+'.'+k:k,out)}
  return out
}
function i18nSetPath(o,path,val){
  const ks=path.split('.');let c=o
  for(let i=0;i<ks.length-1;i++){c=c?.[ks[i]];if(c==null)return false}
  const k=ks[ks.length-1];if(c==null||typeof c[k]!=='string')return false
  c[k]=val;return true
}
// A fordítás ráhelyezése a kérdőívre; visszaadja az alkalmazott és a hiányzó kulcsok számát.
export function applyOverlay(test,map){
  let applied=0,missing=0
  const src=textLeaves(test)
  for(const k of Object.keys(src)){
    const v=map&&map[k]
    if(typeof v==='string'&&v.trim()){if(i18nSetPath(test,k,v))applied++}else missing++
  }
  // a lapított tételek a szakaszok tételeinek szövegét másolják
  let n=0
  for(const sec of test.sections||[])for(const it of sec.items||[]){const dst=test.items[n++];if(dst)dst.t=it.t}
  return {applied,missing}
}
// A nyelv csak kifejezett választásra változik; a böngésző nyelve nem írja felül a magyart.
// Az önálló PSYCHE.html (file:) csak magyar: a fordítások nincsenek beágyazva (az en és de együtt kb. 14 MB), így a nyelv itt mindig magyar.
export function pickLang(storage=globalThis.localStorage){
  if(globalThis.location?.protocol==='file:')return 'hu'
  let l=null;try{l=storage?.getItem('psyche-lang')}catch{}
  return LANGS.includes(l)?l:'hu'
}
// Párbeszédablakok (confirm / alert / prompt) és más, kódból összerakott szövegek: a DOM-fordító nem éri el őket.
// A sablon kulcsa a magyar szöveg, a változó részek helyén {név} áll; a futásidejű fordító (i18n-dom) ide regisztrálja a szótárat.
// Magyarul, vagy ha nincs fordítás, a magyar sablon jelenik meg, a változókkal kitöltve.
let dialogLookup=null
export const setDialogLookup=f=>{dialogLookup=typeof f==='function'?f:null}
export function dlg(tpl,vars={}){
  const t=(dialogLookup&&dialogLookup(tpl))||tpl
  return t.replace(/\{(\w+)\}/g,(m,k)=>k in vars?String(vars[k]):m)
}
