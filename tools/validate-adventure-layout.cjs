/* Vraies feuilles de style et vrais écrans, avec données synthétiques isolées.
   Aucun départ, combat, crédit ou fichier de sauvegarde utilisateur n'est exécuté. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(path.resolve('.cloudinary-local/mobile-check/node_modules/playwright'));
const content=JSON.parse(fs.readFileSync('lapinous-content.json','utf8'));
const shop=JSON.parse(fs.readFileSync('lapinous-shop.json','utf8'));
const source=fs.readFileSync('assets/js/script.js','utf8');
const adventure=source.slice(source.indexOf('        window.openAdventure = function () {'),source.indexOf('        window.leaveAdventure = function () {'));
const html=fs.readFileSync('index.html','utf8');
const styles=[...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)].map(m=>m[0]).join('\n');
const fixture='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+styles+'<body class="game-running jardin"><div id="gameRoot"><div id="friendshipBarContainer"><div class="friendship-top">💛 Amitié · Niveau 17</div><div class="resource-wallet" id="resourceWallet">🥕 500 · 🥚 7</div></div><div class="scene-card"><div id="gameArea"><img id="rabbitImage" alt="Lapin"></div></div></div></body>';
const origin='https://warrenfall.test';
const proof='.cloudinary-local/adventure-layout-proof';
function existing(relative){for(const root of [process.cwd(),'C:/Users/flori/Desktop/clikergame_avec_image']){const f=path.resolve(root,relative);if(fs.existsSync(f)&&fs.statSync(f).isFile())return f;}}
(async()=>{fs.mkdirSync(proof,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:true});const results=[];try{
 for(const viewport of [{width:1896,height:738},{width:1280,height:800},{width:915,height:412},{width:844,height:390},{width:390,height:844},{width:320,height:640}]){
  console.log(`Vérification ${viewport.width} × ${viewport.height}`);
  const context=await browser.newContext({viewport,isMobile:viewport.width<1000,hasTouch:viewport.width<1000,serviceWorkers:'block',reducedMotion:'reduce'});
  await context.route('**/*',async route=>{
   const url=new URL(route.request().url());if(url.origin!==origin)return route.abort();
   const relative=decodeURIComponent(url.pathname.slice(1));
   if(!relative)return route.fulfill({contentType:'text/html',body:fixture});
   if(!/^assets\/(?:css|fonts|img)\//.test(relative))return route.abort();
   const file=existing(relative);if(file)return route.fulfill({path:file});return route.abort();
  });
  const page=await context.newPage();await page.goto(origin);
  if(viewport.width<1000)await page.evaluate(()=>document.documentElement.classList.add('phone-ui'));
  const saved='{"carrots":500,"eggs":7,"legacy":true,"inventory":{"ancien_objet":9}}';
  await page.evaluate(({adventure,content,saved})=>{
   localStorage.setItem('lapinous_autosave',saved);
   const body=document.body,gameArea=document.getElementById('gameArea'),rabbitImage=document.getElementById('rabbitImage');
   const game={species:'azur',ownedSpecies:['azur','myco'],salonFavorites:['azur','myco']};let selectedFightTeam=[];
   const progress=()=>({energy:80,food:80});
   const getOpponents=()=>({...content.opponents,...content.bosses});
   const rabbitCombatStats=()=>({power:42});
   const bossCombatStats=b=>({power:b.difficulty||5,maxHp:b.hp||360});
   const estimateFight=()=>({label:'Avantage estimé'});
   const combatEscape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
   window.LapinousVisibility={allowed:()=>true};window.LapinousExploration={busy:()=>false};
   window.LapinousTeamRules={salonTeam:()=>['azur','myco']};
   window.prepareFight=key=>{window.layoutSelectedBoss=key;};window.leaveAdventure=()=>{};
   eval(adventure);window.openAdventure();
  },{adventure,content,saved});
  await page.locator('.opponent-rabbit-spot img').evaluate(img=>img.decode());
  const measure=()=>page.evaluate(()=>{const area=document.querySelector('.opponent-selection'),roster=document.querySelector('.opponent-roster'),rabbit=document.getElementById('rabbitImage'),hint=document.querySelector('.opponent-team-summary');return {pageOverflow:document.documentElement.scrollWidth>innerWidth+1,area:area.getBoundingClientRect().toJSON(),roster:roster.getBoundingClientRect().toJSON(),rabbit:rabbit.getBoundingClientRect().toJSON(),hint:hint.getBoundingClientRect().toJSON(),overflow:roster.scrollWidth>roster.clientWidth+1,cards:[...document.querySelectorAll('.boss-card')].map(e=>e.getBoundingClientRect().toJSON())};});
  const before=await measure();assert.equal(before.pageOverflow,false);assert.equal(before.overflow,false);
  const overlapsHud=await page.evaluate(()=>{const summary=document.querySelector('.opponent-team-summary').getBoundingClientRect();return [...document.querySelectorAll('#friendshipBarContainer,#statusBars')].filter(e=>e.getClientRects().length).some(e=>{const box=e.getBoundingClientRect();return box.left<summary.right&&box.right>summary.left&&box.top<summary.bottom&&box.bottom>summary.top;});});
  assert.equal(overlapsHud,false,'Room gauges must not hide the team summary');
  assert.ok(before.area.x>=0&&before.area.right<=viewport.width+1&&before.area.y>=0&&before.area.bottom<=viewport.height+1);
  assert.ok(before.rabbit.width>40&&before.rabbit.height>40&&before.rabbit.x>=0&&before.rabbit.bottom<=viewport.height);
  assert.ok(before.rabbit.right<=before.roster.x+1||before.rabbit.bottom<=before.roster.y+1,'Rabbit has its own area left of, or above, the cards');
  for(const card of before.cards)assert.ok(card.x>=before.roster.x-1&&card.right<=before.roster.right+1,'No horizontal card overflow');
  await page.locator('.opponent-roster').evaluate(el=>el.scrollTop=el.scrollHeight);
  const after=await measure();assert.equal(after.rabbit.y,before.rabbit.y);assert.equal(after.hint.y,before.hint.y);
  await page.locator('.boss-card').last().click();assert.ok(await page.evaluate(()=>window.layoutSelectedBoss));
  await page.locator('.opponent-roster').evaluate(el=>el.scrollTop=0);
  await page.screenshot({path:`${proof}/opponents-${viewport.width}x${viewport.height}.png`});
  assert.equal(await page.evaluate(()=>localStorage.getItem('lapinous_autosave')),saved);
  await page.addScriptTag({path:path.resolve('assets/js/exploration.js')});
  await page.evaluate(({content,shop})=>{
   const owned=Object.keys(content.species).slice(0,15),now=Date.now();
   const game={species:'azur',ownedSpecies:owned,progress:Object.fromEntries(owned.map(id=>[id,{currentLevel:25,energy:90}])),inventory:{},eggs:7,exploration:{trips:{}}};
   for(const id of owned.slice(2))game.exploration.trips[id]={rabbit:id,zone:content.exploration.zones[0].id,startedAt:now,endsAt:now+3600000,claimed:false};
   window.LapinousExploration.open({host:document.body,game,config:content.exploration,items:shop.items,species:content.species,save:()=>{throw Error('Layout must not save');},toast:()=>{},refresh:()=>{}});
  },{content,shop});
  // Le guide change volontairement de pose toutes les quatre secondes ;
  // ne pas attendre decode() sur une ancienne source remplacée entre-temps.
  await page.waitForFunction(()=>{const img=document.querySelector('.exploration-walker img');return img?.complete&&img.naturalWidth>0;},{},{timeout:30000});
  const guide=page.locator('.exploration-guide'),scroll=page.locator('.exploration-layout>section');
  const first=await guide.boundingBox();await scroll.evaluate(el=>el.scrollTop=el.scrollHeight);
  const last=await guide.boundingBox();assert.equal(last.y,first.y);assert.equal(last.height,first.height);
  assert.ok(last.y>=0&&last.y+last.height<=viewport.height);
  const noOverflow=await page.locator('.exploration-dialog').evaluate(el=>({dialog:el.scrollWidth<=el.clientWidth+1,content:el.querySelector('.exploration-layout>section').scrollWidth<=el.querySelector('.exploration-layout>section').clientWidth+1,scrolls:el.querySelector('.exploration-layout>section').scrollHeight>el.querySelector('.exploration-layout>section').clientHeight}));
  if(!noOverflow.dialog||!noOverflow.content||!noOverflow.scrolls){await page.screenshot({path:`${proof}/failure-${viewport.width}x${viewport.height}.png`});console.log(JSON.stringify({viewport,noOverflow,layout:await page.locator('.exploration-layout').evaluate(e=>({box:e.getBoundingClientRect().toJSON(),style:getComputedStyle(e).gridTemplateRows,dialog:e.parentElement.getBoundingClientRect().toJSON(),section:e.lastElementChild.getBoundingClientRect().toJSON(),sh:e.lastElementChild.scrollHeight,ch:e.lastElementChild.clientHeight}))}));}
  assert.equal(noOverflow.dialog,true);assert.equal(noOverflow.content,true);assert.equal(noOverflow.scrolls,true);
  await page.screenshot({path:`${proof}/exploration-scrolled-${viewport.width}x${viewport.height}.png`});
  await scroll.evaluate(el=>el.scrollTop=0);
  await page.screenshot({path:`${proof}/exploration-${viewport.width}x${viewport.height}.png`});
  await page.locator('.exploration-dialog header button').click();
  assert.equal(await page.evaluate(()=>localStorage.getItem('lapinous_autosave')),saved);
  results.push({viewport,noHorizontalOverflow:true,rabbitSeparateAndVisible:true,rabbitStaysWhileOpponentsScroll:true,lastOpponentSelectable:true,explorationGuideStaysVisible:true,saveUnchanged:true});
  await context.close();
 }
 fs.mkdirSync('docs/validation',{recursive:true});fs.writeFileSync('docs/validation/adventure-layout-browser.json',JSON.stringify({checkedAt:new Date().toISOString(),mode:'real styles and renderers, isolated synthetic data',results},null,2));console.log(JSON.stringify(results,null,2));
}finally{await browser.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
