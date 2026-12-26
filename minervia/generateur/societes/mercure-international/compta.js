// Moteur comptable : banque, paie, TVA, journal et balance. Tous les documents internes lisent ces chiffres,
// pour qu'une même somme se retrouve sur le relevé, le rapprochement, la balance, la TVA et les comptes annuels.
const O = require('../../lib/outils'), C = require('./catalogue'); const { rng, cent, jour, plus, ouvre, p2 } = O;
const AN = 2026, finMois = (m) => jour(AN, m + 1, 0), somme = (l, f) => cent(l.reduce((s, x) => s + f(x), 0));

// Neuf comptes dans trois banques. Clé : banque + numéro, comme dans le classeur (RIB BNP 01 → BNP01)
const COMPTES = { BNP01: { nom: 'Compte courant fournisseurs', solde: 246310.75 }, BNP02: { nom: 'Compte encaissements clients', solde: 468205.6 }, BNP03: { nom: 'Compte salaires et caisses sociales', solde: 71840.32 },
  BPCE01: { nom: 'Compte frais généraux et carte', solde: 44915.27 }, BPCE02: { nom: 'Compte TVA et emprunt', solde: 58730.14 }, BPCE03: { nom: 'Compte réserve de trésorerie', solde: 310000 },
  CMB01: { nom: 'Compte encaissements sport et mode', solde: 96480.9 }, CMB02: { nom: 'Compte transport et entreposage', solde: 32615.48 }, CMB03: { nom: 'Compte réserve d’investissement', solde: 150000 } };
const LIBRE = { BNP: 1, BPCE: 2, CMB: 3 }, compteBanque = (k) => `512${LIBRE[k.slice(0, -2)]}${k.slice(-2)}`; // BNP01 → 512101, CMB02 → 512302
const FILIALE = { nom: 'Filiale immobilière', denom: 'Filiale immobilière', activite: 'Location de locaux équipés', adresse: ['5 rue de Démonstration', '98000 Monaco'], capital: '200 000', rci: '00 S 07168', tva: 'FR 00 000 716 800', part: 90, titres: 180000, parts: 2000, nominal: 100, gerant: 'Gérant de la filiale', constituee: jour(2018, 9, 12), associes: [['Mercure International of Monaco SAM', 1800, 90], ['Associé B de la filiale', 100, 5], ['Associé C de la filiale', 100, 5]], adresseLocaux: 'Entrepôt, 6 rue de Démonstration', surface: 1400, loyerHT: 9800 };

// --- Notes de frais (les justificatifs sont dessinés dans speciaux.js)
const FRAIS = [['Restaurant', 'RESTAURANT', 10, 38, 126, '625700'], ['Parking', 'PARKING', 20, 6, 28, '625100'], ['Taxi', 'TAXI', 10, 18, 62, '625100'], ['Quincaillerie', 'QUINCAILLERIE', 20, 9, 64, '606300'], ['Carburant', 'STATION DE CARBURANT', 20, 45, 96, '606100']];
function calculFrais(mois) { const r = rng('mim-frais' + mois); return r.melange(FRAIS).slice(0, 4).map(([cat, ens, tva, a, b, compte]) => { const ttc = cent(r.int(a * 100, b * 100) / 100), ht = cent(ttc / (1 + tva / 100)); return { cat, ens, tva, compte, ttc, ht, mt: cent(ttc - ht), d: ouvre(jour(AN, mois, r.int(2, 24))), no: r.int(1000, 9999), h: `${r.int(8, 22)}:${p2(r.int(0, 59))}`, a: r.int(-5, 5) }; }).sort((x, y) => x.d - y.d); }

// --- Fournisseurs de frais généraux (hors F01 à F20) : une facture par prélèvement
const T0 = (nom, activite, adresse, capital, rci, tva, x) => ({ nom, denom: nom, activite, adresse: [adresse, '98000 Monaco'], capital, rci, tva, tel: '+377 00 00 7' + rci.slice(-1) + ' ' + rci.slice(-2), ...x });
const GENERAUX = {
  energie: T0('Fournisseur d’électricité', 'Fourniture d’électricité', '18 rue de Démonstration', '150 000', '00 S 03118', 'FR 00 000 311 800', { contrat: '51730' }),
  telecom: T0('Opérateur de télécommunications', 'Téléphonie et internet', '27 rue de Démonstration', '150 000', '00 S 03127', 'FR 00 000 312 700', { contrat: 'TEL-80941' }),
  carburant: T0('Station de carburant', 'Carburants', '19 rue de Démonstration', '150 000', '00 S 03219', 'FR 00 000 321 900', { contrat: 'Carte 00Y7' }),
  peage: T0('Société de péage', 'Badges et relevés de péage', '45 rue de Démonstration', '150 000', '00 S 03145', 'FR 00 000 314 500', { contrat: 'Badge 6038' }),
  fournitures: T0('Magasin de papeterie', 'Fournitures de bureau', '28 rue de Démonstration', '150 000', '00 S 03228', 'FR 00 000 322 800', { contrat: 'Compte 1187' }),
  logiciel: T0('Éditeur du logiciel commercial', 'Logiciels de gestion commerciale', '37 rue de Démonstration', '150 000', '00 S 03237', 'FR 00 000 323 700', { contrat: 'GC-4410' }),
  dechets: T0('Collecteur de déchets', 'Collecte de cartons, de films et de biodéchets', '46 rue de Démonstration', '150 000', '00 S 03246', 'FR 00 000 324 600', { contrat: 'DEC-208' }),
  controle: T0('Organisme de vérification', 'Vérification périodique d’équipements', '55 rue de Démonstration', '150 000', '00 S 03255', 'FR 00 000 325 500', { contrat: 'VP-0573' }),
  transport: T0('Transporteur routier', 'Transport de marchandises et livraison', '82 rue de Démonstration', '150 000', '00 S 03282', 'FR 00 000 328 200', { contrat: 'TR-2207' }),
  entreposage: T0('Entrepôt frigorifique extérieur', 'Entreposage sous température dirigée', '91 rue de Démonstration', '150 000', '00 S 03291', 'FR 00 000 329 100', { contrat: 'EF-0914' }),
  assurance: T0('Assureur multirisque', 'Assurances de dommages', '64 rue de Démonstration', '150 000', '00 S 03264', 'FR 00 000 326 400', { contrat: 'MRI-73150' }),
  accidents: T0('Assureur accidents du travail', 'Assurance accidents du travail', '73 rue de Démonstration', '150 000', '00 S 03273', 'FR 00 000 327 300', { contrat: 'AT-73151' }),
  cabinet: T0('Cabinet d’expertise comptable', 'Société d’expertise comptable inscrite au tableau de l’Ordre des experts-comptables de la Principauté de Monaco', '20 rue de Démonstration', '150 000', '00 S 05120', 'FR 00 000 512 000', { associes: ['Premier associé du cabinet', 'Second associé du cabinet'], mensuelHT: 1100 }),
};
// Commissaires aux comptes : experts-comptables indépendants du groupe et de son cabinet
const COMMISSAIRES = { titulaires: ['Premier commissaire aux comptes', 'Second commissaire aux comptes'], suppleant: 'Commissaire aux comptes suppléant', qualite: 'expert-comptable inscrit au tableau de l’Ordre', adresses: ['31 rue de Démonstration, 98000 Monaco', '32 rue de Démonstration, 98000 Monaco'], nommes: jour(2025, 6, 12), exercices: [2025, 2026, 2027], mensuelHT: 650 };
// Faits de société communs à toutes les pièces : ne jamais les redéfinir ailleurs
const DIRECTION = { president: 'Président du conseil', delegue: 'Administrateur délégué unique', administrateurs: ['Président du conseil', 'Administrateur délégué unique', 'Administrateur sans délégation'], assemblee2025: jour(2026, 6, 11), arrete2025: jour(2026, 3, 26), arrete2026: jour(2027, 3, 24), assemblee2026: jour(2027, 6, 9), assembleeExtra: jour(2025, 12, 16) };
const ACTIONNAIRES = [['Actionnaire A', 5500, 55], ['Actionnaire B', 3000, 30], ['Actionnaire C', 1000, 10], ['Actionnaire D', 500, 5]].map(([nom, actions, part], i) => ({ nom, actions, part, domicile: `${41 + i} rue de Démonstration, 98000 Monaco`, naissance: 'non renseignée' }));
// Bail de l'entrepôt signé avec la filiale ; siège loué par le même bailleur dans le même bail. Eau, entretien commun et assurance de l'immeuble compris ; l'électricité est au contrat de la société.
const SOCIETE = { constituee: jour(2009, 4, 8), actions: 10000, nominal: 100, bail: { signe: jour(2025, 12, 17), debut: jour(2026, 1, 1), fin: jour(2034, 12, 31), locaux: ['4 rue de Démonstration (siège et bureaux, 240 m²)', 'Entrepôt, 6 rue de Démonstration (stockage et quais, 1 400 m²)'] } };
// Assurance accidents du travail (loi n° 636) : taux fictif de démonstration, plus la contribution au fonds complémentaire (3 % de la prime)
const ACCIDENTS = { taux: 3.1, fonds: 3 };

// --- Paie : 39 h par semaine, 169 h par mois. Taux relevés par recherche, à valider (voir MENTIONS.md)
const SALARIES = [['Salarié matricule S01', 'Responsable administratif et financier', 'Cadre', 5500, '04/04/2011'], ['Salarié matricule S02', 'Directeur commercial', 'Cadre', 5900, '02/09/2013'], ['Salarié matricule S03', 'Acheteur', 'Agent de maîtrise', 3700, '05/03/2018'], ['Salarié matricule S04', 'Responsable de l’entrepôt', 'Agent de maîtrise', 3500, '14/01/2019'], ['Salarié matricule S05', 'Responsable de la qualité', 'Cadre', 4300, '06/05/2019'], ['Salarié matricule S06', 'Préparateur de commandes', 'Ouvrier', 2450, '07/09/2020'], ['Salarié matricule S07', 'Préparateur de commandes', 'Ouvrier', 2400, '15/03/2021'], ['Salarié matricule S08', 'Cariste', 'Ouvrier', 2550, '10/01/2022'], ['Salarié matricule S09', 'Chauffeur livreur', 'Ouvrier', 2600, '03/10/2022'], ['Salarié matricule S10', 'Assistant commercial', 'Employé', 2750, '02/10/2023'], ['Salarié matricule S11', 'Comptable', 'Employé', 3000, '08/01/2024']]
  .map(([nom, emploi, categorie, brut, entree], i) => ({ mat: 'S' + p2(i + 1), nom, emploi, categorie, brut, entree }));
function bareme(m) { const n = m >= 10; return { smic: m >= 12 ? 12.51 : m >= 6 ? 12.31 : 12.02, heures: 169, cot: [
  { code: 'CCSS', lib: 'CCSS – maladie, famille, OMT, CGCS', plafond: n ? 10000 : 9800, sal: 0, pat: 13.45 }, { code: 'CAR', lib: 'CAR – retraite de base', plafond: n ? 6276 : 6112, sal: 6.85, pat: n ? 8.39 : 8.33 },
  { code: 'CMRC', lib: 'CMRC – retraite complémentaire T1', plafond: n ? 4067 : 3971, sal: 4.008, pat: 6.012 }, { code: 'CMRC2', lib: 'CMRC – retraite complémentaire T2', plancher: n ? 4067 : 3971, plafond: n ? 32536 : 31768, sal: 9.716, pat: 14.574 }, { code: 'CHOM', lib: 'Assurance chômage', plafond: 16020, sal: 2.4, pat: 4 }] }; }
function paie(m) { const b = bareme(m || 1); const l = SALARIES.map((s) => { const cot = b.cot.map((c) => { const base = cent(Math.max(0, Math.min(s.brut, c.plafond) - (c.plancher || 0))); return { ...c, base, ms: cent(base * c.sal / 100), mp: cent(base * c.pat / 100) }; }).filter((c) => c.base > 0);
    const sal = somme(cot, (c) => c.ms), pat = somme(cot, (c) => c.mp), ind = cent(s.brut * 0.05); return { ...s, cot, ind, sal, pat, net: cent(s.brut - sal + ind) }; });
  const t = (k) => somme(l, (x) => x[k]); return { mois: m, l, bareme: b, brut: t('brut'), ind: t('ind'), sal: t('sal'), pat: t('pat'), net: t('net'), charges: cent(t('sal') + t('pat')), cout: cent(t('brut') + t('ind') + t('pat')), versement: ouvre(jour(AN, m || 1, 26)) }; }

// --- Plan de comptes utilisé
const PLAN = { 101000: 'Capital social', 106100: 'Réserve statutaire', 110000: 'Report à nouveau', 120000: 'Résultat de l’exercice précédent', 164000: 'Emprunt bancaire 6417', 205000: 'Logiciels', 215400: 'Matériel d’entrepôt et de froid', 218100: 'Agencements', 218200: 'Matériel de transport', 218300: 'Matériel informatique', 261000: 'Titres de participation', 280500: 'Amortissement des logiciels', 281540: 'Amortissement du matériel d’entrepôt et de froid', 281810: 'Amortissement des agencements', 281820: 'Amortissement du matériel de transport', 281830: 'Amortissement du matériel informatique', 370000: 'Stocks de marchandises', 401000: 'Fournisseurs', 408100: 'Fournisseurs, factures non parvenues', 409800: 'Fournisseurs, remises à obtenir', 411000: 'Clients', 421000: 'Personnel, rémunérations dues', 421500: 'Personnel, notes de frais', 431000: 'Caisses sociales', 445510: 'TVA à décaisser', 445660: 'TVA déductible', 445640: 'TVA déductible en attente de paiement', 445670: 'Crédit de TVA à reporter', 445710: 'TVA collectée', 445860: 'TVA sur factures non parvenues', 486000: 'Charges constatées d’avance', 487000: 'Produits constatés d’avance', 580000: 'Virements internes',
  ...Object.fromEntries(Object.entries(COMPTES).map(([k, c]) => [compteBanque(k), `Banque, ${k.slice(0, -2)} ${k.slice(-2)}`])),
  602200: 'Fournitures d’entrepôt', 602600: 'Emballages', 603700: 'Variation des stocks de marchandises', 606100: 'Énergie et carburant', 606300: 'Petit outillage', 606400: 'Fournitures administratives', 607000: 'Achats de marchandises', 609700: 'Remises obtenues des fournisseurs', 611000: 'Collecte des déchets', 613200: 'Loyer des locaux', 613500: 'Entreposage extérieur', 615000: 'Entretien et réparations', 616000: 'Assurances', 616100: 'Assurance accidents du travail', 617000: 'Vérifications périodiques', 622600: 'Honoraires', 624200: 'Transports sur ventes', 625100: 'Déplacements', 625700: 'Réceptions', 626000: 'Télécommunications', 627000: 'Services bancaires', 628000: 'Abonnements logiciels', 641000: 'Salaires bruts', 641400: 'Indemnité monégasque de 5 %', 645000: 'Charges patronales', 658000: 'Arrondis de TVA (perte)', 661000: 'Intérêts d’emprunt', 681100: 'Dotations aux amortissements', 707000: 'Ventes de marchandises', 758000: 'Arrondis de TVA (gain)', 768000: 'Intérêts créditeurs' };
// Compte de charge et régime de TVA de chaque fournisseur, dans l'ordre F01 à F20. s : prestataire de services, TVA déductible au paiement (Code des taxes, art. 40 et 42)
const CHARGE = [...Array(10).fill('607000'), '602600', '606300', '602200', '606300', '602600', ...Array(4).fill('607000'), '602200'];
const immobilisable = (l) => l.un === 'pce' && l.pu >= 800; // équipement durable : rayonnage (F12), armoire de froid (F14)
const compteImmo = (c) => '215400';
const IMMOS = [['218100', 'Agencement de l’entrepôt', '15/10/2018', 92000, 15, 44250], ['215400', 'Chambre froide positive', '21/01/2019', 58000, 10, 40310], ['215400', 'Chambre froide négative', '10/07/2023', 214000, 10, 52910], ['215400', 'Rayonnages à palettes', '10/07/2023', 136000, 10, 33630], ['215400', 'Filmeuse de palettes', '03/05/2022', 18500, 8, 8470], ['218200', 'Camion frigorifique', '04/09/2023', 69000, 6, 26740], ['218200', 'Utilitaire électrique', '18/03/2024', 34000, 5, 12130], ['218200', 'Chariot élévateur', '16/02/2021', 27500, 7, 19150], ['218300', 'Serveur et postes', '08/01/2024', 21000, 4, 10405], ['205000', 'Logiciel de gestion commerciale', '01/07/2024', 24000, 4, 9000]]
  .map(([compte, lib, date, brut, duree, amort], i) => ({ no: 'IMM-' + String(i + 1).padStart(3, '0'), compte, lib, date: jour(+date.slice(6), +date.slice(3, 5), +date.slice(0, 2)), brut, duree, amort }));
const RESULTAT0 = 241806.52; // bénéfice de l'exercice 2025, affecté par l'assemblée de juin 2026
const compteAmort = { 205000: '280500', 215400: '281540', 218100: '281810', 218200: '281820', 218300: '281830' };
// Emprunt de 350 000 € du 20/07/2023, 84 mois au taux fixe de 3,2 % : financement de la chambre froide négative et des rayonnages
const PRET = { no: '6417', banque: 'BPCE', montant: 350000, taux: 3.2, mois: 84, signe: jour(2023, 7, 6), verse: jour(2023, 7, 20), objet: 'Chambre froide négative et rayonnages à palettes' };
PRET.mensualite = cent(PRET.montant * PRET.taux / 1200 / (1 - Math.pow(1 + PRET.taux / 1200, -PRET.mois)));
// Tableau complet, une ligne par échéance (la dernière solde les arrondis)
PRET.tableau = (() => { let r = PRET.montant; return Array.from({ length: PRET.mois }, (_, i) => { const int = cent(r * PRET.taux / 1200), dern = i === PRET.mois - 1, cap = dern ? r : cent(PRET.mensualite - int), avant = r; r = cent(r - cap); return { no: i + 1, date: jour(2023, 8 + i, 20), avant, interets: int, capital: cap, echeance: cent(cap + int), apres: r }; }); })();
PRET.restant = PRET.tableau.filter((x) => x.date < jour(AN, 1, 1)).pop().apres;
// Remises de fin d'année des trois premiers fournisseurs : taux selon les achats HT de l'année, nets d'avoirs
const REMISES = { F01: [[0, 0], [40000, 1.5], [90000, 2.5], [160000, 3.5]], F02: [[0, 0], [40000, 1], [90000, 2], [160000, 3]], F03: [[0, 0], [30000, 1], [70000, 2], [140000, 3]] };

module.exports = function compta({ chaine, moisDe, production }) {
  const nums = Object.keys(moisDe).sort(), CH = nums.map(chaine), achats = CH.filter((c) => c.achat), ventes = CH.filter((c) => !c.achat);
  const PR = production(); const memo = {}, une = (k, f) => memo[k] || (memo[k] = f());
  const moisDe2 = (d) => (d.getUTCFullYear() - AN) * 12 + d.getUTCMonth() + 1; // 13 = janvier 2027

  // --- Opérations bancaires. d : date sur le relevé ; dc : date en comptabilité
  const base = () => une('base', () => {
    const o = Object.fromEntries(Object.keys(COMPTES).map((k) => [k, []])), add = (c, d, lib, det, m, type, x = {}) => o[c].push({ cpt: c, d, dc: d, lib, det, m: cent(m), type, ...x });
    for (const c of CH) { if (c.achat) add('BNP01', c.d.paie, `VIR SEPA EMIS ${c.tiers.court.toUpperCase()}`, `REF ${c.no.facture} ${c.no.vir}`, -c.regle, 'fournisseur', { ref: c.num, chaine: c, dc: plus(c.d.paie, -2) }); // enregistré à l'ordre de virement
      else add(['sport', 'mode'].includes(c.tiers.style.ens) ? 'CMB01' : 'BNP02', c.d.paie, `VIR SEPA RECU ${c.tiers.nom.toUpperCase()}`, `MOTIF ${c.no.facture}`, c.regle, 'client', { ref: c.num, chaine: c }); }
    for (let m = 1; m <= 12; m++) { const g = rng('mim-banque' + m), v = (a, b) => cent(g.int(a * 100, b * 100) / 100), j = (n) => ouvre(jour(AN, m, n)), prec = p2(m === 1 ? 12 : m - 1);
      add('BNP03', paie(m).versement, 'VIR SALAIRES', `LOT PAIE ${p2(m)}/${AN} ${SALARIES.length} BENEFICIAIRES`, -paie(m).net, 'salaires');
      add('BNP03', j(15), 'PRLV CAISSES SOCIALES', `PERIODE ${prec}`, -paie(m - 1).charges, 'charges');
      add('BNP03', ouvre(jour(AN, m, 28)), 'VIR REMBT NOTE DE FRAIS', `NDF-${p2(m)}-03 SALARIE S03`, -somme(calculFrais(m), (x) => x.ttc), 'ndf', { dc: jour(AN, m, 28) });
      add('BPCE01', j(3), 'PRLV LOYER ENTREPOT ET SIEGE', `FILIALE IMMOBILIERE LOY-26-${p2(m)}`, -cent(FILIALE.loyerHT * 1.2), 'loyer'); add('BPCE01', j(9), 'PRLV ENERGIE', `CONTRAT ${GENERAUX.energie.contrat} PERIODE ${prec}`, -v(m === 9 ? 2900 : 4300, m === 9 ? 3600 : 6400), 'energie'); add('BPCE01', j(13), 'PRLV TELECOM', `CONTRAT ${GENERAUX.telecom.contrat}`, -v(228, 312), 'telecom');
      if (m % 3 === 1) add('BPCE01', j(12), 'PRLV CABINET COMPTABLE', `HONORAIRES T${m === 1 ? '4/2025' : `${(m - 1) / 3}/2026`}`, -cent(GENERAUX.cabinet.mensuelHT * 3 * 1.2), 'honoraires');
      if (m % 3 === 0) add('BPCE01', j(22), 'PRLV COLLECTE DECHETS', `CONTRAT DEC-208 T${m / 3}`, -v(540, 980), 'dechets');
      add('CMB02', j(16), 'PRLV TRANSPORTEUR', `CONTRAT ${GENERAUX.transport.contrat} PERIODE ${prec}`, -v(4300, 6900), 'transport'); add('CMB02', j(6), 'PRLV ENTREPOT FRIGORIFIQUE', `CONTRAT ${GENERAUX.entreposage.contrat}`, -v(1750, 2300), 'entreposage');
      if (m === 5) add('BPCE01', j(19), 'VIR ORGANISME DE VERIFICATION', 'VERIFICATIONS PERIODIQUES 2026', -2136, 'controle');
      if (m === 1) add('BNP03', j(15), 'PRLV ASSURANCE ACCIDENTS TRAVAIL', 'POLICE AT-73151 EXERCICE 2026', -accidents().total, 'accidents');
      if (m === 3) add('BPCE01', j(31), 'PRLV ASSURANCE MULTIRISQUE', 'PERIODE 01/04/2026 AU 31/03/2027', -14400, 'assurance'); if (m === 7) add('BPCE01', j(1), 'PRLV ABONNEMENT LOGICIEL', 'PERIODE 01/07/2026 AU 30/06/2027', -4320, 'logiciel');
      add('BPCE02', j(20), `PRLV ECHEANCE PRET ${PRET.no}`, 'CAPITAL ET INTERETS', -PRET.mensualite, 'pret');
      add('BPCE01', j(18), 'CB CARBURANT', 'CARTE 00Y7', -v(94, 182), 'carburant'); add('BPCE01', j(21), 'CB PEAGE', 'CARTE 00Y7', -v(14, 58), 'peage'); add('BPCE01', j(10), 'CB PAPETERIE', 'CARTE 00Y7', -v(38, 214), 'fournitures');
      if (m % 3 === 0) add('BPCE03', finOuvre(m), 'INTERETS CREDITEURS', `T${m / 3}/2026`, v(310, 520), 'interets');
      if (m % 3 === 0) add('CMB03', finOuvre(m), 'INTERETS CREDITEURS', `T${m / 3}/2026`, v(140, 230), 'interets');
      Object.keys(COMPTES).forEach((k) => add(k, j(26), 'FRAIS TENUE DE COMPTE', '', -(k.endsWith('01') ? 24 : 14.5), 'frais')); }
    return o; });
  const finOuvre = (m) => { let f = finMois(m); while (!O.estOuvre(f)) f = plus(f, -1); return f; };

  const accidents = () => { const assiette = somme(SALARIES, (s) => s.brut * 12), prime = cent(assiette * ACCIDENTS.taux / 100), fonds = cent(prime * ACCIDENTS.fonds / 100); return { assiette, prime, fonds, total: cent(prime + fonds), ...{ taux: ACCIDENTS.taux, tauxFonds: ACCIDENTS.fonds } }; };

  // --- TVA d'un mois : collectée par taux, déductible, montant dû arrondi à l'euro (Code des taxes, art. 41)
  const TVA0 = { due: 21480 };
  const regimeS = (c) => /s$/.test(CHARGE[+c.tiers.code.slice(1) - 1]);
  const tva = (m) => une('tva' + m, () => { const col = {}, ded = [], C1 = (t, b, x, s) => { const k = (col[t] = col[t] || { taux: +t, base: 0, montant: 0, factures: 0 }); k.base = cent(k.base + b); k.montant = cent(k.montant + x); k[s] = cent(k[s] + x); };
    for (const c of ventes) { if (c.mois === m) for (const t of c.tot.tva) C1(t.taux, t.base, t.montant, 'factures'); if (c.av && moisDe2(plus(c.d.facture, 7)) === m) for (const t of c.av.tot.tva) C1(t.taux, -t.base, -t.montant, 'factures'); }
    const D = (lib, montant, nature) => ded.push({ lib, montant: cent(montant), nature });
    for (const c of achats) { const im = somme(c.L.filter(immobilisable), (l) => l.ht * l.tva / 100);
      if (regimeS(c)) { if (moisDe2(plus(c.d.paie, -2)) === m) D(`${c.no.facture} ${c.tiers.court}, payée`, c.tot.mt - (c.av ? c.av.tot.mt : 0), 'services'); continue; }
      if (c.mois === m) { D(`${c.no.facture} ${c.tiers.court}`, c.tot.mt - im, 'biens'); if (im) D(`${c.no.facture} ${c.tiers.court}, équipement`, im, 'immobilisations'); }
      if (c.av && moisDe2(plus(c.d.facture, 7)) === m) D(`Avoir ${c.no.avoir} ${c.tiers.court}`, -c.av.tot.mt, 'biens'); }
    for (const x of [...base().BPCE01, ...base().CMB02]) if (moisDe2(x.dc) === m && TTC20.includes(x.type)) D(x.lib, -x.m - cent(-x.m / 1.2), 'frais');
    for (const f of calculFrais(m)) if (f.cat !== 'Taxi') D(`Note de frais, ${f.cat.toLowerCase()}`, f.mt, 'frais'); // transport de personnes : TVA non déductible (annexe, art. A-73)
    const collectee = Object.values(col).sort((a, b) => a.taux - b.taux).map((k) => ({ ...k, baseR: Math.round(k.base), montantR: Math.round(k.montant) })), N = ['biens', 'services', 'immobilisations', 'frais'].map((n) => { const x = somme(ded.filter((d) => d.nature === n), (d) => d.montant); return { nature: n, montant: x, montantR: Math.round(x) }; });
    const brute = somme(collectee, (k) => k.montantR), deduc = somme(N, (k) => k.montantR), report = m > 1 ? tva(m - 1).credit : 0, net = brute - deduc - report;
    return { mois: m, collectee, deductible: N, detail: ded, brute, deduc, report, due: Math.max(0, net), credit: Math.max(0, -net), depot: ouvre(jour(AN, m + 1, 19)), paiement: ouvre(jour(AN, m + 1, 20)) }; });
  const TTC20 = ['loyer', 'telecom', 'carburant', 'peage', 'energie', 'logiciel', 'fournitures', 'honoraires', 'dechets', 'controle', 'transport', 'entreposage'];

  // Relevés : opérations de 2026, avec la TVA du mois précédent et les virements internes qui alimentent chaque compte pour le mois
  const operations = () => une('ops', () => { const b = base(), o = {}; for (const k in b) o[k] = [...b[k]];
    for (let m = 1; m <= 12; m++) { const due = m === 1 ? TVA0.due : tva(m - 1).due, d = ouvre(jour(AN, m, 20)); if (due) o.BPCE02.push({ cpt: 'BPCE02', d, dc: d, lib: 'PRLV DIRECTION DES SERVICES FISCAUX', det: `TVA PERIODE ${p2(m === 1 ? 12 : m - 1)}/${m === 1 ? AN - 1 : AN}`, m: -due, type: 'tva' }); }
    const court = (k) => `${k.slice(0, -2)} ${k.slice(-2)}`, vir = (de, vers, d, m, objet) => { if (!m) return; o[de].push({ cpt: de, d, dc: d, lib: 'VIR INTERNE EMIS', det: `VERS COMPTE ${court(vers)} ${objet}`, m: -m, type: 'interne', vers }); o[vers].push({ cpt: vers, d, dc: d, lib: 'VIR INTERNE RECU', det: `DU COMPTE ${court(de)} ${objet}`, m, type: 'interne', de }); };
    // Montant du virement : de quoi couvrir les sorties jusqu'au virement suivant, en milliers d'euros
    for (const [vers, de, objet, jr, mini] of [['BNP01', 'BNP02', 'FOURNISSEURS', 2, 60000], ['BNP03', 'BNP02', 'PAIE', 8, 25000], ['BPCE01', 'BNP02', 'FRAIS GENERAUX', 2, 18000], ['BPCE02', 'BNP02', 'TVA ET ECHEANCE', 8, 20000], ['CMB02', 'BNP02', 'TRANSPORT', 2, 12000]]) { let s = COMPTES[vers].solde;
      for (let m = 1; m <= 12; m++) { const d = ouvre(jour(AN, m, jr)), suiv = m < 12 ? ouvre(jour(AN, m + 1, jr)) : jour(AN + 1, 1, 12), avant = m === 1 ? jour(AN, 1, 1) : d; const L = o[vers].filter((x) => x.type !== 'interne'), sort = somme(L.filter((x) => x.d >= avant && x.d <= suiv), (x) => -x.m); const t = Math.max(0, Math.ceil((sort + mini - s) / 1000) * 1000); vir(de, vers, d, t, objet); s = cent(s + t - somme(L.filter((x) => x.d >= avant && x.d < suiv), (x) => -x.m)); } }
    // Centralisation : le 27, tout ce qui dépasse 30 000 € part vers le compte d'encaissement principal
    { let vire = 0; for (let m = 1; m <= 12; m++) { const d = ouvre(jour(AN, m, 27)), dispo = cent(COMPTES.CMB01.solde + somme(o.CMB01.filter((x) => x.type !== 'interne' && x.d < d), (x) => x.m) - vire), v = Math.max(0, Math.floor((dispo - 30000) / 1000) * 1000); vir('CMB01', 'BNP02', d, v, 'CENTRALISATION'); vire += v; } }
    for (const m of [6, 12]) vir('BNP02', 'CMB03', ouvre(jour(AN, m, 16)), 15000, 'INVESTISSEMENT');
    for (const m of [3, 6, 9, 12]) vir('BNP02', 'BPCE03', ouvre(jour(AN, m, 16)), 20000, 'RESERVE');
    for (const k in o) o[k].sort((x, y) => x.d - y.d || (x.lib < y.lib ? -1 : 1)); return o; });
  function releve(cpt, mois) { const o = operations()[cpt].filter((x) => x.d.getUTCFullYear() === AN); let s = COMPTES[cpt].solde; for (const x of o) if (moisDe2(x.d) < mois) s = cent(s + x.m);
    const l = o.filter((x) => moisDe2(x.d) === mois), deb = somme(l.filter((x) => x.m < 0), (x) => -x.m), cre = somme(l.filter((x) => x.m > 0), (x) => x.m);
    return { cpt, mois, compte: COMPTES[cpt], ouverture: s, l, deb, cre, cloture: cent(s + cre - deb), iban: O.iban('mim-' + cpt, cpt.slice(0, -2)) }; }

  // --- Emprunt, amortissements, stocks, factures non parvenues
  const pret = () => une('pret', () => PRET.tableau.filter((x) => x.date.getUTCFullYear() === AN).map((x) => ({ ...x, mois: x.date.getUTCMonth() + 1 })));
  const immobilisations = () => une('immos', () => { const n = []; for (const c of achats) for (const l of c.L.filter(immobilisable)) n.push({ compte: compteImmo(c), lib: l.des, date: c.d.bl, brut: l.ht, duree: 8, amort: 0, facture: c.no.facture, fournisseur: c.tiers.nom, qte: l.q });
    n.sort((a, b) => a.date - b.date); return [...IMMOS, ...n.map((x, i) => ({ ...x, no: 'IMM-' + String(IMMOS.length + i + 1).padStart(3, '0') }))].map((x) => { const dot = Array.from({ length: 12 }, (_, i) => { if (!x.duree || finMois(i + 1) < x.date) return 0; const mens = x.brut / x.duree / 12, j = moisDe2(x.date) === i + 1 ? (30 - Math.min(30, x.date.getUTCDate()) + 1) / 30 : 1; return cent(mens * j); }); const total = Math.min(somme(dot, (y) => y), cent(x.brut - x.amort)); return { ...x, dot, dotation: total, cumul: cent(x.amort + total), net: cent(x.brut - x.amort - total) }; }); });
  const stocks = (m) => une('stock' + m, () => PR.stocks(m)); // marchandises, voir negoce.js
  const fnp = (m) => une('fnp' + m, () => { const e = base().BPCE01.find((x) => x.type === 'energie' && moisDe2(x.d) === m + 1), ttc = e ? -e.m : 5186.4, L = [{ lib: `Énergie, consommation ${/^[ao]/.test(O.MOIS[(m + 11) % 12]) ? 'd’' : 'de '}${O.MOIS[(m + 11) % 12]}`, tiers: GENERAUX.energie.nom, compte: '606100', ht: cent(ttc / 1.2), base: 'Relevé de compteur' }], q = m ? ((m - 1) % 3) + 1 : 3;
    L.push({ lib: `Honoraires du cabinet comptable, ${q} mois`, tiers: GENERAUX.cabinet.nom, compte: '622600', ht: GENERAUX.cabinet.mensuelHT * q, base: 'Lettre de mission' });
    if (m >= 1) L.push({ lib: 'Honoraires des commissaires aux comptes, cumul', tiers: 'Commissaires aux comptes', compte: '622600', ht: COMMISSAIRES.mensuelHT * m, base: 'Budget d’honoraires' });
    return { mois: m, l: L.map((x) => ({ ...x, tva: cent(x.ht * 0.2), ttc: cent(x.ht * 1.2) })), get ht() { return somme(this.l, (x) => x.ht); }, get tva() { return somme(this.l, (x) => x.tva); }, get ttc() { return somme(this.l, (x) => x.ttc); } }; });
  // Charges à cheval sur deux exercices. ouverture : part 2026 des charges payées en 2025
  const rattachements = () => [{ sens: 'charge', compte: '616000', lib: 'Assurance multirisque de l’entrepôt', debut: jour(AN, 4, 1), fin: jour(AN + 1, 3, 31), total: 14400, exercice: 10800, report: 3600, ouverture: 3450, piece: 'Avis d’échéance' }, { sens: 'charge', compte: '628000', lib: 'Abonnement au logiciel de gestion commerciale', debut: jour(AN, 7, 1), fin: jour(AN + 1, 6, 30), total: 3600, exercice: 1800, report: 1800, ouverture: 1740, piece: 'Facture annuelle' }];
  const rfa = () => une('rfa', () => Object.entries(REMISES).map(([code, bar]) => { const l = achats.filter((c) => c.tiers.code === code), assiette = somme(l, (c) => c.tot.ht - (c.av ? c.av.tot.ht : 0)), t = bar.filter((x) => assiette >= x[0]).pop(); return { code, tiers: l[0].tiers, chaines: l, bareme: bar, base: assiette, taux: t[1], montant: cent(assiette * t[1] / 100) }; }));

  // --- Journal : écritures équilibrées, dans l'ordre des dates
  const journal = () => une('journal', () => { const J = []; let n = 0;
    const E = (d, jnl, piece, lib, lignes) => { const L = lignes.filter((l) => l[1]).map(([compte, m, aux]) => ({ compte: String(compte), aux: aux || '', debit: m > 0 ? cent(m) : 0, credit: m < 0 ? cent(-m) : 0 })); const e = somme(L, (l) => l.debit - l.credit); if (Math.abs(e) > 0.004) throw new Error(`Écriture déséquilibrée ${piece} ${lib} ${e}`); J.push({ no: ++n, d, jnl, piece, lib, l: L }); };
    // À nouveaux
    const imm = {}; for (const x of IMMOS) { imm[x.compte] = (imm[x.compte] || 0) + x.brut; if (x.amort) imm[compteAmort[x.compte]] = (imm[compteAmort[x.compte]] || 0) - x.amort; } const f0 = fnp(0), p0 = paie(0), s0 = stocks(0), cca0 = somme(rattachements(), (x) => x.ouverture);
    const an = [...Object.entries(imm), ['261000', FILIALE.titres], ['370000', s0.valeur], ...Object.entries(COMPTES).map(([k, c]) => [compteBanque(k), c.solde]), ['486000', cca0], ['445860', f0.tva], ['408100', -f0.ttc], ['101000', -1000000], ['106100', -100000], ['164000', -PRET.restant], ['431000', -p0.charges], ['445510', -TVA0.due]]; an.push(['120000', -RESULTAT0]); an.push(['110000', -somme(an, (x) => x[1])]); E(jour(AN, 1, 1), 'AN', 'AN 2026', 'À nouveaux', an);
    E(jour(AN, 1, 1), 'OD', 'EXT CCA', 'Extourne des charges constatées d’avance de 2025', [...rattachements().map((x) => [x.compte, x.ouverture]), ['486000', -cca0]]);
    E(DIRECTION.assemblee2025, 'OD', 'AGO 2026', 'Affectation du résultat 2025 au report à nouveau', [['120000', RESULTAT0], ['110000', -RESULTAT0]]);
    for (const c of achats) { const a = CHARGE[+c.tiers.code.slice(1) - 1].slice(0, 6), im = somme(c.L.filter(immobilisable), (l) => l.ht), t = regimeS(c) ? '445640' : '445660'; E(c.d.facture, 'AC', c.no.facture, c.tiers.court, [[compteImmo(c), im], [a, cent(c.tot.ht - im)], [t, c.tot.mt], ['401000', -c.tot.ttc, c.tiers.code]]);
      if (c.av) E(plus(c.d.facture, 7), 'AC', c.no.avoir, 'Avoir ' + c.tiers.court, [['401000', c.av.tot.ttc, c.tiers.code], [a, -c.av.tot.ht], [t, -c.av.tot.mt]]); }
    for (const c of ventes) { const s = '707000'; E(c.d.facture, 'VE', c.no.facture, c.tiers.nom, [['411000', c.tot.ttc, c.tiers.code], [s, -c.tot.ht], ['445710', -c.tot.mt]]); if (c.av) E(plus(c.d.facture, 7), 'VE', c.no.avoir, 'Avoir ' + c.tiers.nom, [[s, c.av.tot.ht], ['445710', c.av.tot.mt], ['411000', -c.av.tot.ttc, c.tiers.code]]); }
    for (const k in operations()) for (const x of operations()[k]) { if (moisDe2(x.dc) < 1 || moisDe2(x.dc) > 12) continue; const b = compteBanque(k), m = x.m, h = cent(-m / 1.2), T = (cpt) => [[b, m], [cpt, h], ['445660', cent(-m - h)]]; let L;
      const TT = { loyer: '613200', energie: '606100', telecom: '626000', carburant: '606100', peage: '625100', logiciel: '628000', fournitures: '606400', honoraires: '622600', dechets: '611000', controle: '617000', transport: '624200', entreposage: '613500' }, HT = { frais: '627000', interne: '580000', salaires: '421000', charges: '431000', tva: '445510', ndf: '421500', assurance: '616000', accidents: '616100', interets: '768000' };
      if (x.type === 'fournisseur') { const c = x.chaine; L = [[b, m], ['401000', -m, c.tiers.code]]; if (regimeS(c)) { const t = cent(c.tot.mt - (c.av ? c.av.tot.mt : 0)); L.push(['445660', t], ['445640', -t]); } }
      else if (x.type === 'client') L = [[b, m], ['411000', -m, x.chaine.tiers.code]]; else if (x.type === 'pret') { const p = pret()[moisDe2(x.d) - 1]; L = [[b, m], ['164000', p.capital], ['661000', p.interets]]; } else L = TT[x.type] ? T(TT[x.type]) : [[b, m], [HT[x.type], -m]];
      E(x.dc, k, x.ref || `R${k}-${p2(Math.min(12, moisDe2(x.d)))}`, (x.lib + ' ' + x.det).trim(), L); }
    for (let m = 1; m <= 12; m++) { const f = finMois(m), p = paie(m), t = tva(m), P = p2(m) + '/' + AN;
      E(f, 'OD', 'PAIE ' + P, 'Journal de paie', [['641000', p.brut], ['641400', p.ind], ['645000', p.pat], ['421000', -p.net], ['431000', -p.charges]]);
      const F = calculFrais(m); E(jour(AN, m, 28), 'OD', `NDF-${p2(m)}-03`, 'Note de frais', [...F.map((x) => [x.compte, x.cat === 'Taxi' ? x.ttc : x.ht]), ['445660', somme(F.filter((x) => x.cat !== 'Taxi'), (x) => x.mt)], ['421500', -somme(F, (x) => x.ttc)]]);
      const g = {}; for (const x of immobilisations()) if (x.dot[m - 1]) g[compteAmort[x.compte]] = cent((g[compteAmort[x.compte]] || 0) + x.dot[m - 1]); E(f, 'OD', 'AMORT ' + P, 'Dotations aux amortissements', [['681100', somme(Object.values(g), (x) => x)], ...Object.entries(g).map(([k, v]) => [k, -v])]);
      const A = stocks(m), B = stocks(m - 1), dm = cent(A.valeur - B.valeur); E(f, 'OD', 'STOCK ' + P, 'Variation des stocks', [['370000', dm], ['603700', -dm]]);
      const a = fnp(m - 1), b = fnp(m); E(jour(AN, m, 1), 'OD', 'EXT FNP ' + P, 'Extourne des factures non parvenues', [['408100', a.ttc], ['445860', -a.tva], ...a.l.map((x) => [x.compte, -x.ht])]); E(f, 'OD', 'FNP ' + P, 'Factures non parvenues', [...b.l.map((x) => [x.compte, x.ht]), ['445860', b.tva], ['408100', -b.ttc]]);
      const col = somme(t.collectee, (x) => x.montant), de = somme(t.deductible, (x) => x.montant), q = cent(col - de - t.report - t.due + t.credit); E(f, 'OD', 'TVA ' + P, 'Liquidation de la TVA', [['445710', col], ['445660', -de], ['445670', -t.report], ['445510', -t.due], ['445670', t.credit], [q > 0 ? '758000' : '658000', -q]]); }
    for (const x of rattachements()) E(finMois(12), 'OD', 'CUT-OFF', x.lib, x.sens === 'charge' ? [['486000', x.report], [x.compte, -x.report]] : [[x.compte, x.report], ['487000', -x.report]]);
    const R = rfa(); E(finMois(12), 'OD', 'RFA 2026', 'Remises de fin d’année à recevoir', [['409800', somme(R, (x) => x.montant)], ['609700', -somme(R, (x) => x.montant)]]);
    const ord = { AN: 0, OD: 2 }; return J.sort((a, b) => a.d - b.d || (ord[a.jnl] ?? 1) - (ord[b.jnl] ?? 1) || a.no - b.no).map((e, i) => ({ ...e, no: i + 1 })); });
  const ecritures = (m) => journal().filter((e) => moisDe2(e.d) === m);

  // --- Balance cumulée à la fin du mois m
  const balance = (m) => une('bal' + m, () => { const B = {}; for (const e of journal()) { const k = moisDe2(e.d); if (k > m) continue; for (const l of e.l) { const b = (B[l.compte] = B[l.compte] || { compte: l.compte, lib: PLAN[l.compte], ouv: 0, debit: 0, credit: 0, moisD: 0, moisC: 0 }); if (e.jnl === 'AN') b.ouv = cent(b.ouv + l.debit - l.credit); else { b.debit = cent(b.debit + l.debit); b.credit = cent(b.credit + l.credit); if (k === m) { b.moisD = cent(b.moisD + l.debit); b.moisC = cent(b.moisC + l.credit); } } } }
    const l = Object.values(B).sort((a, b) => a.compte - b.compte).map((b) => ({ ...b, solde: cent(b.ouv + b.debit - b.credit) })); return { mois: m, l, totD: somme(l, (x) => Math.max(0, x.solde)), totC: somme(l, (x) => Math.max(0, -x.solde)), debit: somme(l, (x) => x.debit), credit: somme(l, (x) => x.credit) }; });
  const solde = (cpt, m) => { const b = balance(m).l.find((x) => x.compte === String(cpt)); return b ? b.solde : 0; };
  // Résultat cumulé (cumul) ou du seul mois, par grandes masses ; charges et produits positifs
  const resultat = (m, cumul = true) => { const s = (pre) => { const f = (k) => k < 1 ? 0 : somme(balance(k).l.filter((x) => pre.some((p) => x.compte.startsWith(p))), (x) => x.solde); return cent(f(m) - (cumul ? 0 : f(m - 1))); };
    const r = { ventes: -s(['707']), achats: s(['607', '602', '606300', '609']), variation: s(['603']), externes: cent(s(['606100', '606400', '61', '62'])), personnel: s(['64']), dotations: s(['68']), financier: cent(s(['66']) + s(['768'])), autresProduits: -s(['758']), autresCharges: s(['65']) }; r.ca = r.ventes; r.marge = cent(r.ca - r.achats - r.variation); r.ebe = cent(r.marge - r.externes - r.personnel); r.exploitation = cent(r.ebe - r.dotations + r.autresProduits - r.autresCharges); r.net = cent(r.exploitation - r.financier); return r; };

  // --- États dérivés
  const ouvertes = (L, m) => { const f = finMois(m); return L.filter((c) => c.d.facture <= f && (c.achat ? plus(c.d.paie, -2) : c.d.paie) > f).map((c) => { const av = c.av && plus(c.d.facture, 7) <= f ? c.av.tot.ttc : 0; return { chaine: c, solde: cent(c.tot.ttc - av), avoir: av, retard: Math.max(0, Math.round((f - c.d.ech) / 864e5)) }; }); };
  const agee = (m) => { const l = ouvertes(ventes, m).map((x) => ({ ...x, tranche: x.retard === 0 ? 0 : x.retard <= 30 ? 1 : x.retard <= 60 ? 2 : 3 })); return { mois: m, l, tranches: ['Non échu', '1 à 30 jours', '31 à 60 jours', 'Plus de 60 jours'].map((lib, i) => ({ lib, montant: somme(l.filter((x) => x.tranche === i), (x) => x.solde) })), total: somme(l, (x) => x.solde) }; };
  const dettes = (m) => ouvertes(achats, m);
  const avoirsOuverts = (m) => { const f = finMois(m); return achats.filter((c) => c.av && plus(c.d.facture, 7) <= f).map((c) => ({ chaine: c, date: plus(c.d.facture, 7), montant: c.av.tot.ttc, impute: plus(c.d.paie, -2) <= f ? plus(c.d.paie, -2) : null })); };
  const avoirsAttendus = (m) => { const f = finMois(m); return achats.filter((c) => c.av && plus(c.d.facture, 3) <= f && plus(c.d.facture, 7) > f); };
  const rapprochement = (cpt, m) => { const f = finMois(m), r = releve(cpt, m), all = operations()[cpt], compta = solde(compteBanque(cpt), m), nonReleve = all.filter((x) => x.dc <= f && x.d > f); const e = cent(r.cloture + somme(nonReleve, (x) => x.m) - compta); return { cpt, mois: m, releve: r, compta, suspens: nonReleve, pointees: r.l.length, ecart: e }; };
  const virements = (m) => { const l = operations().BNP01.filter((x) => x.type === 'fournisseur' && moisDe2(x.d) === m); return { mois: m, l: l.map((x) => ({ chaine: x.chaine, date: x.d, ordre: x.dc, montant: -x.m, ref: x.chaine.no.vir })), total: somme(l, (x) => -x.m) }; };

  return { ACTIONNAIRES, SOCIETE, REMISES, rfa, compteBanque, compteImmo, negoce: PR, GENERAUX, COMMISSAIRES, DIRECTION, RESULTAT0, accidents, bareme, base, IMMOS, compteAmort, AN, COMPTES, FILIALE, PLAN, PRET, SALARIES, CH, achats, ventes, finMois, moisDe: moisDe2, somme, chargeDe: (c) => CHARGE[+c.tiers.code.slice(1) - 1].slice(0, 6), releve, operations, paie, tva, TVA0, pret, immobilisations, stocks, fnp, rattachements, journal, ecritures, balance, solde, resultat, agee, dettes, avoirsOuverts, avoirsAttendus, rapprochement, virements, frais: calculFrais };
};
Object.assign(module.exports, { compteBanque, calculFrais, COMPTES, FILIALE, PRET });
