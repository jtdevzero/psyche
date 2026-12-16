// Olvasó (10.18): fülek, gyakorlatkártyák, haladás, útvonalak, szószedet, keresés. DOM nélküli tiszta függvények, mind a 248 fejezeten.
import assert from 'node:assert/strict'
import {chapterIndex} from '../src/generated/chapters.mjs'
const chapters={};for(const f of [...new Set(Object.values(chapterIndex).map(c=>c.instrument))])Object.assign(chapters,(await import('../src/generated/ch-'+f+'.mjs')).default)
import {TABS,sectionGroup,splitExercises,pairs,PATHS,glossaryFor,buildIndex,searchIndex,snippet,queryWords,fold} from '../src/features/reader.mjs'
import {readProgress,setProgress,progressSummary,parseProgress,fmtProgress,progressKey,PROGRESS_RE} from '../src/core/progress.mjs'
import {renderSections,exerciseCount,layerLegend,inlineMd,getChapter,loadChapter} from '../src/features/chapter.mjs'
import {LAYERS} from '../src/core/text.mjs'
const slugs=Object.keys(chapters)
await Promise.all(slugs.map(loadChapter))
// 1. fülek: minden szakasz egy csoportba esik, mindhárom fül minden fejezetben nem üres, a gyakorlatok a Gyakorlás fülön vannak
let exercises=0,withDur=0
for(const slug of slugs){
 const ch=chapters[slug],g={u:0,l:0,p:0,n:0}
 for(const s of ch.sections)g[sectionGroup(s.h)??'n']++
 for(const [k] of TABS)assert.ok(g[k]>0,slug+': üres fül '+k)
 assert.equal(g.p,1,slug+': egy Gyakorlatok szakasz');assert.ok(g.n<=1,slug+': legfeljebb egy fülön kívüli szakasz')
 const html=renderSections({...ch,id:slug})
 assert.equal((html.match(/<section class="md10"/g)||[]).length,ch.sections.length)
 assert.equal((html.match(/data-read10="/g)||[]).length,ch.sections.length,slug+': minden szakaszhoz van „Elolvastam” gomb')
 const g2=ch.sections.find(s=>s.h==='Gyakorlatok'),{cards}=splitExercises(g2.blocks)
 assert.equal(cards.length,exerciseCount(ch),slug+': gyakorlatszám');assert.ok(cards.length>=3,slug+': legalább 3 gyakorlat')
 assert.equal((html.match(/data-ex10="/g)||[]).length,cards.length)
 exercises+=cards.length;withDur+=cards.filter(c=>c.duration).length
 assert.ok(!/<script|onerror=/i.test(html),slug+': nincs beágyazott HTML')
}
assert.ok(withDur/exercises>0.98,'az időtartam a gyakorlatok >98%-ánál felismerhető: '+withDur+'/'+exercises)
// 2. escape: a felhasználói/generált szöveg nem lehet HTML
assert.equal(inlineMd('<img src=x onerror=1> **a**'),'&lt;img src=x onerror=1&gt; <strong>a</strong>')
const evil={id:'x.y',sections:[{h:'<b>H</b>',level:'r',blocks:[{k:'p',t:'<script>1</script>',layer:'példa'},{k:'q',lines:['<i>a</i>','b']}],words:1},{h:'Gyakorlatok',level:'x',blocks:[{k:'h3',t:'<u>1</u>'},{k:'p',t:'*Cél:* x. *Idő:* <b>5 perc</b>'}],words:1}]}
{const h=renderSections(evil);assert.ok(!/<script|<i>|<u>|<b>H/.test(h),'escape-elés');assert.ok(h.includes('&lt;b&gt;5 perc&lt;/b&gt;')&&h.includes('&lt;u&gt;1&lt;/u&gt;'))}
assert.match(renderSections(evil),/bub10 bub10-a/);assert.match(renderSections(evil),/bub10 bub10-b/)
// 3. rétegjelvények: mind az öt réteg szöveggel és alakkal szerepel a magyarázó listában
const legend=layerLegend();for(const v of Object.values(LAYERS))assert.ok(legend.includes(v),'jelmagyarázat: '+v)
assert.equal((legend.match(/ly10-ic/g)||[]).length,5)
// 4. haladás
const log={}
setProgress(log,'ysq.ed','s',3,true,100);setProgress(log,'ysq.ed','s',0,true,110);setProgress(log,'ysq.ed','e',2,true,120)
assert.equal(log['read-ysq.ed'].text,'s:0,3;e:2');assert.equal(log['read-ysq.ed'].time,120);assert.deepEqual(log['read-ysq.ed'].values,[])
assert.ok(PROGRESS_RE.test(log['read-ysq.ed'].text))
assert.deepEqual([...readProgress(log,'ysq.ed').s],[0,3])
setProgress(log,'bf.N','s',1,true,50);assert.equal(progressSummary(log).last,'ysq.ed');assert.equal(progressSummary(log).count,2)
setProgress(log,'bf.N','s',1,false);assert.ok(!('read-bf.N' in log),'üres haladásnál a kulcs törlődik')
assert.deepEqual(parseProgress('hibás').s.size,0);assert.equal(fmtProgress(parseProgress('s:5,1;e:')),'s:1,5;e:');assert.equal(progressKey('a.b'),'read-a.b')
// 5. útvonalak: valódi fejezetek, 3–5 tétel, nincs ismétlés
assert.equal(PATHS.length,6)
for(const [id,title,blurb,list] of PATHS){assert.ok(list.length>=3&&list.length<=5,id);assert.equal(new Set(list).size,list.length);for(const s of list)assert.ok(chapters[s],id+': '+s)}
// 6. szószedet: kis, értelmes lista
let max=0;for(const s of slugs.slice(0,60)){const g=glossaryFor(chapters[s]);max=Math.max(max,g.length);assert.ok(g.length<=8)}
assert.ok(glossaryFor(chapters['ysq.ed']).length>=1)
// 7. keresés: ékezet- és kisbetű-független, minden szó ugyanabban a szakaszban, snippet a találat körül
const index=buildIndex(Object.fromEntries(slugs.map(s=>[s,getChapter(s)])))
assert.ok(index.length>=slugs.length*10)
const hits=searchIndex(index,'RÁGÓDÁS',50),hits2=searchIndex(index,'ragodas',50)
assert.deepEqual(hits.map(h=>h.slug),hits2.map(h=>h.slug));assert.ok(hits.length>5)
assert.deepEqual(searchIndex(index,'a',5),[]);assert.deepEqual(searchIndex(index,'qzxwv',5),[])
const h=hits[0],[pre,hit,post]=snippet(h.text,h.at,queryWords('rágódás')[0].length)
assert.equal(fold(hit),'ragodas'.slice(0,hit.length));assert.ok(pre.length<=80&&post.length<=80)
assert.ok(searchIndex(index,'depriváció gondoskodás',10).every(r=>fold(r.text).includes('deprivacio')&&fold(r.text).includes('gondoskodas')))
console.log('OK reader: '+slugs.length+' fejezet, '+exercises+' gyakorlat ('+withDur+' időtartammal), '+PATHS.length+' útvonal, '+index.length+' kereshető szakasz')
