// Vérifie le transfert ciblé, la conservation de la carte publique et le secours PWA.
import fs from 'node:fs/promises';import vm from 'node:vm';import path from 'node:path';
import assert from 'node:assert/strict';import os from 'node:os';import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=process.cwd(),prefix='assets/img/icons/';
const source=await fs.readFile('tools/cloudinary-sync.mjs','utf8');
const start=source.indexOf('async function sync('),end=source.indexOf('/** Exécute un mode explicite',start);
const icon=prefix+'flags/fr.svg',other='assets/img/not-this-task.png';
const manifest={assets:Object.fromEntries(['png','gif','svg'].map(ext=>[ext,{path:'pilot.'+ext,status:'verified'}]))};
const saved=[];let publicMap,uploads=0,quotaBytes=7;
let allowedIds=new Set(['lapinous/icons/fr']);
const context={path,root:'.',stateDir:'.',Buffer,Blob,FormData,console:{log(){}},
 fs:{readFile:async file=>file.endsWith('manifest.json')?JSON.stringify(manifest):file.endsWith('versions-connues.json')?'{"assets":{}}':Buffer.from('fixture')},
 quota:async(_,bytes)=>assert.equal(bytes,quotaBytes),verify:async()=>true,stamp:()=>new Date().toISOString(),
 uploadReceipt:()=>null,save:async(file,value)=>saved.push([file,structuredClone(value)]),
 readImageMap:()=>publicMap||({[other]:'https://existing.invalid/unchanged'}),writeImageMap:map=>{publicMap=map;},
 api:async(_,route,options)=>{uploads++;assert.ok(allowedIds.has(options.body.get('public_id')));return {secure_url:'https://example.invalid/'+options.body.get('public_id')};}};
vm.createContext(context);vm.runInContext(source.slice(start,end)+'this.run=sync;',context);
await context.run({selected:[{path:icon,public_id:'lapinous/icons/fr',hash:'a',bytes:7},{path:other,hash:'b',bytes:999}],excluded:[],totalBytes:1006},{},false,true);
assert.equal(uploads,1);assert.equal(publicMap[other],'https://existing.invalid/unchanged');assert.equal(publicMap[icon],'https://example.invalid/lapinous/icons/fr');
assert.ok(saved.some(([name])=>name.endsWith('last-icons-run.json')));assert.ok(!saved.some(([name])=>name.endsWith('last-run.json')));
const azPaths=['assets/img/az/az_divin_face.png','assets/img/az/az_divin_trois_quarts.png'];
allowedIds=new Set(['lapinous/az/face','lapinous/az/cote']);quotaBytes=14;
await context.run({selected:[...azPaths.map((file,i)=>({path:file,public_id:[...allowedIds][i],hash:'az'+i,bytes:7})),{path:other,bytes:999}],excluded:[]},{},false,false,true);
assert.equal(uploads,3);assert.ok(azPaths.every(file=>publicMap[file]));assert.equal(publicMap[other],'https://existing.invalid/unchanged');assert.ok(publicMap[icon]);
assert.ok(saved.some(([name])=>name.endsWith('last-az-run.json')));
// Test sur fichiers fictifs : seules les icônes confirmées sont copiées, jamais retirées.
const temp=await fs.mkdtemp(path.join(os.tmpdir(),'warrenfall-icons-'));
try{
 const project=path.join(temp,'project'),backup=path.join(temp,'backup'),bytes=Buffer.from('icon original');
 await fs.mkdir(path.join(project,path.dirname(icon)),{recursive:true});await fs.mkdir(path.join(project,'.cloudinary-local'));await fs.mkdir(backup);
 await fs.writeFile(path.join(project,icon),bytes);
 await fs.writeFile(path.join(project,'.cloudinary-local/inventory.json'),JSON.stringify({selected:[{path:icon,sourceExists:true},{path:other,sourceExists:true}]}));
 await fs.writeFile(path.join(project,'.cloudinary-local/manifest.json'),JSON.stringify({assets:{[icon]:{status:'verified',hash:crypto.createHash('sha256').update(bytes).digest('hex')}}}));
 const result=spawnSync(process.execPath,[path.join(root,'tools/backup-transferred-images.mjs'),'--icons-only'],{cwd:project,env:{...process.env,LAPINOUS_IMAGE_BACKUP_DIR:backup},encoding:'utf8'});
 assert.equal(result.status,0,result.stderr);assert.deepEqual(await fs.readFile(path.join(project,icon)),bytes);assert.deepEqual(await fs.readFile(path.join(backup,icon)),bytes);
}finally{
 const relative=path.relative(path.resolve(os.tmpdir()),path.resolve(temp));
 assert.ok(relative.startsWith('warrenfall-icons-')&&!relative.includes(path.sep)&&!path.isAbsolute(relative));
 await fs.rm(temp,{recursive:true,force:true});
}
const sw=await fs.readFile('sw.js','utf8');
assert.ok(sw.includes("relative.startsWith('assets/img/icons/')"));
assert.ok(sw.includes("['fr','en','es','de','ja'].map"));
for(const file of ['index.html','manifest.json','sw.js','403.html','404.html','offline.html','assets/js/game-languages.js'])assert.ok(!(await fs.readFile(file,'utf8')).includes('assets/icons/'),file);
const inventory=JSON.parse(await fs.readFile('.cloudinary-local/inventory.json','utf8'));
assert.equal(inventory.selected.filter(item=>item.path.startsWith(prefix)).length,12);
console.log('Icons: scoped upload preserves unrelated URLs, scoped SHA-256 backup keeps local source, 12 inventoried icons and offline/PWA paths OK.');
