/* Interface réelle des fêtes, profils isolés et partie synthétique.
   Aucune notification, aucune API privée, aucune sauvegarde utilisateur. */
const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const {chromium}=require(path.resolve('.cloudinary-local/mobile-check/node_modules/playwright'));
const origin='https://warrenfall.test';
const fixture='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/assets/css/season-events.css"><body class="game-running" style="background:#eadcc7"><div id="startupScreen" hidden></div><div class="resource-wallet" id="resourceWallet"></div><script src="/assets/js/season-calendar.js"></script><script src="/assets/js/season-events.js"></script><script>window.WarrenfallI18n={language:"fr"};WarrenfallSeasonEvents.init({active:()=>window.testSeason?[window.testSeason]:(WarrenfallSeasons.christmasActive(new Date(),12)?["noel"]:[]),windows:()=>({noel:12,halloween:12,paques:12,nouvel_an_chinois:12}),easter:year=>new Date(year,3,20),lunar:year=>new Date(year,1,6)});</script>';
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});const results=[];try{
 for(const viewport of [{width:1280,height:800},{width:915,height:412},{width:390,height:844}]){
  const context=await browser.newContext({viewport,serviceWorkers:'block'});
  await context.route(origin+'/**',async route=>{
   const url=new URL(route.request().url()),relative=url.pathname.slice(1);
   if(relative==='')return route.fulfill({contentType:'text/html',body:fixture});
   const allowed=/^assets\/(?:js\/(?:season-calendar|season-events)\.js|css\/season-events\.css|i18n\/seasons-(?:fr|en|es|de|ja)\.json|img\/evenements\/(?:noel\/accueil-cadeaux-v4|(?:halloween|paques|nouvel-an-chinois)\/accueil-v2)\.webp)$/;
   if(!allowed.test(relative))return route.abort();
   await route.fulfill({path:path.resolve(relative)});
  });
  await context.addInitScript(()=>{if(!localStorage.getItem('lapinous_autosave'))localStorage.setItem('lapinous_autosave','{"carrots":312,"eggs":7,"legacy":true,"rabbitName":"Jardin"}');});
  const page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.clock.install({time:new Date('2027-01-20T12:00:00Z')});
  await page.goto(origin);
  await page.locator('.season-welcome[open]').waitFor();
  assert.match(await page.locator('.season-welcome-dates').textContent(),/31 janvier 2027/);
  assert.match(await page.locator('.season-welcome-dates strong').textContent(),/11/);
  await page.locator('.season-welcome img').evaluate(image=>image.decode());
  const box=await page.locator('.season-welcome').boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.width<=viewport.width&&box.height<=viewport.height);
  const next=page.getByRole('button',{name:'Continuer à jouer',exact:true});await next.click();
  await page.clock.fastForward(3000);assert.equal(await page.locator('.season-welcome').evaluate(dialog=>dialog.open),false,'No recurring welcome after close');
  await page.locator('.season-event-button').click();await page.keyboard.press('Escape');
  await page.clock.fastForward(3000);assert.equal(await page.locator('.season-welcome').evaluate(dialog=>dialog.open),false,'Manual opening must not queue another welcome');
  await page.reload();await page.clock.fastForward(3000);assert.equal(await page.locator('.season-welcome').evaluate(dialog=>dialog.open),false,'Seen season persists across refresh');
  await page.evaluate(()=>{window.WarrenfallI18n.language='en';dispatchEvent(new CustomEvent('warrenfall:language'));});
  await page.waitForFunction(()=>document.querySelector('.season-event-button').textContent.includes('Until'));
  await page.locator('.season-event-button').click();assert.match(await page.locator('.season-welcome h2').textContent(),/Christmas/);
  await page.locator('.season-welcome img').evaluate(image=>image.decode());
  fs.mkdirSync('.cloudinary-local/season-welcome-proof',{recursive:true});await page.screenshot({path:`.cloudinary-local/season-welcome-proof/${viewport.width}x${viewport.height}.png`});
  await page.getByRole('button',{name:'Keep playing',exact:true}).click();
  await page.clock.setSystemTime(new Date('2027-01-31T12:00:00Z'));await page.clock.fastForward(2100);
  await page.locator('.season-event-button').click();assert.match(await page.locator('.season-welcome-dates strong').textContent(),/Last day/);
  await page.clock.setSystemTime(new Date('2027-02-01T12:00:00Z'));await page.clock.fastForward(2100);
  assert.equal(await page.locator('.season-event-button').isHidden(),true);assert.equal(await page.locator('.season-welcome').evaluate(dialog=>dialog.open),false);
  // Changer de fête dans la même page doit changer l'image, le titre et les dates.
  // Les ancres mobiles sont injectées : ce test vérifie l'interface, pas l'éphéméride.
  for(const [event,date,title,path]of [
   ['halloween','2027-10-31T12:00:00Z','Halloween','halloween/accueil-v2.webp'],
   ['paques','2027-04-20T12:00:00Z','Easter','paques/accueil-v2.webp'],
   ['nouvel_an_chinois','2027-02-06T12:00:00Z','Lanterns','nouvel-an-chinois/accueil-v2.webp']
  ]){
   await page.evaluate(event=>{window.testSeason=event;},event);
   await page.clock.setSystemTime(new Date(date));await page.clock.fastForward(2100);
   await page.locator('.season-welcome[open]').waitFor();
   assert.match(await page.locator('.season-welcome h2').textContent(),new RegExp(title));
   assert.ok((await page.locator('.season-welcome img').getAttribute('src')).endsWith(path));
   await page.locator('.season-welcome img').evaluate(image=>image.decode());
   await page.screenshot({path:`.cloudinary-local/season-welcome-proof/${event}-${viewport.width}x${viewport.height}.png`});
   await page.getByRole('button',{name:'Keep playing',exact:true}).click();
   await page.clock.fastForward(2100);assert.equal(await page.locator('.season-welcome').evaluate(dialog=>dialog.open),false);
  }
  assert.equal(await page.evaluate(()=>localStorage.getItem('lapinous_autosave')),'{"carrots":312,"eggs":7,"legacy":true,"rabbitName":"Jardin"}');
  assert.deepEqual(errors,[]);results.push({viewport,visibleDates:true,automaticWelcomeOnce:true,reopen:true,languageSwitch:true,inclusiveEnd:true,automaticExpiry:true,fourSeasonIllustrations:true,saveUnchanged:true});
  await context.close();
 }
 fs.mkdirSync('docs/validation',{recursive:true});fs.writeFileSync('docs/validation/season-welcome-browser.json',JSON.stringify({date:new Date().toISOString(),mode:'real seasonal UI, simulated dates, isolated profiles, no player data',results},null,2));
 console.log(JSON.stringify(results,null,2));
}finally{await browser.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
