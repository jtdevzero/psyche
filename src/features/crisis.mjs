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
const CRISIS_I18N={
 en:{title:'You are not alone with this',aria:'Support and help',
  lead:{'self-harm':'If you are having thoughts of hurting yourself, or thoughts that it would be better to be dead, you do not have to stay alone with them.',
   'severe-mood':'The result shows a frequency of symptoms that points to severe low mood. This is not a diagnosis, but it is worth talking to a professional about it.',
   'substance':'The result points to a risky pattern of alcohol use. This is not a diagnosis, but it is worth talking it over with a professional.'},
  lead_t:{'self-harm':"The client's answer points to thoughts of self-harm or a wish to be dead. The score alone is not a risk assessment.",
   'severe-mood':'The score indicates a heavy symptom burden. The score does not replace a clinical assessment.',
   'substance':'The score points to risky alcohol use. The score does not replace a clinical assessment.'},
  self:(h,n,e,l)=>`<p>You can ask for help today. The <strong>${h}</strong> (the Hungarian mental first aid helpline) can be reached on <strong>${n} (Hungary)</strong>, ${l}. If you are in immediate danger, or you are afraid you will hurt yourself, call <strong>${e}</strong>. If you are outside Hungary, call your local emergency number (112 in the EU).</p><p>Talk to your family doctor, a psychologist or a psychiatrist as well. If there is someone you trust, tell them how you feel.</p>`,
  therapist:(h,n,e,l)=>`<p>Consider talking it through directly, reviewing the safety plan and taking the necessary professional steps. Available to the client: ${h}: <strong>${n} (Hungary)</strong> (${l}); in immediate danger: <strong>${e}</strong>. If the client is outside Hungary, the local emergency number applies (112 in the EU).</p>`,
  hours:'free of charge, around the clock'},
 de:{title:'Du bist damit nicht allein',aria:'Unterstützung und Hilfe',
  lead:{'self-harm':'Wenn du daran denkst, dir etwas anzutun, oder Gedanken hast, dass es besser wäre, tot zu sein, musst du damit nicht allein bleiben.',
   'severe-mood':'Das Ergebnis zeigt eine Häufigkeit von Beschwerden, die auf eine schwere gedrückte Stimmung hinweist. Das ist keine Diagnose, aber es lohnt sich, mit einer Fachperson darüber zu sprechen.',
   'substance':'Das Ergebnis weist auf ein riskantes Muster beim Alkoholkonsum hin. Das ist keine Diagnose, aber es lohnt sich, mit einer Fachperson darüber zu sprechen.'},
  lead_t:{'self-harm':'Die Antwort der Klientin oder des Klienten weist auf Gedanken an Selbstverletzung oder einen Todeswunsch hin. Der Punktwert allein ist keine Risikoeinschätzung.',
   'severe-mood':'Der Punktwert zeigt eine hohe Symptombelastung an. Er ersetzt keine klinische Beurteilung.',
   'substance':'Der Punktwert weist auf riskanten Alkoholkonsum hin. Er ersetzt keine klinische Beurteilung.'},
  self:(h,n,e,l)=>`<p>Du darfst dir heute Hilfe holen. Die <strong>${h}</strong> (ungarische Telefonseelsorge für seelische Erste Hilfe) ist unter <strong>${n} (Ungarn)</strong> erreichbar, ${l}. Wenn du in akuter Gefahr bist oder fürchtest, dir etwas anzutun, ruf die <strong>${e}</strong> an. Wenn du dich außerhalb Ungarns befindest, wähle die örtliche Notrufnummer (in der EU 112).</p><p>Sprich auch mit deiner Hausärztin oder deinem Hausarzt, einer Psychologin, einem Psychologen oder einer Psychiaterin, einem Psychiater. Wenn es einen Menschen gibt, dem du vertraust, erzähl ihm, wie es dir geht.</p>`,
  therapist:(h,n,e,l)=>`<p>Erwäge ein direktes Gespräch, die Durchsicht des Sicherheitsplans und die nötigen fachlichen Schritte. Für die Klientin oder den Klienten erreichbar: ${h}: <strong>${n} (Ungarn)</strong> (${l}); bei akuter Gefahr: <strong>${e}</strong>. Befindet sich die Person außerhalb Ungarns, gilt die örtliche Notrufnummer (in der EU 112).</p>`,
  hours:'kostenlos, rund um die Uhr'}
}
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
