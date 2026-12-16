// Terapeutamód nagy adattal: több ügyfél, több száz ülésjegyzet. Veszteségmentes mentés–visszaállítás,
// kötelező titkosítás, ügyfélenkénti végleges törlés, álnév/kód. Csak fiktív adat.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {thEmpty,thSealVault,thOpenVault,thAddClient,thAddSession,thAssign,thRecordResult,thDeleteClient,thSeries,thExportClient,thImportClient,thOpenStore,thValidCode,thCheckAlias,TH_DB,TH_FORMAT,TH_CLIENT_FORMAT} from '../src/core/therapist.mjs'
import {seal,unpack} from '../backup.mjs'
const PW='nagyadat-terapeuta-1234'
const CLIENTS=+(process.env.C||6),SESSIONS=+(process.env.S||100),RESULTS=+(process.env.R||12)
const same=(a,b,msg)=>{try{assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)))}catch{throw new Error(msg)}}
const known=[]
const KNOWN=(id,text)=>{known.push(id);console.log('ISMERT ELTÉRÉS '+id+': '+text)}
const long=n=>Array.from({length:n},(_,i)=>'Hosszú, ékezetes „idézetes” mondat – árvíztűrő tükörfúrógép #'+i+' 😊 <b>nem html</b> & "idézőjel".').join('\n')
const v=thEmpty(),ids={},codes=[]
for(let c=0;c<CLIENTS;c++){
 const code='K-'+String(100+c),alias=['Kék','Zöld','Vörös','Sárga','Lila','Szürke','Barna','Fehér'][c%8]
 codes.push(code);const id=ids[code]=thAddClient(v,{code,alias})
 thAssign(v,id,'phq9');thAssign(v,id,'gad7')
 for(let s=0;s<SESSIONS;s++){
  const day=String(1+s%28).padStart(2,'0'),month=String(1+(s>>5)%12).padStart(2,'0')
  thAddSession(v,id,{date:'2026-'+month+'-'+day,minutes:30+s%60,tags:['ED','Védő mód','c'+(s%5)],intensity:s%11,note:'FIKTÍV-'+code+'-S'+s+'\n'+long(1+s%12),next:'FIKTÍV-'+code+'-NEXT'+s})
 }
 for(let r=0;r<RESULTS;r++)thRecordResult(v,id,r%2?'phq9':'gad7',{d:{total:['Összpontszám',(r*3+c)%28,0,27]},h:'FIKTÍV-'+code+'-R'+r,crisis:r%5===0?['self-harm']:[]})
}
const total=Object.values(v.clients).reduce((n,c)=>n+c.sessions.length,0)
assert.equal(Object.keys(v.clients).length,CLIENTS);assert.equal(total,CLIENTS*SESSIONS)
// 1. mentés–visszaállítás veszteségmentes, a lezárt fájl nem tartalmaz olvasható adatot
const sealed=await thSealVault(v,PW)
assert.equal(sealed.format,TH_FORMAT)
const text=JSON.stringify(sealed)
// A titkosított adatmező véletlen base64, ezért egy rövid, tisztán base64-karakterű szó (pl. gad7) véletlenül is előfordulhat benne.
// Ezeket csak a nem titkosított (rövid) mezőkben keressük; a többi szót a teljes fájlban.
const meta=JSON.stringify(sealed,(k,v)=>typeof v==='string'&&v.length>64?'':v)
for(const s of [...codes,'Kék','Zöld','FIKTÍV','phq9','gad7','Védő mód','árvíztűrő']){
 assert.ok(!meta.includes(s),'olvasható adat a lezárt fájl fejlécében: '+s)
 if(!/^[A-Za-z0-9+/=]+$/.test(s))assert.ok(!text.includes(s),'olvasható adat a lezárt fájlban: '+s)
}
const bytes=Buffer.byteLength(JSON.stringify(v))
const opened=await thOpenVault(sealed,PW)
same(opened,v,'a visszaállított tároló eltér')
for(const code of codes){
 const c=opened.clients[ids[code]]
 assert.equal(c.sessions.length,SESSIONS,code);assert.equal(c.results.length,RESULTS,code)
 for(let s=0;s<SESSIONS;s++)assert.ok(c.sessions.some(x=>x.note.startsWith('FIKTÍV-'+code+'-S'+s+'\n')&&x.next==='FIKTÍV-'+code+'-NEXT'+s),code+' ülés elveszett: '+s)
 assert.ok(thSeries(c,'phq9').length===RESULTS/2)
}
// kétszeri mentés: más só és IV, ugyanaz a tartalom
const sealed2=await thSealVault(opened,PW)
assert.notEqual(sealed2.salt,sealed.salt);assert.notEqual(sealed2.iv,sealed.iv)
same(await thOpenVault(sealed2,PW),v,'a másodszor mentett tároló eltér')
// 2. titkosítás kötelező: jelszó nélkül/rövid jelszóval/nem szöveg jelszóval nem készül fájl, a titkosítatlan nem nyitható meg
for(const bad of [undefined,null,'','rovid','12345678901',123456789012,{},[]])await assert.rejects(()=>thSealVault(v,bad),/legalább 12/,'gyenge jelszó: '+String(bad))
await assert.rejects(()=>thOpenVault(JSON.parse(JSON.stringify(v)),PW),/nem terapeutamódos/)
await assert.rejects(()=>thOpenVault({format:TH_FORMAT,clients:v.clients},PW))
await assert.rejects(async()=>thOpenVault(await thExportClient(v,ids[codes[0]],PW),PW),/nem terapeutamódos/)
await assert.rejects(async()=>thOpenVault(await seal({drafts:{},history:[],notes:[],goals:[],favorites:[]},'sajat-jelszo-1234'),'sajat-jelszo-1234'),/nem terapeutamódos/)
await assert.rejects(()=>thOpenVault(sealed,'rossz-jelszo-1234'),/Hibás jelszó/)
// a lemezre kerülő tároló: csak a lezárt fájl (az idb csere a thOpenStore paraméterén át)
function fakeIdb(){
 const stores={},names=new Set(),log=[]
 const tick=fn=>queueMicrotask(fn)
 const open=()=>{
  const req={}
  tick(()=>{
   const db={objectStoreNames:{contains:n=>names.has(n)},createObjectStore:n=>{names.add(n);stores[n]=stores[n]||new Map()},close(){},
    transaction:(n,mode)=>{
     const tx={},store=stores[n]
     const wrap=(op)=>(...a)=>{const r={};tick(()=>{r.result=op(...a);tick(()=>tx.oncomplete?.())});return r}
     tx.objectStore=()=>({get:wrap(k=>store.get(k)),put:wrap((x,k)=>{log.push(JSON.stringify(x));store.set(k,structuredClone(x));return k}),delete:wrap(k=>{store.delete(k)})})
     return tx
    }}
   req.result=db
   if(!names.has('vault'))req.onupgradeneeded?.()
   req.onsuccess?.()
  })
  return req
 }
 return {idb:{open},stores,log}
}
{
 const fake=fakeIdb(),store=thOpenStore(fake.idb)
 assert.equal(await store.load(),undefined)
 await store.save(sealed)
 assert.deepEqual([...fake.stores.vault.keys()],['sealed'])
 const disk=fake.log.join('\n')
 // a titkosított adat véletlen base64: a rövid, tisztán base64-karakterű szavakat (phq9) csak a hosszú mezőkön kívül keressük
 const diskMeta=disk.replace(/[A-Za-z0-9+/=]{65,}/g,'')
 for(const s of [...codes,'FIKTÍV','Kék','phq9','"clients"','"sessions"']){
  assert.ok(!diskMeta.includes(s),'titkosítatlan adat a lemezre írt adatban: '+s)
  if(!/^[A-Za-z0-9+/=]+$/.test(s))assert.ok(!disk.includes(s),'titkosítatlan adat a lemezre írt adatban: '+s)
 }
 same(await thOpenVault(await store.load(),PW),v,'a tárolóból visszaolvasott adat eltér')
 // 3. ügyfélenkénti végleges törlés
 const victim=codes[1],victimId=ids[victim],others=codes.filter(c=>c!==victim)
 const beforeOthers=Object.fromEntries(others.map(c=>[c,JSON.stringify(opened.clients[ids[c]])]))
 const work=await thOpenVault(await store.load(),PW)
 thDeleteClient(work,victimId)
 const plain=JSON.stringify(work)
 for(const s of [victim,victimId,'FIKTÍV-'+victim+'-','Zöld'])assert.ok(!plain.includes(s),'a törölt ügyfél nyoma a tárolóban: '+s)
 const resealed=await thSealVault(work,PW);await store.save(resealed)
 assert.deepEqual([...fake.stores.vault.keys()],['sealed'],'a tároló egynél több rekordot őriz')
 same(fake.stores.vault.get('sealed'),resealed,'nem az újrazárt fájl van a tárolóban')
 const back=await thOpenVault(await store.load(),PW)
 assert.equal(Object.keys(back.clients).length,CLIENTS-1);assert.ok(!back.clients[victimId])
 const backText=JSON.stringify(back)
 for(const s of [victim,victimId,'FIKTÍV-'+victim+'-'])assert.ok(!backText.includes(s),'a törölt ügyfél nyoma az újranyitott tárolóban: '+s)
 for(const c of others)assert.equal(JSON.stringify(back.clients[ids[c]]),beforeOthers[c],c+': másik ügyfél adata megváltozott')
 assert.ok(!JSON.stringify(fake.stores.vault.get('sealed')).includes(victim))
 // a törölt ügyfél kódja újra felvehető, és üresen indul
 const again=thAddClient(back,{code:victim});assert.equal(back.clients[again].sessions.length,0);assert.notEqual(again,victimId)
 // a többit is kitöröljük: üres tároló marad
 for(const id of Object.keys(work.clients))thDeleteClient(work,id)
 same(work.clients,{},'nem üres a tároló az összes törlés után')
 await store.wipe();assert.equal(await store.load(),undefined)
}
// 4. ügyfélenkénti export–import nagy ügyféllel: veszteségmentes, olvasható adat nélkül, a többi ügyfél nem kerül bele
{
 const code=codes[2],id=ids[code]
 const file=await thExportClient(v,id,PW+'x');assert.equal(file.format,TH_CLIENT_FORMAT)
 const t=JSON.stringify(file);for(const s of [code,'FIKTÍV','Vörös'])assert.ok(!t.includes(s))
 const target=thEmpty();const nid=await thImportClient(target,file,PW+'x')
 const c=target.clients[nid]
 same({...c,id:0,created:0},{...v.clients[id],id:0,created:0},'importált ügyfél eltér')
 assert.equal(Object.keys(target.clients).length,1)
 assert.ok(!JSON.stringify(target).includes('FIKTÍV-'+codes[0]))
}
// 5. álnév és kód: nincs teljes név, e-mail, telefon, dátum
for(const bad of ['','a b','K_1','-K1','x'.repeat(17),'Kiss Béla','Kiss.Béla','K-1\n','K 1'])assert.ok(!thValidCode(bad),'kód: '+JSON.stringify(bad))
for(const bad of ['kiss.bela@example.com','06 30 123 4567','1980-01-02','http://x.hu','www.x.hu','x'.repeat(31),'+36301234567'])assert.throws(()=>thCheckAlias(bad),Error,bad)
for(const c of Object.values(v.clients)){
 assert.deepEqual(Object.keys(c).sort(),['alias','assigned','code','created','id','results','sessions','tasks'],'váratlan mező az ügyfélrekordban')
 assert.ok(thValidCode(c.code));assert.ok(c.alias.length<=30)
}
assert.ok(!JSON.stringify(v).match(/@|https?:|www\./),'e-mail vagy hivatkozás a tárolóban')
// 6. a tároló és a saját profil elkülönül
assert.notEqual(TH_DB,'psyche-v1');assert.ok(!TH_DB.startsWith('psyche-v4-'))
const own=await seal({drafts:{},history:[],notes:[{id:null,time:5,text:'saját'}],goals:[],favorites:[]},'sajat-jelszo-1234')
assert.ok(!JSON.stringify(own).includes('clients'));assert.ok(!('clients' in await unpack(own,'sajat-jelszo-1234')))
// 7. ismert eltérések (nem buktatják a tesztet, de láthatók)
{
 let fullName=null;try{fullName=thCheckAlias('Kiss Béla')}catch{}
 if(fullName==='Kiss Béla')KNOWN('alias-teljesnev','a thCheckAlias("Kiss Béla") elfogadja, mert a teljes név szövegesen nem ismerhető fel; csak a felület figyelmeztetése véd (src/features/therapist.mjs: "Teljes nevet ... nem tárolunk"). Az álnév hossza ≤ 30, számjegy < 5.')
 else console.log('a teljes név jellegű álnév már elutasított: frissítsd ezt a tesztet')
 const w=thEmpty(),cid=thAddClient(w,{code:'K-900'});thAddSession(w,cid,{date:'2026-01-02',minutes:10})
 w.clients[cid].sessions[0].teljesNev='Kiss Béla';w.clients[cid].results.push({id:'r1',time:1,test:'phq9',d:{},h:'',crisis:[],email:'x@y.hu'});w.clients[cid].teljesNev='Kiss Béla'
 const f=await thExportClient(w,cid,PW),t2=thEmpty(),nid=await thImportClient(t2,f,PW),got=t2.clients[nid]
 assert.ok(!('teljesNev' in got),'az ügyfélrekord szintjén a nem várt mező megmaradt')
 assert.ok(!got.sessions[0].teljesNev&&!got.results.at(-1)?.email&&!JSON.stringify(got).includes('Kiss Béla')&&!JSON.stringify(got).includes('x@y.hu'),'az importált ülés vagy eredmény ismeretlen mezőt tartalmaz')
}
console.log('terapeutamód nagy adat: OK',CLIENTS,'ügyfél,',total,'ülés,',CLIENTS*RESULTS,'eredmény,',(bytes/1048576).toFixed(2),'MB, ismert eltérés:',known.length)
