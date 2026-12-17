// Markdown-fejezetek megjelenítése (a src/generated/chapters.mjs adataiból). Tiszta függvények, mind escape-elve.
import {chapterIndex} from '../generated/chapters.mjs'
import {sources8,sourcesCheckedOn} from '../core/sources.mjs'
import {LAYERS,words,readMinutes} from '../core/text.mjs'
import {sectionGroup,splitExercises} from './reader.mjs'
import {figureHtml} from '../ui/figures.mjs'
// A fejezetek szövege kérdőívenként külön modulban van (src/generated/ch-<kérdőív>.mjs), és csak megnyitáskor töltődik be.
// A jegyzék (chapterIndex) könnyű, ebből tudjuk, hogy van-e fejezet. A szöveghez előbb `await loadChapter(slug)` kell.
// Az önálló PSYCHE.html a magyar szövegeket előre beregisztrálja a chapterPacks-be, ott nincs dinamikus import.
export const chapterPacks=new Map()
const chapterLoaders=new Map()
export const hasChapter=slug=>Object.hasOwn(chapterIndex,slug)
export const chapterMeta=slug=>hasChapter(slug)?chapterIndex[slug]:null
export const chapterSlugs=()=>Object.keys(chapterIndex)
// a magyar eredeti szöveg (a szószedet és a keresés ebből dolgozik); csak betöltött csomagból
export const huChapter=slug=>hasChapter(slug)?chapterPacks.get(chapterIndex[slug].instrument)?.[slug]||null:null
// Fordítások: az en/de fejezetek a magyar szerkezetre kerülnek (cím és szakaszok cserélődnek, forrás, szint, kapcsolatok maradnak).
let chapterLang='hu';const chapterTr=new Map(),chapterMerged=new Map()
export async function setChapterLang(lang){
  chapterLang=lang==='en'||lang==='de'?lang:'hu';chapterTr.clear();chapterMerged.clear()
  return 0
}
async function loadPack(key,path){
  if(chapterPacks.has(key))return chapterPacks.get(key)
  if(!chapterLoaders.has(key))chapterLoaders.set(key,import(path).then(m=>{chapterPacks.set(key,m.default);return m.default}).finally(()=>chapterLoaders.delete(key)))
  return chapterLoaders.get(key)
}
// Betölti a fejezet magyar szövegét (és a kiválasztott nyelv fordítását, ha van). Hiányzó fordításnál a magyar szöveg marad.
export async function loadChapter(slug){
  if(!hasChapter(slug))return null
  const inst=chapterIndex[slug].instrument
  await loadPack(inst,'../generated/ch-'+inst+'.mjs')
  if(chapterLang!=='hu'&&globalThis.location?.protocol!=='file:'&&!chapterTr.has(inst)){
    try{const pack=await loadPack(chapterLang+'-'+inst,'../generated/ch-'+chapterLang+'-'+inst+'.mjs');chapterTr.set(inst,pack)}catch{chapterTr.set(inst,{})}
  }
  return getChapter(slug)
}
export const isChapterLoaded=slug=>hasChapter(slug)&&chapterPacks.has(chapterIndex[slug].instrument)&&(chapterLang==='hu'||globalThis.location?.protocol==='file:'||chapterTr.has(chapterIndex[slug].instrument))
export const chapterTranslated=slug=>hasChapter(slug)&&Object.hasOwn(chapterTr.get(chapterIndex[slug].instrument)||{},slug)
export const getChapter=slug=>{
  if(!hasChapter(slug))return null
  const hu=chapterPacks.get(chapterIndex[slug].instrument)?.[slug]
  if(!hu)return null
  const t=chapterTr.get(chapterIndex[slug].instrument)?.[slug]
  if(!t)return hu
  if(!chapterMerged.has(slug))chapterMerged.set(slug,{...hu,title:t.title,sections:hu.sections.map((s,i)=>({...s,h:t.sections[i].h,hu:s.h,hb:s.blocks,blocks:t.sections[i].blocks}))})
  return chapterMerged.get(slug)
}
const escMd=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// escape után: **félkövér**, *dőlt*. Más jelölés nem értelmezett, HTML nem kerülhet be.
export const inlineMd=t=>escMd(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
// szintek: 0 = Röviden ({r}), 1 = Részletesen ({r}+{d}), 2 = Mélyebben (minden)
export const visibleAt=(section,level)=>level>=2||(level===1&&section.level!=='x')||(level===0&&section.level==='r')
export const levelWords=(ch,level)=>ch.sections.filter(s=>visibleAt(s,level)).reduce((n,s)=>n+s.words,0)
export const levelMinutes=(ch,level)=>readMinutes(levelWords(ch,level))
// Rétegjelvény: szöveg + alak (nem csak szín). Az alak a CSS-ben is eltérő szegélyt kap.
const LAYER_ICON={kutatás:'◆',modell:'▲',magyarázat:'●',példa:'■',kérdés:'?'}
export const LAYER_HELP={
 kutatás:'Publikált vizsgálat vagy összefoglaló alapján. A forrás a fejezet végén szerepel. Egy vizsgálat csoportszintű eredménye nem mond el semmit biztosan rólad.',
 modell:'Egy szakmai elmélet leírása. Hasznos gondolkodási keret, de nem mért tény.',
 magyarázat:'Egy lehetséges értelmezés. Más magyarázat is elképzelhető, és a te élethelyzetedre nem biztos, hogy igaz.',
 példa:'Kitalált, szerkesztett helyzet a szemléltetéshez. Nem valódi eset és nem diagnózis.',
 kérdés:'Neked szól, nem kell leírnod. Nincs jó vagy rossz válasz.'
}
export function layerLegend(){
 return '<details class="sheet9 legend10"><summary>Mit jelentenek a jelölések?</summary><dl>'+Object.keys(LAYERS).map(k=>'<dt><span class="layer10" data-layer="'+escMd(k)+'"><span class="ly10-ic" aria-hidden="true">'+LAYER_ICON[k]+'</span>'+escMd(LAYERS[k])+'</span></dt><dd>'+escMd(LAYER_HELP[k])+'</dd>').join('')+'</dl></details>'
}
function blockMd(b){
 if(b.k==='h3')return '<h3>'+inlineMd(b.t)+'</h3>'
 if(b.k==='ul')return '<ul>'+b.items.map(i=>'<li>'+inlineMd(i)+'</li>').join('')+'</ul>'
 if(b.k==='ol')return '<ol>'+b.items.map(i=>'<li>'+inlineMd(i)+'</li>').join('')+'</ol>'
 // párbeszéd: váltakozó oldalú buborékok (a sorok sorrendje az elhangzás sorrendje)
 if(b.k==='fig')return figureHtml(b)
 if(b.k==='q')return '<blockquote class="dlg10">'+b.lines.map((l,i)=>'<p class="bub10 bub10-'+(i%2?'b':'a')+'">'+inlineMd(l)+'</p>').join('')+'</blockquote>'
 const label=b.layer&&LAYERS[b.layer]?'<small class="layer10" data-layer="'+escMd(b.layer)+'"><span class="ly10-ic" aria-hidden="true">'+(LAYER_ICON[b.layer]||'')+'</span>'+escMd(LAYERS[b.layer])+'</small>':''
 return '<p'+(b.layer?' class="lay10" data-layer="'+escMd(b.layer)+'"':'')+'>'+label+inlineMd(b.t)+'</p>'
}
const readBtn=i=>'<div class="rd10row"><button type="button" class="rd10" data-read10="'+i+'" aria-pressed="false"><span class="ck10" aria-hidden="true"></span>Elolvastam</button></div>'
const SAFE=/^\*(vigyázz|biztonsági megjegyzés)/i
// A Gyakorlatok szakasz: bevezető + pipálható kártyák (cím, időtartam, cél, biztonsági megjegyzés). A sorszám a fejezeten belüli gyakorlatsorszám.
function exercisesMd(s){
 const {intro,cards}=splitExercises(s.blocks,s.hb||s.blocks)
 return intro.map(blockMd).join('')+'<div class="exs10">'+cards.map((c,n)=>{
  const body=c.blocks.map((b,j)=>{
   const html=blockMd(b),hu=c.huBlocks[j]?.t||b.t||''
   if(b.k==='p'&&SAFE.test(hu))return html.replace('<p','<p class="exsafe10"')
   if(j===c.metaAt)return html.replace('<p','<p class="exmeta10"')
   return html
  }).join('')
  return '<article class="ex10" data-ex10-card="'+n+'"><div class="exh10"><h3>'+inlineMd(c.title)+'</h3>'+(c.duration?'<span class="exdur10"><span aria-hidden="true">⏱</span> <span>Időtartam:</span> <b>'+escMd(c.duration)+'</b></span>':'')+'</div>'+body+'<button type="button" class="ex10-done" data-ex10="'+n+'" aria-pressed="false"><span class="ck10" aria-hidden="true"></span>Kipróbáltam</button></article>'
 }).join('')+'</div>'
}
export const sectionId=(slug,i)=>'md10-'+slug.replace('.','-')+'-'+i
export const exerciseCount=ch=>{const g=ch.sections.find(s=>sectionGroup(s.hu??s.h)==='p');return g?g.blocks.filter(b=>b.k==='h3').length:0}
export function renderSections(ch){
 return ch.sections.map((s,i)=>{
  const g=sectionGroup(s.hu??s.h)
  return '<section class="md10" id="'+sectionId(ch.id,i)+'" data-level="'+escMd(s.level)+'" data-i="'+i+'"'+(g?' data-group="'+g+'"':'')+'><h2 tabindex="-1">'+escMd(s.h)+'</h2>'+(g==='p'?exercisesMd(s):s.blocks.map(blockMd).join(''))+readBtn(i)+'</section>'
 }).join('')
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
