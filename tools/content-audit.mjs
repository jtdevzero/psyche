// Tartalmi audit: skálánként méri azt a szöveget, amelyet az olvasó ténylegesen megmutat.
// Kimenet: audit/content.json és AUDIT-CONTENT.md. Futtatás: node tools/content-audit.mjs [--check]
//   --check: nem ír, hanem hibával kilép, ha a commitolt kimutatás elavult (a `generated` és `updated` mezők nélkül).
// Hibával (kilépési kód 1) leáll, ha: tiers.json nem fedi pontosan a skálákat; "kész" státuszú fejezet a szintje minimuma alatt van,
// vagy a közös szöveg aránya 10% fölött, vagy forrása ellenőrizetlen.
import {readFileSync,writeFileSync,existsSync,readdirSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {dirname,join} from 'node:path'
import {parseScale} from './build-index.mjs'
import {words,tokens,readMinutes} from '../src/core/text.mjs'
export {words,tokens}
const root=join(dirname(fileURLToPath(import.meta.url)),'..')
export const TIERS={
 A:{short:[150,250],detailed:[900,1400],deep:[3000,4500]},
 B:{short:[120,200],detailed:[500,800],deep:[1200,2000]},
 C:{short:[80,150],detailed:[300,600],deep:null}
}
export const SECTIONS=[ // 7. pont: a 15 kötelező szakasz, fejléc-felismeréssel
 ['Röviden',/röviden/],['Mit mér, és mit nem',/mit mér|mit nem/],['Hogyan működik',/hogyan működik|működés/],['Honnan alakulhat ki',/honnan|kialakul/],
 ['Szükségletek és belső konfliktus',/szükséglet|konfliktus/],['Automatikus gondolatok',/automatikus gondolat/],['Aktiváló helyzetek és fenntartó körök',/aktivál|fenntart/],
 ['Életterületek',/életterület/],['Erősségek és vakfoltok',/erősség|vakfolt/],['Megkülönböztetés',/megkülönböztet/],['Alacsony, közepes és magas pontszám',/alacsony|magas pontszám/],
 ['Esetek',/^esetek?|eset(ek)?\b/],['Kommunikációs példák',/kommunikáci/],['Gyakorlatok',/gyakorlat/],['Szakirodalom és korlátok',/szakirodalom|korlát/]
]
const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&')
// HTML-ből szöveges blokkok: csak bekezdés, idézet, listaelem (a feliratok és címkék nem tartalom)
export function blocks(html){
 const out=[]
 String(html||'').replace(/<(p|blockquote|li)\b[^>]*>([\s\S]*?)<\/\1>/gi,(_,__,inner)=>{
  const t=ent(inner.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim()
  if(t)out.push(t)
  return ''
 })
 return out
}
// Markdown-fejezet: a build-index parserével (egy definíció)
const blockTexts=b=>b.k==='fig'?[]:b.k==='ul'||b.k==='ol'?b.items:b.k==='q'?b.lines:b.k==='h3'?[]:[b.t]
export function chapterParts(text,where){
 const {fm,sections,errors}=parseScale(text,where)
 const texts=ss=>ss.flatMap(x=>x.blocks.flatMap(blockTexts))
 const heads=sections.map(x=>x.h.toLowerCase())
 const h3under=rx=>sections.filter(x=>rx.test(x.h.toLowerCase())).reduce((n,x)=>n+x.blocks.filter(b=>b.k==='h3').length,0)
 return {fm,errors,
  short:texts(sections.filter(x=>x.level==='r')),
  detailed:texts(sections.filter(x=>x.level==='r'||x.level==='d')),
  all:texts(sections),
  sectionFlags:SECTIONS.map(([,rx])=>heads.some(h=>rx.test(h))?1:0),
  cases:h3under(/eset/),exercises:h3under(/gyakorlat/),
  // 10.77 · leltár-szempontok: ábrák, a sávábra jelölése, segítségkérő szakasz
  figs:sections.flatMap(x=>x.blocks.filter(b=>b.k==='fig').map(b=>b.type)),
  bandLabelled:(()=>{const b=sections.flatMap(x=>x.blocks).filter(b=>b.k==='fig'&&b.type==='bands');return b.length?b.every(f=>/saját|helyi|házi|nem publikált|nem norma|nem klinikai|nem hivatalos|nem szakirodalmi|tájékozódó|nem validált|kutatási háttér nélkül|csak az appon/i.test(f.desc||'')):null})(),
  helpSection:heads.some(h=>/segítséget kérni/.test(h))}
}
async function legacy(slug,id,key,mods){
 const {chapter9,readingAdds9}=mods.studio
 const {story10,abandonment10,trust10}=mods.es
 const {fieldScenes}=mods.ex,{essays10}=mods.es
 const [scene,phrase,task]=fieldScenes[slug]
 const intro=essays10[slug]
 const chapter=blocks(chapter9(id,key))                // 15 rész, benne a bevezető is
 const book=await mods.loadReading(id)
 const addRows=readingAdds9(book,id,key)
 const adds=addRows.flatMap(([,,lines])=>lines)
 const steps=addRows.filter(([i])=>i===11).reduce((n,[,,l])=>n+l.length,0)
 const deepParts=({'ysq.ed':story10,'ysq.ab':abandonment10,'ysq.ma':trust10})[slug]?.split('\n#').flatMap(p=>p.split('\n').slice(1))||[]
 const probe=(mods.q.probes8[slug]||mods.q.schemaProbes8[slug])
 const outside=[scene,probe,'Írd le, mit látna egy jelenlévő, majd azt, ami csak belülről érzékelhető. Melyik részletet lenne érdemes megkérdezni a másiktól, mielőtt következtetést vonsz le?']
 const study=blocks(mods.depth.depth8(id,key))        // régi "Pszichológiai háttér" blokk (sablonszöveg-forrás)
 const short=[intro,scene,phrase,task]
 const chapterOwn=chapter.filter(b=>!b.startsWith(intro.slice(0,40)))
 const detailed=[intro,...chapterOwn,...adds]
 return {short,detailed,deepExtra:[...deepParts,...outside],essay:deepParts,study,steps,sourcesHtml:chapter9(id,key)}
}
const gitDate=file=>{try{return execFileSync('git',['log','-1','--format=%cs','--',file],{cwd:root,encoding:'utf8'}).trim()||null}catch{return null}}
const uniq=a=>[...new Set(a)]
export async function collect(tiersOverride){
 const [studio,ex,es,ld,qs,dp,gl,ct,cs,sc,rs]=await Promise.all(['studio9','examples8','essays10','reading-index','questions8','depth8','glossary8','catalog','cases8','schema8','resource6'].map(m=>import(pathToFileURL(join(root,m+'.mjs')).href)))
 await (await import(pathToFileURL(join(root,'src/core/sources.mjs')).href)).loadSources()
 const mods={studio,ex,es,loadReading:ld.loadReading,q:qs,depth:dp}
 const tiers=tiersOverride||JSON.parse(readFileSync(join(root,'content/tiers.json'),'utf8')).scales
 const slugs=Object.keys(ex.fieldScenes)
 const rows=[],texts={}
 for(const slug of slugs){
  const [id,key]=slug.split('.')
  const t=tiers[slug]
  const mdPath=join(root,'content/scales',id,key+'.md')
  let parts,sections=0,sectionList=SECTIONS.map(()=>0),src=[],fm=null,structure='régi (JS-objektum)',updated=gitDate('essays10.mjs')
  if(existsSync(mdPath)){
   const ch=chapterParts(readFileSync(mdPath,'utf8'),'content/scales/'+id+'/'+key+'.md')
   fm=ch.fm;sectionList=ch.sectionFlags;sections=sectionList.reduce((a,b)=>a+b,0)
   parts={short:ch.short,detailed:ch.detailed,deepExtra:[],study:[],mdAll:ch.all,cases:ch.cases,exercises:ch.exercises,figs:ch.figs,bandLabelled:ch.bandLabelled,helpSection:ch.helpSection,mdErrors:ch.errors}
   src=[].concat(fm.sources||[])
   structure='Markdown (content/scales)';updated=gitDate('content/scales/'+id+'/'+key+'.md')||updated
  }else{
   parts=await legacy(slug,id,key,mods)
   const [csrc]=(sc.schemaCases8[slug]||cs.cases8[id])
   src=uniq([csrc,...[...parts.sourcesHtml.matchAll(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\//g)].map(m=>m[1])])
   const lessonSrc=Object.entries(gl.sources8).filter(([k,v])=>parts.sourcesHtml.includes(v[2].startsWith('https:')?v[2]:'/'+v[2]+'/')).map(([k])=>k)
   src=uniq([csrc,...lessonSrc])
  }
  const own=[...(parts.mdAll||[...parts.detailed,...parts.deepExtra,...parts.study])]
  const seen=new Set(),corpus=[]
  for(const b of own){const k=b.replace(/\s+/g,' ');if(!seen.has(k)){seen.add(k);corpus.push(b)}}
  texts[slug]={corpus,parts}
  rows.push({slug,id,key,t,fm,sections,sectionList,src,structure,updated})
 }
 return {rows,texts,tiers,slugs,sources:gl.sources8,catalog:ct.catalog,labels:ex.scaleLabels,cases:{cases8:cs.cases8,schemaCases8:sc.schemaCases8}}
}
const N=5
export async function audit(opts={}){
 const D=await collect(opts.tiers)
 const {rows,texts,tiers,slugs}=D
 const errors=[]
 // tiers.json és a skálák egyezése
 for(const s of slugs)if(!tiers[s])errors.push('tiers.json: hiányzó skála '+s)
 for(const s of Object.keys(tiers))if(!slugs.includes(s))errors.push('tiers.json: ismeretlen skála '+s)
 for(const [s,v] of Object.entries(tiers)){
  if(!TIERS[v.tier])errors.push('tiers.json: érvénytelen szint '+s)
  if(!['bevezető','mintafejezet','vázlat','kész'].includes(v.status))errors.push('tiers.json: érvénytelen státusz '+s)
  if(!['nincs','belső','szakpszichológus'].includes(v.review))errors.push('tiers.json: érvénytelen lektorálás '+s)
 }
 // 5 szavas n-gramok: hány skálában fordul elő
 const count=new Map(),tok={}
 for(const r of rows){
  const tk=tokens(texts[r.slug].corpus.join(' '));tok[r.slug]=tk
  const seen=new Set()
  for(let i=0;i+N<=tk.length;i++){const g=tk.slice(i,i+N).join(' ');if(!seen.has(g)){seen.add(g);count.set(g,(count.get(g)||0)+1)}}
 }
 const stat={}
 for(const r of rows){
  const tk=tok[r.slug],covered=new Uint8Array(tk.length)
  for(let i=0;i+N<=tk.length;i++)if(count.get(tk.slice(i,i+N).join(' '))>1)for(let j=i;j<i+N;j++)covered[j]=1
  const shared=covered.reduce((a,b)=>a+b,0)
  stat[r.slug]={tokens:tk.length,shared,unique:tk.length-shared}
 }
 const out=[]
 for(const r of rows){
  const {parts,corpus}=texts[r.slug],tr=r.t&&TIERS[r.t.tier]?r.t:{tier:'B',status:'bevezető',review:'nincs'} // hibás bejegyzés: a hiba már fent szerepel
  const sum=a=>a.reduce((n,x)=>n+words(x),0)
  const md=r.structure.startsWith('Markdown')
  const wShort=md?sum(parts.short):sum(parts.short)
  const wDetailed=sum(parts.detailed)
  const wDeep=md?sum(parts.mdAll):sum(parts.detailed)+sum(parts.deepExtra)
  for(const e of parts.mdErrors||[])errors.push(e)
  const wTotal=sum(corpus)
  const lim=TIERS[tr.tier]
  const checks={short:wShort>=lim.short[0],detailed:wDetailed>=lim.detailed[0],deep:lim.deep?wDeep>=lim.deep[0]:null}
  const meets=checks.short&&checks.detailed&&checks.deep!==false
  const st=stat[r.slug]
  const sharedPct=st.tokens?Math.round(st.shared*1000/st.tokens)/10:0
  const cat=D.catalog[r.id]
  const specificCase=!!D.cases.schemaCases8[r.slug]
  const deepArticle=['ysq.ed','ysq.ab','ysq.ma'].includes(r.slug)
  const srcRows=r.src.map(k=>({key:k,state:'nem ellenőrzött'}))
  out.push({slug:r.slug,instrument:r.id,instrumentName:cat.n,scale:D.labels[r.id][r.key],tier:tr.tier,status:tr.status,review:tr.review,structure:r.structure,
   words:{short:wShort,detailed:wDetailed,deep:wDeep,essay:sum(parts.essay||[]),total:wTotal,unique:st.unique,readMinutes:readMinutes(wDeep)},
   sharedPct,sections:{found:r.sections,of:SECTIONS.length},
   figures:md?{n:parts.figs.length,types:[...new Set(parts.figs)].sort()}:{n:0,types:[]},
   bandLabelled:md?parts.bandLabelled:null,helpSection:md?parts.helpSection:null,
   translated:md?{en:existsSync(new URL('../content/i18n/en/scales/'+r.slug.replace('.','/')+'.md',import.meta.url)),de:existsSync(new URL('../content/i18n/de/scales/'+r.slug.replace('.','/')+'.md',import.meta.url))}:{en:false,de:false},
   cases:md?parts.cases:(specificCase?1:0)+(deepArticle?3:0),exercises:md?parts.exercises:1+(parts.steps||0),sources:r.src.length,
   sourceStatus:r.src.length?'nem ellenőrzött':'nincs forrás',meetsMinimum:meets,limits:lim,checks,updated:r.updated,sourceKeys:r.src})
 }
 // kész státusz kapuja
 const verified=new Set(opts.verifiedKeys||[])
 for(const o of out)if(o.status==='kész'){
  if(!o.meetsMinimum)errors.push(o.slug+': "kész", de a szószám a szint minimuma alatt van')
  if(o.sharedPct>=10)errors.push(o.slug+': "kész", de a közös szöveg aránya '+o.sharedPct+'%')
  if(o.sourceKeys.some(k=>!verified.has(k)))errors.push(o.slug+': "kész", de van ellenőrizetlen forrása')
  if(o.structure.startsWith('Markdown')&&o.sections.found<SECTIONS.length)errors.push(o.slug+': "kész", de '+o.sections.found+'/15 kötelező szakasz van')
 }
 return {out,errors,sources:D.sources}
}
const pct=(n,d)=>d?Math.round(n*1000/d)/10:0
export function summarize(out){
 const by={A:[],B:[],C:[]};for(const o of out)by[o.tier].push(o)
 const meet=out.filter(o=>o.meetsMinimum).length
 const sum=k=>out.reduce((n,o)=>n+o.words[k],0)
 const tokAll=out.reduce((n,o)=>n+o.words.total,0)
 const shared=out.reduce((n,o)=>n+Math.round(o.words.total*o.sharedPct/100),0)
 const tiers=Object.fromEntries(Object.entries(by).map(([t,a])=>[t,{scales:a.length,meetMinimum:a.filter(o=>o.meetsMinimum).length,avgDeep:a.length?Math.round(a.reduce((n,o)=>n+o.words.deep,0)/a.length):0,avgShort:a.length?Math.round(a.reduce((n,o)=>n+o.words.short,0)/a.length):0,avgDetailed:a.length?Math.round(a.reduce((n,o)=>n+o.words.detailed,0)/a.length):0,avgShared:a.length?Math.round(a.reduce((n,o)=>n+o.sharedPct,0)/a.length*10)/10:0}]))
 return {scales:out.length,meetMinimum:meet,coveragePct:pct(meet,out.length),tiers,ready:out.filter(o=>o.status==='kész').length,
  sharedPctSite:pct(shared,tokAll),totalWords:sum('total'),uniqueWords:sum('unique'),sectionsFull:out.filter(o=>o.sections.found===SECTIONS.length).length,withFigures:out.filter(o=>o.figures.n).length,figuresTotal:out.reduce((n,o)=>n+o.figures.n,0),bandsUnlabelled:out.filter(o=>o.bandLabelled===false).length,noHelp:out.filter(o=>o.helpSection===false).length,partlyTranslated:out.filter(o=>!(o.translated.en&&o.translated.de)).length,reviewed:out.filter(o=>o.review!=='nincs').length}
}
function markdown(out,sum,sourcesInfo){
 const L=[]
 L.push('# PSYCHE – tartalmi audit','','*Generált fájl: `node tools/content-audit.mjs`. Kézzel ne szerkeszd.*','')
 L.push('## Mit mér a szkript','',
  '- **Röviden / Részletesen / Mélyebben**: az olvasó három mélységi szintjének szószáma, a `studio9.mjs` tényleges függvényeiből (`chapter9`, `readingAdds9`), nem becslésből. A „Mélyebben” a három mintafejezetnél a hosszú esszét is tartalmazza; az esszé önmagában a `words.essay` mezőben (audit/content.json) látható. A más skálákból kölcsönzött „Másik nézőpont” szöveg nem számít bele.',
  '- **Közös szöveg**: azoknak a szavaknak az aránya, amelyek legalább egy másik skála szövegében is előforduló 5 szavas sorozatban szerepelnek. Az oldalon belül azonos bekezdések egyszer számítanak.',
  '- **Szakaszok**: a 7. pont 15 kötelező szakaszából hány található meg. A régi, JS-objektumban élő tartalom nem ezt a sablont követi, ezért 0, amíg `content/scales/*.md` fájlba nem kerül.',
  '- **Szint-minimum**: a szint mindhárom olvasási szintjének minimumát teljesíti (C-nél nincs „Mélyebben”). A minimum szükséges, nem elégséges feltétel: a „kész” státuszhoz kötelező szakaszok, <10% közös szöveg és ellenőrzött források is kellenek.',
  '- **Lektorálás**: `content/tiers.json` rögzíti. Jelenleg egyetlen fejezet sincs független szakpszichológus által ellenőrizve.','')
 L.push('## Összkép','','| Mutató | Érték |','|---|---:|',
  `| Skálák | ${sum.scales} |`,`| Szint-minimumot teljesítő skála | ${sum.meetMinimum} / ${sum.scales} (${sum.coveragePct}%) |`,
  `| „Kész” státuszú fejezet | ${sum.ready} |`,`| Mind a 15 szakaszt tartalmazó fejezet | ${sum.sectionsFull} |`,`| Ábrát tartalmazó fejezet (ábra összesen) | ${sum.withFigures} (${sum.figuresTotal}) |`,`| Jelöletlen (helyi/nem publikált) sávábra | ${sum.bandsUnlabelled} |`,`| Segítségkérő szakasz nélküli fejezet | ${sum.noHelp} |`,`| en vagy de fordítás nélküli fejezet | ${sum.partlyTranslated} |`,`| Lektorált fejezet (belső vagy szakpszichológus) | ${sum.reviewed} |`,
  `| Szószám összesen (egyedi bekezdésekkel) | ${sum.totalWords.toLocaleString('hu-HU')} |`,`| Ebből nem közös szöveg | ${sum.uniqueWords.toLocaleString('hu-HU')} |`,`| Közös szöveg aránya az egész oldalon | ${sum.sharedPctSite}% |`,'')
 L.push('| Szint | Skála | Minimumot teljesít | Átl. Röviden | Átl. Részletesen | Átl. Mélyebben | Átl. közös szöveg |','|---|---:|---:|---:|---:|---:|---:|')
 for(const [t,v] of Object.entries(sum.tiers)){const lim=TIERS[t];L.push(`| ${t} (min. ${lim.short[0]} / ${lim.detailed[0]} / ${lim.deep?lim.deep[0]:'–'}) | ${v.scales} | ${v.meetMinimum} | ${v.avgShort} | ${v.avgDetailed} | ${v.avgDeep} | ${v.avgShared}% |`)}
 L.push('','## Források','',sourcesInfo,'')
 L.push('## Skálák','','| Skála | Kérdőív | Szint | Státusz | Lektorálás | Röv. | Részl. | Mélyebb. | Olvasás (perc) | Egyedi szó | Közös % | Szakasz | Eset | Gyak. | Forrás | Min. | Ábra | Sávábra jelölt | Segítség-szakasz | en/de | Frissítve |','|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|---|---|')
 for(const o of out)L.push(`| ${o.scale} (\`${o.slug}\`) | ${o.instrumentName} | ${o.tier} | ${o.status} | ${o.review} | ${o.words.short} | ${o.words.detailed} | ${o.words.deep} | ${o.words.readMinutes} | ${o.words.unique} | ${o.sharedPct} | ${o.sections.found}/${o.sections.of} | ${o.cases} | ${o.exercises} | ${o.sources} | ${o.meetsMinimum?'igen':'nem'} | ${o.figures.n?o.figures.n+' ('+o.figures.types.join(', ')+')':'–'} | ${o.bandLabelled==null?'–':o.bandLabelled?'igen':'NEM'} | ${o.helpSection==null?'–':o.helpSection?'igen':'NEM'} | ${o.translated.en&&o.translated.de?'igen':'hiányos'} | ${o.updated||'–'} |`)
 L.push('')
 return L.join('\n')
}
// Nyilvános kimutatás az alkalmazás számára (src/generated/audit-public.mjs): kérdőívenkénti összesítés, ugyanabból a mérésből, mint az audit/content.json.
export function publicAudit(json,sj){
 const verified=new Set(Object.entries(sj?.sources||{}).filter(([,v])=>v.status==='ellenőrzött').map(([k])=>k))
 const by=new Map()
 for(const o of json.scales){
  const g=by.get(o.instrument)||{id:o.instrument,name:o.instrumentName,scales:0,A:0,B:0,C:0,words:0,sources:new Set(),verified:new Set(),ready:0,reviewed:0,meets:0,shared:0}
  g.scales++;g[o.tier]++;g.words+=o.words.total;g.shared+=o.words.total*o.sharedPct/100;for(const k of o.sourceKeys){g.sources.add(k);if(verified.has(k))g.verified.add(k)}
  if(o.status==='kész')g.ready++;if(o.review!=='nincs')g.reviewed++;if(o.meetsMinimum)g.meets++
  by.set(o.instrument,g)
 }
 const instruments=[...by.values()].map(g=>[g.id,g.name,g.scales,g.A,g.B,g.C,g.words,g.sources.size,g.verified.size,g.meets,g.ready,g.reviewed,Math.round(g.shared*1000/Math.max(1,g.words))/10])
 const allKeys=new Set(json.scales.flatMap(o=>o.sourceKeys))
 const dates=json.scales.map(o=>o.updated).filter(Boolean).sort()
 return {generated:json.generated,summary:{scales:json.summary.scales,meetMinimum:json.summary.meetMinimum,ready:json.summary.ready,reviewed:json.summary.reviewed,totalWords:json.summary.totalWords,sharedPctSite:json.summary.sharedPctSite,tiers:Object.fromEntries(Object.entries(json.summary.tiers).map(([t,v])=>[t,[v.scales,v.meetMinimum,v.avgDeep,v.avgShared]]))},
  sources:{used:allKeys.size,total:sj?.total??0,verified:sj?.verified??0,mismatched:sj?.mismatched??0,checkedOn:sj?.generatedOn||'',networkRan:!!sj?.networkRan},
  chaptersUpdated:{first:dates[0]||'',last:dates.at(-1)||''},
  // oszlopok: id, név, skála, A, B, C, szószám, forrás, ellenőrzött forrás, szint-minimumot teljesít, kész, átnézett, közös szöveg %
  columns:['id','name','scales','A','B','C','words','sources','verified','meets','ready','reviewed','sharedPct'],instruments}
}
export const pubModule=pub=>'// GENERÁLT FÁJL – ne szerkeszd. Forrás: audit/content.json és audit/sources.json. Generálja: node tools/content-audit.mjs\nexport const auditPublic='+JSON.stringify(pub)+'\n'
async function main(){
 let sj0=null
 let verified=[],sourcesInfo='A forrásokat a `node tools/verify-sources.mjs` ellenőrzi (`audit/sources.json`). Az eredmény még nem készült el.'
 const sp=join(root,'audit/sources.json')
 if(existsSync(sp)){
  const sj=JSON.parse(readFileSync(sp,'utf8'));sj0=sj
  verified=Object.entries(sj.sources||{}).filter(([,v])=>v.status==='ellenőrzött').map(([k])=>k)
  sourcesInfo=`Forrásjegyzék: ${sj.total} forrás, ebből ellenőrzött: ${sj.verified}. A forrásellenőrzés ${sj.networkRan?'lefutott':'**nem futott le** (nincs hálózat), ezért egyik forrás sem számít ellenőrzöttnek'}.`
 }
 const {out,errors}=await audit({verifiedKeys:verified})
 const sum=summarize(out)
 const json={generated:new Date().toISOString().slice(0,10),summary:sum,scales:out}
 const md=markdown(out,sum,sourcesInfo)
 const pub=publicAudit(json,sj0)
 const pp=join(root,'src/generated/audit-public.mjs')
 const jp=join(root,'audit/content.json'),mp=join(root,'AUDIT-CONTENT.md')
 const strip=j=>JSON.stringify(j,(k,v)=>k==='generated'||k==='updated'?undefined:v)
 if(process.argv.includes('--check')){
  const old=existsSync(jp)?JSON.parse(readFileSync(jp,'utf8')):null
  if(!old||strip(old)!==strip(json))errors.push('audit/content.json elavult: futtasd a node tools/content-audit.mjs parancsot, és commitold')
  const oldMd=existsSync(mp)?readFileSync(mp,'utf8'):''
  const norm=s=>s.replace(/\| \d{4}-\d{2}-\d{2} \|\n/g,'| – |\n')
  if(norm(oldMd)!==norm(md))errors.push('AUDIT-CONTENT.md elavult: futtasd a node tools/content-audit.mjs parancsot, és commitold')
  const oldPub=existsSync(pp)?readFileSync(pp,'utf8'):''
  if(oldPub.replace(/"generated":"[^"]*"/,'')!==pubModule(pub).replace(/"generated":"[^"]*"/,''))errors.push('src/generated/audit-public.mjs elavult: futtasd a node tools/content-audit.mjs parancsot, és commitold')
 }else{
  mkdirSync(join(root,'audit'),{recursive:true})
  writeFileSync(jp,JSON.stringify(json,null,1)+'\n');writeFileSync(mp,md)
  mkdirSync(dirname(pp),{recursive:true});writeFileSync(pp,pubModule(pub))
 }
 console.log(`Tartalmi audit: ${sum.scales} skála · szint-minimum: ${sum.meetMinimum}/${sum.scales} (${sum.coveragePct}%) · közös szöveg az oldalon: ${sum.sharedPctSite}% · „kész” fejezet: ${sum.ready}`)
 for(const [t,v] of Object.entries(sum.tiers))console.log(`  ${t}: ${v.scales} skála, minimumot teljesít ${v.meetMinimum}, átlag R/Rész/M: ${v.avgShort}/${v.avgDetailed}/${v.avgDeep}, közös ${v.avgShared}%`)
 if(errors.length){console.error('HIBA:\n - '+errors.join('\n - '));process.exit(1)}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main()
