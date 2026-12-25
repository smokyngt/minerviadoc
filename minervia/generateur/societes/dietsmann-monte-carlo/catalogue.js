// Identités, prestations et styles de Dietsmann Monte-Carlo : exploitation et maintenance de sites industriels. Elle vend des services, sans rien livrer.
// Noms : ceux du classeur, et rien d'autre. Une personne ou un tiers absent du classeur est désigné par sa fonction. Montants, adresses et numéros sont fictifs.
// Prestation : [référence, désignation, précision, unité, prix HT, TVA %, qté min, qté max]
const SOCIETE = {
  nomDossier: 'dietsmann-monte-carlo',
  nom: 'Dietsmann Monte-Carlo',
  denom: 'Dietsmann Monte-Carlo SAM', forme: 'SAM', // forme sociale absente du classeur, relevée dans des annuaires publics d'entreprises
  adresse: ['14 rue de Démonstration', '98000 Monaco'],
  capital: '1 000 000', rci: '00 S 07240', tva: 'FR 00 000 724 000',
  // Réglages lus par les outils communs
  code: 'DMC', marque: 'Activité', atelier: ['Atelier', '16 rue de Démonstration', '98000 Monaco'], styleDefaut: 'centrales', interdits: 'SIAMP|CEDAP|Besins|Mercure|Sirocane|Cédrat|Girandole|Bastérane|robinet|siphon|pharmac|galénique|médicament|marchandise|surgelé|épicerie', comptePaiement: { banque: 'SG', graine: 'dmc-SG01' },
  frais: { salarie: 'Salarié matricule S03', service: 'achats', responsable: 'Responsable administratif et financier', no: '03', libelles: { Carburant: 'VEHICULE INTERVENTION', Parking: 'PARKING INTERVENTION' } },
  expedition: '',
  besoins: ['Mission prévue', 'Nouveau chantier', 'Renouvellement'], // cases des demandes d'achat
};
const NOMS = { BDC: 'Bon de commande', BDL: 'Bon de livraison', BDS: 'Bon de service', RIB: 'Relevé d’identité bancaire' };

// Les quatre activités, une par famille de clients : quatre chartes pour les documents que la société émet
const ADR = SOCIETE.adresse;
const ENSEIGNES = {
  energies:    { nom: 'Énergies', tag: 'Exploitation de parcs et de réseaux d’énergie', g: 'suisse', bl: 'erp', c1: '#0b5563', c2: '#f2b84b', t: 'Archivo', x: 'Inter', p: 'eclair', dt: 'long', nb: 'fr', lab: 0, adr: ADR },
  centrales:   { nom: 'Centrales', tag: 'Maintenance de centrales de production', g: 'lateral', bl: 'matrice', c1: '#1f3a5f', c2: '#f08a4b', t: 'IBM Plex Sans', x: 'IBM Plex Sans', p: 'engrenage', dt: 'barre', nb: 'fr', lab: 3, adr: ADR },
  mines:       { nom: 'Mines', tag: 'Maintenance d’équipements miniers', g: 'diagonale', bl: 'plan', c1: '#5a4632', c2: '#e9c46a', t: 'Barlow Condensed', x: 'Work Sans', p: 'losange', dt: 'point', nb: 'fr', lab: 1, adr: ADR },
  raffineries: { nom: 'Raffineries', tag: 'Arrêts et maintenance de raffineries', g: 'bandeau', bl: 'erp', c1: '#7b2d26', c2: '#f4c7ab', t: 'Space Grotesk', x: 'DM Sans', p: 'flamme', dt: 'long', nb: 'fr', lab: 4, adr: ADR },
};

// F01 à F20, dans l'ordre du classeur. g = gabarit ; ens = activité qui achète ; siege = prestation rendue au siège, sinon à l'atelier
const FOURNISSEURS = [
  { p: 'eclair', g: 'suisse', c1: '#14507a', c2: '#cfe6f5', t: 'IBM Plex Sans', x: 'IBM Plex Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'centrales', delai: 45, tag: 'Étalonnage et réglage d’instruments', support: 'pdf', art: [
    ['IN-101', 'Étalonnage de capteurs de pression', 'Certificat remis', 'capteur', 145, 20, 12, 40], ['IN-102', 'Étalonnage de sondes de température', 'Certificat remis', 'sonde', 120, 20, 12, 40], ['IN-103', 'Réglage de boucles de régulation', '', 'boucle', 380, 20, 4, 14], ['IN-104', 'Technicien en instrumentation', 'Journée de 8 heures', 'jour', 640, 20, 3, 12]] },
  { p: 'arche', g: 'plan', c1: '#2f3e46', c2: '#84a98c', t: 'Space Grotesk', x: 'Inter', dt: 'barre', nb: 'fr', lab: 3, ens: 'raffineries', delai: 45, tag: 'Études et calculs', support: 'pdf', art: [
    ['IG-201', 'Étude de fiabilité d’équipements', 'Rapport remis', 'jour', 780, 20, 5, 16], ['IG-202', 'Calcul de tuyauterie', 'Note de calcul', 'note', 1150, 20, 2, 7], ['IG-203', 'Relevé et mise à jour de plans', '', 'plan', 210, 20, 6, 24]] },
  { p: 'losange', g: 'erp', c1: '#4a2545', c2: '#e0c3dc', t: 'Work Sans', x: 'Work Sans', dt: 'point', nb: 'fr', lab: 1, ens: 'raffineries', delai: 30, tag: 'Contrôles non destructifs', support: 'pdf', art: [
    ['CN-301', 'Contrôle de soudures par ultrasons', 'Rapport remis', 'soudure', 95, 20, 20, 70], ['CN-302', 'Contrôle par ressuage', '', 'pièce', 68, 20, 15, 50], ['CN-303', 'Mesure d’épaisseur de tuyauterie', '', 'point', 24, 20, 40, 160], ['CN-304', 'Inspecteur certifié', 'Journée de 8 heures', 'jour', 720, 20, 2, 8]] },
  { p: 'palette', g: 'diagonale', c1: '#8a4b08', c2: '#ffd9a0', t: 'Barlow Condensed', x: 'IBM Plex Sans', dt: 'barre', nb: 'apos', lab: 2, ens: 'mines', delai: 30, tag: 'Levage et manutention lourde', support: 'pdf', art: [
    ['LE-401', 'Grue mobile avec conducteur', '50 tonnes', 'jour', 1380, 20, 2, 7], ['LE-402', 'Chef de manœuvre', '', 'jour', 520, 20, 2, 7], ['LE-403', 'Plan de levage', '', 'plan', 460, 20, 1, 4]] },
  { p: 'plume', g: 'galerie', c1: '#9b2226', c2: '#f3d5b5', t: 'Libre Baskerville', x: 'Work Sans', dt: 'long', nb: 'fr', lab: 4, ens: 'energies', siege: 1, delai: 30, tag: 'Formation à la sécurité', support: 'pdf', art: [
    ['FO-501', 'Formation à l’habilitation électrique', 'Groupe de 6', 'session', 1480, 20, 1, 4], ['FO-502', 'Formation au travail en hauteur', 'Groupe de 6', 'session', 1260, 20, 1, 4], ['FO-503', 'Recyclage de sauveteur secouriste', '', 'personne', 165, 20, 3, 11]] },
  { p: 'camion', g: 'matrice', c1: '#33415c', c2: '#7dd3c0', t: 'IBM Plex Mono', x: 'IBM Plex Sans', dt: 'court', nb: 'fr', lab: 1, ens: 'centrales', delai: 30, tag: 'Personnel technique intérimaire', support: 'pdf', art: [
    ['IT-601', 'Mécanicien intérimaire', 'Heures effectuées', 'heure', 41.5, 20, 80, 220], ['IT-602', 'Électricien intérimaire', 'Heures effectuées', 'heure', 43.8, 20, 60, 180], ['IT-603', 'Tuyauteur intérimaire', 'Heures effectuées', 'heure', 45.2, 20, 60, 160]] },
  { p: 'soleil', g: 'affiche', c1: '#1d6a72', c2: '#ffd166', t: 'Playfair Display', x: 'DM Sans', dt: 'court', nb: 'fr', lab: 4, ens: 'mines', siege: 1, delai: 30, tag: 'Organisation de déplacements', support: 'pdf', art: [
    ['VO-701', 'Organisation d’un déplacement d’équipe', 'Honoraires d’agence', 'dossier', 320, 20, 3, 12], ['VO-702', 'Assistance pour visas', '', 'dossier', 115, 20, 4, 16], ['VO-703', 'Permanence téléphonique', 'Jour et nuit', 'mois', 480, 20, 1, 3]] },
  { p: 'goutte', g: 'lateral', c1: '#00695c', c2: '#b2dfdb', t: 'DM Sans', x: 'DM Sans', dt: 'point', nb: 'fr', lab: 0, ens: 'mines', delai: 30, tag: 'Secours sur les chantiers', support: 'scan', art: [
    ['ME-801', 'Secouriste présent sur site', 'Poste de 8 heures', 'poste', 390, 20, 4, 16], ['ME-802', 'Contrôle de trousses de secours', '', 'trousse', 38, 20, 8, 30], ['ME-803', 'Contrôle de défibrillateur', '', 'appareil', 92, 20, 2, 8]] },
  { p: 'cle', g: 'erp', c1: '#212529', c2: '#ffc300', t: 'Archivo', x: 'Archivo', dt: 'barre', nb: 'fr', lab: 3, ens: 'energies', delai: 30, tag: 'Gardiennage et rondes', support: 'pdf', art: [
    ['SE-901', 'Agent de sécurité', 'Heures de jour', 'heure', 29.5, 20, 60, 200], ['SE-902', 'Ronde de nuit', '', 'ronde', 46, 20, 15, 31], ['SE-903', 'Intervention sur alarme', '', 'sortie', 88, 20, 2, 6]] },
  { p: 'cube', g: 'carnet', c1: '#3d348b', c2: '#cdb4ff', t: 'Inter', x: 'Inter', dt: 'point', nb: 'colle', lab: 2, ens: 'centrales', siege: 1, delai: 30, tag: 'Maintenance informatique', support: 'pdf', art: [
    ['SI-011', 'Maintenance des postes de travail', '', 'poste', 48, 20, 12, 30], ['SI-012', 'Administration du serveur', '', 'jour', 610, 20, 1, 5], ['SI-013', 'Assistance aux utilisateurs', '', 'heure', 72, 20, 8, 36]] },
  { p: 'feuille', g: 'artisan', c1: '#5c4033', c2: '#e6ccb2', t: 'Josefin Sans', x: 'Work Sans', dt: 'long', nb: 'fr', lab: 0, ens: 'energies', siege: 1, delai: 30, tag: 'Conseil juridique', support: 'scan', art: [
    ['JU-021', 'Relecture de contrat de maintenance', '', 'contrat', 540, 20, 2, 7], ['JU-022', 'Consultation juridique', '', 'heure', 210, 20, 4, 14], ['JU-023', 'Rédaction de clauses', '', 'heure', 195, 20, 3, 10]] },
  { p: 'plume', g: 'kraft', c1: '#7f4f24', c2: '#ede0d4', t: 'Bitter', x: 'IBM Plex Sans', dt: 'court', nb: 'fr', lab: 4, ens: 'raffineries', siege: 1, delai: 30, tag: 'Traduction technique', support: 'pdf', art: [
    ['TD-031', 'Traduction de notice technique', 'Français vers anglais', 'page', 46, 20, 25, 90], ['TD-032', 'Relecture par un second traducteur', '', 'page', 14, 20, 25, 90], ['TD-033', 'Interprète en réunion', '', 'jour', 690, 20, 1, 3]] },
  { p: 'camion', g: 'bandeau', c1: '#264653', c2: '#e9c46a', t: 'Oswald', x: 'Work Sans', dt: 'barre', nb: 'apos', lab: 2, ens: 'mines', delai: 30, tag: 'Transport d’outillage', support: 'pdf', art: [
    ['LO-041', 'Transport d’outillage vers un site', '', 'trajet', 420, 20, 3, 12], ['LO-042', 'Mise en caisse et arrimage', '', 'caisse', 85, 20, 4, 18], ['LO-043', 'Formalités de transport', '', 'dossier', 130, 20, 2, 7]] },
  { p: 'engrenage', g: 'matrice', c1: '#1b4332', c2: '#95d5b2', t: 'IBM Plex Mono', x: 'IBM Plex Mono', dt: 'barre', nb: 'fr', lab: 1, ens: 'centrales', delai: 45, tag: 'Assistance technique sur machines tournantes', support: 'pdf', art: [
    ['AS-051', 'Expert en machines tournantes', 'Journée de 8 heures', 'jour', 890, 20, 4, 14], ['AS-052', 'Mesure et analyse de vibrations', '', 'machine', 260, 20, 5, 20], ['AS-053', 'Alignement d’arbres au laser', '', 'machine', 480, 20, 2, 8]] },
  { p: 'etoile', g: 'suisse', c1: '#6a040f', c2: '#ffba08', t: 'Fraunces', x: 'Inter', dt: 'long', nb: 'fr', lab: 3, ens: 'energies', siege: 1, delai: 45, tag: 'Conseil en organisation', support: 'pdf', art: [
    ['CO-061', 'Audit de l’organisation de maintenance', '', 'jour', 920, 20, 3, 10], ['CO-062', 'Animation d’atelier de travail', '', 'séance', 510, 20, 2, 6], ['CO-063', 'Rapport de recommandations', '', 'rapport', 1300, 20, 1, 2]] },
  { p: 'engrenage', g: 'plan', c1: '#023047', c2: '#fb8500', t: 'Archivo', x: 'Work Sans', dt: 'point', nb: 'fr', lab: 0, ens: 'raffineries', delai: 30, tag: 'Location d’équipements avec réglage', support: 'pdf', art: [
    ['EQ-071', 'Location de groupe électrogène', '100 kVA', 'jour', 185, 20, 8, 30], ['EQ-072', 'Location de compresseur', '', 'jour', 110, 20, 8, 30], ['EQ-073', 'Mise en service sur site', '', 'forfait', 390, 20, 1, 4]] },
  { p: 'soleil', g: 'diagonale', c1: '#386641', c2: '#f2e8cf', t: 'Work Sans', x: 'DM Sans', dt: 'barre', nb: 'fr', lab: 1, ens: 'raffineries', delai: 30, tag: 'Vérification des protections individuelles', support: 'scan', art: [
    ['PR-081', 'Vérification de harnais', 'Fiche par harnais', 'harnais', 32, 20, 15, 50], ['PR-082', 'Vérification d’appareil respiratoire', '', 'appareil', 58, 20, 10, 36], ['PR-083', 'Nettoyage de vêtements de protection', '', 'tenue', 14.5, 20, 40, 120]] },
  { p: 'vague', g: 'galerie', c1: '#0077b6', c2: '#caf0f8', t: 'DM Sans', x: 'DM Sans', dt: 'court', nb: 'fr', lab: 4, ens: 'mines', siege: 1, delai: 15, tag: 'Liaisons pour sites isolés', support: 'pdf', art: [
    ['TE-091', 'Liaison par satellite', 'Par site', 'mois', 640, 20, 2, 6], ['TE-092', 'Location de radio portative', '', 'radio', 39, 20, 15, 50], ['TE-093', 'Paramétrage de liaison', '', 'heure', 86, 20, 4, 12]] },
  { p: 'bocal', g: 'carnet', c1: '#495057', c2: '#ced4da', t: 'Inter', x: 'Work Sans', dt: 'point', nb: 'fr', lab: 2, ens: 'energies', siege: 1, delai: 30, tag: 'Archivage de dossiers techniques', support: 'pdf', art: [
    ['AR-001', 'Conservation de cartons d’archives', 'Par trimestre', 'carton', 4.8, 20, 150, 400], ['AR-002', 'Numérisation de dossiers techniques', '', 'dossier', 27, 20, 25, 90], ['AR-003', 'Recherche et envoi de dossier', '', 'dossier', 19, 20, 5, 25]] },
  { p: 'flocon', g: 'erp', c1: '#3a0ca3', c2: '#b8c0ff', t: 'Space Grotesk', x: 'Inter', dt: 'long', nb: 'fr', lab: 3, ens: 'centrales', siege: 1, delai: 30, tag: 'Hébergement informatique', support: 'pdf', art: [
    ['HE-011', 'Hébergement de serveur', '', 'mois', 290, 20, 3, 9], ['HE-012', 'Sauvegarde externalisée', '', 'mois', 165, 20, 3, 9], ['HE-013', 'Test de restauration', '', 'test', 240, 20, 1, 3]] },
];

// Ce que la société vend, par activité
const COMMUN = [['MN-01', 'Mécanicien de maintenance', 'Journée de 8 heures', 'jour', 690, 20, 5, 16], ['MN-02', 'Électricien de maintenance', 'Journée de 8 heures', 'jour', 710, 20, 4, 14], ['MN-03', 'Chef d’équipe', 'Journée de 8 heures', 'jour', 860, 20, 3, 10], ['MN-04', 'Préparation et planification des travaux', '', 'jour', 780, 20, 2, 7]];
const VENTES = {
  energies: [...COMMUN, ['EN-11', 'Conduite d’installation, poste de 8 heures', '', 'poste', 540, 20, 8, 24], ['EN-12', 'Visite préventive de poste électrique', 'Rapport remis', 'unité', 890, 20, 3, 10], ['EN-13', 'Thermographie d’armoires électriques', '', 'armoire', 165, 20, 10, 36], ['EN-14', 'Astreinte technique', 'Par semaine', 'semaine', 1280, 20, 2, 5]],
  centrales: [...COMMUN, ['CE-21', 'Révision de pompe d’alimentation', '', 'pompe', 2450, 20, 2, 5], ['CE-22', 'Contrôle de turbine', 'Rapport remis', 'jour', 1190, 20, 3, 10], ['CE-23', 'Analyse de vibrations', '', 'machine', 420, 20, 6, 24], ['CE-24', 'Nettoyage d’échangeur', '', 'unité', 1650, 20, 2, 6]],
  mines: [...COMMUN, ['MI-31', 'Révision de convoyeur', '', 'unité', 2180, 20, 2, 6], ['MI-32', 'Remplacement de réducteur', 'Main-d’œuvre seule', 'unité', 1740, 20, 2, 5], ['MI-33', 'Inspection de broyeur', 'Rapport remis', 'jour', 980, 20, 3, 10], ['MI-34', 'Graissage planifié', '', 'tournée', 310, 20, 8, 26]],
  raffineries: [...COMMUN, ['RA-41', 'Révision de vanne en atelier', '', 'vanne', 760, 20, 6, 20], ['RA-42', 'Supervision d’arrêt programmé', '', 'jour', 1120, 20, 4, 12], ['RA-43', 'Remplacement de joints de brides', 'Main-d’œuvre seule', 'bride', 145, 20, 16, 60], ['RA-44', 'Essai d’étanchéité', 'Procès-verbal remis', 'essai', 590, 20, 4, 14]],
};

// Premier mot du nom du client → activité et pictogrammes
const NATURES = { Énergies: ['energies', ['eclair', 'soleil', 'vague']], Centrale: ['centrales', ['engrenage', 'flamme', 'cube']], Mines: ['mines', ['losange', 'cle', 'arche']], Raffinerie: ['raffineries', ['flamme', 'goutte', 'bocal']] };
const TAGS = { Énergies: 'Production et réseaux d’énergie', Centrale: 'Centrale de production', Mines: 'Exploitation minière', Raffinerie: 'Raffinage' };

// Banques : noms du classeur. Couleurs neutres, aucun logo, RCI et capital fictifs
const BANQUES = {
  BNP: { nom: 'BNP Paribas Monaco', capital: '12 000 000', rci: '00 S 01012', c1: '#3d4f5c', c2: '#d5dde2', t: 'Work Sans', p: 'vague' },
  CFM: { nom: 'CFM Indosuez & Crédit Agricole Monaco', capital: '10 000 000', rci: '00 S 01026', c1: '#4a4458', c2: '#d6d0e0', t: 'Libre Baskerville', p: 'losange' },
  SG: { nom: 'Société Générale Private Banking Monaco', capital: '15 000 000', rci: '00 S 01033', c1: '#4f4a41', c2: '#8f8878', t: 'Archivo', p: 'arche' },
  CMB: { nom: 'CMB Monaco', capital: '18 000 000', rci: '00 S 01047', c1: '#35524a', c2: '#cfe0d8', t: 'Cormorant Garamond', p: 'cube' },
  BPCE: { nom: 'Banque Populaire Méditerranée & Caisse d’Épargne Côte d’Azur', capital: '14 000 000', rci: '00 S 01058', c1: '#59485a', c2: '#dccfdc', t: 'DM Sans', p: 'etoile' },
};
for (const b of Object.values(BANQUES)) b.denom = b.nom;
const RUES = ['rue de Démonstration', 'avenue de Démonstration', 'quai de Démonstration', 'allée de Démonstration'];
const CONTACTS = ['Responsable du compte', 'Service des ventes', 'Responsable des interventions', 'Assistant du service commercial']; // fournisseurs
const CONTACTS_CLIENT = ['Responsable des achats', 'Responsable de la maintenance', 'Service des achats', 'Direction du site'];
const PERSONNES = ['Responsable administratif et financier', 'Responsable de l’atelier', 'Responsable des achats', 'Responsable qualité et sécurité', 'Président du conseil', 'Administrateur délégué unique', 'Administrateur sans délégation', 'Responsable des contrats', 'Comptable de la société', 'Technicien de maintenance principal'];
const PALETTES = [['#17553b', '#f2c14e'], ['#7a3413', '#f3b562'], ['#1e3a8a', '#7cc6f2'], ['#54207a', '#6fd3e0'], ['#0f4c5c', '#f2a65a'], ['#3b5a1a', '#b5d96b'], ['#7a1f3d', '#f2a7bd'], ['#1b2430', '#4fc79a'], ['#134e4a', '#d9b382'], ['#0c4a6e', '#f59a5b'], ['#3f3f46', '#f08a80'], ['#1d2d50', '#d8b84a'], ['#4c2a85', '#f7c948']];
const TYPOS = [['Archivo', 'Archivo'], ['Bitter', 'IBM Plex Sans'], ['Space Grotesk', 'Inter'], ['Fraunces', 'Inter'], ['Barlow Condensed', 'Work Sans'], ['Libre Baskerville', 'Work Sans'], ['Josefin Sans', 'Work Sans'], ['Playfair Display', 'DM Sans'], ['IBM Plex Mono', 'IBM Plex Sans'], ['Oswald', 'Oswald'], ['Work Sans', 'DM Sans']];
const GABARITS_CLIENT = ['erp', 'kraft', 'bandeau', 'plan', 'matrice', 'galerie', 'suisse', 'affiche', 'lateral', 'diagonale'];

// Compte de charge de chaque fournisseur, de F01 à F20 : aussi la ligne budgétaire des demandes d'achat
const CHARGES = ['604000', '604000', '604000', '604000', '628500', '621100', '625100', '611400', '611200', '615600', '622600', '622800', '624100', '604000', '622600', '613500', '615700', '626000', '613600', '613700'];
SOCIETE.ligneBudget = (c) => CHARGES[+c.tiers.code.slice(1) - 1];
module.exports = { CHARGES, SOCIETE, NOMS, ENSEIGNES, FOURNISSEURS, VENTES, NATURES, TAGS, BANQUES, RUES, PERSONNES, CONTACTS, CONTACTS_CLIENT, PALETTES, TYPOS, GABARITS_CLIENT };
