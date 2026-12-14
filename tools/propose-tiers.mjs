// Javaslat a tartalmi szintekre (docs/MASTER-PROMPT.md, 6. pont). A kimenet a content/tiers.json.
// A besorolás szerkesztői döntés: a fájl kézzel módosítható, a szkript csak az első javaslatot adja.
// Futtatás: node tools/propose-tiers.mjs [--force]   (meglévő fájlt csak --force-szal ír felül)
import {scaleLabels} from '../examples8.mjs'
import {catalog} from '../catalog.mjs'
import {writeFileSync,existsSync,mkdirSync} from 'node:fs'
const out=new URL('../content/tiers.json',import.meta.url)
if(existsSync(out)&&!process.argv.includes('--force')){console.log('content/tiers.json már létezik; --force-szal írható felül');process.exit(0)}
// A: a feladatleírás 6. pontjának A-szintű sora
const A_INSTRUMENTS=new Set(['ysq','smi','ecr','kotodes','bf','ders','scs'])
// B-ben marad, bár egytényezős (a 6. pont B-szintű példái)
const B_SINGLE=new Set(['brs','maas'])
const rows={}
for(const [id,labels] of Object.entries(scaleLabels)){
 const keys=Object.keys(labels),multi=keys.length>1
 for(const key of keys){
  let tier='B',why='kutatott, konstruktumot mérő skála'
  if(A_INSTRUMENTS.has(id)){tier='A';why='a feladatleírás A-szintű sora: '+catalog[id].n}
  else if(!multi&&!B_SINGLE.has(id)){tier='C';why='egytényezős szűrő vagy rövid mérőszám'}
  else if(id==='pulse'){tier='C';why='összetett havi állapotfelmérés: rövid mérőszám'}
  else if(multi&&key==='total'){tier='C';why='összesített skála'}
  else if(id==='asrs'&&/^part/.test(key)){tier='C';why='szűrőrész'}
  rows[id+'.'+key]={tier,status:'bevezető',review:'nincs',why}
 }
}
for(const slug of ['ysq.ed','ysq.ab','ysq.ma'])rows[slug].status='mintafejezet'
mkdirSync(new URL('../content/',import.meta.url),{recursive:true})
writeFileSync(out,JSON.stringify({_megjegyzes:'Tartalmi szintek. tier: A/B/C. status: bevezető | mintafejezet | vázlat | kész. review: nincs | belső | szakpszichológus. A "kész" státuszt csak az audit kapuja engedi át.',scales:rows},null,1)+'\n')
const n={A:0,B:0,C:0};for(const r of Object.values(rows))n[r.tier]++
console.log('content/tiers.json',Object.keys(rows).length,'skála',n)
