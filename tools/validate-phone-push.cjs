/* Browser qualification with a simulated provider: sends no real notification.
   Uses isolated profiles and synthetic save bytes, never the owner's browser. */
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const assert=require('node:assert/strict');
const {chromium}=require(path.resolve('.cloudinary-local/mobile-check/node_modules/playwright'));
const config=JSON.parse(fs.readFileSync('notifications-config.json','utf8'));
const server=http.createServer((req,res)=>{
  const file=({'/warrenfall/notifications-config.json':'notifications-config.json','/warrenfall/core.js':'assets/js/important-notifications.js','/warrenfall/push.js':'assets/js/phone-push.js'})[req.url];
  if(file){res.setHeader('Content-Type',file.endsWith('.json')?'application/json':'application/javascript');res.end(fs.readFileSync(file));return;}
  res.setHeader('Content-Type','text/html');res.end('<!doctype html><meta charset="utf-8"><div id="resourceWallet"></div><script src="core.js"></script><script>window.LapinousNotifications.init({game:()=>({}),species:()=>({}),periods:()=>[]})</script><script src="push.js"></script>');
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({channel:'chrome',headless:true});const results=[];
  try{
    for(const viewport of [{width:915,height:412},{width:1280,height:800}]){
      const context=await browser.newContext({viewport,serviceWorkers:'block'});
      await context.route('**/notifications-config.json',route=>route.fulfill({json:{...config,origin:`http://127.0.0.1:${server.address().port}`}}));
      // Production requires HTTPS. Test that the production origin is rejected locally.
      const page=await context.newPage();
      await page.addInitScript(()=>{
        localStorage.setItem('lapinous','{"carrots":312,"ownedSpecies":["azur"],"legacy":true}');
        window.__before=localStorage.getItem('lapinous');
      });
      await page.goto(`http://127.0.0.1:${server.address().port}/warrenfall/`);
      await page.getByRole('button',{name:'Notifications importantes',exact:true}).click();
      assert.equal(await page.getByRole('button',{name:'Activer sur ce téléphone'}).isDisabled(),true);
      assert.match(await page.locator('[data-notification-status]').textContent(),/pas encore connectées/);
      const unchanged=await page.evaluate(()=>localStorage.getItem('lapinous')===window.__before);
      assert.ok(unchanged);
      results.push({viewport,unconfiguredOriginBlocked:true,saveUnchanged:unchanged});
      await context.close();
      const live=await browser.newContext({viewport,serviceWorkers:'block'});
      const errors=[];
      await live.route(`${config.origin}/warrenfall/**`,async route=>{
        const name=new URL(route.request().url()).pathname.split('/').pop();
        const file=({'notifications-config.json':'notifications-config.json','core.js':'assets/js/important-notifications.js','push.js':'assets/js/phone-push.js'})[name];
        await route.fulfill({contentType:file?(file.endsWith('.json')?'application/json':'application/javascript'):'text/html',body:file?fs.readFileSync(file):'<!doctype html><meta charset="utf-8"><div id="resourceWallet"></div><script src="core.js"></script><script>window.LapinousNotifications.init({game:()=>({}),species:()=>({}),periods:()=>[]})</script><script src="push.js"></script>'});
      });
      await live.route('https://cdn.onesignal.com/**',route=>route.fulfill({contentType:'application/javascript',body:`window.__sdkLoads++; const sub={id:'synthetic-device',optedIn:false,optIn:async()=>{sub.optedIn=true},optOut:async()=>{sub.optedIn=false},addEventListener(){},removeEventListener(){}};window.__sub=sub;for(const cb of window.OneSignalDeferred.splice(0))cb({init:async options=>{window.__init=options},User:{PushSubscription:sub}});`}));
      await live.addInitScript(()=>{
        window.__sdkLoads=0;window.__permissionCalls=0;
        Object.defineProperty(window,'Notification',{value:{permission:'default',requestPermission(){window.__permissionCalls++;this.permission='granted';return Promise.resolve('granted');}}});
        localStorage.setItem('lapinous','{"carrots":312,"legacy":true}');window.__before=localStorage.getItem('lapinous');
      });
      const connected=await live.newPage();connected.on('pageerror',error=>errors.push(error.message));
      await connected.goto(`${config.origin}/warrenfall/`);
      await connected.getByRole('button',{name:'Notifications importantes',exact:true}).click();
      const activate=connected.getByRole('button',{name:'Activer sur ce téléphone'});
      await activate.waitFor();await connected.waitForFunction(()=>!document.querySelector('[data-notification-enable]').disabled);
      assert.equal(await connected.evaluate(()=>window.__sdkLoads),0);
      await activate.click();
      await connected.waitForFunction(()=>document.querySelector('[data-notification-status]').textContent.includes('encore en préparation'));
      assert.equal(await connected.evaluate(()=>window.__permissionCalls),1);
      assert.equal(await connected.evaluate(()=>window.__sdkLoads),1);
      assert.equal(await connected.evaluate(()=>window.__init.serviceWorkerParam.scope),config.serviceWorkerScope);
      await connected.getByRole('button',{name:'Désactiver',exact:true}).click();
      await connected.waitForFunction(()=>JSON.parse(localStorage.getItem('warrenfall_notification_preferences_v1')).enabled===false);
      assert.equal(await connected.evaluate(()=>window.__sub.optedIn),false);
      assert.equal(await connected.evaluate(()=>localStorage.getItem('lapinous')===window.__before),true);
      assert.deepEqual(errors,[]);
      results.push({viewport,provider:'simulated',voluntaryOptIn:true,optOutConfirmed:true,pwaScopePreserved:true,saveUnchanged:true});
      await live.close();
    }
    console.log(JSON.stringify({mode:'isolated browser, no real provider or push',results},null,2));
  }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
