import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/app-updates.js','utf8');
async function fixture(host,saveOK=true){
  const events={},nodes=[],messages=[],timers=[];
  let saves=0,reloads=0;
  function node(){const children={};return {hidden:false,open:false,textContent:'',setAttribute(){},showModal(){this.open=true;},close(){this.open=false;},querySelector:k=>children[k]||(children[k]=node())};}
  const registration={waiting:{postMessage:m=>messages.push(m)},addEventListener(){},update:async()=>{}};
  const context={window:{LapinousPrepareUpdate(){saves++;return saveOK;}},document:{hidden:false,body:{classList:{contains:()=>true},append:(...n)=>nodes.push(...n)},createElement:node,addEventListener:(k,fn)=>events[k]=fn},navigator:{onLine:true,serviceWorker:{ready:Promise.resolve(registration),getRegistration:async()=>registration,addEventListener:(k,fn)=>events[k]=fn}},location:{hostname:host,reload(){reloads++;}},addEventListener:(k,fn)=>events[k]=fn,setInterval:(fn,delay)=>timers.push({fn,delay})};
  vm.runInNewContext(source,context);await Promise.resolve();await Promise.resolve();
  return {events,nodes,messages,timers,context,saveOK(value){saveOK=value;},counts:()=>({saves,reloads})};
}
for(const host of ['localhost','127.0.0.1','::1','[::1]']){
  const f=await fixture(host);
  assert.equal(f.messages.length,1);assert.equal(f.messages[0].type,'ACTIVATE_UPDATE');
  assert.equal(f.nodes[0].hidden,true);assert.equal(f.nodes[1].open,false);
  assert.equal(f.counts().saves,1);assert.equal(f.counts().reloads,0);
  f.events.controllerchange();assert.equal(f.counts().reloads,1);
  assert.equal(f.timers[0].delay,5000);
}
const blocked=await fixture('localhost',false);
assert.equal(blocked.messages.length,0);blocked.events.controllerchange();assert.equal(blocked.counts().reloads,0);
assert.equal(blocked.nodes[0].hidden,false);blocked.saveOK(true);
await blocked.timers[0].fn();await Promise.resolve();await Promise.resolve();
assert.equal(blocked.messages.length,1);blocked.events.controllerchange();assert.equal(blocked.counts().reloads,1);
const production=await fixture('leven-anju-yuki.github.io');
assert.equal(production.messages.length,0);assert.equal(production.counts().saves,0);
assert.equal(production.nodes[0].hidden,false);assert.equal(production.timers.length,0);
console.log('Local updates: automatic save then activation, IPv4/IPv6, no dialog, blocked save retry and manual production unchanged OK');
