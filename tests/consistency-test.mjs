// Szám- és verzió-egyezés: a felületen, a dokumentációban és a kódban szereplő tényszámok a katalógusból és a generált auditból jönnek.
// Elbukik, ha valahol beégetett kérdőívszám, skálaszám, tudástár-szám vagy kiadásszám eltér a valóditól.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {catalog} from '../catalog.mjs'
import {auditPublic} from '../src/generated/audit-public.mjs'
import {articleCount8} from '../depth8.mjs'
import {VERSION} from '../src/core/format.mjs'
const root=fileURLToPath(new URL('..',import.meta.url))
const read=f=>readFileSync(root+f,'utf8')
const N=Object.keys(catalog).length,S=auditPublic.summary.scales
assert.ok(N>=63&&S>=256,'a katalógus nem lehet kisebb az ismert értéknél')
assert.ok(articleCount8>=413)

// 1. A dokumentáció tényszámai
for(const f of ['AGENTS.md','README.md','docs/MASTER-PROMPT.md']){
 const t=read(f)
 const k=[...t.matchAll(/\b(\d{2,3}) kérdőív\b/g)].map(m=>+m[1]).filter(n=>n>=50)
 const s=[...t.matchAll(/\b(\d{3}) (?:skála|értelmezési terület)/g)].map(m=>+m[1])
 assert.ok(k.length>0,f+': nincs kérdőívszám')
 for(const n of k)assert.equal(n,N,`${f}: ${n} kérdőív, a katalógusban ${N}`)
 for(const n of s)assert.equal(n,S,`${f}: ${n} skála, az auditban ${S}`)
}
// 2. Beégetett szám a felületi kódban
const files=['app.mjs','depth8.mjs','studio9.mjs','audit.mjs','views7.mjs','atlas6.mjs','model7.mjs','book7.mjs','topics7.mjs',...['src/features','src/ui','src/core'].flatMap(d=>readdirSync(root+d).filter(p=>p.endsWith('.mjs')).map(p=>d+'/'+p))]
for(const f of files){
 const t=read(f)
 for(const m of t.matchAll(/(?:[})']|\d) ?\/ ?(\d{2,3})(?![\d.])(?= ?(?:teszt|ADATLAP|<|`|'))/g))if(+m[1]>=50)assert.fail(`${f}: beégetett „/ ${m[1]}” (használd a katalógus hosszát)`)
 for(const m of t.matchAll(/(?<![\d.])(\d{2,3}) (?:kérdőív|KÉRDŐÍV)/g)){
  const line=t.slice(0,m.index).split('\n').length
  if(+m[1]>=50&&!/^\s*\/\//.test(t.split('\n')[line-1]))assert.fail(`${f}:${line}: beégetett „${m[0]}”`)
 }
 for(const m of t.matchAll(/(?<![\d.])(\d{3}) (?:BEJEGYZÉS|bejegyzés|szócikk)/g))if(!/kb-i18n/.test(f))assert.fail(`${f}: beégetett „${m[0]}” (articleCount8)`)
 assert.ok(!/PSYCHE 10\.\d/.test(t),f+': beégetett verziófelirat (src/core/format.mjs)')
}
// 3. Verzió egyetlen forrásból
assert.match(VERSION,/^10\.\d+$/)
assert.ok(read('index.html').includes('PSYCHE '+VERSION+' ·'),'index.html lábléc verziója')
assert.ok(read('README.md').includes('**Verzió:** '+VERSION),'README verziója')
const top=[...read('CHANGELOG.md').matchAll(/^## (10\.\d+) /gm)].map(m=>m[1])
assert.ok(top.includes(VERSION),'a CHANGELOG-ban nincs '+VERSION+' bejegyzés')
const max=Math.max(...top.map(v=>+v.split('.')[1]))
assert.equal(+VERSION.split('.')[1],max,'a VERSION nem a legfrissebb CHANGELOG-kiadás')
assert.ok(read('app.mjs').includes('${VERSION}'),'az app.mjs a VERSION konstanst használja')
console.log(`consistency-test: rendben (${N} kérdőív, ${S} skála, ${articleCount8} szócikk, verzió ${VERSION})`)
