import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {webcrypto} from 'node:crypto';
const values=new Map([['lapinous_autosave','{"carrots":273,"legacy":true}']]);
const source=values.get('lapinous_autosave'),calls=[];let fail=false,conflict=false;
const localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
const window={};let lock=Promise.resolve();
const context={window,localStorage,crypto:webcrypto,Uint8Array,URL,AbortSignal,location:{hostname:'example.test'},
  navigator:{locks:{request:(name,fn)=>{const next=lock.then(fn);lock=next.catch(()=>{});return next;}}},
  fetch:async(url,options)=>{
    calls.push({url:String(url),...options,body:JSON.parse(options.body)});
    if(fail)return {ok:false,status:503};
    if(String(url).endsWith('/v1/schedule'))return {ok:true,json:async()=>conflict?{applied:false,revision:Date.now()*1000+100}:{applied:true}};
    return {ok:true,json:async()=>String(url).endsWith('/v1/disable')?{disabled:true}:{registered:true}};
  }};
vm.runInNewContext(fs.readFileSync('assets/js/notification-schedule.js','utf8'),context);
const create=window.WarrenfallNotificationSchedule.create;
assert.throws(()=>create('http://untrusted.example/',()=>{}));
assert.throws(()=>create('https://user:secret@example.test/',()=>{}));
const schedule=create('https://api.example.test/',async()=>({subscriptionId:'synthetic-device',userId:'synthetic-user',pushToken:'synthetic-token'}));
const job={id:'exploration:1',type:'exploration_return',dueAt:Date.now()+60000,expiresAt:Date.now()+3600000,members:['opaque-trip-id'],title:'Name that must stay local',body:'Private arbitrary text',carrots:999};
await schedule.replaceSchedule([job]);await schedule.replaceSchedule([job]);
assert.equal(calls.filter(c=>c.url.endsWith('/installations')).length,1);
const plans=calls.filter(c=>c.url.endsWith('/schedule'));
assert.ok(plans[1].body.revision>plans[0].body.revision);
assert.deepEqual(Object.keys(plans[0].body.jobs[0]).sort(),['id','type','dueAt','expiresAt','members'].sort());
assert.ok(calls.every(c=>c.credentials==='omit'&&c.headers.Authorization.startsWith('Bearer ')));
const token=JSON.parse(values.get('warrenfall_notification_device_v1')).token;
assert.match(token,/^[a-f0-9]{64}$/);
fail=true;await assert.rejects(schedule.replaceSchedule([job]),/503/);fail=false;
conflict=true;await assert.rejects(schedule.replaceSchedule([job]),/autre onglet/);conflict=false;
await schedule.disable();
await schedule.replaceSchedule([job]);
assert.equal(calls.filter(c=>c.url.endsWith('/installations')).length,2,'Re-enable must re-register');
assert.equal(values.get('lapinous_autosave'),source);
assert.deepEqual([...values.keys()].sort(),['lapinous_autosave','warrenfall_notification_device_v1'].sort());
console.log('Notification queue client: minimal payload, own credentials, monotonic revisions, conflicts, retries, opt-out and save isolation OK');
