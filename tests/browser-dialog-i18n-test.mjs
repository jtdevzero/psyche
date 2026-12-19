/* global sessionStorage, NodeFilter */
// Párbeszédablakok (confirm), egy egységként fordított mondatok és idegen nyelvű dátumok en, de és hu nyelven.
// Fiktív adatok; az ablakok szövegét a Playwright dialog-eseménye adja.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {startServer} from './lib-server.mjs'
import {seed} from './lib-routes.mjs'
const srv=await startServer()
let browser;try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
const HU=/[áéíóőúűÁÉÍÓŐÚŰ]|\b(törlöd|folytatod|útvonal|nem vonható)\b/i
const errors=[]
const open=async(lang,{viewport={width:390,height:800}}={})=>{
  const ctx=await browser.newContext({viewport});await ctx.addInitScript(l=>{if(!sessionStorage.getItem('seeded-lang')){localStorage.setItem('psyche-lang',l);sessionStorage.setItem('seeded-lang',l)}},lang)
  const page=await ctx.newPage();page.on('pageerror',e=>errors.push(lang+': '+String(e)));return {ctx,page}
}
try{
  // 1) confirm-ablakok: útvonal törlése, új útvonal, teljes törlés a beállításokban
  const expect={
    hu:{del:/^Véglegesen törlöd ezt a\(z\) 14 napos útvonalat \(\d{4}-\d\d-\d\d\), a jelöléseivel/,again:/^Ma már ez az útvonal fut/,erase:/^Végleg törlöd az összes PSYCHE-mérést/},
    en:{del:/^You are about to permanently delete this 14-day route \(\d{4}-\d\d-\d\d\), together with its check-ins/,again:/^This route is already running today/,erase:/^Permanently delete all your PSYCHE measurements/},
    de:{del:/^Du löschst diese 14-Tage-Route \(\d{4}-\d\d-\d\d\) endgültig, samt ihren Markierungen/,again:/^Diese Route läuft heute bereits/,erase:/^Alle deine PSYCHE-Messungen, angefangenen Antworten und Notizen endgültig löschen/}
  }
  for(const lang of ['hu','en','de']){
    const {ctx,page}=await open(lang);const msgs=[];let answer=false
    page.on('dialog',d=>{msgs.push(d.message());answer?d.accept():d.dismiss()})
    await page.goto(srv.url+'#route');await page.waitForSelector('#rt66start7',{timeout:15000});await page.click('#rt66start7');await page.waitForSelector('.rt66-list')
    await page.click('.rt66-new[data-len="14"]');await page.waitForFunction(()=>document.querySelectorAll('.rt66-day').length===14)
    await page.click('#rt66del');await page.waitForFunction(()=>true)
    assert.equal(msgs.length,1,lang+': a törlés kérdése megjelent');assert.match(msgs[0],expect[lang].del,lang+': '+msgs[0])
    if(lang!=='hu')assert.ok(!HU.test(msgs[0]),lang+': magyar maradék a kérdésben: '+msgs[0])
    assert.equal(await page.locator('.rt66-day').count(),14,lang+': megszakított törlés nem töröl')
    // ma induló, azonos hosszúságú útvonalat az „Újrakezdem ma” nem írhat felül: nincs kérdés, magyarázó üzenet jelenik meg (a megerősítő kérdés szövege az i18n-test.mjs-ben ellenőrzött)
    await page.click('#rt66again');await page.waitForSelector('#rt66msg:not(:empty)');const again=await page.textContent('#rt66msg')
    assert.equal(msgs.length,1,lang+': az újraindítás ma nem kérdez');assert.match(again,expect[lang].again,lang+': '+again);if(lang!=='hu')assert.ok(!HU.test(again),lang+': '+again)
    await page.goto(srv.url+'#settings');await page.waitForSelector('#erase');await page.click('#erase')
    assert.match(msgs[1],expect[lang].erase,lang+': '+msgs[1]);if(lang!=='hu')assert.ok(!HU.test(msgs[1]),lang+': '+msgs[1])
    await ctx.close()
  }
  // 2) egy egységként fordított mondatok (több szövegcsomópont + <strong>): teljes mondat, az elemek megmaradnak
  const SENT=[
    {id:'read/ysq/ei',hu:/négy területen jelenhet meg/,en:/The schema can show up in four areas: holding back anger, inhibiting positive impulses/,de:/Das Schema kann sich in vier Bereichen zeigen: im Zurückhalten von Wut/,strong:3},
    {id:'read/ysq/ei',hu:/Kívülről ez gyakran/,en:/From the outside this often looks like rationality, calm and being in control/,de:/Von außen wirkt das oft wie Rationalität, Ruhe und Kontrolliertheit/,strong:1},
    {id:'read/kotodes',hu:/Erős a kötődési/,en:/Strong attachment anxiety: you are very sensitive/,de:/Starke Bindungsangst: Du reagierst sehr empfindlich/,strong:1},
    {id:'read/kotodes',hu:/Erős a kötődési/,en:/Strong attachment avoidance: closeness/,de:/Starke Bindungsvermeidung: Nähe/,strong:1,second:true}
  ]
  const huHtml='A séma négy területen jelenhet meg: a <strong>düh</strong> visszafogása, a <strong>pozitív impulzusok</strong> (öröm, szexualitás, játék) gátlása, a <strong>sebezhetőség</strong> kifejezésének nehézsége, és a túlzott racionalitás, amely az érzelmeket irrelevánsnak tekinti.'
  for(const lang of ['hu','en','de']){
    const {ctx,page}=await open(lang,{viewport:{width:1000,height:900}})
    let cur=null
    for(const s of SENT){
      if(cur!==s.id){await page.goto(srv.url+'#'+s.id);await page.waitForSelector('main p strong',{timeout:15000});cur=s.id;await page.waitForTimeout(lang==='hu'?300:2500)}
      const pick=lang==='hu'?s.hu:s[lang]
      const loc=page.locator('main p:has(strong), main li:has(strong)').filter({hasText:pick}).filter({hasText:s.second?/avoidance|vermeidung|elkerülés/i:/./})
      await loc.first().waitFor({state:'attached',timeout:15000})
      const html=await loc.first().innerHTML(),text=await loc.first().textContent()
      if(lang==='hu'){if(s.hu.source==='négy területen jelenhet meg')assert.equal(html,huHtml,'magyarul bájtra azonos a kimenet')}
      else{
        assert.ok(!HU.test(text),`${lang}: magyar maradék a mondatban: ${text.slice(0,160)}`)
        assert.equal((html.match(/<strong>/g)||[]).length,s.strong,`${lang}: a kiemelések megmaradtak`)
      }
    }
    await ctx.close()
  }
  // 3) dátumok és nap-/hónapnevek: nincs magyar sorrend vagy magyar név en/de nyelven
  const RE_HU_DATE=/\b\d{4}\. ?\d{1,2}\.|\b(febr|márc|ápr|máj|jún|júl|szept|okt)\.|\b(dec|nov|jan|aug)\.|\b(hétfő|kedd|szerda|csütörtök|péntek|szombat|vasárnap|január|február|március|április|május|június|július|augusztus|szeptember|október)\b/i
  for(const lang of ['en','de']){
    const {ctx,page}=await open(lang,{viewport:{width:1000,height:900}})
    await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
    // a fiktív minta-profilt magyar nyelven kell betölteni (a visszajelzés magyar szövegét várja a segéd)
    await page.evaluate(()=>localStorage.setItem('psyche-lang','hu'));await page.reload();await seed(page,srv.url)
    await page.evaluate(l=>localStorage.setItem('psyche-lang',l),lang);await page.reload();await page.waitForTimeout(1500)
    for(const r of ['today','portrait','compare','growth','notes/week/2']){
      await page.goto(srv.url+'#'+r);await page.waitForTimeout(1800)
      const texts=await page.evaluate(()=>{const o=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(!['SCRIPT','STYLE','TEXTAREA'].includes(n.parentElement.tagName))o.push(n.nodeValue.trim())}
        for(const e of document.querySelectorAll('[aria-label],[title]'))o.push(e.getAttribute('aria-label')||e.getAttribute('title'));return o.filter(Boolean)})
      const bad=texts.filter(t=>RE_HU_DATE.test(t));assert.deepEqual(bad,[],`${lang} ${r}: magyar dátumalak: ${bad.slice(0,3).join(' | ')}`)
    }
    await page.goto(srv.url+'#portrait');await page.waitForTimeout(1500)
    assert.match(await page.innerText('main'),/\d{4}-\d\d-\d\d/,lang+': ISO dátum a portrén')
    await page.goto(srv.url+'#today');await page.waitForTimeout(1200)
    const wd=await page.evaluate(()=>document.querySelector('.welcome small')?.textContent||'')
    assert.ok(wd.length>5&&!RE_HU_DATE.test(wd),lang+': a mai nap neve: '+wd)
    await ctx.close()
  }
  assert.deepEqual(errors,[],'nincs oldalhiba')
  console.log('OK: böngészős párbeszédablakok, egység-mondatok és dátumok – hu, en, de')
}finally{await browser.close();srv.close()}
