// Production : campagnes de fabrication, lots, besoins en matières et stocks. Tout part des ventes de l'année.
// Chaque référence est fabriquée trois fois par an, à quatre mois d'écart. Une vente du mois M prend le lot de la dernière campagne terminée avant M.
const C = require('./catalogue'), O = require('../../lib/outils'); const { rng, cent, jour, plus, ouvre, p2 } = O;
const AN = 2026, REFS = Object.entries(C.VENTES).flatMap(([gamme, l]) => l.map(([ref, des, sub, un, pu]) => ({ ref, des, sub, un, pu, gamme })));
const MAT = C.FOURNISSEURS.flatMap((f, i) => f.mat ? f.art.map(([ref, des, sub, un, pu]) => ({ ref, des, sub, un, pu, fournisseur: 'F' + p2(i + 1) })) : []);
const court = (r) => r.replace('-', ''), lot = (ref, m) => `LP${m < 1 ? '25' : '26'}${p2(m < 1 ? m + 12 : m)}-${court(ref)}`;
const PAS = { kg: 25, mille: 1, cent: 5, pce: 10 }, haut = (x, p) => Math.ceil(cent(x) / p) * p;
const coutMatiere = (ref) => Object.entries(C.NOMENCLATURES[ref]).reduce((s, [k, q]) => s + q * MAT.find((m) => m.ref === k).pu, 0);

module.exports = function production(ventes) {
  const vendu = {}; for (const c of ventes) for (const l of c.L) { const v = (vendu[l.ref] = vendu[l.ref] || Array(13).fill(0)); v[c.mois] = cent(v[c.mois] + l.q); }
  const ordres = [], ouverture = {}, somme = (a, i, j) => { let s = 0; for (let k = i; k <= j; k++) s += a[k] || 0; return s; };
  REFS.forEach((r, i) => { const f = (i % 4) + 1, v = vendu[r.ref] || Array(13).fill(0), moy = somme(v, 1, 12) / 12, pas = r.pu > 50 ? 5 : 50; ouverture[r.ref] = haut(somme(v, 1, f) * 1.08 + moy * 0.3 + pas, pas);
    for (const m of [f, f + 4, f + 8]) { const g = rng('of' + r.ref + m), fin = Math.min(12, m + 4), bonnes = haut((somme(v, m + 1, fin) + moy * (m + 4 - fin)) * 1.05 + pas, pas), rebuts = Math.max(1, Math.round(bonnes * g.int(6, 21) / 1000)); ordres.push({ ...r, i, mois: m, bonnes, rebuts, lancees: bonnes + rebuts, lot: lot(r.ref, m) }); } });
  // Cinq ordres par mois, lettrés de A à E, lancés à trois jours d'écart
  for (let m = 1; m <= 12; m++) ordres.filter((o) => o.mois === m).sort((a, b) => a.i - b.i).forEach((o, k) => { o.lettre = 'ABCDE'[k]; o.no = `OF26-${p2(m)}-${o.lettre}`; o.debut = ouvre(jour(AN, m, 5 + k * 3)); o.fin = ouvre(plus(o.debut, 2)); o.liberation = ouvre(plus(o.fin, 1)); if (o.liberation.getUTCMonth() !== m - 1) o.liberation = o.fin;
    o.matieres = Object.entries(C.NOMENCLATURES[o.ref]).map(([ref, u]) => { const x = MAT.find((y) => y.ref === ref); return { ...x, unitaire: u, q: Math.round(o.lancees * u * 1000) / 1000 }; }); });
  const besoin = (ref, m) => ordres.filter((o) => o.mois === m).reduce((s, o) => s + ((o.matieres.find((x) => x.ref === ref) || { q: 0 }).q), 0);
  const lotVendu = (ref, mois) => { const o = ordres.filter((x) => x.ref === ref && x.mois < mois).pop(); return o ? o.lot : lot(ref, ordres.find((x) => x.ref === ref).mois - 4); };

  // Achats de matières : la quantité de chaque ligne couvre le besoin de l'année, réparti sur les commandes
  function quantites(achats) { const L = {}; for (const c of achats) for (const l of c.L) if (MAT.some((m) => m.ref === l.ref)) (L[l.ref] = L[l.ref] || []).push(l);
    for (const [ref, l] of Object.entries(L)) { let n = 0; for (let m = 1; m <= 12; m++) n += besoin(ref, m); const p = PAS[l[0].un]; l.forEach((x) => { x.q = Math.max(p, haut(n / l.length * (0.92 + rng('qte' + ref + x.lot).int(0, 16) / 100), p)); }); } }

  // Stocks à la fin d'un mois (0 : ouverture). Une matière n'est consommée que si elle est reçue avant le mois.
  let recu = null, initial = {};
  function relier(achats) { recu = {}; for (const c of achats) c.L.forEach((l, k) => { if (!MAT.some((m) => m.ref === l.ref)) return; const a = (recu[l.ref] = recu[l.ref] || Array(13).fill(0)); a[c.mois] += l.q - (c.av && k === 0 ? c.av.k : 0); });
    for (const x of MAT) { const r = recu[x.ref] || Array(13).fill(0); let cons = 0, rec = 0, manque = 0; for (let m = 1; m <= 12; m++) { cons += besoin(x.ref, m); manque = Math.max(manque, cons - rec); rec += r[m]; } initial[x.ref] = haut(manque * 1.06 + PAS[x.un], PAS[x.un]); } }
  const r3 = (x) => Math.round(x * 1000) / 1000;
  function stocks(m) { const L = [];
    for (const x of MAT) { const r = recu[x.ref] || Array(13).fill(0); let av = initial[x.ref]; for (let k = 1; k < m; k++) av += r[k] - besoin(x.ref, k); av = r3(av); const entrees = m ? r[m] : 0, sorties = m ? r3(besoin(x.ref, m)) : 0, fin = r3(av + entrees - sorties); let an = 0; for (let k = 1; k <= 12; k++) an += besoin(x.ref, k); const seuil = haut(an / 12, PAS[x.un]);
      L.push({ nature: 'matière', compte: '310000', ref: x.ref, des: x.des, sub: x.sub, un: x.un, fournisseur: x.fournisseur, cout: x.pu, avant: av, entrees, sorties, vendu: 0, fin, seuil, valeur: cent(fin * x.pu), commander: fin < seuil ? haut(seuil * 2 - fin, PAS[x.un]) : 0 }); }
    for (const x of REFS) { const v = vendu[x.ref] || Array(13).fill(0), P = ordres.filter((o) => o.ref === x.ref), pr = (k) => (P.find((o) => o.mois === k) || { bonnes: 0 }).bonnes; let av = ouverture[x.ref]; for (let k = 1; k < m; k++) av += pr(k) - v[k]; const entrees = m ? pr(m) : 0, sorties = m ? v[m] : 0, fin = cent(av + entrees - sorties), cout = cent(x.pu * 0.55), seuil = haut(somme(v, 1, 12) / 12, x.pu > 50 ? 5 : 50);
      L.push({ nature: 'produit fini', compte: '355000', ref: x.ref, des: x.des, sub: x.sub, un: x.un, gamme: x.gamme, cout, avant: av, entrees, sorties, vendu: sorties, fin, seuil, valeur: cent(fin * cout), commander: 0, prochaine: (P.find((o) => o.mois > m) || {}).mois || null }); }
    const t = (n) => cent(L.filter((x) => x.nature === n).reduce((s, x) => s + x.valeur, 0)); return { mois: m, l: L, matieres: t('matière'), finis: t('produit fini'), valeur: cent(t('matière') + t('produit fini')) }; }
  return { ordres, duMois: (m) => ordres.filter((o) => o.mois === m).sort((a, b) => a.i - b.i), lotVendu, quantites, relier, stocks, besoin, vendu, REFS, MAT };
};
Object.assign(module.exports, { coutMatiere, lot, REFS, MAT });
