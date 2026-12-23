/* Accueil des fêtes et dates consultables. Aucun accès aux données de partie.
   L'unique préférence écrite est la liste des accueils déjà affichés. */
(() => {
  const KEY='warrenfall_season_welcome_v1',icons={noel:'🎄',halloween:'🎃',paques:'🐣',nouvel_an_chinois:'🏮'};
  // Chaque fête possède son accueil ; aucune date ni récompense n'est copiée ici.
  const themes={
    noel:{art:'noel/accueil-cadeaux-v5.webp',title:'welcomeNoel',description:'descriptionNoel'},
    halloween:{art:'halloween/accueil-v3.webp',title:'welcomeHalloween',description:'descriptionHalloween'},
    paques:{art:'paques/accueil-v3.webp',title:'welcomePaques',description:'descriptionPaques'},
    nouvel_an_chinois:{art:'nouvel-an-chinois/accueil-v3.webp',title:'welcomeLunar',description:'descriptionLunar'}
  };
  const dictionaries=new Map();let access,button,dialog,copy,locale='fr',sequence=0;
  const seen=new Set();
  try{const values=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(values))for(const value of values)if(typeof value==='string')seen.add(value);}catch{}
  function periods(date,api){
    if(api.testing?.())return [];
    const active=api.active(),windows=api.windows(),results=[];
    for(const event of active){
      for(const year of [date.getFullYear()-1,date.getFullYear(),date.getFullYear()+1]){
        const width=Number(windows[event]);if(!Number.isFinite(width)||width<0||width>366)continue;
        const anchor={noel:new Date(year,11,25),halloween:new Date(year,9,31),paques:api.easter(year),nouvel_an_chinois:api.lunar(year)}[event];
        if(!anchor)continue;
        const range=event==='noel'?window.WarrenfallSeasons.christmasRange(year,width):{start:new Date(year,anchor.getMonth(),anchor.getDate()-width),end:new Date(year,anchor.getMonth(),anchor.getDate()+width+1)};
        if(date<range.start||date>=range.end)continue;
        const end=new Date(range.end.getFullYear(),range.end.getMonth(),range.end.getDate()-1);
        const day=value=>Date.UTC(value.getFullYear(),value.getMonth(),value.getDate())/86400000;
        results.push({event,year,id:`${event}:${year}`,start:range.start,end,remaining:Math.max(0,day(end)-day(date))});break;
      }
    }
    return results;
  }
  const tr=(key,values={})=>Object.entries(values).reduce((text,[name,value])=>text.replaceAll('{'+name+'}',String(value)),copy?.[key]||key);
  const dateText=date=>new Intl.DateTimeFormat(locale,{day:'numeric',month:'long',year:'numeric'}).format(date);
  async function language(){
    const requested=['fr','en','es','de','ja'].includes(window.WarrenfallI18n?.language)?window.WarrenfallI18n.language:'fr';
    const ticket=++sequence;
    try{
      if(!dictionaries.has(requested))dictionaries.set(requested,fetch(new URL(`assets/i18n/seasons-${requested}.json`,document.baseURI)).then(response=>{if(!response.ok)throw Error();return response.json();}));
      const value=await dictionaries.get(requested);if(ticket!==sequence)return;
      copy=value;locale=requested;refresh();if(dialog.open)render(periods(new Date(),access));
    }catch{dictionaries.delete(requested);}
  }
  function render(events){
    const theme=themes[events[0]?.event];
    dialog.classList.toggle('has-season-art',!!theme);
    const art=dialog.querySelector('.season-welcome-art');art.hidden=!theme;
    // Charger l'illustration uniquement lorsque cette fête est effectivement ouverte.
    const image=art.querySelector('img');
    const source=theme?'./assets/img/evenements/'+theme.art:'';
    if(source&&image.getAttribute('src')!==source){delete image.dataset.failed;image.src=source;}
    if(image.dataset.failed==='true'){art.hidden=true;dialog.classList.remove('has-season-art');}
    dialog.querySelector('h2').textContent=tr(theme?.title||'welcome');
    dialog.querySelector('.season-welcome-description').textContent=tr(theme?.description||'description');
    const list=dialog.querySelector('.season-welcome-dates');list.replaceChildren();
    for(const period of events){
      const card=document.createElement('section'),name=document.createElement('h3'),dates=document.createElement('p'),remaining=document.createElement('strong');
      name.textContent=`${icons[period.event]} ${tr(period.event)}`;
      dates.textContent=tr('dates',{start:dateText(period.start),end:dateText(period.end)});
      remaining.textContent=period.remaining===0?tr('lastDay'):tr(period.remaining===1?'remainingOne':'remaining',{n:period.remaining});
      card.append(name,dates,remaining);list.append(card);
      if(period.event==='noel'&&period.year===2026){const beta=document.createElement('p');beta.className='season-beta-note';beta.textContent=tr('beta');card.append(beta);}
    }
    dialog.querySelector('.season-welcome-close').setAttribute('aria-label',tr('close'));
    dialog.querySelector('.season-welcome-continue').textContent=tr('continue');
  }
  function open(automatic=false){
    const events=periods(new Date(),access);if(!events.length||!copy||dialog.open)return;
    if(document.hidden||!document.body.classList.contains('game-running')||!document.getElementById('startupScreen')?.hidden||document.body.classList.contains('battle-scene')||document.querySelector('.modal.show,dialog[open]'))return;
    render(events);dialog.showModal();
    events.forEach(period=>seen.add(period.id));try{localStorage.setItem(KEY,JSON.stringify([...seen]));}catch{}
  }
  function refresh(){
    if(!access||!button)return;
    const events=periods(new Date(),access);button.hidden=!events.length;
    if(!events.length){if(dialog.open)dialog.close();return;}
    const period=events[0],end=new Intl.DateTimeFormat(locale,{day:'numeric',month:'short'}).format(period.end);
    button.textContent=`${icons[period.event]} ${copy?tr('until',{date:end}):end}`;
    button.setAttribute('aria-label',copy?`${tr('details')} : ${tr(period.event)}, ${tr('dates',{start:dateText(period.start),end:dateText(period.end)})}`:`${icons[period.event]} ${dateText(period.start)} – ${dateText(period.end)}`);
    button.title=button.getAttribute('aria-label');
    if(copy&&events.some(period=>!seen.has(period.id)))open(true);
  }
  function init(api){
    if(access)return;access=api;
    const wallet=document.getElementById('resourceWallet');if(!wallet)return;
    button=document.createElement('button');button.type='button';button.className='season-event-button';button.setAttribute('aria-haspopup','dialog');button.onclick=()=>open();wallet.append(button);
    dialog=document.createElement('dialog');dialog.className='season-welcome';dialog.setAttribute('aria-labelledby','seasonWelcomeTitle');
    dialog.innerHTML='<div class="season-welcome-art" hidden><img alt="" decoding="async"></div><div class="season-welcome-content"><button type="button" class="season-welcome-close">×</button><h2 id="seasonWelcomeTitle"></h2><p class="season-welcome-description"></p><div class="season-welcome-dates"></div><button type="button" class="season-welcome-continue"></button></div>';
    document.body.append(dialog);
    dialog.querySelector('img').onerror=()=>{dialog.querySelector('img').dataset.failed='true';dialog.querySelector('.season-welcome-art').hidden=true;dialog.classList.remove('has-season-art');};
    dialog.querySelector('.season-welcome-close').onclick=dialog.querySelector('.season-welcome-continue').onclick=()=>dialog.close();
    window.addEventListener('warrenfall:language',language);
    window.addEventListener('lapinous:startup-complete',refresh);
    document.addEventListener('visibilitychange',refresh);
    document.addEventListener('hidden.bs.modal',refresh);
    window.addEventListener('online',language);
    window.addEventListener('storage',event=>{if(event.key===KEY)try{const values=JSON.parse(event.newValue||'[]');if(Array.isArray(values))values.forEach(value=>{if(typeof value==='string')seen.add(value);});}catch{}});
    // Vérifie aussi la fin d'une période et attend les autres fenêtres avant l'accueil.
    setInterval(refresh,2000);refresh();language();
  }
  window.WarrenfallSeasonEvents=Object.freeze({init,periods});
})();
