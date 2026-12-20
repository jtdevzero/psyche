// Beállítások nézet: nyelv, helyi profil és védelem, titkosított mentés és visszaállítás, export, törlés.
// Az app állapotát a `ctx` objektumon át éri el (ctx.state, ctx.db, ctx.temporary, ctx.locked, ctx.stale élő értékek),
// így a viselkedés megegyezik azzal, amikor a kód még az app.mjs-ben volt. A mentés, titkosítás és ütközéskezelés logikája változatlan.
import {$,main} from '../core/dom.mjs'
import {stateView} from '../ui/states.mjs'
import {seal,unpack,mergeProfile,migrate7,dryRestore,draftConflicts,planImport} from '../../backup.mjs'
import {i18nLang} from '../../loader.mjs'
import {dlg} from '../core/i18n.mjs'
import {markBackup} from './reminders.mjs'
export function createSettings(ctx){
 const {slot,save,lockNow,panel,rememberHub,empty}=ctx
 function privacy(){
  if(ctx.temporary)return '<a href="./#today" class="btn">Privát mód befejezése</a>'
  return `<section class="taskBox"><h3>Helyi profil · ${slot}</h3><div class="tools">${[1,2,3,4,5].map(i=>`<a class="${i==slot?'btn':'tag'}" href="?${i===1?'':'profile='+i}#today">${i}. profil</a>`).join('')}</div><p>Az 1. profil az eredeti adataidat tartalmazza. A többi külön helyi tárat használ. Közös eszközön minden profilt külön zárolj.</p><h3>Helyi védelem</h3>
  ${ctx.db?.encrypted?'<p>A profil jelszóval védett. Öt perc inaktivitás után automatikusan zároljuk.</p><button id="nowLock">Zárolás</button><button id="unseal">Titkosítás kikapcsolása</button>':'<p>A helyi profil jelenleg titkosítatlan. A zároláshoz legalább 12 karakteres jelszó kell. Ha elfelejted, nincs jelszó-visszaállítás. Előtte tölts le egy ellenőrzött mentést.</p><label>Új helyi jelszó<input type="password" id="localKey" autocomplete="new-password"></label><label>Jelszó ismét<input type="password" id="localAgain" autocomplete="new-password"></label><button id="protect">Profil titkosítása</button>'}
  <p id="protection" role="status"></p><a class="tag" href="?private=1#center">Üres privát munkamenet →</a>
  <p>A privát munkamenet bezárásakor az új adatok elvesznek. A böngésző előzményeit és a letöltött fájlokat a funkció nem törli.</p></section>`
 }
 function privacyEvents(){
  if(ctx.temporary){$('#inspect').disabled=true;$('#erase').disabled=true;return}
  if($('#nowLock'))$('#nowLock').onclick=lockNow
  const action=$('#protect')||$('#unseal')
  action.onclick=async()=>{
   const key=$('#localKey')?.value||''
   if(ctx.db?.encrypted){if(!confirm(dlg('A helyi adatok újra titkosítatlanul lesznek tárolva. Folytatod?')))return}
   else if(key.length<12||key!==$('#localAgain').value){$('#protection').textContent='Két azonos, legalább 12 karakteres jelszót adj meg.';return}
   document.body.inert=true
   if(await save(ctx.state,key)){rememberHub(null);location.reload()}
   else{document.body.inert=false;$('#protection').textContent='A váltás sikertelen.'}
  }
 }
 function backupControls(){
  const message=$('#msg'),pass=$('#pass'),file=$('#backupFile'),apply=$('#apply'),preview=$('#preview')
  const restore=document.createElement('button')
  restore.hidden=true;restore.textContent='Teljes profil visszaállítása ebből a fájlból';restore.className='danger'
  const full=document.createElement('details');full.id='fullRestore';full.hidden=true // 10.92 · a teljes felülírás külön, lenyitható szakasz: nem az egyesítés része
  const fs=document.createElement('summary');fs.textContent='Teljes felülírás (ritkán kell)'
  const fp=document.createElement('p');fp.textContent='Ez nem egyesít: a jelenlegi profil minden adatát lecseréli a fájl tartalmára, a frissebb bejegyzéseket is. Csak akkor használd, ha előbb mentetted a jelenlegi profilt.'
  full.append(fs,fp,restore);apply.after(full)
  let pending=null,point=null,currentPlan=null
  const fail=(key,detail)=>{message.textContent='';$('#stateSlot').innerHTML=stateView(key,{detail})}
  const conf=document.createElement('div');conf.id='draftConf';preview.after(conf)
  const reset=()=>{conf.textContent='';pending=null;currentPlan=null;point=null;restore.hidden=true;full.hidden=true;full.open=false;apply.hidden=true;apply.disabled=false;preview.textContent='';message.textContent='';$('#stateSlot').innerHTML=''}
  file.onchange=pass.oninput=reset
  $('#lock').onclick=async e=>{
   const b=e.currentTarget
   reset()
   if(pass.value.length<12){message.textContent='Legalább 12 karakteres jelszót adj meg.';return}
   if(pass.value!==$('#repeat').value){message.textContent='A két jelszó eltér.';return}
   b.disabled=true
   try{
    const key7=pass.value
    const data=await seal(structuredClone(ctx.state),key7)
    await unpack(data,key7)
    if(ctx.locked||!pass.isConnected)return
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
    if(!ctx.temporary){ctx.state.log??={};ctx.state.log['custom-0']={time:Date.now(),text:'',values:[]};save()}
    a.download='psyche-'+new Date().toISOString().replace(/[:.]/g,'-')+'.locked.json';a.click();markBackup(ctx.temporary,slot)
    setTimeout(()=>URL.revokeObjectURL(a.href),3000)
    pass.value=$('#repeat').value='';message.textContent='Elindult a titkosított fájl letöltése.'
   }catch{message.textContent='Nem sikerült a titkosítás. Használj HTTPS-kapcsolatot támogató böngészőt.'}
   finally{b.disabled=false}
  }
  // Szigorú import: ha a fájl titkosítása rendben van, de egyes tételek nem illeszkednek a jelenlegi kérdőívekhez, a tételek külön őrzésével mégis beolvasható.
  let keepQuarantine=false
  const kindLabel={draft:'piszkozat',history:'mérés',notes:'jegyzet',goals:'cél',favorites:'kedvenc',log:'megfigyelés',studio:'műhely-adat',extra:'egyéb mező'}
  async function offerQuarantine(text,secret){
   try{
    const d=await unpack(JSON.parse(text),secret,{tolerant:true})
    const list=d.quarantine||[];if(!list.length)return false
    const by={};for(const x of list)by[x.kind]=(by[x.kind]||0)+1
    reset()
    message.textContent=`A mentés így nem fogadható el: ${list.length} tétel érvénytelen a jelenlegi kérdőívek vagy szerkezet szerint (`+Object.entries(by).map(([k,n])=>n+' '+kindLabel[k]).join(', ')+'). Külön őrizve beolvashatod: nem jelennek meg adatként, de nem vesznek el, és a mentéssel együtt maradnak.'
    const keep=document.createElement('button');keep.type='button';keep.className='btn';keep.textContent='Beolvasás, a nem illeszkedő tételek külön őrzésével'
    keep.onclick=()=>{keepQuarantine=true;pass.value=secret;$('#inspect').click()}
    preview.append(keep)
    return true
   }catch{return false}
  }
  $('#inspect').onclick=async e=>{
   const tol=keepQuarantine;keepQuarantine=false
   reset()
   const f=file.files[0],b=e.currentTarget
   if(!f){message.textContent='Előbb válassz mentési fájlt.';return}
   if(f.size>50*1024*1024){message.textContent='A fájl meghaladja az 50 MB-os importkorlátot.';return}
   b.disabled=pass.disabled=file.disabled=true
   const secret=pass.value
   try{
    const data=migrate7(await unpack(JSON.parse(await f.text()),secret,{tolerant:tol}))
    if(!ctx.db)throw Error()
    if(ctx.locked||!pass.isConnected)return
    point=data;restore.hidden=false;full.hidden=false
    const found=draftConflicts(ctx.state,data),choices={}
    for(const c of found)if(c.kind==='clash')await Promise.resolve(ctx.ensureTest?.(c.id)).catch(()=>{}) // a vitás tételek szövegéhez
    const sameIds=Object.keys(data.drafts).filter(id=>ctx.state.drafts[id]&&!found.some(c=>c.id===id)&&JSON.stringify(ctx.state.drafts[id].a)===JSON.stringify(data.drafts[id].a)).length
    const count=x=>(x.capsules?.length||0)+Object.values(x.studio||{}).reduce((n,list)=>n+list.length,0)+Object.keys(x.log||{}).length+x.favorites.length+x.goals.length+x.history.length+x.notes.length+Object.keys(x.drafts).length
    const when=t=>t?new Date(t).toLocaleString('hu-HU'):'nincs időbélyeg'
    const recompute=()=>{
     let plan;try{plan=planImport(ctx.state,data,choices,found);pending=plan.pending}catch{
      pending=null;apply.hidden=true
      message.textContent='Az ellenőrzött mentés nem egyesíthető a jelenlegi profillal. Ellenőrizd az aktív fókuszok számát. A teljes visszaállítás felülírja a profilt.'
      return false
     }
     const added=count(pending)-count(ctx.state)
     const delta=plan.delta,changed=delta.modified.length+delta.added.length // 10.80 · közös változáslista: a módosult jelölés és olvasási haladás is változás
     currentPlan=plan
     const open=plan.open // tételenként: nyitott döntés
     const n=(a,b)=>a-b,mod=pre=>delta.modified.filter(x=>x.startsWith(pre)).length
     const groups=[['Új megfigyelés',n(Object.keys(pending.log||{}).length,Object.keys(ctx.state.log||{}).length)],['Új kedvenc',n(pending.favorites.length,ctx.state.favorites.length)],['Új cél',n(pending.goals.length,ctx.state.goals.length)],['Új mérés',n(pending.history.length,ctx.state.history.length)],['Új jegyzet',n(pending.notes.length,ctx.state.notes.length)],['Új levél a jövőbeli önmagadnak',n((pending.capsules||[]).length,(ctx.state.capsules||[]).length)],['Új piszkozat',n(Object.keys(pending.drafts).length,Object.keys(ctx.state.drafts).length)],['Bővülő vagy cserélődő piszkozat (válasz vagy jelölés)',mod('draft:')],['Bővülő meglévő megfigyelés (pl. olvasási haladás, útvonal)',mod('log:')],['Azonos piszkozat, kihagyva',sameIds]].filter(([,v])=>v>0) // 10.92 · a nullás csoport nem jelenik meg
     preview.textContent=''
     const head=document.createElement('p');head.className='importhead'
     head.textContent=open?`${open} válaszról kell döntened, mielőtt hozzáadod.`:added||changed?`Hozzáadáskor ${added>0?added+' új elem kerül be':'a meglévő elemek bővülnek'}${changed?'; '+changed+' meglévő tétel módosul':''}. Semmi nem törlődik.`:'Nincs új adat a mentésben.'
     preview.append(head)
     if(groups.length){const ul=document.createElement('ul');ul.className='importgroups';for(const [l,v] of groups){const li=document.createElement('li');li.textContent=`${l}: ${v}`;ul.append(li)};preview.append(ul)}
     if(count(data)-added>0){const k=document.createElement('p');k.className='muted';k.textContent=`Kihagyva (már megvan, vagy nem vihető át): ${count(data)-added}`;preview.append(k)}
     if(plan.skipped.length){const k=document.createElement('p');k.textContent='Kihagyott program (azonos kezdőnap, eltérő hossz): '+plan.skipped.map(x=>x.key.slice(6)+' · helyi: '+x.local.days+' napos, '+x.local.done+' kész nap · fájl: '+x.file.days+' napos, '+x.file.done+' kész nap').join('; ')+'. A helyi program marad, a fájlbeli nem kerül be.';preview.append(k)}
     apply.hidden=!(added||changed)
     apply.disabled=open>0
     message.textContent=open?`Piszkozat-ütközés: ${open} tételnél válassz. A nem vitás válaszok mindenképp megmaradnak, és az „Új adatok hozzáadása” addig nem ír semmit.`:added||changed?'Ellenőrizd az összesítést, majd kattints a hozzáadásra.':'Nincs új adat a mentésben.'
     return true
    }
    conf.textContent=''
    if(found.length){
     const ul=document.createElement('ul')
     for(const c of found){
      const li=document.createElement('li'),sum=`helyi: ${c.local.n} válasz (${when(c.local.updated)}) · fájl: ${c.file.n} válasz (${when(c.file.updated)})`
      if(c.kind==='union'){li.textContent=`${c.id} piszkozat: nincs ellentmondó válasz, a két oldal válaszai egyesülnek, semmi nem vész el. ${sum}.`}
      else{
       li.append(`${c.id} piszkozat: eltérő válasz a(z) ${c.clash.join(', ')}. tételnél. ${sum}. A csak az egyik oldalon szereplő válaszok mindenképp megmaradnak; csak a vitás tételekről döntesz. ${c.auto?'Javasolt: '+(c.auto==='file'?'a fájlé':'a helyi')+' (csak javaslat: a döntés a tiéd). ':''}`)
       const t=ctx.tests?.[c.id],all=document.createElement('select')
       all.setAttribute('aria-label',c.id+' piszkozat: minden vitás tétel')
       for(const [v,x] of [['','Mind a vitásnál: — válassz —'],['local','Mind a vitásnál a helyi'],['file','Mind a vitásnál a fájlbeli'],...(c.auto?[['auto','Mind a vitásnál a javasolt ('+(c.auto==='file'?'fájlbeli':'helyi')+')']]:[])]){const o=document.createElement('option');o.value=v;o.textContent=x;all.append(o)}
       const dl=document.createElement('ul'),sels=[]
       for(const q of c.clash){
        const row=document.createElement('li'),sel=document.createElement('select')
        const item=t?.items?.find(it=>it.n===q),lab=side=>{const v=(side==='file'?data:ctx.state).drafts[c.id].a[q];return t&&item?(t.options(item).find(o=>o.v===v)?.l??String(v)):String(v)}
        sel.setAttribute('aria-label',`${c.id} piszkozat, ${q}. tétel: melyik válasz maradjon`)
        for(const [v,x] of [['',c.auto?'— válassz (javasolt: '+(c.auto==='file'?'a fájlé':'a helyi')+') —':'— válassz —'],['local','Helyi: '+lab('local')],['file','Fájl: '+lab('file')]]){const o=document.createElement('option');o.value=v;o.textContent=x;sel.append(o)}
        sel.onchange=()=>{const m=choices[c.id]=(typeof choices[c.id]==='object'?choices[c.id]:{});if(sel.value)m[q]=sel.value;else delete m[q];if(!Object.keys(m).length)delete choices[c.id];recompute()}
        sels.push([q,sel]);row.append(`${q}. tétel${item?': '+String(item.t).replace(/<[^>]*>/g,'').slice(0,80):''} `,sel);dl.append(row)
       }
       all.onchange=()=>{if(all.value){const v=all.value==='auto'?c.auto:all.value;choices[c.id]=Object.fromEntries(c.clash.map(q=>[q,v]));for(const [q,sel] of sels)sel.value=v}else{delete choices[c.id];for(const [,sel] of sels)sel.value=''}recompute()}
       li.append(all,dl)
      }
      ul.append(li)
     }
     conf.append(ul)
    }
    recompute()
   }catch{if(!tol&&ctx.db&&await offerQuarantine(await f.text().catch(()=>'null'),secret))return;if(ctx.db)fail('importBad','Hibás jelszó vagy érvénytelen mentés.');else fail('storage')}
   finally{pass.value=$('#repeat').value='';b.disabled=pass.disabled=file.disabled=false}
  }
  $('#dryrun').onclick=async e=>{
   reset()
   const f=file.files[0],b=e.currentTarget
   if(!f){message.textContent='Előbb válassz mentési fájlt.';return}
   if(f.size>50*1024*1024){message.textContent='A fájl meghaladja az 50 MB-os importkorlátot.';return}
   b.disabled=pass.disabled=file.disabled=true
   try{
    const data=migrate7(await unpack(JSON.parse(await f.text()),pass.value))
    if(ctx.locked||!pass.isConnected)return
    const r=dryRestore(ctx.state,data),lab={measurements:'mérés',notes:'jegyzet',drafts:'piszkozat',favorites:'kedvenc',goals:'cél',observations:'megfigyelés',capsules:'levél'}
    const part=o=>Object.entries(lab).map(([k,n])=>(o[k]||0)+' '+n).join(' · ')
    preview.textContent=`Próbavisszaállítás, semmi nem íródott át. A fájl rendben van és olvasható (${r.stable?'a beolvasás ismételve is azonos':'a beolvasás ismételve eltér'}). A fájlban: ${part(r.file)}. Egyesítéskor új: ${r.added?part(r.added):'nem egyesíthető'}. Teljes visszaállításnál elveszne a jelenlegi profilból: ${part(r.lostOnFullRestore)}. Piszkozatok tartalom szerint: ${r.draftsFull.missing} hiányzik a fájlból · ${r.draftsFull.shorter} rövidebb a fájlban · ${r.draftsFull.changed} eltér · ${r.draftsFull.same} azonos; a teljes visszaállítás ${r.draftsFull.answersLost} jelenlegi piszkozat-választ dobna el. Egyesítéskor ${r.draftConflicts.filter(c=>c.kind==='clash').length} piszkozatnál kell választanod.`
    message.textContent='A próba csak ellenőrzés volt: a profilod változatlan.'
   }catch{if(ctx.db)fail('importBad','Hibás jelszó vagy érvénytelen mentés.');else fail('storage')}
   finally{pass.value=$('#repeat').value='';b.disabled=pass.disabled=file.disabled=false}
  }
  restore.onclick=async()=>{
   if(!point||ctx.locked||ctx.stale||!ctx.db||!confirm(dlg('A kiválasztott mentés felülírja az aktív profil összes adatát, a frissebb bejegyzéseket is. Csak akkor folytasd, ha már mentetted az aktuális profilt. Visszaállítod?')))return
   const snapshot=point
   reset();main.inert=true
   try{if(await save(snapshot)){ctx.state=snapshot;file.value='';location.reload()}else fail('restoreFail')}finally{main.inert=ctx.stale}
  }
  apply.onclick=async()=>{
   if(!pending||!ctx.db)return
   if(!currentPlan||currentPlan.open>0||!currentPlan.canApply){message.textContent='Előbb döntened kell a vitás tételeknél, addig semmi nem íródik.';return} // 10.91 · a mentéskezelő maga is ellenőrzi a tervet
   const next=pending
   reset()
   main.inert=true
   if(await save(next)){ctx.state=next;file.value='';message.textContent='A helyi mentés frissült.'}
   else message.textContent='Nem sikerült a mentés.'
   main.inert=ctx.stale
  }
 }
 // 10.51 · olvashatóság: lusta modul, eszközszintű beállítás (nem a mentésben)
 function readPrefsMount(){
  const host=document.createElement('div');host.id='readPrefs';main.querySelector('.panel')?.append(host)
  const u=globalThis.psycheUse??={}
  ;(u.readPrefs?Promise.resolve():import('./read-prefs.mjs')).then(()=>u.readPrefs(host)).catch(()=>host.remove())
 }
 function settings(){
  panel(`<h1 class="h2like">Saját adatok</h1><h3>Nyelv · Language · Sprache</h3><div class="tools" role="group" aria-label="Nyelv">${[['hu','Magyar'],['en','English'],['de','Deutsch']].map(([c,n])=>`<button class="btn" data-lang="${c}" aria-pressed="${c===i18nLang}"${c!=='hu'&&location.protocol==='file:'?' disabled':''}>${n}</button>`).join('')}</div>${location.protocol==='file:'?'<p><strong>Az önálló fájl csak magyarul érhető el.</strong> Az angol és a német fordítás nincs beágyazva, mert együtt kb. 14 MB-tal duzzasztaná a fájlt. Nyisd meg a PSYCHE-t a weboldalról (böngészőben vagy telepítve), ott a nyelv váltható, és a fordítás offline is működik.</p>':''}<p>Az angol és a német változat fokozatosan készül: a kérdőívek szövegei fordítottak, a többi rész egyelőre magyarul jelenik meg. A fordítások helyiek és nem validáltak.</p>${privacy()}<p>A PSYCHE ezen a böngészőn tárolja a félbehagyott válaszokat, a kész mérések pontszámait, a célokat és a naplót. A kitöltés végén a tételes válaszokat eldobja. A régi oldal mentéseihez nem nyúl.</p>
  <section id="bkSafe" class="taskBox"></section>
  <p>A sima JSON-fájl titkosítatlan. A fájl jelszava és a helyi védelem külön állítható be. Az ugyanazon webhelyen futó alkalmazások hozzáférhetnek a helyi tárhoz. Kerüld a megosztott eszközöket és az egyidejű szerkesztést több lapon.</p>
  <h3>Terapeutamód</h3><p>Külön, kötelezően titkosított tároló más emberek adataihoz. Nem keveredik a saját profilod adataival.</p><a class="tag" href="#therapist">Terapeutamód →</a> <a class="tag" href="#thtask">Feladat kitöltése terapeuta fájljából →</a><h3>Bevezető</h3><p>A rövid első bemutató bármikor újra megnyitható.</p><a class="tag" href="#intro">Bevezető újranyitása →</a><h3>Visszaállítási pont</h3><p>A titkosított másolat jelszóval védett helyreállítási pont. Az ellenőrzés után külön választható a teljes profil visszaállítása vagy az új elemek hozzáadása.</p><p>Jelszó nélkül a védett fájlt nem lehet visszaállítani. A jelszót külön őrizd meg.</p><div class="vault"><label>Jelszó a mentéshez vagy megnyitáshoz<input id="pass" type="password" autocomplete="off" placeholder="Legalább 12 karakter"></label><label>Jelszó újra · csak új mentéshez<input id="repeat" type="password" autocomplete="off"></label><button class="btn" id="lock">Ellenőrzött, titkosított másolat letöltése</button></div><h3>Visszatöltés</h3><p>PSYCHE teljes mentést válassz. Azonos időpontú méréseknél és jegyzeteknél, illetve azonos teszt piszkozatánál a helyi változat marad meg. A többi PSYCHE-lapot előbb zárd be.</p><div class="vault"><input id="backupFile" type="file" accept=".json" aria-label="PSYCHE-mentés"><button id="inspect">Fájl ellenőrzése</button><button id="dryrun">Próbavisszaállítás (semmit nem ír át)</button><strong id="preview"></strong><button hidden class="btn" id="apply">Új adatok hozzáadása</button></div><div class="tools"><button id="export" class="btn">Sima JSON letöltése</button><button id="erase">PSYCHE-adatok törlése</button></div><p id="msg" role="status"></p><div id="stateSlot"></div>`)
  backupControls()
  privacyEvents()
  const u50=globalThis.psycheUse??={}
  ;(u50.backupSafety?Promise.resolve():import('./backup-safety.mjs')).then(()=>{if($('#bkSafe'))u50.backupSafety(ctx,$('#bkSafe'))}).catch(()=>{})
  readPrefsMount()
  document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('psyche-lang',b.dataset.lang)}catch{};location.reload()})
  $('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,...ctx.state},null,2)],{type:'application/json'}));a.download='psyche.json';a.click();markBackup(ctx.temporary,slot);setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
  $('#erase').onclick=()=>{if(confirm(dlg('Végleg törlöd az összes PSYCHE-mérést, félbehagyott választ és jegyzetet?'))){ctx.state=empty();if(!ctx.temporary)rememberHub(null);save().then(ok=>{settings();$('#msg').textContent=ok||ctx.temporary?'A munkamenetet kiürítettük.':'A törlés nem menthető.'})}}
 }
 return settings
}
