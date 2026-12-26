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

const SERVICES = []; // tous les fournisseurs livrent des biens
const PROD = require('./production'), { aLa, present, enConge, SALARIES } = require('./compta');
// Comptes d'encaissement par pôle, imprimés sur les factures de vente
const ENCAISSE = { gros: 'BNP02', second: 'BNP02', prefa: 'CFM01', metal: 'CFM01' };
const cle = (k) => [k.slice(0, -2), k.slice(-2)], ibanDe = (k) => iban('pastor-' + k, cle(k)[0]), bicDe = (b) => (b + 'XXXX').slice(0, 4) + 'MC00';

// Un interlocuteur distinct par tiers : les prénoms et les noms de CONTACTS, croisés

module.exports = function modele(lignes) {
  const nomsF = [...new Set(lignes.filter((l) => l.dossier === 'Fournisseur').map((l) => l.tiers))];
  const nomsC = [...new Set(lignes.filter((l) => l.dossier === 'Client').map((l) => l.tiers))];
  const banqueDe = {}; const moisDe = {};
  // Les cas particuliers (avoirs, retards) sont ceux que liste le classeur.
  const cas = (re) => new Set(lignes.filter((l) => re.test(l.typologie)).map((l) => (l.nom.match(/ ([FC]\d{3})-/) || [])[1]));
  const avecAvoir = cas(/^Avoir/), enRetard = cas(/^Relance/), enTravaux = cas(/^BDS$/);
  for (const l of lignes) {
    if (l.dossier !== 'Interne' && l.typologie.startsWith('RIB ')) banqueDe[l.tiers] = l.typologie.slice(4);
    const m = l.typologie === 'Facture' && l.nom.match(/^(\d\d)-2026-Facture ([FC]\d+)-/); if (m) moisDe[m[2]] = { mois: +m[1], tiers: l.tiers };
  }

  let coord = null; // adresse et téléphone propres à chaque tiers
  function tiers(nom) {
    coord = coord || O.coordonneesUniques([...nomsF, ...nomsC], 'pastor-tiers', C.RUES, __dirname);
    const f = nomsF.indexOf(nom), k = f >= 0 ? f : nomsC.indexOf(nom), r = rng('pastor-tiers' + nom);
    const slug = nom.replace(/^SARL | Monaco$/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');
    const nat = f >= 0 ? null : C.NATURES[nom.split(' ')[0]], syndic = C.SYNDICS[Math.floor(k / 5) % C.SYNDICS.length], forme = nat ? nat.forme : 'sarl';
    const base = { nom, forme, denom: f >= 0 ? nom : { civile: nom, copropriete: `Syndicat des copropriétaires ${nom}`, sarl: nom + ' SARL', sam: nom + ' SAM', particulier: `${nom} – Propriétaire occupant` }[forme], court: nom.replace(/^SARL | Monaco$/g, ''), adresse: [`${r.int(2, 48)} ${r.un(C.RUES)}`, '98000 Monaco'], tel: '+377 00 00 ' + p2(r.int(10, 99)) + ' ' + p2(r.int(10, 99)), ...(coord[nom] && { adresse: [coord[nom].adresse, '98000 Monaco'], tel: coord[nom].tel }),
      mail: `contact@${slug}.example`, site: `www.${slug}.example`, rci: `00 S ${r.int(10000, 99999)}`, tva: `FR 00 000 ${r.int(100, 999)} ${r.int(100, 999)}`, capital: r.un(['15 000', '30 000', '50 000', '150 000']),
      contact: r.un(f >= 0 ? C.CONTACTS : forme === 'copropriete' ? ['Gestionnaire de la copropriété'] : forme === 'civile' ? ['Gérance de la société'] : C.CONTACTS_CLIENT), banque: banqueDe[nom], iban: iban('pastor' + nom, banqueDe[nom]), bic: (banqueDe[nom] + 'XXXX').slice(0, 4) + 'MC00', code: (f >= 0 ? 'F' : 'C') + p2(k + 1) };
    if (forme === 'sam') base.capital = r.un(['150 000', '300 000', '600 000']);
    // Identité imprimée quand le client n'est pas inscrit au répertoire du commerce : lib/gabarits.js affiche « statut » à la place du capital et du RCI
    if (forme === 'civile') Object.assign(base, { statut: `Société civile immobilière au capital de ${base.capital} €`, registre: `Registre spécial des sociétés civiles n° 00 SC ${r.int(10000, 99999)}`, rci: null });
    if (forme === 'copropriete') Object.assign(base, { statut: `Représenté par son syndic, ${syndic[0]}`, registre: `${syndic[1]}, 98000 Monaco`, syndic: syndic[0], rci: null, tva: null, capital: null });
    if (forme === 'particulier') Object.assign(base, { statut: 'Propriétaire occupant', registre: null, contact: C.PROPRIETAIRES[nom], rci: null, tva: null, capital: null });
    if (f >= 0) return { ...base, style: C.FOURNISSEURS[f] };
    const { ens, pic } = nat, [c1, c2] = C.PALETTES[(k * 5 + Math.floor(k / 12)) % C.PALETTES.length], [t, x] = C.TYPOS[(k * 3) % C.TYPOS.length];
    return { ...base, style: { g: C.GABARITS_CLIENT[(k * 4) % C.GABARITS_CLIENT.length], c1, c2, t, x, p: pic[Math.floor(k / 4) % pic.length], dt: r.un(['barre', 'long', 'point', 'court']), nb: r.un(['fr', 'fr', 'colle', 'apos']), lab: k % 5, ens, tag: nat.tag } };
  }
  const enseigne = (e, contact) => { const s = C.ENSEIGNES[e], k = ENCAISSE[e]; return { nom: s.nom, court: C.SOCIETE.nom, denom: C.SOCIETE.denom, enseigne: s.nom, adresse: s.adr, tel: '+377 00 00 64 ' + (40 + Object.keys(C.ENSEIGNES).indexOf(e)), mail: `${{ gros: 'gros-oeuvre', second: 'renovation', prefa: 'prefabrication', metal: 'metallerie' }[e]}@jb-pastor.example`, site: 'www.jb-pastor.example', rci: C.SOCIETE.rci, tva: C.SOCIETE.tva, capital: C.SOCIETE.capital, contact: contact || 'Inès Garoube', banque: cle(k)[0], iban: ibanDe(k), bic: bicDe(cle(k)[0]), code: C.SOCIETE.code, style: s }; };

  const memo = {};
  // Avant de lire une affaire : numéros de vente continus, lots fabriqués, quantités de matières achetées
  let prod = null;
  const preparer = () => { if (prod) return; const V = Object.keys(moisDe).filter((x) => x[0] === 'C').map(calculer), A = Object.keys(moisDe).filter((x) => x[0] === 'F').map(calculer); prod = PROD(V);
    V.sort((a, b) => a.d.facture - b.d.facture || a.n - b.n).forEach((c, i) => { c.no.facture = `BF26-${String(i + 1).padStart(4, '0')}`; if (!c.travaux) for (const l of c.L) l.lot = prod.lotVendu(l.ref, c.mois); });
    V.filter((c) => c.av).forEach((c, i) => { c.no.avoir = `BA26-${String(i + 1).padStart(4, '0')}`; });
    const W = C.ANCIENNES.map((_, i) => calculer('A' + String(i + 1).padStart(3, '0'))); W.slice().sort((a, b) => a.d.facture - b.d.facture || a.n - b.n).forEach((c, i) => { c.no.facture = `BF25-${String(108 + i).padStart(4, '0')}`; if (!c.travaux) for (const l of c.L) l.lot = prod.lotVendu(l.ref, 1); });
    prod.quantites(A); for (const c of A) chiffrer(c); prod.relier(A); for (const c of V) if (c.av) for (const l of c.av.l) l.lot = c.L[0].lot; equiper(V); };
  // Répartition des ouvriers : chaque jour ouvré, les présents se partagent les chantiers ouverts. Sert aux feuilles d'heures et aux équipes.
  let journees = null, CHANTIERS = []; const faites = {};
  function equiper(V) { CHANTIERS = V.filter((c) => c.travaux).sort((a, b) => a.chantier.debut - b.chantier.debut || a.n - b.n); journees = {};
    for (let d = CHANTIERS[0].chantier.debut; d <= O.jour(2026, 12, 31); d = plus(d, 1)) { if (!O.estOuvre(d)) continue; const act = CHANTIERS.filter((c) => c.chantier.debut <= d && d <= c.chantier.fin), hommes = SALARIES.filter((x) => x.ouvrier && x.lieu === 'chantier' && !enConge(x.mat, d)); if (!act.length) continue;
      const jourISO = O.iso(d), reste = (c) => { let n = 0; for (let x = d; x <= c.chantier.fin; x = plus(x, 1)) if (O.estOuvre(x)) n++; return (c.tot.ht / 135 - (faites[c.num] || 0)) / n; };
      hommes.forEach((h, i) => { const pris = Object.values(journees[jourISO] || {}), libre = act.filter((c) => !pris.includes(c.num)), choix = (i < act.length && libre.length ? libre : act).slice().sort((a, b) => reste(b) - reste(a))[0]; if (reste(choix) <= 0 && pris.includes(choix.num)) return; (journees[jourISO] = journees[jourISO] || {})[h.nom] = choix.num; faites[choix.num] = (faites[choix.num] || 0) + 7.8; }); }
    for (const c of CHANTIERS) { const e = {}; for (const [d, j] of Object.entries(journees)) for (const [n, num] of Object.entries(j)) if (num === c.num) (e[n] = e[n] || []).push(d); c.chantier.equipe = Object.entries(e).map(([nom, jours]) => ({ nom, jours })); c.chantier.heures = c.chantier.equipe.reduce((s, x) => s + x.jours.length * 7.8, 0); c.chantier.heures = cent(c.chantier.heures); } }
  const chiffrer = (c) => { for (const l of c.L) l.ht = cent(l.q * l.pu); c.tot = totaux(c.L); if (c.av) { const l0 = c.L[0], k = Math.max(1, Math.round(l0.q * 0.12)); c.av = { k, l: [{ ...l0, q: k, ht: cent(k * l0.pu) }] }; c.av.tot = totaux(c.av.l); } c.regle = cent(c.tot.ttc - (c.av ? c.av.tot.ttc : 0)); };
  const chaine = (num) => { preparer(); return calculer(num); };
  function calculer(num) {
    if (memo[num]) return memo[num];
    const vieux = num[0] === 'A' ? C.ANCIENNES[+num.slice(1) - 1] : null, { mois, tiers: nom } = vieux ? { mois: vieux[2], tiers: vieux[0] } : moisDe[num], r = rng('pastor-chaine' + num), n = +num.slice(1), achat = num[0] === 'F', t = tiers(nom), travaux = vieux ? !!vieux[1] : !achat && enTravaux.has(num), gamme = achat ? t.style.ens : travaux ? (['civile', 'sam'].includes(t.forme) || n % 12 === 0 ? 'gros' : 'second') : n % 4 === 1 ? 'prefa' : 'metal', ens = enseigne(gamme);
    // Travaux dans un logement achevé depuis plus de deux ans : 10 %, sur attestation du client (Code des taxes, art. 56 bis). Tout le reste : 20 %
    const reduit = travaux && ['copropriete', 'particulier'].includes(t.forme), avoir = avecAvoir.has(num);
    const cat = achat ? t.style.art : C.VENTES[gamme];
    const nb = Math.min(cat.length, r.int(achat ? 3 : 2, cat.length));
    const L = r.melange(cat).slice(0, nb).sort((x, y) => (travaux ? x[6] < 10 ? 1 : 0 : 0) - (travaux ? y[6] < 10 ? 1 : 0 : 0)).map(([ref, des, sub, un, pu, tva0, a, b]) => { const pas = achat || a < 25 ? 1 : a >= 80 && !travaux ? 10 : 5, tva = reduit ? 10 : tva0, q = Math.round(r.int(a, b) / pas) * pas, px = cent(pu * (1 + (r.int(-3, 3) / 100)));
      return { ref, des, sub, un, pu: px, tva, q, ht: cent(q * px), lot: 'L' + r.int(26000, 26999), dlc: null, temp: '' }; });
    const service = achat && SERVICES.includes(t.code), ferme = !service && !travaux; // livraison de biens, sinon travaux
    const df = ouvre(jour(2026, mois, r.int(3, 24))), delai = achat ? t.style.delai : vieux ? vieux[3] : r.un([30, 30, 45, 60]);
    const d = { facture: df, devis: ouvre(plus(df, -r.int(12, 18))), bdc: ouvre(plus(df, -r.int(7, 10))), da: ouvre(plus(df, -r.int(19, 23))), bl: ouvre(plus(df, -r.int(1, 3))), ech: plus(df, delai) };
    // Facture émise dès la livraison, au plus tard à la fin du même mois (Code des taxes, art. 71, I, 3°)
    if (d.bl.getUTCMonth() !== d.facture.getUTCMonth()) d.bl = d.facture;
    if (achat || travaux) for (const l of L) l.lot = travaux ? '' : l.lot;
    const retard = enRetard.has(num); d.paie = ouvre(plus(d.ech, retard ? r.int(24, 38) : achat ? 0 : r.int(-3, 5))); if (vieux && d.paie < jour(2026, 1, 5)) d.paie = jour(2026, 1, 8); d.relance = ouvre(plus(d.ech, 10));
    // Cas avec avoir : la première ligne est facturée au-delà de la quantité acceptée.
    if (avoir && d.paie < ouvre(plus(df, 11))) d.paie = ouvre(plus(df, 11)); // on attend l'avoir pour payer le net
    const tot = totaux(L); let chantier = null;
    if (travaux) { const jours = Math.max(5, Math.min(18, Math.round(tot.ht / 1700))); let fin = d.bl; while (!O.estOuvre(fin)) fin = plus(fin, -1); d.bl = fin; let deb = fin; for (let k = 1; k < jours;) { deb = plus(deb, -1); if (O.estOuvre(deb)) k++; }
      // Aucun chantier à cheval sur l'ouverture de l'exercice : le bilan d'ouverture ne porte pas de travaux en cours
      if (!vieux && deb < jour(2026, 1, 5)) { deb = jour(2026, 1, 5); fin = deb; for (let k = 1; k < jours;) { fin = plus(fin, 1); if (O.estOuvre(fin)) k++; } d.bl = fin; const avant = d.facture; d.facture = ouvre(plus(fin, 1)); const ecart = Math.round((d.facture - avant) / 864e5); d.ech = plus(d.ech, ecart); d.paie = ouvre(plus(d.paie, ecart)); d.relance = ouvre(plus(d.relance, ecart)); }
      d.bdc = ouvre(plus(deb, -r.int(10, 16))); d.devis = ouvre(plus(d.bdc, -r.int(8, 18))); chantier = { no: `CH26-${String(n).padStart(3, '0')}`, debut: deb, fin, jours, adresse: t.adresse, lieu: t.nom, conducteur: n % 3 === 0 && !enConge('S01', deb) ? 'Corentin Valsières' : aLa('travaux', deb), chef: aLa('chantier', fin) }; }
    const seq = 100 + O.hash('pastor' + nom) % 700 + n * 3, a26 = '26';
    const fmt = [`FA-2026-${seq}`, `26/${String(seq).padStart(5, '0')}`, `F${a26}${p2(mois)}${seq}`, `${seq}-${p2(mois)}`, `FC26.${seq}`][O.hash(nom) % 5];
    const no = { devis: `DV${String(d.devis.getUTCFullYear()).slice(2)}-${achat ? seq + 41 : String(n).padStart(4, '0')}`, bdc: achat ? `CB26-${p2(mois)}-${String(n).padStart(3, '0')}` : `BC ${seq + 17}`, bl: `${ferme ? 'BL' : 'BS'}${achat ? ' ' + (seq + 1200) : '26-' + String(n).padStart(4, '0')}`, facture: achat ? fmt : null, da: `DA-${String(n).padStart(3, '0')}`, br: `${service ? 'ASF' : 'BR'}-${String(n).padStart(4, '0')}`, avoir: achat ? `AV${a26}-${seq}` : null, vir: `VIR26${p2(mois)}${String(n).padStart(3, '0')}` };
    let av = null;
    if (avoir) { const l0 = L[0], k = Math.max(1, Math.round(l0.q * 0.12)); av = { k, l: [{ ...l0, q: k, ht: cent(k * l0.pu) }] }; av.tot = totaux(av.l); }
    if (vieux) { no.bl = no.bl.replace('26-', '25-'); if (chantier) { chantier.no = chantier.no.replace('26', '25'); chantier.equipe = []; chantier.heures = 0; } }
    return (memo[num] = { num, n, vieux: !!vieux, achat, ferme, service, travaux, gamme, reduit, chantier, mois, tiers: t, ens, L, d, tot, no, av, delai, retard, regle: cent(tot.ttc - (av ? av.tot.ttc : 0)) });
  }
  function totaux(L) {
    const b = {}; for (const l of L) b[l.tva] = cent((b[l.tva] || 0) + l.ht);
    const tva = Object.entries(b).sort((x, y) => x[0] - y[0]).map(([t, base]) => ({ taux: +t, base, montant: cent(base * t / 100) }));
    const ht = cent(tva.reduce((s, x) => s + x.base, 0)), mt = cent(tva.reduce((s, x) => s + x.montant, 0));
    return { ht, tva, mt, ttc: cent(ht + mt) };
  }

  // ---- Comptabilité : banque, paie, TVA, balance (compta.js) ----
  let cp = null; const K = () => cp || (cp = require('./compta')({ chaine, moisDe, anciennes: () => { preparer(); return C.ANCIENNES.map((_, i) => calculer('A' + String(i + 1).padStart(3, '0'))); }, production: () => { preparer(); return prod; } }));
  const { COMPTES } = require('./compta'), releve = (c, m) => K().releve(c, m);

  // ---- Contenu d'un document commercial ----
  const ferme = (c) => c.ferme;
  // Achats reçus au dépôt ; ventes livrées ou exécutées à l'adresse du client
  const lieu = (c, ach) => c.achat ? [C.SOCIETE.nom, ...C.SOCIETE.atelier].join(', ') : [ach.nom, ...ach.adresse].join(', ');
  const ATTESTATION = 'Le client certifie que les travaux portent sur un local d’habitation achevé depuis plus de deux ans et ne concourent pas à la production d’un immeuble neuf (Code des taxes, art. 56 bis, 3). TVA à 10 %.';
  const DEBITS = 'TVA acquittée d’après les débits.';
  const brut = (c) => { const net = c.L.reduce((s, l) => s + l.q * C.POIDS[l.ref], 0), beton = c.gamme === 'prefa', palettes = Math.max(1, Math.ceil(net / (beton ? 900 : 400))), colis = beton ? palettes : c.L.reduce((s, l) => s + Math.ceil(l.q / 4), 0); return { palettes, colis, poids: Math.ceil((net + palettes * 22) * 10) / 10 }; };
  const PRIX = ['ref', 'des', 'q', 'un', 'pu', 'tva', 'ht'];
  function commercial(typ, c) {
    const F = c.tiers, qui = (role, d) => aLa(role, d), quand = { Devis: c.d.devis, BDC: c.d.bdc, BDL: c.d.bl, BDS: c.d.bl, 'Demande d’achat': c.d.da, 'Bon de réception': c.d.bl, 'Demande d’avoir': plus(c.d.facture, 3), 'Relance de paiement': c.d.relance }[typ] || c.d.facture, G = { ...c.ens, contact: qui(typ === 'Relance de paiement' ? 'compta' : c.achat ? 'achat' : typ === 'BDS' ? 'travaux' : 'vente', quand) }, o = (emet, dest, style, x) => ({ genre: 'commercial', typ, em: emet, de: { ...dest, nom: dest.denom, adresse: dest.enseigne ? [dest.enseigne, ...dest.adresse] : dest.adresse, tvaVisible: /^(Facture|Avoir)/.test(typ) && !!dest.tva }, s: style, lab: LIBELLES[style.lab], lignes: c.L, cols: PRIX, tot: c.tot, chaine: c, encarts: [], signe: [], ...x });
    const [vend, ach] = c.achat ? [F, G] : [G, F];
    const pay = { iban: vend.iban, bic: vend.bic, banque: C.BANQUES[vend.banque].nom };
    const cond = `Paiement à ${c.delai} jours par virement.`, W = c.travaux;
    switch (typ) {
      case 'Devis': return o(vend, ach, vend.style, { titre: 'Devis', no: c.no.devis, date: c.d.devis, meta: [['Valable jusqu’au', plus(c.d.devis, 30)], ['Votre contact', vend.contact]], note: `${cond} Prix fermes pendant 30 jours.`, signe: ['Bon pour accord, date et signature'], encarts: W ? [['Exécution', `Fourniture et pose. Durée prévue : ${c.chantier.jours} jours ouvrés. Tout travail ajouté fait l’objet d’un nouveau devis accepté.`], ...(c.reduit ? [['Attestation du client', ATTESTATION]] : [])] : [['Conditions', c.achat ? 'Livraison comprise au dépôt, à Monaco. Délai de 8 jours ouvrés après accord, selon stock.' : 'Fabrication dans nos ateliers. Livraison comprise à Monaco, au pied du bâtiment, sans pose.']] });
      case 'BDC': return o(ach, vend, ach.style, { titre: 'Bon de commande', no: c.no.bdc, date: c.d.bdc, meta: [['Suivant devis', c.no.devis], [ferme(c) ? 'Livraison souhaitée' : 'Fin souhaitée', c.d.bl], ...(W ? [['Début souhaité', c.chantier.debut]] : [])], note: `${cond} Merci de rappeler le numéro de commande sur vos documents.`, encarts: [[ferme(c) ? 'Lieu de livraison' : 'Lieu d’exécution', lieu(c, ach)]], signe: ['Validé par ' + ach.contact], paraphe: ach.contact, destTitre: 'Fournisseur' });
      case 'BDL': { const st = { ...vend.style, g: vend.style.bl || vend.style.g };
        return o(vend, ach, st, { titre: 'Bon de livraison', no: c.no.bl, date: c.d.bl, tot: null, cols: ['ref', 'des', 'q', 'un', 'lot'], meta: [['Commande', c.no.bdc], ['Expédié le', c.d.bl], ['Véhicule', c.achat ? 'Camion ' + (1 + c.n % 6) : 'Camion-grue']], encarts: c.achat ? [['Lieu de livraison', lieu(c, ach)]] : [['Traçabilité', 'Le numéro de lot figure sur chaque palette ou chaque pièce. Le garder avec ce bon pour toute demande de garantie.']], note: 'Réserves à noter sur ce bon au moment de la livraison.', signe: ['Livreur', 'Réception, nom et signature'], paraphe: c.achat ? vend.contact : qui('atelier', c.d.bl), paraphe2: c.achat ? qui('depot', c.d.bl) : ach.contact, tampon: ['Reçu', O.date(c.d.bl)], bl: true }); }
      case 'BDS': return o(vend, ach, vend.style, { titre: 'Bon de service', no: c.no.bl.replace('BL', 'BS'), date: c.d.bl, tot: null, cols: ['ref', 'des', 'q', 'un', 'fait'], meta: [['Commande', c.no.bdc], ['Chantier', c.chantier.no], ['Ouvert le', c.chantier.debut], ['Achevé le', c.d.bl], ['Intervenant', vend.contact], ['Horaires', `${c.n % 2 ? '7 h 45' : '8 h 00'} – ${c.n % 2 ? '16 h 30' : '16 h 45'}`]], encarts: [['Lieu d’exécution', lieu(c, ach)], ['Observations', c.av ? `Travaux exécutés, sauf ${O.qte(c.av.k)} ${c.L[0].un} de « ${c.L[0].des} » retirés d’un commun accord. Matériaux repris.` : 'Travaux réalisés conformément à la commande. Aucune réserve du client.']], signe: ['Intervenant', 'Client, service fait'], paraphe: vend.contact, paraphe2: ach.contact, bl: true });
      case 'Facture': return o(vend, ach, vend.style, { titre: 'Facture', no: c.no.facture, date: c.d.facture, ech: c.d.ech, meta: [['Commande', c.no.bdc], [ferme(c) ? 'Livraison' : 'Bon de service', ferme(c) ? c.no.bl : c.no.bl.replace('BL', 'BS')], [ferme(c) ? 'Livré le' : 'Achevé le', c.d.bl], ['Échéance', c.d.ech]], pay, talon: O.hash(vend.nom + 't') % 2 === 0 && c.L.length < 7, note: `${cond} En cas de retard, intérêts au taux légal monégasque à compter de la mise en demeure.${W ? ' ' + DEBITS : ''}`, encarts: W ? [['Travaux', `Chantier ${c.chantier.no}, du ${O.date(c.chantier.debut)} au ${O.date(c.chantier.fin)}. ${c.reduit ? ATTESTATION : ''}`.trim()]] : [], net: true });
      case 'Demande d’achat': return o(G, { ...G, nom: 'Service achats', adresse: [C.SOCIETE.nom] }, { ...G.style, g: 'formulaire' }, { titre: 'Demande d’achat', no: c.no.da, date: c.d.da, meta: [['Demandeur', G.contact], ['Besoin pour le', c.d.bl], ['Fournisseur envisagé', F.court]], cols: ['des', 'q', 'un', 'ht'], note: 'Montant estimé, à confirmer par devis.', signe: ['Demandeur', 'Responsable budget'], paraphe: G.contact, paraphe2: qui('finance', plus(c.d.da, 1)), tampon: ['Accordé', O.date(plus(c.d.da, 1))], budget: true });
      case 'Bon de réception': return o(G, F, { ...G.style, g: 'reception' }, { titre: 'Bon de réception', no: c.no.br, date: c.d.bl, tot: null, meta: [['Commande', c.no.bdc], ['Bon de livraison', c.no.bl], ['Quai', 'Q' + (1 + c.n % 4)]], cols: ['ref', 'des', 'q', 'recu', 'ecart', 'un', 'lot'], signe: ['Réceptionnaire'], paraphe: qui('depot', c.d.bl), destTitre: 'Reçu de', encarts: c.av ? [['Écart constaté', `${O.qte(c.av.k)} ${c.L[0].un} en moins sur « ${c.L[0].des} ». Avoir à demander.`]] : [] });
      case 'Attestation de service fait': return o(G, F, { ...G.style, g: 'reception' }, { titre: 'Attestation de service fait', no: c.no.br, date: c.d.bl, tot: null, meta: [['Commande', c.no.bdc], ['Bon de service', c.no.bl], ['Service constaté le', c.d.bl]], cols: ['ref', 'des', 'q', 'recu', 'ecart', 'un'], signe: ['Responsable du service'], paraphe: G.contact, destTitre: 'Prestataire', encarts: [['Constat', c.av ? `${O.qte(c.av.k)} ${c.L[0].un} non réalisé sur « ${c.L[0].des} ». Avoir à demander.` : 'Prestation réalisée conformément à la commande. Elle peut être facturée.']] });
      case 'Demande d’avoir': return o(G, F, { ...G.style, g: 'courrier' }, { titre: 'Demande d’avoir', no: 'DAV-' + c.num, date: plus(c.d.facture, 3), lignes: c.av.l, tot: c.av.tot, meta: [['Facture', c.no.facture], ['Réception', c.no.br]], intro: `Votre facture ${c.no.facture} du ${O.date(c.d.facture, 'long')} porte sur une quantité supérieure à celle que nous avons acceptée à la livraison. Merci de nous adresser un avoir pour la différence.`, fin: 'Le règlement sera effectué déduction faite de cet avoir.', paraphe: G.contact });
      case 'Avoir fournisseur': case 'Avoir client': return o(vend, ach, vend.style, { titre: 'Avoir', no: c.no.avoir, date: plus(c.d.facture, 7), lignes: c.av.l, tot: c.av.tot, meta: [['Facture d’origine', c.no.facture], ['Du', c.d.facture], [ferme(c) ? 'Livré le' : 'Achevé le', c.d.bl]], note: `Avoir à déduire de la facture ${c.no.facture}. Motif : ${c.achat ? 'quantité livrée inférieure' : (W ? 'travaux non exécutés, matériaux repris' : 'retour de marchandise accepté')}.`, avoir: true });
      case 'Relance de paiement': return o(G, F, { ...G.style, g: 'courrier' }, { titre: 'Relance de paiement', no: 'REL-' + c.num, date: c.d.relance, lignes: null, tot: null, meta: [['Facture', c.no.facture], ['Échéance', c.d.ech]], intro: `Sauf erreur de notre part, la facture ${c.no.facture} du ${O.date(c.d.facture, 'long')}, arrivée à échéance le ${O.date(c.d.ech, 'long')}, reste impayée. Merci de procéder à son règlement sous huit jours.`, somme: c.tot.ttc, pay, fin: 'Si votre paiement a été émis entre-temps, merci de ne pas tenir compte de ce courrier.', paraphe: G.contact });
      case 'Bon d’expédition et transport': { const b = brut(c); return o(G, F, { ...G.style, g: 'expedition' }, { titre: 'Bon d’expédition et transport', poids: b.poids, no: 'EXP26-' + String(c.n).padStart(4, '0'), date: c.d.bl, tot: null, cols: ['ref', 'des', 'q', 'un', 'lot'], meta: [['Commande', c.no.bdc], ['Véhicule', 'Camion-grue 12 t'], ['Colis', String(b.colis)], ['Palettes', b.palettes + (b.palettes > 1 ? ' palettes' : ' palette')]], signe: ['Expéditeur', 'Transporteur', 'Destinataire'], paraphe: qui('depot', c.d.bl), destTitre: 'Livrer à' }); }
      case 'Avis de paiement': return { genre: 'avis', typ, em: G, de: F, chaine: c, s: G.style, no: c.no.vir, date: c.d.paie, variante: c.n % 3, tot: c.tot };
    }
    return null;
  }

  // Aiguillage d'une ligne du classeur vers un document. Renvoie null si la typologie n'est pas encore prise en charge.
  // Modèles ajoutés par famille : un fichier par famille dans documents/ (voir documents/LISEZMOI.md)
  let libres = null; const dossierDocs = require('path').join(__dirname, 'documents');
  const charger = () => { if (libres) return; libres = {}; for (const f of require('fs').readdirSync(dossierDocs).filter((x) => x.endsWith('.js')).sort()) try { Object.assign(libres, require('./documents/' + f)(api)); } catch (e) { console.error(`Famille ${f} ignorée : ${e.message}`); } };
  function construire(l) {
    charger(); const f = libres[l.typologie]; if (f) { const n = l.nom.match(/ ([FC]\d{3})-/), t = l.nom.match(/^T(\d)-/), mm = l.nom.match(/^(\d\d)-2026/); const d = f(l, { mois: mm ? +mm[1] : null, trimestre: t ? +t[1] : null, chaine: n && moisDe[n[1]] ? chaine(n[1]) : null, tiers: l.dossier === 'Interne' ? null : tiers(l.tiers) }); if (d && d.pages) d.pages = d.pages.map(C.phrases); return d && (d.genre ? d : { genre: 'libre', ...d, typ: l.typologie }); }
    if (l.typologie === 'Facture de l’exercice précédent') { const c = K().anciennes.find((x) => l.nom.includes(x.no.facture)); return { ...commercial('Facture', c), typ: 'Facture' }; }
    const m = l.nom.match(/ ([FC]\d{3})-/);
    if (m && moisDe[m[1]]) return commercial(l.typologie, chaine(m[1]));
    if (l.dossier === 'Interne') {
      let x = l.typologie.match(/^RIB ([A-Z]+) (\d\d)$/); const tit = { nom: C.SOCIETE.denom, adresse: C.SOCIETE.adresse }; if (x) return { genre: 'rib', typ: 'RIB', b: x[1], tit, iban: ibanDe(x[1] + x[2]), bic: bicDe(x[1]), variante: +x[2] - 1, compte: COMPTES[x[1] + x[2]].nom };
      x = l.typologie.match(/^Relevé bancaire ([A-Z]+) (\d\d)$/); if (x) return { genre: 'releve', typ: 'Relevé bancaire', b: x[1], tit, bic: bicDe(x[1]), variante: +x[2] - 1, r: releve(x[1] + x[2], +l.nom.slice(0, 2)) };
      if (l.typologie === 'Note de frais et justificatifs') return { genre: 'frais', typ: l.typologie, mois: +l.nom.slice(0, 2) };
    } else if (l.typologie.startsWith('RIB ')) { const t = tiers(l.tiers), b = l.typologie.slice(4); return { genre: 'rib', typ: 'RIB', b, tit: t, iban: t.iban, bic: t.bic, variante: 3 + Object.keys(C.BANQUES).indexOf(b), compte: 'Compte professionnel' }; }
    return null;
  }
  const api = { construire, chaine, releve, tiers, enseigne, commercial, compta: K, nomsF, nomsC, moisDe, SERVICES, ATTESTATION, DEBITS, chantiers: () => { preparer(); return CHANTIERS; }, affectation: (d) => { preparer(); return journees[O.iso(d)] || {}; }, brut, ibanDe, bicDe, production: () => { preparer(); return prod; } }; return api;
};
module.exports.LIBELLES = LIBELLES;
