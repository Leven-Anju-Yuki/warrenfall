import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const window={};vm.runInNewContext(fs.readFileSync('assets/js/season-calendar.js','utf8'),{window,Date,localStorage:{getItem(){throw Error('Must not read saves');},setItem(){throw Error('Must not write saves');}}});
const {christmasActive,christmasRange}=window.WarrenfallSeasons;
for(const [date,expected]of [['2026-12-12T23:59:59',false],['2026-12-13T00:00:00',true],['2026-12-25T12:00:00',true],['2027-01-07T12:00:00',true],['2027-01-31T23:59:59',true],['2027-02-01T00:00:00',false],['2027-12-25T12:00:00',true],['2028-01-06T23:59:59',true],['2028-01-07T00:00:00',false]])assert.equal(christmasActive(new Date(date),12),expected,date);
assert.equal(christmasRange(2026,12).end.getTime(),new Date(2027,1,1).getTime());
assert.equal(christmasRange(2027,12).end.getTime(),new Date(2028,0,7).getTime());
assert.equal(christmasActive(new Date('invalid')),false);
// Vérifier aussi la fonction réellement utilisée par les pièces et les lapins
// saisonniers, pas seulement le calendrier pris isolément.
const source=fs.readFileSync('assets/js/script.js','utf8');
const functionText=source.slice(source.indexOf('        function currentActiveEvents('),source.indexOf('        function isSpeciesAvailableNow('));
const gameContext={window,Date,adminTesting:false,adminEvent:'auto',loadEventWindows:()=>({halloween:10,noel:12,paques:10,nouvel_an_chinois:10}),withinDays:(date,anchor,days)=>Math.abs(date-anchor)/86400000<=days,getEasterDate:year=>new Date(year,3,20),getChineseNewYearDate:()=>null};
vm.createContext(gameContext);vm.runInContext(functionText,gameContext);
assert.ok(gameContext.currentActiveEvents(new Date(2027,0,20)).includes('noel'));
assert.ok(!gameContext.currentActiveEvents(new Date(2027,1,1)).includes('noel'));
assert.ok(gameContext.currentActiveEvents(new Date(2027,9,31)).includes('halloween'));
// Vérifier l'ordre de chargement indépendamment du numéro de cache du jeu.
const html=fs.readFileSync('index.html','utf8');
const mainScript=html.search(/src=["']\.\/assets\/js\/script\.js(?:\?[^"']*)?["']/);
const calendarScript=html.indexOf('season-calendar.js');
assert.ok(calendarScript>=0&&mainScript>calendarScript);
console.log('Christmas 2026: beta extension through 31 January 2027 inclusive, automatic expiry, following seasons unchanged, no save access OK');
