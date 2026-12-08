// Présentation uniquement : ne réécrit jamais les noms dans les sauvegardes.
(() => {
  function display(value) {
    const text=String(value??'').trim().toLocaleLowerCase('fr');
    return text.replace(/(^|[\s'’\-])(\p{L})/gu,(_,separator,letter)=>separator+letter.toLocaleUpperCase('fr'));
  }
  window.LapinousNames={display};
})();
