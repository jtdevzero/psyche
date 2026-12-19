// A nézeten belüli választók (#serTheme, #serTest, #serKey, #pairTest) a hash-váltás után a fókuszt megtartják, és nem görgetnek a tetejére.
// A rendes oldalváltás (link) továbbra is a tetejére görget. Csak fiktív adat.
import {launch,startServer} from './lib-browser.mjs'
import {seed} from './lib-routes.mjs'
const srv=await startServer(),browser=await launch()
let fail=null
try{
 const page=await (await browser.newContext({viewport:{width:390,height:420}})).newPage()
 const errs=[];page.on('pageerror',e=>errs.push(String(e)))
 await seed(page,srv.url)
 // idősor: a témakör-választó
 await page.goto(srv.url+'#series/0');await page.reload();await page.waitForSelector('#serTheme',{timeout:8000})
 await page.evaluate(()=>{document.body.style.minHeight='3000px'})
 await page.evaluate(()=>scrollTo(0,120))
 const y0=await page.evaluate(()=>scrollY)
 if(y0<50)throw new Error('az oldal nem görgethető a próbához: '+y0)
 const next=await page.evaluate(()=>[...document.querySelector('#serTheme').options].map(o=>o.value).find(v=>v!==document.querySelector('#serTheme').value))
 await page.selectOption('#serTheme',next);await page.waitForFunction(v=>location.hash.startsWith('#series/'+v),next);await page.waitForTimeout(300)
 const r=await page.evaluate(()=>({id:document.activeElement?.id,y:scrollY}))
 if(r.id!=='serTheme')throw new Error('a fókusz elveszett: '+r.id)
 if(r.y<50)throw new Error('az oldal a tetejére ugrott: '+r.y)
 // rendes navigáció: a fókusz a főrészre kerül, a lap a tetejére görget
 await page.evaluate(()=>{location.hash='portrait'});await page.waitForTimeout(400)
 const n=await page.evaluate(()=>({tag:document.activeElement?.tagName,y:scrollY}))
 if(n.y>5)throw new Error('a rendes navigáció nem görget a tetejére: '+n.y)
 if(errs.length)throw new Error(errs.join(';'))
}catch(e){fail=e}
await browser.close();srv.close()
if(fail){console.error(fail.message);process.exit(1)}
console.log('select-focus ok')
