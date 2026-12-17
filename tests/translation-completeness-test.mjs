// Fordítási teljesség: nincs magyar maradék az angol és német fejezetekben, kérdőívekben és felületi szótárban.
// Mér, nem javít. A talált maradékok csak az alábbi explicit listából eshetnek ki, és a lista nem nőhet.
// Futtatás: node tests/translation-completeness-test.mjs [--report]   (--report: a talált, engedélyezett maradékok felsorolása)
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
const root=new URL('../content/i18n/',import.meta.url)
const REPORT=process.argv.includes('--report')

// ---- Megengedett kivételek (explicit) ----
// 1) rétegjelölők: a magyar jelölő a rendszer kódja, nem fordítandó szöveg
const LAYER=/\[(kutatás|modell|magyarázat|példa|kérdés)\]/g
// 2) intézménynevek (a krízisblokk magyar szolgálatai: Lelki Elsősegély, Kék Vonal)
const PHRASES=[/Lelki[ -]Elsősegély(?:[ -](?:Telefonszolgálat|Szolgálat))?/g,/Kék Vonal/g]
// 3) linkcélok és kódkulcsok: a Markdown-hivatkozás zárójeles célja, kódformázott részek
// 3b) ábrablokk-kulcsok: a `~~~ábra` blokk szintaxisa (kulcsok és típusnevek) a rendszer kódja
const FIGKEY=/^(zóna:\s*[a-záéíóöőúüű]+\s*\||~~~ábra [a-z]+|(cím|leírás|ikon|kiemelés|lépés|negyed|szelet|sáv|oszlop|mező|halmaz|metszet|zóna|min|max|x|y):)/gm
const LINK_TARGET=/\]\([^)]*\)/g, CODE=/`[^`]*`/g
// 4) személynevek (kitalált példaszereplők és szerzők), a birtokos „s” toldással együtt
const NAMES=new Set(`Gariépy Réka Dóra Gábor Tamás Péter Zoltán Nóra Márk Gergő Ildikó Zsófi Zsófia Máté Dávid Béla Bálint Márton Márta Barnabás Pál Noémi Dániel Kornél Kornélia Erzsébet Ágnes Mária Ákos Rozália Sándor Ádám Kovács István Éva Zalán Miklós Károly Kristóf Dezső Anikó Sára Kálmán Balázs Mónika Dénes Ágota Teréz Klára Józsi Flóra Ági Ottó Olivér Mihály László Krisztián Jolán Irén Tódor András Rózsa
Józefacka Garcelán Credé Pérez López Díaz Antérion Beltrán Géza Júlia Pécs József Csíkszentmihályi Maté Árpád Emőke Brené Koós`.split(/\s+/))
// 5) magyar kifejezések, amelyeket a fordítás szándékosan idéz (magyar szó nevezése, kulturális elem)
const LOAN=new Set(['néni','bácsi','lecsó','Lecsó','café','Café','Megvalósító','Gyorsindító','Júnior'])
// 6) ismert maradékok: „fájl: token”; új elem nem vehető fel (lásd MAX_KNOWN)
// Magyar birtokos végződéssel képzett névalakok a német szövegben (a fordítás javítása külön lépés):
const KNOWN=['de/scales/pulse/ucla.md: Nórás','de/scales/pvq/BE.md: Dórás','de/scales/ysq/ss.md: Máriás']
const MAX_KNOWN=3

// ---- Heurisztika ----
const ACC=/[áéíóúőűÁÉÍÓÚŐŰ]/
const HU_WORDS=new Set('és hogy nem vagy egy még nagyon soha mindig gyakran csak kell lehet mert minden nincs talán akkor ilyen olyan amikor azért magam vagyok érzem után előtt között'.split(' '))
const MAX_ACCENT_RATIO=0.004 // magyar ékezetes betűk aránya a betűkhöz képest, kivételek levonása után
export function scrub(s){
  let t=String(s).replace(FIGKEY,' ').replace(LAYER,' ').replace(LINK_TARGET,'] ').replace(CODE,' ')
  for(const p of PHRASES)t=t.replace(p,' ')
  return t
}
const base=w=>NAMES.has(w)||LOAN.has(w)
const nameOk=w=>base(w)||(/s$/.test(w)&&base(w.slice(0,-1)))
export function findResidue(text){
  const out=[],toks=scrub(text).match(/\p{L}+/gu)||[]
  let letters=0,acc=0
  for(const w of toks){
    letters+=w.length
    if(nameOk(w))continue
    if(ACC.test(w)){acc+=[...w].filter(c=>ACC.test(c)).length;out.push(w)}
    else if(HU_WORDS.has(w.toLowerCase()))out.push(w)
  }
  return {tokens:out,ratio:letters?acc/letters:0}
}
// önellenőrzés: a heurisztika tényleg fog magyar szöveget
assert.ok(findResidue('Ez egy nagyon fontos mondat, és még több magyar szöveg.').tokens.length>=4,'a heurisztika nem észleli a magyar szöveget')
assert.deepEqual(findResidue('[példa] Réka asked about the Lelki Elsősegély Telefonszolgálat: see [x](https://a.hu/é).').tokens,[],'a kivételek nem működnek')
assert.ok(findResidue('Wählen Sie aus, ob Ihnen így jobb lenne').tokens.includes('így'))

// ---- Mérés ----
const files=[] // [útvonal, szövegek]
const walk=(dir,rel)=>{for(const e of readdirSync(dir,{withFileTypes:true})){
  if(e.isDirectory())walk(new URL(e.name+'/',dir),rel+e.name+'/')
  else files.push([rel+e.name,new URL(e.name,dir)])}}
const texts=[]
let nMd=0,nTests=0,nUi=0
for(const l of ['en','de']){
  const sc=new URL(`${l}/scales/`,root);if(existsSync(sc)){const before=files.length;walk(sc,`${l}/scales/`);
    for(const [p,u] of files.splice(before)){if(!p.endsWith('.md'))continue;nMd++;texts.push([p,readFileSync(u,'utf8')])}}
  const td=new URL(`${l}/tests/`,root)
  if(existsSync(td))for(const f of readdirSync(td)){nTests++;const j=JSON.parse(readFileSync(new URL(f,td),'utf8'));texts.push([`${l}/tests/${f}`,Object.values(j).filter(v=>typeof v==='string').join('\n')])}
  const ui=new URL(`${l}/ui.json`,root)
  if(existsSync(ui)){nUi++;texts.push([`${l}/ui.json`,Object.values(JSON.parse(readFileSync(ui,'utf8'))).filter(v=>typeof v==='string').join('\n')])}
}
assert.equal(nMd,528,'264 fejezet × 2 nyelv');assert.equal(nTests,134,'67 kérdőív × 2 nyelv');assert.equal(nUi,2)

const found=new Map() // "fájl: token" -> db
const hot=[]
for(const [p,t] of texts){
  const r=findResidue(t)
  for(const w of r.tokens){const k=`${p}: ${w}`;found.set(k,(found.get(k)||0)+1)}
  if(r.ratio>MAX_ACCENT_RATIO)hot.push(`${p}: magyar ékezetes betűk aránya ${(r.ratio*100).toFixed(2)}%`)
}
// a lista nem nőhet, és nem maradhat benne elavult elem
assert.ok(KNOWN.length<=MAX_KNOWN,`az ismert maradékok listája nőtt (${KNOWN.length} > ${MAX_KNOWN})`)
const unknown=[...found.keys()].filter(k=>!KNOWN.includes(k))
const stale=KNOWN.filter(k=>!found.has(k))
if(REPORT)for(const [k,n] of found)console.log(`  ${k} (${n}×)`)
assert.deepEqual(unknown,[],`magyar maradék a fordításban (${unknown.length}):\n  `+unknown.slice(0,40).join('\n  '))
assert.deepEqual(hot,[],'magas magyar-ékezetes arány:\n  '+hot.join('\n  '))
assert.deepEqual(stale,[],'elavult elem az ismert maradékok listájában (töröld): '+stale.join(', '))
console.log(`OK: fordítási teljesség – ${nMd} fejezet, ${nTests} kérdőív, ${nUi} szótár; magyar maradék: ${found.size} (ismert: ${KNOWN.length})`)
