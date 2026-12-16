// Eredményszövegek fordítása (10.25): krízisblokk szerkezete, eredményszótár szerkezete és fordító, a fő kérdőívek lefedettsége.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {makeTranslator} from '../src/core/i18n-dom.mjs'
import {crisisBlock,loadCrisisLang} from '../src/features/crisis.mjs'
const R=new URL('../content/i18n/',import.meta.url)
const rd=p=>JSON.parse(readFileSync(new URL(p,R),'utf8'))
const setLang=l=>Object.defineProperty(globalThis,'localStorage',{value:{getItem:()=>l},configurable:true,writable:true})
const hu_re=/[áéíóúőűÁÉÍÓÚŐŰ]/
const stripNames=s=>s.replace(/Lelki Elsősegély Telefonszolgálat/g,'')
// az en/de szöveg lusta modulban van (csak ezen a nyelven tölti be az app); itt előre betöltjük
for(const l of ['en','de']){setLang(l);await loadCrisisLang()}
// 1. krízisblokk: mind a három nyelven megvan, nem kapcsolható ki, a számok és az országjelölés stimmelnek
const kinds=['self-harm','severe-mood','substance']
for(const aud of ['self','therapist']){
 setLang('hu');const hu=crisisBlock(kinds,aud)
 assert.match(hu,/116-123/);assert.match(hu,/Nem vagy egyedül ezzel/)
 for(const [l,re,out] of [['en',/116-123 \(Hungary\)/,/If you are outside Hungary, call your local emergency number \(112 in the EU\)\./],['de',/116-123 \(Ungarn\)/,/außerhalb Ungarns/]]){
  setLang(l);const h=crisisBlock(kinds,aud)
  assert.match(h,re,l+aud);assert.match(h,/<strong>112<\/strong>/);assert.match(h,/role="region"/);assert.match(h,/data-crisis="self-harm severe-mood substance"/)
  if(aud==='self')assert.match(h,out,l)
  else assert.match(h,/112 in the EU|in der EU 112/)
  assert.doesNotMatch(stripNames(h),hu_re,l+aud+': magyar maradék a krízisblokkban')
  assert.doesNotMatch(h,/<script|onerror/i);assert.notEqual(h,hu)
  assert.equal(crisisBlock([]),'',l)
 }
}
setLang('xx');assert.match(crisisBlock(['substance']),/116-123/,'ismeretlen nyelv: magyar tartalék')
Object.defineProperty(globalThis,'localStorage',{value:undefined,configurable:true,writable:true})
// 2. eredményszótár: a magyar forrás és az en/de átfedés szerkezete
const src=rd('hu/results.json'),keys=Object.keys(src)
assert.ok(keys.length>1000,'a magyar eredményszótár megvan')
const cnt=s=>(s.match(/\{n\}/g)||[]).length
for(const l of ['en','de']){
 const d=rd(l+'/results.json')
 assert.ok(Object.keys(d).length>=500,l+': a fordítás megvan')
 for(const [k,v] of Object.entries(d)){
  assert.ok(k in src,l+': felesleges kulcs '+k.slice(0,60))
  assert.equal(typeof v,'string');assert.ok(v.trim(),l+': üres')
  assert.equal(cnt(v),cnt(k),l+': a {n} helyőrzők száma eltér: '+k.slice(0,60))
  assert.doesNotMatch(stripNames(v),hu_re,l+': magyar maradék: '+v.slice(0,60))
 }
}
// 3. a fordító: pontos egyezés, {n} minták, tizedes: angolban pont, németben vessző; ismeretlen szövegnél magyar marad
const dict={'PHQ-{n} összpontszám: {n}, a skála {n}–{n}':'PHQ-{n} total score: {n}, the scale is {n}–{n}','Az előző érték is ennyi volt.':'The previous value was the same.'}
const en=makeTranslator(dict,{dot:true}),de=makeTranslator({'A skálaátlag {n} a hatfokú skálán.':'Der Skalenmittelwert beträgt {n} auf der sechsstufigen Skala.'})
assert.equal(en.tr('PHQ-9 összpontszám: 12, a skála 0–27'),'PHQ-9 total score: 12, the scale is 0–27')
assert.equal(en.tr('Az előző érték is ennyi volt.'),'The previous value was the same.')
assert.equal(en.tr('Ismeretlen mondat 3'),null)
const en2=makeTranslator({'A skálaátlag {n} a hatfokú skálán.':'The scale mean is {n} on the six-point scale.'},{dot:true})
assert.equal(en2.tr('A skálaátlag 3,5 a hatfokú skálán.'),'The scale mean is 3.5 on the six-point scale.')
assert.equal(de.tr('A skálaátlag 3,5 a hatfokú skálán.'),'Der Skalenmittelwert beträgt 3,5 auf der sechsstufigen Skala.')
assert.equal(de.tr('A skálaátlag 4 a hatfokú skálán.'),'Der Skalenmittelwert beträgt 4 auf der sechsstufigen Skala.')
// 4. lefedettség: a fő kérdőívek eredményoldalának minden gyűjtött szövege le van fordítva (audit/i18n-results.json)
const audit=JSON.parse(readFileSync(new URL('../audit/i18n-results.json',import.meta.url),'utf8'))
assert.equal(audit.keys,keys.length,'az audit elavult, futtasd: node tools/i18n-harvest-results.mjs')
const MAIN=['phq9','gad7','ysq','bf']
for(const l of ['en','de']){
 const d=rd(l+'/results.json')
 for(const id of MAIN){
  const miss=audit.tests[id].filter(i=>!d[keys[i]])
  assert.equal(miss.length,0,`${l}/${id}: ${miss.length} fordítatlan eredményszöveg, pl. ${keys[miss[0]]?.slice(0,80)}`)
 }
 const gen=audit.tests['-'].filter(i=>!d[keys[i]]);assert.equal(gen.length,0,`${l}: általános oldalak fordítatlan szövege: ${keys[gen[0]]}`)
}
console.log('OK: eredményszövegek – krízisblokk en/de, szótár szerkezete, fordító, lefedettség',MAIN.join(', '))
