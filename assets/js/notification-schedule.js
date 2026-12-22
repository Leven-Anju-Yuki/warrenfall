/* Client de la file serveur. Ne reçoit que les échéances et identifiants de
   voyages : aucune monnaie, aucun inventaire, aucune sauvegarde complète. */
(() => {
  const KEY='warrenfall_notification_device_v1';
  function create(url,subscription){
    const base=new URL(url);
    if(base.username||base.password||base.search||base.hash||
       (base.protocol!=='https:'&&!(base.protocol==='http:'&&['localhost','127.0.0.1'].includes(base.hostname)&&['localhost','127.0.0.1'].includes(location.hostname))))throw Error('Adresse de notifications incorrecte');
    let registered='';
    function identity(){
      const saved=localStorage.getItem(KEY);
      if(saved){const value=JSON.parse(saved);if(!/^[a-f0-9]{64}$/.test(value.token)||!Number.isSafeInteger(value.revision))throw Error('Identité de notifications invalide');return value;}
      const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
      const value={token,revision:0};localStorage.setItem(KEY,JSON.stringify(value));return value;
    }
    async function request(path,method,body,device){
      const response=await fetch(new URL(path,base.href.endsWith('/')?base.href:base.href+'/'),{
        method,credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(15000),
        headers:{'Content-Type':'application/json','Authorization':'Bearer '+device.token},body:JSON.stringify(body)});
      if(!response.ok)throw Error('Service de notifications indisponible ('+response.status+'). Réessaie avec Internet.');
      return response.json();
    }
    async function locked(action){
      if(!navigator.locks?.request)throw Error('Ce navigateur ne permet pas encore la planification sécurisée.');
      return navigator.locks.request(KEY,action);
    }
    async function replaceSchedule(jobs){return locked(async()=>{
      const device=identity(),info=await subscription();
      if(registered!==info.subscriptionId){await request('v1/installations','POST',info,device);registered=info.subscriptionId;}
      device.revision=Math.max(Date.now()*1000,device.revision+1);
      localStorage.setItem(KEY,JSON.stringify(device));
      const compact=jobs.map(({id,type,dueAt,expiresAt,members})=>({id,type,dueAt,expiresAt,...(members?{members}:{} )}));
      const response=await request('v1/schedule','PUT',{revision:device.revision,jobs:compact},device);
      if(response.applied!==true){
        if(Number.isSafeInteger(response.revision)){device.revision=Math.max(device.revision,response.revision);localStorage.setItem(KEY,JSON.stringify(device));}
        throw Error('Le programme a changé sur un autre onglet. Une nouvelle synchronisation est nécessaire.');
      }
    });}
    async function disable(){return locked(async()=>{
      // Aucun besoin de recharger le SDK pour annuler une file déjà connue.
      if(!localStorage.getItem(KEY))return;
      const result=await request('v1/disable','POST',{},identity());
      if(result.disabled!==true)throw Error('Désactivation distante non confirmée.');
      registered='';
    });}
    return {replaceSchedule,disable};
  }
  window.WarrenfallNotificationSchedule={create};
})();
