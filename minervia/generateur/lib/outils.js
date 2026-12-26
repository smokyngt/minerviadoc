// Aléatoire déterministe, formats et petits dessins SVG partagés par tous les gabarits.
const hash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function rng(graine) {
  let a = hash(graine);
  const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.int = (min, max) => min + Math.floor(f() * (max - min + 1));
  f.un = (liste) => liste[Math.floor(f() * liste.length)];
  f.melange = (liste) => { const l = [...liste]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  return f;
}
const cent = (x) => { const y = Math.round((Math.abs(x) + 1e-9) * 100) / 100; return x < 0 ? -y || 0 : y; }; // demi-centime au plus loin de zéro
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const p2 = (n) => String(n).padStart(2, '0');
const jour = (a, m, j) => new Date(Date.UTC(a, m - 1, j));
const plus = (d, n) => new Date(d.getTime() + n * 864e5);
// Jours fériés à Monaco, de décembre 2025 à janvier 2027 (Sainte-Dévote, Fête-Dieu et Fête du Prince comprises)
const FERIES = new Set(['2025-12-08', '2025-12-25', '2026-01-01', '2026-01-27', '2026-04-06', '2026-05-01', '2026-05-14', '2026-05-25', '2026-06-04', '2026-08-15', '2026-11-01', '2026-11-02', '2026-11-19', '2026-12-08', '2026-12-25', '2027-01-01', '2027-01-27']);
const estOuvre = (d) => d.getUTCDay() % 6 !== 0 && !FERIES.has(d.toISOString().slice(0, 10));
const ouvre = (d) => { while (!estOuvre(d)) d = plus(d, 1); return d; };
const iso = (d) => d.toISOString().slice(0, 10);
function date(d, f = 'barre') {
  const [a, m, j] = [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
  return { barre: `${p2(j)}/${p2(m + 1)}/${a}`, point: `${p2(j)}.${p2(m + 1)}.${a}`, court: `${p2(j)}/${p2(m + 1)}/${String(a).slice(2)}`,
    long: `${j === 1 ? '1er' : j} ${MOIS[m]} ${a}`, iso: iso(d), tiret: `${p2(j)}-${p2(m + 1)}-${a}` }[f];
}
// Séparateurs de milliers et de décimales variables selon l'émetteur
function nombre(x, f = 'fr', dec = 2) {
  const [e, d] = Math.abs(x).toFixed(dec).split('.');
  const sep = { fr: '\u00a0', point: '.', colle: '', apos: '’' }[f];
  return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, sep) + (dec ? ',' + d : '');
}
const qte = (x) => (Number.isInteger(x) ? String(x) : nombre(x, 'fr', x * 10 % 1 ? 2 : 1));

// IBAN volontairement invalide : la clé de contrôle « 00 » n'existe jamais.
// Code banque et code guichet : fixes pour chaque banque fictive
const CODES = { BNP: '9010100010', CFM: '9020200021', SG: '9030300032', CMB: '9040400043', BPCE: '9050500054' };
function iban(graine, banque) { const r = rng('iban' + graine); let s = 'MC00' + CODES[banque || 'BNP']; for (let i = 0; i < 13; i++) s += r.int(0, 9); return s.replace(/(.{4})/g, '$1 ').trim(); }

function codeBarres(g, h = 34, w = 170) {
  const r = rng('cb' + g); let x = 0, o = '';
  while (x < w) { const b = r.un([1, 1, 2, 3]); o += `<rect x="${x}" width="${b}" height="${h}"/>`; x += b + r.un([1, 1, 2, 3]); }
  return `<svg class="cb" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none">${o}</svg>`;
}
function qr(g, t = 78) { // motif décoratif, non lisible par un lecteur
  const r = rng('qr' + g), n = 25; let o = '';
  const coin = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!coin(x, y) && r() < 0.48) o += `<rect x="${x}" y="${y}" width="1.03" height="1.03"/>`;
  for (const [x, y] of [[0, 0], [n - 7, 0], [0, n - 7]]) o += `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" width="${t}" height="${t}">${o}</svg>`;
}
// Vrai nom de personne (« Prénom Nom »), et non une fonction ou un numéro : seul un nom peut être écrit dans une signature
const estNom = (g) => /^\p{Lu}[\p{Ll}-]+ \p{Lu}[\p{L}-]+$/u.test(String(g));
// Paraphe : initiales d'une personne, trait de plume pour quelqu'un désigné par sa fonction
const paraphe = (g, ecrire, coul) => (estNom(g) ? ecrire(String(g).split(/[ -]/).map((x) => x[0]).join('')) : `<span style="display:inline-block;width:15mm;vertical-align:middle">${signature(g, coul, 46)}</span>`);
// Adresses et téléphones des tiers : jamais deux fois la même, ni celle d'une adresse déjà écrite dans les modèles de la société
function coordonneesUniques(noms, graine, rues, dossier) {
  const fs = require('fs'), path = require('path'), pris = new Set(), tels = new Set(), T = {}, p2 = (n) => String(n).padStart(2, '0');
  const lire = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const q = path.join(d, f.name); if (f.isDirectory()) lire(q); else if (f.name.endsWith('.js')) for (const m of fs.readFileSync(q, 'utf8').matchAll(/\d+ [a-zà-ÿ]+ de Démonstration/g)) pris.add(m[0]); } }; lire(dossier);
  for (const nom of new Set(noms)) { const r = rng(graine + nom), s = rng('coordonnees' + graine + nom); let a = `${r.int(2, 48)} ${r.un(rues)}`, b = `${p2(r.int(10, 99))} ${p2(r.int(10, 99))}`;
    while (pris.has(a)) a = `${s.int(2, 98)} ${s.un(rues)}`; while (tels.has(b)) b = `${s.int(10, 99)} ${s.int(10, 99)}`; pris.add(a); tels.add(b); T[nom] = { adresse: a, tel: '+377 00 00 ' + b }; }
  return T;
}
// Une personne garde toujours la même signature ; trois familles de tracé.
function signature(g, coul = '#1b2f7a', w = 130) {
  const r = rng('sig' + g), mots = estNom(g) ? String(g).split(' ') : [];
  if (mots.length === 2 && hash(g) % 3 !== 0) { const f = r.un(['Caveat', 'Reenie Beanie', 'Nothing You Could Do']), t = hash(g) % 2 ? `${mots[0][0]}. ${mots[1]}` : mots[0], y = r.int(40, 47);
    return `<svg class="sig" viewBox="0 0 140 60" width="${w}"><g transform="rotate(${r.int(-9, -2)} 70 30)" fill="${coul}"><text x="6" y="34" font-family="${f}" font-size="${f[0] === 'N' ? 19 : 31}">${esc(t)}</text><path d="M${r.int(2, 22)} ${y} q${r.int(30, 60)} ${r.int(-14, 12)} ${r.int(84, 112)} -3 t-${r.int(20, 60)} 6" fill="none" stroke="${coul}" stroke-width="1.5" stroke-linecap="round"/></g></svg>`; }
  let x = 8, d = `M${x} ${r.int(26, 38)}`;
  for (let i = 0; i < r.int(5, 8); i++) { const nx = x + r.int(9, 19); d += ` C${x + r.int(-4, 10)} ${r.int(-2, 16)} ${nx + r.int(-14, 2)} ${r.int(34, 58)} ${nx} ${r.int(18, 38)}`; x = nx; }
  d += ` M4 ${r.int(42, 48)} Q${x / 2} ${r.int(34, 54)} ${x + 14} ${r.int(34, 42)}`;
  return `<svg class="sig" viewBox="0 0 140 60" width="${w}" fill="none" stroke="${coul}" stroke-width="${1.2 + r()}" stroke-linecap="round"><path d="${d}"/></svg>`;
}
function tampon(l1, l2, coul = '#b3202a', forme = 'rect', angle = -8) {
  if (forme === 'rond') return `<svg class="tampon" width="112" height="112" viewBox="0 0 112 112" style="transform:rotate(${angle}deg)"><g fill="none" stroke="${coul}" opacity=".78"><circle cx="56" cy="56" r="52" stroke-width="2.5"/><circle cx="56" cy="56" r="36" stroke-width="1"/></g><defs><path id="t${hash(l1 + l2)}" d="M56 56m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0"/></defs><text fill="${coul}" opacity=".8" font-size="9.5" font-family="Archivo" font-weight="700" letter-spacing="1.1"><textPath href="#t${hash(l1 + l2)}" startOffset="2%">${esc(l1.toUpperCase())} · </textPath></text><text x="56" y="60" text-anchor="middle" fill="${coul}" opacity=".8" font-size="11" font-family="Archivo" font-weight="700">${esc(l2)}</text></svg>`;
  return `<div class="tampon" style="display:inline-block;transform:rotate(${angle}deg);border:2.5px solid ${coul};color:${coul};opacity:.78;padding:5px 12px;border-radius:4px;text-align:center;font:700 15px/1.15 Archivo;letter-spacing:1.5px;text-transform:uppercase">${esc(l1)}${l2 ? `<div style="font-size:9.5px;letter-spacing:.6px;font-weight:600">${esc(l2)}</div>` : ''}</div>`;
}

// Pictogrammes : tracés simples dans un carré de 48.
const PICTO = {
  brique: '<path d="M3 9h20v9H3zM26 9h19v9H26zM3 21h9v9H3zM15 21h20v9H15zM38 21h7v9h-7zM3 33h20v9H3zM26 33h19v9H26z"/>',
  rouleau: '<path d="M6 6h30v12H6zM39 9h5v14H26v5h-4v-9h18v-6h-1zM20 29h8v15h-8z"/>',
  dalle: '<path d="M24 5 45 16 24 27 3 16zM3 21l21 11 21-11v5L24 37 3 26zM3 31l21 11 21-11v4L24 46 3 35z"/>',
  enclume: '<path d="M4 12h12v-2h28v5c-7 1-11 4-12 9l5 9v5H15v-5l5-9c-6 0-14-4-16-12z"/>',
  grue: '<path d="M12 4h5v7h27v5H34v8h-3v-8H17v24h5v4H7v-4h5V16H4v-5h8zM29 24h7v7h-7z"/>',
  maison: '<path d="M24 4 46 23h-6v21H28V31h-8v13H8V23H2z"/>',
  echelle: '<path d="M11 3h4v7h18V3h4v42h-4v-6H15v6h-4zM15 14v6h18v-6zM15 24v6h18v-6zM15 34v1h18v-1z" fill-rule="evenodd"/>',
  fenetre: '<path d="M6 4h36v40H6zM10 8v14h12V8zM26 8v14h12V8zM10 26v14h12V26zM26 26v14h12V26z" fill-rule="evenodd"/>',
  marteau: '<path d="M6 8h22c6 0 10 3 13 8H28v5h-9v-5H6zM20 23h7v21h-7z"/>',
  vache: '<path d="M8 14c4 0 6 2 8 4 3-2 13-2 16 0 2-2 4-4 8-4 0 6-3 9-7 9l-2 11c-1 5-4 7-7 7s-6-2-7-7l-2-11c-4 0-7-3-7-9z"/>',
  couteau: '<path d="M6 30 34 6c6 4 8 12 4 18L22 32zM18 34l-9 9-4-4 8-8z"/>',
  flocon: '<path d="M24 4v40M7 14l34 20M41 14 7 34M24 12l-5-5M24 12l5-5M24 36l-5 5M24 36l5 5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>',
  camion: '<path d="M3 12h25v20H3zM30 18h8l7 8v6H30z"/><circle cx="13" cy="35" r="5"/><circle cx="36" cy="35" r="5"/>',
  poisson: '<path d="M4 24c8-13 24-13 32 0 3-4 6-6 9-7-2 5-2 9 0 14-3-1-6-3-9-7-8 13-24 13-32 0z"/>',
  feuille: '<path d="M42 6C18 6 7 18 8 38c3-12 11-20 22-24C20 21 13 30 11 42c22 3 32-12 31-36z"/>',
  raisin: '<circle cx="16" cy="18" r="6"/><circle cx="29" cy="18" r="6"/><circle cx="22.500" cy="28" r="6"/><circle cx="10" cy="28" r="5"/><circle cx="35" cy="28" r="5"/><circle cx="22.500" cy="39" r="5.500"/><path d="M23 13c0-5 3-8 9-9l1 3c-4 1-6 3-6 6z"/>',
  bocal: '<path d="M14 4h20v7H14zM11 14h26c3 3 3 6 3 9v15c0 4-2 6-6 6H14c-4 0-6-2-6-6V23c0-3 0-6 3-9z"/>',
  goutte: '<path d="M24 3c9 12 14 19 14 27a14 14 0 0 1-28 0c0-8 5-15 14-27z"/>',
  ble: '<path d="M22 46V20h4v26zM24 2c5 5 5 10 0 15-5-5-5-10 0-15zM10 14c7 0 11 3 12 10-7 0-11-3-12-10zM38 14c-7 0-11 3-12 10 7 0 11-3 12-10zM10 26c7 0 11 3 12 10-7 0-11-3-12-10zM38 26c-7 0-11 3-12 10 7 0 11-3 12-10z"/>',
  cube: '<path d="M24 3 43 13 24 23 5 13zM4 17l18 9v19L4 36zM44 17 26 26v19l18-9z"/>',
  toque: '<path d="M12 30C2 28 3 14 13 15c2-10 20-10 22 0 10-1 11 13 1 15zM12 33h24v9H12z"/>',
  assiette: '<path d="M24 5a19 19 0 1 0 0 38 19 19 0 0 0 0-38zm0 8a11 11 0 1 1 0 22 11 11 0 0 1 0-22z" fill-rule="evenodd"/>',
  vague: '<path d="M3 16c7-8 14-8 21 0s14 8 21 0v8c-7 8-14 8-21 0s-14-8-21 0zM3 31c7-8 14-8 21 0s14 8 21 0v8c-7 8-14 8-21 0s-14-8-21 0z"/>',
  etoile: '<path d="M24 2 29 19 46 24 29 29 24 46 19 29 2 24 19 19z"/>',
  plume: '<path d="M8 44C6 20 18 6 42 4c0 10-3 17-9 21l5 1c-5 8-13 11-22 10z"/>',
  meule: '<path d="M4 30 38 8c5 4 7 10 7 18H4zM4 29h41v12H4z"/>',
  grain: '<path d="M34 5C46 14 44 34 30 42 22 46 12 44 7 36c12 2 18-4 19-12S30 11 34 5zM30 4C18 4 6 14 5 31c10 3 16-1 17-9S24 10 30 4z"/>',
  cornet: '<circle cx="24" cy="15" r="12"/><path d="M12 28h24L24 47z"/>',
  flamme: '<path d="M26 2c2 10 14 15 14 28a16 16 0 0 1-32 0c0-7 4-11 7-15 1 4 3 6 5 7 1-8 0-14 6-20z"/>',
  soleil: '<circle cx="24" cy="24" r="10"/><path d="M24 2v7M24 39v7M2 24h7M39 24h7M8 8l5 5M35 35l5 5M40 8l-5 5M13 35l-5 5" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  arche: '<path d="M5 44V24a19 19 0 0 1 38 0v20h-9V24a10 10 0 0 0-20 0v20z"/>',
  chasse: '<path d="M10 6h28v16H10z"/><path d="M14 22h20l-3 9a9 9 0 0 1-7 5v7h-6l1-10z"/><circle cx="24" cy="13" r="3.5" fill="#fff"/>',
  robinet: '<path d="M20 5h12v4h-4v6h6a9 9 0 0 1 9 9v5h-8v-4a3 3 0 0 0-3-3H6v-9h14V9h0z"/><path d="M39 33c4 5 4 10 0 10s-4-5 0-10z"/>',
  lavabo: '<path d="M4 21h40v6a14 14 0 0 1-14 13H18A14 14 0 0 1 4 27z"/><path d="M21 8h11v5h-6v6h-5z"/>',
  tuyau: '<path d="M5 8h9v14a10 10 0 0 0 20 0V8h9v14a19 19 0 0 1-38 0z"/><path d="M3 5h13v5H3zM32 5h13v5H32z"/>',
  engrenage: '<path d="M21 3h6l1 6 5 2 5-4 4 4-3 5 2 5 6 1v6l-6 1-2 5 3 5-4 4-5-3-5 2-1 6h-6l-1-6-5-2-5 3-4-4 3-5-2-5-6-1v-6l6-1 2-5-3-5 4-4 5 3 5-2zM24 17a8 8 0 1 0 0 16 8 8 0 0 0 0-16z" fill-rule="evenodd"/>',
  vis: '<path d="M15 4h18v9H15z"/><path d="M19 13h10v26l-5 6-5-6z"/><path d="M17 19l14-3M17 26l14-3M17 33l14-3" stroke="#fff" stroke-width="2"/>',
  ressort: '<path d="M12 6h24M12 12l24 5M12 21l24 5M12 30l24 5M12 42h24M36 6L12 12M36 17L12 21M36 26L12 30M36 35L12 42" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"/>',
  cle: '<path d="M33 4a11 11 0 0 0-10 15L5 37l6 6 18-18a11 11 0 0 0 14-13l-7 6-6-1-1-6z"/>',
  palette: '<path d="M4 14h40v6H4zM4 34h40v5H4zM6 20h7v14H6zM20 20h8v14h-8zM35 20h7v14h-7z"/>',
  etiquette: '<path d="M4 6h20l20 20-18 18L4 24zM14 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill-rule="evenodd"/>',
  eclair: '<path d="M28 3L9 27h12l-3 18 21-26H26z"/>',
  losange: '<path d="M24 2 46 24 24 46 2 24zM24 13 13 24l11 11 11-11z" fill-rule="evenodd"/>',
};
const picto = (n, t = 40, c = 'currentColor') => `<svg class="picto" viewBox="0 0 48 48" width="${t}" height="${t}" fill="currentColor" style="color:${c}">${PICTO[n] || PICTO.losange}</svg>`;

// Personnes désignées par leur fonction : évite « Président du conseil, président » et « par Administrateur délégué ». Activé par SOCIETE.tournures
const BAL = '((?:\\s|<[^>]*>)*)', TOURNURES = [
  [`(Président du conseil)${BAL},\\s*président(?: délégué)?(?![\\wà-ÿ])`, '$1$2'],
  [`(Administrateur délégué unique)${BAL},?${BAL}(?:en qualité d’)?administrat(?:eur délégué|rice déléguée)(?![\\wà-ÿ])`, '$1$2$3'],
  [`(Gérant de la filiale)${BAL},\\s*gérant(?![\\wà-ÿ])`, '$1$2'], [`(Administrateur sans délégation)${BAL},\\s*gérant(?![\\wà-ÿ])`, 'Gérant de la filiale$2'],
  [`((?:Premier|Second) associé du cabinet)${BAL},\\s*associée?(?![\\wà-ÿ])`, '$1$2'],
  [`(?<![\\wà-ÿ])([Pp]ar|[Pp]our|[Aa]vec|et|que)(\\s(?:<b>)?)Président du conseil`, '$1$2le président du conseil'], [`(?<![\\wà-ÿ])([Pp]ar|[Pp]our|[Aa]vec|et|que)(\\s(?:<b>)?)Administrateur délégué unique`, '$1$2l’administrateur délégué'],
  [`(?<![\\wà-ÿ])([Pp]ar|[Pp]our|[Aa]vec|et|que)(\\s(?:<b>)?)Administrateur sans délégation`, '$1$2l’administrateur sans délégation'], [`(?<![\\wà-ÿ])([Pp]ar|[Pp]our|[Aa]vec|et|que)(\\s(?:<b>)?)(Premier|Second) associé`, (_, a, b, c) => `${a}${b}le ${c.toLowerCase()} associé`],
  [`d’Administrateur délégué unique`, 'de l’administrateur délégué'], [`(?<![\\wà-ÿ])(de|à) Administrateur délégué unique`, '$1 l’administrateur délégué'], [`(?<![\\wà-ÿ])de Président du conseil`, 'du président du conseil'],
  [`Administrateur délégué unique (et l’administrateur|détient|est|a) `, 'L’administrateur délégué $1 '],
  [`([Pp]ar\\s(?:<b>)?)Gérant de la filiale`, '$1le gérant de la filiale'], [`(Administrateur délégué unique)${BAL}, déléguée(?![\\wà-ÿ])`, '$1$2'],
  [`Administrateur délégué unique${BAL},\\s*(détient|préside)`, 'L’administrateur délégué$1 $2'], [`Administrateur sans délégation${BAL},\\s*(détient|préside)`, 'L’administrateur sans délégation$1 $2'],
  [`Second associé du cabinet${BAL},\\s*assure`, 'Le second associé du cabinet$1 assure'], [`, L’administrateur (délégué|sans)`, ', l’administrateur $1'],
].map(([a, b]) => [new RegExp(a, 'g'), b]);
const tournures = (p) => TOURNURES.reduce((s, [a, b]) => s.replace(a, b), p).replace(/([a-zà-ÿ])[ \u00a0]+((?:<\/[a-z]+>)*)([,.])(?=[ <])/g, '$1$2$3');
module.exports = { paraphe, coordonneesUniques, tournures, estOuvre, hash, rng, cent, esc, MOIS, p2, jour, plus, ouvre, iso, date, nombre, qte, iban, codeBarres, qr, signature, tampon, picto };
