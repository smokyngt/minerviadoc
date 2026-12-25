// Identités et articles de SIAMP-CEDAP, fabricant de mécanismes de chasse et de robinetterie. Le nom vient du classeur ; les adresses, les banques et les personnes sont fictives.
// Article : [référence, désignation, précision, unité, prix HT, TVA %, qté min, qté max]
const SOCIETE = {
  nomDossier: 'siamp-cedap',         // nom du dossier de travail
  nom: 'SIAMP-CEDAP',            // nom affiché sur les documents, celui du classeur
  adresse: ['24 quai des Fondeurs', '98000 Monaco'],
  forme: 'SAM', capital: '1 500 000', rci: '00 S 05730', tva: 'FR 00 000 573 000',
  // Réglages lus par les outils communs
  code: 'SIR', marque: 'Gamme', atelier: ['Bâtiment C', '11 voie des Ateliers', '98000 Monaco'], styleDefaut: 'mecanismes', interdits: 'Sirocane|Cédrat|Société Générale|Indosuez|CMB Monaco|Girandole', comptePaiement: { banque: 'SG', graine: 'siamp-SG01' },
  frais: { salarie: 'Milan Estagnol', service: 'achats et méthodes', responsable: 'Agathe Corvalan', no: '03', libelles: { Carburant: 'RECHARGE UTILITAIRE', Parking: 'PARKING UTILITAIRE' } },
  expedition: 'Déchargement par hayon ou chariot. Ne pas gerber les palettes. Tenir les cartons au sec, à l’abri du soleil. Compter les colis avant de signer.',
};
SOCIETE.denom = `${SOCIETE.nom} ${SOCIETE.forme}`;
const NOMS = { BDC: 'Bon de commande', BDL: 'Bon de livraison', BDS: 'Bon de service', RIB: 'Relevé d’identité bancaire' };

// Les quatre gammes : quatre chartes pour les documents que la société émet
const ENSEIGNES = {
  mecanismes:   { nom: 'Cascadel', tag: 'Mécanismes de chasse économes en eau', g: 'circuit', bl: 'bordereau', c1: '#0b4f7d', c2: '#3cc0d2', t: 'Archivo', x: 'Inter', p: 'chasse', dt: 'barre', nb: 'fr', lab: 1, adr: ['24 quai des Fondeurs', '98000 Monaco'] },
  robinetterie: { nom: 'Flotéa', tag: 'Robinets flotteurs et arrêts', g: 'reglette', bl: 'listing', c1: '#8a3b12', c2: '#e8b36b', t: 'Space Grotesk', x: 'IBM Plex Sans', p: 'robinet', dt: 'point', nb: 'fr', lab: 3, adr: ['24 quai des Fondeurs', '98000 Monaco'] },
  supports:     { nom: 'Murélis', tag: 'Bâti-supports et plaques de commande', g: 'ossature', bl: 'paysage', c1: '#2f3a40', c2: '#c9d64a', t: 'Oswald', x: 'Work Sans', p: 'lavabo', dt: 'long', nb: 'fr', lab: 0, adr: ['11 voie des Ateliers', '98000 Monaco'] },
  pieces:       { nom: 'Siphoria', tag: 'Siphons, bondes et pièces détachées', g: 'fiche', bl: 'souche', c1: '#4b2e83', c2: '#f2a65a', t: 'Bitter', x: 'DM Sans', p: 'tuyau', dt: 'barre', nb: 'fr', lab: 4, adr: ['11 voie des Ateliers', '98000 Monaco'] },
};

// g = gabarit ; ens = gamme qui achète ; mat = la quantité achetée suit les besoins de la production (voir production.js)
const FOURNISSEURS = [
  { p: 'goutte', g: 'synthese', c1: '#9a5b00', c2: '#f6c445', t: 'Space Grotesk', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 1, ens: 'mecanismes', delai: 45, tag: 'Granulés techniques pour l’injection', support: 'pdf', mat: true, art: [
    ['JP-ABS', 'ABS blanc injection', 'Sac 25 kg, indice 22', 'kg', 2.18, 20, 500, 900], ['JP-POM', 'POM copolymère naturel', 'Sac 25 kg', 'kg', 2.94, 20, 300, 600], ['JP-PPH', 'Polypropylène homopolymère', 'Octabin 1 000 kg', 'kg', 1.52, 20, 500, 1000], ['JP-PEB', 'Polyéthylène basse densité', 'Sac 25 kg', 'kg', 1.66, 20, 200, 500]] },
  { p: 'vague', g: 'anneau', c1: '#0f5c63', c2: '#f4a259', t: 'Josefin Sans', x: 'DM Sans', dt: 'barre', nb: 'fr', lab: 3, ens: 'mecanismes', delai: 30, tag: 'Joints moulés pour l’eau sanitaire', support: 'pdf', mat: true, art: [
    ['OE-6311', 'Joint de clapet silicone Ø 63', 'Dureté 50 Shore A', 'mille', 142, 20, 5, 20], ['OE-2204', 'Joint torique EPDM 22 × 4', 'Dureté 70 Shore A', 'mille', 38.5, 20, 5, 30], ['OE-3008', 'Membrane de robinet flotteur', 'Silicone translucide', 'mille', 96, 20, 5, 15], ['OE-7502', 'Joint mousse cuvette-réservoir', 'Cellules fermées', 'cent', 31, 20, 10, 40]] },
  { p: 'losange', g: 'cartouche', c1: '#263238', c2: '#ef5350', t: 'IBM Plex Mono', x: 'IBM Plex Sans', dt: 'iso', nb: 'fr', lab: 0, ens: 'mecanismes', delai: 60, tag: 'Moules d’injection et empreintes', support: 'pdf', art: [
    ['CM-EMP8', 'Empreinte interchangeable 8 cavités', 'Acier 1.2343 trempé', 'pce', 4850, 20, 1, 1], ['CM-BUS', 'Buse de canal chaud', 'Avec résistance', 'pce', 268, 20, 1, 4], ['CM-EJ06', 'Éjecteur Ø 6 × 160', 'Nitruré', 'pce', 11.4, 20, 10, 40], ['CM-POL', 'Repolissage de cavité', 'Finition miroir', 'cav.', 145, 20, 2, 8], ['CM-RES', 'Ressort de batterie d’éjection', '', 'pce', 9.8, 20, 8, 24]] },
  { p: 'etoile', g: 'listing', c1: '#3c4a57', c2: '#a9c1d1', t: 'IBM Plex Mono', x: 'IBM Plex Mono', dt: 'point', nb: 'fr', lab: 1, ens: 'supports', delai: 30, tag: 'Tiges et tôles inoxydables', support: 'pdf', mat: true, art: [
    ['EI-T06', 'Tige filetée M6 inox A2', 'Longueur 160 mm', 'cent', 23.8, 20, 10, 60], ['EI-PLQ', 'Tôle inox 304 brossée', 'Épaisseur 1 mm, découpée', 'pce', 3.9, 20, 100, 400], ['EI-CLP', 'Clip ressort inox', '', 'cent', 12.6, 20, 10, 60]] },
  { p: 'cle', g: 'telecopie', c1: '#1a1a1a', c2: '#8a8a8a', t: 'Archivo', x: 'Work Sans', dt: 'court', nb: 'colle', lab: 1, ens: 'robinetterie', delai: 45, tag: 'Laiton décolleté sur plan', support: 'pdf', mat: true, art: [
    ['4102', 'RACCORD LAITON 3/8 MALE', '', 'cent', 58, 20, 10, 60], ['4117', 'ECROU LAITON 3/8', '', 'cent', 21.5, 20, 10, 60], ['4130', 'CORPS EQUERRE LAITON 1/2', '', 'cent', 134, 20, 10, 40], ['4155', 'TIGE CLAPET LAITON', '', 'cent', 26.4, 20, 10, 40]] },
  { p: 'ressort', g: 'carbone', c1: '#274690', c2: '#c8553d', t: 'Bitter', x: 'Work Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'mecanismes', delai: 30, tag: 'Ressorts de compression et de rappel', support: 'scan', mat: true, art: [
    ['AR-084', 'Ressort de rappel inox', 'Fil 0,8 mm', 'mille', 64, 20, 5, 25], ['AR-112', 'Ressort de bouton double', 'Fil 0,5 mm', 'mille', 41, 20, 5, 25], ['AR-140', 'Ressort de clapet', 'Fil 1,0 mm', 'mille', 78, 20, 5, 25]] },
  { p: 'vis', g: 'kraft', bl: 'bordereau', c1: '#7f1d1d', c2: '#8c2f1b', t: 'Oswald', x: 'IBM Plex Sans', dt: 'tiret', nb: 'fr', lab: 1, ens: 'supports', delai: 30, tag: 'Visserie et fixations du bâtiment', support: 'pdf', mat: true, art: [
    ['VV-0650', 'Vis à bois 6 × 50 inox', '', 'cent', 7.9, 20, 10, 80], ['VV-0820', 'Cheville nylon 8 × 40', '', 'cent', 3.2, 20, 10, 80], ['VV-M12', 'Écrou à embase M12 zingué', '', 'cent', 11.4, 20, 10, 80], ['VV-RON', 'Rondelle large 12 × 36', '', 'cent', 4.1, 20, 10, 80]] },
  { p: 'feuille', g: 'bento', c1: '#3a1c71', c2: '#ffaf40', t: 'Abril Fatface', x: 'Space Grotesk', dt: 'point', nb: 'fr', lab: 2, ens: 'supports', delai: 30, tag: 'Mélanges-maîtres et pigments', support: 'pdf', mat: true, art: [
    ['BC-W01', 'Mélange-maître blanc RAL 9010', 'Dosage 2 %', 'kg', 6.4, 20, 50, 200], ['BC-G07', 'Mélange-maître gris RAL 7037', 'Dosage 2 %', 'kg', 6.9, 20, 25, 100], ['BC-N05', 'Mélange-maître noir mat', 'Dosage 3 %', 'kg', 5.8, 20, 25, 100]] },
  { p: 'cube', g: 'onglets', bl: 'kraft', c1: '#7c4a1e', c2: '#c9a06a', t: 'Bitter', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'pieces', delai: 45, tag: 'Cartonnages et sachets imprimés', support: 'scan', art: [
    ['HE-C40', 'Caisse carton 400 × 300 × 300', 'Double cannelure', 'cent', 88, 20, 4, 14], ['HE-E12', 'Étui carton imprimé', 'Quadrichromie', 'mille', 164, 20, 3, 10], ['HE-S25', 'Sachet zip 250 × 350', '', 'mille', 71, 20, 3, 9], ['HE-CAL', 'Calage papier alvéolé', 'Rouleau 250 m', 'rlx', 46, 20, 4, 16], ['HE-ADH', 'Adhésif imprimé', 'Lot de 36', 'lot', 54, 20, 2, 8]] },
  { p: 'palette', g: 'tableur', bl: 'carnet', c1: '#3e5c2f', c2: '#c9d8a4', t: 'Work Sans', x: 'Work Sans', dt: 'court', nb: 'fr', lab: 2, ens: 'pieces', delai: 15, tag: 'Palettes neuves et réparées', support: 'photo', art: [
    ['', 'Palette 800 × 1 200 traitée', '', 'pce', 11.8, 20, 40, 160], ['', 'Palette 1 000 × 1 200', '', 'pce', 13.6, 20, 20, 90], ['', 'Rehausse bois pliante', '', 'pce', 9.4, 20, 15, 60], ['', 'Reprise de palettes usagées', 'À trier', 'pce', 0.6, 20, 30, 120]] },
  { p: 'etiquette', g: 'ticket', c1: '#222222', c2: '#e63946', t: 'VT323', x: 'VT323', dt: 'court', nb: 'colle', lab: 4, ens: 'pieces', delai: 15, tag: 'Étiquettes et rubans', support: 'photo', art: [
    ['', 'ETIQ. CODE BARRES 50X30', '', 'bob.', 17.4, 20, 10, 40], ['', 'ETIQ. PALETTE 105X148', '', 'bob.', 28.9, 20, 6, 24], ['', 'RUBAN TRANSFERT CIRE', '', 'pce', 9.8, 20, 6, 30], ['', 'ETIQ. NOTICE 4 LANGUES', '', 'mille', 63, 20, 3, 10]] },
  { p: 'engrenage', g: 'paysage', c1: '#12355b', c2: '#5bc0be', t: 'Archivo', x: 'Archivo', dt: 'barre', nb: 'apos', lab: 4, ens: 'mecanismes', delai: 60, tag: 'Automates et cellules d’assemblage', support: 'pdf', art: [
    ['IA-C3', 'Convoyeur à bande 3 m', 'Vitesse variable', 'pce', 2380, 20, 1, 1], ['IA-VIS', 'Caméra de contrôle présence', 'Éclairage annulaire', 'pce', 1240, 20, 1, 2], ['IA-CAP', 'Capteur inductif M12', '', 'pce', 34.5, 20, 6, 24], ['IA-PIN', 'Pince pneumatique', '', 'pce', 186, 20, 1, 6], ['IA-INT', 'Intégration et réglage', 'Technicien sur site', 'h', 92, 20, 6, 21]] },
  { p: 'cle', g: 'fiche', c1: '#37352f', c2: '#f4a300', t: 'Playfair Display', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 3, ens: 'robinetterie', delai: 30, tag: 'Outillage à main et mesure', support: 'pdf', art: [
    ['IO-PCO', 'Pied à coulisse numérique', '150 mm, certificat joint', 'pce', 78, 20, 1, 4], ['IO-TAR', 'Taraud 3/8 HSS', '', 'pce', 16.9, 20, 5, 20], ['IO-TOU', 'Tournevis dynamométrique', '0,5 à 4 N·m', 'pce', 124, 20, 1, 4], ['IO-FOR', 'Foret carbure 5,8', '', 'pce', 12.4, 20, 6, 30], ['IO-JAU', 'Jauge entre / n’entre pas', 'Filetage 3/8', 'pce', 64, 20, 1, 6]] },
  { p: 'camion', g: 'bordereau', c1: '#1d3557', c2: '#e76f51', t: 'Barlow Condensed', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 4, ens: 'supports', delai: 30, tag: 'Transport et messagerie palettisée', support: 'scan', art: [
    ['LL-PAL', 'Transport d’une palette', 'Monaco et communes voisines', 'pal.', 38, 20, 10, 45], ['LL-MES', 'Messagerie moins de 30 kg', '', 'colis', 9.6, 20, 15, 70], ['LL-HAY', 'Déchargement par hayon', '', 'opér.', 24, 20, 2, 10], ['LL-GAZ', 'Indexation carburant', '', 'forf.', 71.5, 20, 1, 1], ['LL-ATT', 'Attente au déchargement', 'Au-delà de 30 min', 'h', 45, 20, 1, 4]] },
  { p: 'goutte', g: 'caisse', c1: '#7a4d00', c2: '#ffd447', t: 'Work Sans', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'mecanismes', delai: 30, tag: 'Huiles et graisses d’atelier', support: 'scan', art: [
    ['LL-H46', 'Huile hydraulique ISO 46', 'Fût 208 L', 'fût', 512, 20, 1, 3], ['LL-GSI', 'Graisse silicone contact eau', 'Seau 5 kg', 'seau', 138, 20, 1, 5], ['LL-DEM', 'Démoulant sans silicone', 'Carton de 12', 'ct', 96, 20, 1, 5], ['LL-DEG', 'Dégraissant de moules', 'Bidon 20 L', 'bidon', 84, 20, 1, 4], ['LL-ABS', 'Absorbant granulé', 'Sac 20 kg', 'sac', 14.6, 20, 4, 16]] },
  { p: 'arche', g: 'japonais', c1: '#1f2933', c2: '#c1440e', t: 'Cormorant Garamond', x: 'Work Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'pieces', delai: 30, tag: 'Caoutchouc moulé et profilé', support: 'pdf', mat: true, art: [
    ['AC-BND', 'Joint de bonde caoutchouc', 'Ø 46', 'cent', 18.2, 20, 10, 60], ['AC-MAN', 'Manchon souple Ø 32', '', 'cent', 74, 20, 5, 40], ['AC-PAT', 'Patin antivibration', '', 'cent', 26, 20, 5, 40]] },
  { p: 'losange', g: 'ossature', c1: '#8f1d1d', c2: '#f0b429', t: 'Barlow Condensed', x: 'Inter', dt: 'point', nb: 'apos', lab: 3, ens: 'supports', delai: 45, tag: 'Profilés acier et pièces pliées', support: 'pdf', mat: true, art: [
    ['PM-P40', 'Profilé acier 40 × 40 percé', 'Zingué, longueur 1 120 mm', 'pce', 4.35, 20, 100, 600], ['PM-TRV', 'Traverse de fixation', 'Zinguée', 'pce', 2.1, 20, 100, 600], ['PM-PIE', 'Pied réglable 200 mm', '', 'pce', 1.75, 20, 100, 800]] },
  { p: 'grain', g: 'journal', c1: '#33415c', c2: '#c9772b', t: 'Libre Baskerville', x: 'IBM Plex Sans', dt: 'long', nb: 'fr', lab: 2, ens: 'pieces', delai: 30, tag: 'Colles et adhésifs industriels', support: 'pdf', art: [
    ['BA-CYA', 'Colle cyanoacrylate', 'Flacon 500 g', 'flacon', 48, 20, 2, 10], ['BA-HMT', 'Colle thermofusible', 'Sac 15 kg', 'sac', 112, 20, 1, 5], ['BA-DFA', 'Double-face mousse 19 mm', 'Rouleau 50 m', 'rlx', 21.5, 20, 6, 30], ['BA-FRE', 'Frein-filet moyen', 'Flacon 250 ml', 'flacon', 39, 20, 1, 6]] },
  { p: 'eclair', g: 'circuit', c1: '#00594f', c2: '#ffb928', t: 'DM Sans', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 2, ens: 'robinetterie', delai: 15, tag: 'Gaz industriels et batteries', support: 'pdf', art: [
    ['CE-N50', 'Azote bouteille B50', 'Qualité industrielle', 'bout.', 62, 20, 2, 8], ['CE-PRO', 'Propane chariot 13 kg', '', 'bout.', 41, 20, 2, 9], ['CE-BAT', 'Batterie de traction 24 V', 'Pour transpalette', 'pce', 690, 20, 1, 1], ['CE-ACE', 'Acétylène bouteille B20', '', 'bout.', 88, 20, 1, 3], ['CE-FIL', 'Filtre de compresseur', '', 'pce', 57, 20, 1, 5]] },
  { p: 'engrenage', g: 'onglets', c1: '#2e4057', c2: '#e08a95', t: 'Fraunces', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 3, ens: 'mecanismes', delai: 30, tag: 'Entretien des presses et des fluides', support: 'pdf', art: [
    ['BM-PRE', 'Entretien préventif de presse', 'Selon carnet constructeur', 'presse', 385, 20, 1, 4], ['BM-H', 'Main-d’œuvre de dépannage', '', 'h', 74, 20, 4, 22], ['BM-DEP', 'Déplacement', '', 'forf.', 45, 20, 1, 1], ['BM-FLU', 'Contrôle du circuit d’eau glacée', '', 'forf.', 260, 20, 1, 1], ['BM-AIR', 'Contrôle du compresseur', '', 'forf.', 195, 20, 1, 1]] },
];

// Ce que la société fabrique et vend, par gamme
const VENTES = {
  mecanismes: [['CA-310', 'Mécanisme double volume 3/6 L', 'À câble, bouton chromé', 'pce', 9.4, 20, 400, 1225], ['CA-320', 'Mécanisme double volume à poussoir', 'Bouton réglable', 'pce', 8.2, 20, 400, 1225], ['CA-305', 'Mécanisme simple volume', 'Tirette', 'pce', 6.1, 20, 275, 950], ['CA-350', 'Mécanisme universel de rénovation', 'Livré avec robinet flotteur', 'pce', 13.8, 20, 200, 675], ['CA-370', 'Cloche pour réservoir encastré', '', 'pce', 11.2, 20, 200, 675]],
  robinetterie: [['FL-095', 'Robinet flotteur latéral 3/8', 'Silencieux, embout laiton', 'pce', 5.6, 20, 400, 1350], ['FL-099', 'Robinet flotteur servo-valve', 'Alimentation basse', 'pce', 7.3, 20, 400, 1225], ['FL-050', 'Robinet d’arrêt équerre 1/2', 'Laiton chromé', 'pce', 6.8, 20, 275, 1075], ['FL-080', 'Kit flotteur et joint', '', 'kit', 8.9, 20, 200, 675]],
  supports: [['MU-112', 'Bâti-support autoportant 112 cm', 'Réservoir 3/6 L, sans mécanisme', 'pce', 89, 20, 35, 120], ['MU-082', 'Bâti-support bas 82 cm', 'Sous fenêtre', 'pce', 104, 20, 20, 70], ['MU-P1B', 'Plaque de commande blanche', 'Double touche', 'pce', 14.2, 20, 80, 350], ['MU-P2N', 'Plaque de commande noir mat', 'Double touche', 'pce', 17.9, 20, 80, 300], ['MU-P3X', 'Plaque de commande inox brossé', 'Antivandale', 'pce', 36.5, 20, 35, 150]],
  pieces: [['SP-032', 'Siphon de lavabo Ø 32', 'Réglable, à culot', 'pce', 3.9, 20, 400, 1625], ['SP-046', 'Bonde à clapet Ø 46', 'Finition blanche', 'pce', 5.2, 20, 350, 1225], ['SP-KJT', 'Kit de joints universel', 'Sachet de 14 joints', 'kit', 3.1, 20, 400, 1625], ['SP-FIX', 'Kit de fixation cuvette', 'Vis inox et chevilles', 'kit', 2.8, 20, 400, 1625], ['SP-ABA', 'Abattant blanc universel', 'Charnières réglables', 'pce', 16.5, 20, 80, 400], ['SP-CLA', 'Clapet de rechange', '', 'pce', 2.4, 20, 400, 1625]],
};
// Nomenclatures : matière achetée et quantité pour une unité, dans l'unité de la matière (kg, mille, cent, pce)
const NOMENCLATURES = {
  'CA-310': { 'JP-ABS': 0.16, 'JP-POM': 0.09, 'JP-PPH': 0.12, 'OE-6311': 0.001, 'OE-2204': 0.002, 'AR-084': 0.001, 'AR-112': 0.002, 'BC-W01': 0.003 },
  'CA-320': { 'JP-ABS': 0.14, 'JP-POM': 0.08, 'JP-PPH': 0.11, 'OE-6311': 0.001, 'OE-2204': 0.001, 'AR-084': 0.001, 'AR-112': 0.002, 'BC-W01': 0.003 },
  'CA-305': { 'JP-ABS': 0.1, 'JP-PPH': 0.14, 'OE-6311': 0.001, 'AR-140': 0.001, 'BC-W01': 0.002 },
  'CA-350': { 'JP-ABS': 0.17, 'JP-POM': 0.16, 'JP-PPH': 0.12, 'OE-6311': 0.001, 'OE-3008': 0.001, '4102': 0.01, '4117': 0.01, 'AR-112': 0.002, 'BC-W01': 0.003 },
  'CA-370': { 'JP-ABS': 0.18, 'JP-POM': 0.07, 'OE-6311': 0.001, 'OE-2204': 0.002, 'AR-140': 0.001, 'EI-CLP': 0.02 },
  'FL-095': { 'JP-POM': 0.11, 'JP-PEB': 0.04, 'OE-3008': 0.001, '4102': 0.01, '4117': 0.01, '4155': 0.01 },
  'FL-099': { 'JP-POM': 0.13, 'JP-PEB': 0.03, 'OE-3008': 0.001, 'OE-2204': 0.002, '4102': 0.01, '4117': 0.01 },
  'FL-050': { 'JP-POM': 0.02, 'OE-2204': 0.002, '4130': 0.01, '4155': 0.01, '4117': 0.01 },
  'FL-080': { 'JP-PEB': 0.05, 'JP-POM': 0.06, 'OE-3008': 0.001, 'OE-7502': 0.01, '4102': 0.01 },
  'MU-112': { 'PM-P40': 2, 'PM-TRV': 3, 'PM-PIE': 2, 'JP-PPH': 1.6, 'OE-7502': 0.01, 'EI-T06': 0.04, 'VV-M12': 0.08, 'VV-RON': 0.08 },
  'MU-082': { 'PM-P40': 2, 'PM-TRV': 2, 'PM-PIE': 2, 'JP-PPH': 1.4, 'OE-7502': 0.01, 'EI-T06': 0.04, 'VV-M12': 0.08, 'VV-RON': 0.08 },
  'MU-P1B': { 'JP-ABS': 0.21, 'BC-W01': 0.004, 'AR-112': 0.002, 'EI-T06': 0.02 }, 'MU-P2N': { 'JP-ABS': 0.21, 'BC-N05': 0.006, 'AR-112': 0.002, 'EI-T06': 0.02 }, 'MU-P3X': { 'EI-PLQ': 1, 'JP-ABS': 0.09, 'BC-G07': 0.002, 'AR-112': 0.002, 'EI-T06': 0.02 },
  'SP-032': { 'JP-PPH': 0.13, 'OE-2204': 0.002, 'AC-MAN': 0.01 }, 'SP-046': { 'JP-ABS': 0.06, 'JP-PPH': 0.05, 'AC-BND': 0.01, 'AR-140': 0.001 }, 'SP-KJT': { 'OE-2204': 0.012, 'AC-BND': 0.02 },
  'SP-FIX': { 'VV-0650': 0.02, 'VV-0820': 0.02, 'VV-RON': 0.02 }, 'SP-ABA': { 'JP-PPH': 1.3, 'BC-W01': 0.026, 'AC-PAT': 0.04, 'EI-CLP': 0.02 }, 'SP-CLA': { 'JP-POM': 0.03, 'OE-6311': 0.001, 'AR-140': 0.001 },
};
const NATURES = { Distribution: ['mecanismes', ['cube', 'camion', 'losange']], Comptoir: ['robinetterie', ['robinet', 'lavabo', 'vague', 'goutte']], 'Céramiques': ['supports', ['arche', 'soleil', 'etoile', 'losange']], Bricolage: ['pieces', ['cle', 'vis', 'engrenage']] };
const TAGS = { Distribution: 'Négoce en équipement sanitaire', Comptoir: 'Salles de bains et robinetterie', 'Céramiques': 'Carrelage et sanitaires', Bricolage: 'Outillage, maison et jardin' };

// Banques fictives, les mêmes pour toutes les sociétés du jeu
const BANQUES = require('../groupe-giraudi/catalogue').BANQUES;
const POIDS = { 'CA-310': 0.42, 'CA-320': 0.38, 'CA-305': 0.27, 'CA-350': 0.61, 'CA-370': 0.31, 'FL-095': 0.24, 'FL-099': 0.25, 'FL-050': 0.19, 'FL-080': 0.22, 'MU-112': 13.8, 'MU-082': 12.4, 'MU-P1B': 0.31, 'MU-P2N': 0.31, 'MU-P3X': 0.52, 'SP-032': 0.18, 'SP-046': 0.16, 'SP-KJT': 0.07, 'SP-FIX': 0.12, 'SP-ABA': 1.75, 'SP-CLA': 0.05 }; // kg par unité, emballage compris
const RUES = ['rue des Fonderies', 'quai du Levant', 'allée des Lauriers', 'montée des Remparts bleus', 'impasse du Tour', 'rue de l’Écluse', 'traverse des Verriers', 'place du Lavoir', 'chemin des Aqueducs', 'rue des Tuiliers'];
const CONTACTS = ['Sidonie Marvejols', 'Ilan Corbières', 'Perrine Vaugines', 'Mehdi Saorge', 'Célestin Ampus', 'Romane Lurs', 'Ugo Trigance', 'Flavie Oppède', 'Anselme Rians', 'Dalia Cotignac', 'Loris Bargème', 'Maud Sillans', 'Timéo Goult', 'Yasmine Ongles'];
const PERSONNES = ['Agathe Corvalan', 'Octave Lérins', 'Milan Estagnol', 'Jeanne Rochemaure', 'Aurélien Vauclair', 'Solène Marquisat', 'Théo Valcluse', 'Victor Allauch', 'Elsa Moustiers', 'Raphaël Montbrun'];
const PALETTES = [['#0f4c5c', '#f2a65a'], ['#4c2a85', '#f7c948'], ['#17553b', '#f2c14e'], ['#1e3a8a', '#7cc6f2'], ['#7a3413', '#f3b562'], ['#1b2430', '#4fc79a'], ['#7a1f3d', '#f2a7bd'], ['#3b5a1a', '#b5d96b'], ['#0c4a6e', '#f59a5b'], ['#54207a', '#6fd3e0'], ['#3f3f46', '#f08a80'], ['#134e4a', '#d9b382'], ['#1d2d50', '#d8b84a']];
const TYPOS = [['Space Grotesk', 'Inter'], ['Libre Baskerville', 'Work Sans'], ['Archivo', 'Archivo'], ['Playfair Display', 'DM Sans'], ['Barlow Condensed', 'Work Sans'], ['Bitter', 'IBM Plex Sans'], ['Josefin Sans', 'Work Sans'], ['Fraunces', 'Inter'], ['Oswald', 'Oswald'], ['IBM Plex Mono', 'IBM Plex Sans'], ['Abril Fatface', 'DM Sans']];
const GABARITS_CLIENT = ['onglets', 'synthese', 'japonais', 'tableur', 'bento', 'listing', 'carbone', 'journal', 'anneau', 'cartouche', 'telecopie', 'souche', 'paysage', 'caisse', 'bordereau', 'reglette', 'circuit', 'fiche', 'kraft', 'ossature', 'erp'];

module.exports = { POIDS, SOCIETE, NOMS, ENSEIGNES, FOURNISSEURS, VENTES, NOMENCLATURES, NATURES, TAGS, BANQUES, RUES, PERSONNES, CONTACTS, PALETTES, TYPOS, GABARITS_CLIENT };
