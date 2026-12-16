// A tudástár fordításainak ellenőrzése és lefedettsége: node tools/i18n-check-kb.mjs [en] [de] [--strict] [--json]
// Szabály: nincs felesleges kulcs, nincs üres szöveg, nincs nyers HTML, azonos {helyőrzők}, nincs magyar maradék.
// A lefedettség szócikkenként számol: egy szócikk akkor lefordított, ha minden szövege megvan és hibátlan.
import {readFileSync,existsSync} from 'node:fs'
import {kbData} from '../src/features/kb.mjs'
import {kbLeaves,kbFileOf,kbArticles,kbProblems,KB_FILES} from '../src/core/kb-i18n.mjs'
const args=process.argv.slice(2),strict=args.includes('--strict')
const langs=args.filter(a=>/^(en|de)$/.test(a));if(!langs.length)langs.push('en','de')
const root=new URL('../content/i18n/',import.meta.url)
const src=kbLeaves(kbData),articles=kbArticles(kbData)
export function kbCoverage(lang){
  const tr={},errors=[]
  for(const f of KB_FILES){
    const url=new URL(`${lang}/kb/${f}.json`,root);if(!existsSync(url))continue
    let d;try{d=JSON.parse(readFileSync(url,'utf8'))}catch{errors.push(`${lang}/kb/${f}.json: érvénytelen JSON`);continue}
    for(const [k,v] of Object.entries(d)){
      if(!(k in src))errors.push(`${lang}/kb/${f}.json: felesleges kulcs ${k}`)
      else if(kbFileOf(k)!==f)errors.push(`${lang}/kb/${f}.json: rossz fájlban: ${k}`)
      else tr[k]=v
    }
  }
  const bad=new Set()
  for(const [k,v] of Object.entries(tr)){const p=kbProblems(k,src[k],v);if(p.length){bad.add(k);errors.push(`${lang}: ${k}: ${p.join(', ')}`)}}
  const done=articles.filter(([,paths])=>paths.every(p=>p in tr&&!bad.has(p))).length
  const words=Object.keys(tr).reduce((n,k)=>n+src[k].split(/\s+/).length,0)
  return {tr,errors,texts:Object.keys(tr).length,total:Object.keys(src).length,done,articles:articles.length,words}
}
if(import.meta.url===new URL(process.argv[1],'file://').href||process.argv[1]?.endsWith('i18n-check-kb.mjs')){
  let fail=false
  for(const l of langs){
    const r=kbCoverage(l)
    r.errors.slice(0,25).forEach(e=>console.log(e));if(r.errors.length>25)console.log(`… még ${r.errors.length-25} hiba`)
    console.log(`i18n-check-kb ${l}: ${r.done}/${r.articles} szócikk, ${r.texts}/${r.total} szöveg, ${r.words} szó, ${r.errors.length} hiba`)
    if(r.errors.length||(strict&&r.texts<r.total))fail=true
  }
  process.exit(fail?1:0)
}
