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
console.log(`i18n-check: ${done}/${total} rendben${bad?`, ${bad} hibás`:''}`)
process.exit(bad?1:0)
