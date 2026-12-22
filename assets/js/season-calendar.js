/* Calendrier de Noël : exception bornée pour la campagne bêta de 2026.
   Aucune préférence ni sauvegarde n'est réécrite. Les saisons suivantes
   reprennent automatiquement la fenêtre habituelle du catalogue. */
(() => {
  function christmasRange(year, width=12){
    const n=Number(width),days=Number.isFinite(n)&&n>=0&&n<=366?Math.floor(n):12;
    const start=new Date(year,11,25-days),end=new Date(year,11,26+days);
    if(year===2026&&end<new Date(2027,1,1))end.setTime(new Date(2027,1,1).getTime());
    // Fin exclusive : toute la journée du 31 janvier reste disponible.
    return {start,end};
  }
  function christmasActive(date=new Date(),width=12){
    if(!Number.isFinite(date.getTime()))return false;
    return [date.getFullYear()-1,date.getFullYear()].some(year=>{
      const {start,end}=christmasRange(year,width);return date>=start&&date<end;
    });
  }
  window.WarrenfallSeasons=Object.freeze({christmasRange,christmasActive});
})();
