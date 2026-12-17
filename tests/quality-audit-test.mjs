import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {build,markdown,NO_FIGURE} from '../tools/quality-audit.mjs'
const rd=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'))
const q=build(rd('audit/content.json'),rd('audit/sources.json'))
assert.equal(q.rows.length,264)
// minden ábra nélküli fejezetnek van rögzített indoka, és a lista nem tartalmaz felesleges kulcsot
assert.deepEqual(q.withoutFigure.map(w=>w.slug).sort(),Object.keys(NO_FIGURE).sort(),'az ábra nélküli fejezetek és az indoklások listája eltér')
for(const w of q.withoutFigure)assert.ok(w.verdict&&w.why,w.slug)
// az automatikus oszlop forrásellenőrzése valódi adatból jön
const bad={...rd('audit/sources.json'),sources:{...rd('audit/sources.json').sources}};const k=q.rows.find(r=>r.sources>0)
const keys=rd('audit/content.json').scales.find(s=>s.slug===k.slug).sourceKeys;bad.sources[keys[0]]={...bad.sources[keys[0]],status:'eltér'}
assert.equal(build(rd('audit/content.json'),bad).rows.find(r=>r.slug===k.slug).auto.sourcesVerified,false)
assert.match(markdown(q),/264 sor/)
console.log('OK: minőségi audit – 264 sor, ábra nélküli fejezetek indokolva, forrás-oszlop az adatból')
