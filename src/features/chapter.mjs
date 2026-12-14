// Markdown-fejezetek megjelenítése (a src/generated/chapters.mjs adataiból). Tiszta függvények, mind escape-elve.
import {chapters} from '../generated/chapters.mjs'
import {sources8} from '../generated/sources.mjs'
import {LAYERS,words,readMinutes} from '../core/text.mjs'
export const hasChapter=slug=>Object.hasOwn(chapters,slug)
export const getChapter=slug=>hasChapter(slug)?chapters[slug]:null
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
 return items.length?'<section class="md10 md10-src" data-level="d"><h2 tabindex="-1">Hivatkozott források</h2><ol>'+items.join('')+'</ol><p><small>A források automatikusan egyeztetett adatai (szerző, cím, év): audit/sources.json. A hivatkozás nem igazolja a helyi tesztváltozat validáltságát.</small></p></section>':''
}
export function renderRelated(ch,labelOf){
 const items=ch.related.map(r=>{const [a,b]=r.split('.');return '<a class="pill9" href="#chapter9/'+escMd(a)+'/'+escMd(b)+'">'+escMd(labelOf(r))+' ↗</a>'}).join('')
 return items?'<section class="md10" data-level="x"><h2 tabindex="-1">Kapcsolódó fejezetek</h2><div class="rail9">'+items+'</div></section>':''
}
export const chapterStatusNote=ch=>({
 'mintafejezet':'Mintafejezet: tartalmi áttekintés alatt. ',vázlat:'Vázlat. ',kész:''
}[ch.status]||'')+(ch.review==='nincs'?'Független szakpszichológusi lektorálás még nem történt.':ch.review==='belső'?'Belső lektorálás történt, szakpszichológusi még nem.':'Szakpszichológus lektorálta.')
export {words}
