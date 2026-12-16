// Üres és hibaállapotok: egy nyugodt hangú komponens a nézetekhez.
// Mindegyik: mi történt, mi a következő lépés. Nincs figyelmeztető szín; a szöveg minden esetben megmarad a képernyőolvasónak is.
// A szövegek külön elemekben vannak, így a felületi szótár (content/i18n/*/ui.json) pontos egyezéssel fordítja őket.
const svEsc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// kulcs: [típus, mi történt, mi a következő lépés, gomb: [href, felirat] | 'reload' | null]
export const STATES={
 log:['empty','Még nincs bejegyzésed.','Egy-két mondat is elég. A napló csak neked szól, és bármikor törölhető.',null],
 timeline:['empty','Az idővonal még üres.','Itt jelennek meg a jegyzeteid, méréseid és céljaid, amint lesz belőlük.',['#notes','Jegyzet írása']],
 result:['empty','Még nincs befejezett mérésed.','Amint kitöltesz egy kérdőívet, az eredménye itt jelenik meg.',['#home','Kérdőív választása']],
 match:['empty','Nincs találat.','Próbálj rövidebb szót vagy másik szűrőt, esetleg töröld a keresést.',null],
 plan:['empty','Még nincs saját célod.','Írj a fenti mezőbe egy kis, kipróbálható lépést. Egy mondat elég.',null],
 drafts:['empty','Nincs félbehagyott kérdőíved.','Ha megszakítasz egy kitöltést, itt tudod folytatni.',null],
 series:['empty','Ehhez még nincs ismételt mérés.','Két mérés között legalább néhány napnak érdemes eltelnie.',['#home','Kérdőív választása']],
 importBad:['error','A fájlt nem sikerült beolvasni.','A mentés nem változott. Ellenőrizd a fájlt és a jelszót, majd próbáld újra.',null],
 restoreFail:['error','A visszaállítás nem sikerült.','A jelenlegi adataid érintetlenek. Először exportálj egy biztonsági mentést, aztán próbáld újra.',['#settings','Beállítások']],
 packMissing:['error','Ez a tartalom most nem érhető el.','Hálózat nélkül csak a korábban megnyitott tartalmak látszanak. Kapcsolódj a hálózathoz, és frissítsd az oldalt.','reload'],
 locked:['error','A profil le van zárva.','Add meg a helyi jelszót a feloldáshoz. A jelszó nélkül az adat nem olvasható.',null],
 storage:['error','A helyi tár most nem érhető el.','Az új adatokat exportáld a lap bezárása előtt, utána próbáld újra.',['#settings','Beállítások']],
 noResult:['empty','Ez az eredmény nem található.','Lehet, hogy törölted, vagy másik böngészőben készült. A mentéseid nem változtak.',['#history','Eredményeim']],
 noView:['empty','Ezt az oldalt nem találjuk.','A cím elírt vagy régi lehet. A kezdőlapról bárhová továbbléphetsz, a keresés is segít.',['#today','Kezdőlap']],
 view:['error','Ez a nézet most nem nyitható meg.','Az adataid nem változtak. Frissítsd az oldalt, vagy lépj vissza a kezdőlapra.',['#today','Kezdőlap']]
}
// detail: opcionális, escape-elt technikai részlet (pl. a hibaüzenet); extra: felülírja a gombot
export function stateView(key,{detail='',next,h1}={}){
 const [kind,what,step,btn]=STATES[key]||STATES.view,b=next===undefined?btn:next
 const act=b==='reload'?'<button type="button" class="btn" data-state-reload>Oldal frissítése</button>':b?`<a class="btn" href="${svEsc(b[0])}">${svEsc(b[1])}</a>`:''
 return `<div class="state10" data-state="${key in STATES?key:'view'}" data-kind="${kind}" role="${kind==='error'?'alert':'status'}">${h1?`<h1 class="state10-t">${svEsc(what)}</h1>`:`<p class="state10-t">${svEsc(what)}</p>`}<p>${svEsc(step)}</p>${detail?`<small class="state10-d">${svEsc(detail)}</small>`:''}${act}</div>`
}
if(typeof document!=='undefined')document.addEventListener('click',e=>{if(e.target.closest?.('[data-state-reload]'))location.reload()})
