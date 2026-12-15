import assert from 'node:assert/strict'
import {YSQ_DOMAINS,ysqBoard,radarBoard,attachmentBoard,resultBoard,highlights,trendPanels} from '../src/ui/result-board.mjs'
// A tartománytérkép megegyezik a YSQ-fejezetek metaadatával.
const src=(await import('node:fs/promises')).readFile
const text=await src(new URL('../readings-ysq.mjs',import.meta.url),'utf8')
const metaJson=JSON.parse(text.match(/const meta=(\{.*\})\n/)[1])
const roman={I:'I',II:'II',III:'III',IV:'IV',V:'V'}
for(const [dom,,keys] of YSQ_DOMAINS)for(const k of keys)assert.equal(metaJson[k].domain,roman[dom],k)
assert.equal(YSQ_DOMAINS.flatMap(x=>x[2]).length,Object.keys(metaJson).length)
// Escape: a címke nem kerülhet kódként az oldalra.
const evil='<img src=x onerror=alert(1)>'
const d={};for(const [i,k] of ['ed','fa','et','sb'].entries())d[k]=[evil+i,2+i/2,1,6]
const html=ysqBoard({id:'ysq',d},null)
assert.ok(!html.includes('<img'),'ysq escape')
assert.ok(html.includes('&lt;img'))
const five={};for(const k of ['A','B','C','D','E'])five[k]=[evil+k,20,12,60]
const radar=radarBoard({id:'bf',d:five},null)
assert.ok(!radar.includes('<img')&&radar.includes('<table class="sr">'),'radar escape és szöveges alternatíva')
// Régi mérés csak azonos skálán jelenik meg.
const other={d:{...Object.fromEntries(Object.entries(five).map(([k,v])=>[k,[v[0],30,12,100]]))}}
assert.ok(!radarBoard({id:'bf',d:five},other).includes('stroke-dasharray'),'eltérő skálán nincs összevetés')
assert.ok(radarBoard({id:'bf',d:five},{d:five}).includes('stroke-dasharray'))
assert.ok(attachmentBoard({id:'kotodes',d:{anx:['Szorongás',56,0,100],avo:['Elkerülés',24,0,100]}},null).includes('helyi megállapodás'))
assert.equal(resultBoard({id:'x',d:{}},null),'')
// Kiemelések: legalább négy skála kell, a sorrend a skálán belüli helyet követi, az escape érvényes.
const hl=highlights({id:'bf',d:five});assert.ok(hl.includes('hi10')&&hl.includes('lo10')&&!hl.includes('<img'))
assert.equal(highlights({id:'x',d:{a:['A',1,0,10],b:['B',2,0,10]}}),'')
// Idősor: eltérő tartományú vagy pontozású mérés nem kerül ugyanarra a panelre.
const row=(time,v,min=0,max=10,rev=1)=>({time,revision:rev,d:{a:['<b>A</b>',v,min,max]}})
assert.equal(trendPanels([row(1,3)]),'')
assert.ok(trendPanels([row(1,3),row(2,5)]).includes('&lt;b&gt;A'))
assert.equal(trendPanels([row(1,3,0,10),row(2,5,0,100)]),'','eltérő tartomány')
assert.equal(trendPanels([row(1,3,0,10,1),row(2,5,0,10,2)]),'','eltérő pontozási verzió')
console.log('OK: eredménytábla')
