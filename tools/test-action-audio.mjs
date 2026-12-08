import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const events={},timers=new Map(),sources=[];let next=0,on=false,created=0;
const param=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}});
const source=()=>{const s={connect(){},disconnect(){},start(){s.started=true;},stop(time){if(time===undefined)s.stopped=true;},frequency:param()};sources.push(s);return s;};
class AudioContext{
  constructor(){created++;this.state='running';this.currentTime=0;this.sampleRate=8000;this.destination={};}
  createBuffer(channels,length){return {getChannelData:()=>new Float32Array(length)};}
  createBufferSource(){return source();}createOscillator(){return source();}
  createGain(){return {gain:param(),connect(){},disconnect(){}};}
  createBiquadFilter(){return {frequency:param(),connect(){},disconnect(){}};}
  resume(){this.state='running';return Promise.resolve();}
}
const window={AudioContext,addEventListener:(key,fn)=>events[key]=fn};
const document={hidden:false,addEventListener:(key,fn)=>events[key]=fn};
vm.runInNewContext(fs.readFileSync('assets/js/action-audio.js','utf8'),{window,document,setInterval:fn=>{timers.set(++next,fn);return next;},clearInterval:id=>timers.delete(id)});
const api=window.LapinousActionAudio;api.init(()=>on);
api.start('walk');assert.equal(created,0,'Muted settings must not start audio');
on=true;
for(const kind of ['walk','cutting','cooking','forge']){
  const stop=api.start(kind);assert.ok(sources.some(s=>s.started));assert.equal(timers.size,1);
  stop();assert.equal(timers.size,0);assert.ok(sources.every(s=>s.stopped));
}
let valid=true;api.start('walk',()=>valid);valid=false;for(const tick of [...timers.values()])tick();assert.equal(timers.size,0);
api.start('forge');on=false;for(const tick of [...timers.values()])tick();assert.equal(timers.size,0);
on=true;api.start('cooking');document.hidden=true;events.visibilitychange();assert.equal(timers.size,0);assert.ok(sources.every(s=>s.stopped));
const count=sources.length;api.start('walk');assert.equal(sources.length,count,'Hidden pages must stay silent');
document.hidden=false;api.start('walk');events.pagehide();assert.equal(timers.size,0);
assert.equal(created,1,'Reuse one audio context');
console.log('Action audio: four sound types, animation stop, invalid action, mute, hidden page and pagehide stop all voices/timers OK');
