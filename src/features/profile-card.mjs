// 10.19 · Profilkártya: 5–6 fő dimenzió radarral és lollipop sorokkal, nyomtatható.
// Csak azonos kérdőíven belüli skálákat ábrázol; különböző kérdőívek értékeit nem vonja össze közös pontszámmá.
import {YSQ_DOMAINS,radarBoard,listBoard,attachmentBoard} from '../ui/result-board.mjs'
const esc19b=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const when19b=t=>new Date(t).toLocaleDateString('hu-HU')
const rev19b=r=>r?.revision??1
const latestOf19b=(history,id)=>[...history].filter(x=>x.id===id).sort((a,b)=>b.time-a.time)
// A YSQ tartományai: a skálaátlagokból képzett 1–6-os dimenziók (legalább három tartománynak legyen adata).
export function ysqDomainRow(r){
 if(!r||r.id!=='ysq')return null
 const d={}
 for(const [k,name,keys] of YSQ_DOMAINS){
  const have=keys.filter(x=>r.d[x]);if(!have.length)continue
  d[k]=[k+'. '+name,have.reduce((a,x)=>a+r.d[x][1],0)/have.length,1,6]
 }
 return Object.keys(d).length>=3?{id:'ysq-domain',time:r.time,revision:rev19b(r),d}:null
}
// Elérhető profilcsaládok az előzményekből: Big Five, YSQ-tartományok, kötődés; a többi 3–8 skálás kérdőív a választóból.
export function cardFamilies(history,catalog){
 const out=[]
 const add=(key,title,row,old,kind)=>out.push({key,title,row,old,kind})
 const bf=latestOf19b(history,'bf')
 if(bf[0]&&Object.keys(bf[0].d).length>=3)add('bf',catalog.bf?.title||'Big Five',bf[0],bf.find(x=>x.time<bf[0].time&&rev19b(x)===rev19b(bf[0])),'radar')
 const ysq=latestOf19b(history,'ysq')
 if(ysq[0]){
  const row=ysqDomainRow(ysq[0]),prev=ysq.slice(1).find(x=>rev19b(x)===rev19b(ysq[0]))
  if(row)add('ysq',(catalog.ysq?.title||'YSQ')+' · tartományok',row,prev?ysqDomainRow(prev):null,'radar')
 }
 const att=latestOf19b(history,'kotodes')
 if(att[0]?.d.anx&&att[0]?.d.avo)add('kotodes',catalog.kotodes?.title||'Kötődés',att[0],att.find(x=>x.time<att[0].time&&rev19b(x)===rev19b(att[0])),'attach')
 return out
}
// Egyéb, 3–8 skálás kérdőívek, amelyeknek van mérése: a választóhoz.
export function otherRadarTests(history,catalog){
 const seen=new Set(['bf','ysq','kotodes']),out=[]
 for(const r of [...history].sort((a,b)=>b.time-a.time)){
  if(seen.has(r.id))continue;seen.add(r.id)
  const n=Object.keys(r.d).length
  if(n>=3&&n<=8)out.push({id:r.id,title:catalog[r.id]?.title||r.id,time:r.time})
 }
 return out
}
export function familyFor(history,catalog,id){
 const list=latestOf19b(history,id);if(!list[0]||Object.keys(list[0].d).length<3||Object.keys(list[0].d).length>8)return null
 return {key:id,title:catalog[id]?.title||id,row:list[0],old:list.find(x=>x.time<list[0].time&&rev19b(x)===rev19b(list[0])),kind:'radar'}
}
function familyHtml(f){
 const meta=`<p class="card10-meta">Mérés ideje: ${esc19b(when19b(f.row.time))}${f.old?` · szaggatott vonal: ${esc19b(when19b(f.old.time))}`:''}</p>`
 if(f.kind==='attach')return `<section class="card10-fam" data-fam="${esc19b(f.key)}"><h3>${esc19b(f.title)}</h3>${meta}${attachmentBoard(f.row,f.old)}</section>`
 return `<section class="card10-fam" data-fam="${esc19b(f.key)}"><h3>${esc19b(f.title)}</h3>${meta}${radarBoard(f.row,f.old)}${listBoard(f.row,f.old,true)}</section>`
}
export function profileCard(families,{others=[],selected='',stampNow=new Date()}={}){
 if(!families.length&&!others.length)return `<section class="card10"><h1>Profilkártya</h1><p>A kártya az első kitöltött kérdőívek után jelenik meg. Big Five, YSQ vagy kötődési kérdőív kitöltése után itt látod a fő dimenzióidat egy lapon.</p><div class="tools"><a class="btn" href="#home">Tesztet választok</a></div></section>`
 return `<section class="card10"><div class="row"><h1>Profilkártya</h1><small>${esc19b(stampNow.toLocaleDateString('hu-HU'))}</small></div>
 <p class="card10-lead">A legutóbbi mérésed fő dimenziói kérdőívenként. Minden ábra a saját skáláján belüli helyzetet mutatja; a különböző kérdőívek értékeit nem vonjuk össze, és semmi nem diagnózis.</p>
 ${families.map(familyHtml).join('')}
 ${others.length?`<div class="tools card10-pick"><label>Másik kérdőív profilja<select id="cardPick"><option value="">Válassz…</option>${others.map(o=>`<option value="${esc19b(o.id)}" ${o.id===selected?'selected':''}>${esc19b(o.title)} · ${esc19b(when19b(o.time))}</option>`).join('')}</select></label></div>`:''}
 <div id="cardExtra"></div>
 <div class="tools card10-actions"><button type="button" id="cardPrint">Nyomtatás / PDF</button><a href="#portrait">← Profilom</a></div>
 <p class="note10">Helyi, a böngésződben tárolt adatokból készül; semmi nem megy át hálózaton.</p></section>`
}
export {familyHtml}
