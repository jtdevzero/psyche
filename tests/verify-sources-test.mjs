import assert from 'node:assert/strict'
import {verifyAll,verifyOne,parseStored,overlap} from '../tools/verify-sources.mjs'
const srcs={
 ok:['Levis és mtsai · PHQ-9 screening accuracy','Metaanalízis','111'],
 wrongAuthor:['Kovács és mtsai · PHQ-9 screening accuracy','Metaanalízis','111'],
 missing:['Valaki · Nincs ilyen cikk','Cikk','222'],
 web:['NHS · Thought record','Útmutató','https://example.test/thought'],
 webOff:['NHS · Thought record','Útmutató','https://example.test/other']
}
const json=o=>({ok:true,status:200,json:async()=>o,text:async()=>''})
const fake=async url=>{
 if(url.includes('esummary')&&url.includes('id=111'))return json({result:{111:{title:'Accuracy of the PHQ-9 screening for depression: a meta-analysis',authors:[{name:'Levis B'}],pubdate:'2019 Apr',source:'BMJ'}}})
 if(url.includes('esummary'))return json({result:{222:{error:'cannot get document summary'}}})
 if(url.endsWith('/thought'))return {ok:true,status:200,text:async()=>'<html><title>Thought record - NHS</title>'}
 if(url.endsWith('/other'))return {ok:true,status:200,text:async()=>'<title>Cookie notice</title>'}
 throw new Error('nincs hálózat')
}
const r=await verifyAll(srcs,fake)
assert.equal(r.sources.ok.status,'ellenőrzött');assert.equal(r.sources.ok.resolved.year,'2019')
assert.equal(r.sources.wrongAuthor.status,'eltér')
assert.equal(r.sources.missing.status,'nem található')
assert.equal(r.sources.web.status,'ellenőrzött');assert.equal(r.sources.webOff.status,'elérhető, kézi ellenőrzés kell')
assert.equal(r.verified,2);assert.equal(r.mismatched,2);assert.equal(r.networkRan,true)
// hálózat nélkül: nem futott, nulla ellenőrzött
const off=await verifyAll(srcs,async()=>{throw new Error('offline')})
assert.equal(off.networkRan,false);assert.equal(off.verified,0);assert.equal(off.notRun,5)
assert.equal(parseStored(['A · B','t','10.1000/x']).kind,'url');assert.equal(parseStored(['A · B','t','https://doi.org/10.1000/x']).doi,'10.1000/x')
assert.ok(overlap('Short Schema Mode Inventory','Short Schema Mode Inventory (SMI): validity')>.9)
console.log('OK: forrásellenőrzés – egyezés, eltérés, hiányzó azonosító, weboldal, hálózat nélküli jelzés')
