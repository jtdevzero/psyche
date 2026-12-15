// A service worker gyorsítótár-neve a gyorsítótárazott fájlok tartalom-hash-éből készül, kézzel nem kell léptetni.
// Használat: node tools/stamp-sw.mjs            (átírja a sw.js első sorát)
//            node tools/stamp-sw.mjs --check    (hibával lép ki, ha elavult, vagy ha hiányzik egy importált fájl az asset-listából)
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname,join,normalize} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=join(dirname(fileURLToPath(import.meta.url)),'..')
const swPath=join(root,'sw.js')
const sw=readFileSync(swPath,'utf8')
const m=sw.match(/const assets=\[([\s\S]*?)\n\]/)
if(!m)throw new Error('sw.js: nem található az assets lista')
const assets=[...m[1].matchAll(/"([^"]+)"/g)].map(x=>x[1])
const files=assets.filter(a=>a!=='./').map(a=>normalize(a))
const errors=[]
for(const f of files)if(!existsSync(join(root,f)))errors.push('hiányzó asset: '+f)
// minden, az app.mjs-ből statikusan elérhető helyi modul legyen az asset-listában (offline működés)
const seen=new Set(),queue=['app.mjs']
while(queue.length){
 const f=queue.pop();if(seen.has(f)||!existsSync(join(root,f)))continue;seen.add(f)
 const text=readFileSync(join(root,f),'utf8')
 for(const x of text.matchAll(/(?:^|\n)\s*(?:import|export)[^'"\n]*?from\s*['"](\.[^'"]+)['"]|(?:^|\n)\s*import\s*['"](\.[^'"]+)['"]/g)){
  const spec=x[1]||x[2];queue.push(normalize(join(dirname(f),spec)))
 }
}
for(const f of seen)if(!files.includes(f))errors.push('az asset-listából hiányzik: '+f)
const hash=createHash('sha256')
for(const f of [...files].sort())if(existsSync(join(root,f)))hash.update(f+'\0').update(readFileSync(join(root,f))).update('\0')
const name='psyche-static-'+hash.digest('hex').slice(0,12)
const next=sw.replace(/^const cacheName='[^']*'/,"const cacheName='"+name+"'")
if(process.argv.includes('--check')){
 if(next!==sw)errors.push('sw.js gyorsítótár-neve elavult, futtasd: node tools/stamp-sw.mjs')
 if(errors.length){console.error('HIBA:\n - '+errors.join('\n - '));process.exit(1)}
 console.log('stamp-sw: rendben ('+name+', '+files.length+' asset)')
}else{
 if(errors.length){console.error('HIBA:\n - '+errors.join('\n - '));process.exit(1)}
 if(next!==sw)writeFileSync(swPath,next)
 console.log('stamp-sw: '+name+' ('+files.length+' asset)')
}
