// 10.50 · Mentés-biztonság: emlékeztető-szabály (idő mock), eszközszintű kulcsok, megosztás, tartós tár. Fiktív adat, nincs hálózat.
import assert from 'node:assert/strict'
import {dueReminders,backupDue,backupDevice,markBackup,BK50_DAYS,remindersHtml,reminderPrefs} from '../src/features/reminders.mjs'
import {backupAge,usageText,canShareFile,shareBackup,persistState,exportText50} from '../src/features/backup-safety.mjs'
const DAY=86400000,NOW=Date.UTC(2026,11,16,12)
const store=()=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),m}}
const mk=(t,n)=>({t,n})
// szabály
assert.equal(BK50_DAYS,14)
const dev=(o={})=>({last:0,snooze:0,off:false,...o})
assert.equal(backupDue(false,dev(),0,NOW),false,'üres profilnál nincs emlékeztető')
assert.equal(backupDue(true,dev(),0,NOW),true,'adat van, mentés soha')
assert.equal(backupDue(true,dev({last:NOW-14*DAY}),0,NOW),false,'pontosan 14 nap: még nem')
assert.equal(backupDue(true,dev({last:NOW-14*DAY-1}),0,NOW),true)
assert.equal(backupDue(true,dev({last:NOW-20*DAY}),NOW-2*DAY,NOW),false,'a titkosított mentés ideje (custom-0) is számít')
assert.equal(backupDue(true,dev({last:NOW-20*DAY,snooze:NOW+DAY}),0,NOW),false,'halasztva')
assert.equal(backupDue(true,dev({last:NOW-20*DAY,snooze:NOW-1}),0,NOW),true,'halasztás lejárt')
assert.equal(backupDue(true,dev({off:true}),0,NOW),false,'kikapcsolva')
// dueReminders: a 3-as fajta csak adatnál, és a meglévő kapcsolók (custom-2) érintetlenek
const state={history:[{id:'phq9',time:NOW-DAY}],notes:[],log:{}}
const due=dueReminders(state,NOW,dev({last:NOW-30*DAY}))
assert.ok(due.some(r=>r.kind===3&&r.href==='settings'))
assert.equal(dueReminders({history:[],notes:[],log:{}},NOW,dev()).length,0)
assert.equal(dueReminders(state,NOW,dev({last:NOW-DAY})).some(r=>r.kind===3),false)
assert.equal(reminderPrefs({}).length,3,'a kapcsoló-tömb 3 elemű marad')
assert.equal(state.log['custom-2'],undefined,'a szabály nem ír a mentésbe')
const html=remindersHtml(due.filter(r=>r.kind===3))
assert.match(html,/data-bk50="snooze"/);assert.match(html,/data-bk50="off"/);assert.doesNotMatch(html,/data-snooze/)
// eszközszintű kulcsok, profilonként, privát módban nem írnak
const s=store()
assert.equal(markBackup(true,'1',NOW,s),false);assert.equal(s.m.size,0,'privát módban nincs írás')
assert.equal(markBackup(false,'1',NOW,s),true);assert.equal(backupDevice('1',s).last,NOW)
assert.equal(markBackup(false,'3',NOW-DAY,s),true);assert.equal(backupDevice('3',s).last,NOW-DAY);assert.equal(backupDevice('2',s).last,0)
assert.deepEqual([...s.m.keys()].sort(),['psyche-lastbackup','psyche-lastbackup-3'])
assert.deepEqual(backupDevice('1',{getItem(){throw Error('x')}}),{last:0,snooze:0,off:true},'hozzáférési hiba nem dob')
// a mentés tartalmában nincs az új kulcs
const out=exportText50({history:[],notes:[],log:{}})
assert.ok(!/lastbackup|bk-snooze|bk-off/.test(out)&&JSON.parse(out).version===1)
// kijelzés
assert.equal(backupAge(0,NOW),null);assert.equal(backupAge(NOW-3*DAY-5,NOW),3);assert.equal(backupAge(NOW+DAY,NOW),0)
assert.equal(usageText(null),'');assert.equal(usageText({usage:5*1048576,quota:300*1048576}),'5 MB használatban, kb. 300 MB elérhető')
assert.equal(usageText({usage:0,quota:3*1073741824}),'0 MB használatban, kb. 3 GB elérhető')
assert.equal(usageText({usage:1,quota:0}),'')
// megosztás
assert.equal(canShareFile(undefined,mk),false);assert.equal(canShareFile({share(){},canShare:()=>false},mk),false)
assert.equal(canShareFile({share(){},canShare:o=>o.files.length===1},mk),true)
let got
assert.equal(await shareBackup(state,{nav:{share:async o=>{got=o}},now:NOW,mk}),'shared')
assert.equal(got.files[0].n,'psyche-2026-12-16.json');assert.equal(JSON.parse(got.files[0].t).version,1)
assert.equal(await shareBackup(state,{nav:{share:async()=>{throw Object.assign(Error(),{name:'AbortError'})}},mk}),'cancelled')
assert.equal(await shareBackup(state,{nav:{share:async()=>{throw Error('x')}},mk}),'failed')
// tartós tár
assert.deepEqual(await persistState({}),{supported:false,persisted:false,est:null})
assert.equal((await persistState({storage:{persisted:async()=>true,estimate:async()=>({usage:1,quota:2})}})).persisted,true)
assert.equal((await persistState({storage:{persisted:async()=>{throw Error()}}})).supported,false)
console.log('backup-safety-test: rendben')
