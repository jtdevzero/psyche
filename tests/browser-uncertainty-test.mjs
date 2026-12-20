// 11.01 · Eredményoldal: „közel van a sáv határához” megjegyzés (hu, en, de). Fiktív adat.
// Megjelenik a határ közelében, nem jelenik meg máshol, krízisjelzésű eredményen és a krízisküszöb közelében sem; mindhárom olvasati szinten rendben marad.
import assert from 'node:assert/strict'
import {startServer,launch} from './lib-browser.mjs'
const srv=await startServer(),browser=await launch()
const NOTE={hu:/Közel van a sáv határához; egy másik napon kicsit másképp is kijöhetne\./,en:/close to the edge of a band; on another day it could come out slightly differently\./,de:/nahe an der Grenze eines Bereichs; an einem anderen Tag/}
const T0=1700000000000
const row=(i,id,total,max,extra={})=>({id,time:T0+i*1000,h:'Minta',d:{total:['Összpont',total,0,max]},safety:false,...extra})
const history=[
 row(1,'gad7',9,21),   // 10-es határ előtt egy lépéssel: jelzés
 row(2,'gad7',12,21),  // messze: nincs
 row(3,'phq9',9,27),   // 10 előtt: jelzés
 row(4,'phq9',19,27),  // a 20-as krízisküszöb közelében: nincs
 row(5,'phq9',22,27),  // krízis: nincs
 row(6,'phq9',9,27,{safety:true}), // 9. tétel jelzés: nincs
 row(7,'audit',19,40), // krízisküszöb közelében: nincs
 row(8,'audit',7,40)   // 8 előtt: jelzés
]
const expect={1:true,2:false,3:true,4:false,5:false,6:false,7:false,8:true}
const profile={version:1,drafts:{},favorites:[],goals:[],notes:[],history}
try{
 for(const lang of ['hu','en','de']){
  const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  await page.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
  await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
  await page.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))})
  await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
  await page.waitForFunction(()=>document.querySelector('#msg').textContent.length>0)
  for(const r of history){
   const i=(r.time-T0)/1000
   await page.goto(srv.url+'#result/'+r.time);await page.waitForSelector('main h1',{timeout:10000})
   const crisis=await page.locator('main .crisis').count()
   if(crisis&&await page.locator('.quietReveal').count())await page.click('.quietReveal')
   if(expect[i]){
    await page.waitForSelector('.unc11',{timeout:8000})
    const txt=await page.innerText('.unc11');assert.match(txt,NOTE[lang],`${lang} #${i}: a megjegyzés szövege: ${txt}`)
    assert.ok(!/[áéíóúőű]/i.test(txt)||lang==='hu',`${lang} #${i}: magyar maradék: ${txt}`)
    for(const m of ['brief','quick','full']){
     await page.click(`[data-readmode="${m}"]`)
     assert.ok(await page.locator('.unc11').first().isVisible(),`${lang} #${i} ${m}: látszik`)
    }
    // csak egy skála: nincs „Érintett skálák” sor
    assert.equal(await page.locator('.unc11 .unc11-names').count(),0,`${lang} #${i}: egy skálánál nincs névlista`)
    // a pontszám és a sáv szövege változatlan
    assert.ok(await page.locator('main h3').first().innerText(),'van sávcím')
   }else{
    await page.waitForTimeout(700)
    assert.equal(await page.locator('.unc11').count(),0,`${lang} #${i} (${r.id} ${r.d.total[1]}): nem lehet megjegyzés`)
    if(crisis)for(const m of ['brief','quick','full']){await page.click(`[data-readmode="${m}"]`);assert.ok(await page.locator('main .crisis').first().isVisible(),`${lang} #${i} ${m}: krízisblokk látszik`)}
   }
  }
  assert.deepEqual(errors,[],lang+': konzolhiba')
  await ctx.close()
 }
 console.log('OK: bizonytalansági megjegyzés – hu/en/de, határ közelében van, máshol és krízisnél nincs, három olvasati szinten rendben')
}finally{await browser.close();await srv.close?.()}
