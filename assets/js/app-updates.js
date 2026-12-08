/* Mise à jour volontaire : ne jamais recharger une partie non enregistrée. */
(() => {
  if(!('serviceWorker' in navigator))return;
  // En développement local, appliquer automatiquement les nouvelles versions.
  // Le site publié conserve sa confirmation et la même protection des parties.
  const localDevelopment=['localhost','127.0.0.1','::1','[::1]'].includes(String(location.hostname||'').toLowerCase());
  let registration,applying=false,lastCheck=0,reloaded=false,localFiles;
  const reloadOnce=()=>{if(!reloaded){reloaded=true;location.reload();}};
  const notice=document.createElement('button');notice.type='button';notice.id='gameUpdateNotice';notice.hidden=true;
  notice.textContent='✨ Az a du nouveau !';notice.setAttribute('aria-label','Une mise à jour de Warrenfall est prête');
  const panel=document.createElement('dialog');panel.className='game-update-dialog';panel.setAttribute('aria-labelledby','gameUpdateTitle');
  panel.innerHTML='<img class="game-update-art" src="./assets/img/Ouverture_du_jeu/mise_a_jour/az_travaux.png" alt="Az bricole dans le terrier, parmi les lanternes et les fleurs violettes"><header><small>Warrenfall</small><h2 id="gameUpdateTitle">Az embellit le terrier !</h2></header><footer><p>Une nouvelle version du jeu est prête.</p><p class="update-status" role="status">Ta partie sera enregistrée avant de recharger le jeu.</p><div><button type="button" data-apply-update>Enregistrer et mettre à jour</button><button type="button" data-later-update>Plus tard</button></div></footer>';
  document.body.append(notice,panel);
  notice.onclick=()=>{if(!panel.open)panel.showModal();};
  panel.querySelector('[data-later-update]').onclick=()=>panel.close();
  const apply=panel.querySelector('[data-apply-update]'),status=panel.querySelector('.update-status');
  apply.onclick=()=>{
    if(applying)return;
    if(!registration?.waiting){status.textContent='Cette version est déjà active. Tu peux fermer ce message.';return;}
    const playing=document.body.classList.contains('game-running');
    let saved=!playing;
    try{if(playing)saved=typeof window.LapinousPrepareUpdate==='function'&&window.LapinousPrepareUpdate()===true;}catch{saved=false;}
    if(!saved){
      status.textContent='La sauvegarde n’est pas confirmée. La mise à jour attend : conserve ta partie et exporte une copie avant de fermer.';return;
    }
    applying=true;apply.disabled=true;status.textContent='Partie enregistrée. Az termine les travaux…';
    registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});
  };
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying)reloadOnce();});
  const ready=()=>{
    if(!registration?.waiting||applying)return;
    if(localDevelopment){
      apply.onclick();
      // Si la sauvegarde échoue, permettre de lire l'explication et réessayer.
      notice.hidden=applying;
      if(!applying)notice.textContent='⚠️ Mise à jour en attente de sauvegarde';
    }else notice.hidden=false;
  };
  const watch=reg=>{
    if(!reg)return;
    registration=reg;ready();
    const follow=()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)Promise.resolve().then(ready);});};
    // L'installation peut avoir commencé avant que cet écran soit chargé.
    follow();reg.addEventListener('updatefound',follow);
  };
  // HEAD évite de télécharger les médias ; seules les ressources du code et
  // les catalogues publics sont surveillés, jamais les sauvegardes ni .env.
  async function refreshLocalFiles(){
    if(typeof fetch!=='function'||!document.querySelectorAll||!location.href)return false;
    const urls=new Set(['index.html','lapinous-content.json','lapinous-shop.json','lapinous-puzzles.json','lapinous-quiz.json'].map(path=>new URL(path,location.href).href));
    document.querySelectorAll('script[src],link[rel="stylesheet"]').forEach(node=>{
      const url=new URL(node.src||node.href,location.href);
      if(url.origin===location.origin)urls.add(url.href);
    });
    const next=new Map(await Promise.all([...urls].map(async url=>{
      try{
        const response=await fetch(url,{method:'HEAD',cache:'no-store'});
        const modified=response.headers.get('etag')||response.headers.get('last-modified');
        return [url,response.ok&&modified?modified+'|'+(response.headers.get('content-length')||''):null];
      }catch{return [url,null];}
    })));
    if(localFiles&&[...next].some(([url,value])=>value&&localFiles.get(url)&&localFiles.get(url)!==value)){
      const playing=document.body.classList.contains('game-running');
      let saved=!playing;
      try{if(playing)saved=typeof window.LapinousPrepareUpdate==='function'&&window.LapinousPrepareUpdate()===true;}catch{saved=false;}
      if(!saved){notice.hidden=false;notice.textContent='⚠️ Mise à jour en attente de sauvegarde';status.textContent='La sauvegarde n’est pas confirmée. Tes changements attendent avant de recharger.';return false;}
      applying=true;reloadOnce();return true;
    }
    // Garder les anciennes empreintes lors d'une indisponibilité temporaire.
    if(!localFiles)localFiles=next;
    else for(const [url,value] of next)if(value)localFiles.set(url,value);
    return false;
  }
  async function check(){
    if(applying||navigator.onLine===false||Date.now()-lastCheck<(localDevelopment?4000:60000))return;
    lastCheck=Date.now();
    try{if(localDevelopment&&await refreshLocalFiles())return;if(!registration)watch(await navigator.serviceWorker.getRegistration());await registration?.update();ready();}catch{/* Hors ligne : la partie continue. */}
  }
  navigator.serviceWorker.ready.then(watch).catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});
  addEventListener('online',check);addEventListener('load',check);
  if(localDevelopment)setInterval(()=>{if(!document.hidden)return check();},5000);
})();
