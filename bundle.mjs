import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
const moduleText=p=>read(p).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const js=[moduleText('engine.mjs'),...readdirSync('content').filter(p=>p.endsWith('.mjs')).map(p=>'\n{\n'+moduleText('content/'+p)+'\n}'),moduleText('analysis.mjs'),moduleText('partial.mjs'),moduleText('backup.mjs'),moduleText('guide.mjs'),moduleText('catalog.mjs'),'const C=catalog',moduleText('app.mjs')].join('\n')
const html=read('index.html').replace(/<link rel="(?:manifest|icon)"[^>]*>/g,'').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>').replace('<script type="module" src="app.mjs"></script>',()=>'<script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script>')
writeFileSync('PSYCHE.html',html)
