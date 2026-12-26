/* Qualification navigateur isolée : vrais écrans/CSS et exports synthétiques.
   Aucune partie utilisateur, aucun mail, aucun achat et aucun accès réseau. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(path.resolve('.cloudinary-local/mobile-check/node_modules/playwright'));
const source=fs.readFileSync('assets/js/script.js','utf8'),html=fs.readFileSync('index.html','utf8');
const css=[...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)].map(m=>m[0]).join('\n');
const code=source.slice(source.indexOf('        let agilityRAF = null;'),source.indexOf('        window.openAdventure ='));
const exportCode=source.slice(source.indexOf('        async function portableSaveFile()'),source.indexOf('        document.getElementById("importInput").addEventListener'));
const renderCopies=source.slice(source.indexOf('        function renderSavesList()'),source.indexOf('        document.getElementById("newSaveBtn").addEventListener'));
const saveModal=html.slice(html.indexOf('<div class="modal fade" id="saveModal"'),html.indexOf('<!-- ===================== MODALE RENOMMER'));
const proof='.cloudinary-local/agility-sharing-proof',origin='https://warrenfall.test';
const fixture='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+css+'<body class="game-running jardin"><div id="gameArea"></div><button id="exportBtn" hidden>Exporter</button><button id="shareSaveBtn" hidden>Partager</button><p id="shareSaveStatus" hidden></p></body>';
function existing(relative){for(const root of [process.cwd(),'C:/Users/flori/Desktop/clikergame_avec_image']){const f=path.resolve(root,relative);if(fs.existsSync(f)&&fs.statSync(f).isFile())return f;}}
(async()=>{fs.mkdirSync(proof,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:true});const results=[];try{
 for(const viewport of [{width:1280,height:800},{width:915,height:412},{width:844,height:390},{width:390,height:844},{width:320,height:640}]){
  const context=await browser.newContext({viewport,isMobile:viewport.width<1000,hasTouch:true,serviceWorkers:'block'});
  await context.route('**/*',route=>{const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();const relative=decodeURIComponent(u.pathname.slice(1));if(!relative)return route.fulfill({contentType:'text/html',body:fixture});if(!/^assets\/(?:css|fonts|img)\//.test(relative))return route.abort();const file=existing(relative);return file?route.fulfill({path:file}):route.abort();});
  const page=await context.newPage();await page.goto(origin);
  if(viewport.width<1000)await page.evaluate(()=>document.documentElement.classList.add('phone-ui'));
  await page.evaluate(code=>{
   window.game={species:'azur',carrots:42,inventory:{legacy:3},records:{}};
   const gameArea=document.getElementById('gameArea'),progress=()=>({food:90,energy:90,cleanliness:90}),explorationUnavailable=()=>false,currentTrait=()=>({}),mealBonus=()=>0;
   window.LapinousVisibility={allowed:()=>true};window.LapinousAchievements={highlights:()=>({distance:123})};
   window.requestAnimationFrame=()=>1;window.cancelAnimationFrame=()=>{};
   eval(code+';window.runnerState=()=>({...agilityRun});window.passMilestone=()=>{agilityRun.distance=100;agilityRun.spawnIn=10000;agilityRun.nextCarrot=10000;agilityLoop(performance.now()+16);};');
   window.startAgility();
  },code);
  const boxes=await page.evaluate(()=>Object.fromEntries(['agilityRunner','agilityJumpBtn'].map(id=>[id,document.getElementById(id).getBoundingClientRect().toJSON()])));
  const track=boxes.agilityRunner,jump=boxes.agilityJumpBtn;
  assert.ok(track.height>=140,`Track too short ${viewport.width}: ${track.height}`);
  assert.ok(jump.y>=track.bottom-1&&jump.bottom<=viewport.height-55,'Jump stays below track and above navigation');
  assert.ok(jump.width>=44&&jump.height>=44&&jump.x>viewport.width/2,'Right thumb control has accessible size');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.locator('#agilityJumpBtn').tap();assert.equal((await page.evaluate(()=>window.runnerState())).jumpsUsed,1,'One tap must jump once');
  await page.locator('#agilityJumpBtn').tap();assert.equal((await page.evaluate(()=>window.runnerState())).jumpsUsed,2);
  await page.evaluate(()=>window.passMilestone());
  assert.equal(await page.locator('#agilityMilestone').isVisible(),true);
  assert.equal((await page.evaluate(()=>window.runnerState())).running,true);
  assert.equal(await page.locator('#agilityExit').count(),0);
  await page.screenshot({path:`${proof}/agility-${viewport.width}x${viewport.height}.png`});
  await page.evaluate(()=>{document.getElementById('gameArea').innerHTML='';document.body.className='';document.getElementById('shareSaveBtn').hidden=false;document.getElementById('shareSaveStatus').hidden=false;document.getElementById('shareSaveBtn').style.cssText='position:fixed;top:10px;left:10px;z-index:2147483647;display:block!important;';});
  await page.addScriptTag({path:path.resolve('assets/js/save-files.js')});
  await page.addScriptTag({path:path.resolve('assets/js/save-sharing.js')});
  await page.evaluate(exportCode=>{
   const serializeGame=()=>JSON.stringify(window.game),currentRabbitName=()=> 'Azazel',timestampedFilename=()=> 'test-warrenfall.json',showToast=()=>{};
   Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>false});
   eval(exportCode);
  },exportCode);
  const pending=page.waitForEvent('download',{timeout:5000}).catch(()=>null);await page.locator('#shareSaveBtn').click();const download=await pending;
  assert.ok(download,await page.locator('#shareSaveStatus').innerText());
  const savedPath=await download.path(),data=fs.readFileSync(savedPath,'utf8');
  const decoded=await page.evaluate(async data=>window.LapinousSaveFiles.decode(data),data);
  assert.equal(decoded.carrots,42);assert.equal(decoded.inventory.legacy,3);
  assert.match(await page.locator('#shareSaveStatus').innerText(),/Fichier téléchargé/);
  assert.equal((await page.evaluate(()=>window.game)).carrots,42);
  await page.setContent('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">'+css+'<body>'+saveModal+'</body>');
  await page.addScriptTag({path:path.resolve('assets/js/bootstrap.min.js')});
  await page.evaluate(renderCopies=>{
   const loadSavesList=()=>[],readAutoNests=()=>[{id:'test-auto-copy',name:'Sauvegarde du terrier de Test',automatic:true,savedAt:1700000000000,data:{rabbitName:'Test',currentLevel:7}}];
   const combatEscape=String,loadSaveEntry=id=>window.selectedCopy=id;
   eval(renderCopies+';renderSavesList();');
   bootstrap.Modal.getOrCreateInstance(document.getElementById('saveModal')).show();
  },renderCopies);
  await page.locator('.save-local-history summary').click();
  await page.locator('[data-load-save="test-auto-copy"]').click();
  assert.equal(await page.evaluate(()=>window.selectedCopy),'test-auto-copy');
  assert.equal(await page.locator('.save-travel-note').isVisible(),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.screenshot({path:`${proof}/save-modal-${viewport.width}x${viewport.height}.png`});
  results.push({viewport,trackHeight:track.height,jumpWidth:jump.width,jumpHeight:jump.height,nonBlockingMilestone:true,exportIntact:true});
  console.log(`OK ${viewport.width}x${viewport.height}`);await context.close();
 }
 fs.writeFileSync(`${proof}/results.json`,JSON.stringify(results,null,2));
}finally{await browser.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
