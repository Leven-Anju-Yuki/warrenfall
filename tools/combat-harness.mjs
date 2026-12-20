/* Exécute la vraie action tactique dans un DOM fictif, sans sauvegarde, son ou API.
   Les stats, techniques, ultimes et effets sont extraits du jeu, pas recopiés. */
import fs from 'node:fs';import vm from 'node:vm';
const source=fs.readFileSync('assets/js/script.js','utf8');
function section(from,to){const a=source.indexOf(from),b=source.indexOf(to,a);if(a<0||b<0)throw Error('Section de combat introuvable : '+from);return source.slice(a,b);}
export function harness(){
    const catalogue=JSON.parse(fs.readFileSync('lapinous-content.json','utf8'));
    const azSource=fs.readFileSync('assets/js/species-data.js','utf8').split('const BASE_BOSSES')[0];
    const window={},random=Object.create(Math);let seed=1,mealBonuses={};
    random.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const area={querySelector:s=>s==='.tactical'?{}:null,querySelectorAll:()=>[]};
    const context=vm.createContext({window,Math:random,gameArea:area,catalogue,console,clearTimeout(){},autoFightTimer:null,
        ensureAttackTraining:()=>({}),ensureTechniqueProgress(){},mealBonus:(_key,type)=>mealBonuses[type]||0,playSfx(){},updateTacticalVitals(){},animateBossAbility(){},
        fightPause:async()=>{},renderTacticalFight(){},combatEscape:String});
    vm.runInContext(azSource,context);
    vm.runInContext('const species={...BASE_SPECIES,...catalogue.species}; function getSpecies(){return species;} function getOpponents(){return {...catalogue.bosses,...catalogue.opponents};} let progressMap={}; function progressForSpecies(k){return progressMap[k];} let game={}; let tacticalFight;',context);
    for(const file of ['team-rules','boss-abilities','combat-estimate'])vm.runInContext(fs.readFileSync('assets/js/'+file+'.js','utf8'),context);
    for(const [a,b]of [['        function powerMode(','        function setFightHp('],['        function raritySkillCount(','        function combatSpriteStyle('],['        function bossCombatStats(','        function fightPowerComparisonHtml('],['        function techniqueUnlockLevel(','        function allAttacksMaxed('],['        function nextLivingIndex(','        window.toggleFightTeam ='],['        window.tacticalAction =','        window.retryTacticalResult=']])vm.runInContext(section(a,b),context);
    vm.runInContext('function finishTacticalFight(win){tacticalFight.finished=true;tacticalFight.won=win;}',context);
    vm.runInContext(section('        function estimateFight(','        function fightAffinityHtml('),context);
    const opponents=vm.runInContext('getOpponents()',context);
    async function fight(keys,levels,bossKey,trialSeed=1,options={}){
        seed=trialSeed;mealBonuses=options.meals||{};context.keys=keys;context.levels=levels;context.bossKey=bossKey;context.attackLevel=options.attackLevel||0;
        vm.runInContext(`progressMap=Object.fromEntries(keys.map((k,i)=>[k,{currentLevel:levels[i],attackLevels:Array(raritySkillCount(species[k].rarity)).fill(attackLevel)}]));
            game={species:keys[0]}; { const boss=getOpponents()[bossKey],stats=bossCombatStats(boss);
            tacticalFight={key:bossKey,boss,bossHp:stats.maxHp,bossMaxHp:stats.maxHp,bossCharge:0,bossGuard:0,turn:1,active:0,speed:1,team:keys.map(k=>rabbitCombatStats(k,keys))}; }`,context);
        const assessment=vm.runInContext('estimateFight(keys,getOpponents()[bossKey],bossKey)',context);
        for(let turn=0;turn<250&&!vm.runInContext('tacticalFight.finished',context);turn++){
            const choice=vm.runInContext(`(()=>{const r=tacticalFight.team[tacticalFight.active];if(r.charge>=100)return ['ultimate',0];let best=0;for(let i=1;i<raritySkillCount(r.sp.rarity);i++){if(!isTechniqueUnlocked(r,i))continue;const t=techniqueFor(r,i);if(t.kind==='heal'&&r.hp<r.maxHp*.45){best=i;break;}if(t.kind==='damage'&&r.power*t.mult+r.pr.attackLevels[i]*3>r.power*techniqueFor(r,best).mult+r.pr.attackLevels[best]*3)best=i;}return ['skill',best];})()`,context);
            await window.tacticalAction(...choice);
        }
        return {...vm.runInContext('({win:!!tacticalFight.won,turns:tacticalFight.turn,timeout:!tacticalFight.finished,ko:tacticalFight.team.filter(r=>r.hp<=0).length})',context),assessment};
    }
    return {fight,opponents,species:vm.runInContext('getSpecies()',context)};
}
