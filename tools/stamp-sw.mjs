// A service worker gyorsítótár-neve a gyorsítótárazott fájlok tartalom-hash-éből készül, kézzel nem kell léptetni.
// Használat: node tools/stamp-sw.mjs            (átírja a sw.js első sorát)
//            node tools/stamp-sw.mjs --check    (hibával lép ki, ha elavult, vagy ha hiányzik egy importált fájl az asset-listából)
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname,join,normalize} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=join(dirname(fileURLToPath(import.meta.url)),'..')
const swPath=join(root,'sw.js')
let sw=readFileSync(swPath,'utf8')
// a magyar fejezetcsomagok (src/generated/ch-<kérdőív>.mjs) dinamikus importtal töltődnek, ezért a listába külön kerülnek (jelölt blokk)
const packs=readdirSync(join(root,'src/generated')).filter(f=>/^ch-[a-z0-9]+\.mjs$/.test(f)).sort().map(f=>'  "./src/generated/'+f+'",')
// a sw.js asset-listája tiszta JSON-szerű tömb (az analysis-test is JSON-ként olvassa), ezért nincs benne jelölő komment: a csomag-sorok a chapters.mjs után állnak
const packLine=/^  "\.\/src\/generated\/ch-[a-z0-9]+\.mjs",\n/gm
const withPacks=sw.replace(packLine,'').replace('  "./src/generated/chapters.mjs",\n',m=>m+packs.join('\n')+'\n')
// a loader.mjs `sources` táblájának content/*.mjs moduljait dinamikus import tölti, ezért a statikus gráfban nem látszanak: az asset-listába automatikusan kerülnek
const loaderText=readFileSync(join(root,'loader.mjs'),'utf8')
const loaderBlock=loaderText.match(/const sources=\{([\s\S]*?)\n\}/)
if(!loaderBlock)throw new Error('loader.mjs: nem található a sources tábla')
const loaderMods=[...new Set([...loaderBlock[1].matchAll(/:\s*"([^"]+\.mjs)"/g)].map(x=>'./content/'+x[1]))].sort()
let withMods=withPacks
const missingMods=loaderMods.filter(f=>!withMods.includes('  "'+f+'",\n'))
if(missingMods.length){
 const lastContent=[...withMods.matchAll(/^  "\.\/content\/[a-z0-9-]+\.mjs",\n/gm)].pop()
 if(!lastContent)throw new Error('sw.js: nincs content/*.mjs sor, ahová a hiányzó modulok kerülhetnének')
 const at=lastContent.index+lastContent[0].length
 withMods=withMods.slice(0,at)+missingMods.map(f=>'  "'+f+'",\n').join('')+withMods.slice(at)
}
const packsStale=withMods!==sw
sw=withMods
const m=sw.match(/const assets=\[([\s\S]*?)\n\]/)
if(!m)throw new Error('sw.js: nem található az assets lista')
const assets=[...m[1].matchAll(/"([^"]+)"/g)].map(x=>x[1])
const files=assets.filter(a=>a!=='./').map(a=>normalize(a))
const errors=[]
for(const f of files)if(!existsSync(join(root,f)))errors.push('hiányzó asset: '+f)
// minden, az app.mjs-ből statikusan elérhető helyi modul legyen az asset-listában (offline működés)
const seen=new Set(),queue=['app.mjs'],order=[]
while(queue.length){
 const f=queue.shift();if(seen.has(f)||!existsSync(join(root,f)))continue;seen.add(f);order.push(f)
 const text=readFileSync(join(root,f),'utf8')
 for(const x of text.matchAll(/(?:^|\n)\s*(?:import|export)[^'"\n]*?from\s*['"](\.[^'"]+)['"]|(?:^|\n)\s*import\s*['"](\.[^'"]+)['"]/g)){
  const spec=x[1]||x[2];queue.push(normalize(join(dirname(f),spec)))
 }
}
for(const f of seen)if(!files.includes(f))errors.push('az asset-listából hiányzik: '+f)
for(const f of loaderMods)if(!files.includes(normalize(f)))errors.push('az asset-listából hiányzik a loader által töltött modul: '+f)
// index.html: modulepreload a teljes statikus importgráfra, hogy a böngésző ne láncban (importról importra) töltse a ~45 modult
const indexPath=join(root,'index.html')
const indexHtml=readFileSync(indexPath,'utf8')
const preloadBlock=/(<!-- preload:start[^\n]*-->\n)[\s\S]*?(<!-- preload:end -->)/
if(!preloadBlock.test(indexHtml))errors.push('index.html: hiányzik a preload jelölt blokk')
const indexNext=indexHtml.replace(preloadBlock,(_,a,z)=>a+order.map(f=>'<link rel="modulepreload" href="'+(f==='app.mjs'?'':'./')+f+'">\n').join('')+z)
if(!process.argv.includes('--check')&&indexNext!==indexHtml&&!errors.length)writeFileSync(indexPath,indexNext)
const hash=createHash('sha256')
for(const f of [...files].sort())if(existsSync(join(root,f)))hash.update(f+'\0').update(readFileSync(join(root,f))).update('\0')
const name='psyche-static-'+hash.digest('hex').slice(0,12)
const original=readFileSync(swPath,'utf8')
const next=sw.replace(/^const cacheName='[^']*'/,"const cacheName='"+name+"'")
if(process.argv.includes('--check')){
 if(indexNext!==indexHtml)errors.push('index.html modulepreload-listája elavult, futtasd: node tools/stamp-sw.mjs')
 if(packsStale)errors.push('sw.js fejezetcsomag-listája elavult, futtasd: node tools/stamp-sw.mjs')
 if(next!==original)errors.push('sw.js gyorsítótár-neve elavult, futtasd: node tools/stamp-sw.mjs')
 if(errors.length){console.error('HIBA:\n - '+errors.join('\n - '));process.exit(1)}
 console.log('stamp-sw: rendben ('+name+', '+files.length+' asset)')
}else{
 if(errors.length){console.error('HIBA:\n - '+errors.join('\n - '));process.exit(1)}
 if(next!==original)writeFileSync(swPath,next)
 console.log('stamp-sw: '+name+' ('+files.length+' asset)')
}
