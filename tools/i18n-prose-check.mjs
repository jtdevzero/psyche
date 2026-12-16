// A hosszabb szövegek fordításának ellenőrzése és lefedettsége: node tools/i18n-prose-check.mjs [en|de ...] [--strict] [--quiet]
// Szabály: csak létező magyar kulcs, nem üres szöveg, azonos HTML-címkék és {helyőrzők}, nincs magyar maradék,
// a krízisvonalat (116-123) tartalmazó szövegben a helyi segélyhívó hivatkozása is szerepel.
// A lefedettség hiányzó fordításnál nem hiba: a magyar szöveg jelenik meg. --strict: legalább egy fordított csoport legyen.
import {readFileSync,existsSync} from 'node:fs'
import {PROSE_GROUPS} from '../src/core/i18n-prose.mjs'
const root=new URL('../content/i18n/',import.meta.url)
const args=process.argv.slice(2),strict=args.includes('--strict'),quiet=args.includes('--quiet')
const langs=args.filter(a=>/^(en|de)$/.test(a));if(!langs.length)langs.push('en','de')
const tags=s=>(s.match(/<\/?[a-z][^>]*>|\{[^}]+\}/gi)||[]).map(x=>x.replace(/\s+/g,' ')).sort().join('|')
const NAMES=/Lelki Elsősegély Telefonszolgálat|Márk|Gergő|Dóra|Ádám|Nóra|Zsófi|Réka|Tímea|Péter|Zoltán|Bálint|Ágnes|Évi|Éva|Áron|Ábel|Ákos|Ödön|Ödön|Ildikó|Zsolt/g
const HU_CHARS=/[áéíóőúű]/i,HU_WORDS=/\b(és|hogy|nem|vagy|egy|még|nagyon|mindig|soha)\b/i
const OUTSIDE={en:/outside Hungary/i,de:/außerhalb Ungarns/i}
export const words=t=>t.split(/\s+/).filter(Boolean).length
export function checkGroup(lang,g){
  const errs=[],srcFile=new URL(`hu/prose/${g}.json`,root),f=new URL(`${lang}/prose/${g}.json`,root)
  if(!existsSync(srcFile))return {errs:[`hu/prose/${g}.json hiányzik`],total:0,done:0,totalWords:0,doneWords:0}
  const src=JSON.parse(readFileSync(srcFile,'utf8'))
  let dst={}
  if(existsSync(f)){try{dst=JSON.parse(readFileSync(f,'utf8'))}catch{errs.push('érvénytelen JSON');dst={}}}
  else errs.push('hiányzó fájl')
  let done=0,doneWords=0
  for(const [k,v] of Object.entries(dst)){
    if(!(k in src)){errs.push('felesleges kulcs: '+k.slice(0,60));continue}
    if(typeof v!=='string'||!v.trim()){errs.push('üres: '+k.slice(0,60));continue}
    if(tags(k)!==tags(v))errs.push('címke/helyőrző eltér: '+k.slice(0,60))
    const plain=v.replace(NAMES,'')
    if(HU_CHARS.test(plain)||HU_WORDS.test(plain))errs.push('magyar maradék: '+v.slice(0,60))
    if(/116-123/.test(k)&&!(/116-123/.test(v)&&/\b112\b/.test(v)&&OUTSIDE[lang].test(v)))errs.push('krízis: a 116-123 mellé a helyi segélyhívó (112) is kell: '+v.slice(0,60))
    done++;doneWords+=words(k)
  }
  return {errs,total:Object.keys(src).length,done,totalWords:words(Object.keys(src).join(' ')),doneWords}
}
let bad=0,any=0
for(const l of langs){
  let T=0,D=0,TW=0,DW=0
  for(const g of PROSE_GROUPS){
    const r=checkGroup(l,g);T+=r.total;D+=r.done;TW+=r.totalWords;DW+=r.doneWords;if(r.done)any++
    const real=r.errs.filter(e=>!(e==='hiányzó fájl'&&!strict))
    if(real.length){bad++;console.log(`${l}/prose/${g}: ${real.length} hiba`);real.slice(0,6).forEach(e=>console.log('  '+e))}
    else if(!quiet)console.log(`${l}/prose/${g}: ${r.done}/${r.total} szöveg, ${r.doneWords}/${r.totalWords} szó`)
  }
  console.log(`${l} összesen: ${D}/${T} szöveg (${Math.round(100*D/T)}%), ${DW}/${TW} szó (${Math.round(100*DW/TW)}%)`)
}
console.log(`i18n-prose-check: ${bad?bad+' hibás csoport':'rendben'}`)
process.exit(bad||(strict&&!any)?1:0)
