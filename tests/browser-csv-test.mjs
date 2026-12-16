// 10.52 · CSV-export a Riportközpontban: lusta modul, helyben generált letöltés, BOM, képletvédelem (fiktív, „=” kezdetű skálanév),
// ékezetes adat, nincs napló és szabad szöveg, nincs hálózati kérés a letöltéskor, en nyelven is.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {startServer,launch} from './lib-browser.mjs'
import {seedFile,T0} from './lib-routes.mjs'
const file={...seedFile,history:[...seedFile.history,{id:'kotodes',time:T0+3e5,d:{anx:['=Szorongás; „teszt”',7,0,100],avo:['Ő+Elkerülés',-3.5,-5,100]},h:'Fiktív',safety:false}],
 notes:[{id:'ysq',text:'SZABAD-SZÖVEG-NEM-KERÜLHET-KI',time:T0}]}
const srv=await startServer(),browser=await launch()
async function run(lang){
 const ctx=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true});await ctx.addInitScript(l=>localStorage.setItem('psyche-lang',l),lang)
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)))
 await page.goto(srv.url+'#settings');await page.waitForSelector('#inspect')
 await page.setInputFiles('#backupFile',{name:'t.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
 await page.click('#inspect');await page.waitForSelector('#apply');await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.length>5)
 const before=srv.log.length
 await page.goto(srv.url+'#reports');await page.waitForSelector('#csvGo')
 assert.ok(srv.log.slice(before).some(r=>/csv-export\.mjs$/.test(r.path)),'a modul lustán töltődik')
 // üres kijelölés
 await page.click('#csvGo');assert.ok((await page.locator('#csvMsg').innerText()).length>5,'üres kijelölés üzenet')
 const fmt=await page.locator('#csvFormat').inputValue();assert.equal(fmt,lang==='hu'?'hu':'intl','alapértelmezett formátum')
 await page.selectOption('#scope','');await page.evaluate(()=>document.querySelector('#recent').click())
 const net=[];page.on('request',r=>net.push(r.url()))
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#csvGo')])
 assert.equal(dl.suggestedFilename(),'psyche-meresek.csv')
 const buf=await readFile(await dl.path());assert.deepEqual([...buf.subarray(0,3)],[0xEF,0xBB,0xBF],'UTF-8 BOM')
 const text=buf.toString('utf8').slice(1),lines=text.trimEnd().split('\r\n'),sep=fmt==='hu'?';':','
 assert.ok(lines.length>10);assert.equal(lines[0].split(sep).length,7)
 assert.ok(lines.some(l=>l.includes(sep+"'=Szorongás")||l.includes('"\'=Szorongás')),'képletvédelem: '+lines.find(l=>/Szorong/.test(l)))
 assert.ok(lines.some(l=>l.includes("'Ő+Elkerülés")===false&&l.includes('Ő+Elkerülés')),'ékezetes skálanév sértetlen')
 assert.ok(lines.some(l=>l.includes(fmt==='hu'?';-3,5;-5;100':',-3.5,-5,100')),'szám tizedesjellel, képletjel nélkül')
 assert.ok(!text.includes('SZABAD-SZÖVEG')&&!/safety|Fiktív/.test(text),'se napló, se összegző szöveg')
 assert.ok(!net.some(u=>!u.startsWith('blob:')&&!u.startsWith(srv.url)),'nincs külső kérés: '+net.join(' '))
 assert.deepEqual(errors,[],errors.join(' | '))
 await ctx.close()
}
try{for(const l of ['hu','en'])await run(l);console.log('OK: CSV-export a Riportközpontban – lusta modul, BOM, képletvédelem, ékezetes adat, hu és en')}finally{await browser.close();srv.close()}
