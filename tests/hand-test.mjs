// 11.01 · Kézzel rajzolt hatás: determinisztikus, korlátos, az adatot nem változtató SVG-perturbáció (node, DOM nélkül).
import assert from 'node:assert/strict'
const store=new Map()
globalThis.localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}
const {figureHtml,parseFigure,FIG_TYPES}=await import('../src/ui/figures.mjs')
const {handOn,handSet,HAND_KEY,plot,radar}=await import('../src/ui/charts-pure.mjs')
const {handSvg,handPath,HAND_AMP}=await import('../src/ui/hand.mjs')
const handFig=(h,id,amp)=>handSvg(h,id,amp).replace(/^<figure/,'<figure data-hand="1"') // a böngészőben ugyanezt a DOM-lépés végzi
const nums=s=>(s.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number)
const stripAttrs=h=>h.replace(/ data-hand="1"/g,'').replace(/\s(d|points|cx|cy|r)="[^"]*"/g,'')
const base=['cím: Teszt','leírás: Leírás']
const cases={
 flow:[...base,'lépés: A | a','lépés: B | b','lépés: C'],
 cycle:[...base,'lépés: A | a','lépés: B | b','lépés: C | c','kiemelés: 2'],
 matrix:[...base,'x: X','y: Y','negyed: a | 1','negyed: b | 2','negyed: c | 3','negyed: d | 4'],
 bands:[...base,'min: 0','max: 48','sáv: 9 | Alacsony','sáv: 28 | Közepes','sáv: 48 | Magas'],
 bars:[...base,'oszlop: Egy | 12 | 35','oszlop: Kettő | 20 | 25'],
 wheel:[...base,'szelet: A','szelet: B','szelet: C','szelet: D'],
 venn:[...base,'halmaz: A | a','halmaz: B | b','metszet: Közös | c'],
 body:[...base,'zóna: mellkas | Mellkas | szorítás','zóna: has | Has | feszülés'],
 template:[...base,'mező: Helyzet | Mi történt?']
}
const fig=t=>parseFigure(t,cases[t]).block
// 1) alapállapot: kikapcsolva a kimenet nem tartalmaz jelölést, és kétszer ugyanaz
assert.equal(handOn(),false,'alapból ki')
const off={};for(const t of FIG_TYPES){off[t]=figureHtml(fig(t));assert.ok(!/data-hand/.test(off[t]),t+': ki állapotban nincs jelölés')}
// 2) path: azonos seed → azonos kimenet; különböző seed → más; határok; csúcsok sorrendje
const rng=a=>()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const d='M12 14H428M10 20L60 20 60 70V90h-20z'
const p1=handPath(d,rng(7),1.6),p2=handPath(d,rng(7),1.6),p3=handPath(d,rng(8),1.6)
assert.equal(p1,p2,'azonos seed → azonos path');assert.notEqual(p1,p3,'más seed → más path')
assert.ok(handPath('M0 0C10 10 20 20 30 30',rng(1),1.6)==='M0 0C10 10 20 20 30 30','görbe (nem támogatott parancs) változatlan')
{const orig=[[12,14],[428,14],[10,20],[60,20],[60,70],[60,90],[40,90]]
 const got=nums(p1).reduce((a,v,i,arr)=>i%2?a:a.concat([[v,arr[i+1]]]),[])
 // minden eredeti csúcs szerepel a kimenetben, sorrendben, legfeljebb amp eltéréssel (a hosszú szakaszokba kerülő közbenső pontok kivételével)
 let gi=0;for(const [x,y] of orig){let hit=false;while(gi<got.length){const [a,b]=got[gi++];if(Math.abs(a-x)<=1.6&&Math.abs(b-y)<=1.6){hit=true;break}}assert.ok(hit,'csúcs megvan, sorrendben: '+x+','+y)}}
// 3) polyline/polygon: pontszám és sorrend változatlan, eltérés ≤ amp; kör: adatpont (class nélkül) érintetlen
const svg='<svg viewBox="0 0 100 100" role="img" aria-label="X"><polyline points="1,2 30,40 50,50.5"/><polygon points="5,5 10,5 10,10"/><circle cx="4" cy="5" r="4"/><text x="3" y="4">12</text></svg>'
const h1=handSvg(svg,'id-a',.8),h2=handSvg(svg,'id-a',.8),h3=handSvg(svg,'id-b',.8)
assert.equal(h1,h2);assert.notEqual(h1,h3)
const pts=(s,t)=>nums(s.match(new RegExp('<'+t+'\\b[^>]*? points="([^"]*)"'))[1])
for(const t of ['polyline','polygon']){const a=pts(svg,t),b=pts(h1,t);assert.equal(b.length,a.length,t+': pontszám');a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<=.8+1e-9,t+' határ'))}
assert.ok(h1.includes('<circle cx="4" cy="5" r="4"/>')&&h1.includes('<text x="3" y="4">12</text>'),'adatkör és szöveg érintetlen')
assert.ok(h1.includes('aria-label="X"'))
// 4) bekapcsolva: minden ábratípus – azonos, jelölt, a szöveg/aria/szerkezet ugyanaz, az SVG-koordináták korlátosak
handSet(true);assert.equal(store.get(HAND_KEY),'1');assert.equal(handOn(),true);handSet(false)
let changed=0
for(const t of FIG_TYPES){
 const on=handFig(off[t],t+'|Teszt');assert.equal(on,handFig(off[t],t+'|Teszt'),t+': determinisztikus')
 assert.ok(/^<figure data-hand="1" class="fig10/.test(on),t+': jelölt')
 assert.equal(stripAttrs(on),stripAttrs(off[t]).replace(/^<figure data-hand="1"/,'<figure'),t+': szöveg, aria és szerkezet változatlan')
 assert.equal((on.match(/<(?:circle|text|li|ol|ul|polyline|polygon)\b/g)||[]).length,(off[t].match(/<(?:circle|text|li|ol|ul|polyline|polygon)\b/g)||[]).length,t+': elemszám')
 if(on!==off[t].replace(/^<figure/,'<figure data-hand="1"'))changed++
 assert.ok(!/<script|\son\w+=/i.test(on))
 for(const m of on.matchAll(/\s(?:cx|cy|r|points|d)="([^"]*)"/g))assert.ok(nums(m[1]).every(Number.isFinite),t+': véges számok')
}
assert.equal(changed,4,'a négy SVG-s ábratípus (cycle, wheel, venn, body) átrajzolódik; a HTML-esek csak CSS-jelölést kapnak')
// ikon és nyílhegy érintetlen
const cyc=handFig(figureHtml({...fig('cycle'),icon:'kor'}),'x');assert.ok(cyc.includes('<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4h-4"/>')&&cyc.includes('<path d="M0 0L8 4 0 8z" fill="currentColor"/>'),'ikon és nyílhegy változatlan')
// 5) pontossági diagramok: idősor és radar – amplitúdó ≤ 0,8 (≤ 1,2 px), adatpontok és körök változatlanok
handSet(false)
const T=1.8e12,P=[{time:T,value:3},{time:T+1e9,value:4.5},{time:T+3e9,value:2}]
const pOff=plot(P,1,6);const pOn=handSvg(pOff,'plot|x',HAND_AMP.precise)
assert.equal(pOn,handSvg(pOff,'plot|x',HAND_AMP.precise));assert.notEqual(pOn,pOff)
{const a=pts(pOff,'polyline'),b=pts(pOn,'polyline');assert.equal(a.length,b.length);a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<=HAND_AMP.precise+1e-9))
 assert.equal((pOn.match(/<circle[^>]*>/g)||[]).join(),(pOff.match(/<circle[^>]*>/g)||[]).join(),'jelölő körök (adatpontok) ugyanott')
 assert.equal(pOn.match(/aria-label="[^"]*"/)[0],pOff.match(/aria-label="[^"]*"/)[0])
 assert.ok(HAND_AMP.precise*2<=1.2*2,'pontossági amplitúdó ≤ 1,2')}
const mk=(v)=>({time:T,d:Object.fromEntries(['O','C','E','A','N'].map((k,i)=>[k,['x',v[i],12,60]]))})
const cur=mk([30,40,20,50,35])
const rOff=radar(cur,null,true);const rOn=handSvg(rOff,'radar|bf',HAND_AMP.precise)
if(rOff){assert.ok(rOn!==rOff&&rOn.includes('data-hand'));assert.equal(rOn,handSvg(rOff,'radar|bf',HAND_AMP.precise));assert.equal((rOn.match(/<circle[^>]*>/g)||[]).join(),(rOff.match(/<circle[^>]*>/g)||[]).join())
 assert.equal(rOn.replace(/ data-hand="1"/,'').replace(/\s(d|points)="[^"]*"/g,''),rOff.replace(/\s(d|points)="[^"]*"/g,''),'a radar szövege és szerkezete ugyanaz')}
handSet(false);assert.equal(store.has(HAND_KEY),false,'kikapcsolva a kulcs törlődik')
assert.equal(plot(P,1,6),pOff,'a diagram és az ábra kimenete bekapcsolva is a régi (az átrajzolás a DOM-lépés dolga)')
handSet(true);assert.equal(plot(P,1,6),pOff);assert.equal(figureHtml(fig('cycle')),off.cycle);handSet(false)
console.log('OK: kézzel rajzolt hatás – determinisztikus, korlátos, adatot nem változtat ('+changed+' ábratípus rajzolódik át)')
