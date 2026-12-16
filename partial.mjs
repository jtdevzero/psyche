const dimensionNames={
  "mspss": {
    "total": "Észlelt társas támogatás (MSPSS)",
    "SO": "Jelentős másik",
    "FA": "Család",
    "FR": "Barátok"
  },
  "wfc": {
    "WIF": "Munka → család konfliktus",
    "FIW": "Család → munka konfliktus"
  },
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
  "rrs": {
    "brood": "Töprengés (brooding)",
    "reflect": "Reflektálás (reflection)"
  },
  "ius12": {
    "pros": "Prospektív szorongás",
    "inh": "Inhibitoros szorongás"
  },
  "ecrrs": {
    "anx": "Kötődési szorongás (ECR-RS)",
    "avd": "Kötődési elkerülés (ECR-RS)"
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
const simpleSum=new Set('ips gad7 rses gse bfne who5 ucla ess swls gq6 sas csi pswq'.split(' '))
const simpleMean=new Set('brs maas bas bscs sccs'.split(' '))
const groupedSum=new Set('bf pss fti mlq saps ders rrs ius12'.split(' '))
const extended={
  "ecr": {
    "anx": "Kötődési szorongás",
    "avd": "Kötődési elkerülés"
  },
  "smi": {
    "vuln": "Sebezhető gyermek",
    "angry": "Dühös gyermek",
    "impulsive": "Impulzív gyermek",
    "happy": "Boldog gyermek",
    "compliant": "Alávető",
    "detached": "Elszakadó védő",
    "soother": "Elterelő öncsillapító",
    "grandiose": "Túlkompenzáló önfelfújó",
    "bully": "Támadó",
    "punitive": "Büntető szülő",
    "demanding": "Követelő szülő",
    "healthy": "Egészséges felnőtt",
    "wise": "Bölcs felnőtt"
  },
  "tas": {
    "total": "TAS-20 összpontszám",
    "DIF": "Érzelmek azonosításának nehézsége",
    "DDF": "Érzelmek leírásának nehézsége",
    "EOT": "Kifelé irányuló gondolkodás"
  },
  "iief": {
    "EF": "Erekciós Funkció",
    "OF": "Orgazmusfunkció",
    "SD": "Szexuális Vágy",
    "IS": "Közösülési Elégedettség",
    "OS": "Általános Elégedettség"
  },
  "pedt": {
    "total": "PEDT összpontszám"
  },
  "sdi": {
    "D": "Partneri vágy",
    "S": "Szóló vágy"
  },
  "des": {
    "total": "DES-II átlag",
    "ABS": "Abszorpció",
    "AMN": "Amnézia",
    "DPD": "Depersonalizáció / Derealizáció"
  },
  "ssss": {
    "PL": "Szenvedélyes-Szerető",
    "PI": "Erős-Független",
    "OD": "Nyitott-Direkt"
  },
  "nsss": {
    "total": "Szexuális elégedettség",
    "EGO": "Ego-fókuszú",
    "PA": "Partner- és aktivitásfókuszú"
  },
  "saq": {
    "SC": "Szexuális Tudatosság",
    "SM": "Szexuális Monitorozás",
    "SA": "Vonzerő-Tudatosság",
    "AS": "Szexuális Asszertivitás"
  },
  "love": {
    "A": "Elismerő szavak",
    "B": "Minőségi idő",
    "C": "Ajándék elfogadása",
    "D": "Szolgálat",
    "E": "Fizikai érintés"
  },
  "apo": {
    "R": "Sajnálat kifejezése",
    "A": "Felelősség vállalása",
    "M": "Jóvátétel",
    "P": "Őszinte megbánás",
    "F": "Bocsánat kérése"
  },
  "imago": {},
  "via": {
    "creativity": "Kreativitás",
    "curiosity": "Kíváncsiság",
    "judgment": "Ítélőképesség",
    "learning": "Tanulás szeretete",
    "perspective": "Bölcsesség / perspektíva",
    "bravery": "Bátorság",
    "perseverance": "Kitartás",
    "honesty": "Őszinteség",
    "zest": "Lelkesedés",
    "love": "Szeretet",
    "kindness": "Kedvesség",
    "social_iq": "Szociális intelligencia",
    "teamwork": "Csapatmunka",
    "fairness": "Igazságosság",
    "leadership": "Vezetői készség",
    "forgiveness": "Megbocsátás",
    "humility": "Alázat",
    "prudence": "Óvatosság",
    "self_regulation": "Önszabályozás",
    "beauty": "Szépség értékelése",
    "gratitude": "Hála",
    "hope": "Remény",
    "humor": "Humor",
    "spirituality": "Spiritualitás"
  },
  "gott": {
    "strength": "Alapok átlaga",
    "risk": "Négy lovas átlaga",
    "maps": "Szeretet-térkép",
    "fond": "Megbecsülés és csodálat",
    "turn": "Egymás felé fordulás",
    "repair": "Javítási kísérletek",
    "crit": "Kritika",
    "cont": "Megvetés",
    "def": "Védekezés",
    "stone": "Falazás"
  },
  "pvq": {
    "SD": "Önirányítás",
    "ST": "Stimuláció",
    "HE": "Hedonizmus",
    "AC": "Teljesítmény",
    "PO": "Hatalom",
    "SE": "Biztonság",
    "CO": "Konformitás",
    "TR": "Hagyomány",
    "BE": "Jóindulat",
    "UN": "Univerzalizmus",
    "ho_OC": "Nyitottság a változásra",
    "ho_SE": "Önérvényesítés",
    "ho_CO": "Megőrzés",
    "ho_ST": "Önmeghaladás"
  },
  "ft": {
    "U": "Megfelelő",
    "Q": "Kérdező",
    "O": "Kötelességtudó",
    "R": "Lázadó"
  },
  "kolbe": {
    "ff": "Tényfeltáró",
    "ft": "Rendszerező",
    "qs": "Gyorsindító",
    "im": "Megvalósító"
  },
  "meq": {
    "total": "MEQ-pontszám"
  },
  "tfeq": {
    "EE": "Érzelmi evés",
    "UE": "Kontrollálatlan evés",
    "CR": "Kognitív visszafogás"
  },
  "asrs": {
    "partA": "A rész: jelzett tételek",
    "inatt": "Figyelmetlenség",
    "hyper": "Hiperaktivitás / impulzivitás",
    "partB": "B rész: gyakori tünetek"
  },
  "phq9": {
    "total": "PHQ-9 összpontszám"
  },
  "pulse": {
    "who5": "Jóllét",
    "pss4": "Stressz",
    "cbiP": "Kimerültség",
    "ucla": "Magányosság",
    "sleep": "Alvás"
  },
  "sci": {
    "total": "Alvásminőség (SCI)"
  },
  "lotr": {
    "total": "Optimizmus (LOT-R)"
  },
  "audit": {
    "total": "AUDIT összpontszám",
    "C": "Fogyasztás",
    "D": "Kontroll elvesztése",
    "H": "Következmények"
  },
  "kotodes": {
    "anx": "Szorongás",
    "avo": "Elkerülés"
  }
}
function expanded(t,a){
 const id=t.id,labels=extended[id],out=[]
 const isMean=['ecr','smi','des','gott','kolbe','tfeq','kotodes','pvq'].includes(id)
 const choice=['love','apo','ft'].includes(id)
 for(const [key,name] of Object.entries(labels)){
  if(id==='pvq'&&key.startsWith('ho_'))continue
  if(id==='gott'&&['risk','strength'].includes(key))continue
  if(id==='asrs'&&!['inatt','hyper'].includes(key))continue
  const domain=({anx:'anxiety',avo:'avoidance',inatt:'in',hyper:'hy',who5:'W',pss4:'S',cbiP:'B',ucla:'L',sleep:'Z'})[key]
  const items=t.items.filter(i=>{
   if(choice)return i.opts.some(o=>(o.s??o.v)===key)
   if(id==='lotr')return i.s==='O'
   if(id==='phq9')return i.n<=9
   if(key==='total')return true
   return (i.domain??i.s)===(['kotodes','asrs','pulse'].includes(id)?domain:key)
  })
  if(!items.length)continue
  const mean=isMean||key==='cbiP'
  const parts=[]
  let n=0,value=0,low=0,high=0
  for(const i of items){
   const opts=t.options(i),nums=opts.map(x=>x.v)
   const values=choice?i.opts.map(o=>Number((o.s??o.v)===key)):nums.map(v=>(i.r||i.reverse?Math.max(...nums)+Math.min(...nums)-v:v)*(key==='who5'?4:1))
   const v=values[a[i.n]]
   if(v!=null){parts.push([i.n,v]);n++;value+=v;low+=v;high+=v}
   else{low+=Math.min(...values);high+=Math.max(...values)}
  }
  if(!n)continue
  const total=items.length
  if(mean){value/=n;low/=total;high/=total}
  const convert=x=>id==='kolbe'?Math.round(1+(x-1)*9/4):id==='kotodes'?Math.round((x-1)*100/6):id==='tfeq'?Math.round((x-1)*100/3):x
  if(id==='pvq'){
   let all=0,answered=0;low=high=0
   for(const i of t.items){
    const nums=t.options(i).map(o=>o.v),v=nums[a[i.n]],weight=(i.s===key?1/total:0)-1/t.items.length
    if(v!=null){all+=v;answered++;low+=v*weight;high+=v*weight}
    else{const span=nums.map(x=>x*weight);low+=Math.min(...span);high+=Math.max(...span)}
   }
   value-=all/answered
   out.push({parts,method:"center",all:all/answered,key,name,n:answered,total:t.items.length,value,low,high});continue
  }
  out.push({parts,method:mean?"mean":"sum",key,name,n,total,value:convert(value),low:convert(low),high:convert(high)})
 }
 return out
}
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
  if(!groups.has(key))groups.set(key,{parts:[],method:sum?'sum':'mean',key,name:grouped?dimensionNames[t.id][key]:t.name,n:0,total:0,value:0,low:0,high:0})
  const g=groups.get(key),vs=options.map(x=>x.v),lo=Math.min(...vs),hi=Math.max(...vs),factor=t.id==='who5'?4:1
  g.total++
  if(choice){
   const value=factor*(i.r&&t.id!=='scs'?lo+hi-choice.v:choice.v)
   g.parts.push([i.n,value]);g.n++;g.value+=value;g.low+=value;g.high+=value
  }else{
   g.low+=lo*factor;g.high+=hi*factor
  }
 }
 for(const g of groups.values())if(!sum){
  g.value=g.n?g.value/g.n:null
  g.low/=g.total;g.high/=g.total
 }
 return {answers,counts:[...counts].sort((a,b)=>b[1]-a[1]),groups:scored?[...groups.values()].filter(g=>g.n):expanded(t,a),sum}
}
