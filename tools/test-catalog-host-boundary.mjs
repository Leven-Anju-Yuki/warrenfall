import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/species-data.js','utf8');
// Ne charge que les définitions ; tout fetch supplémentaire est un échec du test.
function run(hostname){
    const stored={lapinous_custom_species:JSON.stringify({azur:{name:'Brouillon',rarity:'divin'}}),lapinous_custom_bosses:JSON.stringify({boss:{name:'Brouillon boss',difficulty:1}}),lapinous_custom_opponents:JSON.stringify({mob:{name:'Brouillon mob',maxHp:1}})};
    const before=JSON.stringify(stored),context=vm.createContext({location:{hostname},localStorage:{getItem:key=>stored[key],setItem(){throw Error('Stockage modifié');}},window:{},fetch(){throw Error('Réseau interdit');}});
    // Définitions et tables du vrai chargeur, avant son appel réseau final.
    const stop=source.indexOf('window.LapinousContentReady =');
    assert.ok(stop>0);vm.runInContext(source.slice(0,stop),context);
    vm.runInContext("JSON_SPECIES={azur:{name:'Azur',rarity:'commun'}};JSON_BOSSES={boss:{name:'Boss',difficulty:50}};JSON_OPPONENTS={mob:{name:'Mob',maxHp:40}};",context);
    const result=vm.runInContext('({rabbit:getSpecies().azur,boss:getBosses().boss,mob:getOpponents().mob})',context);
    assert.equal(JSON.stringify(stored),before);return result;
}
assert.equal(run('localhost').rabbit.rarity,'divin');assert.equal(run('127.0.0.1').boss.difficulty,1);
const live=run('leven-anju-yuki.github.io');assert.equal(live.rabbit.rarity,'commun');assert.equal(live.boss.difficulty,50);assert.equal(live.mob.maxHp,40);
assert.equal(run('localhost.evil.invalid').rabbit.name,'Azur');
console.log('Catalogs: local Dashboard drafts work, public economic overrides ignored, storage retained and spoofed hostname refused OK');
