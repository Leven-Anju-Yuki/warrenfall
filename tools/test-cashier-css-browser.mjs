// Régression : un test de trajet sans CSS ne voit pas transform:none!important.
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
await fs.access(chrome);
const source=await fs.readFile('assets/js/shop.js','utf8');
const walk=source.slice(source.indexOf('        async function cashierWalk('),source.indexOf('        async function cashierCollect('));
const css=(await Promise.all(['assets/css/shop-polish.css','assets/css/painted-shop.css'].map(p=>fs.readFile(p,'utf8')))).join('\n');
await fs.mkdir('.cloudinary-local',{recursive:true});
const directory=await fs.mkdtemp(path.resolve('.cloudinary-local/cashier-css-'));
const fixture=path.join(directory,'fixture.html');
await fs.writeFile(fixture,`<!doctype html><meta charset="utf-8"><style>${css}</style>
<div class="shop-dialog painted-shop market-illustrated" style="--painted-actor-x:700px;--painted-actor-y:100px;--painted-actor-w:100px;--painted-actor-h:150px"><aside class="shop-cashier"><img id="actor" alt="Test"></aside><div id="frame" style="position:fixed;left:0;top:0;width:1000px;height:500px"></div></div><output id="result">PENDING</output>
<script>
const image=document.getElementById('actor'),content=document.getElementById('frame');
const api={};const catalog={cashier:{walkingLeft:'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>',presentation:''}};
let cashierX=0,cashierTrip=0,cashierMovement;
function actorBounds(){}
const nativeAnimate=Element.prototype.animate;
image.parentElement.animate=function(frames,options){const movement=nativeAnimate.call(this,frames,options);movement.finish();return movement;};
${walk}
(async()=>{try{
 const actor=image.parentElement;
 for(const phone of [false,true]){
  document.documentElement.classList.toggle('phone-ui',phone);cashierX=0;actor.style.translate='';
  const origin=image.getBoundingClientRect().left;
  if(getComputedStyle(actor).transform!=='none')throw Error('Missing original CSS conflict');
  await cashierWalk(-600);if(Math.abs(image.getBoundingClientRect().left-(origin-600))>1)throw Error('Cashier did not reach first product');
  await cashierWalk(-400);if(Math.abs(image.getBoundingClientRect().left-(origin-400))>1)throw Error('Cashier did not reach next product');
  await cashierWalk(0);if(Math.abs(image.getBoundingClientRect().left-origin)>1)throw Error('Cashier did not return');
 }
 document.getElementById('result').textContent='PASS: actual cashierWalk with real desktop/phone CSS reaches both products and returns';
}catch(error){document.getElementById('result').textContent='FAIL: '+error.message;}})();
</script>`);
const result=spawnSync(chrome,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--user-data-dir='+path.join(directory,'profile'),'--dump-dom','--virtual-time-budget=3000',pathToFileURL(fixture).href],{encoding:'utf8',windowsHide:true,timeout:25000,maxBuffer:2*1024*1024});
assert.ifError(result.error);
assert.equal(result.status,0,'Headless Chrome failed');
const message=result.stdout.match(/<output id="result">([^<]*)<\/output>/)?.[1];
assert.ok(message?.startsWith('PASS:'),message||'Browser did not return the regression result');
console.log(message);
