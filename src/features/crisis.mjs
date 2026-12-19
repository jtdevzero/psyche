// Krízis- és támogatási blokk. Egy komponens, minden eredménynézet ezt használja.
// A küszöbök a PSYCHE feladatleírásából (docs/MASTER-PROMPT.md, 3. pont) származnak,
// nem validált klinikai határértékek: óvatos jelzések, nem diagnózis.
// A telefonszámok kiadás előtt hivatalos forrásból ellenőrzendők (ROADMAP).
import {pickLang} from '../core/i18n.mjs'
export const HELPLINE={name:'Lelki Elsősegély Telefonszolgálat',number:'116-123',hours:'ingyenes, éjjel-nappal'}
export const EMERGENCY='112'
// Az esetek: 'self-harm' (PHQ-9 9. tétel), 'severe-mood' (PHQ-9 ≥ 20), 'substance' (AUDIT ≥ 20), 'dissociation' (DES-II átlag ≥ 30)
// A DES-II 30-as szűrő-határa publikált forrásból való (Carlson és mtsai 1993, PMID 8317572, content/sources.json: carlson1993),
// szűrési jelzés, nem diagnózis; a magyar fordítás nem validált. A DES-II összpontja a 0–100-as tételátlag.
export const DES_SCREEN=30
export function crisisKinds(id,{answers,total,safety}={}){
 const kinds=[]
 if(id==='phq9'){
  if(safety||(answers&&answers[9]>0))kinds.push('self-harm')
  if(Number.isFinite(total)&&total>=20)kinds.push('severe-mood')
 }
 if(id==='audit'&&Number.isFinite(total)&&total>=20)kinds.push('substance')
 if(id==='des'&&Number.isFinite(total)&&total>=DES_SCREEN)kinds.push('dissociation')
 return kinds
}
// Mentett előzménysorból (régi mentések is: a `safety` jelző és a d.total[1] elég)
export function crisisKindsOfRow(row){
 if(!row)return []
 const total=Array.isArray(row.d?.total)?Number(row.d.total[1]):NaN
 return crisisKinds(row.id,{safety:!!row.safety,total})
}
// Piszkozatból (válaszok: tételszám → opciók indexe, a PHQ-9-nél 0–3, ami megegyezik a pontértékkel)
export function crisisKindsOfDraft(id,tests,a){
 if(id==='phq9'){
  // csak az 1–9. tétel pontoz; a 10. (funkcionális) tétel nem számít bele, és megválaszolása sem kell
  const scored=tests.phq9.items.filter(i=>i.n<=9)
  const total=scored.reduce((s,i)=>s+(Number(a?.[i.n])||0),0)
  const complete=scored.every(i=>a?.[i.n]!=null)
  return crisisKinds(id,{answers:a,total:complete?total:NaN})
 }
 if(id==='des'){
  const t=tests.des,vals=t.items.map(i=>{const k=a?.[i.n];return k==null?NaN:Number(t.options(i)[k]?.v)})
  return crisisKinds(id,{total:vals.every(Number.isFinite)?vals.reduce((x,y)=>x+y,0)/vals.length:NaN})
 }
 return []
}
const escCr=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const lead={
 'self-harm':'Ha önsértéssel vagy azzal kapcsolatos gondolataid vannak, hogy jobb lenne meghalni, nem kell egyedül maradnod velük.',
 'severe-mood':'Az eredmény súlyos lehangoltságra utaló tünetgyakoriságot mutat. Ez nem diagnózis, de érdemes szakemberrel beszélned róla.',
 'substance':'Az eredmény az alkoholhasználat kockázatos mintájára utal. Ez nem diagnózis, de érdemes szakemberrel átbeszélned.',
 'dissociation':'Az átlagod eléri a disszociatív élmények szűrésére használt 30-as értéket. Ez nem diagnózis, csak jelzés: sok minden okozhatja, és a magyar fordítás nem validált. Érdemes szakemberrel átbeszélned.'
}
const lead_t={
 'self-harm':'Az ügyfél válasza önsértéssel vagy halálvággyal kapcsolatos gondolatra utal. A pontszám önmagában nem kockázatbecslés.',
 'severe-mood':'A pontszám súlyos tüneti terhelést jelez. A klinikai értékelést a pontszám nem helyettesíti.',
 'substance':'A pontszám kockázatos alkoholhasználatra utal. A klinikai értékelést a pontszám nem helyettesíti.',
 'dissociation':'Az átlag eléri a DES-II szűrésére használt 30-as értéket. Ez nem diagnózis, a magyar fordítás nem validált; a klinikai értékelést a pontszám nem helyettesíti.'
}
// Angol és német változat (10.25). A magyar 116-123 csak magyarországi helyzetben releváns, ezért „(Hungary)” / „(Ungarn)” jelöléssel
// szerepel, mellette a helyi segélyhívó (112 az EU-ban). Más ország telefonszolgálata csak ellenőrzött forrásból kerülhet be.
// A nyelv csak kifejezett választásra változik; az önálló (file:) fájl magyar marad. Nem validált fordítás, a blokk egyik nyelven sem kapcsolható ki.
const crisisLang=()=>globalThis.location?.protocol==='file:'?'hu':pickLang()
// A fordítások külön modulban vannak, és csak en/de nyelven töltődnek be (indulási keret). Ha a betöltés nem sikerül, a magyar blokk jelenik meg: a blokk soha nem marad el.
const CRISIS_I18N={}
export async function loadCrisisLang(){
 const l=crisisLang()
 if(l==='hu'||CRISIS_I18N[l])return
 try{Object.assign(CRISIS_I18N,(await import('./crisis-i18n.mjs')).CRISIS_I18N)}catch{}
}
// Nézetekhez (összehasonlítás, előzmények, idősor, profilkártya): a megjelenített sorok bármelyikének krízisjelzése blokkot ad (ids: csak ezek a kérdőívek).
export const crisisRows=(rows,ids)=>crisisBlock(rows.flatMap(r=>!ids||ids.includes(r.id)?crisisKindsOfRow(r):[]))
// audience: 'self' (saját profil) vagy 'therapist' (terapeutamód, 10/B pont)
export function crisisBlock(kinds,audience='self'){
 const list=[...new Set(kinds)]
 if(!list.length)return ''
 const t=audience==='therapist',L=CRISIS_I18N[crisisLang()]
 if(L){
  const intro=list.map(k=>(t?L.lead_t:L.lead)[k]).join(' ')
  return `<section class="crisis" role="region" aria-label="${escCr(L.aria)}" data-crisis="${list.join(' ')}"><h3>${escCr(L.title)}</h3><p>${escCr(intro)}</p>${(t?L.therapist:L.self)(escCr(HELPLINE.name),HELPLINE.number,EMERGENCY,L.hours)}</section>`
 }
 const intro=list.map(k=>(t?lead_t:lead)[k]).join(' ')
 const body=t
  ?`<p>Fontold meg a közvetlen megbeszélést, a biztonsági terv áttekintését és a szükséges szakmai lépéseket. Az ügyfél számára elérhető: ${escCr(HELPLINE.name)}: <strong>${HELPLINE.number}</strong> (${HELPLINE.hours}); közvetlen veszélyben: <strong>${EMERGENCY}</strong>.</p>`
  :`<p>Ma is kérhetsz segítséget. A <strong>${escCr(HELPLINE.name)}</strong> a <strong>${HELPLINE.number}</strong> számon hívható, ${HELPLINE.hours}. Ha közvetlen veszélyben vagy, vagy attól tartasz, hogy bántani fogod magad, hívd a <strong>${EMERGENCY}</strong>-t.</p><p>Beszélj a háziorvosoddal vagy egy pszichológussal, pszichiáterrel is. Ha van olyan ember, akiben megbízol, mondd el neki, hogyan érzed magad.</p>`
 return `<section class="crisis" role="region" aria-label="Támogatás és segítség" data-crisis="${list.join(' ')}"><h3>Nem vagy egyedül ezzel</h3><p>${escCr(intro)}</p>${body}</section>`
}

// A részletes eredmény egy gombbal nyitható; a választás csak az adott oldalmegnyitásra érvényes, nem kerül tárolásra,
// így a támogatási blokk a következő megnyitáskor is ugyanígy megjelenik. A krízisblokk a rejtett rész előtt áll, mindig látszik.
export const QUIET_SENTENCE='Most nem kell semmit csinálnod vagy értelmezned. Ha szeretnéd, később is megnézheted a részletes eredményt.'
export const QUIET_BUTTON='Megnézem a részletes eredményt'
export const quietOpen=kinds=>kinds.length?`<div class="quiet" data-quiet="on"><p class="quietNote">${QUIET_SENTENCE}</p><button type="button" class="btn quietReveal" aria-expanded="false" aria-controls="quietBody">${QUIET_BUTTON}</button></div><div id="quietBody" class="quietBody" tabindex="-1" hidden>`:''
export const quietClose=kinds=>kinds.length?'</div>':''
export function bindQuiet(root){
 const q=root.querySelector('.quiet'),body=root.querySelector('#quietBody')
 if(!q||!body)return
 q.querySelector('.quietReveal').addEventListener('click',()=>{
  body.hidden=false;q.dataset.quiet='off';q.remove()
  body.focus({preventScroll:true})
 })
}
