import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {tests} from '../bank.mjs'
import {textLeaves,applyOverlay,pickLang,LANGS} from '../src/core/i18n.mjs'
// nyelvválasztás
assert.deepEqual(LANGS,['hu','en','de'])
assert.equal(pickLang({getItem:()=> 'de'}),'de')
assert.equal(pickLang({getItem:()=>null}),'hu')
assert.equal(pickLang({getItem:()=>'xx'}),'hu')
// minden kérdőív szövegei kinyerhetők, és a forrásfájlok egyeznek a kóddal
const dir=new URL('../content/i18n/hu/tests/',import.meta.url)
for(const [id,t] of Object.entries(tests)){
  const m=textLeaves(t)
  assert.ok(Object.keys(m).length>5,id)
  const f=JSON.parse(readFileSync(new URL(id+'.json',dir),'utf8'))
  assert.deepEqual(f,m,id+': a content/i18n/hu forrás elavult, futtasd: node tools/i18n-extract.mjs')
}
// az átfedés a lapított tételeket is átírja, a pontozás nem változik, és hiányzó kulcsra a magyar marad
const t={...tests.sci,sections:JSON.parse(JSON.stringify(tests.sci.sections)),items:tests.sci.items.map(i=>({...i}))}
const m=textLeaves(t),k=Object.keys(m).find(x=>/^sections\.0\.items\.0\.t$/.test(x))
const r=applyOverlay(t,{[k]:'How long does it take you to fall asleep?'})
assert.equal(r.applied,1);assert.ok(r.missing>10)
assert.equal(t.sections[0].items[0].t,'How long does it take you to fall asleep?');assert.equal(t.items[0].t,t.sections[0].items[0].t)
assert.equal(tests.sci.items[0].t==='How long does it take you to fall asleep?',false,'az eredeti nem módosulhat')
// a már lefordított fájlok szerkezete helyes (hiányzó fordítás nem hiba)
for(const l of ['en','de']){
  const d=new URL(`../content/i18n/${l}/tests/`,import.meta.url)
  if(!existsSync(d))continue
  for(const f of readdirSync(d)){
    const tr=JSON.parse(readFileSync(new URL(f,d),'utf8')),src=JSON.parse(readFileSync(new URL(f,dir),'utf8'))
    assert.deepEqual(Object.keys(tr).sort(),Object.keys(src).sort(),`${l}/${f}: eltérő kulcsok`)
  }
}
// a pontozás nyelvfüggetlen: az átfedés után ugyanazokra a válaszokra azonos számszerű eredmény jön
const strip=x=>JSON.stringify(x,(k,v)=>typeof v==='string'?'':v)
const answers=(t,k)=>Object.fromEntries(t.items.map(i=>{const o=t.options(i);return [i.n,o[(i.n*7+k)%o.length].v]}))
const base={}
for(const [id,t] of Object.entries(tests))base[id]=[0,3].map(k=>strip(t.evaluate(answers(t,k))))
let parity=0
for(const l of ['en','de'])for(const [id,t] of Object.entries(tests)){
  const tr=JSON.parse(readFileSync(new URL(`../content/i18n/${l}/tests/${id}.json`,import.meta.url),'utf8'))
  const r=applyOverlay(t,tr);assert.ok(r.applied>5,`${l}/${id}`)
  assert.deepEqual([0,3].map(k=>strip(t.evaluate(answers(t,k)))),base[id],`${l}/${id}: a fordítás megváltoztatta a pontozást`);parity++
}
console.log('OK: i18n – 67 kérdőív forrása, átfedés, nyelvválasztás, pontozási egyezés',parity)
// ——— kódból összerakott szövegek: confirm()-ablakok, egységként fordított mondatok, dátumok ———
{
  const {dlg,setDialogLookup}=await import('../src/core/i18n.mjs')
  const {makeTranslator,unitKey,unitPieces}=await import('../src/core/i18n-dom.mjs')
  const {readdirSync:rd,readFileSync:rf,statSync}=await import('node:fs')
  const ui=l=>JSON.parse(rf(new URL(`../content/i18n/${l}/ui.json`,import.meta.url),'utf8'))
  const fixed=Object.keys(JSON.parse(rf(new URL('../content/i18n/hu/ui-fixed.json',import.meta.url),'utf8')))
  // dlg: magyarul a sablon változókkal kitöltve, szótár nélkül ugyanez, szótárral a fordítás
  setDialogLookup(null)
  assert.equal(dlg('Törlöd ezt a célt?'),'Törlöd ezt a célt?')
  assert.equal(dlg('Végleges törlés: {code}. Az adat nem állítható vissza. Folytatod?',{code:'A-12'}),'Végleges törlés: A-12. Az adat nem állítható vissza. Folytatod?')
  assert.equal(dlg('Nincs {ilyen} változó',{}),'Nincs {ilyen} változó')
  for(const l of ['en','de']){
    const T=makeTranslator(ui(l),{dot:l==='en'});setDialogLookup(t=>T.tr(t))
    const a=dlg('Végleges törlés: {code}. Az adat nem állítható vissza. Folytatod?',{code:'A-12'})
    assert.ok(a.includes('A-12')&&!/[áéíóöőúüű]{1}.*Folytatod/.test(a)&&!/Folytatod|törlés/i.test(a),l+': '+a)
    const r=dlg('Véglegesen törlöd ezt a(z) {n} napos útvonalat ({day}), a jelöléseivel és a napi beállításaival együtt. Ez nem vonható vissza. Csak ez az útvonal törlődik, más adatod nem. Törlöd?',{n:14,day:'2025-12-06'})
    assert.ok(r.includes('14')&&r.includes('2025-12-06')&&!/\{/.test(r)&&!/törlöd/i.test(r),l+': '+r)
    assert.equal(dlg('Ismeretlen, nincs a szótárban'),'Ismeretlen, nincs a szótárban','hiányzó fordításnál magyar marad')
  }
  setDialogLookup(null)
  // minden confirm()/alert()/prompt() a dlg()-n megy át, és a sablon a ui-fixed.json-ban van
  const files=[];const walk=d=>{for(const f of rd(d,{withFileTypes:true})){if(['node_modules','tests','tools','.git','.claude','docs','audit','content'].includes(f.name))continue;const p=d+f.name;if(f.isDirectory())walk(p+'/');else if(/\.m?js$/.test(f.name)&&!/^(sw|PSYCHE)/.test(f.name)&&!p.includes('src/generated'))files.push(p)}}
  walk(fileURLToPathRoot())
  function fileURLToPathRoot(){return new URL('..',import.meta.url).pathname}
  let dialogs=0
  for(const f of files){
    const src=rf(f,'utf8')
    for(const m of src.matchAll(/(?<![\w.$])(?:window\.)?(confirm|alert|prompt)\(([^)]{0,40})/g)){
      const rel=f.replace(fileURLToPathRoot(),'')
      assert.ok(/^dlg\('/.test(m[2]),`${rel}: ${m[1]}() nem a dlg()-n át megy: ${m[0]}`)
    }
    for(const m of src.matchAll(/(?:confirm|alert|prompt)\(dlg\('((?:[^'\\]|\\.)*)'/g)){
      dialogs++;assert.ok(fixed.includes(m[1].replace(/\\'/g,"'")),`a párbeszédablak szövege hiányzik a ui-fixed.json-ból: ${m[1].slice(0,60)}`)
    }
  }
  assert.ok(dialogs>=14,'a 14 ismert confirm() mind dlg()-n megy át: '+dialogs)
  // a ui-fixed.json kulcsai mindhárom ui.json-ban megvannak, a {helyőrzők} egyeznek, en/de-ben nincs magyar maradék
  const ph=s=>(s.match(/\{[^}]+\}/g)||[]).sort().join('|')
  for(const l of ['hu','en','de']){
    const d=ui(l)
    for(const k of fixed){
      assert.equal(typeof d[k],'string',`${l}: hiányzik: ${k.slice(0,50)}`)
      assert.equal(ph(d[k]),ph(k),`${l}: helyőrző eltér: ${k.slice(0,50)}`)
      if(l==='hu')assert.equal(d[k],k);else assert.ok(!/[áíóőúűÁÍÓŐÚŰ]/.test(d[k].replace(/Zsófia/g,'')),`${l}: magyar maradék: ${d[k].slice(0,60)}`)
    }
  }
  // dátumok: a magyar sorrendű szám-dátum idegen nyelven ISO, nullákkal, beágyazva és sablonból kitöltve is
  const E=makeTranslator({'Mérés ideje: {n}. {n}. {n}.':'Measured: {n}. {n}. {n}.','Előző ({n}. {n}. {n}.)':'Previous ({n}-{n}-{n})','Volt: {n}. {n}. {n}.':'Had: {n}.{n}.{n}'},{dot:true})
  assert.equal(E.tr('Mérés ideje: 2025. 12. 6.'),'Measured: 2025-12-06')
  assert.equal(E.tr('Előző (2025. 1. 6.)'),'Previous (2025-01-06)')
  assert.equal(E.tr('2025. 12. 06. ↗'),'2025-12-06 ↗')
  assert.equal(E.tr('2025. 11. 24. 16:00 → 2025. 12. 06. 05:46'),'2025-11-24 16:00 → 2025-12-06 05:46')
  assert.equal(E.tr('2025. 12. 06. 10:23'),'2025-12-06 10:23')
  assert.equal(E.tr('Szia 2025. 12. 6.'),null,'szöveges mondatba nem nyúl, ha nincs fordítás')
  // mondategység: kulcs a beágyazott elemek {a}…{/a} jelöléseivel; visszaépítés elemmásolatokkal, HTML nélkül
  const txt=v=>({nodeType:3,nodeValue:v}),el=(tag,text)=>({nodeType:1,tagName:tag,textContent:text,firstElementChild:null,closest:()=>null,cloneNode(){return {...this,cloneOf:this}}})
  const p={childNodes:[txt('A séma négy területen jelenhet meg: a '),el('STRONG','düh'),txt(' visszafogása, a '),el('STRONG','pozitív impulzusok'),txt(' gátlása.')]}
  const u=unitKey(p);assert.equal(u.key,'A séma négy területen jelenhet meg: a {a}düh{/a} visszafogása, a {b}pozitív impulzusok{/b} gátlása.')
  const pcs=unitPieces('The schema can show up in four areas: inhibiting {b}positive impulses{/b} and holding back {a}anger{/a}.',u.parts)
  assert.deepEqual(pcs.map(x=>x.el?x.text:x.text),['The schema can show up in four areas: inhibiting ','positive impulses',' and holding back ','anger','.'],'a sorrend szabad, a jelölők az eredeti elemekre mutatnak')
  assert.equal(pcs[1].el.cloneOf,u.parts[1]);assert.equal(pcs[3].el.cloneOf,u.parts[0])
  assert.equal(unitPieces('Hiányzó {a}jelölő{/a} csak',u.parts),null,'minden elemnek szerepelnie kell')
  assert.equal(unitPieces('{a}x{/a} {a}y{/a} {b}z{/b}',u.parts),null,'egy jelölő csak egyszer')
  assert.equal(unitPieces('{a}x{b}y{/b}{/a} {b}z{/b}',u.parts),null,'nincs egymásba ágyazás')
  assert.equal(unitKey({childNodes:[txt('csak szöveg')]}),null);assert.equal(unitKey({childNodes:[el('STRONG','x')]}),null)
  assert.equal(unitKey({childNodes:[txt('a '),{nodeType:1,tagName:'DIV',textContent:'x',firstElementChild:null,closest:()=>null}]}),null,'blokk elem nem egység')
  // a szótárban szereplő összes egység-kulcs jelölői helyesek (a–z, nincs {n}) és en/de-ben ugyanazok
  const huUi=ui('hu');let units=0
  for(const k of Object.keys(huUi)){if(!/\{[a-mo-z]\}/.test(k))continue;units++
    for(const l of ['en','de']){const v=ui(l)[k];assert.equal(ph(v),ph(k),`${l}: egység-jelölők eltérnek: ${k.slice(0,60)}`)}}
  assert.ok(units>=109,'az ismert 109 tört mondat egységként szerepel: '+units)
  console.log('OK: i18n – párbeszédablakok (dlg), egység-mondatok, dátumok;',dialogs,'confirm,',units,'egység,',fixed.length,'rögzített kulcs')
}
