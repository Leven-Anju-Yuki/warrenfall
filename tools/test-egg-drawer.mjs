import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/mobile-ui.js','utf8');
function node(tag='div'){
  const children=new Map(),classes=new Set();
  return {tag,hidden:false,open:false,attributes:{},children:[],classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k)},setAttribute(k,v){this.attributes[k]=v;},addEventListener(){},removeEventListener(){},before(){},append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n);}},querySelector(key){if(!children.has(key))children.set(key,node());return children.get(key);},showModal(){this.open=true;},close(){this.open=false;},focus(){this.focused=true;},remove(){this.removed=true;}};
}
const brand=node(),playerName=node(),body=node();body.classList.add('default');
const document={body,querySelector:()=>brand,createElement:node,getElementById:()=>playerName};
const context=vm.createContext({document,window:{},requestAnimationFrame:fn=>fn(),adapt(){}});
vm.runInContext(source.slice(source.indexOf('  const brand='),source.indexOf('  let queued =')),context);
const get=expression=>vm.runInContext(expression,context);
assert.equal(get('dock.children[0]'),brand);
assert.equal(get('dock.children[1]'),get('drawer'),'Drawer follows the name block');
assert.equal(get('drawer.hidden'),true);
get('showDrawer(true)');assert.equal(get('drawer.hidden'),false);assert.equal(get('eggs.open'),false);
assert.equal(playerName.attributes['aria-expanded'],'true');
const overlay=node(),finish=context.window.LapinousEggView.mount(overlay);
assert.equal(get('drawer.hidden'),true);assert.equal(get('eggs.open'),true);
assert.equal(get('eggs.classList.contains("egg-opening")'),true);
finish();assert.equal(overlay.removed,true);assert.equal(get('eggs.open'),false);
assert.equal(get('drawer.hidden'),false);assert.equal(get('toggle.focused'),true);
get('showDrawer(false)');const finishClosed=context.window.LapinousEggView.mount(node());finishClosed();assert.equal(get('drawer.hidden'),true);
console.log('Egg drawer: below player name, hidden initially, non-modal browsing, accessible toggle and hatch return state OK');
