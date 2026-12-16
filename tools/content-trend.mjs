// Kiadásonkénti tartalmi trend: node tools/content-trend.mjs [--check]
// Forrás: a git-történet azon commitjai, amelyekben van audit/content.json (kiadás-pillanatkép), plusz a munkafa jelenlegi állapota.
// Kimenet: audit/trend.json (generált) és docs/TREND.md. --check: nem ír; hibával kilép, ha a commitolt trend elavult.
// A történeti sorok (sha szerint) nem változhatnak; az új kiadás-commitok hiánya nem hiba (a következő generálás pótolja),
// sekély klónban a hiányzó commitok kimaradnak az összevetésből.
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'
const root=join(dirname(fileURLToPath(import.meta.url)),'..')
const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8',maxBuffer:1<<28,stdio:['ignore','pipe','ignore']})
const pct=(a,b)=>b?Math.round(a*1000/b)/10:0

// Egy pillanatkép: rd(útvonal)->szöveg|null, ls()->fájllista (repo-relatív útvonalak)
function snapshot(rd,ls){
  const ac=rd('audit/content.json');if(!ac)return null
  const a=JSON.parse(ac),s=a.summary,sc=a.scales||[]
  const src=rd('audit/sources.json'),sj=src?JSON.parse(src):null
  const okKeys=new Set(sj?Object.entries(sj.sources||{}).filter(([,v])=>v.status==='ellenőrzött').map(([k])=>k):[])
  const hasKeys=sc.length>0&&sc.every(x=>Array.isArray(x.sourceKeys))
  const files=ls()
  const cnt=(l,re)=>files.filter(f=>f.startsWith(`content/i18n/${l}/`)&&re.test(f)).length
  const ui=l=>{const t=rd(`content/i18n/${l}/ui.json`);return t?Object.keys(JSON.parse(t)).length:0}
  const tiers={};for(const [t,v] of Object.entries(s.tiers))tiers[t]={scales:v.scales,meetMinimum:v.meetMinimum,avgDeep:v.avgDeep,avgShared:v.avgShared}
  const tests=files.filter(f=>/^content\/i18n\/hu\/tests\/.+\.json$/.test(f)).length
  return {
    scales:s.scales,tiers,meetMinimum:s.meetMinimum,coveragePct:s.coveragePct,
    totalWords:s.totalWords,uniqueWords:s.uniqueWords,sharedPctSite:s.sharedPctSite,
    ready:s.ready,sectionsFull:s.sectionsFull,reviewed:s.reviewed,
    sources:sj?{total:sj.total,verified:sj.verified,mismatched:sj.mismatched,notRun:sj.notRun}:null,
    chaptersWithAllSourcesVerified:hasKeys&&sj?sc.filter(x=>x.sourceKeys.length&&x.sourceKeys.every(k=>okKeys.has(k))).length:null,
    translation:{
      huTests:tests,
      en:{chapters:cnt('en',/\/scales\/.+\.md$/),tests:cnt('en',/\/tests\/.+\.json$/),uiKeys:ui('en')},
      de:{chapters:cnt('de',/\/scales\/.+\.md$/),tests:cnt('de',/\/tests\/.+\.json$/),uiKeys:ui('de')}}
  }
}
export function build(){
  const releases=[]
  const log=git('log','--first-parent','--reverse','--format=%H%x09%h%x09%as%x09%s').trim().split('\n').filter(Boolean)
  for(const line of log){
    const [full,short,date,...rest]=line.split('\t'),subject=rest.join('\t')
    const rd=p=>{try{return git('show',`${full}:${p}`)}catch{return null}}
    if(!rd('audit/content.json'))continue
    const ls=()=>git('ls-tree','-r','--name-only',full,'--','content/i18n').split('\n').filter(Boolean)
    const snap=snapshot(rd,ls)
    const title=subject.replace(/\s*\(#\d+\)\s*$/,'')
    const version=(title.match(/\b(\d+\.\d+(?:\.\d+)?)/)||[])[1]||short
    releases.push({sha:short,date,version,title,...snap})
  }
  const rd=p=>existsSync(join(root,p))?readFileSync(join(root,p),'utf8'):null
  const walk=(d,out=[])=>{if(!existsSync(join(root,d)))return out;for(const e of readdirSync(join(root,d),{withFileTypes:true})){const p=d+'/'+e.name;e.isDirectory()?walk(p,out):out.push(p)}return out}
  const current={label:'munkafa',...snapshot(rd,()=>walk('content/i18n'))}
  return {note:'Generált fájl (node tools/content-trend.mjs); kézzel ne szerkeszd. Minden szám a kiadás-commitok audit/content.json és audit/sources.json pillanatképéből, valamint a content/i18n fájllistából származik.',releases,current}
}
export function markdown(t){
  const rows=[...t.releases,{...t.current,sha:'–',date:'–',version:'munkafa'}]
  const f=(x,n)=>x==null?'–':x
  const L=['# Tartalmi trend','','Generált fájl: `node tools/content-trend.mjs`. Kézzel ne szerkeszd. Forrás: a kiadás-commitok `audit/content.json` és `audit/sources.json` pillanatképe, a fordítási lefedettség a `content/i18n` fájllistából.','',
   '## Fejezetek és szószám','',
   '| Kiadás | Commit | Dátum | A | B | C | Szint-minimum | „Kész” | 15 szakasz | Szószám | Közös szöveg (oldal, %) |','|---|---|---|---|---|---|---|---|---|---|---|']
  for(const r of rows)L.push(`| ${r.version} | ${r.sha} | ${r.date} | ${r.tiers.A.scales} | ${r.tiers.B.scales} | ${r.tiers.C.scales} | ${r.meetMinimum}/${r.scales} | ${r.ready} | ${r.sectionsFull} | ${r.totalWords} | ${r.sharedPctSite} |`)
  L.push('','## Szintenkénti átlagok (A / B / C)','','| Kiadás | Mély szöveg átlag (szó) | Közös szöveg átlag (%) |','|---|---|---|')
  for(const r of rows){const T=r.tiers;L.push(`| ${r.version} | ${['A','B','C'].map(k=>T[k].avgDeep).join(' / ')} | ${['A','B','C'].map(k=>T[k].avgShared).join(' / ')} |`)}
  L.push('','## Források','','| Kiadás | Forrás összesen | Ellenőrzött | Eltérő | Fejezet, amelynek minden forrása PubMed-egyeztetett | Lektorált fejezet |','|---|---|---|---|---|---|')
  for(const r of rows)L.push(`| ${r.version} | ${f(r.sources?.total)} | ${f(r.sources?.verified)} | ${f(r.sources?.mismatched)} | ${f(r.chaptersWithAllSourcesVerified)}/${r.scales} | ${r.reviewed} |`)
  L.push('','## Fordítási lefedettség','','| Kiadás | en fejezet | de fejezet | en kérdőív | de kérdőív | en felületi kulcs | de felületi kulcs |','|---|---|---|---|---|---|---|')
  for(const r of rows){const x=r.translation;L.push(`| ${r.version} | ${x.en.chapters}/${r.scales} | ${x.de.chapters}/${r.scales} | ${x.huTests?`${x.en.tests}/${x.huTests}`:x.en.tests} | ${x.huTests?`${x.de.tests}/${x.huTests}`:x.de.tests} | ${x.en.uiKeys} | ${x.de.uiKeys} |`)}
  L.push('','Megjegyzés: a „kész” státusz és a „PubMed-egyeztetett forrású fejezet” szám a `content-audit` kapuja szerinti; a „–” azt jelenti, hogy az adott pillanatképben a mező nem állt rendelkezésre.','')
  return L.join('\n')
}
const trendPath=join(root,'audit/trend.json'),mdPath=join(root,'docs/TREND.md')
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const t=build(),json=JSON.stringify(t,null,1)+'\n',md=markdown(t)
  if(process.argv.includes('--check')){
    const errs=[]
    if(!existsSync(trendPath)||!existsSync(mdPath)){console.error('Hiányzik az audit/trend.json vagy a docs/TREND.md: futtasd node tools/content-trend.mjs');process.exit(1)}
    const old=JSON.parse(readFileSync(trendPath,'utf8'))
    const now=new Map(t.releases.map(r=>[r.sha,r]))
    for(const r of old.releases){const n=now.get(r.sha);if(n&&JSON.stringify(n)!==JSON.stringify(r))errs.push(`a(z) ${r.sha} (${r.version}) sora eltér a git-történettől`)}
    if(JSON.stringify(old.current)!==JSON.stringify(t.current))errs.push('a „munkafa” sor elavult')
    // a Markdown a commitolt JSON-ból származik
    if(readFileSync(mdPath,'utf8')!==markdown(old))errs.push('docs/TREND.md nem egyezik az audit/trend.json-nal')
    if(errs.length){console.error('Elavult tartalmi trend:\n  '+errs.join('\n  ')+'\nFuttasd: node tools/content-trend.mjs');process.exit(1)}
    console.log(`Tartalmi trend naprakész: ${old.releases.length} kiadás-pillanatkép + munkafa`)
  }else{
    writeFileSync(trendPath,json);writeFileSync(mdPath,md)
    console.log(`Tartalmi trend: ${t.releases.length} kiadás + munkafa -> audit/trend.json, docs/TREND.md`)
  }
}
