# Ajouter une famille de documents

Un fichier `societes/<société>/documents/<famille>.js` exporte `module.exports = (M) => ({ 'Typologie exacte du classeur': (ligne, p) => document })`.

- `ligne` : `{ dossier, tiers, groupe, typologie, nom }`. `p` : `{ mois, trimestre, chaine, tiers }` (null si sans objet).
- `M.compta()` donne la comptabilité (`societes/<société>/compta.js`), `M.chaine('C003')` une affaire complète, `M.tiers(nom)` une société, `M.enseigne('viandes')` une enseigne du groupe, `M.commercial(typ, chaine)` un document commercial existant.
- `document` : `{ no, date, em, s, classe, classes, css, pages, format, champs, mentions, support, chaine }`
  - `em` : émetteur soumis aux mentions d'identité (forme, capital, RCI en tête, contrôlés). `null` pour une banque ou un organisme.
  - `s` : style `{ c1, c2, t, x }` (couleurs, police de titre, police de texte) ; `classe` : classe CSS de la page ; `classes` : une par page si elles diffèrent.
  - `pages` : HTML de chaque page A4. `css` : feuille propre à la famille, toutes les règles préfixées par sa classe.
  - `champs` : valeurs attendues, écrites dans `index.csv`. `mentions` : textes qui doivent apparaître, vérifiés par `--controle`.
  - `support` : `pdf`, `scan` ou `photo`.
- Essais : `node generer.js --typologie "Balance générale" --max 2 --sortie /tmp/essai`, puis `--typologie "…" --controle`.
