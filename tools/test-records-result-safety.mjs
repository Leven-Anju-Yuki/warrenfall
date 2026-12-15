import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/script.js','utf8');const from=source.indexOf('        function finishTacticalFight('),to=source.indexOf('        // ---- Boutique à œufs',from);
function scenario(save){
    const window={},context=vm.createContext({window,game:{species:'a',carrots:42,progress:{a:{food:80,energy:80,cleanliness:80}},records:{future:8}},autoFightTimer:null,clearTimeout(){},awardBattleLoot(){},recordAchievement(){},gainFriendship:()=>3,playSfx(){},showToast(){},updateStatusBars(){},autoSave:save,gameArea:{innerHTML:''},combatEscape:String,rabbitDisplayName:r=>r.key});
    vm.runInContext(fs.readFileSync('assets/js/achievements.js','utf8'),context);
    window.LapinousTeamRules={victory:()=>({carrots:4,loot:false,bossAchievement:true})};window.LapinousRemedies={cleanCost:(p,n)=>n};
    vm.runInContext("var tacticalFight={key:'boss',boss:{name:'Boss'},team:[{key:'a',hp:50,sp:{},pr:game.progress.a}]};",context);
    const before=JSON.stringify(context.game);vm.runInContext(source.slice(from,to),context);vm.runInContext('finishTacticalFight(true)',context);
    return {context,before};
}
const failed=scenario(()=>false);assert.equal(JSON.stringify(failed.context.game),failed.before);assert.equal(vm.runInContext('tacticalFight.finished',failed.context),false);
failed.context.autoSave=()=>true;vm.runInContext('finishTacticalFight(true);finishTacticalFight(true)',failed.context);
assert.equal(failed.context.game.records.bossesWithoutKo,1);assert.equal(failed.context.game.carrots,46);assert.equal(failed.context.game.records.future,8);
console.log('Real combat result: no-KO record and reward roll back on failed save, retry credits once, old fields preserved OK');
