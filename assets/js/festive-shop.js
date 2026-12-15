/* Décorations cosmétiques achetées en monnaie du jeu. Jamais de paiement réel.
   Catalogue fermé, mutation synchrone et annulation si la sauvegarde est refusée. */
(() => {
    const catalog=Object.freeze([
        Object.freeze({id:'noel-tree',name:'Le sapin du terrier',price:80,image:'./assets/img/decorations/noel/sapin.png',slot:'tree'}),
        Object.freeze({id:'noel-garland',name:'La guirlande chaleureuse',price:30,image:'./assets/img/decorations/noel/guirlande.png',slot:'garland'}),
        Object.freeze({id:'noel-gifts',name:'Les cadeaux de Garenne',price:45,image:'./assets/img/decorations/noel/cadeaux.png',slot:'gifts'}),
    ]);
    let api,dialog,corner,openingButton,busy=false;
    const own=game=>Array.isArray(game.festiveDecor?.owned)?game.festiveDecor.owned:[];
    const placed=game=>Array.isArray(game.festiveDecor?.placed)?game.festiveDecor.placed:[];
    function transact(game,id,action,active,save){
        const item=catalog.find(row=>row.id===id);
        if(!item||!['buy','place','remove'].includes(action))throw Error('Décoration inconnue.');
        const owned=own(game),shown=placed(game),exists=Object.hasOwn(game,'festiveDecor');
        const before={carrots:game.carrots,decor:game.festiveDecor===undefined?undefined:JSON.parse(JSON.stringify(game.festiveDecor))};
        if(action==='buy'){
            if(!active)throw Error('La boutique de Noël ouvrira pendant la période de Noël.');
            if(owned.includes(id))throw Error('Cette décoration est déjà dans ta collection.');
            if(!Number.isSafeInteger(game.carrots)||game.carrots<item.price)throw Error('Tu n’as pas assez de carottes.');
        }else if(!owned.includes(id))throw Error('Achète cette décoration avant de la placer.');
        if(action==='place'&&shown.includes(id)||action==='remove'&&!shown.includes(id))return false;
        try{
            game.festiveDecor={...(game.festiveDecor||{}),owned:[...new Set(owned)],placed:[...new Set(shown)]};
            if(action==='buy'){game.carrots-=item.price;game.festiveDecor.owned.push(id);game.festiveDecor.placed.push(id);}
            if(action==='place')game.festiveDecor.placed.push(id);
            if(action==='remove')game.festiveDecor.placed=shown.filter(key=>key!==id);
            if(save()!==true)throw Error('Achat ou placement non enregistré : tes carottes sont conservées.');
            return true;
        }catch(error){game.carrots=before.carrots;if(exists)game.festiveDecor=before.decor;else delete game.festiveDecor;throw error;}
    }
    const active=()=>api?.events().includes('noel')||false;
    function renderShop(){
        const game=api.game(),content=dialog.querySelector('.festive-items');content.replaceChildren();
        dialog.querySelector('[data-festive-balance]').textContent=game.carrots.toLocaleString('fr-FR')+' 🥕';
        dialog.querySelector('.festive-intro').textContent=active()?'Choisis de quoi embellir le coin gauche du salon. Achats en carottes du jeu, sans bonus.':'La vente revient à Noël. Tu peux toujours placer ou ranger tes décorations déjà acquises.';
        for(const item of catalog){
            const owned=own(game).includes(item.id),shown=placed(game).includes(item.id),card=document.createElement('article');
            const image=document.createElement('img');image.src=item.image;image.alt=item.name;
            const title=document.createElement('h3');title.textContent=item.name;
            const price=document.createElement('p');price.textContent=owned?'Dans ta collection':item.price+' 🥕 · achat unique';
            const button=document.createElement('button');button.type='button';button.textContent=owned?(shown?'Ranger':'Placer dans le salon'):active()?'Acheter et placer':'Disponible à Noël';
            button.disabled=!owned&&(!active()||game.carrots<item.price);
            button.onclick=()=>{
                if(busy||api.inCombat())return;busy=true;
                try{transact(api.game(),item.id,owned?(shown?'remove':'place'):'buy',active(),api.save);api.refresh();renderShop();dialog.querySelector('[role="status"]').textContent=owned?'Décoration mise à jour.':'Décoration achetée et placée !';}
                catch(error){dialog.querySelector('[role="status"]').textContent=error.message;}
                finally{busy=false;}
            };
            card.append(image,title,price,button);content.append(card);
        }
    }
    function open(){
        if(!api||!api.game()?.species||api.inCombat())return;
        if(api.allowed?.()===false)return;
        renderShop();dialog.querySelector('[role="status"]').textContent='';
        if(!dialog.open)dialog.showModal();
    }
    function renderScene(zone){
        if(!api)return;
        const game=api.game(),show=zone==='default'&&!api.inCombat();
        openingButton.hidden=!show||(!active()&&!own(game).length)||api.allowed?.()===false;
        corner.hidden=!show;corner.replaceChildren();
        if(!show)return;
        for(const item of catalog.filter(row=>own(game).includes(row.id)&&placed(game).includes(row.id))){
            const image=document.createElement('img');image.src=item.image;image.alt=item.name;image.className='festive-placed '+item.slot;corner.append(image);
        }
    }
    function init(options){
        if(api)return;api=options;
        dialog=document.createElement('dialog');dialog.className='festive-shop';dialog.setAttribute('aria-labelledby','festiveShopTitle');
        dialog.innerHTML='<header><div><small>LE COMPTOIR DES FÊTES</small><h2 id="festiveShopTitle">🎄 Un Noël au terrier</h2></div><strong data-festive-balance></strong><button type="button" class="festive-close" aria-label="Fermer la boutique de Noël">×</button></header><p class="festive-intro"></p><div class="festive-items"></div><p role="status" aria-live="polite"></p>';
        dialog.querySelector('.festive-close').onclick=()=>dialog.close();document.body.append(dialog);
        corner=document.createElement('div');corner.id='festiveDecorCorner';corner.setAttribute('aria-label','Décorations du coin de Noël');document.body.append(corner);
        openingButton=document.createElement('button');openingButton.type='button';openingButton.id='festiveShopButton';openingButton.textContent='🎄 Boutique de Noël';openingButton.onclick=open;document.body.append(openingButton);
        dialog.addEventListener('close',()=>{if(!openingButton.hidden)openingButton.focus();});
        renderScene(api.zone());
    }
    window.LapinousFestive={catalog,transact,init,open,renderScene,available:()=>!!api&&(active()||own(api.game()).length>0)};
})();
