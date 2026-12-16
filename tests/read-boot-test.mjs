// 10.51 · a korai olvashatósági szkript (read-boot.js): a <head>-ben külső fájl (a CSP nem enged inline szkriptet), viselkedése Node-ban szimulálva (nincs böngésző).
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {rpNormalize,rpContrastOn} from '../src/features/read-prefs.mjs'
let fail=0
const ok=(c,m)=>{if(!c){fail++;console.log('HIBA: '+m)}}
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const boot=readFileSync(new URL('../read-boot.js',import.meta.url),'utf8')
ok(html.indexOf('<script src="read-boot.js"></script>')>0&&html.indexOf('read-boot.js')<html.indexOf('style.css')&&html.indexOf('read-boot.js')<html.indexOf('app.mjs'),'a szkript a stíluslap és az app előtt fut')
ok(!/<script(?![^>]*\ssrc=)[^>]*>/.test(html),'nincs inline szkript az index.html-ben')
ok(/script-src 'self';/.test(html),'a CSP script-src csak self')
ok(readFileSync(new URL('../sw.js',import.meta.url),'utf8').includes('"./read-boot.js"'),'a sw.js gyorsítótárazza')
ok(boot.length<1200,'a szkript kicsi: '+boot.length+' bájt')
function run(stored,more){
 const attrs={}
 const doc={documentElement:{setAttribute:(k,v)=>{attrs[k]=String(v)}}}
 const mq=q=>({matches:/contrast: more/.test(q)&&more,addEventListener:()=>{}})
 vm.runInNewContext(boot,{document:doc,window:{matchMedia:mq},matchMedia:mq,localStorage:{getItem:()=>stored}})
 return attrs
}
const cases=[[null,false],[null,true],['{"fs":115,"lh":1,"hc":"off"}',true],['{"fs":130,"lh":2,"hc":"on"}',false],['{"fs":999,"lh":7,"hc":"x"}',false],['nem json',true],['{"fs":"130"}',false]]
for(const [stored,more] of cases){
 const a=run(stored,more),p=rpNormalize(stored)
 ok(a['data-fs']==String(p.fs)&&a['data-lh']==String(p.lh)&&a['data-hc']===(rpContrastOn(p,more)?'on':'off'),`${stored} / more=${more}: ${JSON.stringify(a)} ≠ ${JSON.stringify(p)}`)
}
ok(rpNormalize({fs:115}).hc==='auto'&&rpNormalize(null).fs===100,'alapérték 100 / 0 / auto')
if(fail){console.log(fail+' hiba');process.exit(1)}
console.log(`read-boot-test: ${boot.length} bájt, ${cases.length} állapot egyezik a normalizálóval, nincs inline szkript`)
