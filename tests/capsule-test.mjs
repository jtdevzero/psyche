// 11.00 · Időkapszula (levél a jövőbeli önmagadnak): modell, lezárt állapot, nyitás dátum előtt/után, mentés–visszaállítás, régi mentés, egyesítés, emlékeztető.
// Csak fiktív adat. A böngészős oldalát a tests/browser-capsule-test.mjs fedi.
import assert from 'node:assert/strict'
import {readProfile,mergeProfile,seal,unpack,dryRestore,profileCounts,diffProfile,planImport,cleanCapsule,CAPSULE_TEXT_MAX,CAPSULE_MAX_ITEMS} from '../backup.mjs'
import {create11,status11,info11,read11,list11,find11,due11,open11,saveRefl11,del11,openBounds11,addDays11,addYears11,dayDiff11,viewHtml11,listHtml11,crisisKinds11} from '../src/features/time-capsule.mjs'
import {dueReminders,remindersHtml,dueCapsuleLine} from '../src/features/reminders.mjs'
import {localDayStr} from '../src/core/format.mjs'
const at=(y,m,d,h=12,mi=0)=>new Date(y,m-1,d,h,mi).getTime() // helyi idő
const NOW=at(2026,12,20)
const SECRET='Titkos-<b>levél</b>-szöveg-12345'
const base=()=>({drafts:{},history:[],notes:[],goals:[],favorites:[]})

// 1) határok: legalább 7 nap, legfeljebb 5 év, helyi nap szerint
{
 const b=openBounds11(NOW)
 assert.equal(b.today,'2026-12-20');assert.equal(b.min,'2026-12-27');assert.equal(b.max,'2031-12-20')
 assert.equal(addYears11('2028-02-29',5),'2033-02-28','szökőnap: nem csúszik át márciusra')
 assert.equal(dayDiff11('2026-12-20','2027-01-20'),31)
 // éjfél körül a „ma” a helyi óra szerint értendő
 assert.equal(openBounds11(at(2026,12,20,0,5)).today,'2026-12-20');assert.equal(openBounds11(at(2026,12,20,23,55)).today,'2026-12-20')
 const s=base()
 assert.deepEqual([create11(s,{text:SECRET,open:'2026-12-26'},NOW).error,create11(s,{text:SECRET,open:'2026-12-27'},NOW).ok],['range',true])
 assert.equal(create11(s,{text:SECRET,open:'2031-12-21'},NOW).error,'range')
 assert.equal(create11(s,{text:SECRET,open:'2031-12-20'},NOW).ok,true)
 assert.equal(create11(s,{text:'   ',open:'2027-06-01'},NOW).error,'empty')
 assert.equal(create11(s,{text:'x'.repeat(CAPSULE_TEXT_MAX+1),open:'2027-06-01'},NOW).error,'long')
 assert.equal(create11(s,{text:'x',open:'2027-6-1'},NOW).error,'range')
 assert.equal(create11(s,{text:'x',open:undefined},NOW).error,'range')
 assert.equal(s.capsules.length,2)
 assert.equal(create11(s,{text:'ugyanaz az ezredmásodperc',open:'2027-06-01'},NOW).capsule.time,NOW+2,'az azonosító egyedi marad')
}

// 2) lezárt állapot: a nyilvános nézet és a HTML nem tartalmaz szöveget; nyitás dátum előtt nem nyitható
{
 const s=base(),c=create11(s,{text:SECRET,open:'2027-01-15'},NOW).capsule
 assert.equal(status11(c,NOW),'sealed')
 const info=info11(c,NOW)
 assert.equal(info.daysLeft,26);assert.equal(info.created,'2026-12-20')
 assert.equal(JSON.stringify(info).includes('levél'),false);assert.equal('text' in info,false)
 assert.equal(read11(c,NOW),null)
 for(const html of [listHtml11(s,NOW),viewHtml11(s,c.time,NOW)])assert.equal(html.includes('Titkos'),false,'a lezárt szöveg nem kerül a HTML-be')
 assert.match(listHtml11(s,NOW),/data-status="sealed"/)
 assert.equal(open11(s,c.time,at(2027,1,14,23,59)),false,'a nyitás napja előtt nem nyílik')
 assert.equal(c.opened,undefined)
 assert.equal(saveRefl11(s,c.time,'korai').ok,false,'önreflexió csak megnyitás után')
 // a nyitás napján (helyi nap) kinyitható, de a szöveg csak az explicit megnyitás után látszik
 const day=at(2027,1,15,0,1)
 assert.equal(status11(c,day),'ready');assert.equal(read11(c,day),null)
 assert.equal(viewHtml11(s,c.time,day).includes('Titkos'),false,'kinyitható, de még nem megnyitott: nincs szöveg')
 assert.match(viewHtml11(s,c.time,day),/id="capOpen"/)
 assert.equal(due11(s,day).length,1);assert.equal(due11(s,NOW).length,0)
 assert.equal(open11(s,c.time,day),true)
 assert.equal(status11(c,day),'opened');assert.equal(due11(s,day).length,0)
 // megnyitás után olvasható, escape-elve
 const html=viewHtml11(s,c.time,day)
 assert.equal(html.includes('<b>levél</b>'),false,'a felhasználói szöveg escape-elve jelenik meg')
 assert.ok(html.includes('Titkos-&lt;b&gt;levél&lt;/b&gt;-szöveg-12345'))
 assert.equal(read11(c,day).text,SECRET)
 // önreflexió: opcionális, módosítható, törölhető; hosszkorlát
 assert.equal(saveRefl11(s,c.time,'  Sok minden változott.  ',day+1).ok,true);assert.equal(c.reflection,'Sok minden változott.');assert.equal(c.rtime,day+1)
 assert.equal(saveRefl11(s,c.time,'x'.repeat(2001)).error,'long')
 assert.equal(saveRefl11(s,c.time,'').cleared,true);assert.equal('reflection' in c,false);assert.equal('rtime' in c,false)
 assert.equal(open11(s,c.time,day+5),false,'kétszer nem nyitható (nincs felülírás)')
 // törlés
 assert.equal(del11(s,c.time),true);assert.equal(find11(s,c.time),undefined);assert.equal(del11(s,c.time),false)
 assert.match(viewHtml11(s,c.time,day),/nem található/)
}

// 3) krízisbiztonság: a levél előtt megjelenik a krízisblokk, a szöveget semmi nem elemzi
{
 const s=base(),c=create11(s,{text:'Ne elemezd ezt a szöveget.',open:'2027-02-01'},NOW).capsule
 const ready=at(2027,2,1)
 assert.equal(viewHtml11(s,c.time,ready).includes('116-123'),false,'nincs krízisjelzés → nincs blokk')
 s.history=[{id:'phq9',time:at(2027,1,25),d:{total:['Összpont',21,0,27]},h:'',safety:true}]
 assert.deepEqual(crisisKinds11(s.history,ready).includes('self-harm'),true)
 const pre=viewHtml11(s,c.time,ready)
 assert.ok(pre.includes('116-123')&&pre.includes('112'),'a megnyitás előtt is látszik')
 open11(s,c.time,ready)
 const html=viewHtml11(s,c.time,ready)
 assert.ok(html.indexOf('116-123')>0&&html.indexOf('116-123')<html.indexOf('Ne elemezd'),'a krízisblokk a levél ELŐTT áll')
 // régi (14 napnál régebbi, nem legutóbbi) krízisjelzés nem jelenik meg újra
 s.history=[{id:'who5',time:ready,d:{total:['x',50,0,100]},h:'',safety:false},{id:'phq9',time:at(2026,6,1),d:{total:['Összpont',21,0,27]},h:'',safety:true}]
 assert.equal(viewHtml11(s,c.time,ready).includes('116-123'),false)
 // a lezárt oldal nem mutat krízisblokkot és szöveget sem
 const s2=base();s2.history=[{id:'phq9',time:NOW,d:{total:['Összpont',21,0,27]},h:'',safety:true}]
 const c2=create11(s2,{text:'Zárt.',open:'2027-02-01'},NOW).capsule
 assert.equal(viewHtml11(s2,c2.time,NOW).includes('Zárt.'),false)
}

// 4) tárolás: új opcionális kulcs; a régi mentés (kapszula nélkül) változatlanul olvasható; kör-út, titkosítás, tolerant mód
{
 const s=base()
 const a=create11(s,{text:SECRET,open:'2027-01-15'},NOW).capsule
 const b=create11(s,{text:'Második',open:'2027-06-01'},NOW+1000).capsule
 open11(s,a.time,at(2027,1,15));saveRefl11(s,a.time,'Változott.',at(2027,1,16))
 const plain=JSON.parse(JSON.stringify({version:1,...s}))
 const back=readProfile(plain)
 assert.deepEqual(JSON.parse(JSON.stringify(back.capsules)),JSON.parse(JSON.stringify(list11(s))))
 assert.deepEqual(readProfile(JSON.parse(JSON.stringify({version:1,...back}))),back,'ismételt beolvasás azonos')
 // régi mentés: nincs `capsules` kulcs, és nem is jön létre
 const old=readProfile({version:1,drafts:{},history:[],notes:[],goals:[],favorites:[]})
 assert.equal('capsules' in old,false)
 assert.equal('capsules' in readProfile({version:1,drafts:{},history:[],notes:[{id:null,time:3,text:'j'}]}),false)
 assert.deepEqual(readProfile({version:1,drafts:{},history:[],notes:[],capsules:[]}).capsules,[])
 // titkosított kör-út (a lezárt levél a jelszavas mentésben védett, de a profilban szerepel)
 const pass='kapszula-teszt-1234'
 const sealed=await seal(s,pass)
 assert.equal(JSON.stringify(sealed).includes('Titkos'),false,'a titkosított fájlban nincs nyílt szöveg')
 assert.deepEqual(await unpack(sealed,pass),back)
 // a profil-export nyílt szöveget tartalmaz (mint a jegyzetek): ez a tervezett, felületi szintű lezárás
 assert.ok(JSON.stringify(plain).includes('Titkos'))
 // érvénytelen elem: szigorú módban hiba, tűrő módban karantén (kind: extra), onnan visszatér és nem jelenik meg adatként
 for(const bad of [{time:5,open:'2027-02-30',text:'x'},{time:5,open:'2027-01-01',text:''},{time:5,open:'2027-01-01',text:'x',reflection:'y'},{time:5,open:'2027-01-01',text:'x',kinyitva:1},{time:5,open:'2027-01-01',text:'x'.repeat(CAPSULE_TEXT_MAX+1)},{time:'5',open:'2027-01-01',text:'x'}]){
  assert.equal(cleanCapsule(bad),null,JSON.stringify(bad).slice(0,60))
  assert.throws(()=>readProfile({...plain,capsules:[...plain.capsules,bad]}),/Érvénytelen/)
  const t=readProfile({...plain,capsules:[...plain.capsules,bad]},{tolerant:true})
  assert.equal(t.capsules.length,2);assert.deepEqual(t.quarantine.map(x=>[x.kind,x.key]),[['extra','capsules']])
  assert.deepEqual(t.quarantine[0].value,bad)
  const again=readProfile({version:1,...JSON.parse(JSON.stringify(t))},{tolerant:true})
  assert.deepEqual(JSON.parse(JSON.stringify(again.quarantine)),JSON.parse(JSON.stringify(t.quarantine)),'a karantén stabil')
 }
 assert.throws(()=>readProfile({...plain,capsules:{}}),/Érvénytelen/)
 assert.equal(readProfile({...plain,capsules:'x'},{tolerant:true}).quarantine[0].key,'capsules')
 // azonos azonosító kétszer: a második nem veszik el (tolerant), szigorúan hiba
 assert.throws(()=>readProfile({...plain,capsules:[...plain.capsules,plain.capsules[0]]}),/Érvénytelen/)
 // darabszám-korlát
 const many=Array.from({length:CAPSULE_MAX_ITEMS+3},(_,i)=>({time:1000+i,open:'2027-01-01',text:'x'}))
 assert.equal(readProfile({...plain,capsules:many},{tolerant:true}).capsules.length,CAPSULE_MAX_ITEMS)
 assert.equal(readProfile({...plain,capsules:many},{tolerant:true}).quarantine.length,3)
 // az újabb mentésből a régi kiadás ismeretlen mezőként átviszi: ugyanazt kapjuk vissza, ha a kulcs nem volna ismert
 assert.deepEqual(profileCounts(back).capsules,2)
 assert.equal('capsules' in profileCounts(old),false)
}

// 5) egyesítés, különbség, próbavisszaállítás
{
 const a=base(),b=base()
 const c1=create11(a,{text:'Közös',open:'2027-03-01'},NOW).capsule
 b.capsules=[{...c1}]
 const c2=create11(b,{text:'Csak a fájlban',open:'2027-04-01'},NOW+5000).capsule
 // a fájl példánya megnyitott, önreflexióval; a helyi még nem: kiegészül, a levél nem duplázódik
 b.capsules.find(x=>x.time===c1.time).opened=at(2027,3,1);b.capsules.find(x=>x.time===c1.time).reflection='A fájlból';b.capsules.find(x=>x.time===c1.time).rtime=at(2027,3,2)
 const m=mergeProfile(a,b)
 assert.equal(m.capsules.length,2)
 const mc=m.capsules.find(x=>x.time===c1.time)
 assert.deepEqual([mc.opened,mc.reflection],[at(2027,3,1),'A fájlból'])
 assert.deepEqual(m.capsules.map(x=>cleanCapsule(x)!==null),[true,true])
 // a helyi önreflexió nem íródik felül
 a.capsules[0].opened=at(2027,3,1);a.capsules[0].reflection='Helyi'
 assert.equal(mergeProfile(a,b).capsules.find(x=>x.time===c1.time).reflection,'Helyi')
 // azonos idő, eltérő levél: mindkettő megmarad
 const x=base();x.capsules=[{time:c1.time,open:'2027-05-05',text:'Másik'}]
 const m2=mergeProfile(a,x);assert.equal(m2.capsules.length,2);assert.ok(m2.capsules.some(y=>y.text==='Másik'))
 // az egyesítés nem módosítja a bemenetet, és ismételve ugyanazt adja
 assert.deepEqual(mergeProfile(m,m).capsules,m.capsules)
 assert.equal(a.capsules.length,1)
 // kapszula nélküli profilok: nincs `capsules` kulcs
 assert.equal('capsules' in mergeProfile(base(),base()),false)
 // diff és próba
 const d=diffProfile(base(),b);assert.ok(d.added.includes('capsules:'+c1.time)&&d.added.includes('capsules:'+c2.time))
 assert.deepEqual(diffProfile(b,b).added,[])
 const r=dryRestore(base(),readProfile(JSON.parse(JSON.stringify({version:1,...b}))))
 assert.equal(r.file.capsules,2);assert.equal(r.added.capsules,2);assert.equal(r.lostOnFullRestore.capsules,undefined)
 assert.equal(dryRestore(a,readProfile(JSON.parse(JSON.stringify({version:1,...base()})))).lostOnFullRestore.capsules,1,'teljes visszaállításnál elvesző levél jelezve')
 const plan=planImport(base(),readProfile(JSON.parse(JSON.stringify({version:1,...b}))),{},[])
 assert.equal(plan.hasChanges,true);assert.equal(plan.pending.capsules.length,2)
}

// 6) emlékeztető: egyetlen szelíd sor, csak esedékes és még meg nem nyitott levélnél; halasztható; üres profilon is megjelenhet
{
 const s=base();create11(s,{text:'a',open:'2027-01-15'},NOW);create11(s,{text:'b',open:'2027-01-16'},NOW+1)
 assert.deepEqual(dueReminders(s,NOW),[],'lezárt: nincs sor')
 assert.equal(dueCapsuleLine(s,at(2027,1,14),0),null)
 const one=dueReminders(s,at(2027,1,15),{last:0,snooze:0,off:true})
 assert.deepEqual(one.map(r=>[r.kind,r.href]),[[4,'capsule/'+s.capsules[0].time]])
 const two=dueReminders(s,at(2027,1,20),{last:0,snooze:0,off:true})
 assert.equal(two.length,1,'több esedékes levél is csak egy sor');assert.equal(two[0].href,'capsule')
 assert.equal(dueCapsuleLine(s,at(2027,1,20),at(2027,1,25)),null,'halasztva')
 assert.ok(!/data-snooze/.test(remindersHtml(two)),'nem a profilba írt halasztás (custom-3-N)')
 assert.ok(/data-cap11="snooze"/.test(remindersHtml(two)))
 open11(s,s.capsules[0].time,at(2027,1,15));open11(s,s.capsules[1].time,at(2027,1,16))
 assert.deepEqual(dueReminders(s,at(2027,1,20),{last:0,snooze:0,off:true}),[])
}

// 7) kis ellenőrzés: a helyi nap nem UTC
assert.equal(localDayStr(at(2026,12,20,0,30)),'2026-12-20');assert.equal(localDayStr(at(2026,12,20,23,30)),'2026-12-20')
console.log('OK capsule-test: határok, lezárt állapot, nyitás, önreflexió, krízisblokk, tárolás, karantén, egyesítés, emlékeztető')
