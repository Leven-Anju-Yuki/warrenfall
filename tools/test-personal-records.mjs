import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const window={};vm.runInNewContext(fs.readFileSync('assets/js/achievements.js','utf8'),{window});const api=window.LapinousAchievements;
const game={carrots:42,progress:{
    a:{minigames:{memory:{bestMoves:{0:7,5:30}}}},
    b:{minigames:{memory:{bestMoves:{5:25}}}}
}};
const before=JSON.stringify(game);
assert.equal(api.highlights(game).memory.moves,25);assert.equal(api.highlights(game).memory.level,5);assert.equal(JSON.stringify(game),before);
api.personalRecords(game,{distance:100.8});api.personalRecords(game,{distance:20});api.personalRecords(game,{distance:NaN});
assert.equal(api.highlights(game).distance,100);assert.equal(api.highlights(game).cleanWins,0);
api.personalRecords(game,{cleanVictory:true});assert.equal(api.highlights(game).cleanWins,1);assert.equal(game.carrots,42);
const future={future:{keep:true},records:{futureMetric:8}};api.personalRecords(future,{distance:12});assert.equal(future.records.futureMetric,8);assert.equal(future.future.keep,true);
console.log('Personal records: old Memory reused read-only, no invented victories, monotonic distance, future fields and currency preserved OK');
