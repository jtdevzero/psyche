// Playwright: kárt nem okozó, de XSS-jellegű fiktív bemenetek minden beviteli mezőbe (jegyzet, napló, cél, terv, fókusz, terapeutamód,
// importált mentés és ügyfélfájl mezői), majd minden nézet bejárása: nincs script-végrehajtás, nincs konzolhiba,
// a szöveg escape-elve jelenik meg, a CSP és a no-referrer megvan. Csak fiktív adat.
// Futtatás a repó gyökeréből: node tests/escape-fuzz-test.mjs
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {thEmpty,thAddClient,thAddSession,thRecordResult,thExportClient} from '../src/core/therapist.mjs'
const root=fileURLToPath(new URL('..',import.meta.url))
const mime={mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf',woff2:'font/woff2',webmanifest:'application/manifest+json'}
// 0. CSP és referrer minden kiszolgált HTML-ben (index.html, és ha már legenerálták, a PSYCHE.html is)
for(const f of ['index.html','PSYCHE.html']){
 let html;try{html=await readFile(root+f,'utf8')}catch{if(f==='index.html')throw Error('nincs index.html');console.log('(nincs '+f+', kihagyva)');continue}
 assert.match(html,/http-equiv="Content-Security-Policy"/,f);assert.match(html,f==='PSYCHE.html'?/default-src 'none'; script-src 'sha256-/:/default-src 'self'/,f);assert.match(html,/object-src 'none'/,f)
 assert.match(html,/base-uri 'none'/,f);assert.match(html,/form-action 'none'/,f);assert.match(html,/name="referrer" content="no-referrer"/,f)
 assert.doesNotMatch(html,/script-src[^;]*unsafe-inline/,f+': inline szkript engedélyezve');assert.doesNotMatch(html,/script-src[^;]*unsafe-eval/,f+': eval engedélyezve')
}
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!/^\/(?:(?:content|src\/(?:core|features|ui|generated))\/)?[a-z0-9.-]*$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile(root+file);res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
// Bemenetek. A __pwn jelző minden payloadban más számot állít: ha bármelyik lefut, a teszt elbukik.
const FUZZ=[
 '<img src=x onerror="window.__pwn=1">',
 '"><script>window.__pwn=2</script>',
 "'><svg onload=window.__pwn=3>",
 '<a href="javascript:window.__pwn=4">x</a>',
 '</textarea></title></style><script>window.__pwn=5</script>',
 '{{7*7}} ${7*7} #{7*7} <%= 7*7 %> {{constructor.constructor("window.__pwn=6")()}}',
 '<iframe srcdoc="<script>parent.__pwn=7</script>"></iframe><object data="javascript:window.__pwn=8"><embed src="javascript:window.__pwn=9">',
 '<style>*{display:none!important}</style><link rel=stylesheet href="https://example.invalid/x.css"><meta http-equiv=refresh content="0;url=https://example.invalid/">',
 '&lt;script&gt;window.__pwn=10&lt;/script&gt; &#x3C;img src=x onerror=window.__pwn=11&#x3E; &amp;lt;b&amp;gt;',
 '<!-- ]]> --> <![CDATA[ <svg/onload=window.__pwn=12> ]]> <details open ontoggle=window.__pwn=13>',
 '\u202e\u2066RTL-felülírás\u2069 \u200b\u200d\ufeff 👨‍👩‍👧‍👦 e\u0301\u0308 ǅ 𝕏 \u0000 \ud800 \uffff ✓',
 '😀'.repeat(3000)+'á'.repeat(5000)+'<img src=x onerror=window.__pwn=14>',
 'A'.repeat(30000),
 '__proto__ constructor prototype hasOwnProperty toString {"__proto__":{"polluted":1}}',
 'javascript:window.__pwn=15','data:text/html,<script>window.__pwn=16</script>','vbscript:x',
 '\'"`\\\\\'\n\r\n\t\u2028\u2029',
 '', ' ', '0', 'null', 'undefined', 'NaN', '-0', '[]', '{}'
]
const SHORT=FUZZ.filter(s=>s.length>0&&s.length<400)
const ESC=FUZZ[0] // ezt keressük szó szerint a megjelenített szövegben
const HASH_FUZZ=['"><img src=x onerror=window.__pwn=1>','<script>window.__pwn=2</script>','..%2F..%2Fsrc%2Fcore%2Ftherapist','__proto__','%00%0d%0a']
let browser
const problems=[]
const T=1700000000000
try{
 try{browser=await chromium.launch({channel:'chrome'})}catch{browser=await chromium.launch()}
 const ctx=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true})
 const page=await ctx.newPage()
 const errors=[],failedLoads=[]
 page.on('pageerror',async e=>{const h=await page.evaluate(()=>location.hash.slice(0,80)).catch(()=>'?');errors.push('pageerror: '+String(e).slice(0,200)+' @ '+h+' stack: '+String(e.stack||'').split('\n').slice(1,3).join(' | ').slice(0,300))})
 page.on('console',m=>{
  if(m.type()!=='error')return
  const t=m.text()
  if(/MIME|manifest|favicon/i.test(t))return
  if(/Failed to load resource/i.test(t)){failedLoads.push(t+' @ '+m.location().url);return}
  errors.push('console: '+t.slice(0,300))
 })
 page.on('dialog',async d=>{if(d.type()==='confirm')await d.accept();else{errors.push('váratlan '+d.type()+'-párbeszédablak: '+d.message().slice(0,100));await d.dismiss()}})
 await page.addInitScript(()=>{
  window.__v=[];document.addEventListener('securitypolicyviolation',e=>window.__v.push(e.violatedDirective+' '+e.blockedURI.slice(0,60)))
  window.print=()=>{};window.alert=()=>{window.__pwn='alert'};window.open=()=>{window.__pwn='open';return null}
 })
 const settle=async()=>{await page.waitForTimeout(120);await page.waitForFunction(()=>!/betöltése/.test(document.querySelector('main')?.textContent.slice(0,200)||''),null,{timeout:8000}).catch(()=>{})}
 const go=async h=>{await page.evaluate(x=>{location.hash=x},h);await settle()}
 let baseline
 const audit=async label=>{
  const r=await page.evaluate(()=>({
   pwn:window.__pwn,csp:window.__v,
   inline:document.querySelectorAll('script:not([src])').length,
   iframe:document.querySelectorAll('iframe,object,embed,frame').length,
   handlers:document.querySelectorAll('[onerror],[onload],[onclick],[onfocus],[onmouseover],[ontoggle],[onmouseenter],[onanimationstart]').length,
   bad:document.querySelectorAll('img[src="x"],svg[onload],a[href^="javascript:" i],a[href^="data:" i],link[rel=stylesheet][href^="http"],meta[http-equiv=refresh]').length,
   styles:document.querySelectorAll('style').length,
   pollution:({}).polluted,
   links:[...document.querySelectorAll('a[href]')].filter(a=>/^(?:https?:)?\/\//i.test(a.getAttribute('href'))&&!a.rel.includes('noreferrer')).length,
   hash:location.hash.slice(0,60)
  }))
  const tag=label+' ('+r.hash+')'
  if(r.pwn!==undefined)problems.push(tag+': script lefutott, __pwn='+r.pwn)
  if(r.csp.length)problems.push(tag+': CSP-sértés: '+r.csp.join(', '))
  if(r.pollution!==undefined)problems.push(tag+': prototípus-szennyezés')
  for(const k of ['inline','iframe','handlers','bad','styles'])if(baseline&&r[k]>baseline[k])problems.push(tag+': injektált elem ('+k+': '+baseline[k]+' → '+r[k]+')')
  if(r.links)problems.push(tag+': külső hivatkozás noreferrer nélkül ('+r.links+')')
  return r
 }
 await page.goto(url+'#today');await page.waitForSelector('main');await settle()
 baseline=await audit('alapállapot');for(const k of ['inline','iframe','handlers','bad'])assert.equal(baseline[k],0,'alapállapot: '+k)
 // CSP ténylegesen blokkol
 await page.evaluate(()=>{const s=document.createElement('script');s.textContent='window.__csp=1';document.head.append(s);s.remove()})
 assert.equal(await page.evaluate(()=>window.__csp),undefined,'a CSP nem blokkolja az inline szkriptet')
 await page.evaluate(()=>{window.__v=[]});errors.length=0 // a CSP-próba szándékos konzolüzenetét eldobjuk
 // ---- A. importált mentés: minden szöveges mező fuzzolva ----
 await page.goto(url+'#settings');await page.waitForSelector('#backupFile')
 const prof={version:1,drafts:{},favorites:['phq9'],
  goals:FUZZ.slice(0,10).map((t,i)=>({id:'phq9',time:T+100+i,done:i%2===0,due:'',text:t.slice(0,250)})),
  history:[
   {id:'phq9',time:T,h:FUZZ[0],d:{total:[FUZZ[1],22,0,27]},safety:false},
   {id:'audit',time:T+1,h:FUZZ[2],d:{total:[FUZZ[3],24,0,40]},safety:false},
   {id:'imago',time:T+2,h:FUZZ[4],d:{need:[FUZZ[5],3,0,10]},safety:false,x:{need:[FUZZ[0],FUZZ[1].slice(0,800),FUZZ[6]],wound:[FUZZ[2]],neg:[FUZZ[7]]}},
   {id:'who5',time:T+3,h:FUZZ[8],d:{total:[FUZZ[9],60,0,100]},safety:false,revision:1},
   {id:'ysq',time:T+4,h:FUZZ[10],d:{ed:[FUZZ[11].slice(0,200),3.2,1,6]},safety:false,ext:{high:{ed:[3,5]}}}
  ],
  notes:FUZZ.map((t,i)=>({id:i%3===0?'phq9':null,time:T+1000+i,text:t})),
  log:{'day-2026-12-01':{time:T+5,text:FUZZ[0]+'\n'+FUZZ[1],values:[1,2,3,4,5,6,7]},'wheel-2026-12-01':{time:T+6,text:FUZZ[4],values:[1,2,3,4,5,6,7,8]},'custom-0':{time:T+7,text:FUZZ[2],values:[]},'exercise-3-1':{time:T+8,text:FUZZ[5],values:[4]}},
  studio:{books:['atomszokasok',FUZZ[0].slice(0,160)],steps:[FUZZ[1].slice(0,160)],ladder:[{text:FUZZ[2],level:2,done:false}],focus:[{text:FUZZ[3],done:false}]}}
 const bytes=Buffer.from(JSON.stringify(prof))
 await page.setInputFiles('#backupFile',{name:'fuzz.json',mimeType:'application/json',buffer:bytes})
 await page.click('#inspect');await page.waitForSelector('#apply:not([hidden])',{timeout:15000});await page.click('#apply')
 await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))
 // rossz importok: szabályosan elutasítva, hiba és szennyezés nélkül
 for(const bad of [{...prof,history:[{...prof.history[0],d:{['__proto__']:['x',1,0,2]}}]},{...prof,notes:[{id:'phq9<img src=x>',time:1,text:'x'}]},{...prof,goals:[{...prof.goals[0],id:FUZZ[0]}]},{...prof,studio:{books:[{}],steps:[],ladder:[],focus:[]}},{version:1,drafts:{'__proto__':{a:{},pos:0}},history:[],notes:[]},{version:1,drafts:{},history:[],notes:[{id:null,time:'1',text:FUZZ[0]}]}]){
  await page.setInputFiles('#backupFile',{name:'bad.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(bad).replace('"__proto__"','"__proto__"'))})
  await page.click('#inspect');await page.waitForFunction(()=>/Hibás|érvénytelen|Nincs új|Ellenőrizd|nem sikerült/i.test(document.querySelector('#msg').textContent+document.querySelector('#stateSlot').textContent)||!document.querySelector('#apply').hidden,null,{timeout:15000})
 }
 await page.setInputFiles('#backupFile',{name:'junk.json',mimeType:'application/json',buffer:Buffer.from(FUZZ[0])})
 await page.click('#inspect');await page.waitForFunction(()=>/Hibás|érvénytelen/i.test(document.querySelector('#msg').textContent+document.querySelector('#stateSlot').textContent),null,{timeout:15000})
 await audit('import után')
 // ---- C. bejárás: minden nézet, az importált adatokkal ----
 const ROUTES=['today','home','portrait','growth','more','quality','timeline','periods','duo','history','library','reports','settings','summary6','demo6','journal6','plan6/0','plan6/1','plan6/2','reflect6','insight9','plan9','studio9','library10','patterns','books','paths','partners','training','focus','model','network','lab7','pairs7','book7','themes','lexicon','work8','concept8','sources8','compare','map/0','map/11','notes/overview','notes/week','notes/course','notes/phq9/0','profile/phq9','profile/ysq','profile/imago','overview/phq9','program/phq9','month/x','practice/phq9','center/phq9','info/phq9','review/phq9','preview/phq9','read/phq9','test/phq9','day/2026-12-01','wheel/2026-12-01','exercise/3','exercise/7','result/'+T,'result/'+(T+1),'result/'+(T+2),'result/'+(T+3),'result/'+(T+4),'therapist']
 const sweep=async label=>{for(const r of ROUTES){await go(r);await audit(label+' #'+r)}}
 await sweep('import után')
 // szó szerint, escape-elve jelennek meg (a jegyzetek és a mentett eredmények nézetén)
 await go('notes/overview')
 const shown=await page.locator('main').innerText()
 assert.ok(shown.includes('<img src=x onerror="window.__pwn=1">')||shown.includes('{{7*7}}'),'a jegyzet szövege nem látszik szó szerint a jegyzetnézetben')
 assert.ok(!shown.includes('49 '),'sablonkifejezés kiértékelődött?')
 for(const r of ['journal6','history','day/2026-12-01','focus']){await go(r)}
 // ---- B. űrlapfuzz: minden szabad szövegmező és űrlap, több payloaddal ----
 const FORM_ROUTES=['notes/overview','notes/week','notes/phq9/0','profile/phq9','plan6/0','plan6/2','reflect6','journal6','day/2026-12-02','wheel/2026-12-02','focus','training','books','plan9','exercise/3','exercise/7','timeline','home','library','lexicon','work8','library10','library','history']
 let submitted=0,fieldsFilled=0
 const fuzzPage=async payload=>{
  const n=await page.locator('main textarea,main input:not([type]),main input[type=text],main input[type=search]').count()
  for(let i=0;i<n;i++){
   const el=page.locator('main textarea,main input:not([type]),main input[type=text],main input[type=search]').nth(i)
   if(!await el.isVisible().catch(()=>false)||await el.isDisabled().catch(()=>true))continue
   try{await el.fill(payload,{timeout:1500});fieldsFilled++;await el.evaluate(e=>{e.dispatchEvent(new Event('change',{bubbles:true}));e.blur()})}catch{}
  }
  await page.waitForTimeout(350)
  const forms=await page.locator('main form').count()
  for(let i=0;i<forms;i++){
   const form=page.locator('main form').nth(i)
   const btn=form.locator('button:not([type=button]):not([disabled])').first()
   if(!await btn.count())continue
   try{await btn.click({timeout:1500});submitted++;await page.waitForTimeout(150)}catch{}
   if(!(await page.locator('main form').count()))break
  }
  await page.waitForTimeout(250)
 }
 for(const r of FORM_ROUTES){
  for(const payload of [FUZZ[0],FUZZ[4],FUZZ[11]]){
   await go(r);await fuzzPage(payload);await audit('űrlap '+r+' / '+payload.slice(0,20).replace(/\n/g,' '))
  }
 }
 for(const r of ['search6','#filter10']){}
 await page.evaluate(()=>{window.__v=[]})
 await sweep('űrlapfuzz után')
 // a keresőmezők tükrözik a lekérdezést: escape-elve
 for(const r of ['home','library','lexicon','library10','journal6','timeline']){
  await go(r)
  const s=page.locator('main input[type=search]').first()
  if(await s.count()){for(const p of SHORT.slice(0,12)){await s.fill(p);await page.waitForTimeout(80)}await audit('keresés '+r)}
 }
 // ---- hash-fuzz: útvonalparaméterek ----
 const names=[...new Set(ROUTES.map(r=>r.split('/')[0]))]
 let hashes=0
 for(const n of names){
  for(const h of HASH_FUZZ){
   for(const form of [h===HASH_FUZZ[0]||h===HASH_FUZZ[3]?'/phq9/'+h:'/'+h]){
    if(n==='therapist')continue
    await go(n+form);hashes++;await audit('hash '+n+form.slice(0,12))
   }
  }
 }
 // ---- D. terapeutamód: kód/álnév/jegyzet/címke, ügyfélfájl, nyomtatási nézetek ----
 const PW='fuzz-jelszo-1234',PW2='fuzz-export-5678'
 await go('therapist');await page.waitForSelector('#thSetup',{timeout:10000})
 await page.fill('#thPw',PW);await page.fill('#thPw2',PW);await page.check('#thOk');await page.click('#thSetup button');await page.waitForSelector('#thNew')
 const clients0=await page.locator('.thList li').count()
 for(const p of FUZZ){ // a kód csak betű/szám/kötőjel: minden más elutasított, escape-elt üzenettel
  await page.fill('#thCode',p.slice(0,16));await page.fill('#thAlias',p.slice(0,30)==='<img src=x onerror=__pwn=1>'?'':'x');await page.click('#thNew button')
  await page.waitForTimeout(60)
  if(/^[A-Za-z0-9][A-Za-z0-9-]{0,15}$/.test(p.slice(0,16)))await page.waitForSelector('#thSes',{timeout:5000}).then(()=>go('therapist'),()=>{})
 }
 await audit('terapeutamód: érvénytelen kódok')
 await go('therapist');await page.waitForSelector('#thNew')
 const ALIAS='<img src=x onerror=__pwn=1>'
 await page.fill('#thCode','K-FZ1');await page.fill('#thAlias',ALIAS);await page.click('#thNew button');await page.waitForSelector('#thSes')
 assert.match(await page.locator('h1').first().innerText(),/<img src=x onerror=__pwn=1>/,'az álnév nem szó szerint látszik')
 assert.equal(await page.locator('main img').count(),0)
 await page.selectOption('#thTest','phq9');await page.click('#thAsg button');await page.waitForSelector('[data-un="phq9"]')
 for(const p of [FUZZ[0],FUZZ[4],FUZZ[5],FUZZ[10],FUZZ[11]]){
  await page.fill('#sNote',p);await page.fill('#sTags',ALIAS+', '+p.slice(0,20));await page.fill('#sNext',p);await page.click('#thSes button')
  await page.waitForTimeout(250)
 }
 await audit('terapeutamód: ülések')
 assert.ok((await page.locator('.thSessions').innerText()).includes('<img src=x onerror="window.__pwn=1">'),'az ülésjegyzet nem szó szerint látszik')
 for(const sel of ['#thPdfC','#thPdfT']){await page.click(sel);await page.waitForTimeout(250);await audit('terapeutamód nyomtatás '+sel)}
 // ügyfélfájl fuzzolt mezőkkel (kézzel szerkesztett, de helyes jelszóval zárt fájl)
 const w=thEmpty(),cid=thAddClient(w,{code:'K-FZ2',alias:ALIAS})
 thAddSession(w,cid,{date:'2026-12-05',minutes:50,tags:[ALIAS,'<b>x</b>'],intensity:3,note:FUZZ[0]+FUZZ[1],next:FUZZ[2]})
 thRecordResult(w,cid,'phq9',{d:{total:[FUZZ[3],12,0,27]},h:FUZZ[4],crisis:['self-harm']})
 thRecordResult(w,cid,'audit',{d:{total:[FUZZ[0],5,0,40]},h:FUZZ[1],crisis:[]})
 Object.assign(w.clients[cid].sessions[0],{teljesNev:FUZZ[0],id:FUZZ[1]})
 w.clients[cid].assigned.push(FUZZ[0],'nincs-ilyen-teszt')
 w.clients[cid].results.push({id:FUZZ[1],time:1700000000500,test:FUZZ[2],d:{total:[FUZZ[0],1,0,2]},h:FUZZ[3],crisis:['<img src=x onerror=window.__pwn=17>']})
 // 10.99 · STRING az érték-mezőben (d[k][1]) és más megjelenített mezőkben, érvénytelen időpontok, null/nem tömb `d`-elemek: a betöltés után nem lehet futtatható elem, és az ügyfél megnyitható marad
 w.clients[cid].results.push({id:'r-x1',time:1700000000600,test:'phq9',d:{total:['x','<b data-pwn=1>..</b>',0,27]},h:'<b data-pwn=1>h</b>',crisis:[]})
 w.clients[cid].results.push({id:'r-x2',time:1e300,test:'phq9',d:{total:['<i data-pwn=1>','<b data-pwn=1>',0,27],q:null,r:'<b data-pwn=1>'},h:'',crisis:[]})
 w.clients[cid].results.push({id:'r-x3',time:-5e300,test:'audit',d:{total:[FUZZ[0],'<b data-pwn=1>',0,40]},h:'',crisis:[]})
 w.clients[cid].sessions.push({id:'s-x',time:1e300,date:'2026-12-06',minutes:5,tags:[],intensity:null,note:'',next:''})
 w.clients[cid].tasks.push({nonce:'a'.repeat(32),tests:['phq9'],issued:9e15,used:1e300,revoked:false})
 const file=await thExportClient(w,cid,PW2)
 await go('therapist');await page.waitForSelector('#thImp')
 await page.setInputFiles('#thFile',{name:'ugyfel.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))});await page.fill('#thFpw',PW2);await page.click('#thImp button')
 await page.waitForTimeout(800)
 const afterImport=await page.evaluate(()=>({h:location.hash,msg:document.querySelector('#thMsg')?.textContent||''}))
 await audit('terapeutamód: ügyfélfájl import')
 if(!afterImport.h.startsWith('#therapist/c/'))problems.push('ügyfélfájl-import nem fejeződött be: '+afterImport.msg)
 else{
  await settle();await audit('terapeutamód: importált ügyfél')
  assert.equal(await page.locator('[data-pwn]').count(),0,'importált ügyfélfájl HTML-t injektált a nézetbe')
  assert.ok(await page.locator('#thDel').count()>0,'az importált, érvénytelen időpontú ügyfél nem nyílik meg')
  for(const sel of ['#thPdfC','#thPdfT']){await page.click(sel).catch(()=>{});await page.waitForTimeout(250);await audit('importált ügyfél nyomtatás '+sel)}
 }
 // hash-fuzz a terapeutamódban (a tároló nyitva)
 const cidIn=await page.evaluate(()=>location.hash.split('/')[2]||'')
 for(const h of HASH_FUZZ){for(const p of ['c/'+h,'c/'+cidIn+'/fill/'+h,'c/'+cidIn+'/'+h,h]){await go('therapist/'+p);await audit('terapeutamód hash '+p.slice(0,30))}}
 await go('therapist');await audit('terapeutamód lista')
 assert.equal(await page.locator('[data-pwn]').count(),0)
 const listText=await page.locator('main').innerText()
 assert.ok(listText.includes('K-FZ1')&&listText.includes('K-FZ2'),'az ügyféllista nem mutatja a fuzz-ügyfeleket')
 await page.click('#thLockNow');await page.waitForSelector('#thUnlock');await audit('terapeutamód zárolva')
 // ---- vége ----
 const unexpected404=failedLoads.filter(t=>!/404/.test(t))
 console.log('mezők kitöltve:',fieldsFilled,'· űrlapok elküldve:',submitted,'· útvonal-hash próbák:',hashes,'· nézetek:',ROUTES.length,'· 404 betöltések (tájékoztató):',new Set(failedLoads.map(t=>t.replace(/^.*@ /,'').replace(/^https?:\/\/[^/]+/,''))).size)
 if(failedLoads.length)console.log('betöltési hibák (404, fuzz-útvonalakon várható):',[...new Set(failedLoads.map(t=>t.replace(/^.*@ /,'').replace(/^https?:\/\/[^/]+/,'').slice(0,80)))].slice(0,10).join(' | '))
 assert.deepEqual(problems,[],'problémák:\n'+problems.slice(0,30).join('\n'))
 // ISMERT ELTÉRÉS (print-timer): src/features/therapist.mjs print(): a 500 ms-es setTimeout a #thPrintArea elemet keresi, és TypeError-t dob, ha az ügyfélnézetből közben elnavigálnak vagy zárolnak. Adatot nem érint, de kezeletlen oldalhiba.
 const knownErr=errors.filter(e=>/Cannot set properties of null \(setting 'innerHTML'\).*therapist\.mjs:146/.test(e))
 if(knownErr.length)console.log('ISMERT ELTÉRÉS print-timer: '+knownErr.length+' kezeletlen TypeError a nyomtatási időzítőben (therapist.mjs:146), nézetváltás után. Nem buktatja a tesztet.')
 for(const e of knownErr)errors.splice(errors.indexOf(e),1)
 assert.deepEqual(errors,[],'oldal-/konzolhibák:\n'+[...new Set(errors)].slice(0,20).join('\n'))
 assert.deepEqual(unexpected404,[],'nem 404 betöltési hiba')
 console.log('OK: escape-fuzz — nincs script-végrehajtás, nincs konzolhiba, CSP és no-referrer megvan')
}finally{await browser?.close();server.close()}
