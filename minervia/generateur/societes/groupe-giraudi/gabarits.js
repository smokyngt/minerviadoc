// Retouches des gabarits communs, pour les pièces de la société : un numéro RCI ne se coupe pas en fin de ligne, et « 1 ligne » s'écrit au singulier.
const { G } = require('../../lib/gabarits');

const soigner = (h) => h.replace(/00 S \d{5}/g, '<span style="white-space:nowrap">$&</span>').replace(/>1 lignes\b/g, '>1 ligne');

// Le dessin d'origine est mémorisé avant d'être remplacé
module.exports = Object.fromEntries(['cartes', 'carnet'].map((k) => { const g = G[k], dessin = g.h; return [k, { ...g, h: (d) => soigner(dessin(d)) }]; }));
