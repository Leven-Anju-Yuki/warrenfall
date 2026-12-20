/* PWA réelle en profil éphémère : la partie utilisée est fictive.
   Même prérequis Playwright que validate-mobile-priorities.cjs. */
const {chromium}=require(require('node:path').resolve('.cloudinary-local/mobile-check/node_modules/playwright'));
const fs=require('node:fs');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});const report={date:new Date().toISOString(),engine:'Chrome mobile émulé, service worker réel',checks:[]};
try{
 const ctx=await browser.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true,serviceWorkers:'allow'});
 await ctx.addInitScript(()=>{if(!localStorage.getItem('offline-test')){localStorage.setItem('lapinous_autosave',JSON.stringify({species:'azur',rabbitName:'Test hors connexion',carrots:321,eggs:7,ownedSpecies:['azur'],status:{food:60,energy:65,cleanliness:70,friendship:5},inventory:{market_apple:3,objet_ancien:9},audio:{muted:true,ambience:false,sfx:false},welcomeEggReceipt:'v2'}));localStorage.setItem('offline-test','1');}});
 const page=await ctx.newPage();await page.goto('https://leven-anju-yuki.github.io/warrenfall/',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>window.LapinousPrepareUpdate&&document.body.classList.contains('game-running'),{},{timeout:60000});
 await page.evaluate(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Service worker non prêt après 60 secondes')),60000))]));
 if(!await page.evaluate(()=>!!navigator.serviceWorker.controller))await page.reload({waitUntil:'domcontentloaded'});
 assert.ok(await page.evaluate(()=>!!navigator.serviceWorker.controller));report.checks.push('service worker installé et contrôleur actif');
 await page.waitForFunction(()=>window.LapinousPrepareUpdate);assert.equal(await page.evaluate(()=>LapinousPrepareUpdate()),true);
 const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('lapinous_autosave')));
 await ctx.setOffline(true);await page.reload({waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>window.LapinousPrepareUpdate&&document.body.classList.contains('game-running'),{},{timeout:60000});
 const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('lapinous_autosave')));
 assert.equal(after.carrots,before.carrots);assert.equal(after.eggs,before.eggs);assert.deepEqual(after.inventory,before.inventory);report.checks.push('rechargement hors connexion, monnaie et inventaire conservés');
 await page.evaluate(()=>{document.querySelector('.room-tab[data-zone="cuisine"]').click();openKitchenFridge();});
 assert.ok(await page.locator('#kitchenFridgeDialog[open]').count());report.checks.push('frigo et catalogue disponibles hors connexion après première visite');
 await ctx.setOffline(false);assert.equal(await page.evaluate(()=>LapinousPrepareUpdate()),true);report.checks.push('retour en ligne et sauvegarde confirmée');
 await ctx.close();report.complete=true;console.log(JSON.stringify(report));
}catch(error){report.complete=false;report.failure=error.message;throw error;}
finally{fs.mkdirSync('docs/validation',{recursive:true});fs.writeFileSync('docs/validation/p1-offline.json',JSON.stringify(report,null,2));await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
