/* Compteurs d'affichage : ne lit ni ne modifie les sauvegardes. */
(() => {
  function render(game, root=document) {
    for (const [field,label] of [['carrots','carottes'],['eggs','œufs']]) {
      const count=Number.isSafeInteger(game?.[field])&&game[field]>=0?game[field]:0;
      const text=count.toLocaleString('fr-FR');
      root.querySelectorAll(`[data-wallet-${field}]`).forEach(node=>{
        if(node.textContent!==text)node.textContent=text;
        node.setAttribute('aria-label',`${text} ${label}`);
      });
    }
  }
  window.LapinousWallet={render};
})();
