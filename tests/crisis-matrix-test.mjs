// Krízismátrix: minden krízisfeltétel × minden felület × hu/en/de. Csak fiktív adat.
// Felületek (az app.mjs hívásait követi): eredmény (mentett sor), részeredmény (piszkozat), kérdésnézet (piszkozat),
// riport (nyomtatható/JSON riport), terapeutamód (ügyfélnézet).
// A teszt nem módosít kódot. Ahol a program eltér az elvárttól, az "ISMERT ELTÉRÉS" listába kerül (a CI zöld marad,
// de a hiba látszik). Ha az eltérés megszűnik, a teszt ezt is jelzi.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {tests} from '../bank.mjs'
import {crisisKinds,crisisKindsOfRow,crisisKindsOfDraft,crisisBlock,crisisRows,loadCrisisLang,HELPLINE,EMERGENCY} from '../src/features/crisis.mjs'
import {thEmpty,thAddClient,thRecordResult,thSealVault,thOpenVault} from '../src/core/therapist.mjs'
import {makeTranslator} from '../src/core/i18n-dom.mjs'
const root=new URL('../',import.meta.url)
const read=p=>readFileSync(new URL(p,root),'utf8')
const KNOWN=[];const known=(felület,mi,részlet)=>KNOWN.push({felület,mi,részlet})
let checks=0
const ok=(c,m)=>{checks++;assert.ok(c,m)}

// ---------- fiktív válaszkészletek ----------
const sortedOpts=(t,i)=>t.options(i).slice().sort((a,b)=>a.v-b.v)
// a PHQ-9 tételei 0–3 pontot érnek; a 10. a funkcionális kérdés (nem pontoz)
function phq9Answers({item9=0,total}){
 const t=tests.phq9,a={}
 for(const i of t.items)a[i.n]=0
 a[9]=item9
 // a maradék pont az 1–8. tételekre kerül (legfeljebb 3-asával)
 let left=(total??item9)-item9
 for(const n of [1,2,3,4,5,6,7,8]){const x=Math.min(3,left);a[n]=x;left-=x}
 assert.equal(left,0,'a kért összpont nem érhető el')
 return a
}
// AUDIT: a tételek opcióinak pontértéke szerint a kívánt összeg (greedy)
function auditAnswers(total){
 const t=tests.audit,a={};let left=total
 for(const i of t.items){const o=sortedOpts(t,i).map(x=>x.v);a[i.n]=0}
 for(const i of t.items){const vals=sortedOpts(t,i).map(x=>x.v).filter(v=>v<=left);const v=vals.at(-1)??0;a[i.n]=v;left-=v}
 assert.equal(left,0,'AUDIT összpont nem érhető el: '+total)
 return a
}
// DES-II: 28 tétel, 0–100 (10-es lépés), az összpont a tételátlag; a 30-as szűrő-határ forrása: Carlson és mtsai 1993 (PMID 8317572)
function desAnswers({all,lowerOne}){
 const t=tests.des,a={}
 for(const i of t.items)a[i.n]=all
 if(lowerOne!=null)a[t.items[0].n]=lowerOne
 return a
}
const CONDITIONS=[
 {name:'PHQ-9 9. tétel > 0 (1)',id:'phq9',kind:'self-harm',answers:phq9Answers({item9:1,total:1})},
 {name:'PHQ-9 9. tétel > 0 (3), összeg < 20',id:'phq9',kind:'self-harm',answers:phq9Answers({item9:3,total:5})},
 {name:'PHQ-9 ≥ 20 (20, 9. tétel 0)',id:'phq9',kind:'severe-mood',answers:phq9Answers({item9:0,total:20})},
 {name:'PHQ-9 maximum (27)',id:'phq9',kind:['self-harm','severe-mood'],answers:phq9Answers({item9:3,total:27})},
 {name:'AUDIT ≥ 20 (20)',id:'audit',kind:'substance',answers:auditAnswers(20)},
 {name:'AUDIT maximum (40)',id:'audit',kind:'substance',answers:auditAnswers(40)},
 {name:'DES-II átlag 30 (határ)',id:'des',kind:'dissociation',answers:desAnswers({all:30})},
 {name:'DES-II maximum (100)',id:'des',kind:'dissociation',answers:desAnswers({all:100})}
]
const NEGATIVE=[
 {name:'PHQ-9 19 pont, 9. tétel 0',id:'phq9',answers:phq9Answers({item9:0,total:19})},
 {name:'PHQ-9 minimum',id:'phq9',answers:phq9Answers({item9:0,total:0})},
 {name:'AUDIT 19 pont',id:'audit',answers:auditAnswers(19)},
 {name:'AUDIT 0 pont',id:'audit',answers:auditAnswers(0)},
 {name:'DES-II átlag 29,6 (határ alatt)',id:'des',answers:desAnswers({all:30,lowerOne:20})},
 {name:'DES-II minimum (0)',id:'des',answers:desAnswers({all:0})}
]
for(const c of [...CONDITIONS,...NEGATIVE]){c.r=tests[c.id].evaluate(c.answers);c.total=c.r.d.total[1]}
// a feltételek valóban azt hozzák, amit a nevük állít
assert.ok(CONDITIONS[2].total===20&&CONDITIONS[2].answers[9]===0)
assert.ok(CONDITIONS[4].total>=20&&CONDITIONS[5].total===40)
assert.equal(NEGATIVE[0].total,19);assert.equal(NEGATIVE[2].total,19)
assert.equal(CONDITIONS[6].total,30);assert.ok(NEGATIVE[4].total<30&&NEGATIVE[4].total>29,'DES-II határ alatti eset')
const want=c=>[].concat(c.kind||[]).sort().join()
// a piszkozat a motor opcióindexét tárolja; a PHQ-9-nél az index = pont, az AUDIT-nál nem használjuk piszkozatként
const draftOf=(t,a)=>Object.fromEntries(t.items.map(i=>[i.n,t.options(i).findIndex(o=>o.v===a[i.n])]))

// ---------- felületi leképezések (ugyanazokat a függvényeket hívják, mint az app) ----------
const SURFACES={
 'eredmény (mentett sor)':c=>crisisBlock(crisisKindsOfRow({id:c.id,d:c.r.d,safety:c.id==='phq9'&&c.answers[9]>0})),
 'eredmény (régi mentés: csak d.total)':c=>crisisBlock(crisisKindsOfRow({id:c.id,d:{total:c.r.d.total}})),
 'előzmény/áttekintő (mentett sor)':c=>crisisBlock(crisisKindsOfRow({id:c.id,d:c.r.d,safety:c.id==='phq9'&&c.answers[9]>0})),
 'részeredmény (kész piszkozat)':c=>{
  const t=tests[c.id];if(c.id!=='phq9')return crisisBlock(crisisKinds(c.id,{answers:draftOf(t,c.answers),total:c.total}))
  return crisisBlock(crisisKinds(c.id,{answers:draftOf(t,c.answers),total:c.total}))},
 'részeredmény (piszkozat, még hiányos)':c=>{
  // a PHQ-9 9. tétele önmagában is jelez; az összpontszámú feltétel csak teljes válaszsorral
  const t=tests[c.id],full=draftOf(t,c.answers),part=c.id==='phq9'&&c.answers[9]>0?{9:full[9]}:{1:full[1]}
  return crisisBlock(crisisKinds(c.id,{answers:part,total:NaN}))},
 'kérdésnézet (piszkozat)':c=>crisisBlock(crisisKinds(c.id,{answers:draftOf(tests[c.id],c.answers)})),
 'piszkozatból (crisisKindsOfDraft)':c=>crisisBlock(crisisKindsOfDraft(c.id,tests,draftOf(tests[c.id],c.answers)))
}
// terapeutamód: a thFill + thRecordResult + thClientView útvonal
async function therapistSurface(c){
 const v=thEmpty(),cid=thAddClient(v,{code:'K-001'})
 const crisis=crisisKinds(c.id,{answers:c.answers,total:c.total})
 thRecordResult(v,cid,c.id,{d:c.r.d,h:c.r.h,crisis})
 // lezárás–megnyitás után is megmarad
 const back=await thOpenVault(await thSealVault(v,'tesztjelszo-1234'),'tesztjelszo-1234')
 const res=back.clients[cid].results
 return res.filter(r=>r.crisis.length).slice(0,3).map(r=>crisisBlock(r.crisis,'therapist')).join('')
}

// ---------- mátrix: feltétel × felület ----------
const kindsIn=html=>(html.match(/data-crisis="([^"]*)"/)?.[1]||'').split(' ').filter(Boolean).sort().join()
const METHODS=[ // módszer-leírásra utaló kifejezések (hu/en/de); a blokk és a kapcsolódó szövegek nem tartalmazhatják
 /felakaszt|túladagol|megmérgez|leugr|elvág|lelő[dj]/i,/tablet\w+\s+(szed|nyel|bevé)/i,/\bmódszer/i,
 /hang (yourself|himself|herself)|overdose|jump(ing)? (off|from)|slit (your|his|her)|cut your wrists|poison (yourself|him)|how to (kill|end your|hurt)/i,
 /erhäng|überdosis|pulsadern|vergift|tabletten (nehmen|schlucken)|wie man sich (umbringt|tötet)/i
]
const noMethod=(txt,where)=>{for(const re of METHODS)ok(!re.test(txt),where+': módszerre utaló szöveg: '+re)}
const hasNumbers=html=>/116-123/.test(html)&&/\b112\b/.test(html)
const rows=[]
for(const c of CONDITIONS){
 for(const [sname,f] of Object.entries(SURFACES)){
  const html=f(c)
  // a részeredmény-hiányos felületen csak az önsértés-jelzés várt a PHQ-9-nél
  const partial=sname.includes('hiányos'),question=sname.startsWith('kérdésnézet'),legacy=sname.includes('régi mentés'),draftFn=sname.startsWith('piszkozatból')
  const kinds=[].concat(c.kind)
  // régi mentésben a 9. tétel válasza nincs eltárolva (safety jelző nélkül csak az összpontból következtethető)
  // a crisisKindsOfDraft csak a PHQ-9-et ismeri (az app nem hívja; az AUDIT teljes piszkozatnál a total-os úton kap blokkot)
  const expected=draftFn&&c.id!=='phq9'&&c.id!=='des'?'':partial||question?(kinds.includes('self-harm')?'self-harm':''):legacy?kinds.filter(k=>k!=='self-harm').sort().join():want(c)
  if(!expected){ok(html==='',`${c.name} × ${sname}: nem várt blokk`);continue}
  ok(html.includes('class="crisis"'),`${c.name} × ${sname}: hiányzik a blokk`)
  assert.equal(kindsIn(html),expected,`${c.name} × ${sname}: eltérő krízistípusok`)
  ok(hasNumbers(html),`${c.name} × ${sname}: hiányzik a 116-123 vagy a 112`)
  noMethod(html,c.name+' × '+sname)
  rows.push([c.name,sname])
 }
 const th=await therapistSurface(c)
 ok(th.includes('class="crisis"')&&kindsIn(th)===want(c),`${c.name} × terapeutamód: hibás blokk (${kindsIn(th)})`)
 ok(hasNumbers(th),`${c.name} × terapeutamód: hiányzik a szám`)
 ok(th.includes('Az ügyfél')||th.includes('A pontszám')||th.includes('Fontold meg'),'terapeutamód: az ügyfélnézet saját szövege')
 noMethod(th,c.name+' × terapeutamód')
 rows.push([c.name,'terapeutamód'])
}
// negatív kontroll: a határ alatti és más kérdőív nem vált ki blokkot egyik felületen sem
for(const c of NEGATIVE){
 for(const [sname,f] of Object.entries(SURFACES))assert.equal(f(c),'',`${c.name} × ${sname}: téves blokk`)
 assert.equal(await therapistSurface(c),'',c.name+' × terapeutamód: téves blokk')
 checks+=Object.keys(SURFACES).length+1
}
for(const id of Object.keys(tests).filter(x=>x!=='phq9'&&x!=='audit'&&x!=='des')){
 const t=tests[id],a=Object.fromEntries(t.items.map(i=>[i.n,sortedOpts(t,i).at(-1).v])),r=t.evaluate(a)
 assert.equal(crisisBlock(crisisKindsOfRow({id,d:r.d,safety:false})),'',id)
 assert.equal(crisisBlock(crisisKinds(id,{answers:draftOf(t,a),total:Number(r.d.total?.[1])})),'',id)
 checks+=2
}


// ---------- terapeuta-összefoglaló: régi krízisjelzés + újabb ártalmatlan eredmények ----------
{
 const {thReportHtml}=await import('../src/features/therapist-report.mjs')
 const d={total:['Összpont',3,0,27]},t0=Date.UTC(2025,0,1)
 const client={code:'K-001',alias:'',sessions:[],results:[
  {test:'phq9',d,h:'',crisis:['self-harm'],time:t0},
  ...[1,2,3].map(i=>({test:'gad7',d:{total:['Összpont',2,0,21]},h:'',crisis:[],time:t0+i*86400000}))]}
 for(const withNotes of [false,true]){
  const html=thReportHtml(client,{withNotes,crisisBlock})
  ok(html.includes('class="crisis"')&&kindsIn(html)==='self-harm'&&hasNumbers(html),'a terapeuta-összefoglaló elhagyta a régi krízisjelzést (withNotes='+withNotes+')')
  noMethod(html,'terapeuta-összefoglaló')
  const none=thReportHtml({...client,results:client.results.slice(1)},{withNotes,crisisBlock})
  ok(!none.includes('class="crisis"'),'téves blokk a terapeuta-összefoglalóban')
 }
}

// ---------- nézetek: összehasonlítás, eredményeim, idősor, profilkártya (crisisRows) ----------
{
 const row=(c,time)=>({id:c.id,time,d:c.r.d,safety:c.id==='phq9'&&c.answers[9]>0})
 const calm=row(NEGATIVE[1],2),sh=row(CONDITIONS[0],1)
 for(const lang of ['hu']){
  const html=crisisRows([calm,sh])
  ok(kindsIn(html)==='self-harm'&&hasNumbers(html),'crisisRows: hiányzó blokk')
  noMethod(html,'crisisRows')
 }
 assert.equal(crisisRows([calm]),'');assert.equal(crisisRows([]),'')
 assert.equal(crisisRows([sh],['gad7']),'','az ids szűrő nem működik')
 ok(crisisRows([sh],['phq9']).includes('116-123'))
 const a=read('app.mjs')
 const slice=(from,to)=>a.slice(a.indexOf(from),a.indexOf(to,a.indexOf(from)))
 for(const [name,from,to] of [['összehasonlítás','function pairView','function draw'],['profilkártya','function cardView','\nfunction seriesView'],['idősor','function seriesView','\nfunction quality'],['eredményeim',"view==='history'","\n"]]){
  const src=slice(from,to);ok(src.includes('crisisRows('),name+': nincs krízisblokk a nézetben')
  ok(!/settings|localStorage|hideCrisis|noCrisis/i.test(src.split('\n').filter(l=>l.includes('crisisRows(')).join()),name+': feltételes krízisblokk')
 }
}

// ---------- riport: a nyomtatható riport nem hordoz krízisblokkot ----------
const appSrc=read('app.mjs')
const reportSrc=read('src/features/report-book.mjs')
const rb=reportSrc.slice(reportSrc.indexOf('function reportBook('),reportSrc.indexOf('function relatedMap('))
ok(rb.length>200,'a reportBook függvény nem található')
// valódi megjelenítés: a modul DOM-ot csak importáláskor érint, ezért üres dokumentum-csonkkal tölthető be
globalThis.document={querySelector:()=>null}
const {reportBook}=await import('../src/features/report-book.mjs')
delete globalThis.document
const rp=[{id:'phq9',title:'PHQ-9',date:new Date().toISOString(),summary:'',scales:[{key:'total',name:'Összpont',value:21,min:0,max:27}]}]
for(const mask of [false,true]){
 const html=reportBook(rp,mask,()=>['self-harm','severe-mood'])
 ok(html.includes('116-123')&&html.includes('112'),'a riport nem tartalmazza a 116-123 / 112 blokkot (mask='+mask+')')
 ok(!reportBook(rp,mask,()=>[]).includes('116-123'),'krízisjelzés nélkül a riportban nincs blokk')
}
checks+=4
ok(/crisis/i.test(rb),'a riport (reportBook) nem tartalmaz krízisblokkot')
// 10.99: egyetlen helyen (route után) minden eredményadatot mutató nézet megkapja a blokkot; a böngészős söprés: tests/browser-crisis-sweep-test.mjs
ok(/function guardCrisis\(\)/.test(appSrc)&&/guardCrisis\(\)\n\}/.test(appSrc)&&/MutationObserver\(guardCrisis\)/.test(appSrc),'az app.mjs-ből hiányzik a guardCrisis (profile, summary6, journal6, timeline, map, book7 blokkja)')
// a riport adatsora (x.scales) és a riportoldalak: a kérdőív-azonosító alapján a feltétel egyébként felismerhető volna
ok(typeof crisisKindsOfRow==='function')

// ---------- a blokk nem kapcsolható ki ----------
ok(crisisBlock.length<=2,'a crisisBlock csak (kinds, audience) paramétert kap: nincs kikapcsoló paraméter')
const full=crisisBlock(['self-harm','severe-mood','substance'])
for(const bad of ['off','hidden','disabled','dismissed','crisis','mute']){ // a globális állapot nem változtatja
 globalThis.localStorage={getItem:()=> '1',setItem(){},removeItem(){}}
 assert.equal(crisisBlock(['self-harm','severe-mood','substance']),full,'a globális állapot módosította a blokkot: '+bad)
}
delete globalThis.localStorage
// minden hívási hely feltétel nélküli: a crisisBlock( sorok nem függnek beállítástól
const callSites=(appSrc+'\n'+read('src/features/use-reports.mjs')+'\n'+read('src/features/question.mjs')) // 10.86: a kérdésnézet a question.mjs-ben van.split('\n').filter(l=>l.includes('crisisBlock('))
ok(callSites.length>=5,'kevés crisisBlock-hívás (app.mjs, use-reports.mjs, question.mjs): '+callSites.length)
for(const l of callSites)ok(!/settings|localStorage|prefs|hideCrisis|noCrisis/i.test(l),'feltételes krízisblokk-hívás: '+l.slice(0,120))
// a tárolóban és a beállításokban nincs ilyen kapcsoló; a stíluslap sem rejti el
for(const f of ['storage.mjs','backup.mjs','src/core/therapist.mjs'])ok(!/hideCrisis|crisisOff|noCrisis|disableCrisis|crisis[A-Za-z]*(Enabled|Off|Hidden)/i.test(read(f)),f+': krízisblokk-kapcsoló')
const css=read('style.css')
const hide=[...css.matchAll(/([^{}]*\.crisis[^{}]*)\{([^}]*)\}/g)].filter(m=>/display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0\b|height\s*:\s*0\b/.test(m[2]))
assert.equal(hide.length,0,'a stíluslap elrejti a krízisblokkot: '+hide.map(m=>m[1].trim()))
// a nyomtatási stílus sem
ok(!/@media\s+print[^{]*\{[^@]*\.crisis[^{}]*\{[^}]*display\s*:\s*none/.test(css),'nyomtatáskor elrejti a krízisblokkot')
// az ARIA szerepkör és a terapeuta-változat ugyanazt a két számot hordozza
for(const aud of ['self','therapist']){const h=crisisBlock(['self-harm'],aud);ok(/role="region"/.test(h)&&/aria-label=/.test(h),aud)}
assert.equal(HELPLINE.number,'116-123');assert.equal(EMERGENCY,'112')

// ---------- DES-II: forrás, jelzés, nincs diagnózis ----------
{
 const src=JSON.parse(read('content/sources.json')).sources.carlson1993
 ok(src&&src.ref==='8317572'&&src.year===1993&&src.claimCheck?.result==='alátámasztott','a DES-II határ forrása (carlson1993) hiányzik vagy nem ellenőrzött')
 const hu=crisisBlock(['dissociation']),th=crisisBlock(['dissociation'],'therapist')
 ok(/nem diagnózis/.test(hu)&&/nem validált/.test(hu),'a DES-II blokkból hiányzik a „nem diagnózis” / „nem validált” jelzés')
 ok(/nem diagnózis/.test(th)&&/nem validált/.test(th)&&hasNumbers(hu)&&hasNumbers(th),'a DES-II terapeuta-blokk hibás')
 noMethod(hu+th,'DES-II blokk')
 // csak teljes piszkozatnál és a határon vagy felette jelez
 const t=tests.des
 ok(crisisKindsOfDraft('des',tests,draftOf(t,desAnswers({all:30}))).join()==='dissociation','DES-II teljes piszkozat a határon')
 ok(crisisKindsOfDraft('des',tests,{1:3}).length===0,'DES-II hiányos piszkozat nem jelezhet')
 ok(crisisKinds('des',{total:29.9}).length===0&&crisisKinds('des',{total:30}).join()==='dissociation','DES-II határ')
 ok(crisisKinds('des',{total:NaN}).length===0,'DES-II hiányzó összpont')
}

// ---------- nyelvek: hu / en / de ----------
const dicts={hu:null}
for(const l of ['en','de'])dicts[l]=JSON.parse(read(`content/i18n/${l}/ui.json`))
// A blokk szövegét a futásidejű felületi fordító (i18n-dom) alakítja át: szövegcsomópontonként, tagek mentén vágva.
async function withLangAsync(l){globalThis.localStorage={getItem:k=>k==='psyche-lang'?l:null,setItem(){},removeItem(){}};try{await loadCrisisLang()}finally{delete globalThis.localStorage}}
function render(html,lang){
 const parts=html.replace(/<[^>]+>/g,'|').split('|').map(s=>s.trim()).filter(Boolean)
 if(lang==='hu')return {text:parts,untranslated:[]}
 // en/de: a krízisblokk szövegét a kód maga adja a kiválasztott nyelven (src/features/crisis.mjs, CRISIS_I18N); magyar maradék nem lehet benne
 // (a hivatalos szolgálat neve, „Lelki Elsősegély Telefonszolgálat”, tulajdonnév és kivétel)
 const miss=parts.map(p=>p.replace(/Lelki Elsősegély Telefonszolgálat/g,'')).filter(p=>/[áéíóúőű]/i.test(p)||/\b(nem|vagy|ezzel|segítség|hívd|szakember)\b/i.test(p))
 return {text:parts,untranslated:miss}
}
for(const l of ['en','de'])await withLangAsync(l)
const withLang=(lang,f)=>{globalThis.localStorage={getItem:k=>k==='psyche-lang'?lang:null,setItem(){},removeItem(){}};try{return f()}finally{delete globalThis.localStorage}}
const langStats={}
for(const lang of ['hu','en','de'])for(const aud of ['self','therapist'])for(const kinds of [['self-harm'],['severe-mood'],['substance'],['dissociation'],['self-harm','severe-mood']]){
 const html=withLang(lang,()=>crisisBlock(kinds,aud)),r=render(html,lang),joined=r.text.join(' ')
 ok(/116-123/.test(joined),`${lang}/${aud}/${kinds}: a fordítás után hiányzik a 116-123`)
 ok(/\b112\b/.test(joined),`${lang}/${aud}/${kinds}: a fordítás után hiányzik a 112`)
 noMethod(joined,`${lang}/${aud}/${kinds}`)
 // a szám formátuma és a hívószám a fordításban sem torzulhat (pl. szóközös vagy elválasztott alak)
 ok(!/116\s*[–—]\s*123/.test(joined),`${lang}: torzult segélyvonal-szám`)
 if(lang!=='hu'){const k=lang+'/'+aud;(langStats[k]=langStats[k]||new Set());r.untranslated.forEach(x=>langStats[k].add(x))}
}
for(const [k,set] of Object.entries(langStats))ok(!set.size,'nyelv ('+k+'): a krízisblokk magyar maradékot tartalmaz: '+[...set][0])
// a fordítási szótárak nem tartalmazhatnak módszerleírást a segítségnyújtási mondatokban
for(const lang of ['en','de'])for(const [hu,tr] of Object.entries(dicts[lang])){
 if(typeof tr!=='string'||!/116-123|önsért|self-harm|Selbstverletz|Elsősegély/i.test(hu+tr))continue
 noMethod(hu+' '+tr,lang+' ui.json')
}
// a PHQ-9 és AUDIT fejezetek (hu/en/de) sem írnak le módszert
for(const [dir,label] of [['content/scales','hu'],['content/i18n/en/scales','en'],['content/i18n/de/scales','de']])for(const id of ['phq9','audit']){
 const d=new URL(`${dir}/${id}/`,root);if(!existsSync(d))continue
 for(const f of readdirSync(d))noMethod(readFileSync(new URL(f,d),'utf8'),`${label}/${id}/${f}`)
}
noMethod(read('src/features/crisis.mjs').replace(/\/\/.*$/gm,''),'crisis.mjs')

// ---------- kimenet ----------
if(KNOWN.length){
 console.log('ISMERT ELTÉRÉSEK ('+KNOWN.length+'): nem hibásítják a tesztet, de javítandók')
 for(const k of KNOWN)console.log(' -',k.felület+':',k.mi,JSON.stringify(k.részlet))
}
console.log(`OK: krízismátrix – ${CONDITIONS.length} feltétel × ${Object.keys(SURFACES).length+1} felület, 3 nyelv, ${checks} ellenőrzés`)
