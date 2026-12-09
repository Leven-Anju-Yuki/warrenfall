// Un ancien portrait local ne doit pas masquer les nouveaux visuels d'Az.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/species-data.js','utf8');
const custom={az:{name:'Mon Az',faceImg:'./assets/img/az/az_assis_de_face.png',coteImg:'./assets/img/az/az_cote.png'}};
let stored=JSON.stringify(custom);const before=stored;
const ctx={window:{},location:{hostname:'localhost'},JSON_SPECIES:{},localStorage:{getItem:()=>stored,setItem(){throw Error('Display repair cannot write storage');}}};
vm.createContext(ctx);vm.runInContext(source.slice(0,source.indexOf('function getBosses()'))+'this.species=getSpecies;',ctx);
const az=ctx.species().az;
assert.equal(az.faceImg,'./assets/img/az/az_divin_face.png');assert.equal(az.coteImg,'./assets/img/az/az_divin_trois_quarts.png');assert.equal(az.name,'Mon Az');assert.equal(stored,before);
stored=JSON.stringify({az:{faceImg:'https://example.invalid/my-personal-rabbit.png'}});
assert.equal(ctx.species().az.faceImg,'https://example.invalid/my-personal-rabbit.png','Keep genuinely custom portraits');
const html=fs.readFileSync('index.html','utf8');assert.ok(!html.includes('az_assis_de_face'));assert.ok(html.includes('data-cloudinary-local="./assets/img/az/az_divin_face.png"'));
console.log('Az portraits: legacy built-in paths repaired, custom photos and stored data preserved, initial page uses current portrait OK.');
