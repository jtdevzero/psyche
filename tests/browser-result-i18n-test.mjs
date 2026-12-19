// Eredményoldalak angolul és németül: PHQ-9, GAD-7, YSQ és Big Five eredmény-, előnézet- és profiloldalán nincs magyar maradék.
// A fiktív válaszkészletek ugyanazok, mint a tools/i18n-harvest-results.mjs-ben; új, fordítatlan magyar szöveg itt hibát jelez.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {startServer,launch,buildData,importFile,emptyFile,grab,makeLeftover,PATTERNS} from '../tools/i18n-results-lib.mjs'
const J=p=>JSON.parse(readFileSync(new URL('../content/i18n/'+p,import.meta.url),'utf8'))
const MAIN=['phq9','gad7','ysq','bf']
// minden kérdőív, amelynek eredményszövege az auditfájl szerint teljesen le van fordítva (a fő négy az összes mintával, a többi néggyel)
const keys=Object.keys(J('hu/results.json')),audit=J('../../audit/i18n-results.json')
const complete=l=>{const d=J(l+'/results.json');return Object.keys(audit.tests).filter(id=>id!=='-'&&audit.tests[id].every(i=>d[keys[i]]))}
const {server,url}=await startServer()
const browser=await launch()
try{
 // összehasonlítás: magyarul a szövegek magyarok maradnak
 {const ctx=await browser.newContext();const page=await ctx.newPage();await page.addInitScript(()=>localStorage.setItem('psyche-lang','hu'))
  await page.goto(url+'#settings');await page.waitForSelector('#inspect')
  const data=await page.evaluate(buildData,{patterns:[1],ids:['phq9']})
  await importFile(page,url,emptyFile({history:data.history}))
  await page.goto(url+'#result/'+data.history[0].time);await page.click('.quietReveal');await page.waitForFunction(()=>/Mit jelentenek/.test(document.body.innerText),null,{timeout:10000})
  assert.ok(/116-123/.test(await page.innerText('main')),'hu: krízisblokk');await ctx.close()}
 let checked=0
 for(const lang of ['en','de']){
  const ctx=await browser.newContext({viewport:{width:1280,height:900}});const page=await ctx.newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  await page.goto(url+'#settings');await page.waitForSelector('#inspect')
  const IDS=complete(lang);assert.ok(MAIN.every(x=>IDS.includes(x)),lang+': a fő kérdőívek eredményszövege teljes')
  const data=await page.evaluate(buildData,{patterns:PATTERNS,ids:MAIN})
  const more=await page.evaluate(buildData,{patterns:[0,1,3,7],start:1766000000000,ids:IDS.filter(x=>!MAIN.includes(x))})
  data.history.push(...more.history);Object.assign(data.drafts,more.drafts)
  await importFile(page,url,emptyFile({history:data.history,drafts:data.drafts}))
  const left=new Map(),isLeft=makeLeftover([...Object.keys(J('hu/results.json')),...Object.keys(J('hu/ui.json'))],[...Object.values(J(lang+'/results.json')),...Object.values(J(lang+'/ui.json'))])
  const visit=async(hash,id)=>{
   await page.goto(url+hash);await page.waitForSelector('main',{timeout:10000})
   await page.waitForTimeout(300)
   for(const t of await grab(page)){if(isLeft(t))left.set(t,(left.get(t)||new Set()).add(hash+' '+id))}
   checked++
  }
  for(const r of data.history)await visit('#result/'+r.time,r.id)
  for(const id of IDS){await visit('#profile/'+id,id);await visit('#preview/'+id,id)}
  // a krízisblokk (PHQ-9, 9. tétel > 0) angolul/németül is megjelenik, a magyarországi szám jelöléssel
  const crisisRow=data.history.find(r=>r.id==='phq9'&&r.safety)
  await page.goto(url+'#result/'+crisisRow.time);await page.waitForSelector('.crisis')
  const c=await page.innerText('.crisis')
  assert.match(c,/116-123 \((Hungary|Ungarn)\)/,lang+': 116-123 jelölés');assert.match(c,/112/)
  assert.match(c,lang==='en'?/If you are outside Hungary, call your local emergency number \(112 in the EU\)\./:/Wenn du dich außerhalb Ungarns befindest/)
  assert.deepEqual(errors,[],lang)
  const bad=[...left].slice(0,15).map(([t,w])=>`${t.slice(0,110)}  [${[...w].slice(0,2).join(', ')}]`)
  assert.equal(left.size,0,`${lang}: ${left.size} magyar maradék az eredményoldalakon:\n`+bad.join('\n'))
  await ctx.close()
 }
 console.log('OK: eredményoldalak en/de – PHQ-9, GAD-7, YSQ, Big Five és a teljesen lefordított további kérdőívek, oldalak:',checked)
}finally{await browser.close();server.close()}
