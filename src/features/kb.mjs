// A tudástár nyelvi átfedésének betöltése. A nyelv csak kifejezett választásra változik; a magyar a tartalék.
// A file: alól futó önálló változat (PSYCHE.html) magyar marad, mert a fordításfájlok futásidőben töltődnek.
import {KB_FILES,kbApply} from '../core/kb-i18n.mjs'
import {concepts8} from '../../glossary8.mjs'
import {cases8} from '../../cases8.mjs'
import {schemaCases8,compare81} from '../../schema8.mjs'
import {probes8,schemaProbes8} from '../../questions8.mjs'
import {scaleLabels,fieldScenes} from '../../examples8.mjs'
import {essays10} from '../../essays10.mjs'
export const kbData={concepts8,cases8,schemaCases8,compare81,probes8,schemaProbes8,scaleLabels,fieldScenes,essays10}
export const kbStats={lang:'hu',applied:0,missing:0}
export async function applyKb(lang,fetcher=globalThis.fetch){
  if(lang==='hu'||globalThis.location?.protocol==='file:')return null
  const parts=await Promise.all(KB_FILES.map(async f=>{
    try{const r=await fetcher(`./content/i18n/${lang}/kb/${f}.json`);return r.ok?await r.json():{}}catch{return {}}
  }))
  const r=kbApply(kbData,Object.assign({},...parts))
  Object.assign(kbStats,{lang},r)
  return r
}
