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
let brushUses=0,friendshipBonus=0;
const window={LapinousRemedies:{take(progress){brushUses++;delete progress.remedyEffects.brush;return 7;}}};
vm.runInNewContext(source.slice(start,end),{
 window,explorationUnavailable:()=>blocked,animateZoneRabbit(){},playSfx:name=>sounds.push(name),
 roomStage:()=>stage,progress:()=>state,showToast(){},updateStatusBars(){},checkStatus(){},autoSave(){return true;},
 careFriendship:bonus=>friendshipBonus=bonus,bounceRabbit(){},spawnParticles(){}
});
window.cleanRabbit();assert.equal(sounds.pop(),'brush');
stage=1;window.cleanRabbit();assert.equal(sounds.pop(),'clean');
window.brushRabbit();assert.equal(sounds.pop(),'brush');
blocked=true;window.cleanRabbit();assert.equal(sounds.length,0);
assert.equal(state.cleanliness,100);
blocked=false;state.cleanliness=50;state.remedyEffects={brush:true};
window.cleanRabbit();assert.equal(state.cleanliness,62);
assert.equal(brushUses,1);assert.equal(friendshipBonus,3);
assert.equal(state.remedyEffects.brush,undefined,'The single shower action preserves and consumes the purchased brush bonus');
const bathroom=source.slice(source.indexOf('            sdb: {'),source.indexOf('            jardin: {'));
assert.ok(!bathroom.includes('onclick="brushRabbit()"'),'Only one cleaning command after the upgrade');
assert.ok(fs.statSync('assets/audio/action/brosser.mp3').size>1000);
console.log('Real care handlers: initial brush, upgraded shower, explicit brush and unavailable companion OK');
