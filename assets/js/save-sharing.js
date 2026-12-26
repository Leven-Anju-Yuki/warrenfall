/* Partage volontaire d'un fichier portable : aucun compte ni envoi automatique.
   L'application de mail et le destinataire sont choisis par le joueur. */
(() => {
  async function share({file,download,transport=globalThis.navigator}) {
    let supported=false;try{supported=typeof transport?.share==='function'&&transport.canShare?.({files:[file]});}catch{}
    if(supported){
      try{
        await transport.share({files:[file],title:'Ma sauvegarde Warrenfall',text:'Mon terrier m’accompagne : importe ce fichier dans Warrenfall pour reprendre ma partie.'});
        // La fermeture du sélecteur ne prouve pas qu'un mail a été envoyé.
        return 'shared';
      }catch(error){if(error?.name==='AbortError')return 'cancelled';}
    }
    await download(file);return 'downloaded';
  }
  window.LapinousSaveSharing={share};
})();
