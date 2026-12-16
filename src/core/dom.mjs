// A fő elemek egyszeri lekérése: modulok közösen használják.
export const $=s=>document.querySelector(s), main=$('main'),statusLine=$('#status')
// „Ugrás a tartalomra”: a hash-útválasztót nem érinti, a fókuszt a main elemre teszi
$('.skip')?.addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()})
