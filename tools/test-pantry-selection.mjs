import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/pantry.js','utf8');
function node(){const classes=new Set();return {style:{},dataset:{},events:{},isConnected:true,disabled:false,hidden:false,value:'',classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k),toggle(k,on){if(on)classes.add(k);else classes.delete(k);}},setAttribute(k,v){this[k]=v;},addEventListener(k,fn){this.events[k]=fn;},append(){},querySelector(){return null;},querySelectorAll:()=>[],getBoundingClientRect:()=>({left:0,top:0,bottom:100,width:100,height:100}),getAttribute(){return 'Plat';}};}
function fixture(initial='one'){
  const stock={ingredient:5,dish_one:2,dish_two:3},used=[],selected=[],made=[],sounds=[];
  const recipes=[{id:'one',item:'dish_one',name:'Premier',ingredients:{ingredient:1}},{id:'two',item:'dish_two',name:'Second',ingredients:{ingredient:2}}];
  const catalog={companions:{chef:{}},backgrounds:{},items:[{id:'ingredient',name:'Ingrédient'}],recipes};
  const stage=node(),actor=node(),sprite=node(),speech=node(),picker=node(),cook=node(),ingredients=node(),ready=node();
  picker.value='one';picker.parentElement=node();let serve;
  cook.after=button=>{serve=button;};
  actor.querySelector=k=>k==='img'?sprite:speech;
  actor.animate=()=>({finished:Promise.resolve()});
  const buttons=recipes.map(recipe=>{const b=node();b.dataset.pantryUse=recipe.item;b.closest=()=>null;return b;});
  const ingredient=node();ingredient.dataset.pantryUse='ingredient';ingredient.closest=()=>null;buttons.push(ingredient);
  const dialog={open:true,style:{},append(){},querySelector:key=>({'.pantry-stage':stage,'.pantry-chef':actor,'#pantryRecipe':picker,'#pantryCook':cook,'#pantryIngredients':ingredients,'.pantry-ready-shelves':ready,'.pantry-shelves':ready}[key]),querySelectorAll:key=>key==='[data-pantry-use]'?buttons:[]};
  const context={window:{LapinousVisibility:{allowed:()=>true}},document:{createElement:node},matchMedia:()=>({matches:true}),setTimeout:fn=>{queueMicrotask(fn);return 0;},innerWidth:1000,innerHeight:700};
  vm.runInNewContext(source,context);
  context.window.LapinousPantry.mount(dialog,()=>catalog,id=>{used.push(id);stock[id]--;},()=>true,{inventory:()=>stock,selectedRecipe:initial,select:id=>selected.push(id),complete:id=>{made.push(id);return context.window.LapinousPantry.craft(stock,recipes.find(recipe=>recipe.id===id));},sound:kind=>{const log={kind,stopped:false};sounds.push(log);return ()=>{log.stopped=true;};}});
  return {stock,used,selected,made,sounds,buttons,picker,cook,serve:()=>serve,ingredients};
}
const f=fixture();const original=JSON.stringify(f.stock);
await f.buttons[1].events.click();
assert.equal(f.picker.value,'two');assert.equal(f.used.length,0,'Selecting an owned plate must not serve it');
assert.equal(JSON.stringify(f.stock),original,'Selection must not consume any stock');
assert.ok(f.ingredients.innerHTML.includes('Second'));assert.equal(f.selected.at(-1),'two');
assert.equal(f.serve().disabled,false);assert.ok(f.serve().textContent.includes('3'));
const reopened=fixture(f.selected.at(-1));assert.equal(reopened.picker.value,'two');assert.ok(reopened.ingredients.innerHTML.includes('Second'));
await reopened.cook.events.click();assert.deepEqual(reopened.made,['two']);assert.equal(reopened.stock.ingredient,3);assert.equal(reopened.stock.dish_two,4);assert.equal(reopened.stock.dish_one,2);
assert.ok(reopened.sounds.some(sound=>sound.kind==='cooking'));assert.ok(reopened.sounds.every(sound=>sound.stopped));
await reopened.serve().events.click();assert.deepEqual(reopened.used,['dish_two']);assert.equal(reopened.stock.dish_two,3);
reopened.stock.dish_one=0;await reopened.buttons[0].events.click();assert.equal(reopened.picker.value,'one');assert.equal(reopened.serve().disabled,true);assert.equal(reopened.used.length,1,'Choosing another plate must not serve again');
assert.equal(reopened.cook.disabled,false,'A missing prepared plate can still be cooked from ingredients');
console.log('Pantry: choosing stocked/unstocked plates never serves, ingredients follow selection, serving requires stock, selection survives remount OK');
