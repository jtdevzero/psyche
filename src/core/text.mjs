// Közös szövegmérés: a build, az audit és az olvasó ugyanazt a szószámot használja.
const WORD=/[\p{L}\p{N}]/u
export const words=t=>String(t??'').split(/\s+/).filter(w=>WORD.test(w)).length
export const tokens=t=>String(t??'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]
export const READ_WPM=200
export const readMinutes=n=>Math.max(1,Math.ceil(n/READ_WPM))
export const LAYERS={kutatás:'Kutatási eredmény',modell:'Elméleti modell',magyarázat:'Lehetséges magyarázat',példa:'Szerkesztett (fiktív) példa',kérdés:'Önreflexiós kérdés'}
