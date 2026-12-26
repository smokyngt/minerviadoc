// Construit les données métier : chaînes d'achat et de vente, comptes bancaires, puis le contenu de chaque document.
const C = require('./catalogue'); const O = require('../../lib/outils');
const { rng, cent, jour, plus, ouvre, p2, iban } = O;

const LIBELLES = [
  { ref: 'Réf.', des: 'Désignation', qte: 'Qté', un: 'Unité', pu: 'P.U. HT', tva: 'TVA', ht: 'Montant HT', totht: 'Total HT', totttc: 'Total TTC', net: 'Net à payer' },
  { ref: 'Code art.', des: 'Libellé', qte: 'Quantité', un: 'U.', pu: 'PU net HT', tva: 'Tx', ht: 'Total HT', totht: 'Base HT', totttc: 'Montant TTC', net: 'NET À PAYER' },
  { ref: 'Article', des: 'Produit', qte: 'Nombre', un: 'Cond.', pu: 'Prix HT', tva: 'TVA %', ht: 'Total HT', totht: 'Sous-total HT', totttc: 'Total TTC', net: 'Reste à régler' },
  { ref: 'N°', des: 'Description', qte: 'Qté', un: 'Unité', pu: 'Prix unit. HT', tva: 'Taux', ht: 'Montant HT', totht: 'Montant hors taxes', totttc: 'Montant toutes taxes', net: 'À payer' },
  { ref: 'Référence', des: 'Détail', qte: 'Qté', un: '', pu: 'Prix € HT', tva: 'T.V.A.', ht: 'Somme HT', totht: 'Total hors taxe', totttc: 'Total TTC', net: 'Total dû' },
];

// Prestataires de services : bon de service et attestation de service fait, pas de livraison
const SERVICES = ['F02', 'F04', 'F14'];
// Lots de l'atelier : mois de fabrication à prendre quand celui du mois précédent n'existe pas ou ne suffit pas ;
// jour de fabrication des coffrets, de décembre 2025 (0) à décembre 2026 (mêmes dates que gestion-production.js)
const LOT_REPORTE = { '8-40': 7, '1-40': 0, '3-40': 2, '6-241': 4 }, JOUR_COFFRET = [16, 19, 16, 16, 16, 20, 16, 15, 18, 15, 15, 17, 17];
const lotAtelier = (code, m) => `LP${m < 1 ? '25' : '26'}${p2(m < 1 ? m + 12 : m)}-${code}`;

module.exports = function modele(lignes) {
  const nomsF = [...new Set(lignes.filter((l) => l.dossier === 'Fournisseur').map((l) => l.tiers))];
  const nomsC = [...new Set(lignes.filter((l) => l.dossier === 'Client').map((l) => l.tiers))];
  const banqueDe = {}; const moisDe = {};
  // Les cas particuliers (avoirs, retards) sont ceux que liste le classeur.
  const cas = (re) => new Set(lignes.filter((l) => re.test(l.typologie)).map((l) => (l.nom.match(/ ([FC]\d{3})-/) || [])[1]));
  const avecAvoir = cas(/^Avoir/), enRetard = cas(/^Relance/);
  for (const l of lignes) {
    if (l.dossier !== 'Interne' && l.typologie.startsWith('RIB ')) banqueDe[l.tiers] = l.typologie.slice(4);
    const m = l.typologie === 'Facture' && l.nom.match(/^(\d\d)-2026-Facture ([FC]\d+)-/); if (m) moisDe[m[2]] = { mois: +m[1], tiers: l.tiers };
  }

  let coord = null; // adresse et téléphone propres à chaque tiers
  function tiers(nom) {
    coord = coord || O.coordonneesUniques([...nomsF, ...nomsC], 'tiers', C.RUES, __dirname);
    const f = nomsF.indexOf(nom), k = f >= 0 ? f : nomsC.indexOf(nom), r = rng('tiers' + nom);
    const slug = nom.replace(/^SARL | Monaco$/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');
    const base = { nom, denom: f >= 0 ? nom : nom + ' SARL', court: nom.replace(/^SARL | Monaco$/g, ''), adresse: [`${r.int(2, 48)} ${r.un(C.RUES)}`, '98000 Monaco'], tel: '+377 00 00 ' + p2(r.int(10, 99)) + ' ' + p2(r.int(10, 99)), ...(coord[nom] && { adresse: [coord[nom].adresse, '98000 Monaco'], tel: coord[nom].tel }),
      mail: `contact@${slug}.example`, site: `www.${slug}.example`, rci: `00 S ${r.int(10000, 99999)}`, tva: `FR 00 000 ${r.int(100, 999)} ${r.int(100, 999)}`, capital: r.un(['15 000', '30 000', '50 000', '150 000']),
      contact: r.un(f >= 0 ? C.CONTACTS : C.CONTACTS_CLIENT), banque: banqueDe[nom], iban: iban(nom, banqueDe[nom]), bic: (banqueDe[nom] + 'XXXX').slice(0, 4) + 'MC00', code: (f >= 0 ? 'F' : 'C') + p2(k + 1) };
    if (f >= 0) return { ...base, style: C.FOURNISSEURS[f] };
    const [ens, pic] = C.NATURES[nom.split(' ')[0]], [c1, c2] = C.PALETTES[(k * 5 + Math.floor(k / 12)) % C.PALETTES.length], [t, x] = C.TYPOS[(k * 3) % C.TYPOS.length];
    return { ...base, style: { g: C.GABARITS_CLIENT[(k * 4) % C.GABARITS_CLIENT.length], c1, c2, t, x, p: pic[Math.floor(k / 4) % pic.length], dt: r.un(['barre', 'long', 'point', 'court']), nb: r.un(['fr', 'fr', 'colle', 'apos']), lab: k % 5, ens, tag: { Boucherie: 'Boucherie de quartier', Restaurant: 'Cuisine de saison', 'Hôtel': 'Chambres & table', Grossiste: 'Distribution alimentaire' }[nom.split(' ')[0]] } };
  }
  const enseigne = (e) => { const s = C.ENSEIGNES[e]; return { nom: s.nom, court: s.nom, denom: C.SOCIETE.denom, enseigne: s.nom, adresse: s.adr, tel: '+377 00 00 40 ' + (10 + Object.keys(C.ENSEIGNES).indexOf(e)), mail: `${e}@giraudi.example`, site: 'www.giraudi.example', rci: C.SOCIETE.rci, tva: C.SOCIETE.tva, capital: C.SOCIETE.capital, contact: rng(e).un(C.PERSONNES), banque: 'BNP', iban: iban('compte2'), bic: 'BNPXMC00', code: 'GIR', style: s }; };

  const memo = {};
  // Factures de vente : une seule série, continue et dans l'ordre des dates
  let rangs = null;
  const numeroter = () => { if (rangs) return; rangs = {}; Object.keys(moisDe).filter((x) => x[0] === 'C').map(calculer).sort((a, b) => a.d.facture - b.d.facture || a.n - b.n).forEach((c, i) => { rangs[c.num] = 1; c.no.facture = `G26-${String(i + 1).padStart(4, '0')}`; });
    // Avoirs de vente : une seconde série, continue elle aussi
    Object.keys(rangs).map(calculer).filter((c) => c.av).sort((a, b) => a.d.facture - b.d.facture || a.n - b.n).forEach((c, i) => { c.no.avoir = `AVC26-${String(i + 1).padStart(4, '0')}`; }); };
  const chaine = (num) => { if (num[0] === 'C') numeroter(); return calculer(num); };
  function calculer(num) {
    if (memo[num]) return memo[num];
    const { mois, tiers: nom } = moisDe[num], r = rng('chaine' + num), n = +num.slice(1), achat = num[0] === 'F', t = tiers(nom), ens = enseigne(t.style.ens);
    const cat = achat ? t.style.art : C.VENTES[t.style.ens];
    const nb = Math.min(cat.length, r.int(achat ? 3 : 2, cat.length));
    const L = r.melange(cat).slice(0, nb).map(([ref, des, sub, un, pu, tva, a, b, facon]) => { const kg = un === 'kg', q = kg ? cent(r.int(a * 10, b * 10) / 10) : r.int(a, b), px = cent(pu * (1 + (r.int(-3, 3) / 100)));
      return { ref, des, sub, un, pu: px, tva, facon, q, ht: cent(q * px), lot: 'L' + r.int(26000, 26999), dlc: null, temp: r.int(5, 34) && '' }; });
    const service = achat && SERVICES.includes(t.code), ferme = achat ? !service : n % 2 === 1; // livraison de biens, sinon prestation
    const df = ouvre(jour(2026, mois, r.int(3, 24))), delai = achat ? t.style.delai : r.un([15, 30, 30, 45]);
    const d = { facture: df, devis: ouvre(plus(df, -r.int(12, 18))), bdc: ouvre(plus(df, -r.int(7, 10))), da: ouvre(plus(df, -r.int(19, 23))), bl: ouvre(plus(df, -r.int(1, 3))), ech: plus(df, delai) };
    // Facture émise dès la livraison, au plus tard à la fin du même mois (Code des taxes, art. 71, I, 3°)
    if (d.bl.getUTCMonth() !== d.facture.getUTCMonth()) d.bl = d.facture;
    // Affinage à façon de 28 jours : commande passée au moins un mois avant la fin
    if (L.some((l) => l.ref === 'GC-AFF')) { d.bdc = ouvre(plus(d.bl, -36)); d.devis = ouvre(plus(d.bl, -43)); }
    const rc = rng('conservation' + num); for (const l of L) { const k = C.conserver(l); r.int(8, 40); if (k.temp) l.temp = (rc.int(...k.temp) / 10).toFixed(1).replace('.', ','); if (k.jours) l.dlc = plus(d.bl, rc.int(...k.jours));
      // Produits de l'atelier : lot du mois précédent, déjà libéré (voir gestion-production.js)
      const at = { 'GV-241': '241', 'GS-40': '40', 'GS-08': '08' }[l.ref]; if (at) { const mf = LOT_REPORTE[`${mois - 1}-${at}`] ?? mois - 1; l.lot = lotAtelier(at, mf); l.dlc = at === '08' ? plus(jour(2026, mf, JOUR_COFFRET[mf]), 45) : jour(2026, mf + 10, 0); } if (service || (!achat && ['conseil', 'froid'].includes(t.style.ens))) l.lot = ''; }
    const retard = enRetard.has(num); d.paie = ouvre(plus(d.ech, retard ? r.int(24, 38) : achat ? 0 : r.int(-3, 5))); d.relance = ouvre(plus(d.ech, 10));
    // Cas avec avoir : la première ligne est facturée au-delà de la quantité acceptée.
    const avoir = avecAvoir.has(num); if (avoir && d.paie < ouvre(plus(df, 11))) d.paie = ouvre(plus(df, 11)); // on attend l'avoir pour payer le net
    const tot = totaux(L), seq = 100 + O.hash(nom) % 700 + n * 3, a26 = '26';
    const fmt = [`FA-2026-${seq}`, `26/${String(seq).padStart(5, '0')}`, `F${a26}${p2(mois)}${seq}`, `${seq}-${p2(mois)}`, `FC26.${seq}`][O.hash(nom) % 5];
    const no = { devis: `DV${String(d.devis.getUTCFullYear()).slice(2)}-${achat ? seq + 41 : String(n).padStart(4, '0')}`, bdc: achat ? `CF26-${p2(mois)}-${String(n).padStart(3, '0')}` : `BC ${seq + 17}`, bl: `${ferme ? 'BL' : 'BS'}${achat ? ' ' + (seq + 1200) : '26-' + String(n).padStart(4, '0')}`, facture: achat ? fmt : null, da: `DA-${String(n).padStart(3, '0')}`, br: `${service ? 'ASF' : 'BR'}-${String(n).padStart(4, '0')}`, avoir: achat ? `AV${a26}-${seq}` : `AVC26-${String(n).padStart(3, '0')}`, vir: `VIR26${p2(mois)}${String(n).padStart(3, '0')}` };
    let av = null;
    if (avoir) { const l0 = L[0], k = Math.max(1, Math.round(l0.q * 0.12)); av = { k, l: [{ ...l0, q: k, ht: cent(k * l0.pu) }] }; av.tot = totaux(av.l); }
    return (memo[num] = { num, n, achat, ferme, service, mois, tiers: t, ens, L, d, tot, no, av, delai, retard, regle: cent(tot.ttc - (av ? av.tot.ttc : 0)) });
  }
  function totaux(L) {
    const b = {}; for (const l of L) b[l.tva] = cent((b[l.tva] || 0) + l.ht);
    const tva = Object.entries(b).sort((x, y) => x[0] - y[0]).map(([t, base]) => ({ taux: +t, base, montant: cent(base * t / 100) }));
    const ht = cent(tva.reduce((s, x) => s + x.base, 0)), mt = cent(tva.reduce((s, x) => s + x.montant, 0));
    return { ht, tva, mt, ttc: cent(ht + mt) };
  }

  // ---- Comptabilité : banque, paie, TVA, balance (compta.js) ----
  let cp = null; const K = () => cp || (cp = require('./compta')({ chaine, moisDe }));
  const { COMPTES } = require('./compta'), releve = (c, m) => K().releve(c, m);

  // ---- Contenu d'un document commercial ----
  const ferme = (c) => c.ferme;
  // Où la prestation est faite : entrepôt, cave d'affinage, atelier du prestataire, sinon chez le client
  const lieu = (c, ach) => { const chez = [ach.court, ...ach.adresse].join(', '); if (c.ferme) return chez; if (c.achat) return c.tiers.code === 'F02' ? [c.tiers.court, ...c.tiers.adresse].join(', ') : chez;
    if (c.tiers.style.ens === 'froid') return ['Giraudi Logistique', ...C.ENSEIGNES.froid.adr].join(', '); return c.L.some((l) => l.ref === 'GC-AFF') ? `${chez}. Affinage : cave du groupe, ${C.SOCIETE.adresse.join(', ')}` : chez; };
  const denree = (l) => l.tva === 5.5 && !l.facon, durable = (c) => c.L.some((l) => l.dlc), froide = (c) => c.L.some((l) => l.temp);
  const PRIX = ['ref', 'des', 'q', 'un', 'pu', 'tva', 'ht'];
  function commercial(typ, c) {
    const F = c.tiers, G = c.ens, o = (emet, dest, style, x) => ({ genre: 'commercial', typ, em: emet, de: { ...dest, nom: dest.denom, adresse: dest.enseigne ? [dest.enseigne, ...dest.adresse] : dest.adresse, tvaVisible: /^(Facture|Avoir)/.test(typ) }, s: style, lab: LIBELLES[style.lab], lignes: c.L, cols: PRIX, tot: c.tot, chaine: c, encarts: [], signe: [], ...x });
    const [vend, ach] = c.achat ? [F, G] : [G, F];
    const pay = { iban: vend.iban, bic: vend.bic, banque: C.BANQUES[vend.banque].nom };
    const cond = `Paiement à ${c.delai} jours par virement.`;
    switch (typ) {
      case 'Devis': return o(vend, ach, vend.style, { titre: 'Devis', no: c.no.devis, date: c.d.devis, meta: [['Valable jusqu’au', plus(c.d.devis, 30)], ['Votre contact', vend.contact]], note: `${cond} Prix fermes pendant 30 jours.`, signe: ['Bon pour accord, date et signature'], encarts: [['Conditions', denree(c.L[0]) ? 'Produits livrés sous température dirigée entre 6 h et 11 h. Commande minimale de 250 € HT. Les poids réels peuvent varier de 5 %.' : 'Livraison comprise à Monaco. Délai de 5 jours ouvrés après accord. Toute prestation ajoutée fait l’objet d’un nouveau devis.']] });
      case 'BDC': return o(ach, vend, ach.style, { titre: 'Bon de commande', no: c.no.bdc, date: c.d.bdc, meta: [['Suivant devis', c.no.devis], [ferme(c) ? 'Livraison souhaitée' : 'Exécution souhaitée', c.d.bl]], note: `${cond} Merci de rappeler le numéro de commande sur vos documents.`, encarts: [[ferme(c) ? 'Lieu de livraison' : 'Lieu d’exécution', lieu(c, ach)]], signe: ['Validé par ' + C.lArticle(ach.contact)], paraphe: ach.contact, destTitre: 'Fournisseur' });
      case 'BDL': { const st = { ...vend.style, g: vend.style.bl || vend.style.g }; const frais = c.L.some(denree);
        return o(vend, ach, st, { titre: 'Bon de livraison', no: c.no.bl, date: c.d.bl, tot: null, cols: ['ref', 'des', 'q', 'un', 'lot', ...(durable(c) ? ['dlc'] : []), ...(froide(c) ? ['temp'] : [])], meta: [['Commande', c.no.bdc], ['Expédié le', c.d.bl], ['Tournée', 'T' + (1 + c.n % 6)]], encarts: frais && froide(c) ? [['Conservation', 'Viande hachée fraîche : +2 °C au plus. Autres produits frais : entre 0 et +4 °C. Surgelés : -18 °C ou moins. Respecter la date indiquée sur l’étiquette.']] : [], note: 'Réserves à noter sur ce bon au moment de la livraison.', signe: ['Livreur', 'Réception, nom et cachet'], paraphe: vend.contact, paraphe2: ach.contact, tampon: ['Reçu', O.date(c.d.bl)], bl: true }); }
      case 'BDS': return o(vend, ach, vend.style, { titre: 'Bon de service', no: c.no.bl.replace('BL', 'BS'), date: c.d.bl, tot: null, cols: ['ref', 'des', 'q', 'un', 'fait'], meta: [['Commande', c.no.bdc], ['Intervenant', vend.contact], ['Horaires', `${8 + c.n % 3} h 00 – ${15 + c.n % 4} h 30`]], encarts: [['Lieu d’exécution', lieu(c, ach)], ['Observations', 'Prestation réalisée conformément à la commande. Aucune réserve du client.']], signe: ['Intervenant', 'Client, service fait'], paraphe: vend.contact, paraphe2: ach.contact, bl: true });
      case 'Facture': return o(vend, ach, vend.style, { titre: 'Facture', no: c.no.facture, date: c.d.facture, ech: c.d.ech, meta: [['Commande', c.no.bdc], [ferme(c) ? 'Livraison' : 'Bon de service', ferme(c) ? c.no.bl : c.no.bl.replace('BL', 'BS')], [ferme(c) ? 'Livré le' : 'Achevé le', c.d.bl], ['Échéance', c.d.ech]], pay, talon: O.hash(vend.nom + 't') % 2 === 0 && c.L.length < 7, note: `${cond} En cas de retard, intérêts au taux légal monégasque à compter de la mise en demeure.${!c.achat && !['viandes', 'selection'].includes(F.style.ens) ? ' TVA acquittée d’après les débits.' : ''}`, net: true });
      case 'Demande d’achat': return o(G, { ...G, nom: 'Service achats', adresse: [C.SOCIETE.nom] }, { ...G.style, g: 'formulaire' }, { titre: 'Demande d’achat', no: c.no.da, date: c.d.da, meta: [['Demandeur', G.contact], ['Besoin pour le', c.d.bl], ['Fournisseur envisagé', F.court]], cols: ['des', 'q', 'un', 'ht'], note: 'Montant estimé, à confirmer par devis.', signe: ['Demandeur', 'Responsable budget'], paraphe: G.contact, paraphe2: 'Alix Montferran', tampon: ['Accordé', O.date(plus(c.d.da, 1))], budget: true });
      case 'Bon de réception': return o(G, F, { ...G.style, g: 'reception' }, { titre: 'Bon de réception', no: c.no.br, date: c.d.bl, tot: null, meta: [['Commande', c.no.bdc], ['Bon de livraison', c.no.bl], ['Quai', 'Q' + (1 + c.n % 4)]], cols: ['ref', 'des', 'q', 'recu', 'ecart', 'un', 'lot', ...(durable(c) ? ['dlc'] : []), ...(froide(c) ? ['temp'] : [])], signe: ['Réceptionnaire'], paraphe: 'Morgan Estival', destTitre: 'Reçu de', encarts: c.av ? [['Écart constaté', `${O.qte(c.av.k)} ${c.L[0].un} en moins sur « ${c.L[0].des} ». Avoir à demander.`]] : [] });
      case 'Attestation de service fait': return o(G, F, { ...G.style, g: 'reception' }, { titre: 'Attestation de service fait', no: c.no.br, date: c.d.bl, tot: null, meta: [['Commande', c.no.bdc], ['Bon de service', c.no.bl], ['Service constaté le', c.d.bl]], cols: ['ref', 'des', 'q', 'recu', 'ecart', 'un'], signe: ['Responsable du service'], paraphe: G.contact, destTitre: 'Prestataire', encarts: [['Constat', c.av ? `${O.qte(c.av.k)} ${c.L[0].un} non réalisé sur « ${c.L[0].des} ». Avoir à demander.` : 'Prestation réalisée conformément à la commande. Elle peut être facturée.']] });
      case 'Demande d’avoir': return o(G, F, { ...G.style, g: 'courrier' }, { titre: 'Demande d’avoir', no: 'DAV-' + c.num, date: plus(c.d.facture, 3), lignes: c.av.l, tot: c.av.tot, meta: [['Facture', c.no.facture], ['Réception', c.no.br]], intro: `Votre facture ${c.no.facture} du ${O.date(c.d.facture, 'long')} porte sur une quantité supérieure à celle que nous avons acceptée à la livraison. Merci de nous adresser un avoir pour la différence.`, fin: 'Le règlement sera effectué déduction faite de cet avoir.', paraphe: G.contact });
      case 'Avoir fournisseur': case 'Avoir client': return o(vend, ach, vend.style, { titre: 'Avoir', no: c.no.avoir, date: plus(c.d.facture, 7), lignes: c.av.l, tot: c.av.tot, meta: [['Facture d’origine', c.no.facture], ['Du', c.d.facture], [ferme(c) ? 'Livré le' : 'Achevé le', c.d.bl]], note: `Avoir à déduire de la facture ${c.no.facture}. Motif : ${c.achat ? 'quantité livrée inférieure' : (['viandes', 'selection'].includes(c.tiers.style.ens) ? 'retour de marchandise accepté' : 'prestation non retenue, accord du ' + O.date(plus(c.d.facture, 5)))}.`, avoir: true });
      case 'Relance de paiement': return o(G, F, { ...G.style, g: 'courrier' }, { titre: 'Relance de paiement', no: 'REL-' + c.num, date: c.d.relance, lignes: null, tot: null, meta: [['Facture', c.no.facture], ['Échéance', c.d.ech]], intro: `Sauf erreur de notre part, la facture ${c.no.facture} du ${O.date(c.d.facture, 'long')}, arrivée à échéance le ${O.date(c.d.ech, 'long')}, reste impayée. Merci de procéder à son règlement sous huit jours.`, somme: c.tot.ttc, pay, fin: 'Si votre paiement a été émis entre-temps, merci de ne pas tenir compte de ce courrier.', paraphe: G.contact });
      case 'Bon d’expédition et transport': return o(G, F, { ...G.style, g: 'expedition' }, { titre: 'Bon d’expédition et transport', poids: Math.ceil(c.L.reduce((s, l) => s + (l.un === 'kg' ? l.q : l.q * (C.POIDS[l.ref] || 1.8)), 0) * 10.8 + 40) / 10, no: 'EXP26-' + String(c.n).padStart(4, '0'), date: c.d.bl, tot: null, cols: ['ref', 'des', 'q', 'un', 'lot'], meta: [['Commande', c.no.bdc], ['Véhicule', 'Frigo ' + (1 + c.n % 5)], ['Colis', String(2 + c.n % 9)], ['Température', c.L.some((l) => l.temp[0] === '-') ? (c.L.some((l) => l.temp && l.temp[0] !== '-') ? '+2 / -18 °C' : '-18 °C') : '+2 °C']], signe: ['Expéditeur', 'Transporteur', 'Destinataire'], paraphe: G.contact, destTitre: 'Livrer à' });
      case 'Avis de paiement': return { genre: 'avis', typ, em: G, de: F, chaine: c, s: G.style, no: c.no.vir, date: c.d.paie, variante: c.n % 3, tot: c.tot };
    }
    return null;
  }

  // Aiguillage d'une ligne du classeur vers un document. Renvoie null si la typologie n'est pas encore prise en charge.
  // Modèles ajoutés par famille : un fichier par famille dans lib/documents (voir documents/LISEZMOI.md)
  let libres = null; const dossierDocs = require('path').join(__dirname, 'documents');
  const charger = () => { if (libres) return; libres = {}; for (const f of require('fs').readdirSync(dossierDocs).filter((x) => x.endsWith('.js')).sort()) Object.assign(libres, require('./documents/' + f)(api)); };
  function construire(l) {
    charger(); const f = libres[l.typologie]; if (f) { const n = l.nom.match(/ ([FC]\d{3})-/), t = l.nom.match(/^T(\d)-/), mm = l.nom.match(/^(\d\d)-2026/); const d = f(l, { mois: mm ? +mm[1] : null, trimestre: t ? +t[1] : null, chaine: n && moisDe[n[1]] ? chaine(n[1]) : null, tiers: l.dossier === 'Interne' ? null : tiers(l.tiers) }); return d && (d.genre ? d : { genre: 'libre', ...d, typ: l.typologie }); }
    const m = l.nom.match(/ ([FC]\d{3})-/);
    if (m && moisDe[m[1]]) return commercial(l.typologie, chaine(m[1]));
    if (l.dossier === 'Interne') {
      let x = l.typologie.match(/^RIB BNP (\d\d)$/); if (x) return { genre: 'rib', typ: 'RIB', b: 'BNP', tit: { nom: C.SOCIETE.denom, adresse: C.SOCIETE.adresse }, iban: iban('compte' + +x[1], 'BNP'), bic: 'BNPXMC00', variante: +x[1] - 1, compte: COMPTES[x[1]].nom };
      x = l.typologie.match(/^Relevé bancaire BNP (\d\d)$/); if (x) return { genre: 'releve', typ: 'Relevé bancaire', b: 'BNP', tit: { nom: C.SOCIETE.denom, adresse: C.SOCIETE.adresse }, variante: +x[1] - 1, r: releve(x[1], +l.nom.slice(0, 2)) };
      if (l.typologie === 'Note de frais et justificatifs') return { genre: 'frais', typ: l.typologie, mois: +l.nom.slice(0, 2) };
    } else if (l.typologie.startsWith('RIB ')) { const t = tiers(l.tiers), b = l.typologie.slice(4); return { genre: 'rib', typ: 'RIB', b, tit: t, iban: t.iban, bic: t.bic, variante: 3 + Object.keys(C.BANQUES).indexOf(b), compte: 'Compte professionnel' }; }
    return null;
  }
  const api = { construire, chaine, releve, tiers, enseigne, commercial, compta: K, nomsF, nomsC, moisDe, lotAtelier, SERVICES }; return api;
};
module.exports.LIBELLES = LIBELLES;
