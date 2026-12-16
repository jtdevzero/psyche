// 10.51 · olvashatóság: korai, külső (CSP-barát) szkript a <head>-ben. A mentett eszközszintű beállítást a megjelenítés előtt a <html> elemre írja, így nincs villanás.
// Kulcs: localStorage "psyche-read51" = {"fs":100|115|130,"lh":0|1|2,"hc":"auto"|"on"|"off"}; nem része a mentési formátumnak. Az érték normalizálása a src/features/read-prefs.mjs-ben azonos.
(function(){var d=document.documentElement,p={};try{p=JSON.parse(localStorage.getItem('psyche-read51')||'{}')||{}}catch(e){}
var q=function(){return !!(window.matchMedia&&matchMedia('(prefers-contrast: more)').matches)}
function go(){d.setAttribute('data-fs',[115,130].indexOf(p.fs)>=0?p.fs:100);d.setAttribute('data-lh',p.lh===1||p.lh===2?p.lh:0);d.setAttribute('data-hc',p.hc==='on'||(p.hc!=='off'&&q())?'on':'off')}
go()
try{matchMedia('(prefers-contrast: more)').addEventListener('change',function(){try{p=JSON.parse(localStorage.getItem('psyche-read51')||'{}')||{}}catch(e){p={}};go()})}catch(e){}})()
