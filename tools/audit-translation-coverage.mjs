/* Couverture de l'inventaire statique. Ne prétend pas explorer toutes les parties. */
import fs from 'node:fs';
import {key} from './import-player-translations.mjs';
const source=JSON.parse(fs.readFileSync('assets/i18n/fr.json','utf8')).strings;
const report={sourceTexts:source.length,scope:'Inventaire statique des textes joueurs ; les cas indirects encore à relire sont exclus.',languages:{}};
for(const locale of ['en','es','de','ja']){
 const file=`assets/i18n/${locale}.json`,catalog=JSON.parse(fs.readFileSync(file,'utf8'));
 const keys=new Set([...Object.keys(catalog.strings),...Object.keys(catalog.templates)].map(key));
 const missing=source.filter(text=>!keys.has(key(text))&&/\p{L}/u.test(text.replace(/\{\w+\}/g,'')));
 const invalid=Object.values({...catalog.strings,...catalog.templates}).filter(text=>/^#ERROR|^Loading\.\.\. \(Loading data|⟦\d+⟧|__WF_KEEP_\d+__/.test(text));
 report.languages[locale]={strings:Object.keys(catalog.strings).length,templates:Object.keys(catalog.templates).length,bytes:fs.statSync(file).size,missing,invalidResults:invalid.length};
}
fs.writeFileSync('docs/validation/translation-coverage.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(Object.values(report.languages).some(row=>row.missing.length||row.invalidResults))process.exitCode=1;
