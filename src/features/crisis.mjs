// Krízis- és támogatási blokk. Egy komponens, minden eredménynézet ezt használja.
// A küszöbök a PSYCHE feladatleírásából (docs/MASTER-PROMPT.md, 3. pont) származnak,
// nem validált klinikai határértékek: óvatos jelzések, nem diagnózis.
// A telefonszámok kiadás előtt hivatalos forrásból ellenőrzendők (ROADMAP).
import {pickLang} from '../core/i18n.mjs'
export const HELPLINE={name:'Lelki Elsősegély Telefonszolgálat',number:'116-123',hours:'ingyenes, éjjel-nappal'}
export const EMERGENCY='112'
// Az esetek: 'self-harm' (PHQ-9 9. tétel), 'severe-mood' (PHQ-9 ≥ 20), 'substance' (AUDIT ≥ 20)
export function crisisKinds(id,{answers,total,safety}={}){
 const kinds=[]
 if(id==='phq9'){
  if(safety||(answers&&answers[9]>0))kinds.push('self-harm')
  if(Number.isFinite(total)&&total>=20)kinds.push('severe-mood')
 }
 if(id==='audit'&&Number.isFinite(total)&&total>=20)kinds.push('substance')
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
  const total=Object.values(a||{}).reduce((s,v)=>s+(Number(v)||0),0)
  const complete=tests.phq9.items.every(i=>a?.[i.n]!=null)
  return crisisKinds(id,{answers:a,total:complete?total:NaN})
 }
 return []
}
const escCr=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const lead={
 'self-harm':'Ha önsértéssel vagy azzal kapcsolatos gondolataid vannak, hogy jobb lenne meghalni, nem kell egyedül maradnod velük.',
 'severe-mood':'Az eredmény súlyos lehangoltságra utaló tünetgyakoriságot mutat. Ez nem diagnózis, de érdemes szakemberrel beszélned róla.',
 'substance':'Az eredmény az alkoholhasználat kockázatos mintájára utal. Ez nem diagnózis, de érdemes szakemberrel átbeszélned.'
}
const lead_t={
 'self-harm':'Az ügyfél válasza önsértéssel vagy halálvággyal kapcsolatos gondolatra utal. A pontszám önmagában nem kockázatbecslés.',
 'severe-mood':'A pontszám súlyos tüneti terhelést jelez. A klinikai értékelést a pontszám nem helyettesíti.',
 'substance':'A pontszám kockázatos alkoholhasználatra utal. A klinikai értékelést a pontszám nem helyettesíti.'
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
