// 10.19 · Nyilvános tartalmi kimutatás: szószám, szint, forrásszám, ellenőrzés dátuma. Az adat a generált src/generated/audit-public.mjs-ből jön.
const esc19e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const n19e=v=>Number(v).toLocaleString('hu-HU',{maximumFractionDigits:1})
export function auditPage(a){
 const s=a.summary,src=a.sources,cols=a.columns
 const rows=a.instruments.map(r=>Object.fromEntries(cols.map((c,i)=>[c,r[i]])))
 const tier=Object.entries(s.tiers).map(([t,[sc,meet,deep,shared]])=>`<tr><th scope="row">${esc19e(t)}</th><td>${n19e(sc)}</td><td>${n19e(meet)}</td><td>${n19e(deep)}</td><td>${n19e(shared)}%</td></tr>`).join('')
 const body=rows.map(r=>`<tr><th scope="row">${esc19e(r.name)}</th><td>${n19e(r.scales)}</td><td>${r.A}/${r.B}/${r.C}</td><td>${n19e(r.words)}</td><td>${n19e(r.sources)}</td><td>${n19e(r.verified)}</td><td>${n19e(r.sharedPct)}%</td><td>${n19e(r.reviewed)}</td></tr>`).join('')
 return `<section class="pane audit10"><a href="#more" class="tag">← Továbbiak</a><h1>Tartalmi kimutatás</h1>
 <p>A tartalom mérhető állapota, a repóban lévő fájlokból generálva (${esc19e(a.generated)}). Nem minősítés: a számok azt mutatják, mi készült el és mi nem.</p>
 <div class="quick audit10-quick"><div><b>${n19e(s.meetMinimum)}/${n19e(s.scales)}</b>skála teljesíti a szint minimumát</div><div><b>${n19e(s.totalWords)}</b>szó összesen</div><div><b>${n19e(src.verified)}/${n19e(src.total)}</b>ellenőrzött forrás</div><div><b>${n19e(s.reviewed)}</b>szakmailag átnézett fejezet</div></div>
 <ul class="audit10-facts"><li>„Kész” státuszú fejezet: <b>${n19e(s.ready)}</b>. A „kész” kapuja: kötelező szakaszok, a közös szöveg 10% alatt, ellenőrzött források.</li>
 <li>Közös szöveg aránya az oldalon: <b>${n19e(s.sharedPctSite)}%</b>.</li>
 <li>Forrás: ${n19e(src.used)} különböző forrást hivatkoznak a fejezetek; a forrásjegyzék ellenőrzése (PubMed-egyeztetés) ${src.networkRan?'lefutott':'<b>nem futott le</b>'}, utoljára: <b>${esc19e(src.checkedOn||'ismeretlen')}</b>; eltérés: ${n19e(src.mismatched)}.</li>
 <li>Fejezetek utolsó módosítása: ${esc19e(a.chaptersUpdated.first)} – ${esc19e(a.chaptersUpdated.last)}.</li>
 <li>Szakmai (pszichológusi) átnézés: ${s.reviewed?n19e(s.reviewed)+' fejezet':'<b>egyik fejezeten sem történt meg</b>'}; a magyar validálás nem ellenőrzött.</li></ul>
 <h2>Szintenként</h2><div class="audit10-wrap" tabindex="0" role="region" aria-label="Szintek táblázata"><table class="audit10-table"><thead><tr><th scope="col">Szint</th><th scope="col">Skála</th><th scope="col">Minimumot teljesít</th><th scope="col">Átlag mély szószám</th><th scope="col">Közös szöveg</th></tr></thead><tbody>${tier}</tbody></table></div>
 <h2>Kérdőívenként</h2><div class="audit10-wrap" tabindex="0" role="region" aria-label="Kérdőívek táblázata"><table class="audit10-table"><thead><tr><th scope="col">Kérdőív</th><th scope="col">Skála</th><th scope="col">A/B/C</th><th scope="col">Szó</th><th scope="col">Forrás</th><th scope="col">Ellenőrzött</th><th scope="col">Közös szöveg</th><th scope="col">Átnézett</th></tr></thead><tbody>${body}</tbody></table></div>
 <p class="note10">Szintek: A (YSQ, sémamódok, kötődés, Big Five fő dimenziók) 3000–4500 szó, B 1200–2000, C 300–600 a Részletesen szinten. A részletes, fejezetenkénti lista az <code>AUDIT-CONTENT.md</code> fájlban van a repóban.</p></section>`
}
