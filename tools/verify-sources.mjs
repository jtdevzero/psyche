// Forrásellenőrzés: minden PubMed-azonosítót és DOI-t feloldás után összevet a tárolt szerzővel és címmel.
// Kimenet: audit/sources.json. Hálózat nélkül jelzi, hogy nem futott (ilyenkor egy forrás sem számít ellenőrzöttnek).
// Futtatás: node tools/verify-sources.mjs        Kilépési kód: 1, ha egy feloldott forrás NEM egyezik a tárolt adattal.
// Állapotok: ellenőrzött · eltér (kézi javítás kell) · nem található · elérhető, kézi ellenőrzés kell (weboldal, cím eltér) · nem futott
import {writeFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {dirname,join} from 'node:path'
const root=join(dirname(fileURLToPath(import.meta.url)),'..')
const fold=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()
const toks=s=>fold(s).match(/[a-z0-9]{3,}/g)||[]
const STOP=new Set(['and','the','for','with','from','guide','use','von','des'])
export const overlap=(a,b)=>{const A=new Set(toks(a).filter(x=>!STOP.has(x))),B=new Set(toks(b).filter(x=>!STOP.has(x)));if(!A.size)return 0;let n=0;for(const x of A)if(B.has(x))n++;return n/A.size}
// A tárolt bejegyzés: [szerző · cím, típus, azonosító vagy URL]
export function parseStored(entry){
 const [label,type,ref,year]=entry
 const [head,...rest]=label.split(' · ')
 // szerzőnek csak a „Vezetéknév” vagy „Vezetéknév és mtsai / és Másik” alak számít; a szervezet vagy téma nem
 const hasAuthor=rest.length>0&&/^\p{Lu}[\p{L}'-]+(\s+és\s+(mtsai|\p{Lu}[\p{L}'-]+))?$/u.test(head)
 return {label,type,ref,year:year??null,author:hasAuthor?head:null,title:hasAuthor?rest.join(' · '):label,
  kind:/^\d+$/.test(ref)?'pubmed':/doi\.org\/(10\.\S+)/i.test(ref)?'doi':'url',
  doi:(/doi\.org\/(10\.\S+)/i.exec(ref)||[])[1]||null}
}
const surname=a=>fold(a).split(/\s+(?:es|and)\s+/)[0].replace(/\s+et al.*$/,'').trim().split(/\s+/).at(-1)||''
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
// 429 (sebességkorlát) és 5xx esetén újrapróbál; ha így sem sikerül, hálózati hibának számít, nem „nem található”-nak
async function getJson(fetchFn,url,wait=sleep){
 for(let n=0;n<4;n++){
  const r=await fetchFn(url,{headers:{accept:'application/json'}})
  if(r.status===429||r.status>=500){if(n===3)throw new Error('HTTP '+r.status);await wait(1000*(n+1));continue}
  if(!r.ok)return {status:r.status}
  return {status:r.status,json:await r.json()}
 }
}
export async function verifyOne(key,entry,fetchFn){
 const s=parseStored(entry)
 const base={label:s.label,type:s.type,ref:s.ref,kind:s.kind,storedYear:s.year}
 try{
  if(s.kind==='pubmed'){
   const r=await getJson(fetchFn,'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id='+s.ref)
   const rec=r.json?.result?.[s.ref]
   if(!rec||rec.error)return {...base,status:'nem található',detail:'A PubMed-azonosító nem oldódik fel.'}
   const firstAuthor=rec.authors?.[0]?.name||'',year=(rec.pubdate||'').slice(0,4)
   const authorOk=s.author?fold(firstAuthor).includes(surname(s.author)):null
   const titleScore=overlap(s.title,rec.title||'')
   const yearOk=s.year==null||Math.abs(s.year-Number(year))<=1
   const ok=(authorOk!==false)&&(titleScore>=.5||authorOk===true&&titleScore>=.3)&&yearOk
   return {...base,status:ok?'ellenőrzött':'eltér',resolved:{title:rec.title,firstAuthor,year,journal:rec.source},authorMatch:authorOk,yearMatch:s.year==null?null:yearOk,titleOverlap:Math.round(titleScore*100)/100,
    detail:ok?'Szerző és cím egyezik'+(s.year==null?'. A tárolt adat évet nem tartalmaz, a feloldott év: '+year+'.':', az év egyezik ('+year+').'):'A feloldott rekord eltér a tárolt szerzőtől, címtől vagy évtől.'}
  }
  if(s.kind==='doi'){
   const r=await getJson(fetchFn,'https://api.crossref.org/works/'+encodeURIComponent(s.doi))
   if(r.status===404||!r.json?.message)return {...base,status:'nem található',detail:'A DOI nem oldódik fel.'}
   const m=r.json.message,title=[].concat(m.title||[])[0]||'',first=m.author?.[0]?.family||'',firstGiven=m.author?.[0]?.given||'',year=m.issued?.['date-parts']?.[0]?.[0]
   // Néhány Crossref-rekord (pl. APA PsycTests) felcseréli a név- és vezetéknevet: a keresztnév-mezőt is elfogadjuk.
   const authorOk=s.author?(fold(first).includes(surname(s.author))||fold(firstGiven).includes(surname(s.author))):null,score=overlap(s.title,title)
   const ok=(authorOk!==false)&&score>=.5
   return {...base,status:ok?'ellenőrzött':'eltér',resolved:{title,firstAuthor:first,year},authorMatch:authorOk,titleOverlap:Math.round(score*100)/100,detail:ok?'Szerző és cím egyezik.':'A feloldott rekord eltér.'}
  }
  const pmc=/pmc\.ncbi\.nlm\.nih\.gov\/articles\/PMC(\d+)/i.exec(s.ref)
  if(pmc){ // a PMC-oldal botvédelmet adhat: az NCBI API-ján oldjuk fel
   const r=await getJson(fetchFn,'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pmc&retmode=json&id='+pmc[1])
   const rec=r.json?.result?.[pmc[1]]
   if(!rec||rec.error)return {...base,status:'nem található',detail:'A PMC-azonosító nem oldódik fel.'}
   const score=overlap(s.title,rec.title||''),year=(rec.pubdate||'').slice(0,4),yearOk=s.year==null||Math.abs(s.year-Number(year))<=1
   const ok=score>=.5&&yearOk
   return {...base,status:ok?'ellenőrzött':'eltér',kind:'pmc',resolved:{title:rec.title,firstAuthor:rec.authors?.[0]?.name||'',year},titleOverlap:Math.round(score*100)/100,detail:ok?'A PMC-rekord címe egyezik.':'A PMC-rekord eltér a tárolt adattól.'}
  }
  const r=await fetchFn(s.ref,{redirect:'follow'})
  if(r.status===429||r.status>=500||r.status===403)throw new Error('HTTP '+r.status+' (a webhely nem engedi az automatikus lekérést)')
  if(!r.ok)return {...base,status:'nem található',detail:'HTTP '+r.status}
  const html=(await r.text()).slice(0,200000),t=(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)||[])[1]||''
  const score=overlap(s.title.split(' · ').at(-1),t)
  return {...base,status:score>=.5?'ellenőrzött':'elérhető, kézi ellenőrzés kell',resolved:{title:t.replace(/\s+/g,' ').trim()},titleOverlap:Math.round(score*100)/100,
   detail:score>=.5?'Az oldal elérhető, a cím egyezik. Webes forrás: tartalmi egyezését szerkesztő nézze át.':'Az oldal elérhető, de a címe eltér: kézi ellenőrzés kell.'}
 }catch(e){return {...base,status:'nem futott',detail:'Hálózati hiba: '+(e?.cause?.code||e?.message||e)}}
}
export async function verifyAll(sources,fetchFn=globalThis.fetch,pause=0){
 const out={}
 for(const [k,v] of Object.entries(sources)){out[k]=await verifyOne(k,v,fetchFn);if(pause)await sleep(pause)}
 const vals=Object.values(out)
 const networkRan=vals.some(v=>v.status!=='nem futott')
 return {generatedOn:new Date().toISOString().slice(0,10),networkRan,total:vals.length,verified:vals.filter(v=>v.status==='ellenőrzött').length,
  mismatched:vals.filter(v=>v.status==='eltér'||v.status==='nem található').length,notRun:vals.filter(v=>v.status==='nem futott').length,sources:out}
}
async function main(){
 // A Node 22 fetch-e csak NODE_USE_ENV_PROXY=1-gyel használja a HTTPS_PROXY változót: ha van proxy, újraindítjuk magunkat vele.
 if((process.env.HTTPS_PROXY||process.env.https_proxy)&&!process.env.NODE_USE_ENV_PROXY){
  const {spawnSync}=await import('node:child_process')
  const r=spawnSync(process.execPath,['--disable-warning=UNDICI-EHPA',...process.argv.slice(1)],{stdio:'inherit',env:{...process.env,NODE_USE_ENV_PROXY:'1'}})
  process.exit(r.status??1)
 }
 const {sourcesData8:sources8}=await import(pathToFileURL(join(root,'src/generated/sources.mjs')).href)
 const res=await verifyAll(sources8,globalThis.fetch,400)
 mkdirSync(join(root,'audit'),{recursive:true})
 writeFileSync(join(root,'audit/sources.json'),JSON.stringify(res,null,1)+'\n')
 if(!res.networkRan)console.log(`Forrásellenőrzés: NEM FUTOTT LE (nincs hálózat). ${res.total} forrás, 0 ellenőrzött. Az eredmény: audit/sources.json`)
 else console.log(`Forrásellenőrzés: ${res.verified}/${res.total} ellenőrzött, ${res.mismatched} eltér vagy nem található, ${res.notRun} nem futott.`)
 for(const [k,v] of Object.entries(res.sources))if(v.status!=='ellenőrzött')console.log(`  ${v.status.padEnd(32)} ${k} · ${v.label}`)
 if(res.mismatched)process.exit(1)
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main()
