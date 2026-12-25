// Prestations en cours à la fin d'un mois : missions commandées et commencées, pas encore achevées ni facturées. Valeur : coût estimé, au prorata des jours écoulés.
const O = require('../../lib/outils'); const { rng, cent, jour, plus } = O;
const COUT = 0.55; // part du prix de vente que représente le coût de revient, hypothèse de démonstration
module.exports = function missions(ventes) {
  const fin = (m) => jour(2026, m + 1, 0), memo = {};
  // Missions commandées en décembre 2026 et facturées en janvier 2027 : hors du classeur, donc sans facture dans le dossier
  const suite = () => { const r = rng('dmc-suite'); return r.melange(ventes).slice(0, 5).map((c, i) => { const bdc = O.ouvre(jour(2026, 12, 17 + i * 2)); return { ref: 'MS27-' + String(i + 1).padStart(3, '0'), client: c.tiers, des: c.L[0].des, ht: cent(Math.round(c.tot.ht / 100) * 100), debut: bdc, achevee: O.ouvre(plus(bdc, r.int(16, 26))) }; }); };
  const stocks = (m) => memo[m] || (memo[m] = (() => { const f = fin(m), toutes = [...ventes.map((c) => ({ ref: 'MS26-' + String(c.n).padStart(3, '0'), client: c.tiers, des: c.L[0].des, ht: c.tot.ht, debut: c.d.bdc, achevee: c.d.bl })), ...suite()];
    const l = toutes.filter((x) => x.debut <= f && x.achevee > f).map((x) => { const part = Math.min(0.9, Math.max(0.1, Math.round((f - x.debut) / (x.achevee - x.debut) * 20) / 20)), cout = cent(x.ht * COUT); return { ...x, part, cout, valeur: cent(cout * part) }; }).sort((a, b) => a.debut - b.debut || (a.ref < b.ref ? -1 : 1));
    return { mois: m, l, valeur: cent(l.reduce((s, x) => s + x.valeur, 0)) }; })());
  return { stocks, COUT };
};
