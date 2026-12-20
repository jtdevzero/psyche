// Közös adatok a böngészős tesztekhez: a régi és jelenlegi hash-útvonalak listája, és fiktív minta-profil.
// Az útvonal-lista teljességét a browser-routes-test ellenőrzi az app.mjs route() függvényéből.
export const T0=1765000000000
// [hash, a nézet jellemző eleme] – az elem az üres és a feltöltött profilnál is megjelenik, ahol null, ott csak a nem üres tartalmat várjuk
export const routes=[
 ['today','.welcome'],['center',null],['home',null],['library',null],['info/ysq',null],['test/who5',null],['review/who5',null],['preview/who5',null],
 ['portrait',null],['profile/ysq',null],['overview/0',null],['compare',null],['history',null],['map/0',null],
 ['model',null],['network/1','#graph7'],['lab7',null],['pairs7',null],['book7',null],['themes','.swatch7'],
 ['patterns',null],['books',null],['paths',null],['partners',null],['training',null],['focus',null],
 ['summary6',null],['demo6',null],['plan6',null],['reflect6',null],['journal6',null],
 ['lexicon',null],['work8/ysq/ei',null],['concept8',null],['sources8',null],
 ['library10',null],['studio9',null],['lesson9/0',null],['chapter9/ysq/ei','#md10'],['chapter9/ysq/ei/deep','#md10'],['chapter9/ysq/ei/quick','#md10'],['chapter9/ysq/ei/practice','#md10'],['chapter9/ysq/ei/life','#md10'],['chapter9/ysq/ei/deep/s3','#md10'],['insight9',null],['plan9',null],
 ['read/ysq',null],['read/ysq/ei',null],['more',null],['growth',null],['quality',null],['exercise/0',null],['timeline',null],['periods',null],['route','.rt66'],['duo',null],['day',null],['wheel',null],
 ['practice/ysq',null],['month/who5',null],['program/who5',null],['reports',null],['sheet','.sheet11'],['notes',null],['settings','#inspect'],['therapist',null],['thtask',null],
 ['start','.start10s'],['why','.why10s'],['why/3','.why10s'],['card',null],['series',null],['checkin','#ciForm'],['reminders','[data-pref]'],['capsule','.cap11'],['audit','.audit10-table'],['intro','#intro40'],['progress','#progress40'],['search','#q40'],['search/alvas','#q40'],
 ['nincs-ilyen-nezet','.state10[data-state="noView"]'],['result/123','.state10[data-state="noResult"]']
]
// csak feltöltött profilnál értelmes nézetek
export const dataRoutes=[['result/'+T0,'.ysqboard10'],['overview/0/ysq',null],['compare/ysq',null]]
// Fiktív profil: a beállításokban visszatöltve minden eredménynézet kap adatot.
const ysq={};for(const [i,k] of ['ed','ab','ma','si','ds','su','fa','di','vh','em','et','is','sb','ss','as','ei','us','np','pu'].entries())ysq[k]=['Skála '+k,1.5+(i%5)*.8,1,6]
const bf=Object.fromEntries(['O','C','E','A','N'].map((k,i)=>[k,['Vonás '+k,20+i*6,12,60]]))
export const seedFile={version:1,drafts:{ysq:{a:Object.fromEntries(Array.from({length:110},(_,i)=>[String(i+1),(i*7)%6])),pos:110}},history:[
 {id:'ysq',time:T0,d:ysq,h:'Fiktív',safety:false},
 {id:'ysq',time:T0-1e9,d:Object.fromEntries(Object.entries(ysq).map(([k,v])=>[k,[v[0],Math.max(1,v[1]-.6),1,6]])),h:'Fiktív korábbi',safety:false,revision:1},
 {id:'bf',time:T0+1e5,d:bf,h:'Fiktív',safety:false},
 {id:'kotodes',time:T0+2e5,d:{anx:['Szorongás',56,0,100],avo:['Elkerülés',24,0,100]},h:'Fiktív',safety:false}
],notes:[],goals:[],favorites:[],studio:{books:[],steps:[],focus:[],ladder:[]}}
export async function seed(page,url){
 await page.goto(url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(seedFile))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
}
