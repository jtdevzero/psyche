// A hosszabb magyar szövegek (nem fejezet, nem felületi címke) fordítási csoportjai.
// A fordítások: content/i18n/<nyelv>/prose/<csoport>.json (kulcs = magyar szöveg), a felületi szótárral együtt töltődnek.
// A csoportok (PROSE_GROUPS) a lang-cache.mjs-ben, az elválasztók (PROSE_SEP) az i18n-dom.mjs-ben vannak, hogy az indulás ne kérjen külön modult.
import {PROSE_SEP} from './i18n-dom.mjs'
export {PROSE_GROUPS} from './lang-cache.mjs'
export {PROSE_SEP}
// összetett címkék ("A × B · hiányzó mérés") részeinek elválasztói: a részek külön is fordíthatók
const PROSE_HU=/[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]|\b(a|az|és|nem|egy|vagy|hogy|meg|ez|ki|be|le|fel)\b/i
// ami kinyerésre érdemes: magyar, betűt tartalmaz, nem pusztán szám/jel
export const proseKeep=t=>/\p{L}{3,}/u.test(t)&&PROSE_HU.test(t)
// Egy adatsztring szövegcsomópontjai: sortörésnél (vagy a megadott elválasztónál) vágva, szóköz-normalizálva.
// A címkéket nem bontjuk: a felület az adatszöveget escape-elve, szövegként jeleníti meg.
export function proseFragments(s,split=/\n/){
  return String(s).split(split).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean)
}
// rövid, számot tartalmazó szöveg mintaalakja: a számok helyére {n} kerül
export const proseKey=t=>/\d/.test(t)&&(t.length<=90||/^\d+ \/ \d+ /.test(t))&&/\p{L}{3,}/u.test(t.replace(/\d+/g,''))?t.replace(/\d+/g,'{n}'):t
// Összetett címke ("A × B · hiányzó mérés") fordítási egységei: a fordító egészében nem találja, a részeit külön fordítja.
export const proseUnits=(t,has)=>has(t)||!PROSE_SEP.test(t)?[t]:t.split(PROSE_SEP).filter((_,i)=>i%2===0).map(proseKey).filter(Boolean)
