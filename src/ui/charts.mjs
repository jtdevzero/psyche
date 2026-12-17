// SVG-diagramok: idősor és Big Five radar. A kirajzolás szöveget ad vissza, a connectRadar a megjelenített elemekre köt eseményt.
import {$,main} from '../core/dom.mjs'
import {fmt} from '../core/format.mjs'
import {traits} from '../features/tables.mjs'
export function connectRadar(current,old){
 if(!$('#reading'))return
 if($('#compareBF'))$('#compareBF').onchange=e=>$('#oldShape').style.display=e.target.checked?'':'none'
 const buttons=main.querySelectorAll('[data-trait]')
 buttons.forEach(b=>b.onclick=()=>{
  const k=b.dataset.trait,[label,question,idea]=traits[k],v=current.d[k][1],prev=$('#oldShape')?old.d[k][1]:null
  buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
  $('#reading').innerHTML=`<h3>${label} · ${fmt(v)}</h3><p>${prev==null?'Első összehasonlítható mérés.':prev===v?'Az előző érték is ennyi volt.':'Az előző méréshez képest '+fmt(Math.abs(v-prev))+' ponttal '+(v>prev?'magasabb.':'alacsonyabb.')}</p><strong>${question}</strong><p>${idea}</p><a class="tag" href="#notes/bf/trait-${k}">Válasz a naplóban →</a>`
 })
 buttons[0].click()
}
