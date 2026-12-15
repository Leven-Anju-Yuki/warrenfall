import fs from 'node:fs';import {harness} from './combat-harness.mjs';
const engine=harness(),rows=[];
const trials=20,levels=[1,20,40,60,80,100],teams=[['azur'],['azur','bambou','flamme'],['az','azur','caramel']];
for(const level of levels)for(const team of teams)for(const [key,boss]of Object.entries(engine.opponents)){
    let wins=0,turns=0,timeouts=0,assessment;
    for(let i=0;i<trials;i++){const result=await engine.fight(team,team.map((_,j)=>team.length===3&&team[0]!=='az'?Math.max(1,level-j*5):level),key,100+i);assessment=result.assessment;wins+=Number(result.win);turns+=result.turns;timeouts+=Number(result.timeout);}
    rows.push({level,team:team.join(' + '),boss:boss.name,wins,trials,meanTurns:Number((turns/trials).toFixed(1)),timeouts,assessment:assessment.label,margin:Number(assessment.margin.toFixed(2))});
}
fs.mkdirSync('docs/validation',{recursive:true});
fs.writeFileSync('docs/validation/combat-balance.json',JSON.stringify({generated:new Date().toISOString(),method:'Vraie tacticalAction, politique du mode automatique, aucun repas ni fragment, 20 graines fixes ; simulation hors navigateur, pas une validation humaine.',rows},null,2));
fs.writeFileSync('docs/validation/combat-balance.md','# Mesure des combats\n\nVraie action tactique du jeu, politique du mode automatique, sans repas ni fragments. Équipe mixte : niveaux N, N−5, N−10 (minimum 1). Vingt graines fixes par scénario ; pas de sauvegarde ni API. Ce banc mesure une stratégie, pas tous les choix humains.\n\n| Niveau | Équipe | Adversaire | Victoires / 20 | Tours moyens | Limite atteinte |\n|---|---|---|---:|---:|---:|\n'+rows.map(r=>`| ${r.level} | ${r.team} | ${r.boss} | ${r.wins} | ${r.meanTurns} | ${r.timeouts} |`).join('\n')+'\n');
console.log(JSON.stringify({scenarios:rows.length,battles:rows.length*trials,timeouts:rows.reduce((n,r)=>n+r.timeouts,0),advantageButLoss:rows.filter(r=>r.assessment.includes('Avantage')&&r.wins<r.trials/2).length,levels:levels.map(level=>({level,victories:rows.filter(r=>r.level===level).reduce((n,r)=>n+r.wins,0),battles:rows.filter(r=>r.level===level).length*trials}))}));
