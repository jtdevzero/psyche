// Krízisblokk-söprés (böngészős): súlyos fiktív sorok (PHQ-9 22 + 9. tétel, AUDIT 25, DES-II 35) mellett a tests/lib-routes.mjs
// MINDEN útvonalán (és az eredmény-/összehasonlító nézeteken) hibázik, ha súlyos sávcímke jelenik meg .crisis blokk nélkül.
// A blokk nem kapcsolható ki; ahol a nézet már kirajzolta, nem kerülhet mellé második (ezt is ellenőrizzük). Csak fiktív adat.
import {launch,startServer} from './lib-browser.mjs'
import {routes,dataRoutes} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
const T=1765000000000
const row=(id,time,total,hi,safety)=>({id,time,h:id==='phq9'&&total>=20?'Súlyos tünetek':id==='audit'?'Lehetséges alkoholfüggőség':id==='des'?'Klinikailag jelentős':'Minta',d:{total:['Összpont',total,0,hi]},safety})
const hist=[row('phq9',T,22,27,true),row('phq9',T-9e8,9,27,false),row('audit',T+1,25,40,false),row('des',T+2,35,100,false),row('who5',T+3,50,100,false)]
const file={version:1,drafts:{},favorites:[],goals:[],history:hist,notes:[]}
const ctx=await browser.newContext({viewport:{width:390,height:800}}),page=await ctx.newPage()
const errs=[];page.on('pageerror',e=>errs.push(String(e)))
await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
await page.setInputFiles('#backupFile',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
// a fenti útvonallista + az eredményadatot mutató, paraméteres nézetek
const hashes=[...new Set([...routes.map(r=>r[0]),...dataRoutes.map(r=>r[0]),...hist.map(h=>'result/'+h.time),'compare/phq9','compare/audit','compare/des','overview/5','profile/phq9','profile/audit','profile/des','series/5/phq9','map/5','month/phq9','program/0','reports','therapist','portrait'])]
const bad=[];let checked=0
for(const h of hashes){
 errs.length=0
 await page.goto(srv.url+'#'+h);await page.reload();await page.waitForTimeout(450)
 const r=await page.evaluate(()=>{const m=document.querySelector('main');return {crisis:m.querySelectorAll('.crisis').length,sev:/Súlyos tünetek|Lehetséges alkoholfüggőség|Klinikailag jelentős/.test(m.innerText),pn:m.querySelector('.crisis')?.getAttribute('data-crisis')||''}})
 checked++
 if(r.sev&&!r.crisis)bad.push(h+' (súlyos eredmény krízisblokk nélkül)')
 if(r.crisis>1)bad.push(h+' (dupla krízisblokk: '+r.crisis+')')
 if(errs.length)bad.push(h+' (oldalhiba: '+errs.join(';')+')')
}
// a kiinduló nézetek, amelyeknek mindenképp kell blokk
for(const h of ['profile/phq9','profile/audit','profile/des','summary6','journal6','timeline','map/5','book7']){
 await page.goto(srv.url+'#'+h);await page.reload();await page.waitForTimeout(450)
 const n=await page.locator('main .crisis').count();checked++
 if(n!==1)bad.push(h+': a krízisblokkok száma '+n+' (1 várt)')
 const t=await page.locator('main .crisis').first().innerText().catch(()=>'')
 if(n&&!(/116-123/.test(t)&&/112/.test(t)))bad.push(h+': hiányzik a 116-123 / 112')
}
// az #result nézet csak a saját sorát jelzi: az ártalmatlan WHO-5 eredményen nincs blokk, bár a profilban van súlyos sor
await page.goto(srv.url+'#result/'+(T+3));await page.reload();await page.waitForTimeout(450)
if(await page.locator('main .crisis').count()!==0)bad.push('result/WHO-5: téves krízisblokk')
await browser.close();srv.close()
if(bad.length){console.error('KRÍZISBLOKK-SÖPRÉS HIBA:\n'+bad.join('\n'));process.exit(1)}
console.log('crisis-sweep ok: '+checked+' nézet')
