import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {audit,parseChapter,blocks,words,tokens,SECTIONS,TIERS} from '../tools/content-audit.mjs'
// segédfüggvények
assert.equal(words('Egy – két  három, 4 !'),4)
assert.deepEqual(tokens('Árvíztűrő tükörfúrógép, 12!'),['árvíztűrő','tükörfúrógép','12'])
assert.deepEqual(blocks('<details><summary>Cím</summary><small>Címke</small><p>Első <b>szó</b> &amp; más.</p><li>Lista</li></details>'),['Első szó & más.','Lista'])
// Markdown-fejezet értelmezése
const md=`---\nid: ysq.ed\ntier: A\nsources: [schema, origins81]\n---\n## Röviden\n\nSzöveg.\n\n## Mit mér a skála, és mit nem\n\nMásik.\n\n## Esetek\n\nEgy eset.\n`
const ch=parseChapter(md)
assert.equal(ch.fm.tier,'A');assert.deepEqual(ch.fm.sources,['schema','origins81'])
assert.equal(ch.sections.reduce((a,b)=>a+b,0),3);assert.equal(SECTIONS.length,15)
assert.throws(()=>parseChapter('nincs frontmatter'))
// a tiers.json pontosan a 248 skálát fedi, és a commitolt kimutatás egyezik a számítással
const {out,errors}=await audit()
assert.equal(out.length,248);assert.deepEqual(errors,[])
for(const o of out)assert.ok(TIERS[o.tier]&&o.words.detailed>0&&o.words.total>0,o.slug)
const saved=JSON.parse(readFileSync(new URL('../audit/content.json',import.meta.url),'utf8'))
assert.equal(saved.scales.length,248)
// a „kész” státusz kapuja: minimum alatti, közös szöveges, ellenőrizetlen forrású fejezet nem lehet kész
const tiers=JSON.parse(readFileSync(new URL('../content/tiers.json',import.meta.url),'utf8')).scales
const forced=structuredClone(tiers);forced['ysq.ed'].status='kész'
const gate=await audit({tiers:forced})
assert.ok(gate.errors.some(e=>/ysq\.ed.*minimuma alatt/.test(e)),gate.errors.join('|'))
assert.ok(gate.errors.some(e=>/ysq\.ed.*közös szöveg/.test(e)))
assert.ok(gate.errors.some(e=>/ysq\.ed.*ellenőrizetlen forrás/.test(e)))
// hibás tiers.json
const broken=structuredClone(tiers);delete broken['bf.O'];broken['xx.yy']={tier:'A',status:'bevezető',review:'nincs'};broken['bf.C'].tier='Z'
const bad=await audit({tiers:broken})
assert.ok(bad.errors.some(e=>/hiányzó skála bf\.O/.test(e)));assert.ok(bad.errors.some(e=>/ismeretlen skála xx\.yy/.test(e)));assert.ok(bad.errors.some(e=>/érvénytelen szint bf\.C/.test(e)))
console.log('OK: tartalmi audit – 248 skála, kész-kapu, hibás tiers.json, frontmatter és szakasz-felismerés')
