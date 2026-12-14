import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
const moduleText=p=>read(p).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const js=[moduleText('engine.mjs'),...readdirSync('content').filter(p=>p.endsWith('.mjs')).map(p=>'\n{\n'+moduleText('content/'+p)+'\n}'),moduleText('analysis.mjs'),moduleText('partial.mjs'),moduleText('loader.mjs'),moduleText('backup.mjs'),moduleText('guide.mjs'),moduleText('catalog.mjs'),'const C=catalog',moduleText('storage.mjs'),moduleText('visual.mjs'),moduleText('life.mjs'),moduleText('reading-index.mjs'),...readdirSync('.').filter(p=>/^readings-.*\.mjs$/.test(p)).map(moduleText),moduleText('src/core/text.mjs'),moduleText('src/generated/sources.mjs'),moduleText('src/generated/chapters.mjs'),moduleText('src/features/chapter.mjs'),moduleText('resource6.mjs'),moduleText('atlas6.mjs'),moduleText('practice6.mjs'),moduleText('studio.mjs'),moduleText('bands.mjs'),moduleText('examples8.mjs'),moduleText('glossary8.mjs'),moduleText('questions8.mjs'),moduleText('cases8.mjs'),moduleText('schema8.mjs'),moduleText('depth8.mjs'),moduleText('essays10.mjs'),moduleText('studio9.mjs'),moduleText('reading-ui.mjs'),moduleText('model7.mjs'),moduleText('topics7.mjs'),moduleText('book7.mjs'),moduleText('views7.mjs'),moduleText('src/features/crisis.mjs'),moduleText('src/core/therapist.mjs'),moduleText('src/features/therapist.mjs'),moduleText('app.mjs')].join('\n')
const inline=js.replace(/<\/script/gi,'<\\/script')
const hash=createHash('sha256').update(inline).digest('base64')
const html=read('index.html').replace('src="psyche.svg"','src="data:image/svg+xml;base64,'+Buffer.from(read('psyche.svg')).toString('base64')+'"').replace(/<link rel="(?:manifest|icon)"[^>]*>/g,'').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css').replace('./dm-sans.ttf','data:font/ttf;base64,'+readFileSync('dm-sans.ttf').toString('base64'))+'</style>').replace('<script type="module" src="app.mjs"></script>',()=>'<script type="module">'+inline+'</script>')
// Önálló fájlban a szkript beágyazott: hash-alapú CSP, betűtípus és kép data: forrásból.
const bundleCsp="default-src 'none'; script-src 'sha256-"+hash+"'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; object-src 'none'; base-uri 'none'; form-action 'none'"
const out=html.replace(/(<meta http-equiv="Content-Security-Policy" content=")[^"]*(")/,(_,a,z)=>a+bundleCsp+z)
if(out===html)throw new Error('A CSP meta nem található az index.html-ben')
writeFileSync('PSYCHE.html',out)
