// 10.52 · Táblázatos adatkivitel (CSV) a mérések idősorából. Lusta modul, csak a Riportközpontból töltődik.
// Csak számok és skálanevek kerülnek bele: nincs napló, jegyzet, tételes válasz és szabad szöveg, és a krízisre utaló
// tételek értéke sem külön oszlopban (csak a skála összesített értéke szerepel). A fájl helyben készül, hálózat nincs.
// Az eredmény titkosítatlan fájl: a felületen figyelmeztetés áll.
import {pickLang} from '../core/i18n.mjs'
import {localDayStr} from '../core/format.mjs'
// Képletinjekció elleni védelem: a táblázatkezelő a =, +, -, @, tabulátor vagy CR kezdetű cellát képletnek venné, ezért aposztróf kerül elé.
export const FORMULA=/^[=+\-@\t\r]/
export function csvCell(v,sep=';'){
 let s=v==null?'':String(v)
 if(FORMULA.test(s))s="'"+s
 return new RegExp('[\"\\n\\r'+(sep==='\t'?'\\t':sep)+']').test(s)?'"'+s.replaceAll('"','""')+'"':s
}
// Számok: a nyers érték a választott tizedesjellel; a szám cella nem kap aposztrófot (a negatív szám nem képlet-támadás, és a számítható marad)
const numCell=(n,dec)=>Number.isFinite(n)?String(Math.round(n*1000)/1000).replace('.',dec):''
export const HEADERS={
 hu:['kérdőív','kérdőív neve','skála','dátum','pontszám','minimum','maximum'],
 en:['instrument','instrument name','scale','date','score','minimum','maximum'],
 de:['Fragebogen','Fragebogenname','Skala','Datum','Punktzahl','Minimum','Maximum']
}
export const FORMATS={hu:{sep:';',dec:','},intl:{sep:',',dec:'.'}}
// rows: a state.history sorai ({time,id,d:{kulcs:[név,érték,min,max]}}); titles: {id:cím}. Csak a skálaértékek kerülnek ki.
export function buildCsv(rows,titles={},{format='hu',lang='hu'}={}){
 const {sep,dec}=FORMATS[format]||FORMATS.hu
 const head=HEADERS[lang]||HEADERS.hu
 const out=[head.map(h=>csvCell(h,sep)).join(sep)]
 for(const r of [...rows].sort((a,b)=>a.time-b.time||String(a.id).localeCompare(String(b.id)))){
  const date=localDayStr(r.time)
  for(const [,v] of Object.entries(r.d||{})){
   const [name,value,min,max]=v
   out.push([csvCell(r.id,sep),csvCell(titles[r.id]||'',sep),csvCell(name,sep),date,numCell(value,dec),numCell(min,dec),numCell(max,dec)].join(sep))
  }
 }
 return '﻿'+out.join('\r\n')+'\r\n'
}
export function mountCsv(el,getRows,C,{doc=document}={}){
 if(!el)return
 const lang=pickLang(),def=lang==='hu'?'hu':'intl'
 el.innerHTML=`<label>Táblázat formátuma <select id="csvFormat"><option value="hu"${def==='hu'?' selected':''}>Magyar (pontosvessző, tizedesvessző)</option><option value="intl"${def==='intl'?' selected':''}>Nemzetközi (vessző, tizedespont)</option></select></label> <button type="button" id="csvGo">Kijelöltek táblázatba (CSV)</button> <span id="csvMsg" role="status"></span><p><small>Csak skálanevek, dátumok és számok kerülnek bele, napló és szabad szöveg nem. A letöltött fájl titkosítatlan.</small></p>`
 const msg=el.querySelector('#csvMsg')
 el.querySelector('#csvGo').onclick=()=>{
  const rows=getRows()
  if(!rows.length){msg.textContent='Előbb jelölj ki legalább egy mérést.';return}
  const titles=Object.fromEntries(Object.entries(C).map(([k,v])=>[k,v.title]))
  const text=buildCsv(rows,titles,{format:el.querySelector('#csvFormat').value,lang})
  const a=doc.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}))
  a.download='psyche-meresek.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  msg.textContent=rows.length+' mérés letöltve.'
 }
}
