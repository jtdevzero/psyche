// Markdown-fejezetek megjelenítése (a src/generated/chapters.mjs adataiból). Tiszta függvények, mind escape-elve.
import {chapters} from '../generated/chapters.mjs'
import {sources8,sourcesCheckedOn} from '../generated/sources.mjs'
import {LAYERS,words,readMinutes} from '../core/text.mjs'
export const hasChapter=slug=>Object.hasOwn(chapters,slug)
// Fordítások: az en/de fejezetek a magyar szerkezetre kerülnek (cím és szakaszok cserélődnek, forrás, szint, kapcsolatok maradnak).
let chapterTr={};const chapterMerged=new Map()
export async function setChapterLang(lang){
  chapterTr={};chapterMerged.clear()
  if(lang==='hu'||globalThis.location?.protocol==='file:')return 0
  try{chapterTr=(await import(`../generated/chapters.${lang}.mjs`)).chaptersL}catch{chapterTr={}}
  return Object.keys(chapterTr).length
}
export const chapterTranslated=slug=>Object.hasOwn(chapterTr,slug)
export const getChapter=slug=>{
  if(!hasChapter(slug))return null
  const hu=chapters[slug],t=chapterTr[slug]
  if(!t)return hu
  if(!chapterMerged.has(slug))chapterMerged.set(slug,{...hu,title:t.title,sections:hu.sections.map((s,i)=>({...s,h:t.sections[i].h,blocks:t.sections[i].blocks}))})
  return chapterMerged.get(slug)
}
const escMd=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// escape után: **félkövér**, *dőlt*. Más jelölés nem értelmezett, HTML nem kerülhet be.
export const inlineMd=t=>escMd(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
// szintek: 0 = Röviden ({r}), 1 = Részletesen ({r}+{d}), 2 = Mélyebben (minden)
export const visibleAt=(section,level)=>level>=2||(level===1&&section.level!=='x')||(level===0&&section.level==='r')
export const levelWords=(ch,level)=>ch.sections.filter(s=>visibleAt(s,level)).reduce((n,s)=>n+s.words,0)
export const levelMinutes=(ch,level)=>readMinutes(levelWords(ch,level))
function blockMd(b){
 if(b.k==='h3')return '<h3>'+inlineMd(b.t)+'</h3>'
 if(b.k==='ul')return '<ul>'+b.items.map(i=>'<li>'+inlineMd(i)+'</li>').join('')+'</ul>'
 if(b.k==='ol')return '<ol>'+b.items.map(i=>'<li>'+inlineMd(i)+'</li>').join('')+'</ol>'
 if(b.k==='q')return '<blockquote class="dlg10">'+b.lines.map(l=>'<p>'+inlineMd(l)+'</p>').join('')+'</blockquote>'
 const label=b.layer&&LAYERS[b.layer]?'<small class="layer10" data-layer="'+escMd(b.layer)+'">'+escMd(LAYERS[b.layer])+'</small>':''
 return '<p'+(b.layer?' class="lay10" data-layer="'+escMd(b.layer)+'"':'')+'>'+label+inlineMd(b.t)+'</p>'
}
export const sectionId=(slug,i)=>'md10-'+slug.replace('.','-')+'-'+i
export function renderSections(ch){
 return ch.sections.map((s,i)=>'<section class="md10" id="'+sectionId(ch.id,i)+'" data-level="'+escMd(s.level)+'"><h2 tabindex="-1">'+escMd(s.h)+'</h2>'+s.blocks.map(blockMd).join('')+'</section>').join('')
}
const hrefMd=ref=>/^https:/.test(ref)?ref:'https://pubmed.ncbi.nlm.nih.gov/'+ref+'/'
export function renderSources(ch,labels={}){
 const items=ch.sources.filter(k=>sources8[k]).map(k=>{const [label,type,ref,year]=sources8[k];return '<li><a class="ref9" target="_blank" rel="noopener noreferrer" href="'+escMd(hrefMd(ref))+'">'+escMd(label)+(year?' ('+year+')':'')+' ↗</a><br><small>'+escMd(type)+'</small></li>'})
 return items.length?'<section class="md10 md10-src" data-level="d"><h2 tabindex="-1">Hivatkozott források</h2><ol>'+items.join('')+'</ol><p><small>A források adatait (szerző, cím, év) automatikusan egyeztettük a PubMeddel'+(sourcesCheckedOn?' ('+escMd(sourcesCheckedOn)+')':'')+': audit/sources.json. A hivatkozás nem igazolja a helyi tesztváltozat validáltságát.</small></p></section>':''
}
// 3. Kapcsolati háló: a fejezet középen, a frontmatter `related` mezőjének fejezetei körülötte; minden csomópont link.
const netLines=t=>{const out=[''];for(const w of String(t).split(/\s+/)){if((out.at(-1)+' '+w).trim().length>18&&out.at(-1))out.push(w);else out[out.length-1]=(out.at(-1)+' '+w).trim()}return out.slice(0,3).map(l=>l.length>22?l.slice(0,21)+'…':l)}
export function relatedNet(ch,labelOf){
 const list=ch.related.slice(0,8),n=list.length
 if(n<2)return ''
 const cx=300,cy=210,rx=215,ry=150
 const node=(x,y,lines,href,cls)=>{const w=Math.max(...lines.map(l=>l.length))*9.4+26,h=lines.length*22+16
  const body='<rect x="'+(x-w/2).toFixed(1)+'" y="'+(y-h/2).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="14" class="'+cls+'"/>'+lines.map((l,i)=>'<text x="'+x.toFixed(1)+'" y="'+(y-h/2+24+i*22).toFixed(1)+'" text-anchor="middle">'+escMd(l)+'</text>').join('')
  return href?'<a href="'+escMd(href)+'" class="nn10" aria-label="'+escMd(lines.join(' '))+'">'+body+'</a>':'<g class="nc10">'+body+'</g>'}
 const pts=list.map((r,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [r,cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]})
 const edges=pts.map(([,x,y])=>'<path d="M'+cx+' '+cy+'L'+x.toFixed(1)+' '+y.toFixed(1)+'" class="ne10"/>').join('')
 const nodes=pts.map(([r,x,y])=>{const [a,b]=r.split('.');return node(x,y,netLines(labelOf(r)),'#chapter9/'+a+'/'+b,'nb10')}).join('')
 return '<svg class="net10" viewBox="0 0 600 420" role="group" aria-label="Kapcsolati háló: a fejezet és '+n+' kapcsolódó fejezete; a lenti lista ugyanezeket tartalmazza">'+edges+nodes+node(cx,cy,netLines(ch.title),'','nc-box10')+'</svg>'
}
export function renderRelated(ch,labelOf){
 const items=ch.related.map(r=>{const [a,b]=r.split('.');return '<a class="pill9" href="#chapter9/'+escMd(a)+'/'+escMd(b)+'">'+escMd(labelOf(r))+' ↗</a>'}).join('')
 return items?'<section class="md10" data-level="x"><h2 tabindex="-1">Kapcsolódó fejezetek</h2>'+relatedNet(ch,labelOf)+'<div class="rail9">'+items+'</div></section>':''
}
export const chapterStatusNote=ch=>({
 'mintafejezet':'Mintafejezet: tartalmi áttekintés alatt. ',vázlat:'Vázlat. ',kész:''
}[ch.status]||'')+(ch.review==='nincs'?'Független szakpszichológusi lektorálás még nem történt.':ch.review==='belső'?'Belső lektorálás történt, szakpszichológusi még nem.':'Szakpszichológus lektorálta.')
export {words}
