// Moteur comptable : banque, paie, TVA, journal et balance. Tous les documents internes lisent ces chiffres,
// pour qu'une même somme se retrouve sur le relevé, le rapprochement, la balance, la TVA et les comptes annuels.
const O = require('../../lib/outils'), C = require('./catalogue'); const { rng, cent, jour, plus, ouvre, p2 } = O;
const AN = 2026, finMois = (m) => jour(AN, m + 1, 0), somme = (l, f) => cent(l.reduce((s, x) => s + f(x), 0));

const COMPTES = { '01': { nom: 'Compte courant fournisseurs', solde: 214380.55 }, '02': { nom: 'Compte encaissements clients', solde: 96512.18 }, '03': { nom: 'Compte charges et salaires', solde: 58240.9 } };
const FILIALE = { nom: 'Filiale Entrepôts', denom: 'Filiale Entrepôts SARL', activite: 'Exploitation d’entrepôts frigorifiques équipés', adresse: ['40 voie de Démonstration', '98000 Monaco'], capital: '150 000', rci: '00 S 04388', tva: 'FR 00 000 438 800', part: 90, titres: 135000 };

// --- Notes de frais (les justificatifs sont dessinés dans speciaux.js)
const FRAIS = [['Restaurant', 'RESTAURANT', 10, 38, 126, '625700'], ['Parking', 'PARKING', 20, 6, 28, '625100'], ['Taxi', 'TAXI', 10, 18, 62, '625100'], ['Fournitures', 'PAPETERIE', 20, 9, 48, '606400'], ['Carburant', 'STATION DE CARBURANT', 20, 45, 96, '606100']];
function calculFrais(mois) { const r = rng('frais' + mois); return r.melange(FRAIS).slice(0, 4).map(([cat, ens, tva, a, b, compte]) => { const ttc = cent(r.int(a * 100, b * 100) / 100), ht = cent(ttc / (1 + tva / 100)); return { cat, ens, tva, compte, ttc, ht, mt: cent(ttc - ht), d: jour(AN, mois, r.int(2, 26)), no: r.int(1000, 9999), h: `${r.int(8, 22)}:${p2(r.int(0, 59))}`, a: r.int(-5, 5) }; }).sort((x, y) => x.d - y.d); }

// --- Fournisseurs de frais généraux (hors F01 à F20) : une facture par prélèvement
const T0 = (nom, activite, adresse, capital, rci, tva, x) => ({ nom, denom: nom, activite, adresse: [adresse, '98000 Monaco'], capital, rci, tva, tel: '+377 00 00 7' + rci.slice(-1) + ' ' + rci.slice(-2), ...x });
const GENERAUX = {
  energie: T0('Fournisseur d’électricité SAM', 'Fourniture d’électricité', '14 rue de Démonstration', '2 400 000', '00 S 03118', 'FR 00 000 311 800', { contrat: '48210' }),
  telecom: T0('Opérateur de télécommunications SAM', 'Téléphonie et internet', '5 allée de Démonstration', '1 200 000', '00 S 03127', 'FR 00 000 312 700', { contrat: 'TEL-77205' }),
  carburant: T0('Station de carburant SARL', 'Carburants et entretien', '2 quai de Démonstration', '45 000', '00 S 03136', 'FR 00 000 313 600', { contrat: 'Carte 00X4' }),
  peage: T0('Société de péage SARL', 'Badges et relevés de péage', '8 traverse de Démonstration', '60 000', '00 S 03145', 'FR 00 000 314 500', { contrat: 'Badge 5512' }),
  logiciel: T0('Éditeur du logiciel SARL', 'Logiciels de gestion', '19 rue de Démonstration', '80 000', '00 S 03154', 'FR 00 000 315 400', { contrat: 'ABO-2209' }),
  assurance: T0('Assureur de dommages SAM', 'Assurances de dommages', '30 montée de Démonstration', '5 000 000', '00 S 03163', 'FR 00 000 316 300', { contrat: 'MRP-60417' }),
  accidents: T0('Assureur de dommages SAM', 'Assurances de dommages', '30 montée de Démonstration', '5 000 000', '00 S 03163', 'FR 00 000 316 300', { contrat: 'AT-60418' }),
  cabinet: T0('Cabinet d’expertise comptable SAM', 'Société d’expertise comptable inscrite au tableau de l’Ordre des experts-comptables de la Principauté de Monaco', '12 allée de Démonstration', '150 000', '00 S 05120', 'FR 00 000 512 000', { associes: ['Premier associé du cabinet', 'Second associé du cabinet'] }),
};
// Commissaires aux comptes : experts-comptables indépendants du groupe et de son cabinet
const COMMISSAIRES = { titulaires: ['Premier commissaire aux comptes', 'Second commissaire aux comptes'], suppleant: 'Commissaire aux comptes suppléant', qualite: 'expert-comptable inscrit au tableau de l’Ordre' };
// Direction du groupe
const DIRECTION = { president: 'Président du conseil', delegue: 'Administrateur délégué unique', administrateurs: ['Président du conseil', 'Administrateur délégué unique', 'Administrateur sans délégation'], assemblee2025: jour(2026, 6, 10), arrete2025: jour(2026, 3, 24), arrete2026: jour(2027, 3, 25), assemblee2026: jour(2027, 6, 10) };
// Assurance accidents du travail (loi n° 636) : taux fictif de démonstration, plus la contribution au fonds complémentaire (3 % de la prime)
const ACCIDENTS = { taux: 2.4, fonds: 3 };

// --- Paie : 39 h par semaine, 169 h par mois. Taux relevés par recherche, à valider (voir MENTIONS.md)
const SALARIES = [['Alix Montferran', 'Responsable administratif et financier', 'Cadre', 5200, '02/05/2016'], ['Sacha Brévaine', 'Acheteur', 'Agent de maîtrise', 3600, '14/09/2018'], ['Morgan Estival', 'Responsable de réception', 'Agent de maîtrise', 3100, '03/02/2019'], ['Robin Castellane', 'Boucher qualifié', 'Ouvrier', 2950, '06/01/2020'], ['Dominique Aurenge', 'Boucher qualifié', 'Ouvrier', 2700, '18/10/2021'], ['Claude Verdanne', 'Chauffeur-livreur', 'Ouvrier', 2650, '04/04/2022'], ['Frédérique Salvane', 'Vendeur en boutique', 'Employé', 2500, '12/09/2022'], ['Yaël Combrune', 'Préparateur de commandes', 'Employé', 2450, '09/01/2023'], ['Ange Tavernel', 'Vendeur en boutique', 'Employé', 2350, '01/07/2024']]
  .map(([nom, emploi, categorie, brut, entree], i) => ({ mat: 'S' + p2(i + 1), nom, emploi, categorie, brut, entree }));
function bareme(m) { const n = m >= 10; return { smic: m >= 12 ? 12.51 : m >= 6 ? 12.31 : 12.02, heures: 169, cot: [
  { code: 'CCSS', lib: 'CCSS – maladie, famille, OMT, CGCS', plafond: n ? 10000 : 9800, sal: 0, pat: 13.45 }, { code: 'CAR', lib: 'CAR – retraite de base', plafond: n ? 6276 : 6112, sal: 6.85, pat: n ? 8.39 : 8.33 },
  { code: 'CMRC', lib: 'CMRC – retraite complémentaire T1', plafond: n ? 4067 : 3971, sal: 4.008, pat: 6.012 }, { code: 'CMRC2', lib: 'CMRC – retraite complémentaire T2', plancher: n ? 4067 : 3971, plafond: n ? 32536 : 31768, sal: 9.716, pat: 14.574 }, { code: 'CHOM', lib: 'Assurance chômage', plafond: 16020, sal: 2.4, pat: 4 }] }; }
function paie(m) { const b = bareme(m || 1); const l = SALARIES.map((s) => { const cot = b.cot.map((c) => { const base = cent(Math.max(0, Math.min(s.brut, c.plafond) - (c.plancher || 0))); return { ...c, base, ms: cent(base * c.sal / 100), mp: cent(base * c.pat / 100) }; }).filter((c) => c.base > 0);
    const sal = somme(cot, (c) => c.ms), pat = somme(cot, (c) => c.mp), ind = cent(s.brut * 0.05); return { ...s, cot, ind, sal, pat, net: cent(s.brut - sal + ind) }; });
  const t = (k) => somme(l, (x) => x[k]); return { mois: m, l, bareme: b, brut: t('brut'), ind: t('ind'), sal: t('sal'), pat: t('pat'), net: t('net'), charges: cent(t('sal') + t('pat')), cout: cent(t('brut') + t('ind') + t('pat')), versement: ouvre(jour(AN, m || 1, 26)) }; }

// --- Plan de comptes utilisé
const PLAN = { 101000: 'Capital social', 106100: 'Réserve statutaire', 110000: 'Report à nouveau', 120000: 'Résultat de l’exercice précédent', 164000: 'Emprunt bancaire 4471', 207000: 'Fonds de commerce', 215400: 'Matériel professionnel', 218100: 'Agencements', 218200: 'Matériel de transport', 218300: 'Matériel informatique', 261000: 'Titres de participation', 281540: 'Amortissement du matériel professionnel', 281810: 'Amortissement des agencements', 281820: 'Amortissement du matériel de transport', 281830: 'Amortissement du matériel informatique', 370000: 'Stocks de marchandises', 401000: 'Fournisseurs', 408100: 'Fournisseurs, factures non parvenues', 411000: 'Clients', 421000: 'Personnel, rémunérations dues', 421500: 'Personnel, notes de frais', 431000: 'Caisses sociales', 445510: 'TVA à décaisser', 445660: 'TVA déductible', 445640: 'TVA déductible en attente de paiement', 445670: 'Crédit de TVA à reporter', 445710: 'TVA collectée', 445860: 'TVA sur factures non parvenues', 486000: 'Charges constatées d’avance', 487000: 'Produits constatés d’avance', 512001: 'Banque, compte 01', 512002: 'Banque, compte 02', 512003: 'Banque, compte 03', 580000: 'Virements internes',
  602600: 'Emballages', 603700: 'Variation des stocks', 604000: 'Prestations d’abattage et de découpe', 606100: 'Énergie et carburant', 606300: 'Petit équipement et hygiène', 606400: 'Fournitures administratives', 607000: 'Achats de marchandises', 611000: 'Entretien du linge', 613200: 'Loyer de l’entrepôt', 615000: 'Entretien et réparations', 616000: 'Assurances', 616100: 'Assurance accidents du travail', 622600: 'Honoraires', 624100: 'Transports sur achats', 625100: 'Déplacements', 625700: 'Réceptions', 626000: 'Télécommunications', 627000: 'Services bancaires', 628000: 'Abonnements logiciels', 641000: 'Salaires bruts', 641400: 'Indemnité monégasque de 5 %', 645000: 'Charges patronales', 658000: 'Arrondis de TVA (perte)', 661000: 'Intérêts d’emprunt', 681100: 'Dotations aux amortissements', 706000: 'Prestations de services', 707000: 'Ventes de marchandises', 707100: 'Ventes au comptoir', 758000: 'Arrondis de TVA (gain)' };
// Compte de charge et régime de TVA de chaque fournisseur, dans l'ordre F01 à F20. s : prestataire de services, TVA déductible au paiement (Code des taxes, art. 40 et 42)
const CHARGE = ['607000', '604000s', '615000', '624100s', '607000', '607000', '607000', '607000', '607000', '607000', '602600', '606300', '606300', '611000s', '606300', '607000', '607000', '607000', '607000', '607000'];
const immobilisable = (l) => l.un === 'pce' && l.pu >= 800; // équipement durable
const IMMOS = [['207000', 'Fonds de commerce, boutique du quai', '15/03/2012', 80000, 0, 0], ['218100', 'Agencement de la boutique', '10/06/2017', 72000, 15, 41040], ['218100', 'Chambre froide de l’entrepôt', '04/02/2021', 48000, 15, 15680], ['215400', 'Ligne de découpe', '18/01/2019', 96000, 10, 66720], ['215400', 'Cave d’affinage', '07/09/2020', 54000, 10, 28710], ['215400', 'Machine sous vide', '22/11/2022', 36000, 8, 13980], ['218200', 'Fourgon frigorifique 1', '05/05/2021', 34000, 6, 26365], ['218200', 'Fourgon frigorifique 2', '12/04/2023', 30000, 6, 13610], ['218300', 'Caisses et serveur', '01/10/2023', 18000, 4, 10125]]
  .map(([compte, lib, date, brut, duree, amort], i) => ({ no: 'IMM-' + String(i + 1).padStart(3, '0'), compte, lib, date: jour(+date.slice(6), +date.slice(3, 5), +date.slice(0, 2)), brut, duree, amort }));
const RESULTAT0 = 164380.15; // bénéfice de l'exercice 2025, affecté par l'assemblée de juin 2026
const compteAmort = { 215400: '281540', 218100: '281810', 218200: '281820', 218300: '281830' };
const PRET = { no: '4471', mensualite: 2840.12, taux: 3.1, restant: 128070, objet: 'Agencement de l’entrepôt', mois: 48 };

module.exports = function compta({ chaine, moisDe, banques }) {
  const nums = Object.keys(moisDe).sort(), CH = nums.map(chaine), achats = CH.filter((c) => c.achat), ventes = CH.filter((c) => !c.achat);
  const memo = {}, une = (k, f) => memo[k] || (memo[k] = f());
  const moisDe2 = (d) => (d.getUTCFullYear() - AN) * 12 + d.getUTCMonth() + 1; // 13 = janvier 2027

  // --- Opérations bancaires. d : date sur le relevé ; dc : date en comptabilité
  const base = () => une('base', () => {
    const o = { '01': [], '02': [], '03': [] }, add = (c, d, lib, det, m, type, x = {}) => o[c].push({ cpt: c, d, dc: d, lib, det, m: cent(m), type, ...x });
    for (const c of CH) { if (c.achat) add('01', c.d.paie, `VIR SEPA EMIS ${c.tiers.court.toUpperCase()}`, `REF ${c.no.facture} ${c.no.vir}`, -c.regle, 'fournisseur', { ref: c.num, chaine: c, dc: plus(c.d.paie, -2) }); // enregistré à l'ordre de virement
      else add('02', c.d.paie, `VIR SEPA RECU ${c.tiers.nom.toUpperCase()}`, `MOTIF ${c.no.facture}`, c.regle, 'client', { ref: c.num, chaine: c }); }
    for (let m = 0; m <= 12; m++) { const r = rng('banque' + m), v = (a, b) => cent(r.int(a * 100, b * 100) / 100), j = (n) => ouvre(jour(AN, m, n));
      { let f = finMois(m); while ([0, 6].includes(f.getUTCDay())) f = plus(f, -1); add('02', ouvre(plus(f, 3)), 'REMISE DE CHEQUES', `BORDEREAU ${5100 + m} 2 CHEQUES`, rng('cheques' + m).int(42000, 190000) / 100, 'comptoir', { dc: f }); }
      if (!m) continue; const v1 = r.int(28, 46) * 1000, v2 = 44000;
      add('02', j(5), 'VIR INTERNE EMIS', 'VERS COMPTE 01 APPRO FOURNISSEURS', -v1, 'interne'); add('01', j(5), 'VIR INTERNE RECU', 'DU COMPTE 02 APPRO FOURNISSEURS', v1, 'interne');
      add('02', j(24), 'VIR INTERNE EMIS', 'VERS COMPTE 03 PAIE', -v2, 'interne'); add('03', j(24), 'VIR INTERNE RECU', 'DU COMPTE 02 PAIE', v2, 'interne');
      for (const dd of [2, 7, 12, 17, 22, 27]) add('02', j(dd), 'REMISE CARTES BANCAIRES', `TPE 0${r.int(1, 4)} NB OPER ${r.int(28, 140)}`, v(3900, 11800), 'comptoir');
      add('02', j(11), 'REMISE DE CHEQUES', `BORDEREAU ${r.int(4100, 4999)} 3 CHEQUES`, v(900, 4200), 'comptoir'); add('02', jour(AN, m, 25), 'COMMISSION MONETIQUE', '', -v(110, 290), 'monetique');
      add('01', j(15), 'FRAIS TENUE DE COMPTE', '', -18.5, 'frais'); add('01', j(20), `PRLV SEPA ECHEANCE PRET ${PRET.no}`, 'CAPITAL ET INTERETS', -PRET.mensualite, 'pret');
      add('03', paie(m).versement, 'VIR SALAIRES', `LOT PAIE ${p2(m)}/${AN} ${SALARIES.length} BENEFICIAIRES`, -paie(m).net, 'salaires');
      add('03', j(15), 'PRLV CAISSES SOCIALES', `PERIODE ${p2(m === 1 ? 12 : m - 1)}`, -paie(m - 1).charges, 'charges');
      add('03', j(3), 'PRLV LOYER ENTREPOT B', `FILIALE ENTREPOTS LOY-26-${p2(m)}`, -3150, 'loyer'); add('03', j(9), 'PRLV ENERGIE', `CONTRAT 48210 PERIODE ${p2(m === 1 ? 12 : m - 1)}`, -v(640, 1480), 'energie'); add('03', j(13), 'PRLV TELECOM', '', -v(118, 164), 'telecom'); add('03', j(18), 'CB CARBURANT', 'CARTE 00X4', -v(62, 118), 'carburant'); add('03', j(21), 'CB PEAGE', 'CARTE 00X4', -v(9, 46), 'peage');
      add('03', ouvre(jour(AN, m, 28)), 'VIR REMBT NOTE DE FRAIS', `NDF-${p2(m)}-07 S BREVAINE`, -somme(calculFrais(m), (x) => x.ttc), 'ndf', { dc: jour(AN, m, 28) });
      if (m === 1) add('03', jour(AN, 1, 15), 'PRLV ASSURANCE ACCIDENTS TRAVAIL', 'POLICE AT-60418 EXERCICE 2026', -accidents().total, 'accidents');
      if (m === 3) add('03', jour(AN, 3, 31), 'PRLV ASSURANCE MULTIRISQUE', 'PERIODE 01/04/2026 AU 31/03/2027', -5400, 'assurance'); if (m === 9) add('03', jour(AN, 9, 1), 'PRLV ABONNEMENT LOGICIEL', 'PERIODE 01/09/2026 AU 31/08/2027', -1440, 'logiciel'); }
    return o; });

  const accidents = () => { const assiette = somme(SALARIES, (s) => s.brut * 12), prime = cent(assiette * ACCIDENTS.taux / 100), fonds = cent(prime * ACCIDENTS.fonds / 100); return { assiette, prime, fonds, total: cent(prime + fonds), ...{ taux: ACCIDENTS.taux, tauxFonds: ACCIDENTS.fonds } }; };

  // --- TVA d'un mois : collectée par taux, déductible, montant dû arrondi à l'euro (Code des taxes, art. 41)
  const TVA0 = { due: 2916 };
  const regimeS = (c) => /s$/.test(CHARGE[+c.tiers.code.slice(1) - 1]);
  const tva = (m) => une('tva' + m, () => { const col = {}, ded = [], C1 = (t, b, x, s) => { const k = (col[t] = col[t] || { taux: +t, base: 0, montant: 0, factures: 0, comptoir: 0 }); k.base = cent(k.base + b); k.montant = cent(k.montant + x); k[s] = cent(k[s] + x); };
    for (const c of ventes) { if (c.mois === m) for (const t of c.tot.tva) C1(t.taux, t.base, t.montant, 'factures'); if (c.av && moisDe2(plus(c.d.facture, 7)) === m) for (const t of c.av.tot.tva) C1(t.taux, -t.base, -t.montant, 'factures'); }
    for (const x of base()['02']) if (x.type === 'comptoir' && moisDe2(x.dc) === m) { const h = cent(x.m / 1.055); C1(5.5, h, cent(x.m - h), 'comptoir'); }
    const D = (lib, montant, nature) => ded.push({ lib, montant: cent(montant), nature });
    for (const c of achats) { const im = somme(c.L.filter(immobilisable), (l) => l.ht * l.tva / 100);
      if (regimeS(c)) { if (moisDe2(plus(c.d.paie, -2)) === m) D(`${c.no.facture} ${c.tiers.court}, payée`, c.tot.mt - (c.av ? c.av.tot.mt : 0), 'services'); continue; }
      if (c.mois === m) { D(`${c.no.facture} ${c.tiers.court}`, c.tot.mt - im, 'biens'); if (im) D(`${c.no.facture} ${c.tiers.court}, équipement`, im, 'immobilisations'); }
      if (c.av && moisDe2(plus(c.d.facture, 7)) === m) D(`Avoir ${c.no.avoir} ${c.tiers.court}`, -c.av.tot.mt, 'biens'); }
    for (const x of base()['03']) if (moisDe2(x.dc) === m && TTC20.includes(x.type)) D(x.lib, -x.m - cent(-x.m / 1.2), 'frais');
    for (const f of calculFrais(m)) if (f.cat !== 'Taxi') D(`Note de frais, ${f.cat.toLowerCase()}`, f.mt, 'frais'); // transport de personnes : TVA non déductible (annexe, art. A-73)
    const collectee = Object.values(col).sort((a, b) => a.taux - b.taux).map((k) => ({ ...k, baseR: Math.round(k.base), montantR: Math.round(k.montant) })), N = ['biens', 'services', 'immobilisations', 'frais'].map((n) => { const x = somme(ded.filter((d) => d.nature === n), (d) => d.montant); return { nature: n, montant: x, montantR: Math.round(x) }; });
    const brute = somme(collectee, (k) => k.montantR), deduc = somme(N, (k) => k.montantR), report = m > 1 ? tva(m - 1).credit : 0, net = brute - deduc - report;
    return { mois: m, collectee, deductible: N, detail: ded, brute, deduc, report, due: Math.max(0, net), credit: Math.max(0, -net), depot: ouvre(jour(AN, m + 1, 19)), paiement: ouvre(jour(AN, m + 1, 20)) }; });
  const TTC20 = ['loyer', 'telecom', 'carburant', 'peage', 'energie', 'logiciel'];

  // Relevés : opérations de 2026, avec le paiement de la TVA du mois précédent
  const operations = () => une('ops', () => { const b = base(), o = {}; for (const k in b) o[k] = [...b[k]];
    for (let m = 1; m <= 12; m++) { const due = m === 1 ? TVA0.due : tva(m - 1).due; if (due) { const d = ouvre(jour(AN, m, 20)); o['01'].push({ cpt: '01', d, dc: d, lib: 'PRLV DIRECTION DES SERVICES FISCAUX', det: `TVA PERIODE ${p2(m === 1 ? 12 : m - 1)}/${m === 1 ? AN - 1 : AN}`, m: -due, type: 'tva' }); } }
    for (const k in o) o[k].sort((x, y) => x.d - y.d || (x.lib < y.lib ? -1 : 1)); return o; });
  function releve(cpt, mois) { const o = operations()[cpt].filter((x) => x.d.getUTCFullYear() === AN); let s = COMPTES[cpt].solde; for (const x of o) if (moisDe2(x.d) < mois) s = cent(s + x.m);
    const l = o.filter((x) => moisDe2(x.d) === mois), deb = somme(l.filter((x) => x.m < 0), (x) => -x.m), cre = somme(l.filter((x) => x.m > 0), (x) => x.m);
    return { cpt, mois, compte: COMPTES[cpt], ouverture: s, l, deb, cre, cloture: cent(s + cre - deb), iban: O.iban('compte' + +cpt, 'BNP') }; }

  // --- Emprunt, amortissements, stocks, factures non parvenues
  const pret = () => une('pret', () => { let r = PRET.restant; return Array.from({ length: 12 }, (_, i) => { const int = cent(r * PRET.taux / 1200), cap = cent(PRET.mensualite - int), avant = r; r = cent(r - cap); return { mois: i + 1, avant, interets: int, capital: cap, apres: r }; }); });
  const immobilisations = () => une('immos', () => { const n = []; for (const c of achats) for (const l of c.L.filter(immobilisable)) n.push({ compte: '215400', lib: l.des, date: c.d.bl, brut: l.ht, duree: 8, amort: 0, facture: c.no.facture, fournisseur: c.tiers.nom, qte: l.q });
    n.sort((a, b) => a.date - b.date); return [...IMMOS, ...n.map((x, i) => ({ ...x, no: 'IMM-' + String(IMMOS.length + i + 1).padStart(3, '0') }))].map((x) => { const dot = Array.from({ length: 12 }, (_, i) => { if (!x.duree || finMois(i + 1) < x.date) return 0; const mens = x.brut / x.duree / 12, j = moisDe2(x.date) === i + 1 ? (30 - Math.min(30, x.date.getUTCDate()) + 1) / 30 : 1; return cent(mens * j); }); const total = Math.min(somme(dot, (y) => y), cent(x.brut - x.amort)); return { ...x, dot, dotation: total, cumul: cent(x.amort + total), net: cent(x.brut - x.amort - total) }; }); });
  // Onze références suivies en stock ; entrées et sorties mensuelles, coût unitaire constant
  const ART = [...C.VENTES.viandes, ...C.VENTES.selection].map(([ref, des, sub, un, pu, tv]) => ({ ref, des, sub, un, cout: cent(pu * 0.58), seuil: 0 }));
  const stocks = (m) => une('stock' + m, () => { const l = ART.map((a) => { const niveau = (k) => rng('stock' + a.ref + k).int(...(a.cout > 60 ? [6, 24] : [35, 160])), avant = niveau(m - 1), fin = niveau(m), r = rng('sortie' + a.ref + m); const vendu = somme(ventes.filter((c) => c.mois === m).flatMap((c) => c.L).filter((x) => x.ref === a.ref), (x) => x.q); let sorties = cent(vendu + r.int(10, 60)); if (fin - avant + sorties < 0) sorties = cent(avant - fin); const seuil = a.cout > 60 ? 10 : 60;
      return { ...a, avant, entrees: cent(fin - avant + sorties), sorties, vendu, fin, seuil, valeur: cent(fin * a.cout), commander: fin < seuil ? seuil * 2 - fin : 0 }; }); return { mois: m, l, valeur: somme(l, (x) => x.valeur) }; });
  const fnp = (m) => une('fnp' + m, () => { const e = base()['03'].find((x) => x.type === 'energie' && moisDe2(x.d) === m + 1), ttc = e ? -e.m : 986.4, L = [{ lib: `Énergie, consommation ${/^[ao]/.test(O.MOIS[(m + 11) % 12]) ? 'd’' : 'de '}${O.MOIS[(m + 11) % 12]}`, tiers: GENERAUX.energie.nom, compte: '606100', ht: cent(ttc / 1.2), base: 'Relevé de compteur' }];
    if (m >= 1) L.push({ lib: 'Honoraires du cabinet comptable, cumul', tiers: GENERAUX.cabinet.nom, compte: '622600', ht: 850 * m, base: 'Lettre de mission' }, { lib: 'Honoraires des commissaires aux comptes, cumul', tiers: 'Commissaires aux comptes', compte: '622600', ht: 400 * m, base: 'Budget d’honoraires' });
    return { mois: m, l: L.map((x) => ({ ...x, tva: cent(x.ht * 0.2), ttc: cent(x.ht * 1.2) })), get ht() { return somme(this.l, (x) => x.ht); }, get tva() { return somme(this.l, (x) => x.tva); }, get ttc() { return somme(this.l, (x) => x.ttc); } }; });
  const pcaSource = () => ventes.filter((c) => c.mois === 12 && c.L.some((l) => /semaine/.test(l.sub))).pop();
  const rattachements = () => { const c = pcaSource(), l = c && c.L.find((x) => /semaine/.test(x.sub)); return [{ sens: 'charge', compte: '616000', lib: 'Assurance multirisque', debut: jour(AN, 4, 1), fin: jour(AN + 1, 3, 31), total: 5400, exercice: 4050, report: 1350, piece: 'Avis d’échéance' }, { sens: 'charge', compte: '628000', lib: 'Abonnement logiciel', debut: jour(AN, 9, 1), fin: jour(AN + 1, 8, 31), total: 1200, exercice: 400, report: 800, piece: 'Facture annuelle' }, ...(c ? [{ sens: 'produit', compte: '706000', lib: `${l.des}, ${c.tiers.nom}`, debut: jour(AN, 12, 16), fin: jour(AN + 1, 1, 15), total: l.ht, exercice: cent(l.ht - cent(l.ht / 2)), report: cent(l.ht / 2), piece: c.no.facture }] : [])]; };

  // --- Journal : écritures équilibrées, dans l'ordre des dates
  const journal = () => une('journal', () => { const J = []; let n = 0;
    const E = (d, jnl, piece, lib, lignes) => { const L = lignes.filter((l) => l[1]).map(([compte, m, aux]) => ({ compte: String(compte), aux: aux || '', debit: m > 0 ? cent(m) : 0, credit: m < 0 ? cent(-m) : 0 })); const e = somme(L, (l) => l.debit - l.credit); if (Math.abs(e) > 0.004) throw new Error(`Écriture déséquilibrée ${piece} ${lib} ${e}`); J.push({ no: ++n, d, jnl, piece, lib, l: L }); };
    // À nouveaux
    const imm = {}; for (const x of IMMOS) { imm[x.compte] = (imm[x.compte] || 0) + x.brut; if (x.amort) imm[compteAmort[x.compte]] = (imm[compteAmort[x.compte]] || 0) - x.amort; } const f0 = fnp(0), chq = base()['02'].find((x) => moisDe2(x.dc) < 1), p0 = paie(0);
    const an = [...Object.entries(imm), ['261000', FILIALE.titres], ['370000', stocks(0).valeur], ['512001', COMPTES['01'].solde], ['512002', cent(COMPTES['02'].solde + chq.m)], ['512003', COMPTES['03'].solde], ['445860', f0.tva], ['408100', -f0.ttc], ['101000', -300000], ['106100', -30000], ['164000', -PRET.restant], ['431000', -p0.charges], ['445510', -TVA0.due]]; an.push(['120000', -RESULTAT0]); an.push(['110000', -somme(an, (x) => x[1])]); E(jour(AN, 1, 1), 'AN', 'AN 2026', 'À nouveaux', an);
    E(DIRECTION.assemblee2025, 'OD', 'AGO 2026', 'Affectation du résultat 2025 au report à nouveau', [['120000', RESULTAT0], ['110000', -RESULTAT0]]);
    for (const c of achats) { const a = CHARGE[+c.tiers.code.slice(1) - 1].slice(0, 6), im = somme(c.L.filter(immobilisable), (l) => l.ht), t = regimeS(c) ? '445640' : '445660'; E(c.d.facture, 'AC', c.no.facture, c.tiers.court, [['215400', im], [a, cent(c.tot.ht - im)], [t, c.tot.mt], ['401000', -c.tot.ttc, c.tiers.code]]);
      if (c.av) E(plus(c.d.facture, 7), 'AC', c.no.avoir, 'Avoir ' + c.tiers.court, [['401000', c.av.tot.ttc, c.tiers.code], [a, -c.av.tot.ht], [t, -c.av.tot.mt]]); }
    for (const c of ventes) { const s = ['viandes', 'selection'].includes(c.tiers.style.ens) ? '707000' : '706000'; E(c.d.facture, 'VE', c.no.facture, c.tiers.nom, [['411000', c.tot.ttc, c.tiers.code], [s, -c.tot.ht], ['445710', -c.tot.mt]]); if (c.av) E(plus(c.d.facture, 7), 'VE', c.no.avoir, 'Avoir ' + c.tiers.nom, [[s, c.av.tot.ht], ['445710', c.av.tot.mt], ['411000', -c.av.tot.ttc, c.tiers.code]]); }
    for (const k in operations()) for (const x of operations()[k]) { if (moisDe2(x.dc) < 1 || moisDe2(x.dc) > 12) continue; const b = '5120' + k, m = x.m, h = cent(-m / 1.2), T = (cpt) => [[b, m], [cpt, h], ['445660', cent(-m - h)]]; let L;
      switch (x.type) { case 'fournisseur': { const c = x.chaine; L = [[b, m], ['401000', -m, c.tiers.code]]; if (regimeS(c)) { const t = cent(c.tot.mt - (c.av ? c.av.tot.mt : 0)); L.push(['445660', t], ['445640', -t]); } break; }
        case 'client': L = [[b, m], ['411000', -m, x.chaine.tiers.code]]; break; case 'interne': L = [[b, m], ['580000', -m]]; break; case 'comptoir': { const e = cent(m / 1.055); L = [[b, m], ['707100', -e], ['445710', -cent(m - e)]]; break; }
        case 'monetique': case 'frais': L = [[b, m], ['627000', -m]]; break; case 'pret': { const p = pret()[moisDe2(x.d) - 1]; L = [[b, m], ['164000', p.capital], ['661000', p.interets]]; break; } case 'salaires': L = [[b, m], ['421000', -m]]; break; case 'charges': L = [[b, m], ['431000', -m]]; break; case 'tva': L = [[b, m], ['445510', -m]]; break; case 'ndf': L = [[b, m], ['421500', -m]]; break; case 'assurance': L = [[b, m], ['616000', -m]]; break; case 'accidents': L = [[b, m], ['616100', -m]]; break;
        case 'loyer': L = T('613200'); break; case 'energie': L = T('606100'); break; case 'telecom': L = T('626000'); break; case 'carburant': L = T('606100'); break; case 'peage': L = T('625100'); break; case 'logiciel': L = T('628000'); break; }
      E(x.dc, 'B' + k[1], x.ref || `R${k}-${p2(Math.min(12, moisDe2(x.d)))}`, (x.lib + ' ' + x.det).trim(), L); }
    for (let m = 1; m <= 12; m++) { const f = finMois(m), p = paie(m), t = tva(m), P = p2(m) + '/' + AN;
      E(f, 'OD', 'PAIE ' + P, 'Journal de paie', [['641000', p.brut], ['641400', p.ind], ['645000', p.pat], ['421000', -p.net], ['431000', -p.charges]]);
      const F = calculFrais(m); E(jour(AN, m, 28), 'OD', `NDF-${p2(m)}-07`, 'Note de frais', [...F.map((x) => [x.compte, x.cat === 'Taxi' ? x.ttc : x.ht]), ['445660', somme(F.filter((x) => x.cat !== 'Taxi'), (x) => x.mt)], ['421500', -somme(F, (x) => x.ttc)]]);
      const g = {}; for (const x of immobilisations()) if (x.dot[m - 1]) g[compteAmort[x.compte]] = cent((g[compteAmort[x.compte]] || 0) + x.dot[m - 1]); E(f, 'OD', 'AMORT ' + P, 'Dotations aux amortissements', [['681100', somme(Object.values(g), (x) => x)], ...Object.entries(g).map(([k, v]) => [k, -v])]);
      const ds = cent(stocks(m).valeur - stocks(m - 1).valeur); E(f, 'OD', 'STOCK ' + P, 'Variation des stocks', [['370000', ds], ['603700', -ds]]);
      const a = fnp(m - 1), b = fnp(m); E(jour(AN, m, 1), 'OD', 'EXT FNP ' + P, 'Extourne des factures non parvenues', [['408100', a.ttc], ['445860', -a.tva], ...a.l.map((x) => [x.compte, -x.ht])]); E(f, 'OD', 'FNP ' + P, 'Factures non parvenues', [...b.l.map((x) => [x.compte, x.ht]), ['445860', b.tva], ['408100', -b.ttc]]);
      const col = somme(t.collectee, (x) => x.montant), de = somme(t.deductible, (x) => x.montant), q = cent(col - de - t.report - t.due + t.credit); E(f, 'OD', 'TVA ' + P, 'Liquidation de la TVA', [['445710', col], ['445660', -de], ['445670', -t.report], ['445510', -t.due], ['445670', t.credit], [q > 0 ? '758000' : '658000', -q]]); }
    for (const x of rattachements()) E(finMois(12), 'OD', 'CUT-OFF', x.lib, x.sens === 'charge' ? [['486000', x.report], [x.compte, -x.report]] : [[x.compte, x.report], ['487000', -x.report]]);
    const ord = { AN: 0, OD: 2 }; return J.sort((a, b) => a.d - b.d || (ord[a.jnl] ?? 1) - (ord[b.jnl] ?? 1) || a.no - b.no).map((e, i) => ({ ...e, no: i + 1 })); });
  const ecritures = (m) => journal().filter((e) => moisDe2(e.d) === m);

  // --- Balance cumulée à la fin du mois m
  const balance = (m) => une('bal' + m, () => { const B = {}; for (const e of journal()) { const k = moisDe2(e.d); if (k > m) continue; for (const l of e.l) { const b = (B[l.compte] = B[l.compte] || { compte: l.compte, lib: PLAN[l.compte], ouv: 0, debit: 0, credit: 0, moisD: 0, moisC: 0 }); if (e.jnl === 'AN') b.ouv = cent(b.ouv + l.debit - l.credit); else { b.debit = cent(b.debit + l.debit); b.credit = cent(b.credit + l.credit); if (k === m) { b.moisD = cent(b.moisD + l.debit); b.moisC = cent(b.moisC + l.credit); } } } }
    const l = Object.values(B).sort((a, b) => a.compte - b.compte).map((b) => ({ ...b, solde: cent(b.ouv + b.debit - b.credit) })); return { mois: m, l, totD: somme(l, (x) => Math.max(0, x.solde)), totC: somme(l, (x) => Math.max(0, -x.solde)), debit: somme(l, (x) => x.debit), credit: somme(l, (x) => x.credit) }; });
  const solde = (cpt, m) => { const b = balance(m).l.find((x) => x.compte === String(cpt)); return b ? b.solde : 0; };
  // Résultat cumulé (cumul) ou du seul mois, par grandes masses ; charges et produits positifs
  const resultat = (m, cumul = true) => { const s = (pre) => { const f = (k) => k < 1 ? 0 : somme(balance(k).l.filter((x) => pre.some((p) => x.compte.startsWith(p))), (x) => x.solde); return cent(f(m) - (cumul ? 0 : f(m - 1))); };
    const r = { ventes: -s(['707']), prestations: -s(['706']), achats: s(['601', '602', '604', '606300', '607']), variation: s(['603']), externes: cent(s(['606100', '606400', '61', '62'])), personnel: s(['64']), dotations: s(['68']), financier: s(['66']), autresProduits: -s(['75']), autresCharges: s(['65']) }; r.ca = cent(r.ventes + r.prestations); r.marge = cent(r.ca - r.achats - r.variation); r.ebe = cent(r.marge - r.externes - r.personnel); r.exploitation = cent(r.ebe - r.dotations + r.autresProduits - r.autresCharges); r.net = cent(r.exploitation - r.financier); return r; };

  // --- États dérivés
  const ouvertes = (L, m) => { const f = finMois(m); return L.filter((c) => c.d.facture <= f && (c.achat ? plus(c.d.paie, -2) : c.d.paie) > f).map((c) => { const av = c.av && plus(c.d.facture, 7) <= f ? c.av.tot.ttc : 0; return { chaine: c, solde: cent(c.tot.ttc - av), avoir: av, retard: Math.max(0, Math.round((f - c.d.ech) / 864e5)) }; }); };
  const agee = (m) => { const l = ouvertes(ventes, m).map((x) => ({ ...x, tranche: x.retard === 0 ? 0 : x.retard <= 30 ? 1 : x.retard <= 60 ? 2 : 3 })); return { mois: m, l, tranches: ['Non échu', '1 à 30 jours', '31 à 60 jours', 'Plus de 60 jours'].map((lib, i) => ({ lib, montant: somme(l.filter((x) => x.tranche === i), (x) => x.solde) })), total: somme(l, (x) => x.solde) }; };
  const dettes = (m) => ouvertes(achats, m);
  const avoirsOuverts = (m) => { const f = finMois(m); return achats.filter((c) => c.av && plus(c.d.facture, 7) <= f).map((c) => ({ chaine: c, date: plus(c.d.facture, 7), montant: c.av.tot.ttc, impute: plus(c.d.paie, -2) <= f ? plus(c.d.paie, -2) : null })); };
  const avoirsAttendus = (m) => { const f = finMois(m); return achats.filter((c) => c.av && plus(c.d.facture, 3) <= f && plus(c.d.facture, 7) > f); };
  const rapprochement = (cpt, m) => { const f = finMois(m), r = releve(cpt, m), all = operations()[cpt], compta = solde('5120' + cpt, m), nonReleve = all.filter((x) => x.dc <= f && x.d > f); const e = cent(r.cloture + somme(nonReleve, (x) => x.m) - compta); return { cpt, mois: m, releve: r, compta, suspens: nonReleve, pointees: r.l.length, ecart: e }; };
  const virements = (m) => { const l = operations()['01'].filter((x) => x.type === 'fournisseur' && moisDe2(x.d) === m); return { mois: m, l: l.map((x) => ({ chaine: x.chaine, date: x.d, ordre: x.dc, montant: -x.m, ref: x.chaine.no.vir })), total: somme(l, (x) => -x.m) }; };

  return { GENERAUX, COMMISSAIRES, DIRECTION, RESULTAT0, accidents, bareme, base, IMMOS, compteAmort, AN, COMPTES, FILIALE, PLAN, PRET, SALARIES, CH, achats, ventes, finMois, moisDe: moisDe2, somme, chargeDe: (c) => CHARGE[+c.tiers.code.slice(1) - 1].slice(0, 6), releve, operations, paie, tva, TVA0, pret, immobilisations, stocks, fnp, rattachements, journal, ecritures, balance, solde, resultat, agee, dettes, avoirsOuverts, avoirsAttendus, rapprochement, virements, frais: calculFrais };
};
Object.assign(module.exports, { calculFrais, COMPTES, FILIALE, PRET });
