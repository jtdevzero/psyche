import {makeTest,H} from '../engine.mjs'

{


/* XVIII. Önkép — Énkép-tisztaság (SCCS).
   A tételek forrása: Lodi-Smith és Roberts (2010, J Pers 78:1383–1410, PMID 20663028, PMC3018853), 2. táblázat, amely a 12 tételt
   az eredeti Campbell és mtsai (1996, J Pers Soc Psychol 70:141–156) skálából közli, 1–5 fokú értékeléssel és a fordított tételek jelölésével.
   A magyar szöveg saját fordítás, magyar validációját nem találtuk. */
const SCCS_SCALE=[{v:1,l:'egyáltalán nem értek egyet'},{v:2,l:'nem értek egyet'},{v:3,l:'semleges'},{v:4,l:'egyetértek'},{v:5,l:'teljesen egyetértek'}];

/* ═══════════ 1. SCCS — ÉNKÉP-TISZTASÁG ═══════════ */
(function(){
makeTest({
  id:'sccs',key:'sccs-responses-v1',name:'Énkép-tisztaság (SCCS)',c1:'#7c3aed',c2:'#2dd4bf',
  tab:'Énkép-tisztaság',tabSub:'SCCS · 12 item',scale:SCCS_SCALE,
  header:{status:'valid',statusText:'Az eredeti skála validált · Campbell és mtsai (1996) · a helyi fordítás nem validált',
    eyebrow:'Self-Concept Clarity Scale · Jennifer D. Campbell és mtsai (1996)',
    title:'Mennyire <em style="color:#7c3aed">világos</em> a kép, amit magadról őrzöl',
    lead:'Az SCCS azt méri, mennyire világosan és magabiztosan körvonalazott, egymással összhangban álló és időben állandó az, amit magadról tudsz. Nem azt kérdezi, jó vagy rossz képed van-e magadról, hanem azt, hogy mennyire tudod, ki vagy.',
    intro:'<p><strong>Kitöltés:</strong> mennyire értesz egyet az alábbi állításokkal, ha általában gondolsz magadra? Tíz állítás fordított pontozású.</p><p>Eredmény: a 12 válasz átlaga (1–5), magasabb = tisztább énkép. Közölt, forrással alátámasztott sávhatár nincs, ezért az eredmény leíró, nem minősítő.</p>'},
  sections:[{title:'12 állítás',desc:'',items:[
    {s:'p',t:'A magamról alkotott meggyőződéseim gyakran ellentmondanak egymásnak.',r:true},
    {s:'p',t:'Az egyik napon az egyik véleményem lehet magamról, a másikon egészen más.',r:true},
    {s:'p',t:'Sok időt töltök azzal, hogy azon tűnődöm, milyen ember vagyok valójában.',r:true},
    {s:'p',t:'Néha úgy érzem, hogy nem is vagyok az az ember, akinek látszom.',r:true},
    {s:'p',t:'Amikor arra gondolok, milyen ember voltam a múltban, nem vagyok biztos benne, milyen is voltam valójában.',r:true},
    {s:'p',t:'Ritkán élek meg ellentétet a személyiségem különböző részei között.'},
    {s:'p',t:'Néha úgy gondolom, hogy másokat jobban ismerek, mint saját magamat.',r:true},
    {s:'p',t:'A magamról alkotott meggyőződéseim nagyon gyakran változni látszanak.',r:true},
    {s:'p',t:'Ha megkérnének, hogy írjam le a személyiségemet, a leírásom napról napra más lehetne.',r:true},
    {s:'p',t:'Még ha akarnám, sem hiszem, hogy el tudnám mondani valakinek, milyen vagyok valójában.',r:true},
    {s:'p',t:'Általában világos képem van arról, ki vagyok és mi vagyok.'},
    {s:'p',t:'Gyakran nehezen döntök el dolgokat, mert tulajdonképpen nem tudom, mit akarok.',r:true}]}],
  score(R){return {total:H.r2(R.allMean())};},
  sum(s){return {h:'Leíró eredmény, nincs sávhatár',d:{total:['Énkép-tisztaság (átlag)',s.total,1,5]}};},
});
})();

}
