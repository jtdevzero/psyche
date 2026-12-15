import assert from 'node:assert/strict'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {join} from 'node:path'
const root=new URL('../content/scales/',import.meta.url).pathname
const src=JSON.parse(readFileSync(new URL('../content/sources.json',import.meta.url),'utf8')).sources
const saved=JSON.parse(readFileSync(new URL('../audit/content.json',import.meta.url),'utf8'))
const files=[];for(const d of readdirSync(root))for(const f of readdirSync(join(root,d)))if(f.endsWith('.md'))files.push(join(root,d,f))
assert.equal(files.length,248)
// tiltott, diagnózist vagy biztos gyermekkori eseményt állító minták
const banned=[/diagnosztizál(unk|juk|hat)(?! )?\s+(téged|önt)/i,/biztosan (bántalmaz|traumatiz)/i,/\bte (vagy|vagy egy) (borderline|depressziós|szociopata)\b/i,/(biztos|nyilvánvaló), hogy (gyermekkorodban|gyerekként) (bántalmaz|elhanyagol)/i]
const problems=[]
for(const f of files){
  const t=readFileSync(f,'utf8'),n=f.slice(root.length)
  const fm=t.match(/^---\n([\s\S]*?)\n---/);if(!fm){problems.push(n+': nincs frontmatter');continue}
  const keys=(fm[1].match(/^sources:\s*\[(.*)\]/m)||[,''])[1].split(',').map(x=>x.trim()).filter(Boolean)
  for(const k of keys)if(!src[k])problems.push(`${n}: ismeretlen forráskulcs ${k}`)
  for(const b of banned)if(b.test(t))problems.push(`${n}: tiltott minta ${b}`)
  if(/\bTODO\b|lorem ipsum|placeholder|\[\.\.\.\]/i.test(t))problems.push(n+': kitöltetlen helyőrző')
  if(!/116-123/.test(t)&&/Mikor érdemes segítséget kérni/.test(t))problems.push(n+': segítségkérési szakasz krízisszám nélkül')
  if(!/\[(kutatás|modell|magyarázat|példa|kérdés)\]/.test(t))problems.push(n+': nincs rétegjelölő')
}
assert.deepEqual(problems,[])
// minőségi korlát: az oldalon a közös szöveg ne romolhasson 10% fölé fejezetenként
for(const s of saved.scales)assert.ok(s.sharedPct<10||s.status==='vázlat',`${s.slug} közös szöveg ${s.sharedPct}%`)
console.log('OK: tartalmi lint –',files.length,'fejezet')
