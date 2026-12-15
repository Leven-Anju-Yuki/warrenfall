import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync('assets/js/shop.js','utf8');
const start=source.indexOf('    function carrotPacksHtml('),end=source.indexOf('    // Valider le catalogue',start);
const context={Intl,escape:s=>String(s).replaceAll('<','&lt;').replaceAll('>','&gt;')};vm.createContext(context);
vm.runInContext(source.slice(start,end),context);
const packs=JSON.parse(fs.readFileSync('lapinous-shop.json')).carrotPacks;
assert.equal(packs.length,4);assert.equal(new Set(packs.map(p=>p.id)).size,4);
for(let i=0;i<packs.length;i++){assert.ok(Number.isSafeInteger(packs[i].amountMinor));if(i)assert.ok(packs[i].carrots/packs[i].amountMinor>packs[i-1].carrots/packs[i-1].amountMinor);}
context.packs=packs;const html=vm.runInContext('carrotPacksHtml(packs)',context);
assert.equal((html.match(/<article /g)||[]).length,4);assert.equal((html.match(/disabled/g)||[]).length,4);
assert.ok(html.includes('1,99'));assert.ok(html.includes('19,99'));assert.ok(!html.includes('onclick='));
context.packs=[{...packs[0],name:'<test>'},{carrots:-10,amountMinor:100,currency:'EUR'}];
const safe=vm.runInContext('carrotPacksHtml(packs)',context);assert.ok(safe.includes('&lt;test&gt;'));assert.equal((safe.match(/<article /g)||[]).length,1);
console.log('Carrot packs: integer prices, increasing value, disabled real payments and escaped display OK');
