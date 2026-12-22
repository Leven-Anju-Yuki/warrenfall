/* OneSignal : connexion volontaire, sans lecture des données de partie.
   Le worker dédié conserve la portée du worker PWA et son mode hors ligne.
   Le service de planification distant n'est pas encore déployé : ne pas
   présenter un abonnement aux annonces comme un retour d'expédition programmé. */
(() => {
  const SDK='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
  let config,loading,sdk,operation=Promise.resolve(),schedule;
  const bounded=(promise,ms,message)=>new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error(message)),ms);
    Promise.resolve(promise).then(value=>{clearTimeout(timer);resolve(value);},error=>{clearTimeout(timer);reject(error);});
  });
  function loadSDK(){
    if(loading)return loading;
    loading=new Promise((resolve,reject)=>{
      window.OneSignalDeferred=window.OneSignalDeferred||[];
      const initialize=async instance=>{
        try{
          await instance.init({appId:config.appId,safari_web_id:config.safariWebId,
            serviceWorkerPath:config.serviceWorkerPath,serviceWorkerParam:{scope:config.serviceWorkerScope},
            notifyButton:{enable:false},welcomeNotification:{disable:true},autoResubscribe:false,
            promptOptions:{slidedown:{prompts:[]}},notificationClickHandlerMatch:'origin',notificationClickHandlerAction:'focus'});
          await instance.Notifications?.setDefaultUrl(config.gameUrl);
          if(typeof instance.User.setLanguage==='function')await instance.User.setLanguage(window.WarrenfallI18n?.language||'fr');
          sdk=instance;resolve(instance);
        }catch(error){reject(error);}
      };
      window.OneSignalDeferred.push(initialize);
      const script=document.createElement('script');script.src=SDK;script.async=true;
      script.onerror=()=>{
        const index=window.OneSignalDeferred.indexOf?.(initialize)??-1;
        if(index>=0)window.OneSignalDeferred.splice(index,1);
        loading=null;script.remove();reject(Error('OneSignal est indisponible. Réessaie avec Internet.'));
      };
      document.head.append(script);
    });
    // Un chargement tardif peut encore aboutir, sans lancer un deuxième init.
    return loading;
  }
  function serialize(action){const next=operation.then(action,action);operation=next.catch(()=>{});return next;}
  async function enable(){
    // Appel natif immédiatement pendant le geste utilisateur, avant tout await.
    if(Notification.permission==='denied')throw Error('Les notifications sont bloquées dans les réglages de ce navigateur.');
    const permission=Notification.permission==='granted'?Promise.resolve('granted'):Notification.requestPermission();
    return serialize(async()=>{
      if(await permission!=='granted')return false;
      const instance=await bounded(loadSDK(),20000,'OneSignal ne répond pas. Réessaie avec Internet.');
      await bounded(instance.User.PushSubscription.optIn(),15000,'L’abonnement n’a pas pu être confirmé. Réessaie.');
      await bounded(new Promise(resolve=>{
        const subscription=instance.User.PushSubscription;
        if(subscription.id&&subscription.optedIn){resolve();return;}
        const changed=()=>{if(subscription.id&&subscription.optedIn){subscription.removeEventListener('change',changed);resolve();}};
        subscription.addEventListener('change',changed);
        // Supprimer aussi le listener si la confirmation n'arrive jamais.
        setTimeout(()=>subscription.removeEventListener('change',changed),15000);
        changed();
      }),15000,'L’abonnement n’a pas pu être confirmé. Réessaie.');
      return true;
    });
  }
  function disable(){return serialize(async()=>{
    await schedule?.disable();
    const instance=sdk||await bounded(loadSDK(),20000,'Désactivation non confirmée : réessaie avec Internet.');
    await bounded(instance.User.PushSubscription.optOut(),15000,'Désactivation non confirmée : réessaie avec Internet.');
    if(instance.User.PushSubscription.optedIn)throw Error('Désactivation non confirmée : réessaie avec Internet.');
  });}
  async function start(){
    if(config)return;
    if(!window.isSecureContext||!('Notification' in window)||!('serviceWorker' in navigator)||!('PushManager' in window))return;
    try{
      const response=await fetch(new URL('notifications-config.json',document.baseURI),{cache:'no-store',signal:AbortSignal.timeout(10000)});
      if(!response.ok)return;const value=await response.json();
      if(value.enabled!==true||value.origin!==location.origin||!/^https:\/\//.test(value.origin)||! /^[\da-f-]{36}$/i.test(value.appId))return;
      // Interdire par construction l'enregistrement sur la portée du jeu.
      const base=new URL('./',document.baseURI),scope=new URL('push/onesignal/',base);
      if(value.serviceWorkerScope!==scope.pathname||value.serviceWorkerPath!==`${scope.pathname.slice(1)}OneSignalSDKWorker.js`)return;
      config=value;
      if(value.schedulerUrl&&window.WarrenfallNotificationSchedule)schedule=window.WarrenfallNotificationSchedule.create(value.schedulerUrl,async()=>{
        const instance=sdk||await bounded(loadSDK(),20000,'Service de notifications indisponible.');
        const sub=instance.User.PushSubscription;
        if(!sub.id||!sub.token||!instance.User.onesignalId)throw Error('Abonnement de notifications non confirmé.');
        return {subscriptionId:sub.id,userId:instance.User.onesignalId,pushToken:sub.token};
      });
      window.LapinousNotifications.configureTransport({ready:true,scheduleReady:!!schedule,enable,disable,
        replaceSchedule:schedule?.replaceSchedule||async function(){throw Error('Planification distante non connectée');}});
      // Un abonnement existant se rétablit sans nouvelle demande de permission.
      if(window.LapinousNotifications.preferences().enabled&&Notification.permission==='granted')loadSDK().catch(()=>{});
    }catch{/* Le jeu reste utilisable si le service ou Internet est indisponible. */}
  }
  window.addEventListener?.('warrenfall:language',()=>{
    if(typeof sdk?.User.setLanguage==='function')Promise.resolve(sdk.User.setLanguage(window.WarrenfallI18n?.language||'fr')).catch(()=>{});
  });
  window.addEventListener?.('online',()=>{start();});
  start();
})();
