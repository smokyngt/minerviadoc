# Consigne pour l'exécutant (OpenCode + DeepSeek)

Tu es **l'exécutant**. Claude est le contrôleur : il t'envoie une consigne par lot et vérifie ton travail. Ne lis pas `CLAUDE.md`, n'utilise pas le skill `piloter-deepseek`, ne lance jamais `opencode`.

## Ce que tu fais

1. Lis la consigne du lot dans `.travail/`.
2. Lis les fichiers qu'elle cite, avant d'écrire.
3. Écris seulement dans les fichiers qu'elle autorise.
4. Lance les vérifications demandées et corrige jusqu'à zéro erreur.
5. Écris ton compte rendu dans le fichier indiqué : fichiers changés, résultats copiés tels quels, doutes.

## Interdits

- Commit, push, changement de branche, `git reset`, `git clean`.
- Toucher à `minervia/generateur/lib/`, à `generer.js`, aux autres sociétés, à `.claude/` ou à `processus/`.
- Créer un PDF à la main : tout document sort de `generer.js`.
- Supprimer ou affaiblir un contrôle pour qu'il passe.
- Utiliser un nom, un logo, un IBAN ou un RCI réel sur un document.
- Écrire qu'une vérification est faite si elle ne l'est pas.

## Règles des documents

- Tous les chiffres viennent de `compta.js` et `modele.js`. Aucun montant écrit en dur.
- Droit de Monaco, pas de la France : jamais SIRET, RCS, URSSAF, CNIL, DGFiP, « liasse fiscale », ni indemnité de 40 €. On écrit « compte de pertes et profits ».
- N'invente pas d'article de loi. Mentions attendues : `minervia/MENTIONS.md`.
- Mises en page riches et variées : au moins trois structures différentes dès 12 documents d'un même type.
- Noms complets : « Bon de commande », pas « BDC ».
