// Közös, tiszta formázó segédek (escape, dátum, szám). Nincs állapotuk, nem érnek a DOM-hoz.
import {pickLang} from './i18n.mjs'
export const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const clean=x=>esc(String(x||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&'))
// a magyar nézet rövidített hónapnevet mutat; angolul és németül számokból álló alak jelenik meg (a felületi szótár mintái számokra épülnek)
export const stamp=t=>new Date(t).toLocaleString('hu-HU',pickLang()==='hu'?{dateStyle:'medium',timeStyle:'short'}:{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})
// hónap- és napnevek a felület nyelvén (magyarul bájtra azonos a korábbi hu-HU kimenettel); a tárolt szövegek továbbra is magyar alakot használnak
export const dayLabel=(d,opts)=>d.toLocaleDateString({hu:'hu-HU',en:'en-GB',de:'de-DE'}[pickLang()]||'hu-HU',opts)
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
export const fmt=n=>n.toLocaleString('hu-HU',{maximumFractionDigits:2})
// helyi naptár szerinti nap (ÉÉÉÉ-HH-NN), nem UTC: éjfél körül a „mai” dátum a felhasználó órája szerint értendő
export const localDayStr=t=>{const d=new Date(t);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}
export function dateOnly(t){return new Date(t).toLocaleDateString('hu-HU')}
export function deltaText(v){return (v>0?'+':'')+fmt(v)}
// A kiadás egyetlen forrása: a felületi feliratok (kezdőlap, központ) ebből jönnek.
// A tests/consistency-test.mjs ellenőrzi, hogy az index.html lábléce, a README és a CHANGELOG ugyanezt mutatja.
export const VERSION='10.99'
