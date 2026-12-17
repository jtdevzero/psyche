// Olvasó (10.18): fülek, haladás, gyakorlatkártyák, útvonalak, szószedet, teljes szövegű keresés. Csak tiszta függvények, DOM nélkül.
import {concepts8} from '../../glossary8.mjs'
// --- fülek: a 15 szakasz három csoportba rendezve (a magyar szakaszcím alapján, így a fordított fejezetnél is ugyanaz) ---
export const TABS=[['u','Megértés'],['l','Életben'],['p','Gyakorlás']]
const LIFE=/életter|erősség|vakfolt|megkülönböztet|^esetek|kommunikáci|segítség|szakemberhez|környezet|mások|barát|kapcsolat|munka|társas|visszajelz|határ|pihenés|segítő foglalkozás|szégyen és|bocsánatkérés|kölcsönösség|mérleg|hogyan veszi|hogyan beszélj|hogyan kérj|mit tehetsz|hogyan használd|nemet mondás|jó elég|megbocsátás/i
// null = nem fülhöz tartozó záró rész (szakirodalom és korlátok): minden fülön látszik, ha a mélység engedi
export function sectionGroup(huHeading){
 const h=String(huHeading||'')
 if(/^Szakirodalom és korlátok/i.test(h))return null
 if(/^Gyakorlatok$/i.test(h))return 'p'
 return LIFE.test(h)?'l':'u'
}
// --- gyakorlatkártyák: a „Gyakorlatok” szakasz h3 blokkjai szerint ---
// A metaadat-sor ("*Cél:* … *Idő:* …") címkepárokra bontva; az időtartam helyét a magyar szövegből ismerjük fel, így a fordításnál ugyanaz a pár kerül elő.
export const pairs=t=>{const out=[],re=/\*([^*\n:]{2,30}):\*\s*([^*]*)/g;let m;while((m=re.exec(String(t??''))))out.push([m[1].trim(),m[2].trim().replace(/[.\s]+$/,'')]);return out}
const DUR=/idő|ideje|hossz|meddig|mennyi|ráfordít/i
export const durationIndex=huText=>pairs(huText).findIndex(([k])=>DUR.test(k))
// A szakasz blokkjait bevezetőre és kártyákra osztja. huBlocks a magyar fejezet azonos szakaszának blokkjai (az időtartam helyéhez).
export function splitExercises(blocks,huBlocks=blocks){
 const intro=[],cards=[]
 blocks.forEach((b,i)=>{
  if(b.k==='h3')cards.push({title:b.t,blocks:[],huBlocks:[]})
  else if(cards.length){const c=cards.at(-1);c.blocks.push(b);c.huBlocks.push(huBlocks[i])}
  else intro.push(b)
 })
 for(const c of cards){
  const metaAt=c.blocks.findIndex(b=>b.k==='p'&&/^\*[^*\n:]{2,30}:\*/.test(b.t))
  c.metaAt=metaAt
  c.duration=''
  if(metaAt>=0){
   const idx=durationIndex(c.huBlocks[metaAt]?.t)
   const p=pairs(c.blocks[metaAt].t)
   if(idx>=0&&p[idx])c.duration=p[idx][1]
  }
 }
 return {intro,cards}
}
// --- útvonalak: „hol kezdjem”, szerkesztői javaslat (nem kezelési ajánlás), fejezet-azonosítóval ---
export const PATHS=[
 ['szorongas','Szorongás és feszültség','Mit jelez a feszültség, és mi nyugtatja le a mindennapokban.',['gad7.total','bf.N','bfne.total','pss.H','maas.total']],
 ['kapcsolat','Kapcsolatok és kötődés','Hogyan közeledsz másokhoz, és mi történik, amikor távolság vagy konfliktus jön.',['ecr.anx','ecr.avd','ysq.ab','gott.repair','imago.n51']],
 ['munka','Munka és kiégés','Mi fogyasztja, és mi tölti a munkában.',['cbi.W','cbi.P','uwes.total','ips.total','grit.total']],
 ['alvas','Alvás és energia','Alvásminőség, nappali álmosság és a testi ritmus.',['sci.total','ess.total','meq.total','who5.total']],
 ['onbecsules','Önbecsülés és belső hang','Hogyan beszélsz magadhoz, és mit visz magával a belső kritikus.',['rses.total','scs.SK','scs.SJ','ysq.ds','obgy.total']],
 ['ertekek','Értékek és értelem','Mi számít neked, és mennyire él ez a mindennapokban.',['mlq.P','mlq.S','pvq.SD','bpns.AS','swls.total']]
]
// --- szószedet: a fejezet magyar szövegében előforduló tudástár-fogalmak (ragozás miatt tőalapú egyezés) ---
export const fold=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()
const stem=w=>w.length<=5?w:w.slice(0,w.length-2)
export const plainText=ch=>ch.sections.map(s=>s.h+'\n'+s.blocks.map(b=>b.k==='ul'||b.k==='ol'?b.items.join('\n'):b.k==='q'?b.lines.join('\n'):b.k==='fig'?b.title:b.t).join('\n')).join('\n')
export function glossaryFor(huChapter,max=8){
 const text=' '+fold(plainText(huChapter)).replace(/[^a-z0-9]+/g,' ')+' ',found=[]
 concepts8.forEach(([src,title],i)=>{
  const toks=fold(title).split(/[^a-z0-9]+/).filter(Boolean)
  if(!toks.length)return
  // a kifejezés szavai egymás után; csak az utolsó szó ragozódhat, ezért annak a tövét keressük, korlátos toldalékkal
  const last=toks.at(-1),st=stem(last),esc=x=>x.replace(/[^a-z0-9 ]/g,'')
  const re=new RegExp(' '+esc([...toks.slice(0,-1),st].join(' '))+'[a-z]{0,'+(st===last?3:6)+'} ','g')
  const n=(text.match(re)||[]).length
  if(n>=(toks.length>1?1:2))found.push({i,title,n})
 })
 return found.sort((a,b)=>b.n-a.n||a.i-b.i).slice(0,max)
}
// --- teljes szövegű keresés: szakaszonként, ékezet- és kisbetű-független ---
export function buildIndex(chapters){
 const rows=[]
 for(const [slug,ch] of Object.entries(chapters))ch.sections.forEach((s,i)=>{
  const text=s.blocks.map(b=>b.k==='ul'||b.k==='ol'?b.items.join(' ')+' ':b.k==='q'?b.lines.join(' ')+' ':b.k==='fig'?'':(b.t||'')+' ').join('').replace(/\*/g,'')
  rows.push({slug,i,h:s.h,text,norm:fold(text)})
 })
 return rows
}
export const queryWords=q=>fold(q).split(/\s+/).filter(w=>w.length>=2)
// Minden keresőszónak elő kell fordulnia ugyanabban a szakaszban. Fejezetenként a legjobb szakasz, találatszám szerint rendezve.
export function searchIndex(index,q,limit=30){
 const ws=queryWords(q);if(!ws.length)return []
 const best=new Map()
 for(const r of index){
  let score=0;for(const w of ws){const at=r.norm.indexOf(w);if(at<0){score=0;break}score+=1+(r.norm.split(w).length-1)}
  if(!score)continue
  const prev=best.get(r.slug)
  if(!prev||score>prev.score)best.set(r.slug,{slug:r.slug,i:r.i,h:r.h,score,total:(prev?.total||0)+score,at:r.norm.indexOf(ws[0]),text:r.text})
  else prev.total+=score
 }
 return [...best.values()].sort((a,b)=>b.total-a.total||a.slug.localeCompare(b.slug)).slice(0,limit)
}
// Rövid részlet a találat körül: [előtte, találat, utána] — a hívó escape-eli és emeli ki.
export function snippet(text,at,len,span=70){
 const from=Math.max(0,at-span),to=Math.min(text.length,at+len+span)
 return [(from>0?'… ':'')+text.slice(from,at),text.slice(at,at+len),text.slice(at+len,to)+(to<text.length?' …':'')]
}
