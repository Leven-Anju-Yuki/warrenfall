import assert from 'node:assert/strict';
import {restoreTranslation} from './import-player-translations.mjs';
const record={text:'Bonjour {rabbit}, Azazel !',markers:[['⟦1000⟧','{rabbit}'],['⟦1001⟧','Azazel']]};
assert.equal(restoreTranslation(record,'Hello ⟦1000⟧, ⟦1001⟧!'),'Hello {rabbit}, Azazel!');
for(const text of ['Loading... (Loading data…)','#ERROR!','Hello 1000, ⟦1001⟧!','Hello ⟦1000⟧ ⟦1000⟧, ⟦1001⟧!','Hello ⟦1000⟧, ⟦1001⟧ {extra}!',''])assert.equal(restoreTranslation(record,text),null);
console.log('Translation import: pending responses, missing/duplicate markers and changed slots rejected; names and parameters preserved.');
