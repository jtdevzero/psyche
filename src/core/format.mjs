// Közös, tiszta formázó segédek (escape, dátum, szám). Nincs állapotuk, nem érnek a DOM-hoz.
export const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const clean=x=>esc(String(x||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&'))
export const stamp=t=>new Date(t).toLocaleString('hu-HU',{dateStyle:'medium',timeStyle:'short'})
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
export const fmt=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
export function dateOnly(t){return new Date(t).toLocaleDateString('hu-HU')}
export function deltaText(v){return (v>0?'+':'')+fmt(v)}
