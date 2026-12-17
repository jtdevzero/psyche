// 10.82 · Képpár-regresszió (kézi átnézésre, nem CI-kapu): azonos fiktív adattal készült képernyőképek a referenciával összevetve.
//   node tools/visual-pairs.mjs --update   új referencia (tests/visual/*.png); a képeket EMBER nézze át, mielőtt commitolod
//   node tools/visual-pairs.mjs            összevetés; az eltérő képek a tests/visual/_diff/ mappába kerülnek (nincs automatikus frissítés)
// Rögzített: Chromium, 390×800, magyar nyelv, csökkentett mozgás, rögzített óra; világos és sötét téma. Más böngészőmotorral/betűkészlettel az eltérés várható.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {startServer,launch} from '../tests/lib-browser.mjs'
import {seed,T0} from '../tests/lib-routes.mjs'
const dir=fileURLToPath(new URL('../tests/visual/',import.meta.url)),update=process.argv.includes('--update'),TOL=0.002
const srv=await startServer(),browser=await launch(),report=[]
const base={version:1,drafts:{},favorites:[],goals:[],history:[],notes:[]}
const upload=async(page,f)=>{await page.goto(srv.url+'#settings');await page.waitForSelector('#backupFile');await page.setInputFiles('#backupFile',{name:'m.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(f))});await page.click('#inspect');await page.waitForFunction(()=>document.querySelector('#preview').textContent);if(!await page.locator('#apply').isHidden()&&await page.locator('#apply').isEnabled()){await page.click('#apply');await page.waitForFunction(()=>document.querySelector('#msg').textContent.includes('frissült'))}}
const shots=[
 {name:'kezdolap',scheme:'light',run:async p=>{await seed(p,srv.url);await p.goto(srv.url+'#today');await p.waitForSelector('.welcome')}},
 {name:'ysq-leghosszabb-tetel',scheme:'light',run:async p=>{await upload(p,{...base,drafts:{ysq:{a:{},pos:22,updated:1}}});await p.goto(srv.url+'#test/ysq');await p.reload();await p.waitForSelector('#optgroup .option')}},
 {name:'reszpontok',scheme:'light',run:async p=>{await upload(p,{...base,drafts:{who5:{a:{1:3,2:4,3:2},pos:3,updated:1}}});await p.goto(srv.url+'#test/who5');await p.reload();await p.waitForSelector('#partsBtn');await p.click('#partsBtn');await p.waitForFunction(()=>document.querySelector('#liveScores div').textContent.length>10)}},
 {name:'reszpontok-sotet',scheme:'dark',run:async p=>{await upload(p,{...base,drafts:{who5:{a:{1:3,2:4,3:2},pos:3,updated:1}}});await p.goto(srv.url+'#test/who5');await p.reload();await p.waitForSelector('#partsBtn');await p.click('#partsBtn');await p.waitForFunction(()=>document.querySelector('#liveScores div').textContent.length>10)}},
 {name:'eredmeny',scheme:'light',run:async p=>{await seed(p,srv.url);await p.goto(srv.url+'#result/'+T0);await p.waitForSelector('.ysqboard10')}},
 {name:'eredmeny-sotet',scheme:'dark',run:async p=>{await seed(p,srv.url);await p.goto(srv.url+'#result/'+T0);await p.waitForSelector('.ysqboard10')}},
 {name:'ed-fejezet',scheme:'light',run:async p=>{await p.goto(srv.url+'#chapter9/ysq/ed');await p.waitForSelector('#md10')}},
 {name:'import-utkozes',scheme:'light',run:async p=>{await upload(p,{...base,drafts:{who5:{a:{1:0,2:1},pos:0,updated:1}}});await upload(p,{...base,drafts:{who5:{a:{1:1,3:1},pos:0,updated:1}}});await p.waitForSelector('#draftConf select')}}
]
const diff=(page,a,b)=>page.evaluate(async([a,b])=>{const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src='data:image/png;base64,'+s});const [x,y]=await Promise.all([load(a),load(b)])
 if(x.width!==y.width||x.height!==y.height)return {size:true,ratio:1}
 const c=n=>{const k=document.createElement('canvas');k.width=x.width;k.height=x.height;const g=k.getContext('2d');g.drawImage(n,0,0);return g.getImageData(0,0,x.width,x.height).data}
 const p=c(x),q=c(y);let d=0;for(let i=0;i<p.length;i+=4)if(Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2])>48)d++
 return {size:false,ratio:d/(p.length/4)}},[a,b])
try{
 await mkdir(dir+'_diff',{recursive:true})
 for(const s of shots){
  const ctx=await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce',colorScheme:s.scheme,locale:'hu-HU',timezoneId:'Europe/Budapest'})
  const page=await ctx.newPage();await page.clock?.install({time:new Date(T0+3600e3)})
  await s.run(page);await page.waitForTimeout(400)
  const buf=await page.screenshot({fullPage:false,animations:'disabled'}),file=dir+s.name+'.png'
  if(update||!existsSync(file)){await writeFile(file,buf);report.push(`${s.name}: ${update?'frissítve':'új referencia'}`)}
  else{
   const ref=await readFile(file),cmp=await ctx.newPage(),r=await diff(cmp,ref.toString('base64'),buf.toString('base64'))
   if(r.size||r.ratio>TOL){await writeFile(dir+'_diff/'+s.name+'.png',buf);report.push(`${s.name}: ELTÉRÉS ${r.size?'(méret)':(r.ratio*100).toFixed(2)+' %'} → tests/visual/_diff/${s.name}.png`);process.exitCode=1}
   else report.push(`${s.name}: egyezik (${(r.ratio*100).toFixed(2)} %)`)
  }
  await ctx.close()
 }
 console.log(report.join('\n'))
}finally{await browser.close();await srv.close?.()}
