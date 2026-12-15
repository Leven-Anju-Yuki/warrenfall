import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('assets/js/script.js','utf8');
const start=source.indexOf('        window.brushRabbit =');
const end=source.indexOf('        // ---- Memory',start);
assert.ok(start>0&&end>start);
let stage=0,blocked=false;
const sounds=[];
const state={cleanliness:100,boosts:{cleanliness:0}};
const window={};
vm.runInNewContext(source.slice(start,end),{
 window,explorationUnavailable:()=>blocked,animateZoneRabbit(){},playSfx:name=>sounds.push(name),
 roomStage:()=>stage,progress:()=>state,showToast(){},updateStatusBars(){},checkStatus(){},autoSave(){return true;}
});
window.cleanRabbit();assert.equal(sounds.pop(),'brush');
stage=1;window.cleanRabbit();assert.equal(sounds.pop(),'clean');
window.brushRabbit();assert.equal(sounds.pop(),'brush');
blocked=true;window.cleanRabbit();assert.equal(sounds.length,0);
assert.equal(state.cleanliness,100);
assert.ok(fs.statSync('assets/audio/action/brosser.mp3').size>1000);
console.log('Real care handlers: initial brush, upgraded shower, explicit brush and unavailable companion OK');
