/* Recette navigateur avec parties FICTIVES, profils éphémères et aucun accès
   aux sauvegardes utilisateur. Installer Playwright dans le dossier privé :
   npm install --prefix .cloudinary-local/mobile-check playwright
   node tools/validate-mobile-priorities.cjs [--public]
   Sans --public, seul script.js est remplacé par le code local à qualifier. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require(path.resolve('.cloudinary-local/mobile-check/node_modules/playwright'));
const live=process.argv.includes('--public');
const checks=[],report={date:new Date().toISOString(),mode:live?'production':'production avec script.js local',engine:'Chrome, émulation tactile ; aucun téléphone physique',checks};
const readSave=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('lapinous_autosave')));
const seed={species:'azur',rabbitName:'Recette mobile',carrots:54321,eggs:78,ownedSpecies:['azur','caramel','myco'],salonFavorites:['azur','caramel','myco'],trait:'aucun',status:{food:40,energy:65,cleanliness:45,friendship:47},currentLevel:23,friendshipTotal:567,improvements:{cuisine:true,sdb:true},boosts:{food:0,energy:0,cleanliness:0},inventory:{market_apple:13,market_carrot:21,ancienne_potion:6},records:{bossesDefeated:18,extraRecord:5},futureData:{keep:['a',9]},welcomeEggReceipt:'v2',audio:{muted:true,ambience:false,sfx:false},festiveDecor:{owned:['noel-tree','noel-garland','noel-gifts'],placed:['noel-tree','noel-garland','noel-gifts']}};
function saveReport(){fs.mkdirSync('docs/validation',{recursive:true});fs.writeFileSync('docs/validation/p1-browser.json',JSON.stringify(report,null,2));}
function passed(name,details={}){checks.push({name,passed:true,...details});saveReport();console.log('PASS',name);}
async function prepare(page){
 await page.goto('https://leven-anju-yuki.github.io/warrenfall/',{waitUntil:'domcontentloaded',timeout:60000});
 try{
  await page.waitForFunction(()=>window.LapinousPrepareUpdate&&document.body.classList.contains('game-running'),{},{timeout:60000});
 }catch(error){
  report.startupFailure=await page.evaluate(()=>({ready:document.readyState,classes:document.body.className,screen:document.getElementById('startupScreen')?.innerText?.slice(0,600),apiReady:!!window.LapinousPrepareUpdate}));
  console.error(JSON.stringify(report.startupFailure));throw error;
 }
 // Les tests de parcours sont séparés du préchargement de tous les portraits.
 // Ce masque n'est jamais installé dans le jeu livré.
 await page.evaluate(()=>{document.querySelector('#startupScreen')?.setAttribute('hidden','');
  const dismiss=()=>{const modal=document.querySelector('#myModal');if(modal)bootstrap.Modal.getOrCreateInstance(modal).hide();};
  dismiss();window.addEventListener('lapinous:startup-complete',()=>setTimeout(dismiss,250),{once:true});
 });
 await page.waitForTimeout(500);
 // L'accueil de saison est une vraie fenêtre au premier lancement. Le fermer
 // par son bouton, comme le joueur, avant de tester les interactions des pièces.
 const seasonClose=page.locator('dialog.season-welcome[open] .season-welcome-close');
 await seasonClose.waitFor({state:'visible',timeout:3500}).catch(()=>{});
 if(await seasonClose.isVisible())await seasonClose.click();
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const context=await browser.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:1,serviceWorkers:'block'});
  if(!live)await context.route('**/assets/js/script.js*',route=>route.fulfill({path:path.resolve('assets/js/script.js'),contentType:'application/javascript; charset=utf-8'}));
  await context.addInitScript(s=>{if(!localStorage.getItem('p1-test-seeded')){localStorage.setItem('lapinous_autosave',JSON.stringify(s));localStorage.setItem('p1-test-seeded','1');}},seed);
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await prepare(page);
  let saved=await readSave(page);
  for(const key of ['carrots','eggs','inventory','futureData'])assert.deepEqual(saved[key],seed[key],key);
  assert.equal(saved.progress.azur.currentLevel,23);assert.equal(saved.records.extraRecord,5);
  passed('ancienne sauvegarde migrée sans perte');

  for(const size of [{width:844,height:390},{width:915,height:412},{width:840,height:360}]){
   await page.setViewportSize(size);
   for(const zone of ['sdb','cuisine']){
    await page.evaluate(z=>document.querySelector(`.room-tab[data-zone="${z}"]`).click(),zone);
    const box=await page.locator(zone==='sdb'?'#gameArea>.action-row':'#gameArea>.kitchen-scene-actions').evaluate(e=>{const r=e.getBoundingClientRect();return {delta:r.x+r.width/2-innerWidth/2,count:e.querySelectorAll('button').length};});
    assert.ok(Math.abs(box.delta)<1);assert.equal(box.count,1);
   }
   passed('commandes centrées et soin unique',size);
  }
  // Le frigo est ouvert par son vrai contrôle tactile et non par un rendu fictif.
  await page.evaluate(()=>document.querySelectorAll('.toast-close,.event-banner-close').forEach(e=>e.click()));
  const overlay=await page.locator('#myModal.show').count();
  if(overlay){await page.evaluate(()=>bootstrap.Modal.getOrCreateInstance(document.querySelector('#myModal')).hide());await page.waitForTimeout(500);}
  await page.locator('.fridge-hotspot').click();
  await page.locator('#kitchenFridgeDialog').waitFor({state:'visible'});
  assert.ok(await page.locator('#kitchenFridgeDialog [data-pantry-use="market_apple"]').count());
  assert.deepEqual((await readSave(page)).inventory,seed.inventory);
  await page.locator('#kitchenFridgeDialog .fridge-close').click();
  passed('frigo tactile, contenu réel et stock conservé');

  for(const [method,selector]of [['openMemory','.memory-panel'],['openNumberSudoku','.number-sudoku-panel'],['openPuzzleHub','.puzzle-hub'],['openColoring','.pixel-coloring,.coloring-album,.pixel-album']]){
   const state=await page.evaluate(m=>{const area=document.querySelector('#gameArea'),before=area.innerHTML;window[m]();return {changed:area.innerHTML!==before,text:area.innerText.slice(0,200),children:area.children.length};},method);
   assert.ok(state.children>0);assert.ok(state.text.length>0);assert.ok(state.changed,method+' did not open');
   passed('ouverture '+method,{preview:state.text});
  }
  await page.evaluate(()=>{document.querySelector('.room-tab[data-zone="jardin"]').click();startAgility();});
  const runnerSource=decodeURIComponent(await page.locator('#agilityRabbit img').getAttribute('src'));
  // Cloudinary ajoute un identifiant à la fin du nom : vérifier le bon GIF
  // sans imposer l'ancien chemin local, qui n'est pas une preuve d'animation.
  assert.ok(runnerSource.includes('Lapin_blanc_course')&&/\.gif(?:\?|$)/i.test(runnerSource),runnerSource);
  await page.waitForTimeout(1400);await page.evaluate(()=>stopAgility(false));
  assert.ok(await page.locator('.agility-result').count());
  const afterRun=await readSave(page);assert.ok(afterRun.personalRecords||afterRun.records);
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.LapinousPrepareUpdate&&document.body.classList.contains('game-running'));
  assert.equal((await readSave(page)).carrots,afterRun.carrots);
  passed('agilité animée, sortie volontaire et reprise après rechargement');

  const beforeExport=await readSave(page);
  const downloading=page.waitForEvent('download');
  await page.evaluate(()=>document.getElementById('exportBtn').click());
  const download=await downloading,text=fs.readFileSync(await download.path(),'utf8');
  const decoded=await page.evaluate(t=>window.LapinousSaveFiles.decode(t),text);
  for(const key of ['carrots','eggs','inventory','futureData'])assert.deepEqual(decoded[key],beforeExport[key]);
  passed('export réel et relecture du fichier portable');

  // Quota : import d'une autre partie avec une vraie écriture Storage refusée.
  const incoming={...seed,rabbitName:'Import à refuser',carrots:987,inventory:{market_apple:19}};
  await page.evaluate(()=>{window.p1OriginalSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='lapinous_autosave')throw new DOMException('Test quota','QuotaExceededError');return window.p1OriginalSet.call(this,k,v);};});
  const beforeQuota=await readSave(page);
  await page.locator('#importInput').setInputFiles({name:'quota-test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(incoming))});
  await page.waitForTimeout(800);
  assert.deepEqual((await readSave(page)).inventory,beforeQuota.inventory);
  await page.evaluate(()=>Storage.prototype.setItem=window.p1OriginalSet);
  assert.equal(await page.evaluate(()=>window.LapinousPrepareUpdate()),true);
  assert.equal((await readSave(page)).carrots,beforeQuota.carrots);
  passed('import refusé sur quota, partie active et copie disque du navigateur conservées');

  const second=await context.newPage();await prepare(second);
  assert.equal(await page.evaluate(()=>window.LapinousPrepareUpdate()),false);
  await second.close();await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.LapinousPrepareUpdate&&document.body.classList.contains('game-running'));
  assert.equal(await page.evaluate(()=>window.LapinousPrepareUpdate()),true);
  passed('conflit de deux onglets puis reprise après rechargement');

  const imported={...seed,rabbitName:'Partie importée',carrots:12345,inventory:{market_apple:7,ancienne_potion:11}};
  await page.locator('#importInput').setInputFiles({name:'ancienne-partie.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(imported))});
  await page.waitForTimeout(500);saved=await readSave(page);assert.equal(saved.carrots,12345);assert.deepEqual(saved.inventory,imported.inventory);assert.deepEqual(saved.futureData,seed.futureData);
  passed('import réel ancien format et reprise des objets inconnus');

  const beforeLanguages=await readSave(page);
  for(const locale of ['en','es','de','ja']){
   assert.equal(await page.evaluate(locale=>window.WarrenfallI18n.setLanguage(locale),locale),true);
   assert.equal(await page.locator('html').getAttribute('lang'),locale);
   assert.notEqual(await page.evaluate(()=>window.WarrenfallI18n.translate('Partager / envoyer par mail')),'Partager / envoyer par mail');
  }
  await page.evaluate(()=>window.WarrenfallI18n.setLanguage('fr'));
  const afterLanguages=await readSave(page);
  for(const key of ['carrots','eggs','inventory','futureData'])assert.deepEqual(afterLanguages[key],beforeLanguages[key]);
  passed('quatre langues publiques chargées et retour français, ressources et champs historiques conservés');

  const conserved=await readSave(page);page.once('dialog',dialog=>dialog.accept());
  await page.evaluate(()=>document.getElementById('logoutBtn').click());
  const slots=await page.evaluate(()=>JSON.parse(localStorage.getItem('lapinous_saves')||'[]'));
  assert.ok(slots.some(s=>s.data?.carrots===conserved.carrots&&s.data?.inventory?.ancienne_potion===11));
  await page.evaluate(()=>document.getElementById('adoptBtn').click());
  await page.waitForTimeout(500);assert.equal(await page.evaluate(()=>window.LapinousPrepareUpdate()),true);
  assert.ok((await page.evaluate(()=>JSON.parse(localStorage.getItem('lapinous_saves')||'[]'))).some(s=>s.data?.carrots===12345));
  passed('déconnexion et nouvelle adoption, ancienne partie retrouvable');
  assert.deepEqual(errors,[]);passed('aucune exception JavaScript pendant le parcours');
  await context.close();
  report.complete=true;saveReport();
 }catch(error){report.complete=false;report.failure=error.message;saveReport();throw error;}
 finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
