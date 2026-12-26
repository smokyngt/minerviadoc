#!/usr/bin/env node
// Génère les documents fictifs d'une société : --societe groupe-giraudi (par défaut), siamp-cedap ou jb-pastor.  Voir README.md.
const iSoc = process.argv.indexOf('--societe'); if (iSoc > 0) process.env.MINERVIA_SOCIETE = process.argv[iSoc + 1];
const fs = require('fs'), path = require('path'); const { pathToFileURL } = require('url'); const { chromium } = require('playwright');
const O = require('./lib/outils'), C = require('./lib/catalogue'), { G } = require('./lib/gabarits'), S = require('./lib/speciaux');
// Gabarits commerciaux propres à la société, s'il y en a
const PROPRES = path.join(require('./lib/societe'), 'gabarits.js'); if (fs.existsSync(PROPRES)) Object.assign(G, require(PROPRES));
const ICI = __dirname, DOS = require('./lib/societe'), args = process.argv.slice(2), opt = (n) => { const i = args.indexOf('--' + n); return i < 0 ? null : args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true; };
// Lignes du classeur, puis pièces ajoutées après l'audit de complétude
const lignes = ['classeur', 'supplement'].flatMap((f) => JSON.parse(fs.readFileSync(path.join(DOS, `${f}.json`), 'utf8'))), M = require(DOS + '/modele')(lignes);
const SORTIE = path.resolve(opt('sortie') || path.join(ICI, '../clients', C.SOCIETE.nomDossier));

let choix = lignes;
if (opt('echantillon')) { const noms = JSON.parse(fs.readFileSync(path.join(DOS, 'echantillon.json'), 'utf8')); const inconnus = noms.filter((n) => !lignes.some((l) => l.nom === n)); if (inconnus.length) throw new Error('Noms absents du classeur : ' + inconnus.join(', ')); choix = lignes.filter((l) => noms.includes(l.nom)); }
else if (opt('typologie')) choix = lignes.filter((l) => opt('typologie').split(',').includes(l.typologie)).filter((l, i, t) => !opt('max') || t.slice(0, i).filter((x) => x.typologie === l.typologie).length < +opt('max'));
else if (opt('filtre')) choix = lignes.filter((l) => (l.dossier + '/' + l.tiers + '/' + l.nom).includes(opt('filtre')));
else if (!opt('tout')) { console.log('Usage : node generer.js [--societe <dossier>] --echantillon | --filtre <texte> | --tout   [--part 1/4] [--controle | --reparer] [--sortie <dossier>]'); process.exit(1); }

const part = opt('part') && opt('part').split('/').map(Number); // --part 1/4 : pour lancer plusieurs processus en parallèle
if (part) choix = choix.filter((_, i) => i % part[1] === part[0] - 1);

const polices = fs.readdirSync(path.join(ICI, 'polices')).filter((f) => f.endsWith('.woff2')).map((f) => { const [, fam, sub, w] = f.match(/^(.*?)-(latin-ext|latin)-(\d+)-/); const nom = { 'ibm-plex-sans': 'IBM Plex Sans', 'ibm-plex-mono': 'IBM Plex Mono', 'dm-sans': 'DM Sans', vt323: 'VT323' }[fam] || fam.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join(' ');
  return `@font-face{font-family:'${nom}';font-weight:${w};src:url('${pathToFileURL(path.join(ICI, 'polices', f))}') format('woff2');${sub === 'latin-ext' ? 'unicode-range:U+0100-02BA,U+1E00-1E9F,U+2C60-2C7F;' : ''}}`; }).join('\n');
// Polices où le 0 se lit comme un O : leurs chiffres viennent d'une police voisine, partout sur la page
const CHIFFRES = [['DM Sans', 'ibm-plex-sans'], ['Space Grotesk', 'ibm-plex-sans']].flatMap(([nom, src]) => fs.readdirSync(path.join(ICI, 'polices')).map((f) => [f, f.match(new RegExp(`^${src}-latin-(\\d+)-.*woff2$`))]).filter(([, m]) => m).map(([f, m]) => `@font-face{font-family:'${nom}';font-weight:${m[1]};src:url('${pathToFileURL(path.join(ICI, 'polices', f))}') format('woff2');unicode-range:U+30-39}`)).join('\n');
const BASE = `${polices}
${CHIFFRES}
*{box-sizing:border-box;-webkit-print-color-adjust:exact}html,body{margin:0;background:#fff}body{font:9.3pt/1.42 var(--x),'Work Sans',sans-serif;color:#1d1d1f;font-feature-settings:'lnum'}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;display:flex;flex-direction:column;background:#fff;break-after:page}.page:last-child{break-after:auto}
.spec{position:absolute;left:0;right:0;bottom:2.2mm;text-align:center;font:600 6.6pt 'Work Sans';color:#8a8a8a;z-index:9}.bulle .spec{color:#fff}
table{border-spacing:0}.lignes{width:100%;border-collapse:collapse;table-layout:fixed;font-size:inherit}.lignes th{text-align:left;font-size:.88em;vertical-align:bottom}.lignes td{vertical-align:top;overflow-wrap:anywhere}.lignes small{display:block;font-size:.86em;opacity:.72}
.c-q,.c-pu,.c-tva,.c-ht,.c-temp,.c-recu,.c-ecart{text-align:right!important;font-variant-numeric:tabular-nums}.lignes td.c-pu,.lignes td.c-ht,.lignes td.c-q{white-space:nowrap;overflow-wrap:normal}.c-fait{text-align:center!important}.lignes .c-un,.lignes .c-lot{padding-left:2.2mm!important}.lignes td.c-un,.lignes td.c-ref,.lignes td.c-lot{white-space:nowrap;overflow-wrap:normal}
.talon{display:flex;justify-content:space-between;gap:6mm;border-top:1.3px dashed #777;padding:4mm 0 3mm;margin-top:auto;font-size:8.3pt}
.tot{border-collapse:collapse}.tot td{padding:1.5mm 2mm}.tot td+td{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.tot .g{font-weight:700}.rtva{border-collapse:collapse;font-size:8pt}.rtva th,.rtva td{padding:1mm 3mm;text-align:right}
.note{margin:3mm 0;max-width:120mm}.pay{line-height:1.5;margin:2mm 0}.encart{border:1px solid currentColor;padding:2.5mm 3.5mm;margin:4mm 0;max-width:110mm}
.signes{display:flex;gap:6mm;margin:6mm 0 3mm}.signes>div{flex:1;max-width:88mm;height:31mm;border:1px solid #9a9a9a;border-radius:1mm;padding:1.8mm 2.5mm;position:relative;font-size:8pt}.signes span{display:block}.signes .tampon{position:absolute;right:3mm;bottom:4mm}.signes .sig{height:21mm;width:auto}
svg{flex:none}.id{display:block;font:400 7.7pt/1.4 var(--x),'Work Sans',sans-serif;letter-spacing:0;text-transform:none;margin-top:1.2mm}.ticket .id,.matrice .id{font:inherit}`;

const PAPIERS = ['#fffdf5', '#fdf3b8', '#fbdfe3', '#dcebf7'];
function dessiner(d) {
  let s, classe, classes, pages, css, format = [794, 1123];
  if (d.genre === 'commercial') { const g = G[d.s.g]; s = d.s; classe = d.s.g; pages = [g.h(d)]; css = g.css; if (g.format) format = g.format; }
  else if (d.genre === 'libre') { s = d.s || C.ENSEIGNES[C.SOCIETE.styleDefaut]; classe = d.classe; classes = d.classes; pages = d.pages; css = d.css; if (d.format) format = d.format; }
  else { const g = S[d.genre], r = g.h(d); s = d.s || C.BANQUES[d.b] || C.ENSEIGNES[C.SOCIETE.styleDefaut]; ({ classe, classes, pages } = r); css = g.css; }
  const papier = PAPIERS[O.hash(d.no || '') % 4];
  const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${O.esc(d.typ)} ${O.esc(d.no || '')}</title><style>${BASE}${css}</style><body style="--c1:${s.c1};--c2:${s.c2};--t:'${s.t}';--x:'${s.x || s.t}';--papier:${papier}">${pages.map(C.SOCIETE.tournures ? O.tournures : (p) => p).map((p, i) => `<section class="page ${classes ? classes[i] : classe}">${p}<div class="spec">SPÉCIMEN – document fictif de démonstration, sans valeur</div></section>`).join('')}</body></html>`;
  return { html, format, gabarit: classe.split(' ').pop(), nb: pages.length };
}

// Papier numérisé ou photographié, à partir de l'image de la page
const BRUIT = (f, o) => `<svg style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply;opacity:${o}"><filter id="b"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 .9 0 0 0 -.1"/></filter><rect width="100%" height="100%" filter="url(#b)"/></svg>`;
function scan(b64, r, w, h) { const gris = r() < 0.6; return `<body style="margin:0;background:#e9e9e6;overflow:hidden;width:${w}px;height:${h}px;position:relative"><img src="data:image/png;base64,${b64}" style="width:${w}px;height:${h}px;transform:rotate(${(r() * 2.2 - 1.1).toFixed(2)}deg) translate(${r.int(-4, 4)}px,${r.int(-5, 5)}px);filter:${gris ? 'grayscale(1) ' : 'saturate(.75) '}contrast(1.18) brightness(.99) blur(.35px)">${BRUIT(0.9, 0.35)}<div style="position:absolute;inset:0;background:linear-gradient(90deg,#0003,#0000 2.5%,#0000 98%,#0002)"></div>${r() < 0.6 ? [0.36, 0.64].map((y) => `<i style="position:absolute;left:18px;top:${y * h}px;width:21px;height:21px;border-radius:50%;background:#3a3a3a"></i>`).join('') : ''}</body>`; }
function photo(b64, r, w, h) { const W = 1100, H = Math.min(1500, Math.round(W * Math.max(1.28, Math.min(h / w, 1.75)))), k = Math.min((W * 0.84) / w, (H * 0.9) / h), fond = r.un(['repeating-linear-gradient(93deg,#7a5230 0 90px,#6d4828 90px 93px,#825a37 93px 190px,#694525 190px 192px)', 'linear-gradient(140deg,#4a4e54,#2f3236)', 'linear-gradient(120deg,#cfcac1,#b0aaa0)']);
  return { W, H, html: `<body style="margin:0;width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${fond}">${BRUIT('0.02 0.6', 0.3)}<div style="position:absolute;inset:0;display:grid;place-items:center;perspective:1900px"><div style="flex:none;position:relative;width:${w * k}px;height:${h * k}px;transform:rotateX(${r.int(5, 11)}deg) rotateY(${r.int(-7, 7)}deg) rotateZ(${(r() * 8 - 4).toFixed(1)}deg);box-shadow:6px 14px 34px #000a"><img src="data:image/png;base64,${b64}" style="width:100%;height:100%;display:block"><div style="position:absolute;inset:0;background:linear-gradient(178deg,#0000 32.6%,#0002 33.2%,#fff5 33.8%,#0000 36%,#0000 66%,#0002 66.6%,#fff4 67.2%,#0000 69%)"></div></div></div><div style="position:absolute;inset:0;background:linear-gradient(${r.int(20, 160)}deg,#ffe9c030,#0000 45%,#0009)"></div>${BRUIT(0.8, 0.28)}</body>` }; }

// Écarts en pixels entre le contenu et le bord de la page, cellules tronquées, pied de page recouvert
const mesurer = () => [...document.querySelectorAll('.page')].map((p) => { const R = p.getBoundingClientRect(); let y = 0, x = 0; for (const e of p.querySelectorAll('td,p,b,span,dd,footer,.tot,.signes>div')) { const q = e.getBoundingClientRect(); y = Math.max(y, q.bottom - R.bottom); x = Math.max(x, q.right - R.right); }
      const T = document.createTreeWalker(p, 4), lim = p.classList.contains('ticket') ? 0 : p.classList.contains('artisan') ? 40 : 21; // zone réservée à la mention SPÉCIMEN
      while (T.nextNode()) { if (!T.currentNode.data.trim() || T.currentNode.parentElement.closest('.spec,svg,style')) continue; const g = document.createRange(); g.selectNodeContents(T.currentNode); y = Math.max(y, g.getBoundingClientRect().bottom - R.bottom + lim); }
      const c = [...p.querySelectorAll('.lignes td,.tot td,dd')].filter((e) => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline').length; const f = p.querySelector('footer'), prev = f && f.previousElementSibling; const ch = f && prev && getComputedStyle(f).position !== 'absolute' && prev.getBoundingClientRect().bottom > f.getBoundingClientRect().top + 2; return [Math.round(y), Math.round(x), c, ch]; });

// Nom de fichier en toutes lettres : « 01-2026-BDC C001-… » devient « 01-2026-Bon de commande C001-… »
const complet = (l) => { const t = /^RIB/.test(l.typologie) ? C.NOMS.RIB : /^Relevé bancaire/.test(l.typologie) ? 'Relevé bancaire' : null; let s = l.nom.replace(/\b(BDC|BDL|BDS|RIB)\b/, (x) => C.NOMS[x]); if (t && !s.includes(t)) s = s.replace(/^(\d\d-2026-)?/, (x) => x + t + ' '); return s; };
// Mentions attendues sur chaque type de document (voir MENTIONS.md) ; contrôlées sur la page dessinée
function mentionsDe(d) { const c = d.chaine, e = d.em || C.SOCIETE, a = e.statut ? [e.statut, e.denom, ...(e.registre ? [e.registre] : [])] : ['au capital de', 'RCI Monaco ' + e.rci, e.denom || C.SOCIETE.denom]; if (d.genre === 'rib' || d.genre === 'releve') return []; if (d.genre === 'frais') return a; if (d.genre === 'libre') return [...(d.em ? d.em.statut ? [d.em.statut, d.em.denom] : ['au capital de', 'RCI Monaco ' + d.em.rci, d.em.denom] : []), ...(d.no ? [d.no] : []), ...(d.mentions || [])];
  if (d.no) a.push(d.no); if (d.de) a.push(d.de.denom, ...d.de.adresse); if (d.genre === 'commercial') a.push(d.titre);
  if (/^(Facture|Avoir)/.test(d.typ)) a.push(d.em.tva, ...(d.de.tva ? [d.de.tva] : []), c.no.facture, d.em.enseigne ? C.SOCIETE.adresse[0] : d.em.adresse[0], c.ferme ? 'Livré le' : 'Achevé le', '@lignes'); if (d.typ === 'Facture') a.push('Échéance', c.no.bdc, /BS/.test(d.meta[1][1]) ? 'Achevé le' : 'Livré le'); if (d.typ === 'BDC') a.push(d.s.tag, 'Paiement à', c.no.devis, 'souhaitée', 'Lieu d'); if (/^(BDL|BDS|Bon de réception|Bon d’expédition)/.test(d.typ)) a.push(c.no.bdc);
  if (d.typ === 'BDS') a.push('Lieu d’exécution', 'Horaires'); if (d.typ === 'BDL') a.push('Expédié le', d.lignes[0].lot); if (d.tot && d.tot.tva.length > 1 && /^(Facture|Avoir)/.test(d.typ)) a.push('Total TVA'); if (/^Bon d’exp/.test(d.typ)) a.push('Voiturier', 'Poids brut', 'Délai', 'Marques des colis', 'Prix du transport', 'Indemnité de retard'); if (d.genre === 'commercial' && d.lignes) for (const l of d.lignes) { const k = d.s.g === 'matrice' && l.des.length > 30 ? l.des.lastIndexOf(' ', 30) : 0; a.push(...(k ? [l.des.slice(0, k), l.des.slice(k + 1)] : [l.des])); } return a; }
const verifier = ([a, noms]) => { const N = (s) => String(s).toLowerCase().replace(/\s+/g, ' '); const p = document.querySelector('.page'), t = N(p.textContent), out = a.filter((x) => x[0] !== '@' && !t.includes(N(x)));
  const T = document.querySelector('table.lignes'); if (a.includes('@lignes') && T) { const n = T.querySelectorAll('tbody tr:not(.vide)').length, pu = T.querySelector('th.c-pu'), vu = (e) => e && e.getClientRects().length; if ([...T.querySelectorAll('td.c-tva')].filter(vu).length < n) out.push('taux de TVA par ligne'); if (!vu(pu) || !/HT/.test(pu.textContent)) out.push('prix unitaire HT'); }
  const R = p.getBoundingClientRect(), W = document.createTreeWalker(p, 4); let y = null; while (W.nextNode()) { const i = W.currentNode.data.toLowerCase().indexOf('rci monaco'); if (i >= 0) { const g = document.createRange(); g.setStart(W.currentNode, i); g.setEnd(W.currentNode, i + 10); y = (g.getBoundingClientRect().bottom - R.top) / R.height; break; } }
  const tx = [...document.querySelectorAll('.page')].map((e) => e.innerText || e.textContent).join(' '), interdit = tx.match(new RegExp(noms)) || tx.match(/SIREN|SIRET|\bRCS\b|URSSAF|\bCNIL\b|DGFiP|CERFA|liasse fiscale|undefined|\bNaN\b|\[object/); if (interdit) out.push('terme interdit « ' + interdit[0] + ' »');
  if (a.some((x) => x.startsWith('RCI Monaco')) && (y === null || y > 0.34)) out.push('RCI hors en-tête (' + y + ')'); return out; };
// Valeurs attendues d'un modèle libre : colonnes communes si elles existent, le reste dans « valeurs »
const COMMUNS = ['numero', 'date', 'echeance', 'ht', 'tva', 'ttc', 'solde_final', 'iban', 'chaine', 'facture_liee', 'date_paiement', 'montant_paye'];
const champsDe = (d) => { if (!d.champs) return {}; const v = (x) => x instanceof Date ? O.iso(x) : typeof x === 'number' && !Number.isInteger(x) ? x.toFixed(2) : x, o = {}, r = {}; for (const [k, x] of Object.entries(d.champs)) (COMMUNS.includes(k) ? o : r)[k] = COMMUNS.includes(k) && ['ht', 'tva', 'ttc', 'solde_final', 'montant_paye'].includes(k) ? (+x).toFixed(2) : v(x); if (Object.keys(r).length) o.valeurs = JSON.stringify(r); return o; };
// Émetteur d'une pièce venue d'un tiers sans fiche société. Un nom absent de la page n'est jamais attendu.
const emetteurDe = (d, l) => { const c = d.champs || {}; if (d.em) return d.em.denom; if (d.b) return C.BANQUES[d.b].nom; if (d.genre === 'frais' || !d.champs) return C.SOCIETE.denom;
  return c.exportateur || c.prestataire || (/immatriculation|répertoire du commerce/i.test(l.typologie) ? 'Répertoire du Commerce et de l’Industrie' : /Accusé de dépôt TVA/.test(l.typologie) ? 'Direction des Services Fiscaux' : ''); };
// « valeurs » ne garde que ce qu'un lecteur peut voir sur la page. Le reste (compte comptable, code interne, liste recomposée, montant plus précis que l'affichage) va dans « hors_document ».
const MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' '), EN = 'january february march april may june july august september october november december'.split(' '), serrer = (s) => String(s).toLowerCase().replace(/[\s\u00a0\u202f'’−-]/g, '').replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1');
function visible(v, z, brut = z) {
  if (typeof v === 'boolean' || v === null) return false; const s = String(v), dedans = (x) => z.includes(serrer(x)); if (/^-?\d{1,2}(\.0+)?$/.test(s)) return new RegExp(`(?<![\\d,.])0?${s.replace(/^-|\.0+$/g, '')}(?!\\d|[,.][1-9])`).test(brut); // nombre court : cherché seul, pas à l'intérieur d'un autre
  let m; if ((m = s.match(/^(\d{4})-(\d\d)-(\d\d)$/))) { const [, a, b, j] = m, n = +j === 1 ? '1er' : +j; return [`${j}/${b}`, `${j}.${b}`, `${n}${MOIS[b - 1]}`, `${j}${MOIS[b - 1]}`, `${+j}/${+b}`, `${j}${b}${a}`, `${a}${b}${j}`].some((x) => z.includes(serrer(x))) || [`${+j}${EN[b - 1]}${a}`, `${EN[b - 1]}${+j},${a}`].some((x) => z.includes(x)); }
  if ((m = s.match(/^(\d{4})-(\d\d)$/))) return [`${MOIS[m[2] - 1]}${m[1]}`, `${m[2]}/${m[1]}`, `${m[1]}${m[2]}`, MOIS[m[2] - 1]].some((x) => z.includes(serrer(x)));
  if (/^-?\d+(\.\d+)?$/.test(s)) { const [e, c = ''] = s.replace('-', '').split('.'); return [`${e},${c.padEnd(2, '0')}`, `${e}.${c.padEnd(2, '0')}`, ...(+c ? [] : [e]), ...(c[1] === '0' && +c ? [`${e},${c[0]}`] : []), `${(+e).toLocaleString('en-US')}.${c.padEnd(2, '0')}`].some(dedans); }
  return dedans(s); }
function trier(r, texte) { const z = serrer(texte), ok = {}, non = {}; for (const [k, v] of Object.entries(r.valeurs ? JSON.parse(r.valeurs) : {})) (v === '' || visible(v, z, texte) ? ok : non)[k] = v;
  for (const k of Object.keys(non)) if (/^base_/.test(k)) { // la page montre la base exacte : c'est elle qu'on attend, pas l'arrondi
    const vus = new Set([...texte.matchAll(/(?<![\d,.])\d{1,3}(?:[\s\u00a0\u202f]?\d{3})*,\d\d(?!\d)/g)].map((m) => +m[0].replace(/[\s\u00a0\u202f]/g, '').replace(',', '.')).filter((x) => Math.round(x) === +non[k]));
    const calc = [...vus].filter((x) => serrer(texte).includes(serrer(`${x.toFixed(2).replace('.', ',')}×`))), seul = vus.size === 1 ? [...vus] : calc;
    if (seul.length === 1) { ok[k] = seul[0].toFixed(2); delete non[k]; } }
  // Une colonne n'attend, elle aussi, que ce qui est écrit sur la page
  for (const k of ['date', 'echeance', 'ht', 'tva', 'ttc', 'solde_final', 'iban', 'facture_liee', 'date_paiement', 'montant_paye']) if (r[k] && !(k === 'facture_liee' ? texte.replace(/\s/g, '').toLowerCase().includes(r[k].replace(/\s/g, '').toLowerCase()) : visible(r[k], z, texte))) { non[k] = r[k]; r[k] = ''; }
  if (r.emetteur && !z.includes(serrer(r.emetteur))) { non.emetteur = r.emetteur; r.emetteur = ''; r.rci_emetteur = ''; }
  r.valeurs = Object.keys(ok).length ? JSON.stringify(ok) : ''; r.hors_document = Object.keys(non).length ? JSON.stringify(non) : ''; return r; }
// IBAN, numéros et dates seuls dans leur case : jamais coupés sur deux lignes
const recoller = (refs) => { let n = 0; const T = [], W = document.createTreeWalker(document.body, 4); while (W.nextNode()) T.push(W.currentNode);
  const IB = /[A-Z]{2}00(?:[\s\u00a0]\d{4}){5}[\s\u00a0]\d{3}/, DT = /^(\d{1,2}|1er)[\s\u00a0][a-zéû]+\.?[\s\u00a0]\d{4}$/i;
  for (const t of T) { const x = t.data, m = x.match(IB), v = x.trim(), cible = m ? m[0] : refs.includes(v) || DT.test(v) ? v : refs.find((q) => q.length > 6 && x.includes(q)) || null; if (!cible || t.parentElement.closest('style,svg,pre,.spec')) continue;
    let bl = t.parentElement; while (getComputedStyle(bl).display === 'inline') bl = bl.parentElement;
    const rond = m && /^["']?(DM Sans|Space Grotesk)/.test(getComputedStyle(t.parentElement).fontFamily); // polices où le 0 se lit comme un O
    const phrase = getComputedStyle(bl).textAlign === 'justify' || bl.textContent.trim().length > 160;
    const i = x.indexOf(cible), g = document.createRange(); g.setStart(t, i); g.setEnd(t, i + cible.length); const R = [...g.getClientRects()].filter((q) => q.width > 1); const coupe = !phrase && R.length > 1 && Math.max(...R.map((q) => q.top)) - Math.min(...R.map((q) => q.top)) >= 4; if (!coupe && !rond) continue;
    if (/vertical/.test(getComputedStyle(t.parentElement).writingMode)) continue;
    const e = document.createElement('span'); if (rond) e.style.fontFamily = "'IBM Plex Sans'"; if (!coupe) { g.surroundContents(e); n++; continue; } e.style.cssText += ';' + 'white-space:nowrap;overflow-wrap:normal;word-break:normal;display:inline-block'; g.surroundContents(e); let b = e.parentElement; while (getComputedStyle(b).display === 'inline') b = b.parentElement;
    const cs = getComputedStyle(b), droite = b.getBoundingClientRect().right - parseFloat(cs.paddingRight), f = parseFloat(getComputedStyle(e).fontSize); let k = 1; while (k > 0.7 && e.getBoundingClientRect().right > droite + 0.5) { k -= 0.03; e.style.fontSize = f * k + 'px'; e.style.letterSpacing = '0'; } n++; }
  return n; };
// Dans les phrases aussi : IBAN, RCI, références, montants, dates et téléphones restent d'un seul tenant
const souder = () => { let n = 0; const T = [], W = document.createTreeWalker(document.body, 4); while (W.nextNode()) T.push(W.currentNode);
  const V = /[A-Z]{2}00(?:[\s\u00a0]\d{3,4})+|\b\d{2}[\s\u00a0]S[\s\u00a0]\d{5}\b|\+377(?:[\s\u00a0]\d\d){4}|\b[A-Z]{1,5}[\d.]*(?:-[A-Z]{0,5}\d[\dA-Z]*)+\b|\b\d{1,2}[/.]\d\d[/.](?:\d{4}|\d\d)\b|(?<![\d,.])[-−]?\d{1,3}(?:[\s\u00a0\u202f.’']\d{3})*,\d\d(?:[\s\u00a0\u202f]€)?|(?<![\d,.])\d{1,3}(?:[\s\u00a0\u202f]\d{3})+(?:[\s\u00a0\u202f]€)?/g;
  for (const t of T) { if (t.parentElement.closest('style,svg,pre,.spec') || /vertical/.test(getComputedStyle(t.parentElement).writingMode)) continue;
    for (const m of [...t.data.matchAll(V)].reverse()) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); const R = [...g.getClientRects()].filter((q) => q.width > 1); if (R.length < 2 || Math.max(...R.map((q) => q.top)) - Math.min(...R.map((q) => q.top)) < 4) continue;
      const e = document.createElement('span'); e.style.cssText = 'white-space:nowrap;overflow-wrap:normal;word-break:normal'; g.surroundContents(e); let b = e.parentElement; while (getComputedStyle(b).display === 'inline') b = b.parentElement;
      const cs = getComputedStyle(b), droite = b.getBoundingClientRect().right - parseFloat(cs.paddingRight), f = parseFloat(getComputedStyle(e).fontSize); let k = 1; while (k > 0.7 && e.getBoundingClientRect().right > droite + 0.5) { k -= 0.03; e.style.fontSize = f * k + 'px'; e.style.letterSpacing = '0'; } n++; } }
  return n; };
const net = (s) => s.replace(/[\\/:*?"<>|]/g, '-').trim();
const csv = (v) => { v = String(v ?? ''); return /[;"\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
(async () => {
  const nav = await chromium.launch(), pg = await nav.newPage({ deviceScaleFactor: 2 }), tmp = path.join(require('os').tmpdir(), `doc-${process.pid}.html`);
  const index = [], refus = {}, soucis = [], manques = [], reduits = [], recolles = []; let n = 0;
  for (const l of choix) {
    const d = M.construire(l); if (!d) { refus[l.typologie] = (refus[l.typologie] || 0) + 1; continue; }
    const { html, format, gabarit, nb } = dessiner(d); fs.writeFileSync(tmp, html);
    await pg.setViewportSize({ width: format[0], height: format[1] || 1123 }); await pg.goto(pathToFileURL(tmp).href); await pg.evaluate(() => document.fonts.ready);
    const ch0 = d.chaine && d.chaine.no ? Object.values(d.chaine.no).filter((x) => typeof x === 'string') : [], colles = await pg.evaluate(recoller, [d.no, ...ch0].filter(Boolean).map(String)) + await pg.evaluate(souder); if (colles) recolles.push(`${l.nom} [${gabarit}]`);
    // Trop de contenu : on retire le talon, puis on réduit l'échelle comme le ferait « ajuster à la page ».
    let deb = await pg.evaluate(mesurer);
    if (deb.some((q) => q[0] > 1 || q[3])) { await pg.evaluate(() => document.querySelectorAll('.talon').forEach((e) => e.remove())); deb = await pg.evaluate(mesurer); }
    if (format[1] && deb.some((q) => q[0] > 1 || q[3])) reduits.push(`${l.nom} [${gabarit}]`);
    for (let k = 0.95; k > 0.68 && format[1] && deb.some((q) => q[0] > 1 || q[3]); k -= 0.05) { await pg.evaluate(([k, w, h]) => document.querySelectorAll('.page').forEach((p) => { p.style.cssText += `;zoom:${k};width:${w / k}px!important;height:${h / k}px!important`; }), [k, format[0], format[1]]); deb = await pg.evaluate(mesurer); if (reduits.length) reduits[reduits.length - 1] = `${l.nom} [${gabarit}] ${Math.round(k * 100)} %`; }
    deb.forEach((q, i) => { if (q[0] > 1 || q[1] > 1 || q[2] || q[3]) soucis.push(`${l.nom} p.${i + 1} [${gabarit}] bas ${q[0]} droite ${q[1]} cellules ${q[2]} pied ${!!q[3]}`); });
    const abs = await pg.evaluate(verifier, [mentionsDe(d).map((x) => (C.SOCIETE.tournures && x === 'Administrateur délégué unique' ? 'administrateur délégué' : x)), C.SOCIETE.interdits]); if (abs.length) manques.push(`${l.nom} [${gabarit}] ${abs.join(' | ')}`);
    if (opt('controle')) { n++; continue; }
    const texte = await pg.evaluate(() => [...document.querySelectorAll('.page')].map((e) => e.innerText || e.textContent).join(' ') + ' ' + [...document.querySelectorAll('.page')].map((e) => e.textContent).join(' ')); // avant numérisation
    const ecrire = !opt('reparer') || colles;
    const boite = await pg.evaluate(() => { const r = document.querySelector('.page').getBoundingClientRect(); return [Math.ceil(r.width), Math.ceil(r.height)]; });
    const r = O.rng('support' + l.nom), em = d.em && d.em.style, recu = d.em && d.em.code !== C.SOCIETE.code;
    let support = recu && em ? em.support || r.un(['pdf', 'pdf', 'scan', 'photo']) : 'pdf'; if (d.bl && recu) support = r.un(['scan', 'photo']); if (d.typ === 'Bon de réception' || d.typ === 'BDS') support = 'scan'; if (d.genre === 'frais') support = 'scan'; if (gabarit === 'ticket') support = 'photo'; if (d.genre === 'libre') support = d.support || 'pdf'; if (gabarit === 'carnet' && support === 'pdf') support = 'scan'; if (d.typ === 'Devis' && recu) support = 'pdf';
    const dos = path.join(SORTIE, net(l.dossier), l.dossier === 'Interne' ? '' : M.tiers(l.tiers).code + ' - ' + net(l.tiers), net(l.groupe)); fs.mkdirSync(dos, { recursive: true });
    const ext = support === 'photo' ? '.jpg' : '.pdf', f = path.join(dos, net(complet(l)) + ext);
    if (!ecrire) ; else if (support === 'pdf') await pg.pdf({ path: f, width: boite[0] + 'px', height: boite[1] + 'px', printBackground: true, pageRanges: nb === 1 ? '1' : '' });
    else { const im = []; for (const e of await pg.$$('.page')) im.push((await e.screenshot()).toString('base64'));
      if (support === 'photo') { const p = photo(im[0], r, boite[0], boite[1]); await pg.setViewportSize({ width: p.W, height: p.H }); await pg.setContent(p.html); await pg.screenshot({ path: f, type: 'jpeg', quality: 78 }); }
      else { const o = []; await pg.setViewportSize({ width: boite[0], height: boite[1] }); for (const b of im) { await pg.setContent(scan(b, r, boite[0], boite[1])); o.push((await pg.screenshot({ type: 'jpeg', quality: 72 })).toString('base64')); }
        await pg.setContent(`<style>*{margin:0}img{display:block;width:${boite[0]}px;height:${boite[1]}px;break-after:page}img:last-child{break-after:auto}</style>` + o.map((b) => `<img src="data:image/jpeg;base64,${b}">`).join('')); await pg.pdf({ path: f, width: boite[0] + 'px', height: boite[1] + 'px', printBackground: true, pageRanges: `1-${o.length}` }); } }
    // Vérité terrain : ce qu'un lecteur automatique doit retrouver
    const t = d.tot || d.fr, c = d.chaine, visible = d.genre === 'commercial' && d.typ !== 'Relance de paiement';
    index.push(trier({ fichier: path.relative(SORTIE, f), dossier: l.dossier, tiers: l.tiers, typologie: C.NOMS[l.typologie] || l.typologie.replace(/^RIB/, C.NOMS.RIB), nom_classeur: l.nom, support: { pdf: 'PDF texte', scan: 'PDF scanné', photo: 'Photo JPG' }[support], gabarit, pages: nb, emetteur: emetteurDe(d, l), rci_emetteur: d.b ? '' : d.em ? d.em.rci || '' : emetteurDe(d, l) === C.SOCIETE.denom ? C.SOCIETE.rci : '', numero: d.no || (d.r ? `${d.r.mois}/2026` : ''), date: d.date ? O.iso(d.date) : '', echeance: d.ech ? O.iso(d.ech) : '',
      ht: visible && t ? t.ht.toFixed(2) : d.fr ? t.ht.toFixed(2) : '', tva: visible && t ? t.mt.toFixed(2) : d.fr ? t.mt.toFixed(2) : '', ttc: d.genre === 'avis' ? c.regle.toFixed(2) : d.somme ? d.somme.toFixed(2) : t ? t.ttc.toFixed(2) : '', solde_final: d.r ? d.r.cloture.toFixed(2) : '', iban: d.iban || (d.r && d.r.iban) || (d.pay && d.pay.iban) || '', chaine: c ? c.num : '', facture_liee: c ? c.no.facture : '', date_paiement: c && c.d.paie.getUTCFullYear() === 2026 ? O.iso(c.d.paie) : '', montant_paye: c ? c.regle.toFixed(2) : '', valeurs: '', ...champsDe(d) }, texte));
    if (++n % 50 === 0) console.log(n, 'documents');
  }
  await nav.close(); fs.rmSync(tmp, { force: true });
  if (index.length) fs.writeFileSync(path.join(SORTIE, part ? `index-${part[0]}.csv` : 'index.csv'), '\ufeff' + [Object.keys(index[0]).join(';'), ...index.map((x) => Object.values(x).map(csv).join(';'))].join('\n') + '\n');
  if (recolles.length) console.log('Coupures évitées :', recolles.length, recolles.slice(0, 40).join(' ; '));
  console.log(`${n} documents ${opt('controle') ? 'contrôlés' : 'créés dans ' + SORTIE}`); console.log('Gabarits :', [...new Set(index.map((x) => x.gabarit))].length); if (Object.keys(refus).length) console.log('Typologies pas encore prises en charge :', refus); if (manques.length) console.log('Mentions manquantes :\n' + manques.join('\n')); else console.log('Mentions : aucune manquante'); if (reduits.length) console.log(`Pages réduites pour tenir : ${reduits.length}\n` + reduits.join('\n')); if (soucis.length) console.log('Débordements à corriger :\n' + soucis.join('\n'));
})().catch((e) => { console.error(e); process.exit(1); });
