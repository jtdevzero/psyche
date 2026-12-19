// Terapeutamód: nyomtatható összefoglaló (F7). Tiszta függvény: a kapott ügyféladatból HTML-szöveget épít, minden érték escape-elve.
// Két változat: ügyfélnek (csökkentett adattartalom: nincs ülésjegyzet, címke, következő lépés) és terapeutának (jegyzetekkel).
// A kimenet helyben készül, a böngésző nyomtatási nézetéből PDF-be menthető. Nincs hálózat, nincs új függőség.
const thRepEsc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
import {localDayStr} from '../core/format.mjs'
const thRepDay=localDayStr
const thRepNum=n=>Number.isFinite(n)?String(Math.round(n*100)/100).replace('.',','):'–'

export function thReportHtml(client,{titles={},withNotes=false,now=Date.now(),crisisBlock=()=>''}={}){
 const t=id=>thRepEsc(titles[id]||id)
 const results=client.results.slice().sort((a,b)=>a.time-b.time)
 const tests=[...new Set(results.map(r=>r.test))]
 const crisisKinds=[...new Set(results.flatMap(r=>r.crisis||[]))]
 const who=withNotes&&client.alias?thRepEsc(client.code)+' · '+thRepEsc(client.alias):thRepEsc(client.code)
 const head=`<header class="thDocHead"><h1>${withNotes?'Terapeutának szóló összefoglaló':'Ügyfélnek szóló összefoglaló'}</h1><p>Ügyfélkód: <strong>${who}</strong> · Készült: ${thRepDay(now)}</p><p class="thDocNote">Önismereti kérdőívek összesítője. Nem diagnózis, és nem helyettesíti a szakmai értékelést. A magyar változatok helyi fordítások, a validálásuk nem ellenőrzött.</p></header>`
 const crisis=crisisKinds.length?crisisBlock(crisisKinds,withNotes?'therapist':'self'):''
 const body=tests.map(id=>{
  const rows=results.filter(r=>r.test===id)
  const first=Object.keys(rows[0].d)[0]
  const trend=`<table class="thDocTable"><caption>Ismételt kitöltések${first?': '+thRepEsc(rows[0].d[first][0]):''}</caption><thead><tr><th scope="col">Dátum</th><th scope="col">Érték</th><th scope="col">Változás</th></tr></thead><tbody>${rows.map((r,i)=>{
   const v=first&&r.d[first]?r.d[first][1]:null,pv=i&&first&&rows[i-1].d[first]?rows[i-1].d[first][1]:null
   const ch=v==null||pv==null?'–':(v-pv>0?'+':'')+thRepNum(v-pv)
   return `<tr><td>${thRepDay(r.time)}</td><td>${v==null?'–':thRepNum(v)}</td><td>${ch}</td></tr>`
  }).join('')}</tbody></table>`
  const last=rows.at(-1)
  const detail=`<table class="thDocTable"><caption>Legutóbbi kitöltés: ${thRepDay(last.time)}</caption><thead><tr><th scope="col">Mutató</th><th scope="col">Érték</th><th scope="col">Skála</th></tr></thead><tbody>${Object.values(last.d).map(x=>`<tr><td>${thRepEsc(x[0])}</td><td>${thRepNum(x[1])}</td><td>${thRepNum(x[2])}–${thRepNum(x[3])}</td></tr>`).join('')}</tbody></table>`
  return `<section class="thDocSec"><h2>${t(id)}</h2>${last.h?`<p>${thRepEsc(last.h)}</p>`:''}${detail}${rows.length>1?trend:''}</section>`
 }).join('')
 const notes=withNotes?`<section class="thDocSec"><h2>Ülésnapló</h2>${client.sessions.length?`<table class="thDocTable"><thead><tr><th scope="col">Dátum</th><th scope="col">Perc</th><th scope="col">Címkék</th><th scope="col">Intenzitás</th><th scope="col">Jegyzet és következő lépés</th></tr></thead><tbody>${client.sessions.map(s=>`<tr><td>${thRepEsc(s.date)}</td><td>${thRepEsc(s.minutes)}</td><td>${s.tags.map(thRepEsc).join(', ')}</td><td>${s.intensity==null?'–':thRepEsc(s.intensity)}</td><td>${thRepEsc(s.note).replaceAll('\n','<br>')}${s.next?'<br><em>Következő lépés: '+thRepEsc(s.next)+'</em>':''}</td></tr>`).join('')}</tbody></table>`:'<p>Nincs rögzített ülés.</p>'}</section>`:''
 const foot=`<footer class="thDocFoot"><p>${withNotes?'Bizalmas, egészségügyi jellegű adat. Csak a szükséges ideig és biztonságosan tárold.':'Ez az összefoglaló a kitöltött kérdőívek pontszámait tartalmazza, ülésjegyzetet nem.'}</p></footer>`
 return head+crisis+(body||'<p>Még nincs rögzített eredmény.</p>')+notes+foot
}
