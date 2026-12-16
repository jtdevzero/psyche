// A tudástár magyar forrásszövegeinek kinyerése: content/i18n/hu/kb/<fájl>.json (kulcs = útvonal).
// Használat: node tools/i18n-extract-kb.mjs          (kiírja a forrásfájlokat)
//            node tools/i18n-extract-kb.mjs --check  (hibával lép ki, ha a forrásfájl elavult)
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {kbData} from '../src/features/kb.mjs'
import {kbLeaves,kbFileOf,KB_FILES} from '../src/core/kb-i18n.mjs'
const dir=new URL('../content/i18n/hu/kb/',import.meta.url)
const leaves=kbLeaves(kbData),files=Object.fromEntries(KB_FILES.map(f=>[f,{}]))
for(const [p,v] of Object.entries(leaves))files[kbFileOf(p)][p]=v
const check=process.argv.includes('--check');let stale=0
if(!check)mkdirSync(dir,{recursive:true})
for(const f of KB_FILES){
  const text=JSON.stringify(files[f],null,1)+'\n',url=new URL(f+'.json',dir)
  if(check){if(!existsSync(url)||readFileSync(url,'utf8')!==text){console.log(`elavult: hu/kb/${f}.json`);stale++}}
  else writeFileSync(url,text)
}
const words=Object.values(leaves).join(' ').split(/\s+/).length
if(check){if(stale){console.error('futtasd: node tools/i18n-extract-kb.mjs');process.exit(1)}console.log(`i18n-extract-kb: rendben (${Object.keys(leaves).length} szöveg)`)}
else console.log(`i18n-extract-kb: ${Object.keys(leaves).length} szöveg, ${words} szó, ${KB_FILES.length} fájl`)
