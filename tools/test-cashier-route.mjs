import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/shop.js','utf8');
const start=source.indexOf('        let cashierMoving=false');
const end=source.indexOf('        async function forgeEvolution',start);
function fixture(ray){
  const moves=[];
  let release;
  const parent={style:{},animate(frames){moves.push(frames);return {finished:Promise.resolve(),cancel(){}};}};
  const image={style:{},parentElement:parent,getBoundingClientRect(){const x=parseFloat(parent.style.translate||'0');return {left:800+x,width:100};}};
  const game={carrots:500,inventory:{}};
  const dialog={open:true,querySelector:()=>({focus(){}}),addEventListener(type,fn){if(type==='click')this.click=fn;}};
  const context=vm.createContext({thankTimer:null,image,speech:{},tab:ray,dialog,catalog:{cashier:{walkingLeft:'walk.gif',idle:'idle.png',back:'back.png'}},content:{getBoundingClientRect:()=>({left:0,right:1000})},requestAnimationFrame(){},actorBounds(){},clearTimeout(){},setTimeout(resolve){resolve();},window:{matchMedia:()=>({matches:false})},api:{game:()=>game,progress:()=>({}),inCombat:()=>false},getItem:id=>({id,kind:'restore',name:'Article'}),alreadyAdded:()=>false,target:'azur',chosenIndex:0,cart:[],render(){},message:{},name:()=>'',rayAllowed:()=>true,forging:false});
  vm.runInContext(source.slice(start,end)+';globalThis.route={collect:cashierCollect,deposit:cashierDeposit,position:()=>cashierX};',context);
  const clickStart=source.indexOf("        dialog.addEventListener('click',async event=>{");
  const clickEnd=source.indexOf('\n        });',clickStart)+'\n        });'.length;
  vm.runInContext(source.slice(clickStart,clickEnd),context);
  const button=left=>({dataset:{shopAdd:'test'},disabled:false,hasAttribute:()=>false,closest(selector){return selector==='.shop-consumable'?{getBoundingClientRect:()=>({left,width:100})}:this;}});
  const click=left=>{const b=button(left);return dialog.click({target:{closest:selector=>selector==='.shop-consumable'?null:b}});};
  return {context,parent,moves,game,dialog,button,click};
}
for(const ray of ['market','items']){
  const f=fixture(ray);
  await f.click(100);assert.equal(f.context.route.position(),-700);assert.equal(f.context.cart.length,1);
  await f.click(300);assert.equal(f.context.route.position(),-500);assert.equal(f.context.cart.length,2);
  assert.equal(f.moves[1][0].translate,'-700px 0','Walk starts at the previous article');
  assert.equal(await f.context.route.deposit(),true);assert.equal(f.context.route.position(),0);
  assert.equal(f.moves.length,3);assert.equal(f.game.carrots,500,'Adding to cart must not charge');
  assert.deepEqual(f.game.inventory,{});
  const interrupted=fixture(ray);let finish;
  interrupted.parent.animate=()=>({finished:new Promise(resolve=>{finish=resolve;}),cancel(){}});
  const pending=interrupted.click(100);interrupted.dialog.open=false;finish();await pending;
  assert.equal(interrupted.context.cart.length,0,'Closing cancels collection');
  assert.equal(interrupted.game.carrots,500);
  const double=fixture(ray);let complete;
  double.parent.animate=()=>({finished:new Promise(resolve=>{complete=resolve;}),cancel(){}});
  const first=double.click(100);await double.click(300);complete();await first;
  assert.equal(double.context.cart.length,1,'A second click during collection must not add another item');
}
console.log('Cashier: actual add-to-cart handler walks in Articles and Market, consecutive destinations, deposit, cancellation, double click and unchanged balances OK');
