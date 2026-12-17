// 10.64: jelszó-normalizálás (NFC) a mentésben és a terapeutamódban – visszafelé kompatibilis. Csak fiktív adat.
// A „régi” fixture a 10.63-as kulcsképzés (nyers UTF-8, normalizálás nélkül) önálló, a kódtól független másolatával készül.
import assert from 'node:assert/strict'
import {seal,unpack,readProfile,passwordForms} from '../backup.mjs'
import {thEmpty,thAddClient,thAddSession,thSealVault,thOpenVault,TH_FORMAT} from '../src/core/therapist.mjs'
const enc=new TextEncoder()
const b64=b=>btoa(String.fromCharCode(...b))
async function legacySeal(obj,password,format){
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const km=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey'])
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt'])
 const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(obj))))
 return {format,salt:b64(salt),iv:b64(iv),payload:b64(ct)}
}
const NFC='árvíztűrő-tükörfúrógép'.normalize('NFC'),NFD=NFC.normalize('NFD')
assert.notEqual(NFC,NFD);assert.deepEqual(passwordForms('abcdefghijkl-1234'),['abcdefghijkl-1234'])
const MIXED='á'.normalize('NFD')+'rvíztűrő-tükör'.normalize('NFC')+'x' // vegyes alak: csak nyersen volt nyitható
const profile={history:[],notes:[{time:1700000000000,id:null,text:'FIKTÍV-JEGYZET'}],drafts:{},favorites:[],goals:[]}

// 1. régi (nyers) jelszóval készült mentés mindhárom alakban megnyílik, az adat azonos
for(const pw of [NFC,NFD,MIXED]){
 const old=await legacySeal({version:1,...profile},pw,'psyche-aes-v1')
 const got=await unpack(old,pw)
 assert.equal(got.notes[0].text,'FIKTÍV-JEGYZET','régi mentés nem nyílt: '+JSON.stringify(pw))
}
// régi NFC mentés NFD beírással is nyílik (a másik gép billentyűzete), és fordítva
assert.equal((await unpack(await legacySeal({version:1,...profile},NFC,'psyche-aes-v1'),NFD)).notes.length,1)
assert.equal((await unpack(await legacySeal({version:1,...profile},NFD,'psyche-aes-v1'),NFC)).notes.length,1)
// 2. új mentés NFC kulccsal: mindkét alak megnyitja, a nyers NFC jelszóval kézzel visszafejthető (kulcs = NFC)
const fresh=await seal(profile,NFD)
for(const pw of [NFC,NFD])assert.equal((await unpack(fresh,pw)).notes[0].text,'FIKTÍV-JEGYZET')
{
 const km=await crypto.subtle.importKey('raw',enc.encode(NFC),'PBKDF2',false,['deriveKey'])
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:Uint8Array.from(atob(fresh.salt),c=>c.charCodeAt(0)),iterations:600000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt'])
 await crypto.subtle.decrypt({name:'AES-GCM',iv:Uint8Array.from(atob(fresh.iv),c=>c.charCodeAt(0))},key,Uint8Array.from(atob(fresh.payload),c=>c.charCodeAt(0)))
}
// 3. hibás jelszó továbbra is elutasít, a formátum azonosítója változatlan
assert.equal(fresh.format,'psyche-aes-v1')
await assert.rejects(()=>unpack(fresh,'rossz-jelszo-1234'))
const oldNfc=await legacySeal({version:1,...profile},NFC,'psyche-aes-v1')
await assert.rejects(()=>unpack(oldNfc,'rossz-jelszo-1234'))
// 4. terapeutamód: régi tároló, új tároló, hibás jelszó
const vault=thEmpty();const c=thAddClient(vault,{code:'K-1',alias:'Kék'});thAddSession(vault,c,{date:'2026-12-01',minutes:50,note:'FIKTÍV'})
for(const pw of [NFC,NFD,MIXED]){
 const old=await legacySeal({kind:'vault',data:vault},pw,TH_FORMAT)
 assert.deepEqual(await thOpenVault(old,pw),vault,'régi tároló nem nyílt')
}
assert.deepEqual(await thOpenVault(await legacySeal({kind:'vault',data:vault},NFC,TH_FORMAT),NFD),vault)
const thFresh=await thSealVault(vault,NFD)
for(const pw of [NFC,NFD])assert.deepEqual(await thOpenVault(thFresh,pw),vault)
await assert.rejects(()=>thOpenVault(thFresh,'rossz-jelszo-1234'),/Hibás jelszó/)
const oldVault=await legacySeal({kind:'vault',data:vault},NFC,TH_FORMAT)
await assert.rejects(()=>thOpenVault(oldVault,'rossz-jelszo-1234'),/Hibás jelszó/)
await assert.rejects(()=>thSealVault(vault,'rovid'),/legalább 12/)
console.log('password-nfc-test OK')
