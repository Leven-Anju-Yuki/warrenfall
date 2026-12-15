import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/script.js','utf8'),window={LapinousTeamRules:{affinity:()=>({pairs:[{a:'a',b:'b',value:5}],bonuses:{a:5,b:5}})}};
const species={a:{name:'<img src=x onerror=bad()>'},b:{name:'"Lapin & ami"'}},before=JSON.stringify(species);
const context=vm.createContext({window,getSpecies:()=>species,selectedFightTeam:['a','b']});
const escape=source.indexOf('        function combatEscape(');vm.runInContext(source.slice(escape,source.indexOf('\n',escape)),context);
const start=source.indexOf('        function fightAffinityHtml('),end=source.indexOf('        // Échapper uniquement',start);
vm.runInContext(source.slice(start,end),context);const html=vm.runInContext('fightAffinityHtml()',context);
assert.ok(!html.includes('<img'));assert.ok(html.includes('&lt;img'));assert.ok(html.includes('&amp;'));assert.equal(JSON.stringify(species),before);
console.log('Real affinity renderer: imported names are text, quote/markup escaped and stored names unchanged OK');
