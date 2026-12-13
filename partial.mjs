const dimensionNames={
  "maia2": {
    "noticing": "Észrevevés",
    "not-distract": "Nem-elterelődés",
    "not-worry": "Nem-aggódás",
    "attention": "Figyelem-szabályozás",
    "emotional-aware": "Érzelmi tudatosság",
    "self-reg": "Önszabályozás",
    "body-listen": "Test-hallgatás",
    "trusting": "Bizalom"
  },
  "sisses": {
    "ses": "SES — Szexuális izgalom",
    "sis1": "SIS1 — Belső gátlás",
    "sis2": "SIS2 — Külső gátlás"
  },
  "bf": {
    "O": "Nyitottság",
    "C": "Lelkiismeretesség",
    "E": "Extraverzió",
    "A": "Barátságosság",
    "N": "Neuroticizmus"
  },
  "pss": {
    "total": "Észlelt stressz (PSS-10)",
    "H": "Tehetetlenség-érzés",
    "E": "Megküzdési bizalom hiánya"
  },
  "cbi": {
    "P": "Személyes kiégés",
    "W": "Munkához kötött kiégés"
  },
  "las": {
    "eros": "Eros (szenvedélyes)",
    "ludus": "Ludus (játékos)",
    "storge": "Storge (baráti)",
    "pragma": "Pragma (gyakorlatias)",
    "mania": "Mania (birtokló)",
    "agape": "Agape (önfeláldozó)"
  },
  "tki": {
    "comp": "Versengő",
    "coll": "Együttműködő",
    "compr": "Kompromisszumkereső",
    "avoid": "Elkerülő",
    "acc": "Alkalmazkodó",
    "assert": "Önérvényesítés-index",
    "coop": "Együttműködés-index"
  },
  "fti": {
    "exp": "Felfedező",
    "bld": "Építő",
    "dir": "Irányító",
    "neg": "Közvetítő"
  },
  "mlq": {
    "P": "Az értelem jelenléte",
    "S": "Az értelem keresése"
  },
  "saps": {
    "S": "Magas mérce",
    "D": "Diszkrepancia (soha nem elég)"
  },
  "bpns": {
    "AS": "Autonómia – kielégülés",
    "AF": "Autonómia – frusztráció",
    "RS": "Kapcsolódás – kielégülés",
    "RF": "Kapcsolódás – frusztráció",
    "CS": "Kompetencia – kielégülés",
    "CF": "Kompetencia – frusztráció"
  },
  "grit": {
    "total": "Kitartás (Grit-S)",
    "CI": "Az érdeklődés állandósága",
    "PE": "Erőfeszítés kitartása"
  },
  "uwes": {
    "total": "Munkahelyi bevonódás (UWES-9)",
    "VI": "Lendület",
    "DE": "Elkötelezettség",
    "AB": "Elmélyülés"
  },
  "ders": {
    "total": "DERS-SF összpontszám",
    "strat": "Korlátozott stratégiák",
    "nonacc": "Érzelmek el nem fogadása",
    "impulse": "Impulzuskontroll",
    "goals": "Célirányos működés",
    "aware": "Érzelmi tudatosság hiánya",
    "clarity": "Érzelmi tisztánlátás hiánya"
  },
  "scs": {
    "total": "Önegyüttérzés (átlag)",
    "SK": "Önkedvesség",
    "SJ": "Önítélkezés (nyers)",
    "CH": "Közös emberi tapasztalat",
    "IS": "Elszigeteltség (nyers)",
    "MI": "Tudatos jelenlét",
    "OI": "Túlazonosulás (nyers)"
  },
  "obgy": {
    "total": "Gyakorlati önbizalom (átlag)",
    "KI": "Kiállás magamért",
    "HA": "Határok, nemet mondás",
    "KE": "Kezdeményezés, kockázat",
    "HI": "Hibák, kudarc kezelése",
    "LA": "Láthatóság, elismerés"
  },
  "ysq": {
    "ed": "Érzelmi Depriváció",
    "ab": "Elhagyatottság / Instabilitás",
    "ma": "Bizalmatlanság / Abúzus",
    "si": "Társas Izoláció",
    "ds": "Fogyatékosság / Szégyen",
    "su": "Társas Nemkívánatosság",
    "fa": "Teljesítmény Kudarc",
    "di": "Funkcionális Függőség",
    "vh": "Sérülékenység",
    "em": "Behálózottság",
    "sb": "Leigázottság",
    "ss": "Önfeláldozás",
    "ei": "Érzelmi Gátoltság",
    "us": "Könyörtelen Mércék",
    "et": "Feljogosítottság",
    "is": "Elégtelen Önkontroll",
    "as": "Elismerés Keresése",
    "np": "Negativizmus",
    "pu": "Büntető Készenlét"
  }
}
const simpleSum=new Set('ips gad7 rses gse bfne who5 ucla ess swls gq6 sas'.split(' '))
const simpleMean=new Set('brs maas bas bscs'.split(' '))
const groupedSum=new Set('bf pss fti mlq saps ders'.split(' '))
export function partial(t,a){
 const groups=new Map(),answers=[],counts=new Map()
 const grouped=Object.hasOwn(dimensionNames,t.id)
 const sum=simpleSum.has(t.id)||groupedSum.has(t.id)
 const scored=grouped||sum||simpleMean.has(t.id)
 for(const i of t.items){
  const options=t.options(i),choice=options[a[i.n]]
  if(choice){
   answers.push({n:i.n,label:choice.l,text:i.t})
   counts.set(choice.l,(counts.get(choice.l)||0)+1)
  }
  if(!scored)continue
  const key=grouped?(t.id==='pss'?i.s.toUpperCase():i.s):'total'
  if(!groups.has(key))groups.set(key,{key,name:grouped?dimensionNames[t.id][key]:t.name,n:0,total:0,value:0,low:0,high:0})
  const g=groups.get(key),vs=options.map(x=>x.v),lo=Math.min(...vs),hi=Math.max(...vs),factor=t.id==='who5'?4:1
  g.total++
  if(choice){
   const value=factor*(i.r&&t.id!=='scs'?lo+hi-choice.v:choice.v)
   g.n++;g.value+=value;g.low+=value;g.high+=value
  }else{
   g.low+=lo*factor;g.high+=hi*factor
  }
 }
 for(const g of groups.values())if(!sum){
  g.value=g.n?g.value/g.n:null
  g.low/=g.total;g.high/=g.total
 }
 return {answers,counts:[...counts].sort((a,b)=>b[1]-a[1]),groups:[...groups.values()].filter(g=>g.n),sum}
}
