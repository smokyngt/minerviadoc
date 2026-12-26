// Identités et articles. Le nom vient du classeur ; les adresses, les banques et les personnes sont fictives.
// Article : [référence, désignation, précision, unité, prix HT, TVA %, qté min, qté max, 'façon']
// 'façon' : travail à façon sur denrées, au taux de la denrée (Code des taxes, art. 51-0 B, II)
const SOCIETE = {
  nomDossier: 'groupe-giraudi',      // nom du dossier de travail
  nom: 'Groupe Giraudi',           // nom affiché sur les documents, celui du classeur
  adresse: ['9 quai de Démonstration', '98000 Monaco'],
  forme: 'SAM', capital: '300 000', rci: '00 S 04210', tva: 'FR 00 000 420 100',
  // Réglages lus par les outils communs
  code: 'GIR', tournures: true, styleDefaut: 'viandes', interdits: 'Girandole|Nérée|Tuillet|Orsane|Lorquier|Ondelya|Badgélia', comptePaiement: { banque: 'BNP', graine: 'compte1' },
  frais: { salarie: 'Sacha Brévaine', service: 'achats', responsable: 'Alix Montferran', no: '07', libelles: { Carburant: 'GAZOLE FOURGON', Parking: 'PARKING FOURGON' } },
  expedition: 'Livraison par l’entrée de service. Relever la température à cœur avant déchargement. Aucun arrêt moteur du groupe froid.',
};
SOCIETE.denom = `${SOCIETE.nom} ${SOCIETE.forme}`;

// Noms complets des documents (le classeur utilise les abréviations)
const NOMS = { BDC: 'Bon de commande', BDL: 'Bon de livraison', BDS: 'Bon de service', RIB: 'Relevé d’identité bancaire' };

// Les quatre enseignes du groupe : quatre chartes différentes pour les documents qu'il émet.
const ENSEIGNES = {
  viandes:   { nom: 'Giraudi Viandes', tag: 'Importateur de bœuf d’exception', g: 'bandeau', bl: 'carnet', c1: '#5a1220', c2: '#d8a24a', t: 'Fraunces', x: 'Work Sans', p: 'vache', dt: 'barre', nb: 'fr', lab: 0, adr: ['9 quai de Démonstration', '98000 Monaco'] },
  selection: { nom: 'Giraudi Sélection', tag: 'Épicerie fine & hôtellerie', g: 'galerie', c1: '#1d3b34', c2: '#b98b4e', t: 'Cormorant Garamond', x: 'Josefin Sans', p: 'arche', dt: 'long', nb: 'fr', lab: 2, adr: ['3 impasse de Démonstration', '98000 Monaco'] },
  conseil:   { nom: 'Giraudi Conseil', tag: 'Cartes, formation, affinage', g: 'cartes', c1: '#3a2f8f', c2: '#ff7a59', t: 'Space Grotesk', x: 'DM Sans', p: 'etoile', dt: 'long', nb: 'fr', lab: 3, adr: ['21 montée de Démonstration', '98000 Monaco'] },
  froid:     { nom: 'Giraudi Logistique', tag: 'Stockage et distribution sous froid', g: 'erp', c1: '#0c4a6e', c2: '#38a3c9', t: 'Barlow Condensed', x: 'IBM Plex Sans', p: 'cube', dt: 'point', nb: 'point', lab: 1, adr: ['Entrepôt B, 40 voie de Démonstration', '98000 Monaco'] },
};

// g = gabarit ; bl = gabarit du bon de livraison s'il diffère ; ens = enseigne qui achète
const FOURNISSEURS = [
  { p: 'vache', g: 'artisan', bl: 'carnet', c1: '#4b5320', c2: '#a3682a', t: 'Libre Baskerville', x: 'Libre Baskerville', dt: 'long', nb: 'fr', lab: 0, ens: 'viandes', delai: 15, tag: 'Éleveurs et négociants en bovins', support: 'pdf', art: [
    ['BV-100', 'Carcasse bœuf Charolais', 'Classement U3, maturation 21 j', 'kg', 7.85, 5.5, 280, 420], ['BV-112', 'Aloyau entier avec os', 'Race Aubrac', 'kg', 14.9, 5.5, 45, 90], ['BV-120', 'Train de côtes 5 os', 'Affinage 35 jours', 'kg', 19.6, 5.5, 30, 60], ['VE-020', 'Carré de veau 8 côtes', 'Élevé sous la mère', 'kg', 21.4, 5.5, 18, 40], ['AG-014', 'Agneau entier', 'Pâturage de Haute-Provence', 'kg', 12.3, 5.5, 32, 70], ['BV-131', 'Basse côte', 'Sans os, sous vide', 'kg', 13.2, 5.5, 20, 45]] },
  { p: 'couteau', g: 'matrice', c1: '#1f2937', c2: '#5b8c5a', t: 'Courier Prime', x: 'Courier Prime', dt: 'court', nb: 'colle', lab: 1, ens: 'viandes', delai: 10, tag: 'Découpe et conditionnement agréés', support: 'pdf', art: [
    ['0100', 'PREST. ABATTAGE GROS BOVIN', '', 'tête', 86, 5.5, 4, 14, 'façon'], ['0104', 'PREST. ABATTAGE VEAU', '', 'tête', 52, 5.5, 3, 10, 'façon'], ['0210', 'DECOUPE PRIMAIRE', '', 'kg', 0.42, 5.5, 800, 2400, 'façon'], ['0230', 'DESOSSAGE ALOYAU', '', 'kg', 1.15, 5.5, 120, 380, 'façon'], ['0310', 'MISE SOUS VIDE', '', 'pièce', 0.65, 5.5, 90, 260, 'façon'], ['0400', 'RESSUAGE 48 H', '', 'carc.', 18, 5.5, 4, 14, 'façon'], ['0510', 'ANALYSE BACTERIOLOGIQUE', '', 'u', 64, 20, 1, 3], ['0600', 'ENLEVEMENT SOUS-PRODUITS', '', 'forf.', 145, 20, 1, 1]] },
  { p: 'flocon', g: 'suisse', c1: '#0b5cad', c2: '#7cc4ee', t: 'Inter', x: 'Inter', dt: 'point', nb: 'apos', lab: 3, ens: 'froid', delai: 30, tag: 'Froid professionnel', support: 'pdf', art: [
    ['CF-4200', 'Groupe de condensation 4,2 kW', 'Fluide R290, régulation numérique', 'pce', 3480, 20, 1, 2], ['EV-090', 'Évaporateur cubique', 'Dégivrage électrique', 'pce', 1190, 20, 1, 3], ['PT-210', 'Porte isotherme 100 × 210', 'Charnières inox', 'pce', 865, 20, 1, 2], ['SD-012', 'Sonde connectée température', 'Alerte SMS', 'pce', 138, 20, 2, 8], ['MO-SAV', 'Main-d’œuvre frigoriste', 'Déplacement inclus', 'h', 78, 20, 4, 16]] },
  { p: 'camion', g: 'diagonale', c1: '#14213d', c2: '#fca311', t: 'Archivo', x: 'Archivo', dt: 'barre', nb: 'fr', lab: 4, ens: 'froid', delai: 30, tag: 'Transport sous température dirigée', support: 'pdf', art: [
    ['TR-MRS', 'Tournée frigorifique Marseille – Monaco', 'Bi-température +2 °C / -18 °C', 'trajet', 420, 20, 2, 6], ['TR-RUN', 'Tournée frigorifique Rungis – Monaco', 'Départ 22 h', 'trajet', 1180, 20, 1, 3], ['MAN-10', 'Manutention à quai', '', 'pal.', 14.5, 20, 8, 30], ['ATT-01', 'Attente au déchargement', 'Au-delà de 30 min', 'h', 46, 20, 1, 4], ['GAZ-26', 'Indexation carburant', '', 'forf.', 62.4, 20, 1, 1]] },
  { p: 'poisson', g: 'carnet', bl: 'carnet', c1: '#0e6ba8', c2: '#d1495b', t: 'Oswald', x: 'Work Sans', dt: 'court', nb: 'fr', lab: 2, ens: 'selection', delai: 8, tag: 'Poissons et coquillages de criée', support: 'photo', art: [
    ['', 'Loup de ligne 1/2 kg', '', 'kg', 24.8, 5.5, 6, 18], ['', 'Daurade royale', '', 'kg', 17.9, 5.5, 8, 20], ['', 'Gambero rosso', '', 'kg', 46.5, 5.5, 3, 9], ['', 'Poulpe de roche', '', 'kg', 15.4, 5.5, 5, 14], ['', 'Huîtres n° 3', '', 'bourr.', 21, 5.5, 4, 12], ['', 'Saint-pierre', '', 'kg', 32, 5.5, 3, 8]] },
  { p: 'feuille', g: 'etal', c1: '#2f6b2f', c2: '#e2572b', t: 'Bitter', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'selection', delai: 8, tag: 'Fruits et légumes du matin', support: 'scan', art: [
    ['FL01', 'Tomate cœur de bœuf', 'Cat. I, Italie', 'kg', 3.2, 5.5, 15, 60], ['FL07', 'Courgette fleur', 'Cat. I, Var', 'pce', 0.85, 5.5, 60, 180], ['FL12', 'Citron de Menton', 'Cat. extra', 'kg', 5.9, 5.5, 8, 25], ['FL15', 'Artichaut violet', 'Botte de 5', 'botte', 4.6, 5.5, 10, 30], ['FL22', 'Mesclun niçois', 'Barquette 500 g', 'pce', 4.1, 5.5, 12, 40], ['FL30', 'Fraise gariguette', 'Cat. I, France', 'kg', 9.8, 5.5, 6, 20], ['FL34', 'Pomme de terre grenaille', 'Sac 5 kg', 'sac', 7.4, 5.5, 6, 18], ['FL41', 'Basilic grand vert', 'Botte', 'botte', 1.6, 5.5, 15, 50], ['FL44', 'Aubergine graffiti', 'Cat. I, Italie', 'kg', 3.7, 5.5, 8, 25]] },
  { p: 'raisin', g: 'domaine', c1: '#5c1a33', c2: '#b08d57', t: 'Playfair Display', x: 'Cormorant Garamond', dt: 'long', nb: 'fr', lab: 0, ens: 'selection', delai: 30, tag: 'Négociants en vins fins', support: 'pdf', art: [
    ['LC-18R', 'Vin rouge 2018', 'Carton de 6 × 75 cl', 'ct', 148, 20, 4, 12], ['LC-22B', 'Vin blanc 2022', 'Carton de 6 × 75 cl', 'ct', 96, 20, 6, 15], ['LC-23S', 'Vin rosé 2023', 'Carton de 6 × 75 cl', 'ct', 72, 20, 8, 24], ['LC-MG', 'Magnum Grande Réserve 2016', 'Caisse bois', 'btl', 89, 20, 3, 10], ['LC-EFF', 'Effervescent brut', 'Carton de 6 × 75 cl', 'ct', 112, 20, 5, 14]] },
  { p: 'bocal', g: 'lateral', c1: '#b4432f', c2: '#f0c05a', t: 'Bitter', x: 'DM Sans', dt: 'barre', nb: 'fr', lab: 2, ens: 'selection', delai: 30, tag: 'Épicerie de Méditerranée', support: 'pdf', art: [
    ['EP-301', 'Huile d’olive vierge extra', 'Bidon 5 L', 'bidon', 58.5, 5.5, 6, 20], ['EP-314', 'Fleur de sel', 'Seau 1 kg', 'seau', 14.2, 5.5, 4, 15], ['EP-322', 'Truffe d’été en lamelles', 'Bocal 180 g', 'bocal', 39.9, 5.5, 4, 14], ['EP-340', 'Poivre noir concassé', 'Boîte 500 g', 'boîte', 17.6, 5.5, 5, 12], ['EP-351', 'Riz carnaroli', 'Sac 5 kg', 'sac', 23.4, 5.5, 6, 20], ['EP-366', 'Vinaigre balsamique 8 ans', 'Flacon 250 ml', 'flacon', 27.8, 5.5, 6, 18]] },
  { p: 'goutte', g: 'bulle', c1: '#2a7fba', c2: '#ffd166', t: 'Josefin Sans', x: 'DM Sans', dt: 'barre', nb: 'fr', lab: 4, ens: 'selection', delai: 15, tag: 'Lait, crème et beurre', support: 'pdf', art: [
    ['LT-01', 'Crème liquide 35 %', 'Bidon 5 L', 'bidon', 21.3, 5.5, 6, 24], ['LT-05', 'Beurre doux 82 %', 'Plaque 1 kg', 'plaque', 9.4, 5.5, 10, 40], ['LT-09', 'Lait entier microfiltré', 'Bidon 10 L', 'bidon', 12.8, 5.5, 6, 20], ['LT-14', 'Mascarpone', 'Seau 2 kg', 'seau', 16.9, 5.5, 4, 14], ['LT-20', 'Faisselle fermière', 'Lot de 12', 'lot', 13.5, 5.5, 4, 12]] },
  { p: 'ble', g: 'ticket', c1: '#3d2c1e', c2: '#c98b3b', t: 'VT323', x: 'VT323', dt: 'court', nb: 'colle', lab: 4, ens: 'selection', delai: 8, tag: 'Boulangerie de nuit', support: 'photo', art: [
    ['', 'PAIN BURGER BRIOCHE', '', 'pce', 0.62, 5.5, 120, 400], ['', 'PAIN DE CAMPAGNE 2KG', '', 'pce', 7.9, 5.5, 8, 24], ['', 'FOCACCIA ROMARIN', '', 'plq', 11.5, 5.5, 6, 18], ['', 'BAGUETTE TRADITION', '', 'pce', 0.95, 5.5, 60, 200], ['', 'BRIOCHE FEUILLETEE', '', 'pce', 6.4, 5.5, 6, 20]] },
  { p: 'cube', g: 'kraft', c1: '#5b3a1e', c2: '#2b7a4b', t: 'Oswald', x: 'IBM Plex Mono', dt: 'tiret', nb: 'fr', lab: 1, ens: 'froid', delai: 45, tag: 'Emballage alimentaire', support: 'pdf', art: [
    ['EM-1010', 'Caisse isotherme 25 L', 'Lot de 10', 'lot', 64, 20, 4, 16], ['EM-1042', 'Sachet sous vide 300 × 400', 'Mille', 'mille', 118, 20, 2, 8], ['EM-1077', 'Papier boucher kraft', 'Rouleau 10 kg', 'rlx', 32.5, 20, 5, 18], ['EM-1090', 'Étiquette traçabilité', 'Bobine de 1 000', 'bob.', 19.8, 20, 6, 24], ['EM-1120', 'Film étirable 450 mm', 'Rouleau 300 m', 'rlx', 11.2, 20, 12, 48]] },
  { p: 'toque', g: 'plan', c1: '#1c4e80', c2: '#ea6a47', t: 'IBM Plex Mono', x: 'IBM Plex Sans', dt: 'iso', nb: 'fr', lab: 3, ens: 'conseil', delai: 45, tag: 'Cuisines professionnelles', support: 'pdf', art: [
    ['IC-F06', 'Four mixte 6 niveaux', 'Alimentation triphasée', 'pce', 5890, 20, 1, 1], ['IC-T18', 'Table inox adossée 180 cm', 'Étagère basse', 'pce', 412, 20, 1, 4], ['IC-GR4', 'Grill charbon encastré', 'Cheminée comprise', 'pce', 3950, 20, 1, 1], ['IC-LAV', 'Lave-vaisselle à capot', 'Adoucisseur intégré', 'pce', 3120, 20, 1, 1], ['IC-POS', 'Pose et mise en service', '', 'forf.', 680, 20, 1, 1]] },
  { p: 'assiette', g: 'galerie', c1: '#2d2a32', c2: '#c06e52', t: 'Playfair Display', x: 'Josefin Sans', dt: 'long', nb: 'fr', lab: 2, ens: 'conseil', delai: 30, tag: 'Vaisselle et arts de la table', support: 'pdf', art: [
    ['UB-AS27', 'Assiette plate grès 27 cm', 'Émail sable', 'pce', 11.9, 20, 48, 160], ['UB-VB45', 'Verre à bordeaux 45 cl', 'Cristallin', 'pce', 6.8, 20, 48, 144], ['UB-CST', 'Couteau à steak', 'Manche olivier', 'pce', 14.5, 20, 24, 96], ['UB-PLB', 'Planche de service chêne', '40 × 25 cm', 'pce', 23, 20, 10, 40]] },
  { p: 'vague', g: 'bandeau', c1: '#4c6e91', c2: '#dbe7f0', t: 'Josefin Sans', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 4, ens: 'conseil', delai: 15, tag: 'Location et entretien de linge', support: 'scan', art: [
    ['LG-NAP', 'Nappe blanche 180 × 180', 'Location et lavage', 'pce', 3.1, 20, 60, 180], ['LG-SRV', 'Serviette de table', 'Location et lavage', 'pce', 0.48, 20, 300, 900], ['LG-TAB', 'Tablier boucher', 'Lavage 90 °C', 'pce', 1.9, 20, 30, 90], ['LG-TOR', 'Torchon métis', 'Location et lavage', 'pce', 0.39, 20, 150, 500], ['LG-LIV', 'Collecte et livraison', '', 'pass.', 18, 20, 2, 6]] },
  { p: 'losange', g: 'erp', c1: '#00756f', c2: '#9bd3ce', t: 'Archivo', x: 'Archivo', dt: 'barre', nb: 'fr', lab: 1, ens: 'froid', delai: 45, tag: 'Hygiène professionnelle', support: 'scan', art: [
    ['HY20410', 'Détergent dégraissant alcalin', 'Bidon 20 L', 'bidon', 47.6, 20, 2, 8], ['HY20433', 'Désinfectant contact alimentaire', 'Bidon 5 L', 'bidon', 28.9, 20, 4, 14], ['HY31002', 'Gants nitrile noirs', 'Boîte de 100', 'boîte', 9.7, 20, 10, 40], ['HY31077', 'Charlottes', 'Paquet de 100', 'pqt', 5.2, 20, 6, 20], ['HY40110', 'Essuie-mains', 'Colis de 20', 'colis', 26.4, 20, 5, 18], ['HY40215', 'Sacs poubelle 130 L', 'Carton de 200', 'ct', 38.5, 20, 3, 10], ['HY50001', 'Pastilles lave-vaisselle', 'Seau 10 kg', 'seau', 61, 20, 2, 6]] },
  { p: 'plume', g: 'artisan', c1: '#8a3324', c2: '#d9a441', t: 'Abril Fatface', x: 'Bitter', dt: 'long', nb: 'fr', lab: 0, ens: 'viandes', delai: 10, tag: 'Volailles fermières', support: 'pdf', art: [
    ['VO-11', 'Poulet fermier jaune', 'Prêt à cuire, 1,8 kg', 'pce', 11.8, 5.5, 20, 70], ['VO-15', 'Canette de Barbarie', '', 'pce', 16.4, 5.5, 10, 30], ['VO-21', 'Pintade', '', 'pce', 13.9, 5.5, 10, 30], ['VO-30', 'Œufs plein air', 'Plateau de 30', 'plt', 9.2, 5.5, 8, 30], ['VO-36', 'Caille désossée', 'Barquette de 4', 'barq.', 14.6, 5.5, 8, 24]] },
  { p: 'meule', g: 'lateral', c1: '#38523f', c2: '#e9b949', t: 'Fraunces', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 0, ens: 'selection', delai: 30, tag: 'Affineurs de fromages', support: 'photo', art: [
    ['FR-02', 'Comté 24 mois', 'Quart de meule', 'kg', 24.9, 5.5, 8, 22], ['FR-08', 'Tomme de brebis', 'Entière', 'kg', 21.7, 5.5, 5, 14], ['FR-13', 'Burrata 125 g', 'Lot de 8', 'lot', 19.6, 5.5, 5, 18], ['FR-19', 'Pecorino poivré', 'Demi-meule', 'kg', 18.3, 5.5, 5, 14], ['FR-25', 'Chèvre cendré', 'Lot de 6', 'lot', 17.4, 5.5, 4, 14]] },
  { p: 'grain', g: 'affiche', c1: '#2b1d14', c2: '#e4572e', t: 'Abril Fatface', x: 'Space Grotesk', dt: 'point', nb: 'fr', lab: 3, ens: 'conseil', delai: 30, tag: 'Cafés torréfiés lentement', support: 'pdf', art: [
    ['CAF-ET', 'Éthiopie lavé, grains', 'Sac 1 kg', 'sac', 27.5, 5.5, 8, 30], ['CAF-BL', 'Assemblage maison', 'Sac 1 kg', 'sac', 21.9, 5.5, 12, 48], ['CAF-DK', 'Décaféiné eau', 'Sac 1 kg', 'sac', 25.6, 5.5, 4, 12], ['CAF-MC', 'Location machine 2 groupes', 'Mois', 'mois', 145, 20, 1, 1], ['CAF-FI', 'Filtres papier', 'Lot de 500', 'lot', 12.4, 20, 2, 8]] },
  { p: 'cornet', g: 'cartes', c1: '#c2417c', c2: '#4bb3a7', t: 'DM Sans', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 4, ens: 'selection', delai: 15, tag: 'Glaces et sorbets turbinés', support: 'pdf', art: [
    ['GL-VAN', 'Glace vanille bourbon', 'Bac 5 L', 'bac', 38.9, 5.5, 4, 14], ['GL-CIT', 'Sorbet citron de Menton', 'Bac 5 L', 'bac', 34.5, 5.5, 4, 14], ['GL-NOI', 'Glace noisette', 'Bac 5 L', 'bac', 42.8, 5.5, 3, 10], ['GL-FRA', 'Sorbet fraise', 'Bac 5 L', 'bac', 35.9, 5.5, 3, 12], ['GL-COR', 'Cornets gaufrés', 'Carton de 200', 'ct', 29, 5.5, 2, 6]] },
  { p: 'flamme', g: 'lettre', c1: '#7a3b12', c2: '#3b3b3b', t: 'Libre Baskerville', x: 'Libre Baskerville', dt: 'long', nb: 'fr', lab: 2, ens: 'viandes', delai: 15, tag: 'Salaisons et fumage au hêtre', support: 'scan', art: [
    ['DF-04', 'Saumon fumé main', 'Bande tranchée', 'kg', 48.5, 5.5, 4, 14], ['DF-09', 'Bresaola de bœuf', 'Demi-pièce', 'kg', 36.2, 5.5, 5, 15], ['DF-12', 'Magret fumé', 'Entier', 'kg', 29.4, 5.5, 5, 14], ['DF-17', 'Pancetta roulée', 'Entière', 'kg', 19.8, 5.5, 6, 18]] },
];

// Ce que le groupe vend, par enseigne
const VENTES = {
  viandes: [['GV-201', 'Côte de bœuf Black Angus', 'Origine États-Unis, maturée 30 j', 'kg', 38.9, 5.5, 12, 45], ['GV-214', 'Entrecôte Wagyu', 'Persillage 6-7', 'kg', 112, 5.5, 4, 12], ['GV-220', 'Filet de bœuf', 'Sans chaînette', 'kg', 46.5, 5.5, 8, 28], ['GV-233', 'Bavette d’aloyau', 'Sous vide', 'kg', 21.8, 5.5, 10, 40], ['GV-241', 'Steak haché façon bouchère, surgelé', '180 g, lot de 20', 'lot', 42, 5.5, 8, 30], ['GV-255', 'Picanha', 'Origine Argentine', 'kg', 27.6, 5.5, 8, 25]],
  selection: [['GS-08', 'Coffret viandes maturées', 'Assortiment 8 pièces', 'coff.', 189, 5.5, 4, 14], ['GS-15', 'Charcuteries fines à trancher', 'Assortiment sous vide de 2 kg', 'pce', 74, 5.5, 6, 20], ['GS-22', 'Condiments maison', 'Lot de 12 bocaux', 'lot', 88, 5.5, 3, 10], ['GS-31', 'Vin rouge sélection', 'Carton de 6', 'ct', 132, 20, 3, 12], ['GS-40', 'Rôti de veau prêt à cuire, surgelé', '', 'kg', 34.2, 5.5, 8, 24]],
  conseil: [['GC-AUD', 'Audit de carte viande', 'Analyse des marges et des portions', 'jour', 780, 20, 1, 3], ['GC-FOR', 'Formation découpe', 'Groupe de 8 personnes', 'sess.', 640, 20, 1, 3], ['GC-AFF', 'Affinage à façon', 'Cave à 1,5 °C, 28 jours', 'kg', 3.4, 5.5, 60, 220, 'façon'], ['GC-MNU', 'Création de menu saisonnier', '', 'forf.', 920, 20, 1, 1], ['GC-SRV', 'Accompagnement au service', 'Soirée', 'soirée', 410, 20, 1, 4]],
  froid: [['GL-STK', 'Stockage positif +2 °C', 'Palette / semaine', 'pal.', 21.5, 20, 12, 60], ['GL-NEG', 'Stockage négatif -20 °C', 'Palette / semaine', 'pal.', 27.8, 20, 6, 40], ['GL-PIC', 'Préparation de commandes', '', 'colis', 1.35, 20, 120, 600], ['GL-LIV', 'Livraison dernier kilomètre', 'Véhicule électrique', 'tour', 95, 20, 3, 14], ['GL-ETQ', 'Réétiquetage traçabilité', '', 'colis', 0.42, 20, 100, 500]],
};
const NATURES = { Boucherie: ['viandes', ['couteau', 'vache', 'flamme']], Restaurant: ['conseil', ['assiette', 'toque', 'feuille', 'soleil']], 'Hôtel': ['selection', ['arche', 'etoile', 'vague', 'losange']], Grossiste: ['froid', ['cube', 'camion', 'ble']] };

// Banques : noms du classeur. Capital, RCI et couleurs fictifs, aucun logo réel.
const BANQUES = {
  BNP: { nom: 'BNP Paribas Monaco', capital: '12 000 000', rci: '00 S 01012', c1: '#3d4f5c', c2: '#d5dde2', t: 'Work Sans', p: 'vague' },
  CFM: { nom: 'CFM Indosuez & Crédit Agricole Monaco', capital: '10 000 000', rci: '00 S 01026', c1: '#4a4458', c2: '#d6d0e0', t: 'Libre Baskerville', p: 'losange' },
  SG: { nom: 'Société Générale Private Banking Monaco', capital: '15 000 000', rci: '00 S 01033', c1: '#4f4a41', c2: '#8f8878', t: 'Archivo', p: 'arche' },
  CMB: { nom: 'CMB Monaco', capital: '18 000 000', rci: '00 S 01047', c1: '#35524a', c2: '#cfe0d8', t: 'Cormorant Garamond', p: 'cube' },
  BPCE: { nom: 'Banque Populaire Méditerranée & Caisse d’Épargne Côte d’Azur', capital: '14 000 000', rci: '00 S 01058', c1: '#59485a', c2: '#dccfdc', t: 'DM Sans', p: 'etoile' },
};
for (const b of Object.values(BANQUES)) b.denom = b.nom;
// Conservation par référence : température à la livraison (°C) et durée restante (jours). Durées internes, pas des seuils légaux.
const GEL = [-220, -181], FROID = [5, 34];
const CONSERVATION = [[/^GL-(VAN|CIT|NOI|FRA)$/, GEL, [240, 420]], [/^GV-241$|^GS-40$/, GEL, [120, 240]], [/^GL-COR$|^CAF-(ET|BL|DK)$|^EP-|^GS-22$/, null, [180, 500]], [/^GS-31$/, null, null], [/^FL/, FROID, null], [/^VO-30$/, FROID, [18, 24]], [/^VO-/, FROID, [6, 9]], [/^FR-|^LT-05$/, FROID, [25, 60]], [/^LT-/, FROID, [9, 21]], [/^DF-|^GS-15$/, FROID, [20, 40]], [/^(BV|VE|AG|GV|GS)-/, FROID, [10, 21]]];
const DESSECHE = { 'Loup de ligne 1/2 kg': 1, 'Daurade royale': 1, 'Gambero rosso': 1, 'Poulpe de roche': 1, 'Saint-pierre': 1 };
const conserver = (l) => { if (l.un === 'mois' || l.un === 'forf.') return { temp: null, jours: null }; const x = CONSERVATION.find(([r]) => r.test(l.ref)); if (x) return { temp: x[1], jours: x[2] }; if (DESSECHE[l.des]) return { temp: [2, 18], jours: [2, 5] }; if (/Huîtres/.test(l.des)) return { temp: [50, 90], jours: [7, 10] }; return { temp: null, jours: null }; };
const POIDS = { 'GV-241': 3.6, 'GS-08': 1.6, 'GS-15': 2, 'GS-22': 4.2, 'GS-31': 7.5 }; // poids net d'une unité, en kg
const RUES = ['rue de Démonstration', 'avenue de Démonstration', 'quai de Démonstration', 'allée de Démonstration'];
// Contacts des fournisseurs et des clients : jamais les mêmes personnes que dans le groupe
const CONTACTS = ['Responsable du compte', 'Service des ventes', 'Responsable des ventes', 'Assistant du service commercial']; // fournisseurs
const CONTACTS_CLIENT = ['Responsable des achats', 'Responsable des approvisionnements', 'Service des achats', 'Direction de l’établissement'];
const PERSONNES = ['Administrateur délégué unique', 'Comptable de la société', 'Alix Montferran', 'Sacha Brévaine', 'Président du conseil', 'Administrateur sans délégation', 'Responsable des ventes', 'Gérant de la filiale', 'Responsable d’activité', 'Morgan Estival'];

// Palettes et polices des 50 clients : combinées à dix gabarits, sans répétition.
const PALETTES = [['#7b2d26', '#e0a458'], ['#22577a', '#57cc99'], ['#3c1642', '#1dd3b0'], ['#264653', '#e76f51'], ['#5f0f40', '#fb8b24'], ['#1b4332', '#95d5b2'], ['#3d405b', '#e07a5f'], ['#003049', '#f77f00'], ['#6f1d1b', '#bb9457'], ['#2b2d42', '#ef233c'], ['#386641', '#a7c957'], ['#4a4e69', '#c9ada7']];
const TYPOS = [['Inter', 'Inter'], ['Playfair Display', 'Work Sans'], ['Oswald', 'DM Sans'], ['Bitter', 'Bitter'], ['Space Grotesk', 'IBM Plex Sans'], ['Josefin Sans', 'Josefin Sans'], ['Fraunces', 'DM Sans'], ['Barlow Condensed', 'Archivo'], ['Libre Baskerville', 'Libre Baskerville'], ['IBM Plex Mono', 'IBM Plex Mono'], ['Abril Fatface', 'Work Sans']];
const GABARITS_CLIENT = ['suisse', 'lateral', 'erp', 'galerie', 'carnet', 'diagonale', 'cartes', 'artisan', 'bandeau', 'plan', 'etal', 'lettre', 'kraft', 'bulle', 'affiche', 'domaine', 'matrice'];

// Dans une phrase, une personne désignée par sa fonction prend son article (« le responsable des achats ») ; un nom de personne reste tel quel
const lArticle = (q) => (/^(Responsable|Service|Direction|Comptable|Technicien|Président|Gérant|Administrateur|Actionnaire)/.test(q) ? (q[0] === 'A' ? 'l’' : /^Direction/.test(q) ? 'la ' : 'le ') + q[0].toLowerCase() + q.slice(1) : q);
const auNomDe = (q) => lArticle(q).replace(/^le /, 'au ').replace(/^(?=la |l’)/, 'à ');
const deLa = (q) => lArticle(q).replace(/^le /, 'du ').replace(/^(?=la |l’)/, 'de ');
// « de Ubac » s’écrit « d’Ubac »
const de = (x) => (/^[AEIOUYÀÂÉÈÊÎÔ]/.test(x) ? 'd’' : 'de ') + x;

module.exports = { lArticle, auNomDe, deLa, de, conserver, POIDS, SOCIETE, NOMS, ENSEIGNES, FOURNISSEURS, VENTES, NATURES, BANQUES, RUES, PERSONNES, CONTACTS, CONTACTS_CLIENT, PALETTES, TYPOS, GABARITS_CLIENT };
