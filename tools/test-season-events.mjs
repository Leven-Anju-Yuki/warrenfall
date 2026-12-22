import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const window={},stored=new Map([['lapinous_autosave','{"carrots":500,"legacy":true}']]);
const context={window,Date,localStorage:{getItem:key=>stored.get(key)||null,setItem:(key,value)=>stored.set(key,value)}};
vm.createContext(context);vm.runInContext(fs.readFileSync('assets/js/season-calendar.js','utf8'),context);vm.runInContext(fs.readFileSync('assets/js/season-events.js','utf8'),context);
const api={active:()=>['noel'],windows:()=>({noel:12}),easter:year=>new Date(year,3,20),lunar:()=>null};
let periods=window.WarrenfallSeasonEvents.periods(new Date(2027,0,20),api);
assert.equal(periods.length,1);assert.equal(periods[0].year,2026);assert.equal(periods[0].remaining,11);
assert.equal(periods[0].end.getTime(),new Date(2027,0,31).getTime());
periods=window.WarrenfallSeasonEvents.periods(new Date(2027,0,31,23,59),api);assert.equal(periods[0].remaining,0);
assert.equal(window.WarrenfallSeasonEvents.periods(new Date(2027,1,1),api).length,0);
assert.equal(window.WarrenfallSeasonEvents.periods(new Date(2027,0,20),{...api,testing:()=>true}).length,0);
for(const language of ['fr','en','es','de','ja']){
 const copy=JSON.parse(fs.readFileSync('assets/i18n/seasons-'+language+'.json','utf8'));
 for(const [key,slots]of Object.entries({dates:['start','end'],remaining:['n'],until:['date']}))for(const slot of slots)assert.ok(copy[key].includes('{'+slot+'}'));
 assert.ok(copy.welcomeNoel&&copy.close&&copy.continue&&copy.beta);
 for(const theme of ['Halloween','Paques','Lunar'])assert.ok(copy['welcome'+theme]&&copy['description'+theme]);
}
// Les fenêtres utilisent les ancres fournies par le jeu, sans dates dans les images.
for(const [event,date]of [['halloween',new Date(2028,9,31)],['paques',new Date(2028,3,20)],['nouvel_an_chinois',new Date(2028,1,6)]]){
 const other={active:()=>[event],windows:()=>({[event]:12}),easter:year=>new Date(year,3,20),lunar:year=>new Date(year,1,6)};
 const [period]=window.WarrenfallSeasonEvents.periods(date,other);
 assert.equal(period.event,event);assert.equal(period.year,2028);assert.equal(period.remaining,12);
}
assert.equal(stored.get('lapinous_autosave'),'{"carrots":500,"legacy":true}');
assert.equal(stored.size,1);
console.log('Season event dates: correct season year across January, inclusive end, countdown, expiry, admin isolation, five language resources and save isolation OK');
