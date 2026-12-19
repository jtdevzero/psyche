// A fő elemek egyszeri lekérése: modulok közösen használják.
export const $=s=>document.querySelector(s), main=$('main'),statusLine=$('#status')
// „Ugrás a tartalomra”: a hash-útválasztót nem érinti, a fókuszt a main elemre teszi
$('.skip')?.addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()})

// Címsorszintek rendezése: ha egy nézet h1 után közvetlenül h3-at (vagy mélyebbet) ad, a segítő technológia számára
// az aria-level a megelőző szint + 1-re áll. A megjelenés (betűméret, stílus) nem változik, mert a címke marad.
// Csak felfelé engedett az ugrás (h3 után h2 szabad). Ismételt futtatás ugyanazt adja.
export function fixHeadingLevels(root){
 let prev=0
 for(const h of root.querySelectorAll('h1,h2,h3,h4,h5,h6')){
  const own=+h.tagName[1];let lvl=own
  if(prev&&own>prev+1)lvl=prev+1
  if(lvl!==own)h.setAttribute('aria-level',String(lvl));else h.removeAttribute('aria-level')
  prev=lvl
 }
}
let headTimer=0
export function watchHeadingLevels(){
 const run=()=>{headTimer=0;fixHeadingLevels(main)}
 new MutationObserver(()=>{if(!headTimer)headTimer=setTimeout(run,60)}).observe(main,{childList:true,subtree:true})
 run()
}
