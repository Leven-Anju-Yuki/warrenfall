import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source=fs.readFileSync('assets/js/phone-push.js','utf8');
const config=JSON.parse(fs.readFileSync('notifications-config.json','utf8'));
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function fixture({permission='default',answer='granted',overrides={},networkError=false,optInHangs=false,subscriptionMissing=false,scheduler=false}={}){
  const writes=[],scripts=[],timers=new Set();let transport,requests=0,initOptions,optIns=0,optOuts=0;
  const game='{ "carrots": 983, "ownedSpecies": ["azur"], "version": 1 }';
  const storage=new Map([['lapinous',game],['unrelated','untouched']]);
  const subscription={id:null,token:'synthetic-push-token',optedIn:false,async optIn(){optIns++;if(optInHangs)await new Promise(()=>{});if(!subscriptionMissing)this.id='test-device';this.optedIn=true;},async optOut(){optOuts++;this.optedIn=false;},addEventListener(){},removeEventListener(){}};
  const instance={async init(options){initOptions=options;},User:{PushSubscription:subscription,onesignalId:'synthetic-user'}};
  const Notification={permission,requestPermission(){requests++;this.permission=answer;return Promise.resolve(answer);}};
  const window={isSecureContext:true,Notification,PushManager:{},LapinousNotifications:{preferences:()=>({enabled:false}),configureTransport(value){transport=value;}}};
  const scheduleCalls=[];
  if(scheduler)window.WarrenfallNotificationSchedule={create:(url,info)=>({replaceSchedule:async()=>scheduleCalls.push(await info()),disable:async()=>scheduleCalls.push('disabled')})};
  const document={baseURI:'https://leven-anju-yuki.github.io/warrenfall/index.html',createElement:()=>({remove(){}}),head:{append(script){scripts.push(script);queueMicrotask(()=>{if(networkError)script.onerror();else for(const cb of window.OneSignalDeferred.splice(0))cb(instance);});}}};
  const context={window,document,Notification,navigator:{serviceWorker:{}},location:{origin:config.origin},URL,AbortSignal,Promise,
    fetch:async()=>({ok:true,json:async()=>({...config,...overrides})}),
    setTimeout(fn,ms){const id=setTimeout(fn,(optInHangs||subscriptionMissing)?5:ms);timers.add(id);return id;},clearTimeout(id){timers.delete(id);clearTimeout(id);},
    // Toute écriture dans le stockage du joueur ferait échouer l'assertion.
    localStorage:{getItem:k=>storage.get(k),setItem(k,v){writes.push(k);storage.set(k,v);}}};
  vm.runInNewContext(source,context);
  return {async ready(){await flush();return transport;},scheduleCalls,get requests(){return requests;},scripts,subscription,get initOptions(){return initOptions;},get optIns(){return optIns;},get optOuts(){return optOuts;},check(){assert.deepEqual(writes,[]);assert.equal(storage.get('lapinous'),game);assert.equal(storage.get('unrelated'),'untouched');},close(){for(const id of timers)clearTimeout(id);}};
}
const first=fixture();
try{
  const transport=await first.ready();assert.equal(transport.ready,true);assert.equal(transport.scheduleReady,false);
  assert.equal(first.requests,0);assert.equal(first.scripts.length,0,'No SDK or prompt before consent');
  const enabling=transport.enable();assert.equal(first.requests,1,'Permission must be requested inside the original click');
  assert.equal(await enabling,true);assert.equal(first.optIns,1);
  assert.equal(first.initOptions.serviceWorkerParam.scope,'/warrenfall/push/onesignal/');
  assert.equal(first.initOptions.serviceWorkerPath,'warrenfall/push/onesignal/OneSignalSDKWorker.js');
  assert.equal(first.initOptions.welcomeNotification.disable,true);
  assert.equal(first.initOptions.notifyButton.enable,false);
  await transport.disable();assert.equal(first.optOuts,1);assert.equal(first.subscription.optedIn,false);
  await assert.rejects(transport.replaceSchedule([]),/non connectée/);
  await transport.enable();assert.equal(first.scripts.length,1,'Reusing the SDK must not double-initialize');
  first.check();
}finally{first.close();}
for(const opts of [{answer:'denied'},{answer:'default'},{permission:'denied'},{networkError:true},{overrides:{origin:'https://other.example'}},{overrides:{serviceWorkerScope:'/warrenfall/'}},{overrides:{enabled:false}}]){
  const f=fixture(opts);
  try{
    const transport=await f.ready();
    if(opts.overrides){assert.equal(transport,undefined);assert.equal(f.scripts.length,0);}
    else if(opts.permission==='denied'||opts.networkError)await assert.rejects(transport.enable());
    else assert.equal(await transport.enable(),false);
    assert.equal(f.optIns,0);f.check();
  }finally{f.close();}
}
const worker=fs.readFileSync('push/onesignal/OneSignalSDKWorker.js','utf8');
const remote=fixture({scheduler:true,overrides:{schedulerUrl:'https://api.example.test/'}});
try{
  const transport=await remote.ready();assert.equal(transport.scheduleReady,true);await transport.enable();
  await transport.replaceSchedule([]);assert.equal(remote.scheduleCalls[0].subscriptionId,'test-device');
  assert.deepEqual(Object.keys(remote.scheduleCalls[0]).sort(),['subscriptionId','userId','pushToken'].sort());
  await transport.disable();assert.equal(remote.scheduleCalls[1],'disabled');assert.equal(remote.subscription.optedIn,false);remote.check();
}finally{remote.close();}
for(const opts of [{optInHangs:true},{subscriptionMissing:true}]){
  const f=fixture(opts);try{const transport=await f.ready();await assert.rejects(transport.enable(),/confirmé/);f.check();}finally{f.close();}
}
assert.match(worker,/importScripts\('https:\/\/cdn.onesignal.com\/sdks\/web\/v16\/OneSignalSDK.sw.js'\)/);
console.log('Phone push: consent gesture, refusals, network error, opt-out, SDK deduplication, separate PWA scope, no save reads/writes: OK');
