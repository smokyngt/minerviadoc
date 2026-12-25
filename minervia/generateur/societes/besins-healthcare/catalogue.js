// Identités, articles et styles de Besins Healthcare, laboratoire pharmaceutique : gels, capsules, comprimés et solutions.
// Noms : ceux du classeur, et rien d'autre. Une personne ou un tiers absent du classeur est désigné par sa fonction. Montants, adresses et numéros sont fictifs.
// Article : [référence, désignation, précision, unité, prix HT, TVA %, qté min, qté max]
const SOCIETE = {
  nomDossier: 'besins-healthcare',
  nom: 'Besins Healthcare',            // nom du classeur, affiché tel quel
  denom: 'Besins Healthcare SAM', forme: 'SAM', // forme sociale donnée par la personne, absente du classeur
  adresse: ['1 rue de Démonstration', '98000 Monaco'],
  capital: '1 500 000', rci: '00 S 06240', tva: 'FR 00 000 624 000',
  // Réglages lus par les outils communs
  code: 'BES', marque: 'Gamme', atelier: ['Bâtiment de production', '2 rue de Démonstration', '98000 Monaco'], styleDefaut: 'gels', interdits: 'SIAMP|CEDAP|Sirocane|Cédrat|Girandole|Bastérane|chasse|robinet|siphon', comptePaiement: { banque: 'SG', graine: 'besins-SG01' },
  frais: { salarie: 'Salarié matricule S03', service: 'achats', responsable: 'Responsable administratif et financier', no: '03', libelles: { Carburant: 'RECHARGE UTILITAIRE', Parking: 'PARKING UTILITAIRE' } },
  expedition: 'Transport entre 15 et 25 °C, à l’abri de l’humidité et de la lumière. Ne pas gerber les palettes. Compter les colis avant de signer.',
};
const NOMS = { BDC: 'Bon de commande', BDL: 'Bon de livraison', BDS: 'Bon de service', RIB: 'Relevé d’identité bancaire' };

// Les quatre gammes : quatre chartes pour les documents que la société émet
const ADR = SOCIETE.adresse;
const ENSEIGNES = {
  gels:      { nom: 'Gels', tag: 'Gels transdermiques', g: 'suisse', bl: 'plan', c1: '#0f4c81', c2: '#8ecae6', t: 'Inter', x: 'Inter', p: 'goutte', dt: 'barre', nb: 'fr', lab: 1, adr: ADR },
  capsules:  { nom: 'Capsules', tag: 'Capsules molles', g: 'lateral', bl: 'erp', c1: '#5a3e85', c2: '#d8c7f0', t: 'DM Sans', x: 'DM Sans', p: 'grain', dt: 'point', nb: 'fr', lab: 3, adr: ADR },
  comprimes: { nom: 'Comprimés', tag: 'Comprimés pelliculés', g: 'bandeau', bl: 'matrice', c1: '#17624f', c2: '#f0c987', t: 'Archivo', x: 'Work Sans', p: 'cube', dt: 'long', nb: 'fr', lab: 0, adr: ADR },
  solutions: { nom: 'Solutions', tag: 'Solutions buvables et gouttes', g: 'diagonale', bl: 'erp', c1: '#8a2f4f', c2: '#f3b7a6', t: 'Space Grotesk', x: 'IBM Plex Sans', p: 'vague', dt: 'barre', nb: 'fr', lab: 4, adr: ADR },
};

// F01 à F20, dans l'ordre du classeur. g = gabarit ; ens = gamme qui achète ; mat = la quantité achetée suit les besoins de la production (voir production.js)
const FOURNISSEURS = [
  { p: 'goutte', g: 'erp', c1: '#1d4e89', c2: '#f7b267', t: 'IBM Plex Sans', x: 'IBM Plex Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'gels', delai: 45, tag: 'Substances actives pour la pharmacie', support: 'pdf', mat: true, art: [
    ['AC-101', 'Substance active A, micronisée', 'Bidon scellé 1 kg', 'kg', 385, 20, 5, 20], ['AC-102', 'Substance active B, micronisée', 'Bidon scellé 1 kg', 'kg', 290, 20, 5, 20], ['AC-103', 'Substance active C, cristallisée', 'Bidon scellé 1 kg', 'kg', 340, 20, 5, 20], ['AC-104', 'Substance active D, soluble', 'Bidon scellé 1 kg', 'kg', 260, 20, 5, 20]] },
  { p: 'grain', g: 'suisse', c1: '#3d5a45', c2: '#e9c46a', t: 'Work Sans', x: 'Work Sans', dt: 'point', nb: 'fr', lab: 0, ens: 'comprimes', delai: 30, tag: 'Excipients de qualité pharmaceutique', support: 'pdf', mat: true, art: [
    ['EX-201', 'Lactose monohydraté', 'Sac 25 kg', 'kg', 3.9, 20, 50, 200], ['EX-202', 'Cellulose microcristalline', 'Sac 25 kg', 'kg', 7.8, 20, 50, 200], ['EX-203', 'Stéarate de magnésium', 'Sac 10 kg', 'kg', 11.5, 20, 10, 40], ['EX-204', 'Agent de pelliculage', 'Carton 10 kg', 'kg', 28.4, 20, 10, 40]] },
  { p: 'feuille', g: 'lateral', c1: '#53687e', c2: '#c2b2b4', t: 'Fraunces', x: 'Inter', dt: 'long', nb: 'fr', lab: 3, ens: 'gels', delai: 45, tag: 'Bases galéniques pour gels et capsules', support: 'pdf', mat: true, art: [
    ['GA-301', 'Base de gel hydroalcoolique', 'Bidon 20 kg', 'kg', 9.6, 20, 100, 400], ['GA-302', 'Gélatine pour capsules molles', 'Sac 25 kg', 'kg', 12.8, 20, 50, 200], ['GA-303', 'Huile végétale raffinée', 'Fût 50 kg', 'kg', 6.7, 20, 50, 200], ['GA-304', 'Glycérine végétale', 'Bidon 25 kg', 'kg', 3.2, 20, 50, 200]] },
  { p: 'bocal', g: 'plan', c1: '#0b6e75', c2: '#f28482', t: 'Archivo', x: 'DM Sans', dt: 'barre', nb: 'apos', lab: 2, ens: 'solutions', delai: 30, tag: 'Flacons, tubes et bouchages', support: 'pdf', mat: true, art: [
    ['FL-401', 'Flacon-pompe 80 g', 'Pompe doseuse montée', 'mille', 610, 20, 2, 8], ['FL-402', 'Tube aluminium 50 g', 'Verni intérieur', 'mille', 245, 20, 2, 8], ['FL-403', 'Flacon verre ambré 125 ml', 'Bouchon inviolable', 'mille', 385, 20, 2, 8], ['FL-404', 'Flacon compte-gouttes 30 ml', 'Verre ambré', 'mille', 420, 20, 2, 8]] },
  { p: 'losange', g: 'diagonale', c1: '#2b2d42', c2: '#ef8354', t: 'Barlow Condensed', x: 'Work Sans', dt: 'point', nb: 'fr', lab: 4, ens: 'capsules', delai: 45, tag: 'Films et aluminium pour plaquettes', support: 'scan', mat: true, art: [
    ['BL-501', 'Film thermoformable PVC-PVDC', 'Bobine 25 kg', 'kg', 8.9, 20, 50, 200], ['BL-502', 'Aluminium à sceller imprimé', 'Bobine 15 kg', 'kg', 17.6, 20, 20, 100], ['BL-503', 'Aluminium pour formage à froid', 'Bobine 25 kg', 'kg', 14.2, 20, 20, 100]] },
  { p: 'plume', g: 'galerie', c1: '#4a3f35', c2: '#d5bdaf', t: 'Libre Baskerville', x: 'IBM Plex Sans', dt: 'long', nb: 'fr', lab: 1, ens: 'capsules', delai: 30, tag: 'Notices et étiquettes imprimées', support: 'pdf', mat: true, art: [
    ['NO-601', 'Notice pliée 148 × 420', 'Papier 50 g, recto verso', 'mille', 46, 20, 5, 30], ['NO-602', 'Étiquette de flacon', 'Adhésif permanent', 'mille', 31, 20, 5, 30], ['NO-603', 'Vignette d’inviolabilité', 'Transparente', 'mille', 18, 20, 5, 30]] },
  { p: 'etoile', g: 'plan', c1: '#1b4965', c2: '#62b6cb', t: 'IBM Plex Mono', x: 'IBM Plex Mono', dt: 'court', nb: 'fr', lab: 3, ens: 'solutions', delai: 30, tag: 'Réactifs et kits d’analyse', support: 'pdf', art: [
    ['SA-01', 'Kit de contrôle microbiologique', '50 tests', 'kit', 186, 20, 1, 5], ['SA-02', 'Solution tampon pH 7', 'Flacon 1 L', 'flacon', 22.4, 20, 4, 16], ['SA-03', 'Étalon de référence', 'Flacon 100 mg', 'flacon', 148, 20, 1, 5], ['SA-04', 'Milieu de culture gélosé', 'Carton de 20', 'ct', 54, 20, 2, 12]] },
  { p: 'flocon', g: 'suisse', c1: '#386641', c2: '#a7c957', t: 'DM Sans', x: 'DM Sans', dt: 'barre', nb: 'fr', lab: 0, ens: 'solutions', delai: 30, tag: 'Consommables stériles', support: 'pdf', art: [
    ['ES-11', 'Gants stériles en nitrile', 'Boîte de 50 paires', 'bte', 38.5, 20, 6, 30], ['ES-12', 'Lingettes stériles', 'Sachet de 100', 'sachet', 24.9, 20, 6, 30], ['ES-13', 'Poche de transfert 5 L', 'Lot de 10', 'lot', 92, 20, 2, 10], ['ES-14', 'Écouvillon de surface', 'Boîte de 100', 'bte', 41, 20, 2, 10]] },
  { p: 'engrenage', g: 'matrice', c1: '#3a0ca3', c2: '#f9c74f', t: 'Space Grotesk', x: 'Inter', dt: 'point', nb: 'apos', lab: 2, ens: 'comprimes', delai: 60, tag: 'Instruments de laboratoire', support: 'pdf', art: [
    ['VI-21', 'Balance de précision 0,1 mg', 'Certificat joint', 'pce', 2480, 20, 1, 1], ['VI-22', 'Agitateur magnétique chauffant', '', 'pce', 312, 20, 1, 3], ['VI-23', 'Micropipette réglable', '100 à 1 000 µl', 'pce', 178, 20, 1, 6], ['VI-24', 'Verrerie jaugée', 'Classe A, assortiment', 'lot', 126, 20, 1, 5], ['VI-25', 'pH-mètre de paillasse', 'Électrode fournie', 'pce', 640, 20, 1, 2]] },
  { p: 'flocon', g: 'bandeau', c1: '#023e8a', c2: '#90e0ef', t: 'Oswald', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'solutions', delai: 45, tag: 'Armoires et accessoires de froid', support: 'pdf', art: [
    ['AF-31', 'Armoire réfrigérée 2 à 8 °C', '400 L, porte pleine', 'pce', 2950, 20, 1, 1], ['AF-32', 'Enregistreur de température', 'Sonde externe', 'pce', 164, 20, 1, 6], ['AF-33', 'Caisse isotherme 30 L', '', 'pce', 72, 20, 2, 12], ['AF-34', 'Accumulateur de froid', 'Lot de 12', 'lot', 39, 20, 2, 10]] },
  { p: 'flamme', g: 'affiche', c1: '#5f0f40', c2: '#fb8b24', t: 'Archivo', x: 'Archivo', dt: 'court', nb: 'fr', lab: 4, ens: 'gels', delai: 15, tag: 'Gaz de laboratoire et de production', support: 'pdf', art: [
    ['PG-41', 'Azote qualité pharmaceutique', 'Bouteille B50', 'bout.', 84, 20, 2, 8], ['PG-42', 'Air comprimé purifié', 'Bouteille B50', 'bout.', 58, 20, 2, 8], ['PG-43', 'Hélium pour analyse', 'Bouteille B20', 'bout.', 246, 20, 1, 3], ['PG-44', 'Détendeur double étage', '', 'pce', 215, 20, 1, 2]] },
  { p: 'etiquette', g: 'artisan', c1: '#495057', c2: '#74c69d', t: 'Bitter', x: 'Work Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'comprimes', delai: 30, tag: 'Vêtements de travail et de salle propre', support: 'scan', art: [
    ['VV-51', 'Combinaison de salle propre', 'Lavable', 'pce', 46, 20, 5, 20], ['VV-52', 'Blouse à manches longues', 'Coton et polyester', 'pce', 24.5, 20, 5, 25], ['VV-53', 'Charlottes', 'Carton de 500', 'ct', 29, 20, 2, 10], ['VV-54', 'Surchaussures', 'Carton de 500', 'ct', 34, 20, 2, 10]] },
  { p: 'palette', g: 'carnet', c1: '#6b4226', c2: '#ddb892', t: 'Work Sans', x: 'Work Sans', dt: 'court', nb: 'fr', lab: 2, ens: 'gels', delai: 15, tag: 'Palettes et rehausses', support: 'scan', art: [
    ['', 'Palette 800 × 1 200 traitée', '', 'pce', 11.8, 20, 20, 80], ['', 'Palette plastique hygiène', '', 'pce', 38, 20, 5, 25], ['', 'Rehausse pliante', '', 'pce', 9.4, 20, 10, 40]] },
  { p: 'eclair', g: 'diagonale', c1: '#14213d', c2: '#fca311', t: 'Inter', x: 'Inter', dt: 'barre', nb: 'fr', lab: 3, ens: 'capsules', delai: 30, tag: 'Matériel informatique', support: 'pdf', art: [
    ['JI-61', 'Ordinateur portable 14 pouces', '16 Go, 512 Go', 'pce', 1090, 20, 1, 2], ['JI-62', 'Écran 27 pouces', '', 'pce', 238, 20, 1, 4], ['JI-63', 'Lecteur de codes-barres', 'Codes 2D', 'pce', 195, 20, 1, 4], ['JI-64', 'Station d’accueil', '', 'pce', 142, 20, 1, 4]] },
  { p: 'plume', g: 'kraft', c1: '#7f4f24', c2: '#b6ad90', t: 'Josefin Sans', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 1, ens: 'comprimes', delai: 30, tag: 'Bureautique et consommables', support: 'pdf', art: [
    ['OB-71', 'Papier A4 80 g', 'Carton de 5 ramettes', 'ct', 23.9, 20, 5, 25], ['OB-72', 'Cartouche d’impression noire', '', 'pce', 78, 20, 1, 6], ['OB-73', 'Classeurs à levier', 'Lot de 10', 'lot', 26.5, 20, 2, 10], ['OB-74', 'Fauteuil de bureau', '', 'pce', 189, 20, 1, 3]] },
  { p: 'goutte', g: 'erp', c1: '#9a031e', c2: '#ffd6a5', t: 'Barlow Condensed', x: 'IBM Plex Sans', dt: 'point', nb: 'apos', lab: 4, ens: 'gels', delai: 30, tag: 'Solvants et alcools purifiés', support: 'pdf', mat: true, art: [
    ['SO-701', 'Éthanol 96 % dénaturé', 'Bidon 25 kg', 'kg', 3.6, 20, 50, 200], ['SO-702', 'Eau purifiée en bidon', 'Bidon 25 kg', 'kg', 0.85, 20, 100, 400], ['SO-703', 'Propylène glycol', 'Bidon 25 kg', 'kg', 4.4, 20, 50, 200]] },
  { p: 'cube', g: 'suisse', c1: '#7c4a1e', c2: '#e6b88a', t: 'Space Grotesk', x: 'Work Sans', dt: 'barre', nb: 'fr', lab: 2, ens: 'capsules', delai: 45, tag: 'Étuis et caisses en carton', support: 'pdf', mat: true, art: [
    ['CA-801', 'Étui carton imprimé, petit format', 'Braille en relief', 'mille', 92, 20, 5, 30], ['CA-802', 'Étui carton imprimé, grand format', 'Braille en relief', 'mille', 128, 20, 5, 30], ['CA-803', 'Caisse de groupage', 'Double cannelure', 'mille', 640, 20, 1, 4]] },
  { p: 'vague', g: 'lateral', c1: '#006d77', c2: '#ffddd2', t: 'Fraunces', x: 'DM Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'solutions', delai: 30, tag: 'Filtres et membranes', support: 'pdf', art: [
    ['NF-81', 'Cartouche filtrante 0,2 µm', '10 pouces', 'pce', 148, 20, 2, 8], ['NF-82', 'Membrane 47 mm', 'Boîte de 100', 'bte', 96, 20, 1, 6], ['NF-83', 'Préfiltre 5 µm', '', 'pce', 34, 20, 4, 16], ['NF-84', 'Joint de porte-filtre', 'Lot de 10', 'lot', 27, 20, 2, 10]] },
  { p: 'cle', g: 'plan', c1: '#343a40', c2: '#e63946', t: 'IBM Plex Mono', x: 'IBM Plex Sans', dt: 'point', nb: 'fr', lab: 3, ens: 'comprimes', delai: 30, tag: 'Étalons et appareils de mesure', support: 'pdf', art: [
    ['NM-91', 'Masse étalon 100 g', 'Certificat joint', 'pce', 164, 20, 1, 3], ['NM-92', 'Thermomètre de référence', 'Certificat joint', 'pce', 286, 20, 1, 2], ['NM-93', 'Manomètre numérique', '', 'pce', 212, 20, 1, 3], ['NM-94', 'Pied à coulisse numérique', '150 mm', 'pce', 78, 20, 1, 4]] },
  { p: 'soleil', g: 'bandeau', c1: '#2d6a4f', c2: '#ffb703', t: 'Archivo', x: 'Inter', dt: 'barre', nb: 'fr', lab: 1, ens: 'solutions', delai: 30, tag: 'Hygiène et désinfection des locaux', support: 'pdf', art: [
    ['TH-01', 'Détergent désinfectant', 'Bidon 5 L', 'bidon', 32, 20, 4, 16], ['TH-02', 'Solution hydroalcoolique', 'Carton de 12', 'ct', 58, 20, 2, 10], ['TH-03', 'Essuie-mains', 'Carton de 20', 'ct', 36.5, 20, 4, 16], ['TH-04', 'Sacs pour déchets de laboratoire', 'Rouleau de 50', 'rlx', 19.8, 20, 4, 20]] },
];

// Ce que la société fabrique et vend, par gamme. Médicaments : 2,1 % s'ils sont remboursables, 10 % sinon (Code des taxes, art. 59 et 53, extraits à valider)
const R = 'remboursable', N = 'non remboursable';
const VENTES = {
  gels: [['GT-080', 'Gel transdermique 80 g', `Flacon-pompe, ${R}`, 'pce', 11.9, 2.1, 200, 700], ['GT-050', 'Gel transdermique 50 g', `Tube, ${R}`, 'pce', 8.4, 2.1, 200, 700], ['GT-081', 'Gel transdermique 80 g, dosage fort', `Flacon-pompe, ${N}`, 'pce', 14.6, 10, 150, 600], ['GT-051', 'Gel local 50 g', `Tube, ${N}`, 'pce', 7.9, 10, 200, 700], ['GT-052', 'Gel local 50 g, sans alcool', `Tube, ${N}`, 'pce', 8.7, 10, 150, 600]],
  capsules: [['CM-100', 'Capsule molle 100 mg', `Boîte de 30, ${R}`, 'bte', 6.8, 2.1, 300, 1000], ['CM-200', 'Capsule molle 200 mg', `Boîte de 15, ${R}`, 'bte', 7.6, 2.1, 300, 1000], ['CM-101', 'Capsule molle 100 mg', `Boîte de 90, ${N}`, 'bte', 16.4, 10, 150, 500], ['CM-201', 'Capsule molle 200 mg', `Boîte de 45, ${N}`, 'bte', 17.8, 10, 150, 500], ['CM-300', 'Capsule molle 300 mg', `Boîte de 30, ${N}`, 'bte', 15.2, 10, 150, 500]],
  comprimes: [['CP-025', 'Comprimé pelliculé 25 mg', `Boîte de 30, ${R}`, 'bte', 5.9, 2.1, 300, 1100], ['CP-050', 'Comprimé pelliculé 50 mg', `Boîte de 30, ${R}`, 'bte', 7.2, 2.1, 300, 1100], ['CP-051', 'Comprimé pelliculé 50 mg', `Boîte de 90, ${N}`, 'bte', 15.8, 10, 150, 500], ['CP-100', 'Comprimé sécable 100 mg', `Boîte de 30, ${N}`, 'bte', 9.4, 10, 200, 800], ['CP-150', 'Comprimé orodispersible 150 mg', `Boîte de 20, ${N}`, 'bte', 10.6, 10, 200, 700]],
  solutions: [['SB-125', 'Solution buvable 125 ml', `Flacon, ${R}`, 'pce', 7.4, 2.1, 250, 900], ['SB-126', 'Solution buvable 125 ml, sans sucre', `Flacon, ${N}`, 'pce', 9.8, 10, 200, 800], ['SB-030', 'Solution en gouttes 30 ml', `Compte-gouttes, ${N}`, 'pce', 10.9, 10, 200, 700], ['SB-031', 'Solution en gouttes 30 ml, dosage fort', `Compte-gouttes, ${N}`, 'pce', 13.7, 10, 150, 600], ['SB-127', 'Suspension buvable 125 ml', `Flacon, ${N}`, 'pce', 10.2, 10, 200, 700]],
};
// Nomenclatures : matière achetée et quantité pour une unité vendue, dans l'unité de la matière (kg, mille)
const gel = (a, q, fl, kg) => ({ [a]: q, 'GA-301': kg, 'SO-701': kg / 4, 'SO-703': kg / 20, [fl]: 0.001, 'NO-601': 0.001, 'CA-802': 0.001, 'CA-803': 0.00002 });
const caps = (a, q, n) => ({ [a]: q, 'GA-302': n * 0.0003, 'GA-303': n * 0.0004, 'GA-304': n * 0.0001, 'BL-501': n * 0.0005, 'BL-502': n * 0.0001, 'NO-601': 0.001, [n > 30 ? 'CA-802' : 'CA-801']: 0.001, 'CA-803': 0.00001 });
const comp = (a, q, n) => ({ [a]: q, 'EX-201': n * 0.00015, 'EX-202': n * 0.0001, 'EX-203': n * 0.000004, 'EX-204': n * 0.00001, 'BL-502': n * 0.0001, 'BL-503': n * 0.0004, 'NO-601': 0.001, 'NO-603': 0.001, [n > 30 ? 'CA-802' : 'CA-801']: 0.001, 'CA-803': 0.00001 });
const sol = (a, q, fl, kg) => ({ [a]: q, 'SO-702': kg, 'GA-304': kg / 10, [fl]: 0.001, 'NO-601': 0.001, 'NO-602': 0.001, 'CA-801': 0.001, 'CA-803': 0.00002 });
const NOMENCLATURES = {
  'GT-080': gel('AC-101', 0.001, 'FL-401', 0.08), 'GT-050': gel('AC-102', 0.001, 'FL-402', 0.05), 'GT-081': gel('AC-101', 0.002, 'FL-401', 0.08), 'GT-051': gel('AC-104', 0.001, 'FL-402', 0.05), 'GT-052': gel('AC-104', 0.001, 'FL-402', 0.05),
  'CM-100': caps('AC-102', 0.003, 30), 'CM-200': caps('AC-102', 0.003, 15), 'CM-101': caps('AC-102', 0.009, 90), 'CM-201': caps('AC-102', 0.009, 45), 'CM-300': caps('AC-102', 0.009, 30),
  'CP-025': comp('AC-103', 0.00075, 30), 'CP-050': comp('AC-103', 0.0015, 30), 'CP-051': comp('AC-103', 0.0045, 90), 'CP-100': comp('AC-103', 0.003, 30), 'CP-150': comp('AC-103', 0.003, 20),
  'SB-125': sol('AC-104', 0.002, 'FL-403', 0.125), 'SB-126': sol('AC-104', 0.002, 'FL-403', 0.125), 'SB-030': sol('AC-104', 0.001, 'FL-404', 0.03), 'SB-031': sol('AC-104', 0.002, 'FL-404', 0.03), 'SB-127': sol('AC-104', 0.0025, 'FL-403', 0.125),
};
// Premier mot du nom du client → gamme achetée et pictogrammes
const NATURES = { Pharma: ['capsules', ['camion', 'cube', 'losange']], Pharmacie: ['gels', ['feuille', 'goutte', 'soleil']], Clinique: ['solutions', ['vague', 'arche', 'etoile']], Laboratoires: ['comprimes', ['flocon', 'grain', 'losange']] };
const TAGS = { Pharma: 'Distribution en gros de médicaments', Pharmacie: 'Pharmacie d’officine', Clinique: 'Établissement de soins', Laboratoires: 'Laboratoire pharmaceutique' };

// Banques : noms du classeur. Couleurs neutres, aucun logo, RCI et capital fictifs
const BANQUES = {
  BNP: { nom: 'BNP Paribas Monaco', capital: '12 000 000', rci: '00 S 01012', c1: '#3d4f5c', c2: '#d5dde2', t: 'Work Sans', p: 'vague' },
  CFM: { nom: 'CFM Indosuez & Crédit Agricole Monaco', capital: '10 000 000', rci: '00 S 01026', c1: '#4a4458', c2: '#d6d0e0', t: 'Libre Baskerville', p: 'losange' },
  SG: { nom: 'Société Générale Private Banking Monaco', capital: '15 000 000', rci: '00 S 01033', c1: '#4f4a41', c2: '#8f8878', t: 'Archivo', p: 'arche' },
  CMB: { nom: 'CMB Monaco', capital: '18 000 000', rci: '00 S 01047', c1: '#35524a', c2: '#cfe0d8', t: 'Cormorant Garamond', p: 'cube' },
  BPCE: { nom: 'Banque Populaire Méditerranée & Caisse d’Épargne Côte d’Azur', capital: '14 000 000', rci: '00 S 01058', c1: '#59485a', c2: '#dccfdc', t: 'DM Sans', p: 'etoile' },
};
for (const b of Object.values(BANQUES)) b.denom = b.nom;
const POIDS = { 'GT-080': 0.14, 'GT-050': 0.08, 'GT-081': 0.14, 'GT-051': 0.08, 'GT-052': 0.08, 'CM-100': 0.05, 'CM-200': 0.04, 'CM-101': 0.12, 'CM-201': 0.08, 'CM-300': 0.06, 'CP-025': 0.03, 'CP-050': 0.03, 'CP-051': 0.07, 'CP-100': 0.04, 'CP-150': 0.03, 'SB-125': 0.29, 'SB-126': 0.29, 'SB-030': 0.09, 'SB-031': 0.09, 'SB-127': 0.29 }; // kg par unité, emballage compris
const RUES = ['rue de Démonstration', 'avenue de Démonstration', 'quai de Démonstration', 'allée de Démonstration'];
const CONTACTS = ['Responsable du compte', 'Service des ventes', 'Responsable des ventes', 'Assistant du service commercial']; // fournisseurs
const CONTACTS_CLIENT = ['Responsable des achats', 'Responsable des approvisionnements', 'Service des achats', 'Direction de l’établissement'];
const PERSONNES = ['Responsable administratif et financier', 'Directeur de la production', 'Responsable des achats', 'Pharmacien responsable qualité', 'Président du conseil', 'Administrateur délégué unique', 'Administrateur sans délégation', 'Responsable des ventes', 'Comptable de la société', 'Technicien de production principal'];
const PALETTES = [['#0f4c5c', '#f2a65a'], ['#4c2a85', '#f7c948'], ['#17553b', '#f2c14e'], ['#1e3a8a', '#7cc6f2'], ['#7a3413', '#f3b562'], ['#1b2430', '#4fc79a'], ['#7a1f3d', '#f2a7bd'], ['#3b5a1a', '#b5d96b'], ['#0c4a6e', '#f59a5b'], ['#54207a', '#6fd3e0'], ['#3f3f46', '#f08a80'], ['#134e4a', '#d9b382'], ['#1d2d50', '#d8b84a']];
const TYPOS = [['Space Grotesk', 'Inter'], ['Libre Baskerville', 'Work Sans'], ['Archivo', 'Archivo'], ['Playfair Display', 'DM Sans'], ['Barlow Condensed', 'Work Sans'], ['Bitter', 'IBM Plex Sans'], ['Josefin Sans', 'Work Sans'], ['Fraunces', 'Inter'], ['Oswald', 'Oswald'], ['IBM Plex Mono', 'IBM Plex Sans'], ['Work Sans', 'DM Sans']];
const GABARITS_CLIENT = ['bandeau', 'suisse', 'matrice', 'erp', 'lateral', 'diagonale', 'plan', 'galerie', 'kraft', 'affiche'];

module.exports = { POIDS, SOCIETE, NOMS, ENSEIGNES, FOURNISSEURS, VENTES, NOMENCLATURES, NATURES, TAGS, BANQUES, RUES, PERSONNES, CONTACTS, CONTACTS_CLIENT, PALETTES, TYPOS, GABARITS_CLIENT };
