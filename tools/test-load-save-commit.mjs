/* Exécute le vrai chargement : un import doit être durable avant de remplacer
   la partie active. Toutes les écritures restent dans un Map de test. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('assets/js/script.js','utf8');
const context={window:{},Date};vm.createContext(context);
for(const name of ['save-validation','save-safety'])vm.runInContext(fs.readFileSync(`assets/js/${name}.js`,'utf8'),context);
vm.runInContext(source.slice(source.indexOf('        function freshSpeciesProgress()'),source.indexOf('        // Renvoie (et crée')),context);
const old={species:'azur',rabbitName:'Partie actuelle',carrots:123,eggs:4,ownedSpecies:['azur'],inventory:{market_apple:3},status:{food:50,energy:60,cleanliness:70,friendship:5},futureData:{keep:9}};
const incoming={...structuredClone(old),rabbitName:'Autre partie',carrots:987,inventory:{market_apple:19}};
let raw=JSON.stringify(old),full=false,shown=0;
const storage=new Map([['save',raw]]);
Object.assign(context,{game:structuredClone(old),lastSavedRaw:raw,saveLoadBlocked:false,AUTOSAVE_KEY:'save',getSpecies:()=>({azur:{}}),
 localStorage:{getItem:k=>storage.get(k)??null,setItem(k,v){if(full&&k==='save')throw Error('QuotaExceeded');storage.set(k,v);}},
 startGameUI(){shown++;},autoSave(){return !full;}});
vm.runInContext(source.slice(source.indexOf('        function applyLoadedGame('),source.indexOf('        function renderSavesList()')),context);
full=true;
assert.throws(()=>context.applyLoadedGame(incoming),/Quota|enregistr/);
assert.equal(context.game.carrots,123);assert.equal(context.game.inventory.market_apple,3);
assert.equal(storage.get('save'),raw);assert.equal(shown,0,'A failed import must not display the new party');
full=false;storage.set('save',JSON.stringify({...old,carrots:456}));
assert.throws(()=>context.applyLoadedGame(incoming),/autre fenêtre/);
assert.equal(context.game.carrots,123);assert.equal(JSON.parse(storage.get('save')).carrots,456);
storage.set('save',raw);context.applyLoadedGame(incoming);
assert.equal(context.game.carrots,987);assert.equal(context.game.inventory.market_apple,19);
assert.equal(JSON.parse(storage.get('save')).carrots,987);assert.equal(shown,1);
assert.equal(JSON.parse(storage.get('save_original')).carrots,123);
assert.equal(context.game.futureData.keep,9);
console.log('Real load: full storage and other-tab conflicts refuse import before changing the current party; successful import and original preserved OK');
