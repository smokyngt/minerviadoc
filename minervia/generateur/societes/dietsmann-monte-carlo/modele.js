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
const SERVICES = Array.from({ length: 20 }, (_, i) => 'F' + p2(i + 1)); // le classeur ne prévoit que des bons de service
const MISSIONS = require('./missions');
// Comptes d'encaissement par rayon, imprimés sur les factures de vente
const ENCAISSE = { energies: 'SG02', centrales: 'SG02', mines: 'SG02', raffineries: 'SG02' };
const cle = (k) => [k.slice(0, -2), k.slice(-2)], ibanDe = (k) => iban('dmc-' + k, cle(k)[0]), bicDe = (b) => (b + 'XXXX').slice(0, 4) + 'MC00';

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
    coord = coord || O.coordonneesUniques([...nomsF, ...nomsC], 'dmc-tiers', C.RUES, __dirname);
    const f = nomsF.indexOf(nom), k = f >= 0 ? f : nomsC.indexOf(nom), r = rng('dmc-tiers' + nom);
    const slug = nom.replace(/^SARL | Monaco$/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');
    const base = { nom, denom: nom, court: nom.replace(/^SARL | Monaco$/g, ''), adresse: [`${r.int(2, 48)} ${r.un(C.RUES)}`, '98000 Monaco'], tel: '+377 00 00 ' + p2(r.int(10, 99)) + ' ' + p2(r.int(10, 99)), ...(coord[nom] && { adresse: [coord[nom].adresse, '98000 Monaco'], tel: coord[nom].tel }),
      mail: `contact@${slug}.example`, site: `www.${slug}.example`, rci: `00 S ${r.int(10000, 99999)}`, tva: `FR 00 000 ${r.int(100, 999)} ${r.int(100, 999)}`, capital: r.un(['15 000', '30 000', '50 000', '150 000']),
      contact: r.un(f >= 0 ? C.CONTACTS : C.CONTACTS_CLIENT), banque: banqueDe[nom], iban: iban('dmc' + nom, banqueDe[nom]), bic: (banqueDe[nom] + 'XXXX').slice(0, 4) + 'MC00', code: (f >= 0 ? 'F' : 'C') + p2(k + 1) };
    if (f >= 0) return { ...base, style: C.FOURNISSEURS[f] };
    const [ens, pic] = C.NATURES[nom.split(' ')[0]], [c1, c2] = C.PALETTES[(k * 5 + Math.floor(k / 12)) % C.PALETTES.length], [t, x] = C.TYPOS[(k * 3) % C.TYPOS.length];
    return { ...base, style: { g: C.GABARITS_CLIENT[(k * 4) % C.GABARITS_CLIENT.length], c1, c2, t, x, p: pic[Math.floor(k / 4) % pic.length], dt: r.un(['barre', 'long', 'point', 'court']), nb: r.un(['fr', 'fr', 'colle', 'apos']), lab: k % 5, ens, tag: C.TAGS[nom.split(' ')[0]] } };
  }
  const enseigne = (e, contact) => { const s = C.ENSEIGNES[e], k = ENCAISSE[e]; return { nom: C.SOCIETE.nom, court: C.SOCIETE.nom, denom: C.SOCIETE.denom, adresse: s.adr, tel: '+377 00 00 72 ' + (30 + Object.keys(C.ENSEIGNES).indexOf(e)), mail: `${s.nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()}@dietsmann.example`, site: 'www.dietsmann.example', rci: C.SOCIETE.rci, tva: C.SOCIETE.tva, capital: C.SOCIETE.capital, contact: contact || 'Responsable des contrats', banque: cle(k)[0], iban: ibanDe(k), bic: bicDe(cle(k)[0]), code: C.SOCIETE.code, style: s }; };

  const memo = {};
  // Avant de lire une affaire : numéros de vente continus, missions en cours à chaque fin de mois
  let prod = null;
  const preparer = () => { if (prod) return; const V = Object.keys(moisDe).filter((x) => x[0] === 'C').map(calculer), A = Object.keys(moisDe).filter((x) => x[0] === 'F').map(calculer); for (const c of [...V, ...A]) chiffrer(c); prod = MISSIONS(V);
    V.sort((a, b) => a.d.facture - b.d.facture || a.n - b.n).forEach((c, i) => { c.no.facture = `DM26-${String(i + 1).padStart(4, '0')}`; });
    V.filter((c) => c.av).forEach((c, i) => { c.no.avoir = `DA26-${String(i + 1).padStart(4, '0')}`; });
  };
  const chiffrer = (c) => { if (c.av) c.L.sort((x, y) => y.q - x.q); /* l'avoir porte sur la plus grosse quantité, jamais sur une ligne entière */ for (const l of c.L) l.ht = cent(l.q * l.pu); c.tot = totaux(c.L); if (c.av) { const l0 = c.L[0], k = Math.max(1, Math.round(l0.q * 0.12)); c.av = { k, l: [{ ...l0, q: k, ht: cent(k * l0.pu) }] }; c.av.tot = totaux(c.av.l); } c.regle = cent(c.tot.ttc - (c.av ? c.av.tot.ttc : 0)); };
  const chaine = (num) => { preparer(); return calculer(num); };
  function calculer(num) {
    if (memo[num]) return memo[num];
    const { mois, tiers: nom } = moisDe[num], r = rng('dmc-chaine' + num), n = +num.slice(1), achat = num[0] === 'F', t = tiers(nom), ens = enseigne(t.style.ens, achat ? 'Responsable des achats' : 'Responsable des contrats');
    const cat = achat ? t.style.art : C.VENTES[t.style.ens];
    const nb = achat ? r.int(2, cat.length) : r.int(2, 4);
    const L = r.melange(cat).slice(0, nb).map(([ref, des, sub, un, pu, tva, a, b]) => { const q = Math.max(1, Math.round(r.int(a, b) * (achat ? 1.3 : 0.78))), px = cent(pu * (1 + (r.int(-3, 3) / 100)));
      return { ref, des, sub, un, pu: px, tva, q, ht: cent(q * px), lot: '', dlc: null, temp: '' }; });
    const service = true, ferme = false; // que des prestations
    const df = ouvre(jour(2026, mois, r.int(3, 24))), delai = achat ? t.style.delai : r.un([30, 30, 45, 60]);
    const d = { facture: df, devis: ouvre(plus(df, -r.int(12, 18) - (achat ? 0 : 9))), bdc: ouvre(plus(df, -r.int(7, 10) - (achat ? 0 : 9))), da: ouvre(plus(df, -r.int(19, 23))), bl: ouvre(plus(df, -r.int(1, 3))), ech: plus(df, delai) };
    // Facture émise dès la livraison, au plus tard à la fin du même mois (Code des taxes, art. 71, I, 3°)
    if (d.bl.getUTCMonth() !== d.facture.getUTCMonth()) d.bl = d.facture;
    const retard = enRetard.has(num); d.paie = ouvre(plus(d.ech, retard ? r.int(24, 38) : achat ? 0 : r.int(-3, 5))); d.relance = ouvre(plus(d.ech, 10));
    // Cas avec avoir : la première ligne est facturée au-delà de la quantité acceptée.
    if (achat && mois === 1 && d.ech <= jour(2026, 2, 10)) d.paie = jour(2026, 1, 30); // premier lot de virements, réglé quelques jours avant l'échéance
    const avoir = avecAvoir.has(num); if (avoir && d.paie < ouvre(plus(df, 11))) d.paie = ouvre(plus(df, 11)); // on attend l'avoir pour payer le net
    const tot = totaux(L), seq = 100 + O.hash('dmc' + nom) % 700 + n * 3, a26 = '26';
    const fmt = [`FA-2026-${seq}`, `26/${String(seq).padStart(5, '0')}`, `F${a26}${p2(mois)}${seq}`, `${seq}-${p2(mois)}`, `FC26.${seq}`][O.hash(nom) % 5];
    const no = { devis: `DV${String(d.devis.getUTCFullYear()).slice(2)}-${achat ? seq + 41 : String(n).padStart(4, '0')}`, bdc: achat ? `CF26-${p2(mois)}-${String(n).padStart(3, '0')}` : `BC ${seq + 17}`, bl: `BS${achat ? ' ' + (seq + 1200) : '26-' + String(n).padStart(4, '0')}`, facture: achat ? fmt : null, da: `DA-${String(n).padStart(3, '0')}`, br: `${service ? 'ASF' : 'BR'}-${String(n).padStart(4, '0')}`, avoir: achat ? `AV${a26}-${seq}` : null, vir: `VIR26${p2(mois)}${String(n).padStart(3, '0')}` };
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
  let cp = null; const K = () => cp || (cp = require('./compta')({ chaine, moisDe, production: () => { preparer(); return prod; } }));
  const { COMPTES } = require('./compta'), releve = (c, m) => K().releve(c, m);

  // ---- Contenu d'un document commercial ----
  // Où la prestation est faite : sur le site du client pour une vente, à l'atelier ou au siège pour un achat
  const lieu = (c, ach) => (c.achat ? [C.SOCIETE.nom, ...(c.tiers.style.siege ? C.SOCIETE.adresse : C.SOCIETE.atelier)] : [ach.nom, ...ach.adresse]).join(', ');
  const PRIX = ['ref', 'des', 'q', 'un', 'pu', 'tva', 'ht'];
  function commercial(typ, c) {
    const F = c.tiers, G = c.ens, o = (emet, dest, style, x) => ({ genre: 'commercial', typ, em: emet, de: { ...dest, nom: dest.denom, adresse: dest.enseigne ? [dest.enseigne, ...dest.adresse] : dest.adresse, tvaVisible: /^(Facture|Avoir)/.test(typ) }, s: style, lab: LIBELLES[style.lab], lignes: c.L, cols: PRIX, tot: c.tot, chaine: c, encarts: [], signe: [], ...x });
    const [vend, ach] = c.achat ? [F, G] : [G, F];
    const pay = { iban: vend.iban, bic: vend.bic, banque: C.BANQUES[vend.banque].nom };
    const cond = `Paiement à ${c.delai} jours par virement.`;
    switch (typ) {
      case 'Devis': return o(vend, ach, vend.style, { titre: 'Devis', no: c.no.devis, date: c.d.devis, meta: [['Valable jusqu’au', plus(c.d.devis, 30)], ['Votre contact', vend.contact]], note: `${cond} Prix fermes pendant 30 jours.`, signe: ['Bon pour accord, date et signature'], encarts: [['Conditions', 'Intervention sous 5 jours ouvrés après accord. Toute prestation ajoutée fait l’objet d’un nouveau devis.']] });
      case 'BDC': return o(ach, vend, ach.style, { titre: 'Bon de commande', no: c.no.bdc, date: c.d.bdc, meta: [['Suivant devis', c.no.devis], ['Exécution souhaitée', c.d.bl]], note: `${cond} Merci de rappeler le numéro de commande sur vos documents.`, encarts: [['Lieu d’exécution', lieu(c, ach)]], signe: ['Validé par ' + (/^Direction/.test(ach.contact) ? 'la ' : 'le ') + ach.contact.charAt(0).toLowerCase() + ach.contact.slice(1)], paraphe: ach.contact, destTitre: 'Fournisseur' });
      case 'BDS': return o(vend, ach, vend.style, { titre: 'Bon de service', no: c.no.bl, date: c.d.bl, tot: null, cols: ['ref', 'des', 'q', 'un', 'fait'], meta: [['Commande', c.no.bdc], ['Intervenant', vend.contact], ['Horaires', `${8 + c.n % 3} h 00 – ${15 + c.n % 4} h 30`]], encarts: [['Lieu d’exécution', lieu(c, ach)], ['Observations', c.av ? `Une partie de « ${c.L[0].des} » est à vérifier avec le client.` : 'Prestation réalisée conformément à la commande. Aucune réserve du client.']], signe: ['Intervenant', 'Client, service fait'], paraphe: vend.contact, paraphe2: ach.contact, bl: true });
      case 'Facture': return o(vend, ach, vend.style, { titre: 'Facture', no: c.no.facture, date: c.d.facture, ech: c.d.ech, meta: [['Commande', c.no.bdc], ['Bon de service', c.no.bl], ['Achevé le', c.d.bl], ['Échéance', c.d.ech]], pay, talon: O.hash(vend.nom + 't') % 2 === 0 && c.L.length < 7, note: `${cond} En cas de retard, intérêts au taux légal monégasque à compter de la mise en demeure.${c.achat ? '' : ' TVA acquittée d’après les débits.'}`, net: true });
      case 'Demande d’achat': return o(G, { ...G, nom: 'Service achats', adresse: [C.SOCIETE.nom] }, { ...G.style, g: 'formulaire' }, { titre: 'Demande d’achat', no: c.no.da, date: c.d.da, meta: [['Demandeur', G.contact], ['Besoin pour le', c.d.bl], ['Fournisseur envisagé', F.court]], cols: ['des', 'q', 'un', 'ht'], note: 'Montant estimé, à confirmer par devis.', signe: ['Demandeur', 'Responsable budget'], paraphe: G.contact, paraphe2: 'Responsable administratif et financier', tampon: ['Accordé', O.date(plus(c.d.da, 1))], budget: true });
      case 'Attestation de service fait': return o(G, F, { ...G.style, g: 'reception' }, { titre: 'Attestation de service fait', no: c.no.br, date: c.d.bl, tot: null, meta: [['Commande', c.no.bdc], ['Bon de service', c.no.bl], ['Service constaté le', c.d.bl]], cols: ['ref', 'des', 'q', 'recu', 'ecart', 'un'], signe: ['Responsable du service'], paraphe: c.tiers.style.siege ? 'Responsable administratif et financier' : 'Responsable de l’atelier', destTitre: 'Prestataire', encarts: [['Constat', c.av ? `Quantité non réalisée sur « ${c.L[0].des} » : ${O.qte(c.av.k)} ${c.L[0].un}${c.av.k > 1 && !/[sx²]$/.test(c.L[0].un) ? 's' : ''}. Avoir à demander.` : 'Prestation réalisée conformément à la commande. Elle peut être facturée.']] });
      case 'Demande d’avoir': return o(G, F, { ...G.style, g: 'courrier' }, { titre: 'Demande d’avoir', no: 'DAV-' + c.num, date: plus(c.d.facture, 3), lignes: c.av.l, tot: c.av.tot, meta: [['Facture', c.no.facture], ['Service fait', c.no.br]], intro: `Votre facture ${c.no.facture} du ${O.date(c.d.facture, 'long')} porte sur une quantité supérieure à celle que nous avons constatée sur l’attestation de service fait. Merci de nous adresser un avoir pour la différence.`, fin: 'Le règlement sera effectué déduction faite de cet avoir.', paraphe: G.contact });
      case 'Avoir fournisseur': case 'Avoir client': return o(vend, ach, vend.style, { titre: 'Avoir', no: c.no.avoir, date: plus(c.d.facture, 7), lignes: c.av.l, tot: c.av.tot, meta: [['Facture d’origine', c.no.facture], ['Du', c.d.facture], ['Achevé le', c.d.bl]], note: `Avoir à déduire de la facture ${c.no.facture}. Motif : ${c.achat ? 'quantité réalisée inférieure à la quantité facturée' : 'prestation en partie non réalisée'}.`, avoir: true });
      case 'Relance de paiement': return o(G, F, { ...G.style, g: 'courrier' }, { titre: 'Relance de paiement', no: 'REL-' + c.num, date: c.d.relance, lignes: null, tot: null, meta: [['Facture', c.no.facture], ['Échéance', c.d.ech]], intro: `Sauf erreur de notre part, la facture ${c.no.facture} du ${O.date(c.d.facture, 'long')}, arrivée à échéance le ${O.date(c.d.ech, 'long')}, reste impayée. Merci de procéder à son règlement sous huit jours.`, somme: c.tot.ttc, pay, fin: 'Si votre paiement a été émis entre-temps, merci de ne pas tenir compte de ce courrier.', paraphe: G.contact });
      case 'Avis de paiement': return { genre: 'avis', typ, em: G, de: F, chaine: c, s: G.style, no: c.no.vir, date: c.d.paie, variante: c.n % 3, tot: c.tot };
    }
    return null;
  }

  // Aiguillage d'une ligne du classeur vers un document. Renvoie null si la typologie n'est pas encore prise en charge.
  // Modèles ajoutés par famille : un fichier par famille dans documents/ (voir documents/LISEZMOI.md)
  let libres = null; const dossierDocs = require('path').join(__dirname, 'documents');
  const charger = () => { if (libres) return; libres = {}; for (const f of require('fs').readdirSync(dossierDocs).filter((x) => x.endsWith('.js')).sort()) try { Object.assign(libres, require('./documents/' + f)(api)); } catch (e) { console.error(`Famille ${f} ignorée : ${e.message}`); } };
  function construire(l) {
    charger(); const f = libres[l.typologie]; if (f) { const n = l.nom.match(/ ([FC]\d{3})-/), t = l.nom.match(/^T(\d)-/), mm = l.nom.match(/^(\d\d)-2026/); const d = f(l, { mois: mm ? +mm[1] : null, trimestre: t ? +t[1] : null, chaine: n && moisDe[n[1]] ? chaine(n[1]) : null, tiers: l.dossier === 'Interne' ? null : tiers(l.tiers) }); return d && (d.genre ? d : { genre: 'libre', ...d, typ: l.typologie }); }
    const m = l.nom.match(/ ([FC]\d{3})-/);
    if (m && moisDe[m[1]]) return commercial(l.typologie, chaine(m[1]));
    if (l.dossier === 'Interne') {
      let x = l.typologie.match(/^RIB ([A-Z]+) (\d\d)$/); const tit = { nom: C.SOCIETE.denom, adresse: C.SOCIETE.adresse }; if (x) return { genre: 'rib', typ: 'RIB', b: x[1], tit, iban: ibanDe(x[1] + x[2]), bic: bicDe(x[1]), variante: +x[2] - 1, compte: COMPTES[x[1] + x[2]].nom };
      x = l.typologie.match(/^Relevé bancaire ([A-Z]+) (\d\d)$/); if (x) return { genre: 'releve', typ: 'Relevé bancaire', b: x[1], tit, bic: bicDe(x[1]), variante: +x[2] - 1, r: releve(x[1] + x[2], +l.nom.slice(0, 2)) };
      if (l.typologie === 'Note de frais et justificatifs') return { genre: 'frais', typ: l.typologie, mois: +l.nom.slice(0, 2) };
    } else if (l.typologie.startsWith('RIB ')) { const t = tiers(l.tiers), b = l.typologie.slice(4); return { genre: 'rib', typ: 'RIB', b, tit: t, iban: t.iban, bic: t.bic, variante: 3 + Object.keys(C.BANQUES).indexOf(b), compte: 'Compte professionnel' }; }
    return null;
  }
  const api = { construire, chaine, releve, tiers, enseigne, commercial, compta: K, nomsF, nomsC, moisDe, SERVICES, ibanDe, bicDe, production: () => { preparer(); return prod; } }; return api;
};
module.exports.LIBELLES = LIBELLES;
