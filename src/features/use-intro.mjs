// 10.40 · Használat: első indítási bevezető (kihagyható, 4 lépés). Külön, kis modul: csak üres profilnál és a #intro nézetben töltődik.
// A „látta” jelzést az app.mjs tárolja; ez a modul csak a lépéseket rajzolja. Minden szöveg escape-elve.
import {esc} from '../core/format.mjs'
export const INTRO40=[
 ['Mi ez a hely?','A PSYCHE önismereti kérdőívekből, olvasnivalókból és egy naplóból áll. A saját tempódban haladhatsz: nincs kötelező sorrend, és nincs jó vagy rossz eredmény.'],
 ['Az adataid nálad maradnak','Minden ezen az eszközön, a böngésződben tárolódik. Nincs fiók, nincs követés, és semmi nem megy át a hálózaton. Mentést és jelszavas titkosítást a Beállításokban találsz.'],
 ['Ez nem diagnózis','Az eredmények önismereti támpontok. Nem helyettesítik a szakember értékelését, és nem állapítanak meg betegséget.'],
 ['Ha nehéz, és hol kezdj','Ha most segítségre van szükséged: Lelki Elsősegély Telefonszolgálat 116-123. Közvetlen veszélyben hívd a 112-t. Kezdhetsz a napi check-innel vagy a tesztválasztó segítségével.']
]
const introBody40=(step,h='h2')=>{
 const [title,text]=INTRO40[step],last=step===INTRO40.length-1
 return `<small>BEVEZETŐ · ${step+1} / ${INTRO40.length}</small><${h} id="intro40h" tabindex="-1"${h==='h1'?' class="h2v"':''}>${esc(title)}</${h}><p>${esc(text)}</p>`+
 (last?'<div class="tools"><a class="tag" href="#checkin">Napi check-in →</a><a class="tag" href="#center">Segíts tesztet választani →</a></div>':'')+
 `<div class="tools">${step?'<button type="button" data-i40="back">Vissza</button>':''}<button type="button" class="btn" data-i40="next">${last?'Kész, kezdjük':'Tovább'}</button><button type="button" data-i40="skip">Kihagyás</button></div>`
}
// A bevezető egy elemben él; a Kihagyás és a Kész is a `done` visszahívást hívja (a „látta” jelzést az app tárolja).
export function mountIntro(el,{done,h1}){
 let step=0
 const draw=focus=>{
  el.innerHTML=introBody40(step,h1?'h1':'h2')
  el.querySelector('[data-i40="next"]').onclick=()=>{if(step<INTRO40.length-1){step++;draw(true)}else done()}
  el.querySelector('[data-i40="skip"]').onclick=()=>done()
  const back=el.querySelector('[data-i40="back"]');if(back)back.onclick=()=>{step--;draw(true)}
  if(focus)el.querySelector('#intro40h').focus()
 }
 el.className='pane intro40'
 el.setAttribute('role','region');el.setAttribute('aria-labelledby','intro40h')
 draw(false)
}
const useMod40i=globalThis.psycheUse??={}
useMod40i.introView=({main,done})=>{
 main.innerHTML='<section id="intro40"></section>'
 mountIntro(main.querySelector('#intro40'),{done,h1:1})
 main.querySelector('#intro40h').focus()
}
useMod40i.mountIntro=({el,done})=>mountIntro(el,{done})
