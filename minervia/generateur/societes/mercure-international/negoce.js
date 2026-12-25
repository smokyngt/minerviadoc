// Négoce : marchandises achetées puis revendues, lots reçus et stocks. Tout part des ventes de l'année.
const C = require('./catalogue'), O = require('../../lib/outils'); const { rng, cent, p2 } = O;
const REFS = C.FOURNISSEURS.flatMap((f, i) => f.mat ? f.art.map(([ref, des, sub, un, pu, tva]) => ({ ref, des, sub, un, pu, tva, rayon: f.ens, fournisseur: 'F' + p2(i + 1) })) : []);
const estMarchandise = (ref) => REFS.some((r) => r.ref === ref), lot = (ref, m, an = 26) => `L${an}${p2(m)}${ref.replace('-', '')}`, haut = (x, p) => Math.ceil(cent(x) / p) * p, PAS = 10;

module.exports = function negoce(ventes) {
  const zero = () => Array(13).fill(0), vendu = {}, V = (r) => vendu[r] || zero();
  // Un retour accepté (avoir client) est détruit ou rendu au fournisseur : il ne revient pas en stock
  for (const c of ventes) for (const l of c.L) (vendu[l.ref] = vendu[l.ref] || zero())[c.mois] += l.q;
  const somme = (a, i, j) => a.slice(i, j + 1).reduce((s, x) => s + x, 0);
  let recu = {}, lots = {}; const initial = {};
  // Quantité de chaque ligne d'achat : les ventes de l'année, réparties sur les commandes de l'année
  function quantites(achats) { const L = {}; for (const c of achats) for (const l of c.L) if (estMarchandise(l.ref)) (L[l.ref] = L[l.ref] || []).push(l);
    for (const [ref, l] of Object.entries(L)) { const n = somme(V(ref), 1, 12); l.forEach((x, i) => { x.q = Math.max(PAS, haut(n / l.length * (0.92 + rng('mim-qte' + ref + i).int(0, 16) / 100), PAS)); }); } }
  // Entrées en stock : quantités acceptées. Stock d'ouverture : assez pour ne jamais vendre plus que le stock du début de mois.
  function relier(achats) { recu = {}; lots = {}; for (const c of achats) c.L.forEach((l, k) => { if (!estMarchandise(l.ref)) return; (recu[l.ref] = recu[l.ref] || zero())[c.mois] += l.q - (c.av && k === 0 ? c.av.k : 0); l.lot = lot(l.ref, c.mois); (lots[l.ref] = lots[l.ref] || []).push(c.mois); });
    for (const x of REFS) { const r = recu[x.ref] || zero(), v = V(x.ref); let sorti = 0, entre = 0, manque = 0; for (let m = 1; m <= 12; m++) { sorti += v[m]; manque = Math.max(manque, sorti - entre); entre += r[m]; } initial[x.ref] = haut(manque * 1.05 + PAS, PAS); } }
  // Lot vendu : la dernière réception d'un mois précédent, sinon un lot de fin 2025
  const lotVendu = (ref, mois) => { const m = Math.max(0, ...(lots[ref] || []).filter((x) => x < mois)); return m ? lot(ref, m) : lot(ref, 11, 25); };
  function stocks(m) { const l = REFS.map((x) => { const r = recu[x.ref] || zero(), v = V(x.ref); let avant = initial[x.ref]; for (let k = 1; k < m; k++) avant += r[k] - v[k]; const entrees = m ? r[m] : 0, sorties = m ? v[m] : 0, fin = avant + entrees - sorties, seuil = haut(somme(v, 1, 12) / 12, PAS);
      return { nature: 'marchandise', compte: '370000', ...x, cout: x.pu, avant, entrees, sorties, vendu: sorties, fin, seuil, valeur: cent(fin * x.pu), commander: fin < seuil ? haut(seuil * 2 - fin, PAS) : 0 }; });
    return { mois: m, l, valeur: cent(l.reduce((s, x) => s + x.valeur, 0)) }; }
  return { lotVendu, quantites, relier, stocks, vendu, recu: () => recu, REFS };
};
Object.assign(module.exports, { REFS, estMarchandise, lot });
