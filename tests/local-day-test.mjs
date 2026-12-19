// 10.99 · Helyi nap UTC helyett: éjfél körül a CSV-dátum, a riportdátum, a levél dátuma és a mentés fájlneve a felhasználó órája szerinti nap.
// A TZ-t a modulok betöltése előtt állítjuk be (Budapest, UTC+1 télen: helyi 00:30 = UTC előző nap 23:30). Csak fiktív adat.
process.env.TZ='Europe/Budapest'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const {localDayStr}=await import('../src/core/format.mjs')
const {buildCsv}=await import('../src/features/csv-export.mjs')
const {thReportHtml}=await import('../src/features/therapist-report.mjs')
const {crisisBlock}=await import('../src/features/crisis.mjs')
const t=new Date(2026,2,10,0,30).getTime() // helyi március 10., 00:30 (UTC: március 9., 23:30)
assert.equal(new Date(t).toISOString().slice(0,10),'2026-03-09','a TZ beállítás nem lépett érvénybe')
assert.equal(localDayStr(t),'2026-03-10')
assert.equal(localDayStr(new Date(2026,2,10,23,59).getTime()),'2026-03-10')
const csv=buildCsv([{time:t,id:'who5',d:{a:['Jólét',12,0,25]}}],{who5:'WHO-5'},{format:'hu',lang:'hu'})
assert.ok(csv.includes('2026-03-10')&&!csv.includes('2026-03-09'),'CSV: UTC-dátum')
const html=thReportHtml({code:'K-001',alias:'',sessions:[],results:[{test:'who5',d:{total:['Összpont',12,0,25]},h:'',crisis:[],time:t}]},{withNotes:false,crisisBlock})
assert.ok(html.includes('2026-03-10')&&!html.includes('2026-03-09'),'terapeuta-riport: UTC-dátum')
// a többi hely (levél, mentés fájlneve, terapeuta-nézet) nem exportál: a forrásban nem maradhat UTC-s napképzés
for(const f of ['src/features/csv-export.mjs','src/features/therapist.mjs','src/features/therapist-report.mjs','src/features/use-mail.mjs','src/features/backup-safety.mjs'])
 assert.ok(!/new Date\([^)]*\)\.toISOString\(\)\.slice\(0,10\)/.test(readFileSync(new URL('../'+f,import.meta.url),'utf8')),f+': UTC-s dátumképzés')
console.log('OK: helyi nap (CSV, terapeuta-riport, forrásellenőrzés)')
