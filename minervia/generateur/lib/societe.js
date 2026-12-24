// Société en cours : --societe <dossier> de generer.js, ou variable MINERVIA_SOCIETE. Chaque société a son dossier dans societes/.
const path = require('path'); const id = process.env.MINERVIA_SOCIETE || 'groupe-giraudi';
module.exports = path.join(__dirname, '../societes', id);
