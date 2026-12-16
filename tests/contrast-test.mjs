// Kontrasztteszt: a style.css tokenpárjai mindhárom témában elérik a WCAG 2.2 AA küszöböt; a sávokon a szín mellett minta is van.
// Node-os teszt, nem importál böngészőt.
import {readFileSync} from 'node:fs'
import {measure,ratio,parseHex,themeEnv} from '../tools/contrast-check.mjs'
import {crisisBlock} from '../src/features/crisis.mjs'
let fail=0
const ok=(c,m)=>{if(!c){fail++;console.log('HIBA: '+m)}}
const css=readFileSync(new URL('../style.css',import.meta.url),'utf8')

// 1) a számoló pontos (ismert WCAG-értékek)
ok(Math.abs(ratio(parseHex('#000'),parseHex('#fff'))-21)<1e-9,'fekete/fehér 21:1')
ok(Math.abs(ratio(parseHex('#777'),parseHex('#fff'))-4.48)<0.01,'#777/#fff ≈ 4.48:1')
ok(Math.abs(ratio(parseHex('#767676'),parseHex('#fff'))-4.54)<0.01,'#767676/#fff ≈ 4.54:1')

// 2) minden token pár AA felett, mindhárom témában
const rows=measure(css)
const themes=new Set(rows.map(r=>r.theme))
ok(['porcelain','obsidian','aurora','porcelain-hc','obsidian-hc','aurora-hc'].every(t=>themes.has(t)),'mindhárom téma és a nagy kontraszt módja is mérve')
for(const r of rows){
 ok(!r.error,`${r.theme}: ${r.name}: ${r.error}`)
 ok(r.pass,`${r.theme}: ${r.name}: ${r.ratio?.toFixed(2)}:1 < ${r.min}`)
}
ok(rows.some(r=>/krízisblokk/.test(r.name)),'krízisblokk-párok mérve')
ok(rows.filter(r=>/tartományszín \(sáv\)/.test(r.name)).length>=60,'mind az 5 tartomány × 2 pár × 6 téma/mód mérve')

// 3) a hibás pár tényleg hibát ad (a mérő nem mindent enged át)
const bad=css.replace('--crisis-text:#14303b','--crisis-text:#9ab')
ok(measure(bad).some(r=>!r.pass&&/krízisblokk szöveg/.test(r.name)),'rontott krízisblokk-szín hibát ad')

// 4) a krízisblokk nem tűzpiros: a támogató tokenek színezete a kék–türkiz sávban van (170–230°), mindhárom témában
const hue=({r,g,b})=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;if(!d)return 0;const h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;return (h*60+360)%360}
for(const t of themes){
 const env=themeEnv(css,t)
 for(const k of ['--crisis-bg','--crisis-edge','--crisis-link']){const h=hue(parseHex(env[k]));ok(h>=170&&h<=250,`${t} ${k} színezete ${h.toFixed(0)}° (kék–türkiz kell)`)}
}

// 5) szín mellett más jel: minden tartományon minta; a kiemelő chipeken ▲/▼; a krízisblokkon sáv, ikon és hangsúlyos szám
for(const d of ['I','II','III','IV','V'])ok(new RegExp('\\[data-dom="'+d+'"\\] \\.lolli10-rail i\\{background-image:').test(css),d+'. tartomány sávmintája')
const pats=[...css.matchAll(/\[data-dom="(I|II|III|IV|V)"\] \.lolli10-rail i\{background-image:([^}]*)\}/g)].map(m=>m[2])
ok(new Set(pats).size===5,'az 5 sávminta egymástól különbözik')
ok(/chip10\.hi10::before\{content:"\\25B2/.test(css)&&/chip10\.lo10::before\{content:"\\25BC/.test(css),'▲/▼ jel a kiemelésen')
ok(/\.crisis\{[^}]*border-inline-start:6px solid/.test(css)&&/\.crisis h3::before\{content:"\\2665/.test(css)&&/\.crisis strong,\.crisis a\{[^}]*underline/.test(css),'krízisblokk: sáv, szív jel, aláhúzott számok')
ok(!/\.crisis\{[^}]*#fff1df/.test(css)&&!/\.dark \.crisis/.test(css),'a régi barackszínű krízisblokk-háttér eltűnt')
ok(/@media print\{\s*\.crisis\{[^}]*border:2px solid #000/.test(css),'nyomtatásban a krízisblokk fekete keretes')

// 5b) 10.51 nagy kontraszt: a módban a küszöb szigorúbb (szöveg/krízisblokk legalább 7:1, AAA), kényszerített színek ág van, a korai szkript a data-hc-t állítja
for(const r of rows.filter(r=>/-hc$/.test(r.theme)&&/^(szöveg|krízisblokk szöveg|halvány szöveg)/.test(r.name)))ok(r.ratio>=7,`${r.theme}: ${r.name}: ${r.ratio.toFixed(2)}:1 < 7 (AAA)`)
ok(/@media\(forced-colors:active\)\{[^]*\.crisis\{[^}]*border:2px solid CanvasText/.test(css),'forced-colors: a krízisblokk kerete rendszerszínű')
ok(/@media\(forced-colors:active\)\{[^]*\.lolli10-rail i\{[^}]*forced-color-adjust:none/.test(css),'forced-colors: a sávminta megmarad')
const boot=readFileSync(new URL('../read-boot.js',import.meta.url),'utf8')
ok(/prefers-contrast: more/.test(boot)&&/data-hc/.test(boot)&&/psyche-read51/.test(boot),'read-boot.js: prefers-contrast és eszközszintű kulcs')
ok(!/\.crisis[^{]*\{[^}]*display:none/.test(css),'a krízisblokk semmilyen módban nem rejthető el')

// 6) a krízisblokk tartalma változatlan és kikapcsolhatatlan (a részletes tesztek: crisis-test, crisis-matrix-test)
const h=crisisBlock(['self-harm'])
ok(h.includes('116-123')&&h.includes('112')&&/pszichológus/.test(h)&&h.includes('class="crisis"'),'krízisblokk tartalma és osztálya megvan')

if(fail){console.log(fail+' hiba');process.exit(1)}
console.log(`contrast-test: ${rows.length} pár rendben (3 téma + 3 nagy kontraszt), a sávok mintázottak, a krízisblokk kék–türkiz`)
