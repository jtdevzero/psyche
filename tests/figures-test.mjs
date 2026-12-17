// 10.73 · fejezetábrák: minden típus kirajzolódik, a szöveg escape-elve, a hibás bemenet hibát ad, krízisszakaszban és PHQ-9 fejezetben nincs ábra.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {figureHtml,parseFigure,FIG_TYPES,FIG_ICONS} from '../src/ui/figures.mjs'
const mk=(type,lines)=>{const r=parseFigure(type,lines);assert.deepEqual(r.errors,[],type+': '+r.errors.join(';'));return r.block}
const base=['cím: Teszt','leírás: Leírás']
const cases={
 flow:[...base,'lépés: A | a','lépés: B | b','lépés: C'],
 cycle:[...base,'lépés: A | a','lépés: B | b','lépés: C | c','kiemelés: 2'],
 matrix:[...base,'x: X','y: Y','negyed: a | 1','negyed: b | 2','negyed: c | 3','negyed: d | 4','kiemelés: 3'],
 bands:[...base,'min: 0','max: 48','sáv: 9 | Alacsony','sáv: 28 | Közepes','sáv: 48 | Magas'],
 bars:[...base,'oszlop: Egy | 12 | 35','oszlop: Kettő | 20 | 25'],
 wheel:[...base,'szelet: A','szelet: B','szelet: C','szelet: D','kiemelés: 1,2'],
 venn:[...base,'halmaz: A | a','halmaz: B | b','metszet: Közös | c'],
 body:[...base,'zóna: mellkas | Mellkas | szorítás','zóna: has | Has | feszülés','kiemelés: 1'],
 template:[...base,'mező: Helyzet | Mi történt?','mező: Érzés | Mit éreztél?']
}
for(const t of FIG_TYPES){
 const h=figureHtml(mk(t,cases[t]))
 assert.match(h,new RegExp('^<figure class="fig10 figt-'+t),t)
 assert.match(h,/role="group" aria-label="Teszt"/,t+': név')
 assert.ok(h.includes('Leírás'),t+': leírás látszik')
 assert.ok(!/<script|onerror|javascript:|\son\w+=/i.test(h),t+': nincs inline eseménykezelő (CSP)')
}
// escape: az ábra szövege soha nem lehet HTML
for(const t of FIG_TYPES){
 const evil=cases[t].map(l=>t==='body'&&l.startsWith('zóna:')?l.replace(/\|\s*/,'| <img src=x onerror=alert(1)>"\'' ):l.replace(/(:\s*)/,'$1<img src=x onerror=alert(1)>"\''))
 const h=figureHtml(mk(t,evil))
 assert.ok(!/<img/i.test(h)&&!/onerror=alert/.test(h.replace(/&lt;img[^&]*&gt;/g,'')),t+': escape')
}
// hibák
const bad=(type,lines,rx)=>assert.ok(parseFigure(type,lines).errors.some(e=>rx.test(e)),type+' '+rx)
bad('nincsilyen',base,/ismeretlen ábratípus/)
bad('flow',['leírás: x','lépés: a','lépés: b'],/kell cím/)
bad('flow',[...base,'lépés: a'],/tételeinek száma/)
bad('matrix',[...base,'negyed: a','negyed: b','negyed: c','negyed: d'],/x és y/)
bad('bands',[...base,'sáv: 5 | a','sáv: 9 | b'],/max kell/)
bad('flow',[...base,'lépés: a','lépés: b','ikon: nincs'],/ismeretlen ábra-ikon/)
bad('flow',[...base,'lépés: a','lépés: b','furcsa: x'],/ismeretlen ábrakulcs/)
bad('venn',[...base,'halmaz: a','metszet: b'],/2–3 halmaz/)
bad('venn',[...base,'halmaz: a','halmaz: b','metszet: c','metszet: d'],/legfeljebb egy metszet/)
bad('body',[...base,'zóna: farok | x','zóna: has | y'],/ismeretlen testzóna/)
bad('template',base,/tételeinek száma/)
assert.match(figureHtml(mk('template',cases.template)),/data-tpl-save/,'a sablon mentőgombot ad')
assert.match(figureHtml(mk('venn',cases.venn)),/<circle class="fig-vc/,'venn körök')
assert.match(figureHtml(mk('body',cases.body)),/class="fig-sil"/,'test alakja')
// saját ikonok: érvényes SVG-részletek, emoji nincs
for(const [k,v] of Object.entries(FIG_ICONS)){assert.ok(/^<(path|circle|rect)/.test(v),k);assert.ok(!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(v),k+': emoji')}
// a bands szélessége a határokból jön
const b=figureHtml(mk('bands',cases.bands.map(l=>l==='sáv: 28 | Közepes'?'sáv: 28 | Közepes | 10–27':l)));assert.match(b,/flex:18\.75 1 0/);assert.match(b,/10–27/);assert.ok(!/<span>0–9/.test(b),'a határból nem írunk ki tartományt')
// tartalom: az ábra helye
const root=new URL('../content/scales/',import.meta.url).pathname
let figs=0
for(const inst of readdirSync(root))for(const f of readdirSync(join(root,inst)).filter(x=>x.endsWith('.md'))){
 const slug=inst+'.'+f.slice(0,-3),t=readFileSync(join(root,inst,f),'utf8')
 const secs=t.split(/^## /m).slice(1)
 for(const s of secs){
  if(!/^~~~ábra/m.test(s))continue
  figs+=(s.match(/^~~~ábra/gm)||[]).length
  assert.ok(!/116-123|\b112\b/.test(s),slug+': ábra a segítségkérő/krízis szakaszban: '+s.split('\n')[0])
  assert.ok(!/^Mikor érdemes segítséget kérni/.test(s),slug+': ábra a segítségkérő szakaszban')
  // a Gyakorlatok szakaszban csak kitölthető sablon lehet (a magyarázó ábrák nem)
  if(/^Gyakorlatok/.test(s))assert.ok((s.match(/^~~~ábra (\w+)/gm)||[]).every(x=>/ template$/.test(x)),slug+': a Gyakorlatok szakaszban csak template ábra lehet')
  // a testalak és a sablon nem kerül szexuális, krízis- vagy kényes fejezetbe
  if(/^(iief|sdi|saq|des|phq9|audit|bpns|asrs)\./.test(slug))assert.ok(!/^~~~ábra (body|template)/m.test(s),slug+': kényes fejezetben nincs testalak vagy sablon')
 }
 if(/^(phq9|des|audit)\./.test(slug))assert.ok(!/^~~~ábra/m.test(t),slug+': a krízis-érzékeny fejezetben nincs ábra')
}
console.log('OK: fejezetábrák –',FIG_TYPES.length,'típus, escape, hibák, tartalmi szabályok;',figs,'ábra a magyar fejezetekben')
