// 10.84 · Fejezetenkénti minőségi audit: 264 soros bizonyítéktábla az audit/content.json és az audit/sources.json alapján.
// Kimenet: audit/quality.json, docs/MINOSEG-AUDIT.md (generált, ne szerkeszd). --check: a CI-ben a commitolt kimenet frissségét nézi.
// Az automatikus oszlopok a szkriptekből jönnek; az emberi oszlopok (lektorálás) a content/tiers.json státuszából, és ott a tulajdonos közlése, nem igazolt dokumentum.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../',import.meta.url)),rd=p=>JSON.parse(readFileSync(root+p,'utf8'))
// Ábra nélküli fejezetek egyenkénti indoklása (a vizuális magyarázat javítana-e a megértésen).
export const NO_FIGURE={
 'des.total':['szándékosan nincs','Krízis-közeli (disszociációs szűrő): a tulajdonos szabálya szerint krízisblokkos nézetek közelében nincs ábra (a docs/ABRAK.md ezt nem rögzíti, érdemes oda felvenni).'],
 'des.ABS':['szándékosan nincs','Krízis-közeli DES-II alskála: ábra nincs.'],
 'des.AMN':['szándékosan nincs','Krízis-közeli DES-II alskála: ábra nincs.'],
 'des.DPD':['szándékosan nincs','Krízis-közeli DES-II alskála: ábra nincs.'],
 'phq9.total':['szándékosan nincs','Önsértésre utaló tétel miatt krízisblokkos eredmény: ábra nincs.'],
 'audit.total':['szándékosan nincs','Veszélyes szerhasználati szűrés, krízisblokkos: ábra nincs.'],
 'audit.C':['szándékosan nincs','AUDIT alskála, krízis-közeli: ábra nincs.'],
 'audit.D':['szándékosan nincs','AUDIT alskála, krízis-közeli: ábra nincs.'],
 'audit.H':['szándékosan nincs','AUDIT alskála, krízis-közeli: ábra nincs.'],
 'ysq.fa':['pótlandó (jelölt)','A séma körforgása (kiváltó helyzet – gondolat – megküzdés – következmény) ábrával jobban követhető lenne, mint a többi YSQ-fejezetben. Még nem készült el.'],
 'nsss.PA':['pótlandó (jelölt)','A partner- és aktivitásfókusz viszonya (két tengely) szemléltethető lenne. Még nem készült el.'],
 'mspss.total':['pótlandó (jelölt)','A három támogatási forrás (család, barátok, jelentős másik) ábrája segítené az értelmezést. Még nem készült el.']
}
export function build(content,sources){
 const ok=new Set(Object.entries(sources.sources||{}).filter(([,v])=>v.status==='ellenőrzött').map(([k])=>k))
 const rows=content.scales.map(s=>{
  const keys=s.sourceKeys||[],verified=keys.filter(k=>ok.has(k)).length
  const auto={sections15:s.sections.found===s.sections.of,minWords:!!s.meetsMinimum,shared10:s.sharedPct<10,sourcesVerified:keys.length>0&&verified===keys.length,help:s.helpSection===true,figure:s.figures.n>0,enDe:!!(s.translated?.en&&s.translated?.de)}
  return {slug:s.slug,name:`${s.instrumentName} / ${s.scale}`,tier:s.tier,status:s.status,review:s.review,words:s.words.total,sharedPct:s.sharedPct,sources:keys.length,sourcesVerified:verified,figures:s.figures.n,bandLabelled:s.bandLabelled,cases:s.cases,exercises:s.exercises,auto,
   humanHu:s.review==='szakpszichológus'?'szakpszichológus (a tulajdonos közlése)':s.review,
   humanEnDe:'nincs (gépi fordítás, anyanyelvi átnézés nem történt)',
   figureNote:NO_FIGURE[s.slug]?.join(': ')||null}
 })
 const sum=k=>rows.filter(r=>r.auto[k]).length
 return {scales:rows.length,automatic:{sections15:sum('sections15'),minWords:sum('minWords'),shared10:sum('shared10'),sourcesVerified:sum('sourcesVerified'),help:sum('help'),figure:sum('figure'),enDe:sum('enDe')},
  status:Object.fromEntries(['kész','mintafejezet','vázlat','bevezető'].map(x=>[x,rows.filter(r=>r.status===x).length])),
  reviewHu:Object.fromEntries(['szakpszichológus','belső','nincs'].map(x=>[x,rows.filter(r=>r.review===x).length])),
  withoutFigure:rows.filter(r=>!r.auto.figure).map(r=>({slug:r.slug,verdict:r.figureNote?.split(': ')[0],why:r.figureNote?.split(': ').slice(1).join(': ')})),rows}
}
export const markdown=q=>{
 const yn=b=>b?'✓':'✗',L=[]
 L.push('# Fejezetenkénti minőségi audit','','<!-- GENERÁLT FÁJL – ne szerkeszd. Forrás: audit/content.json, audit/sources.json. Generálja: node tools/quality-audit.mjs -->','')
 L.push('Az automatikus oszlopok szkriptkimenetből jönnek (`tools/content-audit.mjs`, `tools/verify-sources.mjs`). Ami ember ítélete (lektorálás), külön oszlop, és nem keveredik az automatikus ellenőrzéssel. A forrásellenőrzés a hivatkozás létezését és egyezését igazolja, nem azt, hogy a hivatkozott kutatás minden állítást alátámaszt.','')
 const a=q.automatic,n=q.scales
 L.push('## Összesítés','',`- Fejezet: ${n}; státusz: ${Object.entries(q.status).map(([k,v])=>k+' '+v).join(', ')}`,`- 15 szakasz: ${a.sections15}/${n} · szintminimum: ${a.minWords}/${n} · közös szöveg < 10 %: ${a.shared10}/${n} · minden forrás ellenőrzött: ${a.sourcesVerified}/${n}`,`- Segítségkérő szakasz: ${a.help}/${n} · ábra: ${a.figure}/${n} · en és de fordítás: ${a.enDe}/${n}`,`- Magyar szöveg lektorálása (a tulajdonos közlése, nem csatolt dokumentum): ${Object.entries(q.reviewHu).map(([k,v])=>k+' '+v).join(', ')}`,'- En/de anyanyelvi átnézés: 0/'+n+' (gépi fordítás).','')
 L.push('## Ábra nélküli fejezetek','','| Fejezet | Ítélet | Indok |','|---|---|---|');for(const w of q.withoutFigure)L.push(`| ${w.slug} | ${w.verdict||'nincs indok rögzítve'} | ${w.why||''} |`)
 L.push('','## Lektorálási sor','','1. En/de anyanyelvi átnézés: minden fejezet (a projekt végi emberi lépés).','2. Ábra-jelöltek: '+q.withoutFigure.filter(w=>w.verdict?.startsWith('pótlandó')).map(w=>w.slug).join(', ')+'.','3. A forrás-állításegyezés (a hivatkozott kutatás tényleg alátámasztja-e az állítást) szúrópróbával, emberi lektorral.','')
 L.push('## 264 sor','','| Fejezet | Szint | Státusz | Szó | Közös % | Forrás ell./db | Ábra | Szak. | 15 | Min | <10% | Forr. | Seg. | en/de |','|---|---|---|---:|---:|---:|---:|---|---|---|---|---|---|---|')
 for(const r of q.rows)L.push(`| ${r.slug} | ${r.tier} | ${r.status} | ${r.words} | ${r.sharedPct} | ${r.sourcesVerified}/${r.sources} | ${r.figures} | ${r.review} | ${yn(r.auto.sections15)} | ${yn(r.auto.minWords)} | ${yn(r.auto.shared10)} | ${yn(r.auto.sourcesVerified)} | ${yn(r.auto.help)} | ${yn(r.auto.enDe)} |`)
 return L.join('\n')+'\n'
}
if(import.meta.url===('file://'+process.argv[1])){
 const q=build(rd('audit/content.json'),rd('audit/sources.json')),js=JSON.stringify(q,null,1)+'\n',md=markdown(q)
 if(process.argv.includes('--check')){
  const stale=!existsSync(root+'audit/quality.json')||readFileSync(root+'audit/quality.json','utf8')!==js||readFileSync(root+'docs/MINOSEG-AUDIT.md','utf8')!==md
  if(stale){console.error('A minőségi audit elavult, futtasd: node tools/quality-audit.mjs');process.exit(1)}
  console.log('quality-audit: rendben ('+q.scales+' sor)')
 }else{writeFileSync(root+'audit/quality.json',js);writeFileSync(root+'docs/MINOSEG-AUDIT.md',md);console.log(`quality-audit: ${q.scales} sor; ábra nélkül ${q.withoutFigure.length}, forrás ellenőrzött ${q.automatic.sourcesVerified}/${q.scales}`)}
}
