// 10.52 · CSV-export és frissítésértesítő: képletvédelem, UTF-8 BOM, ékezetes adat, elválasztó és tizedesjel, a szabad szöveg és a napló kimaradása,
// a frissítés-sáv viselkedése (csak gombra kér skipWaiting-et, és csak utána tölt újra). Csak fiktív adat; DOM nélkül.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {csvCell,buildCsv,FORMULA,HEADERS} from '../src/features/csv-export.mjs'
import {showUpdateBar,watchUpdates} from '../src/features/update-notice.mjs'
// 1. képletinjekció: = + - @ tabulátor CR kezdetű cella elé aposztróf
for(const bad of ['=1+1','+36301234567','-2+3','@SUM(A1)','\tcmd','\rcmd','=HYPERLINK("http://x","y")'])
 assert.ok(csvCell(bad).replace(/^"/,'').startsWith("'"),'védett: '+JSON.stringify(bad))
assert.equal(csvCell('Kata'),'Kata');assert.equal(csvCell("'=x"),"'=x");assert.equal(csvCell(null),'');assert.ok(FORMULA.test('@x'))
// idézés: elválasztó, idézőjel, sortörés
assert.equal(csvCell('a;b'),'"a;b"');assert.equal(csvCell('a,b',','),'"a,b"');assert.equal(csvCell('a;b',','),'a;b');assert.equal(csvCell('mond: "szia"'),'"mond: ""szia"""');assert.equal(csvCell('a\nb'),'"a\nb"')
// 2. teljes kimenet: ékezetes adat, BOM, CRLF, tizedesvessző (hu) és tizedespont
const rows=[
 {time:Date.UTC(2026,2,3,10),id:'who5',h:'x',safety:true,d:{a:['Jólét – „állapot”',12.5,0,25]},ans:{0:5},text:'TITKOS SZABAD SZÖVEG'},
 {time:Date.UTC(2026,0,2,10),id:'phq9',d:{t:['=Összpontszám',9,0,27],u:['+Ő‑skála; vessző,',3,0,6]}}
]
const titles={who5:'WHO-5 jólléti index',phq9:'PHQ-9 · hangulat'}
const hu=buildCsv(rows,titles,{format:'hu',lang:'hu'})
assert.equal(hu.charCodeAt(0),0xFEFF,'UTF-8 BOM')
const lines=hu.slice(1).split('\r\n');assert.equal(lines.pop(),'');assert.equal(lines.length,4)
assert.equal(lines[0],HEADERS.hu.join(';'))
assert.equal(lines[1].split(';').length,7)
assert.ok(lines[1].startsWith('phq9;PHQ-9 · hangulat;\'=Összpontszám;2026-01-02;9;0;27'),lines[1])
assert.ok(lines[2].includes('"\'+Ő‑skála; vessző,"'),lines[2])
assert.ok(lines[3].includes('Jólét – „állapot”')&&lines[3].endsWith(';2026-03-03;12,5;0;25'),lines[3])
// régi cella nem kezdődik képletjellel (a számokon kívül)
for(const l of lines.slice(1))for(const c of l.match(/("[^"]*"|[^;])+/g)||[])if(!/^-?\d+(,\d+)?$/.test(c))assert.ok(!FORMULA.test(c.replace(/^"/,'')),'védetlen: '+c)
const intl=buildCsv(rows,titles,{format:'intl',lang:'en'})
assert.ok(intl.split('\r\n')[0].endsWith('minimum,maximum')&&intl.includes(',12.5,0,25'))
assert.ok(buildCsv(rows,titles,{lang:'de'}).includes('Punktzahl'))
// 3. adatvédelem: csak a skálaértékek; se szabad szöveg, se tétel, se biztonsági jelző
for(const w of ['TITKOS','safety','true','ans'])assert.ok(!hu.includes(w),'nem kerülhet bele: '+w)
assert.deepEqual(HEADERS.hu,['kérdőív','kérdőív neve','skála','dátum','pontszám','minimum','maximum'])
// üres bemenet: csak a fejléc
assert.equal(buildCsv([],{}).slice(1),HEADERS.hu.join(';')+'\r\n')
// 4. a modul nem végez hálózati hívást
for(const f of ['csv-export','update-notice'])assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket)\b/.test(readFileSync(new URL('../src/features/'+f+'.mjs',import.meta.url),'utf8')),f+': hálózati hívás')
// 5. frissítés-sáv: kézzel írt, minimális DOM
const mk=()=>{
 const body=[];const doc={body:{append:(...x)=>body.push(...x)},getElementById:id=>body.find(e=>e.id===id&&!e.removed)||null,addEventListener:()=>{},visibilityState:'hidden',
  createElement:tag=>{const e={tag,children:[],attrs:{},remove(){this.removed=true},append(...c){this.children.push(...c)},setAttribute(k,v){this.attrs[k]=v}};return e}}
 return {doc,body}
}
globalThis.sessionStorage={s:{},getItem(k){return this.s[k]??null},setItem(k,v){this.s[k]=v}}
{
 const {doc,body}=mk(),sent=[],listeners=[];let reloads=0
 const sw={controller:{},addEventListener:(t,f)=>listeners.push([t,f])}
 const worker={postMessage:m=>sent.push(m)}
 const bar=showUpdateBar(worker,{doc,sw,reload:()=>reloads++})
 assert.ok(bar&&body.length===1&&bar.attrs.role==='status')
 assert.equal(sent.length,0,'gomb nélkül nincs skipWaiting');assert.equal(reloads,0,'magától nem tölt újra')
 assert.equal(showUpdateBar(worker,{doc,sw}),null,'egy sáv egyszerre')
 const [text,go,later]=bar.children;assert.ok(/Új verzió/.test(text.textContent));assert.equal(go.textContent,'Újratöltés')
 go.onclick();assert.deepEqual(sent,[{type:'SKIP_WAITING'}]);assert.equal(reloads,0,'az átvétel előtt nincs újratöltés')
 listeners.find(l=>l[0]==='controllerchange')[1]();listeners.find(l=>l[0]==='controllerchange')[1]();assert.equal(reloads,1,'egyszer tölt újra')
 later.onclick();assert.ok(bar.removed)
 assert.equal(showUpdateBar(worker,{doc,sw}),null,'elhallgatva a munkamenetben nem tér vissza')
}
globalThis.sessionStorage.s={}
{ // első telepítésnél (nincs controller) nem jelenik meg; váró workernél igen
 const {doc,body}=mk()
 watchUpdates({waiting:{postMessage(){}},addEventListener(){}},{sw:{controller:null},doc});assert.equal(body.length,0)
 watchUpdates({waiting:{postMessage(){}},addEventListener(){}},{sw:{controller:{},addEventListener(){}},doc});assert.equal(body.length,1)
}
// 6. a service worker csak üzenetre vált, magától nem
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8')
assert.match(sw,/type==='SKIP_WAITING'\)self\.skipWaiting\(\)/);assert.equal((sw.match(/skipWaiting/g)||[]).length,1,'skipWaiting csak az üzenetkezelőben')
console.log('OK: csv-export – képletvédelem, BOM, ékezetes adat, hu/nemzetközi formátum, adatminimum; frissítés-sáv – csak gombra')
