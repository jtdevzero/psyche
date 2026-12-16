import {tests} from './engine.mjs'
import {pickLang,applyOverlay} from './src/core/i18n.mjs'
export const i18nLang=pickLang()
export const overlayStats={}
const i18nDone=new Set()
const sources={
 "asrs": "allapot.mjs",
 "phq9": "allapot.mjs",
 "gad7": "allapot.mjs",
 "sci": "alvas.mjs",
 "ess": "alvas.mjs",
 "bas": "alvas.mjs",
 "ssss": "attitudok.mjs",
 "nsss": "attitudok.mjs",
 "saq": "attitudok.mjs",
 "pvq": "cselekves.mjs",
 "ft": "cselekves.mjs",
 "kolbe": "cselekves.mjs",
 "meq": "cselekves.mjs",
 "sccs": "onkep.mjs",
 "swls": "eroforras.mjs",
 "lotr": "eroforras.mjs",
 "gq6": "eroforras.mjs",
 "bpns": "eroforras.mjs",
 "ucla": "ertelem.mjs",
 "mlq": "ertelem.mjs",
 "maas": "ertelem.mjs",
 "mspss": "ertelem.mjs",
 "iief": "funkcio.mjs",
 "pedt": "funkcio.mjs",
 "sdi": "funkcio.mjs",
 "des": "funkcio.mjs",
 "pulse": "havi.mjs",
 "who5": "jollet.mjs",
 "pss": "jollet.mjs",
 "cbi": "jollet.mjs",
 "brs": "jollet.mjs",
 "las": "kapcsolat.mjs",
 "tki": "kapcsolat.mjs",
 "gott": "kapcsolat.mjs",
 "fti": "kapcsolat.mjs",
 "csi": "kapcsolat.mjs",
 "uwes": "munka.mjs",
 "grit": "munka.mjs",
 "saps": "munka.mjs",
 "wfc": "munka.mjs",
 "love": "nyelvek.mjs",
 "apo": "nyelvek.mjs",
 "imago": "nyelvek.mjs",
 "rses": "onbizalom.mjs",
 "gse": "onbizalom.mjs",
 "bfne": "onbizalom.mjs",
 "obgy": "onbizalom.mjs",
 "maia2": "special.mjs",
 "sisses": "special.mjs",
 "ysq": "special.mjs",
 "kotodes": "special.mjs",
 "ips": "szabalyozas.mjs",
 "ders": "szabalyozas.mjs",
 "scs": "szabalyozas.mjs",
 "tfeq": "szabalyozas.mjs",
 "bf": "szemelyiseg.mjs",
 "via": "szemelyiseg.mjs",
 "audit": "szokasok.mjs",
 "sas": "szokasok.mjs",
 "bscs": "szokasok.mjs",
 "ecr": "terkepek.mjs",
 "smi": "terkepek.mjs",
 "tas": "terkepek.mjs",
 "pswq": "gondolkodas.mjs",
 "rrs": "gondolkodas.mjs",
 "ius12": "gondolkodas.mjs",
 "ecrrs": "kotodes-rs.mjs"
}
export async function ensureTest(id){
 if(!Object.hasOwn(sources,id))throw Error('Ismeretlen kérdőív')
 if(!Object.hasOwn(tests,id))await import('./content/'+sources[id])
 if(i18nLang!=='hu'&&location.protocol!=='file:'&&!i18nDone.has(id)){
  i18nDone.add(id)
  try{
   const r=await fetch(`./content/i18n/${i18nLang}/tests/${id}.json`)
   if(r.ok)overlayStats[id]=applyOverlay(tests[id],await r.json())
  }catch{}
 }
 return tests[id]
}
