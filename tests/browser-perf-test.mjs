// Teljesítménykeret, böngészős rész: induláskor betöltött bájtok és kérések, a fejezetek lusta betöltése, az indulási idő.
// A bájtkeretek szigorúak (determinisztikusak), az idő-keretek szándékosan laza felső korlátok (a CI-gép lassú és zajos).
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {measure} from '../tools/perf-measure.mjs'
const KB=1024
// 10.19: startRequests 62 → 64: az eredmény-extrák, profilkártya, idősor, emlékeztetők és auditoldal külön modul (+1 mért kérés, 1 tartalék). Következő lépés: az auditoldal lusta betöltése.
// 10.40: startGzipKB 520 → 523: az első indítás bevezetője (use-intro.mjs, ~1,5 KB gzip, csak üres profilnál töltődik, 1 kérés) és a bekötés az app.mjs-ben, a CSS-ben és a modulelőtöltő listában (~1,1 KB). Mért: új látogató 522,0 KB / 64 kérés, visszatérő 520,5 KB / 63 kérés (alap: 519,4 KB / 63). A kérés-keret (64) változatlan.
const BUDGET={startRawKB:1450,startGzipKB:523,startRequests:64,chapterExtraKB:700,startMs:6000,chapterMs:8000}
const srv=await startServer(),browser=await launch()
try{
 const start=await measure(srv.url,'#today',browser,{wait:'.welcome'})
 const startFiles=srv.log.map(x=>x.path)
 assert.ok(!startFiles.some(p=>/\/ch-/.test(p)||/chapters\.(en|de)\./.test(p)),'induláskor nem töltődhet be fejezetszöveg: '+startFiles.filter(p=>/\/ch-/.test(p)).join(','))
 assert.ok(start.raw<=BUDGET.startRawKB*KB,'induláskor '+Math.round(start.raw/KB)+' KB töltődött be, a keret '+BUDGET.startRawKB+' KB')
 assert.ok(start.gz<=BUDGET.startGzipKB*KB,'tömörítve '+Math.round(start.gz/KB)+' KB, a keret '+BUDGET.startGzipKB+' KB')
 assert.ok(start.requests<=BUDGET.startRequests,'kérések: '+start.requests+', a keret '+BUDGET.startRequests)
 assert.ok(start.ms<=BUDGET.startMs,'az első tartalom '+start.ms+' ms, a keret '+BUDGET.startMs+' ms')
 srv.log.length=0
 const chapter=await measure(srv.url,'#chapter9/ysq/ei',browser,{wait:'#md10'})
 const packs=srv.log.filter(x=>/\/ch-[a-z0-9]+\.mjs$/.test(x.path))
 assert.deepEqual(packs.map(x=>x.path),['/src/generated/ch-ysq.mjs'],'egy fejezet megnyitása pontosan egy csomagot tölt be')
 assert.ok(chapter.raw-start.raw<=BUDGET.chapterExtraKB*KB,'a fejezet többlete '+Math.round((chapter.raw-start.raw)/KB)+' KB, a keret '+BUDGET.chapterExtraKB+' KB')
 assert.ok(chapter.ms<=BUDGET.chapterMs,'a fejezet '+chapter.ms+' ms alatt jelent meg, a keret '+BUDGET.chapterMs+' ms')
 console.log('OK: teljesítménykeret (böngésző) – indulás '+Math.round(start.raw/KB)+' KB ('+Math.round(start.gz/KB)+' KB gzip, '+start.requests+' kérés, első tartalom '+start.ms+' ms), fejezet +'+Math.round((chapter.raw-start.raw)/KB)+' KB (1 csomag, '+chapter.ms+' ms)')
}finally{await browser.close();srv.close()}
