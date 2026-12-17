// A tartalom egyetlen forrásból generált, commitolt modulokká alakítása (a böngészőben nincs futásidejű build).
//   content/sources.json        → src/generated/sources.mjs   (sourcesData8 alakú: [címke, típus, azonosító, év])
//   content/scales/<kérdőív>/<skála>.md → src/generated/chapters.mjs (könnyű jegyzék: cím, szint, státusz, tartalom-hash)
//                                          + src/generated/ch-<kérdőív>.mjs (a fejezetek szövege kérdőívenként, lustán betöltve)
//   content/i18n/<nyelv>/scales/...      → src/generated/ch-<nyelv>-<kérdőív>.mjs (fordítások, kérdőívenként)
// Futtatás: node tools/build-index.mjs [--check]     --check: hibával kilép, ha a commitolt kimenet elavult.
//
// Markdown-szabályok (docs/MASTER-PROMPT.md, 5. és 7. pont):
//   frontmatter: id, title, instrument, tier, status, review, sources:[kulcsok], related:[skálaazonosítók], updated
//   ## Cím {r}   Röviden-szint · ## Cím {d} Részletesen-szint (a Röviden-t is tartalmazza) · jelölés nélkül: csak Mélyebben
//   ### Alcím    alfejezet (pl. egy eset vagy gyakorlat)
//   [kutatás] [modell] [magyarázat] [példa] [kérdés]   bekezdés elején: a szöveg rétege
//   > idézet vagy párbeszédsor · - lista · 1. számozott lista · **félkövér** · *dőlt*
import {parseFigure} from '../src/ui/figures.mjs'
import {readFileSync,writeFileSync,readdirSync,existsSync,mkdirSync,unlinkSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {dirname,join} from 'node:path'
import {words,LAYERS} from '../src/core/text.mjs'
export {LAYERS}
const root=join(dirname(fileURLToPath(import.meta.url)),'..')
const LEVELS={r:'r',d:'d'}
const REQUIRED=['id','title','instrument','tier','status','review','sources','updated']
export function parseFrontmatter(text){
 const m=/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text.replace(/\r\n/g,'\n'))
 if(!m)throw new Error('hiányzó frontmatter')
 const fm={}
 for(const line of m[1].split('\n')){
  const kv=/^([A-Za-z_]+):\s*(.*)$/.exec(line)
  if(!kv)continue
  let v=kv[2].trim()
  if(/^\[.*\]$/.test(v))v=v.slice(1,-1).split(',').map(x=>x.trim().replace(/^["']|["']$/g,'')).filter(Boolean)
  else v=v.replace(/^["']|["']$/g,'')
  fm[kv[1]]=v
 }
 return {fm,body:m[2]}
}
function sectionBlocks(lines,errors,where){
 const blocks=[];let para=[],list=null,quote=null,fig=null
 const flush=()=>{
  if(para.length){
   let t=para.join(' ').trim(),layer
   const tag=/^\[([a-zA-Zá-űÁ-Ű]+)\]\s*/.exec(t)
   if(tag){layer=tag[1];if(!LAYERS[layer])errors.push(where+': ismeretlen réteg-jelölés ['+layer+']');t=t.slice(tag[0].length)}
   blocks.push(layer?{k:'p',t,layer}:{k:'p',t});para=[]
  }
  if(list){blocks.push(list);list=null}
  if(quote){blocks.push({k:'q',lines:quote});quote=null}
 }
 for(const raw of lines){
  const line=raw.replace(/\s+$/,'')
  let m
  // ~~~ábra <típus> … ~~~: fejezetábra (src/ui/figures.mjs)
  if(fig){if(/^~~~\s*$/.test(line)){const r=parseFigure(fig.type,fig.lines);for(const e of r.errors)errors.push(where+': '+e);blocks.push(r.block);fig=null}else fig.lines.push(line);continue}
  if((m=/^~~~\s*ábra\s+([a-z]+)\s*$/.exec(line))){flush();fig={type:m[1],lines:[]};continue}
  if(!line.trim()){flush();continue}
  if((m=/^###\s+(.+)$/.exec(line))){flush();blocks.push({k:'h3',t:m[1].trim()});continue}
  if((m=/^>\s?(.*)$/.exec(line))){if(para.length||list){flush()};(quote??=[]).push(m[1]);continue}
  if((m=/^-\s+(.+)$/.exec(line))){if(para.length||quote||(list&&list.k!=='ul'))flush();(list??={k:'ul',items:[]}).items.push(m[1]);continue}
  if((m=/^\d+[.)]\s+(.+)$/.exec(line))){if(para.length||quote||(list&&list.k!=='ol'))flush();(list??={k:'ol',items:[]}).items.push(m[1]);continue}
  if(list||quote)flush()
  para.push(line.trim())
 }
 if(fig)errors.push(where+': lezáratlan ~~~ábra blokk')
 flush()
 return blocks
}
const blockText=b=>b.k==='fig'?[]:b.k==='ul'||b.k==='ol'?b.items:b.k==='q'?b.lines:[b.t]
export function parseScale(text,where='fejezet',translation=false){
 const errors=[]
 const {fm,body}=parseFrontmatter(text)
 for(const k of translation?['id','title']:REQUIRED)if(fm[k]==null||fm[k]==='')errors.push(where+': hiányzó frontmatter-mező: '+k)
 fm.sources=[].concat(fm.sources||[]);fm.related=[].concat(fm.related||[])
 const sections=[];let cur=null,buf=[]
 const close=()=>{if(cur){cur.blocks=sectionBlocks(buf,errors,where+' › '+cur.h);sections.push(cur)}buf=[]}
 for(const line of body.replace(/\r\n/g,'\n').split('\n')){
  const m=/^##\s+(.+?)(?:\s+\{([a-z])\})?\s*$/.exec(line)
  if(m){close();if(m[2]&&!LEVELS[m[2]])errors.push(where+': ismeretlen szint-jelölés {'+m[2]+'}');cur={h:m[1].trim(),level:m[2]||'x'};continue}
  if(/^#\s/.test(line)){continue}
  if(cur)buf.push(line);else if(line.trim()&&!/^<!--/.test(line))errors.push(where+': szöveg az első ## fejléc előtt')
 }
 close()
 for(const s of sections){
  s.words=s.blocks.reduce((n,b)=>n+blockText(b).reduce((a,t)=>a+words(t),0),0)
  if(!s.words)errors.push(where+': üres szakasz: '+s.h)
 }
 return {fm,sections,errors}
}
const sortKeys=o=>Array.isArray(o)?o.map(sortKeys):o&&typeof o==='object'?Object.fromEntries(Object.keys(o).sort().map(k=>[k,sortKeys(o[k])])):o
export function build(){
 const errors=[]
 const src=JSON.parse(readFileSync(join(root,'content/sources.json'),'utf8')).sources
 const tiers=JSON.parse(readFileSync(join(root,'content/tiers.json'),'utf8')).scales
 const checkedOn=(()=>{try{return JSON.parse(readFileSync(new URL('../audit/sources.json',import.meta.url),'utf8')).generatedOn||null}catch{return null}})()
 const sourcesMod=`// GENERÁLT FÁJL – ne szerkeszd. Forrás: content/sources.json. Generálja: node tools/build-index.mjs\nexport const sourcesCheckedOn8=${JSON.stringify(checkedOn)}\nexport const sourcesData8=${JSON.stringify(Object.fromEntries(Object.entries(src).map(([k,v])=>[k,[v.label,v.type,v.ref,v.year??null]])),null,1)}\n// lusta betöltés: src/core/sources.mjs (a bundle-ben a modul beágyazott, ott ez a bejegyzés pótolja a dinamikus importot)\n;(globalThis.psycheUse??={}).sourcesData={checkedOn:sourcesCheckedOn8,data:sourcesData8}\n`
 const chapters={}
 const dir=join(root,'content/scales')
 if(existsSync(dir))for(const inst of readdirSync(dir).sort())for(const f of readdirSync(join(dir,inst)).filter(f=>f.endsWith('.md')).sort()){
  const slug=inst+'.'+f.slice(0,-3),where='content/scales/'+inst+'/'+f
  const {fm,sections,errors:e}=parseScale(readFileSync(join(dir,inst,f),'utf8'),where)
  errors.push(...e)
  if(fm.id!==slug)errors.push(where+': az id ('+fm.id+') nem egyezik az útvonallal ('+slug+')')
  const t=tiers[slug]
  if(!t)errors.push(where+': a skála nincs a content/tiers.json-ban')
  else for(const k of ['tier','status','review'])if(fm[k]!==t[k])errors.push(where+': '+k+' eltér a tiers.json-tól ('+fm[k]+' ≠ '+t[k]+')')
  for(const k of fm.sources)if(!src[k])errors.push(where+': ismeretlen forráskulcs: '+k)
  for(const r of fm.related)if(!tiers[r])errors.push(where+': ismeretlen kapcsolódó skála: '+r)
  chapters[slug]={id:slug,title:fm.title,instrument:fm.instrument,tier:fm.tier,status:fm.status,review:fm.review,updated:fm.updated,sources:fm.sources,related:fm.related,sections}
 }
 const version=createHash('sha256').update(JSON.stringify(sortKeys(chapters))).digest('hex').slice(0,12)
 const pack=(o)=>'export default {\n'+Object.entries(o).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\n'
 const byInst=(o)=>{const g={};for(const [k,v] of Object.entries(o))(g[k.split('.')[0]]??={})[k]=v;return g}
 const index=Object.fromEntries(Object.entries(chapters).map(([k,c])=>[k,{title:c.title,instrument:c.instrument,tier:c.tier,status:c.status,review:c.review,updated:c.updated}]))
 const chaptersMod=`// GENERÁLT FÁJL – ne szerkeszd. Forrás: content/scales/**/*.md. Generálja: node tools/build-index.mjs\nexport const chapterVersion=${JSON.stringify(version)}\nexport const chapterIndex={\n${Object.entries(index).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')}\n}\n`
 const files={'src/generated/sources.mjs':sourcesMod,'src/generated/chapters.mjs':chaptersMod}
 const HDR='// GENERÁLT FÁJL – ne szerkeszd. Generálja: node tools/build-index.mjs\n'
 // a szöveg kérdőívenként külön modul, hogy induláskor ne töltsön be minden fejezetet
 for(const [inst,o] of Object.entries(byInst(chapters)))files[`src/generated/ch-${inst}.mjs`]=HDR+pack(o)
 // fordítások: content/i18n/<nyelv>/scales/<kérdőív>/<skála>.md → src/generated/ch-<nyelv>-<kérdőív>.mjs (a magyar szerkezetet követik)
 const tr={}
 for(const lang of ['en','de']){
  const out={},d=join(root,'content/i18n',lang,'scales')
  if(existsSync(d))for(const inst of readdirSync(d).sort())for(const f of readdirSync(join(d,inst)).filter(f=>f.endsWith('.md')).sort()){
   const slug=inst+'.'+f.slice(0,-3),where=`content/i18n/${lang}/scales/${inst}/${f}`
   const {fm,sections,errors:e}=parseScale(readFileSync(join(d,inst,f),'utf8'),where,true)
   errors.push(...e)
   const hu=chapters[slug]
   if(!hu){errors.push(where+': nincs magyar forrásfejezet');continue}
   if(fm.id!==slug)errors.push(where+': az id nem egyezik az útvonallal')
   if(sections.length!==hu.sections.length)errors.push(`${where}: ${sections.length} szakasz, a magyarban ${hu.sections.length}`)
   else sections.forEach((sec,i)=>{
    const h=hu.sections[i]
    if(sec.level!==h.level)errors.push(`${where}: a(z) ${i+1}. szakasz szintjelölése eltér (${sec.level} ≠ ${h.level})`)
    const kinds=b=>b.map(x=>x.k+(x.layer?':'+x.layer:'')+(x.k==='fig'?':'+x.type+':'+x.items.length:'')).join(',')
    if(kinds(sec.blocks)!==kinds(h.blocks))errors.push(`${where}: a(z) ${i+1}. szakasz blokk-szerkezete eltér a magyartól`)
   })
   out[slug]={title:fm.title,sections:sections.map(({h,level,blocks})=>({h,level,blocks}))}
  }
  tr[lang]=out
  for(const [inst,o] of Object.entries(byInst(out)))files[`src/generated/ch-${lang}-${inst}.mjs`]=HDR+pack(o)
 }
 return {errors,files,version,count:Object.keys(chapters).length,translated:{en:Object.keys(tr.en).length,de:Object.keys(tr.de).length}}
}
function main(){
 const {errors,files,version,count,translated}=build()
 // a korábbi generált fájlok és a már nem létező kérdőívek moduljai (a sources.mjs és a chapters.mjs marad)
 const stale=existsSync(join(root,'src/generated'))?readdirSync(join(root,'src/generated')).map(f=>'src/generated/'+f).filter(p=>!Object.hasOwn(files,p)&&/\/(ch-[a-z0-9-]+|chapters\.[a-z]{2})\.mjs$/.test(p)):[]
 if(process.argv.includes('--check')){
  for(const [p,t] of Object.entries(files))if(!existsSync(join(root,p))||readFileSync(join(root,p),'utf8')!==t)errors.push(p+' elavult: futtasd a node tools/build-index.mjs parancsot, és commitold')
  for(const p of stale)errors.push(p+' felesleges generált fájl: futtasd a node tools/build-index.mjs parancsot')
 }else if(!errors.length){
  mkdirSync(join(root,'src/generated'),{recursive:true})
  for(const [p,t] of Object.entries(files))writeFileSync(join(root,p),t)
  for(const p of stale)unlinkSync(join(root,p))
 }
 if(errors.length){console.error('HIBA:\n - '+errors.join('\n - '));process.exit(1)}
 console.log(`build-index: ${count} Markdown-fejezet, tartalom-hash ${version}, fordított fejezet: en ${translated.en}, de ${translated.de}`)
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main()
