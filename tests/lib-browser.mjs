// Közös segédek a böngészős tesztekhez: statikus szerver (lib-server.mjs) és böngészőindítás.
import {chromium} from 'playwright'
export {root,startServer} from './lib-server.mjs'
// Telepített Chrome, ennek hiányában a Playwright saját Chromiuma.
export async function launch(){
 try{return await chromium.launch({channel:'chrome'})}catch{return await chromium.launch()}
}
