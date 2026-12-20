// Teljesítménykeret, böngészős rész: induláskor betöltött bájtok és kérések, a fejezetek lusta betöltése, az indulási idő.
// A bájtkeretek szigorúak (determinisztikusak), az idő-keretek szándékosan laza felső korlátok (a CI-gép lassú és zajos).
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
import {measure} from '../tools/perf-measure.mjs'
const KB=1024
// 10.19: startRequests 62 → 64: az eredmény-extrák, profilkártya, idősor, emlékeztetők és auditoldal külön modul (+1 mért kérés, 1 tartalék). Következő lépés: az auditoldal lusta betöltése.
// 10.51: startRequests 64 → 65: a korai olvashatósági szkript (read-boot.js, 0,9 KB) külső fájl, mert a CSP-ben nincs inline szkript (tests/escape-fuzz-test.mjs); villanás nélküli alkalmazáshoz a megjelenítés előtt kell futnia, lusta betöltés nem jó.
// 11.00: startGzipKB 521 → 524 (mért: 521–522 KB): az időkapszula (backup.mjs, reminders.mjs) és a szakember-összefoglaló együtt kicsit növelik az induláskor betöltött, tömörített kódot; a nézetek lusta modulok.
// 10.99: startRequests 68 → 70 (mért: 70): a mai kártya modulja (today-card.mjs, ~4 KB) a kezdőlapon töltődik be; a másik új kérés a csendes mód és a krízisjavítások lusta moduljainak együttes hatása, egyenkénti bontását nem mértem; a bájtkeretek változatlanok.
// 10.87: startRequests 67 → 68: a kérdésmodul (question.mjs, ~10 KB) tétlen időben előtöltődik, hogy lassú hálózaton az első kérdés ne várakozzon; a bájtkeretek változatlanok.
// 10.75: startRequests 66 → 67: a tiszta diagramfüggvények (plot, radar) külön modulba (charts-pure.mjs, ~3 KB) kerültek, hogy Node-tesztben betölthetők legyenek; a bájtkeretek változatlanok.
// 10.73: startRequests 65 → 66: az ábramotor (figures.mjs, ~8 KB) külön modul, a fejezetnézet szinkron rajzolja; a bájtkeretek változatlanok.
// 11.00: startGzipKB 520 → 521 (mért: 520,4 KB, előtte 518,9 KB): az időkapszula érvényesítése és egyesítése (backup.mjs, ~1 KB gzip) és a szelíd emlékeztető sora a kezdőfájlokban él, mert a mentés beolvasása szinkron; a nézet és a stílus lusta/kis (time-capsule.mjs ~4 KB, nem töltődik induláskor).
const BUDGET={startRawKB:1450,startGzipKB:524,startRequests:70,chapterExtraKB:800,startMs:6000,chapterMs:8000}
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
