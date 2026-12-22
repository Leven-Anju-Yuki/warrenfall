/* Notifications importantes : opt-in séparé des sauvegardes du joueur.
   L'envoi jeu fermé sera confié à un transport distant connecté explicitement.
   Aucun timer local n'est présenté comme une notification garantie jeu fermé. */
(() => {
  const KEY='warrenfall_notification_preferences_v1';
  const defaults={enabled:false,events:true,explorations:true};
  let api,transport,busy=false,lastPlan='',sending=null,dirty=false,syncError='',refresh=()=>{};
  const clean=value=>String(value??'').trim().slice(0,70);
  function preferences(){try{const stored=JSON.parse(localStorage.getItem(KEY)||'{}');return Object.fromEntries(Object.entries(defaults).map(([key,value])=>[key,typeof stored?.[key]==='boolean'?stored[key]:value]));}catch{return {...defaults};}}
  function write(value){localStorage.setItem(KEY,JSON.stringify({enabled:value.enabled===true,events:value.events===true,explorations:value.explorations===true}));}
  // Seules ces deux catégories produisent des alertes : jamais les autosaves,
  // achats ordinaires, clics, besoins faibles ou gains de mini-jeux.
  function plan(game,species,periods,options,now=Date.now()){
    const jobs=[];
    if(options.events)for(const period of periods||[]){
      if(!period||!['halloween','noel','paques','nouvel_an_chinois'].includes(period.event)||!Number.isSafeInteger(period.year)||!Number.isFinite(period.startsAt)||period.startsAt<now-86400000||period.startsAt>now+370*86400000)continue;
      jobs.push({id:`event:${period.event}:${period.year}`,type:'event_start',dueAt:period.startsAt,expiresAt:period.startsAt+86400000,title:`${clean(period.label)} commence !`,body:'Une nouvelle période débute à Warrenfall. Les compagnons de saison t’attendent au terrier.',target:'events'});
    }
    if(options.explorations){
      const groups=new Map();
      for(const trip of Object.values(game?.exploration?.trips||{})){
        if(!trip||trip.claimed||!game.ownedSpecies?.includes(trip.rabbit)||typeof trip.id!=='string'||!Number.isFinite(trip.endsAt)||trip.endsAt<now-6*3600000||trip.endsAt>now+31*86400000)continue;
        const minute=Math.ceil(trip.endsAt/60000),group=groups.get(minute)||[];
        group.push({id:trip.id,name:clean(game.speciesNames?.[trip.rabbit]||species?.[trip.rabbit]?.name||'Ton compagnon')});groups.set(minute,group);
      }
      for(const [minute,members] of groups){
        const names=members.slice(0,3).map(member=>window.LapinousNames?.display(member.name)||member.name);
        jobs.push({id:`exploration:${minute}`,type:'exploration_return',dueAt:minute*60000,expiresAt:minute*60000+6*3600000,members:members.map(member=>member.id).sort(),title:members.length===1?`${names[0]} est de retour !`:`${members.length} compagnons sont de retour !`,body:`${members.length===1?'Ses':'Leurs'} trouvailles t’attendent dans le Jardin → Explorer.`,target:'explorations'});
      }
    }
    return jobs.sort((a,b)=>a.dueAt-b.dueAt||a.id.localeCompare(b.id));
  }
  function connected(){return transport?.ready===true;}
  function sync(){
    dirty=true;
    if(sending)return sending;
    // Une modification pendant une requête impose un nouveau calcul après celle-ci.
    // Les erreurs restent visibles ; elles ne remontent jamais dans la sauvegarde.
    sending=(async()=>{
      while(dirty){
        dirty=false;const options=preferences();
        if(!options.enabled||!connected()||transport.scheduleReady===false||!api)break;
        try{
          const jobs=plan(api.game(),api.species(),api.periods(),options),signature=JSON.stringify(jobs);
          if(signature!==lastPlan){await transport.replaceSchedule(jobs);lastPlan=signature;}
          syncError='';
        }catch{syncError='La planification des notifications a échoué. Une nouvelle tentative sera faite avec Internet.';break;}
      }
    })().finally(()=>{sending=null;refresh();});
    return sending;
  }
  function init(access){
    api=access;
    const anchor=document.getElementById('resourceWallet');if(!anchor)return;
    const button=document.createElement('button');button.type='button';button.className='notification-settings-button';button.textContent='🔔';button.setAttribute('aria-label','Notifications importantes');anchor.append(button);
    const dialog=document.createElement('dialog');dialog.className='notification-settings';dialog.setAttribute('aria-labelledby','notificationSettingsTitle');
    dialog.innerHTML='<header><h2 id="notificationSettingsTitle">Les nouvelles du terrier</h2><button type="button" data-notification-close aria-label="Fermer">×</button></header><p>Seulement les nouvelles importantes, avec ton accord.</p><label><input type="checkbox" data-notification-events> Début des périodes et événements</label><label><input type="checkbox" data-notification-explorations> Retour des compagnons et de leurs trouvailles</label><p class="notification-exclusions">Aucune notification pour les autosauvegardes, les clics ou les achats ordinaires.</p><p data-notification-status role="status"></p><footer><button type="button" data-notification-enable>Activer sur ce téléphone</button><button type="button" data-notification-disable>Désactiver</button></footer>';
    document.body.append(dialog);
    const events=dialog.querySelector('[data-notification-events]'),explorations=dialog.querySelector('[data-notification-explorations]'),status=dialog.querySelector('[data-notification-status]'),enable=dialog.querySelector('[data-notification-enable]'),disable=dialog.querySelector('[data-notification-disable]');
    function render(){const p=preferences();events.checked=p.events;explorations.checked=p.explorations;enable.disabled=busy||!connected();disable.disabled=busy||!p.enabled;status.textContent=!connected()?'En préparation : les notifications quand le jeu est fermé ne sont pas encore connectées.':syncError|| (p.enabled?(transport.scheduleReady===false?'Cet appareil est abonné aux annonces du jeu. Les alertes automatiques de périodes et de retours sont encore en préparation.':'Notifications importantes activées sur cet appareil.'):'Les notifications sont désactivées. Tu choisis si tu veux les recevoir.');}
    refresh=render;
    button.onclick=()=>{render();dialog.showModal();};
    dialog.querySelector('[data-notification-close]').onclick=()=>dialog.close();
    async function change(){try{const p=preferences();write({...p,events:events.checked,explorations:explorations.checked});lastPlan='';await sync();}catch{status.textContent='Ces réglages n’ont pas pu être enregistrés sur cet appareil.';}}
    events.onchange=change;explorations.onchange=change;
    enable.onclick=async()=>{
      if(busy||!connected())return;busy=true;render();
      try{
        // Le transport demande l'autorisation uniquement à la suite de ce clic.
        if(await transport.enable()!==true)throw Error('Autorisation non accordée : aucune notification ne sera envoyée.');
        write({...preferences(),enabled:true});lastPlan='';await sync();
      }catch(error){status.textContent=error.message;busy=false;enable.disabled=!connected();return;}
      busy=false;render();
    };
    disable.onclick=async()=>{
      if(busy)return;busy=true;render();
      try{await sending;await transport?.disable();write({...preferences(),enabled:false});lastPlan='';syncError='';}
      catch{status.textContent='La désactivation n’a pas pu être confirmée. Réessaie avec Internet.';busy=false;disable.disabled=false;return;}
      busy=false;render();
    };
    sync();
  }
  window.addEventListener?.('online',()=>{sync();});
  window.LapinousNotifications={init,plan,sync,preferences,configureTransport(value){if(value?.ready!==true||!['enable','disable','replaceSchedule'].every(key=>typeof value[key]==='function'))throw Error('Service de notifications incomplet');transport=value;lastPlan='';refresh();sync();}};
})();
