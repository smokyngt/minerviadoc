// Identités, articles et ouvrages de J.B. Pastor & Fils, entreprise de bâtiment. Le nom vient du classeur ; les adresses, les banques et les personnes sont fictives.
// Article : [référence, désignation, précision, unité, prix HT, TVA %, qté min, qté max]
const SOCIETE = {
  nomDossier: 'jb-pastor',           // nom du dossier de travail
  nom: 'J.B. Pastor & Fils',           // nom affiché sur les documents, celui du classeur
  adresse: ['9 rue de Démonstration', '98000 Monaco'],
  forme: 'SAM', capital: '900 000', rci: '00 S 06418', tva: 'FR 00 000 641 800',
  code: 'BAS', tournures: true, marque: 'Pôle', atelier: ['Dépôt et ateliers', '33 chemin de Démonstration', '98000 Monaco'], styleDefaut: 'gros', interdits: 'Bastérane|Nérée|Fauvergue|Lorquier|Mutualis|Vérilis',
  comptePaiement: { banque: 'BNP', graine: 'pastor-BNP01' },
  frais: { salarie: 'Bastien Olmière', service: 'travaux', responsable: 'Héloïse Castérou', no: '03', libelles: { Carburant: 'PLEIN FOURGON', Parking: 'PARKING CHANTIER' } },
  expedition: 'Déchargement au chariot ou à la grue auxiliaire. Garder les éléments en béton debout et calés. Ne pas sangler sur les arêtes. Compter les pièces avant de signer.',
};
SOCIETE.denom = `${SOCIETE.nom} ${SOCIETE.forme}`;
const NOMS = { BDC: 'Bon de commande', BDL: 'Bon de livraison', BDS: 'Bon de service', RIB: 'Relevé d’identité bancaire' };

// Les quatre pôles : gros et second (travaux chez le client), prefa et metal (éléments fabriqués puis livrés)
const ENSEIGNES = {
  gros:  { nom: 'Gros œuvre', tag: 'Maçonnerie, façades et étanchéité', g: 'ossature', bl: 'ossature', c1: '#7a2e1d', c2: '#e3a857', t: 'Barlow Condensed', x: 'Work Sans', p: 'brique', dt: 'barre', nb: 'fr', lab: 3, adr: ['9 rue de Démonstration', '98000 Monaco'] },
  second: { nom: 'Rénovation intérieure', tag: 'Cloisons, revêtements et salles de bains', g: 'fiche', bl: 'fiche', c1: '#2d4739', c2: '#d8c3a5', t: 'Fraunces', x: 'DM Sans', p: 'rouleau', dt: 'long', nb: 'fr', lab: 0, adr: ['9 rue de Démonstration', '98000 Monaco'] },
  prefa: { nom: 'Préfabrication béton', tag: 'Éléments en béton pour façades et jardins', g: 'cartouche', bl: 'listing', c1: '#3b3f46', c2: '#b8b2a7', t: 'Archivo', x: 'IBM Plex Sans', p: 'dalle', dt: 'point', nb: 'fr', lab: 1, adr: ['33 chemin de Démonstration', '98000 Monaco'] },
  metal: { nom: 'Métallerie', tag: 'Garde-corps, grilles et portes en acier', g: 'circuit', bl: 'bordereau', c1: '#1f3a5f', c2: '#e4572e', t: 'Oswald', x: 'Inter', p: 'enclume', dt: 'tiret', nb: 'fr', lab: 4, adr: ['33 chemin de Démonstration', '98000 Monaco'] },
};

// g = gabarit ; ens = pôle qui achète ; mat = la quantité achetée suit les besoins des chantiers et des ateliers (voir production.js)
const FOURNISSEURS = [
  { p: 'dalle', g: 'carbone', c1: '#4a4a48', c2: '#c96f4a', t: 'Bitter', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'gros', delai: 45, tag: 'Béton prêt à l’emploi', support: 'scan', art: [
    ['TB-B25', 'Béton 25 MPa', 'Gravier 16 mm, consistance S3', 'm³', 132, 20, 6, 24], ['TB-B30', 'Béton 30 MPa', 'Gravier 10 mm, pompable', 'm³', 144, 20, 5, 18], ['TB-CHA', 'Chape fluide', 'Livrée par camion malaxeur', 'm³', 168, 20, 3, 10], ['TB-POM', 'Mise à disposition de pompe', 'Flèche 24 m, avec la livraison', 'forf.', 290, 20, 1, 1], ['TB-RET', 'Mortier retardé', 'Bac de 200 litres', 'bac', 46, 20, 3, 12]] },
  { p: 'enclume', g: 'listing', c1: '#22333b', c2: '#c6ac8f', t: 'IBM Plex Mono', x: 'IBM Plex Mono', dt: 'point', nb: 'fr', lab: 0, ens: 'metal', delai: 30, tag: 'Aciers, tubes et armatures', support: 'pdf', mat: true, art: [
    ['TA-HA10', 'Barre d’armature Ø 10', 'Barre de 6 m', 'kg', 1.28, 20, 100, 500], ['TA-TS', 'Treillis soudé', 'Panneau 2,40 × 6 m', 'pce', 38, 20, 5, 30], ['TA-TUB', 'Tube acier 40 × 20 × 2', 'Longueur 6 m', 'm', 3.6, 20, 100, 400], ['TA-PLA', 'Plat acier 40 × 8', 'Longueur 6 m', 'm', 4.1, 20, 50, 250], ['TA-IPN', 'Poutrelle acier 160 mm', 'Coupe à longueur', 'm', 31, 20, 5, 25]] },
  { p: 'meule', g: 'telecopie', c1: '#1c1c1c', c2: '#8d8d8d', t: 'Archivo', x: 'Work Sans', dt: 'court', nb: 'colle', lab: 4, ens: 'prefa', delai: 30, tag: 'Sables, graviers et granulats', support: 'scan', mat: true, art: [
    ['SAB04', 'SABLE LAVE 0/4', '', 't', 34, 20, 5, 25], ['GRA16', 'GRAVIER 6/16', '', 't', 31, 20, 5, 25], ['TOU31', 'TOUT-VENANT 0/31', '', 't', 22, 20, 5, 25]] },
  { p: 'cube', g: 'bordereau', c1: '#005f73', c2: '#ee9b00', t: 'Barlow Condensed', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 2, ens: 'prefa', delai: 30, tag: 'Ciments, chaux et mortiers', support: 'pdf', mat: true, art: [
    ['PC-CEM', 'Ciment gris', 'Sac 25 kg', 'sac', 7.2, 20, 50, 250], ['PC-CHA', 'Chaux hydraulique', 'Sac 25 kg', 'sac', 9.6, 20, 30, 150], ['PC-MOR', 'Mortier de réparation', 'Sac 25 kg, fibré', 'sac', 21, 20, 10, 70]] },
  { p: 'echelle', g: 'kraft', bl: 'souche', c1: '#6b3e26', c2: '#a8763e', t: 'Oswald', x: 'IBM Plex Sans', dt: 'tiret', nb: 'fr', lab: 1, ens: 'gros', delai: 45, tag: 'Coffrage, étais et accessoires', support: 'scan', art: [
    ['GC-PAN', 'Panneau de coffrage trois plis', '1,00 × 0,50 m, ép. 27 mm', 'pce', 46, 20, 10, 40], ['GC-ETA', 'Étai télescopique', '1,75 à 3,10 m', 'pce', 29, 20, 10, 36], ['GC-POU', 'Poutrelle bois de coffrage', 'Longueur 2,90 m', 'pce', 27, 20, 10, 40], ['GC-HUI', 'Huile de décoffrage végétale', 'Bidon 25 L', 'bidon', 62, 20, 2, 6], ['GC-ECA', 'Écarteur et cône', 'Lot de 100', 'lot', 34, 20, 2, 9]] },
  { p: 'echelle', g: 'paysage', c1: '#d1495b', c2: '#30638e', t: 'Archivo', x: 'Archivo', dt: 'barre', nb: 'apos', lab: 4, ens: 'gros', delai: 60, tag: 'Échafaudages et protections collectives', support: 'pdf', art: [
    ['JE-TOU', 'Tour d’échafaudage roulante', 'Hauteur de travail 6 m', 'pce', 1480, 20, 1, 1], ['JE-PLA', 'Plateau acier perforé', 'Longueur 3 m', 'pce', 78, 20, 4, 14], ['JE-GAR', 'Garde-corps provisoire', 'Avec plinthe', 'pce', 44, 20, 6, 24], ['JE-FIL', 'Filet de protection', 'Rouleau 50 m', 'rlx', 96, 20, 2, 8], ['JE-SOC', 'Pied réglable', '', 'pce', 17.5, 20, 6, 24]] },
  { p: 'goutte', g: 'anneau', c1: '#14213d', c2: '#fca311', t: 'Josefin Sans', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 3, ens: 'gros', delai: 45, tag: 'Membranes et produits d’étanchéité', support: 'pdf', mat: true, art: [
    ['VE-MEM', 'Membrane bitumineuse ardoisée', 'Rouleau 10 m²', 'rlx', 62, 20, 5, 40], ['VE-PRI', 'Primaire d’accrochage', 'Bidon 25 L', 'bidon', 54, 20, 2, 10], ['VE-REL', 'Résine de relevé', 'Seau 20 kg', 'seau', 148, 20, 2, 10]] },
  { p: 'fenetre', g: 'synthese', c1: '#386641', c2: '#f2e8cf', t: 'Space Grotesk', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'second', delai: 45, tag: 'Fenêtres et portes sur mesure', support: 'pdf', mat: true, art: [
    ['MM-FEN', 'Fenêtre bois-aluminium', 'Deux vantaux, 1,20 × 1,25 m', 'pce', 598, 20, 2, 14], ['MM-POR', 'Bloc-porte intérieur', 'Âme pleine, 83 × 204 cm', 'pce', 215, 20, 2, 14], ['MM-PLI', 'Plinthe en chêne', 'Hauteur 80 mm', 'm', 6.2, 20, 20, 120]] },
  { p: 'losange', g: 'japonais', c1: '#0a3d62', c2: '#79bac1', t: 'Cormorant Garamond', x: 'Work Sans', dt: 'long', nb: 'fr', lab: 2, ens: 'second', delai: 30, tag: 'Verre plat et vitrages isolants', support: 'pdf', mat: true, art: [
    ['DV-ISO', 'Vitrage isolant', '4 / 16 / 4, découpé', 'm²', 78, 20, 5, 30], ['DV-FEU', 'Vitrage feuilleté', '44.2, bords polis', 'm²', 96, 20, 5, 20], ['DV-JOI', 'Mastic pour vitrage', 'Cartouche 310 ml', 'cart.', 8.4, 20, 5, 30]] },
  { p: 'arche', g: 'journal', c1: '#5c3d2e', c2: '#b85c38', t: 'Libre Baskerville', x: 'IBM Plex Sans', dt: 'long', nb: 'fr', lab: 3, ens: 'second', delai: 30, tag: 'Marbres et pierres naturelles', support: 'pdf', mat: true, art: [
    ['FM-BLA', 'Dalle de marbre blanc veiné', 'Épaisseur 2 cm, polie', 'm²', 118, 20, 5, 40], ['FM-SEU', 'Seuil en pierre calcaire', '90 × 20 cm', 'pce', 84, 20, 1, 6], ['FM-COL', 'Colle pour pierre naturelle', 'Sac 25 kg', 'sac', 24, 20, 5, 30]] },
  { p: 'soleil', g: 'bento', c1: '#bc4749', c2: '#ffd166', t: 'Abril Fatface', x: 'Space Grotesk', dt: 'point', nb: 'fr', lab: 2, ens: 'second', delai: 30, tag: 'Carrelages, faïences et colles', support: 'pdf', mat: true, art: [
    ['HC-GRE', 'Grès cérame', '60 × 60 cm, teinte sable', 'm²', 32, 20, 20, 160], ['HC-FAI', 'Faïence murale', '20 × 50 cm, blanc mat', 'm²', 24, 20, 10, 80], ['HC-COL', 'Mortier-colle', 'Sac 25 kg', 'sac', 17, 20, 10, 60], ['HC-JOI', 'Mortier de joint', 'Sac 5 kg', 'sac', 11, 20, 5, 30]] },
  { p: 'plume', g: 'tableur', c1: '#5a5790', c2: '#cfcfe8', t: 'Work Sans', x: 'Work Sans', dt: 'court', nb: 'fr', lab: 1, ens: 'second', delai: 30, tag: 'Plaques, ossatures et enduits', support: 'pdf', mat: true, art: [
    ['PP-B13', 'Plaque de plâtre 13 mm', '1,20 × 2,50 m', 'pce', 9.8, 20, 20, 150], ['PP-MON', 'Montant métallique 48 mm', 'Longueur 2,50 m', 'pce', 4.6, 20, 30, 200], ['PP-END', 'Enduit à joint', 'Sac 25 kg', 'sac', 19.5, 20, 5, 30], ['PP-PLA', 'Plâtre à enduire', 'Sac 25 kg', 'sac', 11, 20, 10, 60]] },
  { p: 'soleil', g: 'souche', c1: '#264653', c2: '#e9c46a', t: 'Fraunces', x: 'Inter', dt: 'long', nb: 'fr', lab: 0, ens: 'gros', delai: 45, tag: 'Isolants pour murs et façades', support: 'pdf', mat: true, art: [
    ['DI-LAI', 'Laine minérale 100 mm', 'Panneau roulé', 'm²', 8.6, 20, 50, 250], ['DI-PSE', 'Panneau isolant de façade', 'Épaisseur 120 mm', 'm²', 14.8, 20, 50, 200], ['DI-CHE', 'Cheville à frapper pour isolant', 'Longueur 160 mm', 'cent', 29, 20, 3, 14]] },
  { p: 'eclair', g: 'circuit', c1: '#6a040f', c2: '#ffba08', t: 'DM Sans', x: 'DM Sans', dt: 'barre', nb: 'fr', lab: 3, ens: 'second', delai: 30, tag: 'Matériel électrique du bâtiment', support: 'pdf', mat: true, art: [
    ['EE-CAB', 'Câble trois conducteurs 2,5 mm²', 'Couronne de 100 m', 'm', 1.35, 20, 100, 700], ['EE-APP', 'Prise ou interrupteur encastré', 'Blanc mat', 'pce', 7.8, 20, 10, 70], ['EE-TAB', 'Tableau électrique équipé', 'Deux rangées', 'pce', 286, 20, 1, 4], ['EE-LUM', 'Spot encastré orientable', 'Teinte chaude', 'pce', 14.5, 20, 5, 40]] },
  { p: 'lavabo', g: 'onglets', c1: '#006d77', c2: '#e29578', t: 'Playfair Display', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 2, ens: 'second', delai: 30, tag: 'Appareils sanitaires et tubes', support: 'pdf', mat: true, art: [
    ['LS-VAS', 'Meuble vasque 80 cm', 'Deux tiroirs', 'pce', 340, 20, 1, 5], ['LS-MIT', 'Mitigeur mural', 'Chromé', 'pce', 92, 20, 2, 10], ['LS-WC', 'Cuvette suspendue complète', 'Avec bâti et plaque', 'pce', 268, 20, 1, 5], ['LS-TUB', 'Tube multicouche Ø 16', 'Couronne de 50 m', 'm', 2.1, 20, 50, 200]] },
  { p: 'engrenage', g: 'reglette', c1: '#2b2d42', c2: '#ef233c', t: 'Space Grotesk', x: 'IBM Plex Sans', dt: 'iso', nb: 'fr', lab: 0, ens: 'gros', delai: 60, tag: 'Monte-matériaux et levage de chantier', support: 'pdf', art: [
    ['FA-MCH', 'Monte-matériaux 200 kg', 'Échelle de 12 m', 'pce', 3950, 20, 1, 1], ['FA-CAB', 'Câble de levage gainé', 'Longueur 30 m', 'pce', 186, 20, 1, 4], ['FA-BOI', 'Boîte à boutons', 'Commande basse tension', 'pce', 142, 20, 1, 3], ['FA-GAL', 'Galet de guidage', '', 'pce', 38, 20, 4, 16], ['FA-ELI', 'Élingue textile 1 t', 'Longueur 2 m', 'pce', 19, 20, 4, 16]] },
  { p: 'rouleau', g: 'caisse', c1: '#9d4edd', c2: '#80ed99', t: 'Work Sans', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'second', delai: 30, tag: 'Peintures et enduits décoratifs', support: 'photo', mat: true, art: [
    ['DP-MAT', 'Peinture mate blanche', 'Pot 15 L', 'pot', 78, 20, 3, 25], ['DP-FAC', 'Peinture de façade', 'Pot 15 L, ton pierre', 'pot', 112, 20, 3, 20], ['DP-SOU', 'Sous-couche universelle', 'Pot 15 L', 'pot', 58, 20, 3, 20]] },
  { p: 'grue', g: 'fiche', c1: '#003049', c2: '#f77f00', t: 'Barlow Condensed', x: 'Inter', dt: 'point', nb: 'apos', lab: 3, ens: 'gros', delai: 45, tag: 'Petits engins, pièces et consommables', support: 'pdf', art: [
    ['IE-GOD', 'Godet de curage 1 m', 'Pour mini-pelle', 'pce', 412, 20, 1, 2], ['IE-PLA', 'Plaque vibrante 90 kg', 'Moteur essence', 'pce', 1890, 20, 1, 1], ['IE-DIS', 'Disque diamant Ø 350', 'Béton armé', 'pce', 88, 20, 2, 10], ['IE-FLE', 'Flexible hydraulique', 'Serti sur mesure', 'pce', 54, 20, 1, 6], ['IE-FIL', 'Kit de filtres', 'Entretien 500 h', 'kit', 67, 20, 1, 5]] },
  { p: 'cle', g: 'matrice', c1: '#33302c', c2: '#cc8b3c', t: 'Courier Prime', x: 'Courier Prime', dt: 'court', nb: 'fr', lab: 4, ens: 'metal', delai: 30, tag: 'Serrures et quincaillerie de bâtiment', support: 'pdf', mat: true, art: [
    ['GS-FER', 'Ferme-porte hydraulique', 'Force réglable', 'pce', 64, 20, 1, 10], ['GS-SER', 'Serrure à mortaiser', 'Avec cylindre', 'pce', 41, 20, 2, 14], ['GS-QUI', 'Lot de fixation de garde-corps', 'Inox, pour 1 m', 'lot', 26, 20, 10, 60], ['GS-PAU', 'Paumelle à souder', 'Lot de 3', 'lot', 17.5, 20, 2, 14]] },
  { p: 'marteau', g: 'ticket', c1: '#222222', c2: '#e63946', t: 'VT323', x: 'VT323', dt: 'court', nb: 'colle', lab: 4, ens: 'second', delai: 15, tag: 'Outillage et protection individuelle', support: 'photo', art: [
    ['', 'PERFORATEUR BURINEUR', '', 'pce', 468, 20, 1, 1], ['', 'LASER ROTATIF CHANTIER', '', 'pce', 890, 20, 1, 1], ['', 'FORETS BETON LOT DE 10', '', 'lot', 36, 20, 2, 9], ['', 'GANTS MANUTENTION X12', '', 'lot', 21, 20, 3, 12], ['', 'CASQUE DE CHANTIER', '', 'pce', 17, 20, 3, 14]] },
];
// Équipements durables : portés à l'actif, pas en charges
const EQUIPEMENTS = ['Tour d’échafaudage roulante', 'Monte-matériaux 200 kg', 'Plaque vibrante 90 kg', 'LASER ROTATIF CHANTIER'];

// Ce que la société vend : ouvrages posés (gros, second) et éléments fabriqués en atelier (prefa, metal). Prix des travaux : fourniture et pose
const VENTES = {
  gros: [['TX-DEM', 'Dépose et démolition', 'Tri et évacuation compris', 'm²', 47, 20, 20, 75], ['TX-MAC', 'Reprise de maçonnerie', 'Purge, armature et mortier', 'm²', 151, 20, 10, 41], ['TX-CHA', 'Chape armée', 'Épaisseur 6 cm', 'm²', 71, 20, 27, 88], ['TX-ENF', 'Enduit et peinture de façade', 'Deux passes, ton pierre', 'm²', 58, 20, 48, 150], ['TX-ETA', 'Étanchéité de terrasse', 'Relevés compris', 'm²', 92, 20, 27, 95], ['TX-ITE', 'Isolation de façade par l’extérieur', 'Épaisseur 120 mm', 'm²', 131, 20, 27, 88], ['TX-OUV', 'Ouverture dans un mur porteur', 'Étaiement et poutrelle', 'u', 3450, 20, 1, 2], ['TX-ECH', 'Échafaudage et protections', 'Montage, durée du chantier', 'forf.', 1750, 20, 1, 1]],
  second: [['RI-CLO', 'Cloison isolée', 'Plaques, ossature et joints', 'm²', 70, 20, 20, 82], ['RI-CAR', 'Carrelage posé', 'Grès 60 × 60, joints compris', 'm²', 103, 20, 17, 68], ['RI-MAR', 'Sol en marbre posé', 'Ponçage et protection', 'm²', 245, 20, 7, 27], ['RI-PEI', 'Peinture des murs et plafonds', 'Sous-couche et deux couches', 'm²', 26.5, 20, 82, 286], ['RI-SDB', 'Salle de bains complète', 'Dépose, réseaux, appareils', 'u', 6400, 20, 1, 3], ['RI-ELE', 'Rénovation électrique', 'Par point équipé', 'point', 109, 20, 8, 33], ['RI-MEN', 'Fenêtre remplacée', 'Dépose et calfeutrement', 'u', 1050, 20, 2, 8], ['RI-VIT', 'Vitrage remplacé', 'Dépose comprise', 'm²', 214, 20, 4, 16], ['RI-POR', 'Bloc-porte posé', 'Plinthes de raccord comprises', 'u', 472, 20, 2, 8]],
  prefa: [['PB-APP', 'Appui de fenêtre en béton', 'Longueur 1,20 m', 'pce', 58, 20, 14, 61], ['PB-BOR', 'Bordure de jardin', 'Longueur 1 m', 'pce', 17.5, 20, 54, 218], ['PB-DAL', 'Dalle de terrasse 50 × 50', 'Finition désactivée', 'pce', 22, 20, 54, 218], ['PB-COU', 'Couronnement de mur', 'Longueur 1 m', 'pce', 42, 20, 20, 95], ['PB-CLA', 'Claustra en béton', '40 × 40 cm', 'pce', 68, 20, 14, 54], ['PB-REG', 'Regard préfabriqué 40 × 40', 'Avec tampon', 'pce', 59, 20, 7, 34]],
  metal: [['MS-GCO', 'Garde-corps en acier laqué', 'Au mètre, prêt à poser', 'm', 285, 20, 5, 23], ['MS-GRI', 'Grille de défense', '1,20 × 1,25 m', 'pce', 340, 20, 3, 11], ['MS-POR', 'Portillon en acier', 'Avec serrure', 'pce', 740, 20, 1, 5], ['MS-MCO', 'Main courante murale', 'Au mètre, supports compris', 'm', 98, 20, 7, 27], ['MS-PLE', 'Porte pleine de local technique', 'Ferme-porte compris', 'pce', 610, 20, 1, 7], ['MS-CLO', 'Caillebotis et cadre', '1,00 × 0,50 m', 'pce', 138, 20, 4, 18]],
};
// Fourniture par unité vendue, dans l'unité de la matière
const NOMENCLATURES = {
  'PB-APP': { 'PC-CEM': 0.35, SAB04: 0.02, GRA16: 0.03, 'TA-HA10': 1.1 }, 'PB-BOR': { 'PC-CEM': 0.25, SAB04: 0.012, GRA16: 0.018 }, 'PB-DAL': { 'PC-CEM': 0.25, SAB04: 0.01, GRA16: 0.016 }, 'PB-COU': { 'PC-CEM': 0.35, SAB04: 0.018, GRA16: 0.026, 'TA-HA10': 0.6 }, 'PB-CLA': { 'PC-CEM': 0.3, SAB04: 0.014, GRA16: 0.01, 'TA-HA10': 0.9 }, 'PB-REG': { 'PC-CEM': 0.5, SAB04: 0.025, GRA16: 0.035, 'TA-HA10': 1.2 },
  'MS-GCO': { 'TA-TUB': 7, 'TA-PLA': 2.2, 'GS-QUI': 1 }, 'MS-GRI': { 'TA-TUB': 9, 'TA-PLA': 4, 'GS-QUI': 1 }, 'MS-POR': { 'TA-TUB': 14, 'TA-PLA': 3, 'GS-SER': 1, 'GS-PAU': 1 }, 'MS-MCO': { 'TA-TUB': 1.1, 'GS-QUI': 0.5 }, 'MS-PLE': { 'TA-TUB': 11, 'TA-PLA': 4, 'GS-SER': 1, 'GS-PAU': 1, 'GS-FER': 1 }, 'MS-CLO': { 'TA-PLA': 6 },
  'TX-DEM': {}, 'TX-MAC': { 'PC-CEM': 1, 'PC-CHA': 0.6, SAB04: 0.1, 'PC-MOR': 0.4 }, 'TX-CHA': { 'PC-CEM': 0.9, SAB04: 0.08, GRA16: 0.04, 'TA-TS': 0.075, TOU31: 0.05 }, 'TX-ENF': { 'PC-CHA': 0.7, SAB04: 0.02, 'DP-FAC': 0.03 }, 'TX-ETA': { 'VE-MEM': 0.23, 'VE-PRI': 0.03, 'VE-REL': 0.04 }, 'TX-ITE': { 'DI-PSE': 1.06, 'DI-CHE': 0.06, 'PC-MOR': 0.3, 'DP-FAC': 0.03 }, 'TX-OUV': { 'TA-IPN': 5, 'PC-CEM': 8, 'PC-MOR': 4 }, 'TX-ECH': {},
  'RI-CLO': { 'PP-B13': 0.7, 'PP-MON': 0.9, 'PP-END': 0.05, 'DI-LAI': 1.02 }, 'RI-CAR': { 'HC-GRE': 1.08, 'HC-COL': 0.2, 'HC-JOI': 0.05 }, 'RI-MAR': { 'FM-BLA': 1.08, 'FM-COL': 0.25, 'FM-SEU': 0.04 }, 'RI-PEI': { 'DP-SOU': 0.01, 'DP-MAT': 0.018, 'PP-PLA': 0.05 }, 'RI-SDB': { 'LS-VAS': 1, 'LS-MIT': 2, 'LS-WC': 1, 'LS-TUB': 24, 'HC-FAI': 18, 'HC-COL': 4, 'HC-JOI': 2 }, 'RI-ELE': { 'EE-CAB': 12, 'EE-APP': 1, 'EE-TAB': 0.04, 'EE-LUM': 0.4 }, 'RI-MEN': { 'MM-FEN': 1, 'DV-JOI': 1 }, 'RI-VIT': { 'DV-ISO': 0.7, 'DV-FEU': 0.35, 'DV-JOI': 0.3 }, 'RI-POR': { 'MM-POR': 1, 'MM-PLI': 4 },
};
// Nature du client, d'après le premier mot de son nom. forme : ce qu'il est en droit, et donc ce qu'il peut imprimer
// RCI seulement pour les sociétés commerciales ; ni la copropriété ni le particulier n'ont de capital ni de numéro de TVA
const NATURES = {
  SCI: { ens: 'gros', pic: ['maison', 'cube', 'losange'], tag: 'Société civile immobilière', forme: 'civile' },
  'Résidence': { ens: 'second', pic: ['arche', 'maison', 'feuille'], tag: 'Copropriété', forme: 'copropriete' },
  'Hôtel': { ens: 'second', pic: ['etoile', 'soleil', 'vague'], tag: 'Hôtel et résidence de séjour', forme: 'sarl' },
  'Société': { ens: 'gros', pic: ['grue', 'cube', 'arche'], tag: 'Gestion de patrimoine immobilier', forme: 'sam' },
  Villa: { ens: 'second', pic: ['maison', 'soleil', 'feuille'], tag: 'Propriétaire occupant', forme: 'particulier' },
};
const PROPRIETAIRES = { 'Villa Cristalline': 'Propriétaire de la villa', 'Villa Houle': 'Propriétaire de la villa', 'Villa Brisemer': 'Propriétaire de la villa', 'Villa Cistelle': 'Propriétaire de la villa', 'Villa Jacinthe': 'Propriétaire de la villa', 'Villa Dune': 'Propriétaire de la villa', 'Villa Amandine': 'Propriétaire de la villa', 'Villa Vermeil': 'Propriétaire de la villa', 'Villa Verdance': 'Propriétaire de la villa', 'Villa Ventoline': 'Propriétaire de la villa' };
const SYNDICS = [['Premier cabinet de syndic SARL', '8 montée de Démonstration'], ['Deuxième cabinet de syndic SARL', '19 rue de Démonstration'], ['Troisième cabinet de syndic SAM', '4 quai de Démonstration']];

// Affaires de fin 2025 encore à encaisser au 1er janvier : [client, travaux, mois (0 : décembre, -1 : novembre), délai]
const ANCIENNES = [['Résidence Mimosa', 1, -1, 60], ['SCI Jonquille', 1, 0, 30], ['Hôtel Romarin', 1, 0, 30], ['Villa Ventoline', 1, 0, 30], ['Société Immobilière Figuerol', 1, -1, 60], ['SCI Ilex', 0, 0, 30], ['Résidence Ivoire', 0, 0, 30], ['Hôtel Thym', 0, -1, 60], ['Villa Verdance', 0, 0, 60], ['Société Immobilière Calanque', 0, 0, 60]];

const BANQUES = require('../groupe-giraudi/catalogue').BANQUES; // les mêmes pour toutes les sociétés du jeu
const POIDS = { 'PB-APP': 22, 'PB-BOR': 14, 'PB-DAL': 14, 'PB-COU': 24, 'PB-CLA': 13, 'PB-REG': 31, 'MS-GCO': 14, 'MS-GRI': 24, 'MS-POR': 38, 'MS-MCO': 4, 'MS-PLE': 46, 'MS-CLO': 16 }; // kg par unité, sans palette
const RUES = ['rue de Démonstration', 'avenue de Démonstration', 'quai de Démonstration', 'allée de Démonstration'];
const CONTACTS = ['Responsable du compte', 'Service des ventes', 'Responsable des ventes', 'Assistant du service commercial']; // fournisseurs
const CONTACTS_CLIENT = ['Responsable des achats', 'Responsable des approvisionnements', 'Service des achats', 'Direction de l’établissement'];
const PERSONNES = ['Président du conseil', 'Administrateur délégué unique', 'Corentin Valsières', 'Héloïse Castérou', 'Bastien Olmière', 'Inès Garoube', 'Rémy Escorail', 'Noé Sabatérie'];
const PALETTES = [['#1b4965', '#ffb703'], ['#5f0f40', '#fb8b24'], ['#31572c', '#ecf39e'], ['#3c1642', '#1dd3b0'], ['#8d0801', '#f4d58d'], ['#0b3954', '#ff6663'], ['#463f3a', '#e0afa0'], ['#2a4d14', '#f4a6a0'], ['#432818', '#99b898'], ['#11403f', '#f3a712'], ['#4a1942', '#c1d37f'], ['#26408b', '#c2e7d9'], ['#6f1d1b', '#bb9457']];
const TYPOS = [['Fraunces', 'DM Sans'], ['Archivo', 'Work Sans'], ['Cormorant Garamond', 'Work Sans'], ['Space Grotesk', 'IBM Plex Sans'], ['Playfair Display', 'Inter'], ['Barlow Condensed', 'DM Sans'], ['Bitter', 'Bitter'], ['IBM Plex Mono', 'Inter'], ['Josefin Sans', 'DM Sans'], ['Oswald', 'Work Sans'], ['Libre Baskerville', 'IBM Plex Sans']];
const GABARITS_CLIENT = ['journal', 'cartouche', 'souche', 'bento', 'fiche', 'telecopie', 'japonais', 'reglette', 'tableur', 'anneau', 'kraft', 'synthese', 'carbone', 'paysage', 'onglets', 'listing', 'caisse', 'circuit', 'bordereau', 'erp', 'ossature'];

// Un intervenant désigné par sa fonction (ou une raison sociale générique) prend son article après une préposition :
// « par le service des achats », « du propriétaire de la villa », « auprès de l’Assureur du bâtiment SAM »
const ARTICLES = { 'le ': ['Gestionnaire de la copropriété', 'Propriétaire de la villa', 'Responsable des achats', 'Responsable des approvisionnements', 'Responsable du compte', 'Responsable des ventes', 'Service des achats', 'Service des ventes', 'Président du conseil', 'Cabinet d’expertise comptable', 'Premier cabinet de syndic', 'Deuxième cabinet de syndic', 'Troisième cabinet de syndic'], 'la ': ['Gérance de la société', 'Direction de l’établissement'], 'l’': ['Assistant du service commercial', 'Actionnaire sans mandat', 'Assureur du bâtiment', 'Organisme de vérification'] };
const SOCIETES = /^(Cabinet|Premier|Deuxième|Troisième|Assureur|Organisme)/; // raisons sociales : la majuscule reste
const nommer = (n) => (SOCIETES.test(n) ? n : n[0].toLowerCase() + n.slice(1));
const articleDe = (n) => Object.keys(ARTICLES).find((a) => ARTICLES[a].includes(n)) || '';
const PHRASES = Object.values(ARTICLES).flat().map((n) => [new RegExp(`(?<![\\wà-ÿ])(?:(d’)|(de|à|[Pp]ar|[Pp]our|[Aa]vec|[Cc]hez|et|que|selon)(\\s))((?:<b>)?)${n}(?![\\wà-ÿ])`, 'g'), (_, d, prep, esp, gras) => {
  const art = articleDe(n), p = d ? 'de' : prep, contracte = art === 'le ' && (p === 'de' || p === 'à');
  return `${contracte ? (p === 'de' ? 'du ' : 'au ') : p + (d ? ' ' : esp) + art}${gras}${nommer(n)}`; }]);
const phrases = (h) => PHRASES.reduce((s, [re, f]) => s.replace(re, f), h).replace(/(?<![\wà-ÿ])([Dd])e (Héloïse|Inès|Ilyes)(?![\wà-ÿ])/g, '$1’$2');
// « représentée par son responsable des achats », « par sa gérance »
const son = (n) => (/^(Responsable|Service|Gestionnaire)/.test(n) ? 'son ' + nommer(n) : /^Gérance/.test(n) ? 'sa gérance' : /^Direction/.test(n) ? 'la ' + nommer(n) : n);

// En tête de phrase : « Le propriétaire de la villa reçoit les travaux »
const sujet = (n) => (/^(Propriétaire|Gestionnaire|Responsable|Service)/.test(n) ? 'Le ' + nommer(n) : /^(Gérance|Direction)/.test(n) ? 'La ' + nommer(n) : n);

module.exports = { phrases, son, sujet, POIDS, SOCIETE, NOMS, ENSEIGNES, FOURNISSEURS, EQUIPEMENTS, VENTES, NOMENCLATURES, NATURES, PROPRIETAIRES, SYNDICS, ANCIENNES, BANQUES, RUES, PERSONNES, CONTACTS, CONTACTS_CLIENT, PALETTES, TYPOS, GABARITS_CLIENT };
