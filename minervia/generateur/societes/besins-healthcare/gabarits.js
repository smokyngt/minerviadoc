// Gabarits propres à Besins Healthcare : les gabarits communs, resserrés pour que tout tienne sur la page sans réduction.
const { G } = require('../../lib/gabarits'), plus = (n, css) => ({ ...G[n], css: G[n].css + css });
const lot = (n) => `.${n} .lignes td.c-lot{font-size:.84em;padding-left:1mm!important;padding-right:0!important}`; // numéro de lot long : L2601GT080
const serre = (n) => `.${n} .lignes td{padding-top:1.1mm;padding-bottom:1.1mm}.${n} .note{margin:1.5mm 0}.${n} .encart{margin:2mm 0;padding:1.8mm 3mm}.${n} .signes{margin:3mm 0 2mm}.${n} .signes>div{height:25mm}.${n} .signes .sig{height:17mm}`;
module.exports = Object.fromEntries(['expedition', 'erp', 'plan', 'matrice', 'carnet', 'diagonale', 'artisan', 'reception', 'lateral', 'suisse', 'bandeau'].map((n) => [n, plus(n, lot(n) + (['carnet', 'diagonale', 'artisan', 'suisse', 'bandeau', 'plan'].includes(n) ? serre(n) : ''))]));
