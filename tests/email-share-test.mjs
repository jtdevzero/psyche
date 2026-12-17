// 10.70 · E-mailes küldés: a levél szövege, a mailto-kódolás, a hosszkorlát, a krízis- és PHQ-9-szűrés, a fájlok, a küldési útvonalak. Csak fiktív adat.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {mailText70,mailto70,reportFile70,files70,deliver70,canShareFiles70,ml70Cap,ML70_MAX_BODY} from '../src/features/use-mail.mjs'
import {unpack} from '../backup.mjs'
let n=0;const ok=(c,m)=>{n++;assert.ok(c,m)}
const T0=1765000000000
const who5={id:'who5',time:T0,d:{total:['Jóllét',72,0,100]},h:'Fiktív',safety:false}
const bf={id:'bf',time:T0,d:{O:['O',30,12,60],C:['C',20,12,60]},h:'Fiktív',safety:false}
const phq=(t,s=false)=>({id:'phq9',time:T0,d:{total:['Összpont',t,0,27]},h:'PHQ fiktív',safety:s})
const aud={id:'audit',time:T0,d:{total:['Összpont',22,0,40]},h:'x',safety:false}
const des={id:'des',time:T0,d:{total:['DES',31,0,100]},h:'x',safety:false}
const FORBID=/phq|audit|des-?ii|önsért|self-harm|selbstverletz|9\. tétel|item 9|összpont|\b(22|31|20)\b|teljes név|full name/i
const KEEP='Lelki Elsősegély Telefonszolgálat'
for(const lang of ['hu','en','de'])for(const manual of [false,true]){
 // krízis: csak támogatási sor, eredményadat nélkül
 for(const row of [phq(21),phq(3,true),phq(5),aud]){
  const t=mailText70({rows:[row],lang,manual,withBackup:true})
  ok(!FORBID.test(t.subject+'\n'+t.body),'tiltott elem a krízis-levélben: '+lang+' '+row.id+'\n'+t.body)
  const cr=row.id==='audit'||row.safety||row.d.total[1]>=20
  ok(cr?t.body.includes('116-123')&&t.body.includes('112'):!t.body.includes('116-123'),'támogatási sor')
  ok(!/\b72\b|harmad|third|Drittel/.test(t.body),'nincs eredményadat')
 }
 // korlátozott kérdőív krízis nélkül: sem név, sem eredmény
 for(const row of [phq(4),des]){const t=mailText70({rows:[row],lang,manual});ok(!FORBID.test(t.subject+t.body),'korlátozott: '+row.id+' '+t.body)}
 // nem krízis: név, dátum, szóbeli hely, nem diagnózis
 const t=mailText70({rows:[who5],lang,manual,withBackup:true})
 ok(t.subject.includes('2025-12-06'),'dátum a tárgyban');ok(/diagn/i.test(t.body),'nem diagnózis jelzés')
 ok(/valid/i.test(t.body),'nem validált fordítás jelzés');ok(!/\b72\b/.test(t.body),'nyers pontszám nincs a levélben')
 ok(t.body.split(/[.!?]\s/).length<=8,'rövid')
 const multi=mailText70({rows:[bf],lang,manual});ok(!/\b30\b|\b20\b/.test(multi.body),'többskálás: nincs szám')
 ok(mailText70({rows:[who5,bf],lang}).body.length>0)
}
// támogatási sor nem kerül nem-krízis levélbe
ok(!mailText70({rows:[who5]}).body.includes('116-123'),'nincs felesleges krízissor')
// mód szerinti csatolás-mondat
ok(/csatold/.test(mailText70({rows:[who5],manual:true}).body)&&/csatolva/.test(mailText70({rows:[who5]}).body))
// terapeuta: nincs ügyfél-adat
for(const lang of ['hu','en','de']){const t=mailText70({kind:'therapist',lang,rows:[phq(25,true)]});ok(!/ügyfélkód|[A-Z]{2,}-\d|phq|116/i.test(t.body+t.subject),'terapeuta-levél semleges')}
// mailto: URL-kódolás, fejléc-injektálás kizárva
const m=mailto70({subject:'A&b=c?\r\nBcc: x@y.z',body:'<script>alert(1)</script> & "q"\nsor'})
ok(m.startsWith('mailto:?subject=')&&!/[<>"\s]/.test(m),'URL-kódolt');ok(!m.includes('\n'))
const hostile={id:'who5',time:T0,d:{total:['x',50,0,100]},h:''};
const tt=mailText70({rows:[hostile]});ok(!/[<>\r]/.test(tt.subject))
// hosszkorlát
ok(ml70Cap(['a. '.repeat(2000)]).length<=ML70_MAX_BODY,'hosszkorlát')
ok(ml70Cap(['x'.repeat(900),'y'.repeat(900),'!SUPPORT']).includes('SUPPORT'),'a támogatási sor megmarad')
ok(mailText70({rows:[who5]}).body.length<=ML70_MAX_BODY)
// riportfájl: krízisblokk marad, maszkolás működik, nincs tételes válasz
const rf=reportFile70([phq(21)]);ok(rf.support?.number==='116-123'&&rf.support.emergency==='112','krízisblokk a riportfájlban')
ok(!reportFile70([who5]).support,'nincs felesleges blokk');ok(!('summary' in reportFile70([who5],{mask:true}).measurements[0]),'maszk')
ok(!/answers|"a":|items/.test(JSON.stringify(reportFile70([phq(21)]))),'nincs tételes válasz')
// fájlok: jelszó nélkül olvasható, jelszóval a meglévő psyche-aes-v1
const mk=(t,n)=>({text:t,name:n,type:'application/json'})
const state={version:1,history:[who5],notes:[],goals:[],favorites:[],drafts:{},log:{},studio:{books:[],steps:[],focus:[],ladder:[]}}
const plain=await files70({report:reportFile70([who5]),state,withBackup:true,mk,now:T0})
ok(plain.length===2&&plain[0].name==='psyche-riport-2025-12-06.json'&&JSON.parse(plain[1].text).history.length===1,'olvasható mentés')
const enc=await files70({report:null,state,withBackup:true,password:'fiktiv-jelszo-123',mk,now:T0})
const ef=JSON.parse(enc[0].text);ok(enc.length===1&&ef.format==='psyche-aes-v1'&&!enc[0].text.includes('Jóllét'),'titkosított mentés')
ok((await unpack(ef,'fiktiv-jelszo-123')).history.length===1,'visszafejthető')
// küldési útvonalak, hálózati hívás nélkül
let calls=0;const boom=()=>{calls++;throw new Error('hálózat')}
globalThis.fetch=boom;globalThis.XMLHttpRequest=boom;globalThis.WebSocket=boom;globalThis.EventSource=boom
const doc={clicks:[],createElement(){const a={click(){doc.clicks.push({href:a.href,download:a.download})}};return a}}
globalThis.URL.createObjectURL=()=>'blob:x';globalThis.URL.revokeObjectURL=()=>{}
globalThis.Blob??=class{}
const shared=[];const nav={share:async x=>{shared.push(x)},canShare:x=>!!x.files}
ok(canShareFiles70(plain,nav)&&!canShareFiles70(plain,{}),'canShare')
let r=await deliver70({files:plain,rows:[who5],withBackup:true,nav,doc,wait:async()=>{}})
ok(r.via==='share'&&shared[0].files.length===2&&!doc.clicks.length&&/csatolva/.test(shared[0].text),'Web Share ág: nincs letöltés, nincs mailto')
r=await deliver70({files:plain,rows:[who5],withBackup:true,nav:{},doc,wait:async()=>{}})
ok(r.via==='mailto'&&doc.clicks.filter(c=>c.download).length===2&&doc.clicks.at(-1).href.startsWith('mailto:?subject='),'tartalék ág: letöltés + mailto')
r=await deliver70({files:plain,rows:[who5],nav:{share:async()=>{throw Object.assign(Error(),{name:'AbortError'})},canShare:()=>true},doc,wait:async()=>{}})
ok(r.via==='cancelled','megszakítás')
r=await deliver70({files:plain,rows:[who5],nav:{share:async()=>{throw new Error('x')},canShare:()=>true},doc,wait:async()=>{}})
ok(r.via==='mailto','hibánál tartalék')
ok(calls===0,'nem volt hálózati hívás')
// forrás: nincs hálózati API a modulban, nincs analitika, nincs új függőség
const src=readFileSync(new URL('../src/features/use-mail.mjs',import.meta.url),'utf8')
ok(!/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|EventSource|navigator\.share\(\{url/.test(src.replace(/\/\/.*$/gm,'')),'nincs hálózati hívás a forrásban')
ok(!/https?:\/\//.test(src),'nincs külső cím')
console.log('OK: e-mailes küldés – '+n+' ellenőrzés')
