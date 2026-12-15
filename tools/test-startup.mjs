import vm from 'node:vm';import fs from 'node:fs';import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/startup.js','utf8');
async function scenario({reload=false,fail=false,optionalFail=false,skip=false,online=false,storage=new Map(),portrait=false}={}){
 const nodes=Object.fromEntries(['startupScreen','startupArtwork','startupIntro','startupProgress','startupPercent','startupStatus'].map(id=>[id,{hidden:false,classList:{remove(){nodes.loadingVisible=true;}},setAttribute(){},contains(){return false;},after(controls){nodes.controls=controls;}}]));
 const delays=[],listeners=new Map();let blocked=fail,events=0;
 const game={carrots:42,inventory:{a:3},owned:{az:true}},before=JSON.stringify(game);
 const element=tag=>({tag,children:[],append(...children){this.children.push(...children);},remove(){this.removed=true;}});
 const context={getSpecies:()=>portrait?{rabbit:{faceImg:'https://test.invalid/essential.png'}}:{},getBosses:()=>({}),game,document:{getElementById:id=>nodes[id],images:portrait?[]:[{src:'https://test.invalid/essential.png',getBoundingClientRect:()=>({width:100})}],querySelectorAll:()=>[],createElement:element,fonts:{ready:Promise.resolve()}},window:{dispatchEvent(){events++;},addEventListener(type,fn){listeners.set(type,fn);},removeEventListener(type){listeners.delete(type);}},sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},performance:{getEntriesByType:()=>[{type:reload?'reload':'navigate'}]},Image:class{set src(value){queueMicrotask(()=>(blocked&&value.includes('essential.png')||optionalFail&&value.includes('Zone_'))?this.onerror():this.onload());}},Event:class{},setTimeout:(fn,ms)=>{delays.push(ms);return ms===45000?0:setTimeout(fn,0);},clearTimeout};
 vm.runInNewContext(source,context);await context.window.LapinousStartupReady;assert.equal(nodes.loadingVisible,true);
 let done=false;const finished=context.window.LapinousStartupFinish().then(()=>done=true);
 if(fail){
  for(let i=0;i<40&&!nodes.controls;i++)await new Promise(r=>setTimeout(r,1));
  assert.ok(nodes.controls);assert.equal(nodes.startupScreen.hidden,false);assert.equal(done,false);
  assert.equal(nodes.controls.children[0].children[0].textContent,'essential.png','Explain exactly which visual is missing');
  assert.equal(context.window.LapinousStartupDiagnostics.failed.length,1);
  if(skip)nodes.controls.children[2].onclick();
  else{blocked=false;if(online)listeners.get('online')();else nodes.controls.children[1].onclick();}
  assert.equal(listeners.has('online'),false,'Recovery must remove its online listener');
 }
 await finished;assert.equal(nodes.startupScreen.hidden,true);assert.equal(nodes.startupProgress.value,100);
 assert.ok(context.window.LapinousStartupDiagnostics.timings.length>0);
 assert.ok(context.window.LapinousStartupDiagnostics.timings.every(row=>Number.isFinite(row.durationMs)&&row.durationMs>=0));
 assert.ok(Number.isFinite(context.window.LapinousStartupDiagnostics.durationMs));
 assert.equal(events,1);assert.equal(JSON.stringify(game),before,'Missing pictures never alter a save');
 if(skip)assert.equal(context.window.LapinousStartupDiagnostics.continuedWithout.length,1);
 else assert.equal(context.window.LapinousStartupDiagnostics.failed.length,0);
 if(optionalFail){assert.ok(context.window.LapinousStartupDiagnostics.optionalFailed.length);if(!fail)assert.equal(nodes.controls,undefined,'An optional image cannot lock the game');}
 return delays;
}
await scenario({reload:true,portrait:true,fail:true});
const storage=new Map();assert.ok((await scenario({storage})).includes(8000));assert.ok(!(await scenario({storage})).includes(8000));assert.ok(!(await scenario({reload:true})).includes(8000));await scenario({fail:true,reload:true});
await scenario({reload:true,optionalFail:true});await scenario({reload:true,fail:true,skip:true});await scenario({reload:true,fail:true,online:true});await scenario({reload:true,fail:true,optionalFail:true});
console.log('Startup: one intro, optional images never block, missing image named, retry/online/continue recover, listeners cleaned and saves unchanged OK.');
