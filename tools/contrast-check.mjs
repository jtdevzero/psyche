#!/usr/bin/env node
// Kontrasztmérés: a style.css tokenpárjait (szöveg/háttér, sáv/háttér, fókusz, krízisblokk)
// mindkét témában kiszámolja (WCAG 2.x relatív fényesség). AA alatti pár: hiba, kilépési kód 1.
// Függőség nélküli; a tests/contrast-test.mjs ugyanezt a modult használja.
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'
const root=join(dirname(fileURLToPath(import.meta.url)),'..')

// ---- szín ----
export function parseHex(s){
 const m=/^#([0-9a-f]{3,8})$/i.exec(String(s).trim())
 if(!m)throw new Error('nem hex szín: '+s)
 let h=m[1]
 if(h.length===3||h.length===4)h=[...h].map(c=>c+c).join('')
 if(h.length!==6&&h.length!==8)throw new Error('hibás hex: '+s)
 return {r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16),a:h.length===8?parseInt(h.slice(6,8),16)/255:1}
}
const lin=c=>{c/=255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4}
export const luminance=({r,g,b})=>0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b)
export function ratio(a,b){
 const la=luminance(a),lb=luminance(b)
 return (Math.max(la,lb)+0.05)/(Math.min(la,lb)+0.05)
}
const over=(f,b)=>f.a>=1?f:{r:f.r*f.a+b.r*(1-f.a),g:f.g*f.a+b.g*(1-f.a),b:f.b*f.a+b.b*(1-f.a),a:1}

// ---- style.css tokenek ----
// Szabály: {sel, decl:{--tok:érték}}; csak a sima (egyszerű) szelektorok érdekesek.
export function parseRules(css){
 css=css.replace(/\/\*[\s\S]*?\*\//g,'')
 const rules=[],re=/([^{}@][^{}]*)\{([^{}]*)\}/g
 let m
 while((m=re.exec(css))){
  const decl={}
  for(const d of m[2].split(';')){
   const i=d.indexOf(':')
   if(i<0)continue
   decl[d.slice(0,i).trim()]=d.slice(i+1).replace(/!important/,'').trim()
  }
  for(const sel of m[1].split(','))rules.push({sel:sel.trim().replace(/\s+/g,' '),decl})
 }
 return rules
}
// Téma → szelektorok, az alacsonyabb specificitástól a magasabbig; a későbbi felülír.
// Az alkalmazás három témát küld (porcelain = világos, obsidian és aurora = sötét, a body.dark osztállyal).
const THEMES={
 porcelain:{label:'porcelain (világos)',base:['body',':root','body[data-theme=porcelain]'],board:['.board10'],dom:s=>['.board10 [data-dom]',`.board10 [data-dom="${s}"]`]},
 obsidian:{label:'obsidian (sötét)',base:['body',':root','body.dark','body[data-theme=obsidian]'],board:['.board10','body.dark .board10'],dom:s=>['.board10 [data-dom]',`.board10 [data-dom="${s}"]`,`body.dark .board10 [data-dom="${s}"]`]},
 aurora:{label:'aurora (sötét)',base:['body',':root','body.dark','body[data-theme=aurora]'],board:['.board10','body.dark .board10'],dom:s=>['.board10 [data-dom]',`.board10 [data-dom="${s}"]`,`body.dark .board10 [data-dom="${s}"]`]},
 // 10.51 · nagy kontraszt mód (html[data-hc=on]): ugyanazok a párok, a nagy kontraszt tokenjeivel
 'porcelain-hc':{label:'porcelain + nagy kontraszt',base:['body',':root','body[data-theme=porcelain]','html[data-hc=on] body'],board:['.board10','html[data-hc=on] .board10'],dom:s=>['.board10 [data-dom]',`.board10 [data-dom="${s}"]`,'html[data-hc=on] .board10 [data-dom]']},
 'obsidian-hc':{label:'obsidian + nagy kontraszt',base:['body',':root','body.dark','body[data-theme=obsidian]','html[data-hc=on] body','html[data-hc=on] body.dark'],board:['.board10','body.dark .board10','html[data-hc=on] .board10','html[data-hc=on] body.dark .board10'],dom:s=>['.board10 [data-dom]',`.board10 [data-dom="${s}"]`,`body.dark .board10 [data-dom="${s}"]`,'html[data-hc=on] .board10 [data-dom]','html[data-hc=on] body.dark .board10 [data-dom]']},
 'aurora-hc':{label:'aurora + nagy kontraszt',base:['body',':root','body.dark','body[data-theme=aurora]','html[data-hc=on] body','html[data-hc=on] body.dark'],board:['.board10','body.dark .board10','html[data-hc=on] .board10','html[data-hc=on] body.dark .board10'],dom:s=>['.board10 [data-dom]',`.board10 [data-dom="${s}"]`,`body.dark .board10 [data-dom="${s}"]`,'html[data-hc=on] .board10 [data-dom]','html[data-hc=on] body.dark .board10 [data-dom]']}
}
function collect(rules,sels){
 const out={}
 for(const sel of sels)for(const r of rules)if(r.sel===sel)Object.assign(out,r.decl)
 return out
}
function resolve(v,env,depth=0){
 if(depth>8)throw new Error('körkörös token: '+v)
 const m=/^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)$/.exec(String(v).trim())
 if(!m)return String(v).trim()
 const val=env[m[1]]
 if(val!=null)return resolve(val,env,depth+1)
 if(m[2])return resolve(m[2],env,depth+1)
 throw new Error('ismeretlen token: '+m[1])
}
const lastHex=v=>{const m=String(v||'').match(/#[0-9a-f]{3,8}\b/gi);return m?m.at(-1):undefined}
export function themeEnv(css,theme,dom){
 const rules=parseRules(css),T=THEMES[theme]
 const env=collect(rules,T.base)
 // az alap szöveg- és háttérszín nem token: a body színe, illetve háttere (gradiensnél az utolsó hexa)
 const bodyDecl=collect(rules,T.base)
 env['--page']=lastHex(bodyDecl.background)
 env['--text']=lastHex(bodyDecl.color)
 // a tartományszínek a .board10 hatókörben élnek; ezek a felület- és sínszínek fölé kerülnek
 Object.assign(env,collect(rules,T.board))
 if(dom)Object.assign(env,collect(rules,T.dom(dom)))
 return env
}
const val=(env,name)=>{
 const raw=name.startsWith('#')?name:resolve('var('+name+')',env)
 return parseHex(raw)
}

// ---- mérendő párok ----
// [név, előtér, háttér, küszöb, [tartományok]] – a küszöb a WCAG 2.2 AA szerint: 4.5 szöveg, 3 nagy szöveg/nem szöveges elem.
const DOMS=['I','II','III','IV','V']
const PAIRS=[
 ['szöveg / oldalháttér','--text','--page',4.5],
 ['szöveg / kártyafelület','--text','--surface',4.5],
 ['halvány szöveg / oldalháttér','--muted','--page',4.5],
 ['halvány szöveg / kártyafelület','--muted','--surface',4.5],
 ['kiemelő szín (hivatkozás) / oldalháttér','--blue','--page',4.5],
 ['kiemelő szín (hivatkozás) / kártyafelület','--blue','--surface',4.5],
 ['aktív választó (nyelv): felület / kiemelő szín háttér','--surface','--blue',4.5],
 ['sávérték (jade) szám / kártyafelület','--jade6','--surface',4.5],
 ['sávjelölő (jade) / kártyafelület','--jade6','--surface',3],
 ['arany szöveg / kártyafelület','--gold6','--surface',4.5],
 ['radar rácsvonal / kártyafelület','--radar-grid','--surface',3],
 ['radar rácsvonal / halvány háttér (mist)','--radar-grid','--mist6',3],
 ['sávsín (üres) / kártyafelület','--line','--surface',1.0,'info'],
 ['fókuszgyűrű / oldalháttér','--focus','--page',3],
 ['fókuszgyűrű / kártyafelület','--focus','--surface',3],
 ['krízisblokk szöveg / háttér','--crisis-text','--crisis-bg',4.5],
 ['krízisblokk hivatkozás, telefonszám / háttér','--crisis-link','--crisis-bg',4.5],
 ['krízisblokk jelzősáv, ikon / háttér','--crisis-edge','--crisis-bg',3],
 ['krízisblokk jelzősáv / oldalháttér','--crisis-edge','--page',3],
 ['krízisblokk háttér / oldalháttér (elkülönülés)','--crisis-bg','--page',1.0,'info']
]
const DOM_PAIRS=[
 ['tartományszín (sáv) / kártyafelület','--dom','--surface',3],
 ['tartományszín (sáv) / üres sín','--dom','--line',3],
 ['tartományszöveg (érték) / kártyafelület','--domt','--surface',4.5]
]
// A sávokra rakott minta metszőszíne a kártyafelület: a mintás sáv szürkeárnyalatban is elkülönül az üres sínétől.
export function measure(css=readFileSync(join(root,'style.css'),'utf8')){
 const rows=[]
 for(const theme of Object.keys(THEMES)){
  const env=themeEnv(css,theme)
  for(const [name,fg,bg,min,kind] of PAIRS){
   let f,b
   try{b=val(env,bg);f=val(env,fg)}catch(e){rows.push({theme,name,fg,bg,min,error:e.message,pass:false});continue}
   f=over(f,b);const r=ratio(f,b)
   rows.push({theme,name,fg,bg,min,ratio:r,pass:kind==='info'||r>=min,info:kind==='info'})
  }
  for(const d of DOMS){
   const e2=themeEnv(css,theme,d)
   for(const [name,fg,bg,min] of DOM_PAIRS){
    try{const b=val(e2,bg),f=over(val(e2,fg),b),r=ratio(f,b);rows.push({theme,name:name+' ['+d+']',fg,bg,min,ratio:r,pass:r>=min})}
    catch(e){rows.push({theme,name:name+' ['+d+']',fg,bg,min,error:e.message,pass:false})}
   }
  }
 }
 return rows
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const rows=measure()
 let bad=0
 for(const r of rows){
  const t=THEMES[r.theme].label.padEnd(0)
  if(r.error){bad++;console.log(`HIBA  ${t.padEnd(21)} ${r.name}: ${r.error}`);continue}
  if(!r.pass)bad++
  console.log(`${r.pass?'ok   ':'ALATT'} ${t.padEnd(21)} ${r.ratio.toFixed(2).padStart(6)}:1  (min ${r.min})  ${r.name}${r.info?'  [tájékoztató]':''}`)
 }
 const real=rows.filter(r=>!r.error&&!r.info)
 const low=real.reduce((a,b)=>a.ratio<b.ratio?a:b)
 const lowBy=th=>real.filter(r=>r.theme===th).reduce((a,b)=>(a.ratio-a.min)<(b.ratio-b.min)?a:b)
 console.log(`\n${rows.length} pár, ${bad} hiba. Legkisebb arány: ${low.ratio.toFixed(2)}:1 (${THEMES[low.theme].label}: ${low.name}).`)
 for(const th of Object.keys(THEMES)){const w=lowBy(th);console.log(`  legszűkebb tartalék, ${THEMES[th].label}: ${w.ratio.toFixed(2)}:1 / ${w.min} – ${w.name}`)}
 process.exit(bad?1:0)
}
