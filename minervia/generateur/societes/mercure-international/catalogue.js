// Identités, articles et styles de Mercure International of Monaco, négociant : elle achète des marchandises et les revend, sans rien fabriquer.
// Noms : ceux du classeur, et rien d'autre. Une personne ou un tiers absent du classeur est désigné par sa fonction. Montants, adresses et numéros sont fictifs.
// Article : [référence, désignation, précision, unité, prix d'achat HT, TVA %, qté min, qté max]
const SOCIETE = {
  nomDossier: 'mercure-international',
  nom: 'Mercure International of Monaco', // nom du classeur, sans le sigle (MIM)
  denom: 'Mercure International of Monaco SAM', forme: 'SAM', // forme sociale absente du classeur, relevée dans le registre public des LEI
  adresse: ['4 rue de Démonstration', '98000 Monaco'],
  capital: '1 000 000', rci: '00 S 07150', tva: 'FR 00 000 715 000',
  // Réglages lus par les outils communs
  code: 'MIM', marque: 'Rayon', atelier: ['Entrepôt', '6 rue de Démonstration', '98000 Monaco'], styleDefaut: 'alimentaire', interdits: 'SIAMP|CEDAP|Besins|Sirocane|Cédrat|Girandole|Bastérane|robinet|siphon|pharmac|galénique|médicament', comptePaiement: { banque: 'BNP', graine: 'mim-BNP01' },
  frais: { salarie: 'Salarié matricule S03', service: 'achats', responsable: 'Responsable administratif et financier', no: '03', libelles: { Carburant: 'RECHARGE UTILITAIRE', Parking: 'PARKING UTILITAIRE' } },
  expedition: 'Produits laitiers entre 0 et 4 °C, surgelés à −18 °C, autres marchandises au sec. Ne pas gerber les palettes. Compter les colis avant de signer.',
};
const NOMS = { BDC: 'Bon de commande', BDL: 'Bon de livraison', BDS: 'Bon de service', RIB: 'Relevé d’identité bancaire' };

// Les quatre rayons : quatre chartes pour les documents que la société émet
const ADR = SOCIETE.adresse;
const ENSEIGNES = {
  alimentaire: { nom: 'Alimentaire', tag: 'Épicerie, frais, surgelés et boissons', g: 'lateral', bl: 'erp', c1: '#1f5c3a', c2: '#f4c95d', t: 'Work Sans', x: 'Work Sans', p: 'grain', dt: 'barre', nb: 'fr', lab: 0, adr: ADR },
  gros:        { nom: 'Gros', tag: 'Vente en gros aux comptoirs', g: 'suisse', bl: 'matrice', c1: '#243b6b', c2: '#f08a4b', t: 'Archivo', x: 'Inter', p: 'palette', dt: 'long', nb: 'fr', lab: 3, adr: ADR },
  sport:       { nom: 'Sport', tag: 'Articles et tenues de sport', g: 'diagonale', bl: 'erp', c1: '#a3271f', c2: '#ffb4a2', t: 'Barlow Condensed', x: 'IBM Plex Sans', p: 'eclair', dt: 'point', nb: 'fr', lab: 1, adr: ADR },
  mode:        { nom: 'Mode', tag: 'Textile, accessoires et beauté', g: 'bandeau', bl: 'plan', c1: '#4b3a63', c2: '#e3c6d8', t: 'DM Sans', x: 'DM Sans', p: 'etiquette', dt: 'long', nb: 'fr', lab: 4, adr: ADR },
};

// F01 à F20, dans l'ordre du classeur. g = gabarit ; ens = rayon qui achète ; mat = marchandise revendue, la quantité achetée suit les ventes (voir negoce.js)
const FOURNISSEURS = [
  { p: 'feuille', g: 'suisse', c1: '#4f772d', c2: '#ecf39e', t: 'Bitter', x: 'Work Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'alimentaire', delai: 30, tag: 'Huiles, sucre et légumes secs', support: 'pdf', mat: true, art: [
    ['EP-101', 'Huile de tournesol 1 L', 'Carton de 15', 'ct', 25.5, 5.5, 40, 160], ['EP-102', 'Sucre en poudre 1 kg', 'Carton de 10', 'ct', 11.2, 5.5, 40, 160], ['EP-103', 'Lentilles vertes 500 g', 'Carton de 20', 'ct', 23.8, 5.5, 40, 160], ['EP-104', 'Pois chiches secs 500 g', 'Carton de 20', 'ct', 21.4, 5.5, 40, 160]] },
  { p: 'bocal', g: 'kraft', c1: '#9c3d1e', c2: '#f2cc8f', t: 'Archivo', x: 'DM Sans', dt: 'barre', nb: 'fr', lab: 2, ens: 'alimentaire', delai: 45, tag: 'Conserves de légumes et de poisson', support: 'pdf', mat: true, art: [
    ['CO-201', 'Tomates pelées 400 g', 'Carton de 24', 'ct', 19.2, 5.5, 40, 160], ['CO-202', 'Thon au naturel 160 g', 'Carton de 48', 'ct', 58, 5.5, 20, 100], ['CO-203', 'Haricots verts 800 g', 'Carton de 12', 'ct', 16.8, 5.5, 40, 160], ['CO-204', 'Sardines à l’huile 125 g', 'Carton de 50', 'ct', 49.5, 5.5, 20, 100]] },
  { p: 'goutte', g: 'plan', c1: '#2a6f97', c2: '#cfe8ef', t: 'DM Sans', x: 'DM Sans', dt: 'point', nb: 'fr', lab: 1, ens: 'alimentaire', delai: 30, tag: 'Lait, beurre et fromages', support: 'pdf', mat: true, art: [
    ['LA-301', 'Lait demi-écrémé longue conservation 1 L', 'Carton de 12', 'ct', 10.8, 5.5, 40, 200], ['LA-302', 'Beurre doux 250 g', 'Carton de 20', 'ct', 42, 5.5, 20, 100], ['LA-303', 'Emmental râpé 200 g', 'Carton de 16', 'ct', 24.6, 5.5, 20, 100], ['LA-304', 'Yaourt nature 125 g', 'Carton de 48', 'ct', 11.5, 5.5, 40, 160]] },
  { p: 'vague', g: 'bandeau', c1: '#00607a', c2: '#ffca3a', t: 'Oswald', x: 'Work Sans', dt: 'barre', nb: 'apos', lab: 3, ens: 'alimentaire', delai: 30, tag: 'Eaux, jus et boissons sans alcool', support: 'pdf', mat: true, art: [
    ['BO-401', 'Eau de source 1,5 L', 'Pack de 6, lot de 4', 'lot', 5.9, 5.5, 60, 300], ['BO-402', 'Jus d’orange 1 L', 'Carton de 12', 'ct', 18.4, 5.5, 40, 160], ['BO-403', 'Limonade 1,5 L', 'Carton de 6', 'ct', 5.6, 5.5, 60, 240], ['BO-404', 'Thé glacé 33 cl', 'Carton de 24', 'ct', 11.9, 5.5, 40, 160]] },
  { p: 'flocon', g: 'erp', c1: '#1b3a5c', c2: '#8fd3f4', t: 'IBM Plex Sans', x: 'IBM Plex Sans', dt: 'court', nb: 'fr', lab: 1, ens: 'alimentaire', delai: 30, tag: 'Légumes, poissons et plats surgelés', support: 'pdf', mat: true, art: [
    ['SU-501', 'Petits pois surgelés 1 kg', 'Carton de 10', 'ct', 17.5, 5.5, 20, 100], ['SU-502', 'Filets de colin surgelés 1 kg', 'Carton de 6', 'ct', 46.8, 5.5, 20, 100], ['SU-503', 'Frites surgelées 2,5 kg', 'Carton de 4', 'ct', 13.6, 5.5, 20, 100], ['SU-504', 'Pizza au fromage surgelée', 'Carton de 12', 'ct', 25.2, 5.5, 20, 100]] },
  { p: 'plume', g: 'galerie', c1: '#5a4a6f', c2: '#e8d6cb', t: 'Libre Baskerville', x: 'IBM Plex Sans', dt: 'long', nb: 'fr', lab: 4, ens: 'mode', delai: 60, tag: 'Vêtements et linge de maison', support: 'pdf', mat: true, art: [
    ['TX-601', 'T-shirt en coton, col rond', 'Lot de 10, tailles S à XL', 'lot', 38, 20, 10, 60], ['TX-602', 'Chemise en coton', 'Lot de 5, tailles 38 à 44', 'lot', 61, 20, 10, 40], ['TX-603', 'Serviette de bain 70 × 140', 'Lot de 6', 'lot', 33.6, 20, 10, 60], ['TX-604', 'Pantalon en toile', 'Lot de 5, tailles 38 à 46', 'lot', 72.5, 20, 10, 40]] },
  { p: 'etiquette', g: 'artisan', c1: '#6f4518', c2: '#e7bc91', t: 'Josefin Sans', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 0, ens: 'mode', delai: 45, tag: 'Chaussures de ville et de sport', support: 'scan', mat: true, art: [
    ['CH-701', 'Chaussure de course', 'Pointures 36 à 46', 'paire', 27.4, 20, 20, 120], ['CH-702', 'Basket en toile', 'Pointures 36 à 46', 'paire', 14.9, 20, 20, 120], ['CH-703', 'Sandale en cuir', 'Pointures 36 à 42', 'paire', 18.6, 20, 20, 100], ['CH-704', 'Chaussure de football', 'Pointures 38 à 46', 'paire', 23.8, 20, 20, 100]] },
  { p: 'eclair', g: 'diagonale', c1: '#14213d', c2: '#fca311', t: 'Space Grotesk', x: 'Inter', dt: 'point', nb: 'fr', lab: 3, ens: 'sport', delai: 45, tag: 'Équipements et ballons de sport', support: 'pdf', mat: true, art: [
    ['SP-801', 'Ballon de football taille 5', 'Cousu', 'pce', 9.8, 20, 30, 150], ['SP-802', 'Tapis de gymnastique', '180 × 60 cm', 'pce', 8.4, 20, 30, 120], ['SP-803', 'Haltères 2 × 5 kg', 'La paire', 'paire', 16.7, 20, 20, 80], ['SP-804', 'Raquette de tennis', 'Cordée', 'pce', 31.5, 20, 15, 60]] },
  { p: 'losange', g: 'matrice', c1: '#7a1f3d', c2: '#f2a7bd', t: 'Fraunces', x: 'Inter', dt: 'long', nb: 'apos', lab: 2, ens: 'mode', delai: 30, tag: 'Ceintures, lunettes et foulards', support: 'pdf', mat: true, art: [
    ['AC-901', 'Ceinture en cuir', 'Longueurs 85 à 115', 'pce', 11.6, 20, 20, 120], ['AC-902', 'Lunettes de soleil', 'Étui fourni', 'pce', 9.4, 20, 20, 120], ['AC-903', 'Foulard imprimé', '', 'pce', 7.8, 20, 20, 120], ['AC-904', 'Portefeuille en cuir', '', 'pce', 14.2, 20, 20, 100]] },
  { p: 'soleil', g: 'affiche', c1: '#2d6a4f', c2: '#f6bd60', t: 'Playfair Display', x: 'DM Sans', dt: 'court', nb: 'fr', lab: 4, ens: 'mode', delai: 30, tag: 'Soins du corps et parfumerie', support: 'pdf', mat: true, art: [
    ['CS-011', 'Gel douche 250 ml', 'Carton de 24', 'ct', 34.8, 20, 10, 60], ['CS-012', 'Crème hydratante 200 ml', 'Carton de 12', 'ct', 41.4, 20, 10, 60], ['CS-013', 'Shampooing 300 ml', 'Carton de 24', 'ct', 43.2, 20, 10, 60], ['CS-014', 'Eau de toilette 100 ml', 'Carton de 6', 'ct', 69, 20, 10, 40]] },
  { p: 'cube', g: 'carnet', c1: '#6b4226', c2: '#ddb892', t: 'Work Sans', x: 'Work Sans', dt: 'point', nb: 'fr', lab: 0, ens: 'gros', delai: 30, tag: 'Films, sacs et rubans adhésifs', support: 'scan', art: [
    ['GE-11', 'Film étirable pour palettes', 'Lot de 6 rouleaux', 'lot', 42, 20, 4, 20], ['GE-12', 'Ruban adhésif imprimé', 'Lot de 36', 'lot', 58, 20, 2, 10], ['GE-13', 'Sacs réutilisables', 'Carton de 200', 'ct', 74, 20, 2, 12], ['GE-14', 'Étiquettes de palette', 'Rouleau de 1 000', 'rlx', 26, 20, 4, 16]] },
  { p: 'arche', g: 'plan', c1: '#343a40', c2: '#e63946', t: 'IBM Plex Mono', x: 'IBM Plex Sans', dt: 'barre', nb: 'fr', lab: 3, ens: 'gros', delai: 45, tag: 'Rayonnages et mobilier de magasin', support: 'pdf', art: [
    ['RA-21', 'Rayonnage à palettes, travée', 'Hauteur 4 m', 'pce', 860, 20, 1, 2], ['RA-22', 'Étagère légère', '5 tablettes', 'pce', 118, 20, 2, 8], ['RA-23', 'Butée de protection', '', 'pce', 46, 20, 4, 16], ['RA-24', 'Bac à bec', 'Lot de 10', 'lot', 39, 20, 2, 12]] },
  { p: 'etoile', g: 'lateral', c1: '#3a0ca3', c2: '#f9c74f', t: 'Archivo', x: 'Archivo', dt: 'long', nb: 'fr', lab: 1, ens: 'gros', delai: 30, tag: 'Panneaux et signalétique', support: 'pdf', art: [
    ['EN-31', 'Panneau d’allée d’entrepôt', '60 × 40 cm', 'pce', 34, 20, 2, 12], ['EN-32', 'Marquage au sol', 'Rouleau de 33 m', 'rlx', 21.5, 20, 4, 16], ['EN-33', 'Kakémono de salon', '85 × 200 cm', 'pce', 92, 20, 1, 6], ['EN-34', 'Plaque de quai', '', 'pce', 27, 20, 2, 8]] },
  { p: 'flocon', g: 'bandeau', c1: '#023e8a', c2: '#90e0ef', t: 'Barlow Condensed', x: 'IBM Plex Sans', dt: 'court', nb: 'apos', lab: 2, ens: 'alimentaire', delai: 45, tag: 'Matériel de froid', support: 'pdf', art: [
    ['FR-41', 'Armoire de stockage négatif', '600 L, −18 °C', 'pce', 2380, 20, 1, 1], ['FR-42', 'Enregistreur de température', 'Sonde externe', 'pce', 148, 20, 1, 6], ['FR-43', 'Bac isotherme 60 L', '', 'pce', 84, 20, 2, 10], ['FR-44', 'Rideau à lanières', 'Porte de quai', 'pce', 196, 20, 1, 3]] },
  { p: 'palette', g: 'suisse', c1: '#7c4a1e', c2: '#e6b88a', t: 'Space Grotesk', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 0, ens: 'gros', delai: 30, tag: 'Caisses et cartons d’expédition', support: 'pdf', art: [
    ['CA-51', 'Caisse américaine 60 × 40 × 40', 'Lot de 25', 'lot', 38.5, 20, 6, 30], ['CA-52', 'Caisse américaine 40 × 30 × 30', 'Lot de 25', 'lot', 24.5, 20, 6, 30], ['CA-53', 'Cornière en carton', 'Lot de 50', 'lot', 31, 20, 2, 12], ['CA-54', 'Intercalaire de palette', 'Lot de 50', 'lot', 44, 20, 2, 12]] },
  { p: 'grain', g: 'erp', c1: '#8a5a00', c2: '#ffe08a', t: 'Inter', x: 'Inter', dt: 'point', nb: 'fr', lab: 4, ens: 'alimentaire', delai: 30, tag: 'Riz, pâtes, farine et céréales', support: 'pdf', mat: true, art: [
    ['CE-061', 'Riz long grain 1 kg', 'Carton de 12', 'ct', 17.6, 5.5, 40, 200], ['CE-062', 'Spaghetti 500 g', 'Carton de 24', 'ct', 18.9, 5.5, 40, 200], ['CE-063', 'Farine de blé 1 kg', 'Carton de 10', 'ct', 7.4, 5.5, 40, 200], ['CE-064', 'Céréales au maïs 375 g', 'Carton de 14', 'ct', 25.8, 5.5, 20, 120]] },
  { p: 'goutte', g: 'diagonale', c1: '#006d77', c2: '#ffddd2', t: 'Work Sans', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 1, ens: 'gros', delai: 45, tag: 'Entretien, papier et hygiène', support: 'pdf', mat: true, art: [
    ['HY-071', 'Lessive liquide 2 L', 'Carton de 6', 'ct', 27.6, 20, 20, 120], ['HY-072', 'Papier toilette, 12 rouleaux', 'Lot de 8', 'lot', 26.4, 20, 20, 120], ['HY-073', 'Liquide vaisselle 750 ml', 'Carton de 12', 'ct', 13.8, 20, 20, 120], ['HY-074', 'Mouchoirs en papier', 'Carton de 40', 'ct', 31.5, 20, 20, 100]] },
  { p: 'engrenage', g: 'matrice', c1: '#1b2430', c2: '#c9a227', t: 'IBM Plex Mono', x: 'IBM Plex Mono', dt: 'barre', nb: 'apos', lab: 2, ens: 'mode', delai: 60, tag: 'Montres et réveils', support: 'pdf', mat: true, art: [
    ['MO-081', 'Montre analogique', 'Bracelet cuir', 'pce', 34.5, 20, 10, 60], ['MO-082', 'Montre de sport numérique', 'Étanche 50 m', 'pce', 22.8, 20, 10, 60], ['MO-083', 'Réveil à quartz', '', 'pce', 8.9, 20, 10, 80], ['MO-084', 'Bracelet de montre', 'Lot de 5', 'lot', 19.5, 20, 10, 40]] },
  { p: 'cle', g: 'galerie', c1: '#2b2d42', c2: '#ef8354', t: 'Fraunces', x: 'DM Sans', dt: 'court', nb: 'fr', lab: 3, ens: 'mode', delai: 45, tag: 'Valises, sacs et maroquinerie', support: 'pdf', mat: true, art: [
    ['BG-091', 'Valise cabine 55 cm', 'Quatre roues', 'pce', 36.4, 20, 10, 60], ['BG-092', 'Sac à dos 25 L', '', 'pce', 17.2, 20, 15, 90], ['BG-093', 'Sac de sport 45 L', '', 'pce', 15.6, 20, 15, 90], ['BG-094', 'Sac à main', 'Synthétique', 'pce', 21.3, 20, 10, 70]] },
  { p: 'camion', g: 'erp', c1: '#495057', c2: '#74c69d', t: 'Archivo', x: 'Work Sans', dt: 'point', nb: 'fr', lab: 4, ens: 'gros', delai: 15, tag: 'Fournitures de transport et d’arrimage', support: 'scan', art: [
    ['TR-01', 'Palette 800 × 1 200 traitée', '', 'pce', 11.8, 20, 30, 120], ['TR-02', 'Sangle d’arrimage 6 m', 'Lot de 10', 'lot', 68, 20, 2, 8], ['TR-03', 'Scellé de sécurité numéroté', 'Lot de 100', 'lot', 24, 20, 2, 10], ['TR-04', 'Coussin de calage', 'Lot de 50', 'lot', 57, 20, 1, 6]] },
];

// Ce que chaque rayon vend : les marchandises achetées, au prix d'achat augmenté d'un coefficient. Quantités de vente en gros.
const COEF = { alimentaire: 1.42, gros: 1.38, sport: 1.72, mode: 1.68 };
const RAYONS = { alimentaire: [1, 2, 3, 4, 5, 16], gros: [1, 2, 4, 16, 17], sport: [['CH-701', 'CH-704'], 8, ['BG-092', 'BG-093'], ['MO-082'], ['TX-601']], mode: [6, ['CH-702', 'CH-703'], 9, 10, ['MO-081', 'MO-083', 'MO-084'], ['BG-091', 'BG-094']] };
const TOUS = FOURNISSEURS.filter((f) => f.mat).flatMap((f) => f.art), articles = (x) => typeof x === 'number' ? FOURNISSEURS[x - 1].art : x.map((r) => TOUS.find((a) => a[0] === r));
// Une vente vise 5 000 à 15 000 euros par ligne : la quantité dépend du prix
const arrondi = (x) => Math.max(10, Math.round(x / 10) * 10);
const VENTES = Object.fromEntries(Object.entries(RAYONS).map(([k, l]) => [k, l.flatMap(articles).map(([ref, des, sub, un, pa, tva]) => { const pu = Math.round(pa * COEF[k] * 10) / 10; return [ref, des, sub, un, pu, tva, arrondi(4900 / pu), arrondi(15500 / pu)]; })]));

// Premier mot du nom du client → rayon et pictogrammes
const NATURES = { Supermarchés: ['alimentaire', ['camion', 'cube', 'grain']], Comptoirs: ['gros', ['palette', 'arche', 'losange']], Sport: ['sport', ['eclair', 'etoile', 'flamme']], Boutique: ['mode', ['etiquette', 'plume', 'soleil']] };
const TAGS = { Supermarchés: 'Commerce alimentaire', Comptoirs: 'Commerce de gros', Sport: 'Magasin d’articles de sport', Boutique: 'Boutique de mode et d’accessoires' };

// Banques : noms du classeur. Couleurs neutres, aucun logo, RCI et capital fictifs
const BANQUES = {
  BNP: { nom: 'BNP Paribas Monaco', capital: '12 000 000', rci: '00 S 01012', c1: '#3d4f5c', c2: '#d5dde2', t: 'Work Sans', p: 'vague' },
  CFM: { nom: 'CFM Indosuez & Crédit Agricole Monaco', capital: '10 000 000', rci: '00 S 01026', c1: '#4a4458', c2: '#d6d0e0', t: 'Libre Baskerville', p: 'losange' },
  SG: { nom: 'Société Générale Private Banking Monaco', capital: '15 000 000', rci: '00 S 01033', c1: '#4f4a41', c2: '#8f8878', t: 'Archivo', p: 'arche' },
  CMB: { nom: 'CMB Monaco', capital: '18 000 000', rci: '00 S 01047', c1: '#35524a', c2: '#cfe0d8', t: 'Cormorant Garamond', p: 'cube' },
  BPCE: { nom: 'Banque Populaire Méditerranée & Caisse d’Épargne Côte d’Azur', capital: '14 000 000', rci: '00 S 01058', c1: '#59485a', c2: '#dccfdc', t: 'DM Sans', p: 'etoile' },
};
for (const b of Object.values(BANQUES)) b.denom = b.nom;
// kg par unité vendue, emballage compris
const POIDS = { 'EP-101': 14.6, 'EP-102': 10.3, 'EP-103': 10.4, 'EP-104': 10.4, 'CO-201': 11.8, 'CO-202': 10.6, 'CO-203': 11.2, 'CO-204': 8.4, 'LA-301': 12.7, 'LA-302': 5.3, 'LA-303': 3.6, 'LA-304': 6.6, 'BO-401': 37, 'BO-402': 12.8, 'BO-403': 9.4, 'BO-404': 8.6, 'SU-501': 10.6, 'SU-502': 6.5, 'SU-503': 10.5, 'SU-504': 5.4, 'TX-601': 1.9, 'TX-602': 1.6, 'TX-603': 3, 'TX-604': 2.6, 'CH-701': 0.9, 'CH-702': 0.8, 'CH-703': 0.7, 'CH-704': 0.9, 'SP-801': 0.5, 'SP-802': 1.1, 'SP-803': 10.4, 'SP-804': 0.5, 'AC-901': 0.3, 'AC-902': 0.2, 'AC-903': 0.1, 'AC-904': 0.2, 'CS-011': 6.9, 'CS-012': 3.1, 'CS-013': 8.1, 'CS-014': 2.2, 'CE-061': 12.4, 'CE-062': 12.5, 'CE-063': 10.3, 'CE-064': 6.4, 'HY-071': 12.9, 'HY-072': 9.8, 'HY-073': 10, 'HY-074': 6.2, 'MO-081': 0.2, 'MO-082': 0.2, 'MO-083': 0.3, 'MO-084': 0.2, 'BG-091': 3.2, 'BG-092': 0.8, 'BG-093': 0.9, 'BG-094': 0.8 };
// Températures de transport : frais et surgelé
const FROID = { 'LA-302': '0 à 4 °C', 'LA-303': '0 à 4 °C', 'LA-304': '0 à 4 °C', 'SU-501': '−18 °C', 'SU-502': '−18 °C', 'SU-503': '−18 °C', 'SU-504': '−18 °C' };
const RUES = ['rue de Démonstration', 'avenue de Démonstration', 'quai de Démonstration', 'allée de Démonstration'];
const CONTACTS = ['Responsable du compte', 'Service des ventes', 'Responsable des ventes', 'Assistant du service commercial']; // fournisseurs
const CONTACTS_CLIENT = ['Responsable des achats', 'Responsable des approvisionnements', 'Service des achats', 'Direction du magasin'];
const PERSONNES = ['Responsable administratif et financier', 'Responsable de l’entrepôt', 'Responsable des achats', 'Responsable de la qualité', 'Président du conseil', 'Administrateur délégué unique', 'Administrateur sans délégation', 'Responsable des ventes', 'Comptable de la société', 'Préparateur de commandes principal'];
const PALETTES = [['#17553b', '#f2c14e'], ['#7a3413', '#f3b562'], ['#1e3a8a', '#7cc6f2'], ['#54207a', '#6fd3e0'], ['#0f4c5c', '#f2a65a'], ['#3b5a1a', '#b5d96b'], ['#7a1f3d', '#f2a7bd'], ['#1b2430', '#4fc79a'], ['#134e4a', '#d9b382'], ['#0c4a6e', '#f59a5b'], ['#3f3f46', '#f08a80'], ['#1d2d50', '#d8b84a'], ['#4c2a85', '#f7c948']];
const TYPOS = [['Archivo', 'Archivo'], ['Bitter', 'IBM Plex Sans'], ['Space Grotesk', 'Inter'], ['Fraunces', 'Inter'], ['Barlow Condensed', 'Work Sans'], ['Libre Baskerville', 'Work Sans'], ['Josefin Sans', 'Work Sans'], ['Playfair Display', 'DM Sans'], ['IBM Plex Mono', 'IBM Plex Sans'], ['Oswald', 'Oswald'], ['Work Sans', 'DM Sans']];
const GABARITS_CLIENT = ['erp', 'kraft', 'bandeau', 'plan', 'matrice', 'galerie', 'suisse', 'affiche', 'lateral', 'diagonale'];

// Ligne budgétaire d'une demande d'achat : le compte de charge du fournisseur
SOCIETE.ligneBudget = (c) => ({ F11: '602600', F12: '606300', F13: '602200', F14: '606300', F15: '602600', F20: '602200' })[c.tiers.code] || '607000';
module.exports = { POIDS, FROID, SOCIETE, NOMS, ENSEIGNES, FOURNISSEURS, VENTES, NATURES, TAGS, BANQUES, RUES, PERSONNES, CONTACTS, CONTACTS_CLIENT, PALETTES, TYPOS, GABARITS_CLIENT };
