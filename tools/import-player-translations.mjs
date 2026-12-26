/* Import de résultats Google préparés hors du jeu. Jamais de sauvegarde joueur.
   Les réponses incomplètes et les paramètres altérés sont refusés, pas affichés.
   Les traductions déjà présentes gardent la priorité. */
import fs from 'node:fs';
import path from 'node:path';
export const key=value=>value.normalize('NFC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase();
export function restoreTranslation(record,value){
  if(typeof value!=='string'||!value.trim()||/^#|^Loading\.\.\. \(Loading data/.test(value))return null;
  if(record.markers.some(([marker])=>value.split(marker).length!==2))return null;
  let restored=value;
  for(const [marker,original] of record.markers)restored=restored.replace(marker,()=>original);
  if(/⟦\d+⟧|__WF_KEEP_\d+__/.test(restored))return null;
  const slots=text=>[...text.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).sort();
  if(JSON.stringify(slots(restored))!==JSON.stringify(slots(record.text)))return null;
  return restored;
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(import.meta.filename)){
 const records=JSON.parse(fs.readFileSync(process.argv[2]||'.cloudinary-local/translation-work/records.json','utf8'));
 const rows=JSON.parse(fs.readFileSync(process.argv[3]||'.cloudinary-local/translation-work/google-results.json','utf8'));
 if(rows.length!==records.length||rows.some((r,i)=>r[0]!==records[i].id||r[1]!==records[i].text))throw Error('Sources différentes : import refusé');
 const report={source:records.length,languages:{},remaining:[]};
 for(const [j,locale] of ['en','es','de','ja'].entries()){
  const file=`assets/i18n/${locale}.json`,catalog=JSON.parse(fs.readFileSync(file,'utf8'));
  const existing=new Set([...Object.keys(catalog.strings),...Object.keys(catalog.templates||{})].map(key));
  let added=0,skipped=0;
  for(const [i,record] of records.entries()){
   if(existing.has(key(record.text)))continue;
   const translated=restoreTranslation(record,rows[i][j+2]);
   if(translated===null){skipped++;report.remaining.push({id:record.id,locale});continue;}
   const variable=/\{\w+\}/.test(record.text);
   // Un modèle sans mot fixe pourrait intercepter n'importe quel texte.
   if(variable&&!/\p{L}/u.test(record.text.replace(/\{\w+\}/g,'')))continue;
   const target=variable?(catalog.templates??={}):catalog.strings;
   target[record.text]=translated;existing.add(key(record.text));added++;
  }
  fs.writeFileSync(file,JSON.stringify(catalog,null,2)+'\n');
  report.languages[locale]={added,skipped,strings:Object.keys(catalog.strings).length,templates:Object.keys(catalog.templates).length,bytes:fs.statSync(file).size};
 }
 fs.writeFileSync('.cloudinary-local/translation-work/import-report.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify({source:report.source,languages:report.languages,remaining:report.remaining.length},null,2));
}
