// A fejezetek lusta betöltése: a jegyzék könnyű, a szöveg kérdőívenként külön modulban van, a betöltő helyesen működik,
// a service worker a magyar csomagokat előre tölti, a fordításokat futásidőben gyorsítótárazza. A bundle a csomagokat előre beregisztrálja.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const gen=root+'src/generated/'
const {chapterIndex,chapterVersion}=await import(gen+'chapters.mjs')
const slugs=Object.keys(chapterIndex)
assert.equal(slugs.length,256,'256 fejezet a jegyzékben')
assert.match(chapterVersion,/^[0-9a-f]{12}$/)
// 1. a jegyzék könnyű és nem tartalmaz szöveget
assert.ok(statSync(gen+'chapters.mjs').size<60*1024,'a jegyzék kisebb 60 KB-nál: '+statSync(gen+'chapters.mjs').size)
for(const c of Object.values(chapterIndex)){assert.ok(!('sections' in c),'a jegyzékben nincs szöveg');assert.ok(c.instrument&&c.title&&c.tier)}
// 2. csomagok: minden fejezet pontosan egy magyar csomagban, a fordítások a magyar fejezetek részhalmazai
const packs=readdirSync(gen).filter(f=>/^ch-[a-z0-9]+\.mjs$/.test(f))
const huSlugs=new Set()
for(const f of packs){
 const inst=f.slice(3,-4),pack=(await import(gen+f)).default
 assert.ok(statSync(gen+f).size<700*1024,f+' kisebb 700 KB-nál')
 for(const [slug,ch] of Object.entries(pack)){
  assert.equal(slug.split('.')[0],inst,slug+' a(z) '+inst+' csomagban')
  assert.equal(chapterIndex[slug]?.instrument,inst);assert.ok(Array.isArray(ch.sections)&&ch.sections.length>=10,slug+' szakaszai')
  assert.ok(!huSlugs.has(slug));huSlugs.add(slug)
 }
}
assert.equal(huSlugs.size,slugs.length,'minden jegyzékbeli fejezet van csomagban')
for(const lang of ['en','de']){
 let n=0
 for(const f of readdirSync(gen).filter(f=>new RegExp('^ch-'+lang+'-[a-z0-9]+\\.mjs$').test(f))){
  for(const [slug,t] of Object.entries((await import(gen+f)).default)){assert.ok(huSlugs.has(slug),lang+' '+slug+' magyar forrása megvan');assert.ok(t.title&&t.sections.length);n++}
 }
 assert.equal(n,256,lang+': 256 fordított fejezet')
}
// 3. a régi monolit fájlok nincsenek többé, és induláskor semmi nem importálja a csomagokat
for(const old of ['chapters.en.mjs','chapters.de.mjs'])assert.ok(!readdirSync(gen).includes(old),old+' megszűnt')
const startup=new Set(),queue=['app.mjs']
while(queue.length){
 const f=queue.pop();if(startup.has(f))continue;startup.add(f)
 const t=readFileSync(root+f,'utf8')
 for(const m of t.matchAll(/(?:^|\n)\s*(?:import|export)[^'"\n]*?from\s*['"](\.[^'"]+)['"]|(?:^|\n)\s*import\s*['"](\.[^'"]+)['"]/g)){
  const spec=m[1]||m[2],p=new URL(spec,'file:///'+f).pathname.slice(1);queue.push(p)
 }
}
for(const f of startup)assert.ok(!/(^|\/)ch-/.test(f),'induláskor statikusan importált fejezetcsomag: '+f)
// 4. a betöltő (chapter.mjs), Node-ban, böngésző nélkül
const ch=await import(root+'src/features/chapter.mjs')
assert.ok(ch.hasChapter('ysq.ed')&&!ch.hasChapter('nincs.ilyen'))
assert.equal(ch.getChapter('ysq.ed'),null,'betöltés előtt nincs szöveg')
assert.equal(ch.isChapterLoaded('ysq.ed'),false)
const hu=await ch.loadChapter('ysq.ed')
assert.ok(hu.sections.length>=10&&ch.isChapterLoaded('ysq.ed')&&ch.getChapter('ysq.ed')===hu)
assert.equal(await ch.loadChapter('nincs.ilyen'),null)
// egyszerre több kérés ugyanarra a csomagra: egy betöltés
const [a,b]=await Promise.all([ch.loadChapter('ysq.ab'),ch.loadChapter('ysq.ab')]);assert.equal(a,b)
await ch.setChapterLang('en')
assert.equal(ch.isChapterLoaded('ysq.ed'),false,'nyelvváltás után a fordítást is be kell tölteni')
const en=await ch.loadChapter('ysq.ed')
assert.notEqual(en.title,hu.title);assert.ok(ch.chapterTranslated('ysq.ed'))
assert.equal(en.sections.length,hu.sections.length);assert.equal(en.sources,hu.sources,'a forrás és a szint a magyar fejezetből jön')
await ch.setChapterLang('de');assert.notEqual((await ch.loadChapter('ysq.ed')).title,en.title)
await ch.setChapterLang('hu');assert.equal((await ch.loadChapter('ysq.ed')).title,hu.title)
// 5. service worker: magyar csomagok előre töltve, fordítások nem; futásidejű gyorsítótár az en/de fájlokra
const sw=readFileSync(root+'sw.js','utf8')
const assets=[...sw.match(/const assets=\[([\s\S]*?)\n\]/)[1].matchAll(/"([^"]+)"/g)].map(m=>m[1])
for(const f of packs)assert.ok(assets.includes('./src/generated/'+f),f+' az offline listában')
assert.ok(!assets.some(a=>/ch-(en|de)-/.test(a)),'a fordítások nem az előre töltött listában vannak')
const rt=sw.match(/const runtime=(\/.*\/)\n/)[1],re=new RegExp(rt.slice(1,-1))
for(const ok of ['/src/generated/ch-en-ysq.mjs','/psyche/src/generated/ch-de-bf.mjs','/content/i18n/en/ui.json','/content/i18n/de/tests/ysq.json'])assert.ok(re.test(ok),ok)
for(const no of ['/src/generated/ch-ysq.mjs','/content/i18n/hu/ui.json','/app.mjs'])assert.ok(!re.test(no),no)
// 6. az önálló fájl a magyar csomagokat előre beregisztrálja
const bundle=readFileSync(root+'bundle.mjs','utf8')
assert.ok(bundle.includes('chapterPacks.set('),'a bundle beregisztrálja a csomagokat')
console.log('OK: lusta fejezetbetöltés – jegyzék '+Math.round(statSync(gen+'chapters.mjs').size/1024)+' KB, '+packs.length+' magyar csomag, 256 en és 256 de fordítás, betöltő, service worker lista')
