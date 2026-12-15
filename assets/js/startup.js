(() => {
    'use strict';
    const screen = document.getElementById('startupScreen');
    const artwork = document.getElementById('startupArtwork');
    const progress = document.getElementById('startupProgress');
    const percent = document.getElementById('startupPercent');
    const status = document.getElementById('startupStatus');
    window.LapinousStartupError=()=>{screen.classList.remove('startup-opening');screen.hidden=false;status.textContent='Le jeu n’a pas pu terminer son chargement. Vérifie la connexion puis réessaie.';const retry=document.createElement('button');retry.type='button';retry.textContent='Recharger le jeu';retry.onclick=()=>location.reload();status.after(retry);};
    const intro = document.getElementById('startupIntro');
    const introSource = './assets/img/Ouverture_du_jeu/animations/Warrenfall_ouverture_web.gif';
    let introSeen=false;try{introSeen=sessionStorage.getItem('warrenfall_intro_seen')==='1';}catch{}
    const isReload=performance.getEntriesByType('navigation')[0]?.type==='reload';
    const reducedMotion = introSeen || isReload || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
    const sources = ['./assets/img/Ouverture_du_jeu/fonds_4K/05_chargement_3840x2160.jpg'];
    let completed = 0;
    let failures = 0;
    const decorations = ['./assets/img/Ouverture_du_jeu/logo/Warrenfall_logo_transparent.png', './assets/img/Ouverture_du_jeu/animations/azazel_course.gif', './assets/img/Ouverture_du_jeu/animations/carotte_course.gif'];
    const openingCount = sources.length + decorations.length + (reducedMotion ? 0 : 1);
    let total = openingCount;
    let sceneStage = false;
    const loadingTimings=[];
    const clock=()=>performance.now?.()??Date.now();
    const loadingStarted=clock();
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    const update = value => {
        value=Math.max(Number(progress.value)||0,value);
        progress.value = value;
        progress.textContent = percent.textContent = value + ' %';
    };
    function load(source) {
        return new Promise(resolve => {
            const started=clock();
            const image = new Image();
            let settled = false;
            const finish = ok => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                if (!ok) failures++;
                loadingTimings.push({source,ok,durationMs:Math.round(clock()-started)});
                completed++;
                update(Math.min(95,sceneStage ? 40 + Math.round((completed - openingCount) / Math.max(1, total - openingCount) * 55) : Math.round(completed / total * 40)));
                resolve(ok);
            };
            const timer = setTimeout(() => finish(false), 12000);
            image.onload = () => image.decode ? image.decode().then(()=>finish(true),()=>finish(true)) : finish(true);
            image.onerror = () => finish(false);
            image.src = window.LapinousImages?.url(source) || source;
        });
    }
    const opening = sources.map(load);
    const decorationLoads = decorations.map(load);
    const introLoad = reducedMotion ? Promise.resolve(false) : load(introSource);
    window.LapinousStartupReady = (async () => {
        // One GIF playback for the introduction; the loading background never cycles.
        if (await introLoad) {
            intro.src = window.LapinousImages?.url(introSource) || introSource;
            intro.hidden = false;
            try{sessionStorage.setItem('warrenfall_intro_seen','1');}catch{}
            await pause(8000);
            intro.hidden = true;
        }
        screen.classList.remove('startup-opening');
        await Promise.all(opening);
        await Promise.all(decorationLoads);
        status.textContent = 'Préparation de ta partie…';
    })();
    window.LapinousStartupFinish = async () => {
        await window.LapinousStartupReady;
        await window.LapinousBackgroundReady;
        // The application has now rendered adoption or restored the saved room.
        // Keep the opening visible while those actual images become available.
        const images = [...document.images].filter(img => !screen.contains(img) && img.getBoundingClientRect().width && img.src);
        const backgrounds = new Set();
        document.querySelectorAll('body,#gameRoot,#gameArea,#gameArea *').forEach(node => {
            if (!node.getBoundingClientRect().width) return;
            for (const match of getComputedStyle(node).backgroundImage.matchAll(/url\(["']?(.*?)["']?\)/g)) backgrounds.add(match[1]);
        });
        const catalogue=window.LapinousShop?.getCatalog?.();
        const extras=new Set(['./assets/img/page.jpg']);
        // L'encyclopédie réutilise ces portraits : ils doivent être prêts dès
        // l'entrée dans le jeu, même si leurs cartes ne sont pas encore ouvertes.
        const portraits=new Set();
        for(const catalogue of [typeof getSpecies==='function'?getSpecies():{},typeof getBosses==='function'?getBosses():{}]){
            for(const entry of Object.values(catalogue)){
                const portrait=entry.faceImg||entry.coteImg;
                if(portrait){portraits.add(window.LapinousImages?.url(portrait)||portrait);extras.add(portrait);}
            }
        }
        function assets(value){if(typeof value==='string'&&/\.(png|gif|webp|jpe?g|svg)$/i.test(value))extras.add(value);else if(value&&typeof value==='object')Object.values(value).forEach(assets);}
        // Prepare all companion movements and care animations before exposing the game.
        if(catalogue){assets(catalogue.companions);assets(catalogue.cashier);assets(catalogue.apothecary);assets(catalogue.backgrounds);assets(catalogue.items.filter(item=>!item.disabled));assets(catalogue.gameBoxes);}
        ['Zone_cuisine/faim','Zone_Chambre/sommeil','Zone_SdB/toilette_oreilles','Zone_jardin/entrainement'].forEach(path=>{extras.add('./assets/img/'+path+'.png');extras.add('./assets/img/'+path+'.gif');});
        const manifest=window.LapinousImageManifest;
        const knownExtras=[...extras].filter(source=>!manifest||manifest[source.replace(/^\.\//,'')]||/^https?:/.test(source));
        // Seuls les visuels de l'écran courant justifient une attente explicite.
        // Une pose d'atelier ou une image d'une autre pièce ne doit pas bloquer le jeu.
        const essential=new Set([...images.map(img=>img.currentSrc||img.src),...backgrounds,...portraits].map(source=>window.LapinousImages?.url(source)||source));
        const diagnostics={failed:[],optionalFailed:[],continuedWithout:[],timings:loadingTimings};
        window.LapinousStartupDiagnostics=diagnostics;
        function resourceName(source){
            const local=Object.entries(manifest||{}).find(([,url])=>url===source)?.[0]||source;
            try{return decodeURIComponent(local.split(/[?#]/)[0].split('/').pop())||'Image sans nom';}
            catch{return 'Image non disponible';}
        }
        let resources=[...new Set([...images.map(img=>img.currentSrc||img.src),...backgrounds,...portraits,...knownExtras,...sources,...decorations].map(source=>window.LapinousImages?.url(source)||source))];
        async function batch(list){
            const outcomes=Array(list.length);let cursor=0;
            await Promise.all(Array.from({length:Math.min(4,list.length)},async()=>{while(cursor<list.length){const index=cursor++;outcomes[index]=await load(list[index]);}}));
            return outcomes;
        }
        sceneStage=true;total+=resources.length;
        let pending=resources, automaticRetry=0;
        while(pending.length){
            const outcomes=await batch(pending);
            pending=pending.filter((_,index)=>!outcomes[index]);
            if(pending.length){
                if(automaticRetry++<1){completed-=pending.length;status.textContent='Connexion lente : nouvelle tentative de chargement…';continue;}
                diagnostics.optionalFailed.push(...pending.filter(source=>!essential.has(source)));
                pending=pending.filter(source=>essential.has(source));
                diagnostics.failed=[...pending];
                if(!pending.length)break;
                status.textContent=`${pending.length} image(s) de cette pièce indisponible(s). Ta partie est conservée.`;
                const retryRequested=await new Promise(resolve=>{
                    const controls=document.createElement('div');controls.className='startup-recovery';
                    const list=document.createElement('ul');
                    for(const source of pending){const item=document.createElement('li');item.textContent=resourceName(source);list.append(item);}
                    const retry=document.createElement('button');retry.type='button';retry.textContent='Réessayer le chargement';
                    const proceed=document.createElement('button');proceed.type='button';proceed.className='startup-continue';proceed.textContent='Entrer malgré les images manquantes';
                    let settled=false;
                    const finish=value=>{if(settled)return;settled=true;controls.remove();window.removeEventListener?.('online',online);resolve(value);};
                    const online=()=>finish(true);
                    retry.onclick=online;proceed.onclick=()=>finish(false);
                    controls.append(list,retry,proceed);status.after(controls);
                    window.addEventListener('online',online,{once:true});
                });
                if(!retryRequested){diagnostics.continuedWithout=[...pending];break;}
                completed-=pending.length;
            }
        }
        if(!pending.length)diagnostics.failed=[];
        if(document.fonts?.ready)await document.fonts.ready;
        update(100);
        diagnostics.durationMs=Math.round(clock()-loadingStarted);
        diagnostics.loadAttempts=loadingTimings.length;
        status.textContent = diagnostics.optionalFailed.length||diagnostics.continuedWithout.length
            ? 'Le terrier est prêt ; certains visuels restent indisponibles.'
            : 'Toutes les ressources nécessaires sont prêtes !';
        await pause(350);
        screen.setAttribute('aria-busy', 'false');
        screen.hidden = true;
        window.dispatchEvent(new Event('lapinous:startup-complete'));
    };
})();
