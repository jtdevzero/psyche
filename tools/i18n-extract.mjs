// A kérdőívek lefordítható szövegeinek kinyerése: content/i18n/hu/tests/<id>.json (generált forrásfájl).
// A fordítások azonos kulcsokkal a content/i18n/<nyelv>/tests/<id>.json fájlokba kerülnek.
import {tests} from '../bank.mjs'
import {writeFileSync,mkdirSync} from 'node:fs'
import {textLeaves} from '../src/core/i18n.mjs'
const out=new URL('../content/i18n/hu/tests/',import.meta.url)
mkdirSync(out,{recursive:true})
let strings=0,words=0
for(const [id,t] of Object.entries(tests)){
  const m=textLeaves(t)
  strings+=Object.keys(m).length;words+=Object.values(m).join(' ').split(/\s+/).length
  writeFileSync(new URL(id+'.json',out),JSON.stringify(m,null,1)+'\n')
}
console.log(`i18n-extract: ${Object.keys(tests).length} kérdőív, ${strings} szöveg, ${words} szó`)
