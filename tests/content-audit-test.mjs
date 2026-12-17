import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {audit,chapterParts,blocks,words,tokens,SECTIONS,TIERS} from '../tools/content-audit.mjs'
// segédfüggvények
assert.equal(words('Egy – két  három, 4 !'),4)
assert.deepEqual(tokens('Árvíztűrő tükörfúrógép, 12!'),['árvíztűrő','tükörfúrógép','12'])
assert.deepEqual(blocks('<details><summary>Cím</summary><small>Címke</small><p>Első <b>szó</b> &amp; más.</p><li>Lista</li></details>'),['Első szó & más.','Lista'])
// Markdown-fejezet értelmezése: szintek, szakaszok, esetek, gyakorlatok
const md=`---\nid: ysq.ed\ntitle: Próba\ninstrument: ysq\ntier: A\nstatus: vázlat\nreview: nincs\nsources: [schema, origins81]\nupdated: 2026-12-14\n---\n## Röviden {r}\n\nEgy két három.\n\n## Mit mér a skála, és mit nem {d}\n\nNégy öt.\n\n## Esetek\n\n### Anna\n\n[példa] Egy eset.\n\n### Bence\n\n> „Szia.”\n> „Szia.”\n\n## Gyakorlatok\n\n### Egy\n\n- lépés\n`
const ch=chapterParts(md,'próba.md')
assert.deepEqual(ch.errors,[]);assert.equal(ch.fm.tier,'A');assert.deepEqual(ch.fm.sources,['schema','origins81'])
assert.equal(words(ch.short.join(' ')),3);assert.equal(words(ch.detailed.join(' ')),5)
assert.equal(ch.sectionFlags.reduce((a,b)=>a+b,0),4);assert.equal(ch.cases,2);assert.equal(ch.exercises,1);assert.equal(SECTIONS.length,15)
assert.ok(chapterParts('---\nid: x\n---\n## A\n\nszöveg\n','x.md').errors.some(e=>/hiányzó frontmatter-mező/.test(e)))
assert.ok(chapterParts(md.replace('[példa]','[valami]'),'x.md').errors.some(e=>/ismeretlen réteg/.test(e)))
assert.throws(()=>chapterParts('nincs frontmatter','x.md'))
// a tiers.json pontosan a 264 skálát fedi, és a commitolt kimutatás egyezik a számítással
// az ellenőrzött forráskulcsok ugyanonnan jönnek, mint a CLI-ben (audit/sources.json): ettől függ a „kész” kapu
const verifiedKeys=Object.entries(JSON.parse(readFileSync(new URL('../audit/sources.json',import.meta.url),'utf8')).sources||{}).filter(([,v])=>v.status==='ellenőrzött').map(([k])=>k)
const {out,errors}=await audit({verifiedKeys})
assert.equal(out.length,264);assert.deepEqual(errors,[])
for(const o of out)assert.ok(TIERS[o.tier]&&o.words.detailed>0&&o.words.total>0,o.slug)
const saved=JSON.parse(readFileSync(new URL('../audit/content.json',import.meta.url),'utf8'))
assert.equal(saved.scales.length,264)
// a „kész” státusz kapuja: minimum alatti, közös szöveges, ellenőrizetlen forrású fejezet nem lehet kész
const tiers=JSON.parse(readFileSync(new URL('../content/tiers.json',import.meta.url),'utf8')).scales
// 10.16: mind a 264 skála fejezet, ezért a kaput valódi fejezeteken próbáljuk ki
const top=[...saved.scales].sort((x,y)=>y.sharedPct-x.sharedPct)[0]
const cTier=saved.scales.find(o=>o.tier==='C'&&o.slug!==top.slug)
const forced=structuredClone(tiers);forced[cTier.slug].tier='A';forced[cTier.slug].status='kész';forced[top.slug].status='kész'
const gate=await audit({tiers:forced})
const esc=x=>x.replace(/\./g,'\\.')
assert.ok(gate.errors.some(e=>new RegExp(esc(cTier.slug)+'.*minimuma alatt').test(e)),gate.errors.join('|'))
if(top.sharedPct>=10)assert.ok(gate.errors.some(e=>new RegExp(esc(top.slug)+'.*közös szöveg').test(e)),gate.errors.join('|'))
// hibás tiers.json
// 10.77 · leltár-szempontok: minden sávábra helyi/tájékozódó jelölést visel (nincs hivatalosnak látszó, jelöletlen határ); ábrák és fordítás-fedés számolva
assert.deepEqual(out.filter(o=>o.bandLabelled===false).map(o=>o.slug),[],'jelöletlen sávábra')
assert.ok(out.every(o=>o.figures&&Array.isArray(o.figures.types)&&o.translated))
assert.equal(chapterParts('---\nid: x\ntitle: T\ninstrument: x\ntier: C\nstatus: vázlat\nreview: nincs\nsources: []\nupdated: 2026-12-14\n---\n## Mikor érdemes segítséget kérni?\n\nszöveg\n','x.md').helpSection,true)
const broken=structuredClone(tiers);delete broken['bf.O'];broken['xx.yy']={tier:'A',status:'bevezető',review:'nincs'};broken['bf.C'].tier='Z'
const bad=await audit({tiers:broken})
assert.ok(bad.errors.some(e=>/hiányzó skála bf\.O/.test(e)));assert.ok(bad.errors.some(e=>/ismeretlen skála xx\.yy/.test(e)));assert.ok(bad.errors.some(e=>/érvénytelen szint bf\.C/.test(e)))
console.log('OK: tartalmi audit – 264 skála, kész-kapu, hibás tiers.json, frontmatter és szakasz-felismerés')
