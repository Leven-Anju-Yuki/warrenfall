import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/app-updates.js','utf8');
async function fixture(host='localhost'){
  const events={},requests=[],nodes=[];let version=1,now=10000,saves=0,reloads=0,saveOK=true,offline=false;
  function node(){const children={};return {hidden:false,open:false,setAttribute(){},showModal(){this.open=true;},close(){this.open=false;},querySelector:k=>children[k]||(children[k]=node())};}
  const context={window:{LapinousPrepareUpdate(){saves++;return saveOK;}},URL,Date:{now:()=>now},document:{hidden:false,body:{classList:{contains:()=>true},append:(...n)=>nodes.push(...n)},createElement:node,querySelectorAll:()=>[{src:`http://${host}/assets/js/script.js`},{href:`http://${host}/assets/css/style.css`},{src:'https://example.com/external.js'}],addEventListener:(k,fn)=>events[k]=fn},navigator:{onLine:true,serviceWorker:{ready:Promise.resolve(null),getRegistration:async()=>null,addEventListener:(k,fn)=>events[k]=fn}},location:{hostname:host,href:`http://${host}/index.html`,origin:`http://${host}`,reload(){reloads++;}},addEventListener:(k,fn)=>events[k]=fn,setInterval(){},fetch:async(url,options)=>{requests.push({url,options});if(offline)throw Error('offline');return {ok:true,headers:{get:key=>key==='last-modified'?String(version):null}};}};
  vm.runInNewContext(source,context);await events.load();
  return {events,requests,nodes,context,version(value){version=value;},saveOK(value){saveOK=value;},offline(value){offline=value;},async check(){now+=5000;await events.load();},counts:()=>({saves,reloads})};
}
const f=await fixture();assert.equal(f.counts().reloads,0);
assert.ok(f.requests.every(r=>r.options.method==='HEAD'&&r.options.cache==='no-store'));
assert.ok(f.requests.every(r=>!r.url.includes('.env')&&!r.url.includes('sauvegarde')&&!r.url.includes('example.com')));
f.version(2);f.saveOK(false);await f.check();assert.equal(f.counts().reloads,0);
f.saveOK(true);await f.check();assert.equal(f.counts().reloads,1);assert.equal(f.counts().saves,2);
f.events.controllerchange();assert.equal(f.counts().reloads,1,'A worker activation must not cause another reload');
const offline=await fixture();offline.offline(true);await offline.check();assert.equal(offline.counts().reloads,0);
offline.offline(false);offline.version(2);await offline.check();assert.equal(offline.counts().reloads,1);
const production=await fixture('warrenfall.example');production.version(2);await production.check();assert.equal(production.requests.length,0);assert.equal(production.counts().reloads,0);
console.log('Local source refresh: HEAD-only public files, save failure preserved, retry, offline recovery, one reload and no production polling OK');
