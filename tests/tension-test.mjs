// 10.95 · Eltérő irányú jelzések: csak ha mindkét mérés megvan, és pontosan az egyik lépi át a küszöböt; új küszöb nincs (a meglévő mintaszabályok küszöbei). Fiktív adat.
import assert from 'node:assert/strict'
import {tension50,tensionHtml50} from '../studio.mjs'
const row=(id,k,v,lo=0,hi=100,time=1700000000000)=>({id,time,d:{[k]:[k,v,lo,hi]}})
const ids=h=>tension50(h).map(x=>x.t.id)
assert.deepEqual(ids([]),[],'mérés nélkül nincs jelzés')
assert.deepEqual(ids([row('ecr','anx',5)]),[],'egy mérésből nincs jelzés')
assert.deepEqual(ids([row('ecr','anx',5,1,7),row('kotodes','anx',20)]),['att-anx'],'az egyik jelez, a másik nem')
assert.deepEqual(ids([row('ecr','anx',5,1,7),row('kotodes','anx',60)]),[],'mindkettő jelez: nincs eltérés')
assert.deepEqual(ids([row('ecr','anx',2,1,7),row('kotodes','anx',20)]),[],'egyik sem jelez: nincs eltérés')
assert.deepEqual(ids([row('who5','total',70),row('pss','total',30,0,40)]),['wb-stress'])
assert.deepEqual(ids([row('who5','total',30),row('pss','total',30,0,40)]),[],'mindkettő a nehézség felé: nincs eltérés')
const html=tensionHtml50(tension50([row('who5','total',70),row('pss','total',30,0,40)]),s=>String(s).replace(/</g,'&lt;'))
assert.match(html,/nem hiba és nem ellentmondás/);assert.match(html,/Mért érték/);assert.match(html,/2023|2024/,'a mérés dátuma látszik');assert.doesNotMatch(html,/okozza|ezért van|bizonyít/i,'nincs ok-okozati állítás')
assert.equal(tensionHtml50([],String),'')
console.log('OK: eltérő irányú jelzések –',4,'szabály, küszöb alatt/felett, dátum, nincs jelzés egy mérésből')
