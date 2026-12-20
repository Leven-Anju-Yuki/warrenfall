/* Complète le banc de base : affinités, rivalités, blocage des renforts,
   fragments et plats du vrai catalogue. Jamais de partie utilisateur. */
import fs from 'node:fs';import {harness} from './combat-harness.mjs';
const engine=harness(),keys=Object.keys(engine.species),shop=JSON.parse(fs.readFileSync('lapinous-shop.json','utf8'));
const pair=field=>{for(const key of keys){const other=engine.species[key][field]?.find(k=>engine.species[k]);if(other)return [key,other];}return ['azur','caramel'];};
const friend=pair('friends'),rival=pair('rivals');
const blocker=keys.find(k=>engine.species[k].blocksBossCall)||'azur';
const meal=shop.recipes?.find(r=>r.bonus?.type==='combat')?.bonus;
const variants=[{name:'amis',team:[...new Set([...friend,'myco'])].slice(0,3)},{name:'rivaux',team:[...new Set([...rival,'caramel'])].slice(0,3)},{name:'anti-renfort',team:[...new Set([blocker,'myco','flamme'])].slice(0,3)},{name:'fragments',team:['azur','myco','flamme'],options:{attackLevel:5}},...(meal?[{name:'repas',team:['azur','myco','flamme'],options:{meals:{combat:meal.value}}}]:[])];
const rows=[];
for(const variant of variants)for(const level of [20,40,60,80,100])for(const [id,boss]of Object.entries(engine.opponents)){
 let wins=0,timeouts=0,assessment,turns=0;
 for(let seed=0;seed<10;seed++){const result=await engine.fight(variant.team,variant.team.map((_,i)=>Math.max(1,level-i*5)),id,400+seed,variant.options);wins+=Number(result.win);timeouts+=Number(result.timeout);turns+=result.turns;assessment=result.assessment;}
 rows.push({variant:variant.name,team:variant.team,level,boss:boss.name,wins,trials:10,timeouts,meanTurns:Number((turns/10).toFixed(1)),assessment:assessment.label,margin:Number(assessment.margin.toFixed(2))});
}
const summary={scenarios:rows.length,battles:rows.length*10,timeouts:rows.reduce((n,r)=>n+r.timeouts,0),advantageButLoss:rows.filter(r=>r.assessment.includes('Avantage')&&r.wins<r.trials/2)};
fs.writeFileSync('docs/validation/combat-variants.json',JSON.stringify({generated:new Date().toISOString(),method:'Vraie action tactique et stratégie automatique ; niveaux mixtes, dix graines fixes ; pas un essai humain.',variants,summary,rows},null,2));
console.log(JSON.stringify({...summary,advantageButLoss:summary.advantageButLoss.map(r=>({variant:r.variant,level:r.level,boss:r.boss,wins:r.wins,margin:r.margin}))}));
if(summary.timeouts)process.exitCode=1;
