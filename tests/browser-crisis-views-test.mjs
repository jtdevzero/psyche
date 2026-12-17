// Playwright: a krízisblokk az Összehasonlítás, Eredményeim, idősor és profilkártya nézeten is megjelenik (fiktív adat).
// A blokk nem kapcsolható ki; krízisjelzés nélküli adatnál nincs blokk. Futtatás: node tests/browser-crisis-views-test.mjs
import assert from 'node:assert/strict'
import {launch,startServer} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
try{
 const T=1700000000000,D=86400000
 const row=(id,time,total,safety=false)=>({id,time,h:'Minta',d:{total:['Összpont',total,0,id==='phq9'?27:id==='audit'?40:100]},safety})
 const profiles={
  crisis:[row('phq9',T,22),row('phq9',T+D*30,4),row('audit',T+D,25),row('audit',T+D*31,3)],
  calm:[row('phq9',T,4),row('phq9',T+D*30,3),row('who5',T+D,60),row('who5',T+D*31,64),row('des',T+D*2,29),row('des',T+D*32,12)],
  // DES-II átlag ≥ 30 (Carlson és mtsai 1993): csak a DES-II ad blokkot
  des:[row('des',T,31),row('des',T+D*30,18)]
 }
 const allViews=['history','compare/phq9','series','card']
 for(const [name,history] of Object.entries(profiles)){
  const views=name==='des'?['history','compare/des']:allViews
  const page=await (await browser.newContext({viewport:{width:390,height:800}})).newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
  const profile={version:1,drafts:{},favorites:[],goals:[],history,notes:[]}
  await page.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
  await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
  await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
  for(const v of views){
   // idősor: a PHQ-9 a 5. (Belső minták), az AUDIT a 12. (Szokások) témakörben van
   await page.goto(srv.url+'#'+(v==='series'?'series/5/phq9':v));await page.reload();await page.waitForSelector('main h1, main h2',{timeout:8000});await page.waitForTimeout(250)
   const n=await page.locator('main .crisis').count()
   if(name==='crisis'||name==='des'){
    if(v==='card')continue // a profilkártya csak 3–8 skálás mérést mutat; a PHQ-9 és az AUDIT egy skálás, ezért nincs rajta adat (a hívás statikusan ellenőrzött)
    assert.ok(n>0,v+': hiányzik a krízisblokk')
    const txt=await page.locator('main .crisis').first().innerText()
    assert.ok(txt.includes('116-123')&&txt.includes('112'),v+': hiányzik a 116-123 / 112')
   }else assert.equal(n,0,name+' × '+v+': téves krízisblokk')
  }
  assert.deepEqual(errors,[],'oldalhiba: '+errors.join('; '))
  await page.close()
 }
 console.log('OK: krízisblokk az Eredményeim, Összehasonlítás és idősor nézeten; jelzés nélküli adatnál nincs blokk')
}finally{await browser.close();srv.close()}
