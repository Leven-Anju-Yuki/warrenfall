import vm from 'node:vm';import fs from 'node:fs';import assert from 'node:assert/strict';
const context={window:{}};vm.runInNewContext(fs.readFileSync('assets/js/game-economy.js','utf8'),context);
const api=context.window.LapinousEconomy;
const game={carrots:0,progress:{a:{improvements:{cuisine:true,chambre:2},boosts:{energy:4}},b:{improvements:{cuisine:3,sdb:1},boosts:{food:6}}}};
api.sharedUpgrades(game);assert.equal(game.roomUpgrades.cuisine,3);assert.equal(game.roomUpgrades.chambre,2);assert.equal(game.progress.a.improvements,game.progress.b.improvements);assert.equal(game.progress.a.boosts.food,6);
const restored=JSON.parse(JSON.stringify(game));api.sharedUpgrades(restored);assert.equal(restored.progress.a.improvements,restored.roomUpgrades);
assert.equal(api.mini(game,'memory',0),2);assert.equal(api.mini(game,'memory',0),2);assert.equal(api.mini(game,'memory',3),3);assert.equal(game.carrots,7);
const pool=[{id:'soap',kind:'restore',stat:'cleanliness'},{id:'market_apple',kind:'restore',stat:'food',category:'market'}];
assert.equal(api.loot(game,pool,()=>0).id,'market_apple');assert.equal(game.inventory.market_apple,1);assert.equal(api.loot(game,pool,()=>.9),null);assert.equal(api.combatReward(20),9);assert.ok(api.combatReward(100)>api.combatReward(20));
// Les correspondances réelles du catalogue sont répétables et ne créent pas d'objets inconnus.
const catalog=JSON.parse(fs.readFileSync('lapinous-shop.json','utf8'));
const bosses=JSON.parse(fs.readFileSync('lapinous-content.json','utf8')).bosses;
for(const [key,id] of [['carotte','market_carrot'],['courgette','market_courgette']]){
  const saved={inventory:{[id]:4}};
  for(let n=0;n<3;n++)assert.equal(api.loot(saved,catalog.items,()=>0,bosses[key]).id,id);
  assert.equal(saved.inventory[id],7,'Repeated victories must award ingredients again');
  assert.equal(api.loot(saved,catalog.items,()=>.35,bosses[key]),null);
  assert.equal(saved.inventory[id],7,'Failed roll must leave stock untouched');
}
assert.equal(api.loot({},pool,()=>0,{lootIngredient:'unknown'}).id,'market_apple');
assert.equal(api.loot({},[],()=>0,bosses.carotte),null);
console.log('Économie : évolutions partagées, récompenses combat et butins correspondants répétables OK.');
