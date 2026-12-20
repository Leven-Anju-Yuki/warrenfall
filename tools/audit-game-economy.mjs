/* Mesure les règles réelles sur des parties fictives. Aucun prix ni stock du
   joueur n'est modifié. Les jours ci-dessous sont un modèle, pas des joueurs. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const context={window:{}};vm.createContext(context);
for(const name of ['game-economy','team-rules'])vm.runInContext(fs.readFileSync(`assets/js/${name}.js`,'utf8'),context);
const {window}=context,shop=JSON.parse(fs.readFileSync('lapinous-shop.json','utf8')),content=JSON.parse(fs.readFileSync('lapinous-content.json','utf8'));
const source=fs.readFileSync('assets/js/script.js','utf8');
const eggCost=Number(source.match(/const EGG_COST = (\d+)/)[1]);
const mini=level=>{const game={carrots:0};return window.LapinousEconomy.mini(game,'audit',level);};
const rewards=Object.entries({...content.opponents,...content.bosses}).map(([id,boss])=>({id,name:boss.name,...window.LapinousTeamRules.victory(boss)}));
const small=rewards.filter(r=>!r.bossAchievement),bosses=rewards.filter(r=>r.bossAchievement);
assert.ok(small.length&&bosses.length);
const beginner=Math.min(...small.map(r=>r.carrots));
const prices=shop.items.filter(i=>i.kind!=='restore'||i.category!=='market').map(i=>({id:i.id,name:i.name,price:i.price,effect:i.remedyEffect||{stat:i.stat,amount:i.restoreAmount??100},beginnerWins:Math.ceil(i.price/beginner),miniWins:Math.ceil(i.price/mini(0))}));
for(const item of shop.items){assert.ok(Number.isSafeInteger(item.price)&&item.price>0);if(item.remedyEffect)assert.ok(Number.isFinite(item.remedyEffect.value)&&item.remedyEffect.value>0);}
// Achat quotidien d'un œuf : aucune attribution de niveau, boss ou butin
// supposée. Les gains sont ceux de vingt mini-jeux débutants et six petits combats.
let balance=0;const week=[];
for(let day=1;day<=7;day++){const income=20*mini(0)+6*beginner;balance+=income;const canBuy=balance>=eggCost;if(canBuy)balance-=eggCost;week.push({day,completedMiniGames:20,smallVictories:6,income,eggsBought:Number(canBuy),balance});}
const report={generated:new Date().toISOString(),method:'Fonctions réelles game-economy/team-rules ; hypothèses d’activité explicites, aucune télémétrie ni durée de jeu humaine déduite.',eggCost,mini:{beginner:mini(0),advanced:mini(3)},starterVictoriesPerEgg:Math.ceil(eggCost/beginner),beginnerMiniGamesPerEgg:Math.ceil(eggCost/mini(0)),rewards,prices,week};
fs.mkdirSync('docs/validation',{recursive:true});fs.writeFileSync('docs/validation/economy-balance.json',JSON.stringify(report,null,2));
const weak=prices.filter(i=>i.effect.type&&i.effect.type!=='level'&&i.miniWins>=50);
fs.writeFileSync('docs/validation/economy-balance.md',`# Économie — mesure reproductible\n\n${report.method}\n\n- Œuf : ${eggCost} carottes, soit ${report.starterVictoriesPerEgg} petites victoires ou ${report.beginnerMiniGamesPerEgg} mini-jeux débutants.\n- Mini-jeu : ${mini(0)} à ${mini(3)} carottes, hors succès et récolte.\n- Petits combats : ${small.map(r=>r.name+' '+r.carrots).join(' ; ')} carottes.\n- Le modèle de sept jours permet ${week.reduce((n,d)=>n+d.eggsBought,0)} œufs, solde final ${balance}. Il ne représente ni sept jours de tests humains ni un rythme garanti.\n\n## Prix et effort relatif\n\n| Article | Prix | Petites victoires | Mini-jeux débutants |\n|---|---:|---:|---:|\n${prices.map(i=>`| ${i.name} | ${i.price} | ${i.beginnerWins} | ${i.miniWins} |`).join('\n')}\n\n## Décisions\n\nLes petits mobs et les gains des mini-jeux sont conservés. Le premier œuf reste accessible sans payer. Les soins normaux restent gratuits. Les bonus avancés sont des dépenses de confort ; aucune réduction rétroactive des stocks, des gains ou des niveaux.\n\nLes bonus à usage court coûtant au moins cinquante mini-jeux débutants méritent un essai d’utilité avant toute nouvelle hausse : ${weak.map(i=>i.name).join(', ')}. Une comparaison numérique ne mesure pas leur valeur perçue. Pas de modification aveugle des prix ou des boss sans problème démontré par la recette et les retours bêta.\n`);
console.log(JSON.stringify({eggCost,starterVictoriesPerEgg:report.starterVictoriesPerEgg,beginnerMiniGamesPerEgg:report.beginnerMiniGamesPerEgg,week,shortBoostsToReview:weak.map(i=>i.name)}));
