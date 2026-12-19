// Fordítások ellenőrzése: node tools/i18n-check.mjs [nyelv ...] [--ids a,b] [--strict]
// Szabály: azonos kulcsok, nem üres szöveg, azonos HTML-címkék és {helyőrzők}, nincs magyar ékezetes maradék a fordításban.
import {readFileSync,existsSync,readdirSync} from 'node:fs'
const root=new URL('../content/i18n/',import.meta.url)
const args=process.argv.slice(2),strict=args.includes('--strict')
const idsArg=args.find(a=>a.startsWith('--ids='))?.slice(6)
const langs=args.filter(a=>/^(en|de)$/.test(a));if(!langs.length)langs.push('en','de')
const srcIds=readdirSync(new URL('hu/tests/',root)).map(f=>f.replace('.json',''))
const ids=idsArg?idsArg.split(','):srcIds
const tags=s=>(s.match(/<\/?[a-z][^>]*>|\{[^}]+\}/gi)||[]).map(x=>x.replace(/\s+/g,' ')).sort().join('|')
const HU=/[őűŐŰ]|\b(és|hogy|nem|vagy|egy|ez|az|meg|még|nagyon|soha|mindig|gyakran)\b/i
let bad=0,done=0,total=0
for(const l of langs)for(const id of ids){
  total++
  const f=new URL(`${l}/tests/${id}.json`,root)
  if(!existsSync(f)){if(strict){console.log(`${l}/${id}: hiányzik`);bad++}continue}
  const src=JSON.parse(readFileSync(new URL(`hu/tests/${id}.json`,root),'utf8'))
  let dst;try{dst=JSON.parse(readFileSync(f,'utf8'))}catch(e){console.log(`${l}/${id}: érvénytelen JSON`);bad++;continue}
  const errs=[]
  for(const k of Object.keys(src)){
    if(!(k in dst)||typeof dst[k]!=='string'||!dst[k].trim()){errs.push(`hiányzó: ${k}`);continue}
    if(tags(src[k])!==tags(dst[k]))errs.push(`címke/helyőrző eltér: ${k}`)
    if(l!=='hu'&&HU.test(dst[k])&&dst[k]===src[k]&&/\p{L}{4,}/u.test(src[k])&&!/^[\d\s–·\-.,%/()A-Z]+$/.test(src[k]))errs.push(`lefordítatlan: ${k}`)
  }
  for(const k of Object.keys(dst))if(!(k in src))errs.push(`felesleges kulcs: ${k}`)
  if(errs.length){bad++;console.log(`${l}/${id}: ${errs.length} hiba`);errs.slice(0,6).forEach(e=>console.log('  '+e))}else done++
}
// felületi szótár: azonos kulcsok, nincs üres érték, azonos számok
for(const l of langs){
  const f=new URL(`${l}/ui.json`,root);if(!existsSync(f)){if(strict){console.log(`${l}/ui.json hiányzik`);bad++}continue}
  const src=JSON.parse(readFileSync(new URL('hu/ui.json',root),'utf8')),dst=JSON.parse(readFileSync(f,'utf8'))
  const miss=Object.keys(src).filter(k=>typeof dst[k]!=='string'||!dst[k].trim())
  const extra=Object.keys(dst).filter(k=>!(k in src))
  if(miss.length||extra.length){bad++;console.log(`${l}/ui.json: ${miss.length} hiányzó, ${extra.length} felesleges`)}else{done++;console.log(`${l}/ui.json: ${Object.keys(src).length} szöveg`)}
  total++
}
// kódból összerakott szövegek (ui-fixed.json: confirm-ablakok, egységként fordított mondatok): minden kulcs szerepel mindhárom ui.json-ban, a {helyőrzők} egyeznek
{
  const ff=new URL('hu/ui-fixed.json',root)
  if(existsSync(ff)){
    const fixed=Object.keys(JSON.parse(readFileSync(ff,'utf8'))),errs=[]
    for(const l of ['hu',...langs]){
      const d=JSON.parse(readFileSync(new URL(`${l}/ui.json`,root),'utf8'))
      for(const k of fixed){
        if(typeof d[k]!=='string'||!d[k].trim()){errs.push(`${l}: hiányzik: ${k.slice(0,60)}`);continue}
        if(tags(k)!==tags(d[k]))errs.push(`${l}: helyőrző eltér: ${k.slice(0,60)}`)
        if(l!=='hu'&&/[áíóőúűÁÍÓŐÚŰ]/.test(d[k].replace(/Zsófia/g,'')))errs.push(`${l}: magyar maradék: ${k.slice(0,60)}`)
      }
    }
    total++;if(errs.length){bad++;console.log(`ui-fixed.json: ${errs.length} hiba`);errs.slice(0,8).forEach(e=>console.log('  '+e))}else{done++;console.log(`ui-fixed.json: ${fixed.length} kódból összerakott szöveg, mindhárom nyelven`)}
  }
}
// eredményoldalak szövegei (results.json): részhalmaz lehet (hiányzónál a magyar marad), de a meglévő bejegyzés hibátlan legyen
// A lefedettséget az audit/i18n-results.json adja (tools/i18n-harvest-results.mjs): kérdőívenként a gyűjtött szövegek indexei.
const hasHu=s=>/[áéíóúőűÁÉÍÓÚŐŰ]/.test(s.replace(/Lelki Elsősegély Telefonszolgálat/g,''))
const resSrcF=new URL('hu/results.json',root),auditF=new URL('../../audit/i18n-results.json',root)
if(existsSync(resSrcF)){
  const rsrc=JSON.parse(readFileSync(resSrcF,'utf8')),keys=Object.keys(rsrc)
  const audit=existsSync(auditF)?JSON.parse(readFileSync(auditF,'utf8')):null
  for(const l of langs){
    total++
    const f=new URL(`${l}/results.json`,root)
    if(!existsSync(f)){if(strict){console.log(`${l}/results.json hiányzik`);bad++}continue}
    let dst;try{dst=JSON.parse(readFileSync(f,'utf8'))}catch{console.log(`${l}/results.json: érvénytelen JSON`);bad++;continue}
    const errs=[]
    for(const [k,v] of Object.entries(dst)){
      if(!(k in rsrc)){errs.push(`felesleges kulcs: ${k.slice(0,70)}`);continue}
      if(typeof v!=='string'||!v.trim()){errs.push(`üres: ${k.slice(0,70)}`);continue}
      if(tags(k)!==tags(v))errs.push(`címke/helyőrző eltér: ${k.slice(0,70)}`)
      if(hasHu(v))errs.push(`magyar maradék: ${k.slice(0,70)}`)
    }
    if(errs.length){bad++;console.log(`${l}/results.json: ${errs.length} hiba`);errs.slice(0,8).forEach(e=>console.log('  '+e))}else done++
    const have=keys.filter(k=>typeof dst[k]==='string'&&dst[k].trim()).length
    let line=`${l}/results.json: ${have}/${keys.length} szöveg fordítva`
    if(audit){
      const ids=Object.keys(audit.tests).filter(x=>x!=='-')
      const full=ids.filter(id=>audit.tests[id].every(i=>typeof dst[keys[i]]==='string'&&dst[keys[i]].trim()))
      line+=`; eredményoldal teljes: ${full.length}/${ids.length} kérdőív`+(full.length?` (${full.join(', ')})`:'')
      const gen=audit.tests['-']||[];line+=`; általános oldalak: ${gen.filter(i=>dst[keys[i]]).length}/${gen.length}`
    }
    console.log(line)
  }
}
console.log(`i18n-check: ${done}/${total} rendben${bad?`, ${bad} hibás`:''}`)
process.exit(bad?1:0)
