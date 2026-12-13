export function art(i){
 const bg=['#124c49','#343666','#66364b','#264967','#31514a','#523d67','#6c4632'][i%7],ink=['#93debe','#b1b9ff','#f4bca7','#82cfe2','#c9dd92','#d1aef0','#f6d2a4'][i%7]
 const wave=Array.from({length:18},(_,j)=>{
  const y=68+Math.sin(j*.13+i)*21
  return `<path d="M-5 ${94-j*3} Q85 ${y-65+j*4} 151 ${y+j*1.7} T370 ${22+j*4}" fill="none" stroke="${ink}" stroke-opacity=".65" stroke-width=".85"/>`
 }).join('')
 const shape=i%13
 const glyph=[
  '<path d="M-40 0Q0 -62 40 0Q0 62 -40 0Z"/><circle r="20"/>',
  '<circle cx="-16" r="26"/><circle cx="16" r="26"/>',
  '<path d="M-38 28L0 -38 38 28Z M-24 28L0 -14 24 28Z"/>',
  '<path d="M0 -43L12 -10 42 0 12 10 0 43 -12 10 -42 0 -12 -10Z"/>',
  '<circle r="34"/><path d="M-44 0H44 M0 -44V44"/>',
  '<rect x="-28" y="-28" width="56" height="56" rx="8"/><rect x="-28" y="-28" width="56" height="56" rx="8" transform="rotate(45)"/>',
  '<path d="M-40 -26H19V12H-13L-33 28V12H-40Z M-14 -10H40V26H33V39L18 26H-14Z"/>',
  '<path d="M0 34Q-57 -6 -31 -27Q-16 -40 0 -17Q16 -40 31 -27Q57 -6 0 34Z"/>',
  '<circle cy="-27" r="10"/><path d="M-38 -19Q0 11 38 -19 M0 -9V7L-24 38 M0 7L24 38"/>',
  '<path d="M-43 29L-16 -21 0 3 19 -37 44 29Z"/>',
  '<path d="M-45 0H-23L-12 -26 2 32 14 -14 22 0H45"/>',
  '<circle r="24"/>'+Array.from({length:12},(_,j)=>'<path d="M0 -31V-42" transform="rotate('+j*30+')"/>').join(''),
  '<path d="M-39 0A39 39 0 1 1 0 39 M-39 0L-28 -11 M-39 0L-48 -12"/><circle r="22"/>'
 ][shape]
 const motif=Array.from({length:8+i%6},(_,j)=>`<ellipse rx="${17+i%8}" ry="43" transform="rotate(${j*180/(8+i%6)})" fill="none" stroke="${ink}" stroke-width=".85"/>`).join('')
 return `<svg class="art4" viewBox="0 0 360 112" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="360" height="112" fill="${bg}"/><circle cx="${60+i%5*51}" cy="38" r="${18+i%11}" fill="#ffdbac"/>${wave}<g transform="translate(${i%5>2?74:276} 56)"><g opacity=".28">${motif}</g><g stroke="${ink}" stroke-width="2.4" stroke-linejoin="round" fill="none">${glyph}</g></g></svg>`
}
export function navIcon(i){
 const paths=['M3 11 12 3 21 11V21H14V14H10V21H3Z','M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M16 8 13 13 8 16 11 11Z','M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21Q4 14 12 14T20 21','M3 18 10 11 14 15 21 6 M14 6H21V13','M4 6H20 M4 12H20 M4 18H20']
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
}
