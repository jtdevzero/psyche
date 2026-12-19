// 10.99 · terapeutamód a böngészőben: zároláskor nem marad nyílt szöveg a memóriában, ügyfél végleges törlése a listanézetből,
// #therapist/c/__proto__ és társai, importkorlát, érvénytelen időpontú ügyfélfájl nem teszi megnyithatatlanná. Fiktív adat.
import assert from 'node:assert/strict'
import {writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {launch,startServer} from './lib-browser.mjs'
import {thEmpty,thAddClient,thRecordResult,thExportClient} from '../src/core/therapist.mjs'
const srv=await startServer(),browser=await launch(),url=srv.url
const PW='teszt-jelszo-1234',PW2='masik-jelszo-5678'
const errors=[]
try{
 const ctx=await browser.newContext({viewport:{width:390,height:800}})
 const page=await ctx.newPage()
 page.on('pageerror',e=>errors.push(String(e)))
 const dialogs=[];page.on('dialog',d=>{dialogs.push(d.type());d.type()==='prompt'?d.accept(page.__promptAnswer??''):d.accept()})
 await page.goto(url+'#therapist');await page.waitForSelector('#thSetup',{timeout:10000})
 await page.fill('#thPw',PW);await page.fill('#thPw2',PW);await page.check('#thOk');await page.click('#thSetup button');await page.waitForSelector('#thNew')
 for(const code of ['K-A1','K-A2']){await page.fill('#thCode',code);await page.click('#thNew button');await page.waitForSelector('#thSes');await page.evaluate(()=>{location.hash='#therapist'});await page.waitForSelector('#thNew')}
 // (e) prototípus-kulcsok: nem Object.prototype-tag, vissza a listára, hiba nélkül
 for(const id of ['__proto__','constructor','toString','hasOwnProperty']){
  await page.evaluate(h=>{location.hash=h},'#therapist/c/'+id);await page.waitForFunction(()=>location.hash==='#therapist')
  await page.waitForSelector('#thNew');assert.equal(await page.locator('#thDel').count(),0,id)
 }
 // (b) crafted ügyfélfájl: érvénytelen időpontok, string érték, null d → importálható, megnyitható, törölhető
 const w=thEmpty(),cid=thAddClient(w,{code:'K-HX'})
 const c=w.clients[cid]
 c.results.push({id:'r1',time:1e300,test:'phq9',d:{total:['x','<b data-pwn=1>..</b>',0,27]},h:'',crisis:[]},{id:'r2',time:-9e15,test:'phq9',d:null,h:'',crisis:[]},{id:'r3',time:1700000000000,test:'phq9',d:{total:null},h:'',crisis:[]})
 c.sessions.push({id:'s1',time:1e300,date:'2026-12-06',minutes:5,tags:[],intensity:null,note:'',next:''})
 c.tasks.push({nonce:'a'.repeat(32),tests:['phq9'],issued:1e300,used:1e300,revoked:false})
 const file=await thExportClient(w,cid,PW2)
 await page.setInputFiles('#thFile',{name:'u.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))});await page.fill('#thFpw',PW2);await page.click('#thImp button')
 await page.waitForSelector('#thDel',{timeout:8000})
 assert.equal(await page.locator('[data-pwn]').count(),0)
 assert.ok(/K-HX/.test(await page.locator('h1').first().innerText()))
 // (b) listanézeti végleges törlés: rossz kód nem töröl, jó kód + megerősítés töröl
 await page.evaluate(()=>{location.hash='#therapist'});await page.waitForSelector('#thNew')
 assert.equal(await page.locator('[data-thdel]').count(),3)
 const row=page.locator('.thList li',{hasText:'K-HX'}).locator('[data-thdel]')
 page.__promptAnswer='rossz';await row.click();await page.waitForTimeout(150)
 assert.equal(await page.locator('.thList li',{hasText:'K-HX'}).count(),1);assert.match(await page.locator('#thMsg').innerText(),/nem egyezik/)
 page.__promptAnswer='K-HX';dialogs.length=0;await row.click();await page.waitForFunction(()=>!document.querySelector('.thList')?.textContent.includes('K-HX'))
 assert.deepEqual(dialogs,['prompt','confirm'])
 assert.equal(await page.locator('[data-thdel]').count(),2)
 // (d) 50 MB-nál nagyobb fájl: a beolvasás előtt elutasítva
 const bigPath=join(tmpdir(),'psyche-nagy-'+process.pid+'.json');writeFileSync(bigPath,Buffer.alloc(51*1024*1024,32));await page.setInputFiles('#thFile',bigPath);await page.fill('#thFpw','x');await page.click('#thImp button')
 await page.waitForFunction(()=>/50 MB/.test(document.querySelector('#thMsg')?.textContent||''));rmSync(bigPath,{force:true})
 // (c) zárolás: nincs nyílt szöveg a memóriában
 const probe=()=>page.evaluate(async()=>(await import('./src/features/therapist.mjs')).thMemProbe())
 const open=await probe();assert.ok(open.vault&&open.base>0&&open.redo,JSON.stringify(open))
 await page.click('#thLockNow');await page.waitForSelector('#thUnlock')
 const locked=await probe();assert.deepEqual(locked,{vault:false,password:0,base:0,redo:false})
 assert.deepEqual(errors,[],errors.join('\n'))
 console.log('OK: böngészős terapeutamód-keményítés (zárolás, listatörlés, prototípus-kulcsok, importkorlát, érvénytelen időpontok)')
}finally{await browser.close();srv.close()}
