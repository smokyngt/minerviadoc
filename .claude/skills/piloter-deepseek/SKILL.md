---
name: piloter-deepseek
description: Fait créer ou corriger les documents fictifs du dépôt par DeepSeek (via OpenCode) pendant que Claude rédige les consignes, contrôle et renvoie à corriger. À utiliser dès que la personne demande de créer, finir, refaire ou corriger des documents, un dossier client ou une nouvelle société (« fais Besins Healthcare », « continue », « il manque des documents », « refais les factures »), ou parle de DeepSeek ou d'OpenCode. Réservé à Claude Code ; un autre agent ne doit pas l'utiliser.
---

# Piloter DeepSeek

Si tu n'es pas Claude Code, arrête-toi ici et suis `AGENTS.md`.

DeepSeek écrit, Claude contrôle. DeepSeek peut annoncer un travail fini qui ne l'est pas : son compte rendu n'est jamais une preuve. Seuls comptent tes propres contrôles.

DeepSeek n'écrit pas les PDF un par un. Il écrit les données et les modèles d'une société dans `minervia/generateur/societes/<société>/`, puis `generer.js` produit les fichiers. Les totaux restent ainsi justes partout.

## 1. Préparer (une fois)

Vérifie, et dis simplement ce qui manque :

```bash
opencode2 --version
opencode2 models
cd minervia/generateur && npm install && npx playwright install chromium
python -m pip install pymupdf openpyxl
```

- `opencode2` peut s'appeler `opencode` selon l'installation. La liste doit contenir `deepseek/deepseek-flash`. Sinon, demande à la personne de lancer elle-même `opencode2 auth login deepseek`. Ne demande jamais la clé dans la conversation.
- `python` peut s'appeler `python3` ou `py`.
- Crée une branche pour la société : `git switch -c docs/<société>`.

**Nouvelle société :** la liste des documents vient du classeur Excel, qui n'est pas dans le dépôt. Demande à la personne son emplacement, puis :

```bash
python .claude/skills/piloter-deepseek/scripts/extraire.py <classeur.xlsx> "<nom dans le classeur>" <société>
```

Annonce le nombre de lignes trouvées. Les documents affichent le nom de la société donné par le classeur. N'invente aucun nom : une personne, une banque ou un prestataire absent du classeur est désigné par sa fonction.

## 2. Découper en lots

Un lot = une famille de documents, un ou deux fichiers. Ordre pour une nouvelle société :

1. **Socle** : `catalogue.js` (identités, articles, styles), `compta.js`, `modele.js`, et `production.js` si elle fabrique.
2. **Échantillon** : une dizaine de documents de types différents. **Montre-les à la personne et attends son accord** avant la suite.
3. Fournisseurs, puis clients.
4. Banque, puis social, fiscal et livres comptables.
5. Société, frais généraux, clôture.
6. **Pièces ajoutées** : `supplement.json`, pour ce qu'un dossier réel contient et que le classeur oublie (bulletins de paie, livres, loyers…). Prends celui de `jb-pastor` comme modèle.

Le socle décide de tout le reste. Contrôle-le toi-même avec le plus grand soin : balance équilibrée chaque mois, soldes bancaires qui se suivent, TVA, paie. S'il échoue deux fois, propose à la personne de l'écrire toi-même.

Un seul lot à la fois : deux exécutions simultanées sur les mêmes fichiers s'écrasent.

## 3. Lancer un lot

1. Enregistre l'état avec un commit local : le `git diff` ne montrera que le travail du lot.
2. Écris `.travail/<lot>.md` à partir de `references/modele-consigne.md`. Une consigne vague donne un mauvais résultat : cite les fichiers exacts, un exemple à suivre et les vérifications.
3. Lance, depuis la racine du dépôt et **en arrière-plan** (un lot peut durer longtemps) :

```bash
opencode2 run --auto -m deepseek/deepseek-flash -s ses_<lot> "Lis AGENTS.md puis .travail/<lot>.md, et exécute la consigne."
```

- `-s ses_<lot>` nomme la session (le nom doit commencer par `ses`, sans espace). La même commande la reprend pour les corrections.
- `--auto` laisse DeepSeek agir sans demander. Avant le premier lancement, explique-le à la personne et obtiens son accord.
- Si rien n'avance pendant plusieurs minutes, regarde les fichiers changés, puis arrête seulement cette commande et relance. Une clé absente ou un réseau bloqué provoque souvent une attente sans message.

## 4. Contrôler

Dans cet ordre, en t'arrêtant au premier échec sérieux :

1. **Périmètre.** `git status` et `git diff --stat` : seuls les fichiers autorisés ont changé. Relis le code : montants en dur ? contrôle supprimé ? erreur masquée ? commande étrange ?
2. **Générateur.** Aucune mention manquante, aucun débordement, aucune page réduite, aucun type « pas encore prêt » dans le lot :
   ```bash
   node generer.js --societe <société> --typologie "Facture,Devis" --controle
   ```
3. **Vue.** Produis quelques documents hors du dépôt livré, fais une planche et **regarde-la** :
   ```bash
   node generer.js --societe <société> --typologie "Facture" --max 8 --sortie ../../.travail/vue
   python .claude/skills/piloter-deepseek/scripts/planche.py .travail/vue .travail/planche
   ```
   Refuse une page pauvre, un texte coupé, ou des documents qui se ressemblent tous.
4. **Fond.** Ouvre au moins trois documents et refais les calculs. Suis une affaire entière : devis, commande, livraison, facture, paiement, relevé bancaire. Mêmes montants, dates dans l'ordre.
5. **Conformité.** Applique le skill `conformite-monegasque` à un document de chaque type.

Défauts déjà rencontrés, à chercher d'office :

- facture datée avant la livraison, ou facture de période datée avant la fin de la période ;
- bon de livraison pour une prestation, au lieu d'un bon de service ;
- salarié qui signe ou travaille pendant ses congés ;
- RCI, TVA ou tampon attribués à un particulier ou à une copropriété ;
- mots d'une autre société restés après une copie (viande, chasse d'eau, chantier…) ;
- termes français : SIRET, RCS, URSSAF, « compte de résultat » ;
- taux de TVA réduit sans justification.

## 5. Corriger ou accepter

- **Défaut :** ajoute dans `.travail/<lot>.md` une partie « Corrections » : document, constat, attendu. Relance avec la même session, puis refais **tous** les contrôles.
- **Trois échecs :** arrête. Explique ce qui bloque et propose de corriger toi-même.
- **Bon :** commit local du lot, puis deux lignes à la personne.

N'accepte pas un défaut en silence. S'il reste, écris-le dans le bilan.

## 6. Finir une société

```bash
cd minervia/generateur
node generer.js --societe <société> --tout --part 1/4     # puis 2/4, 3/4, 4/4, en parallèle
cd ../..
python .claude/skills/piloter-deepseek/scripts/controler.py <société> --fusion
```

Avec `--part`, chaque processus écrit son propre index ; `--fusion` les réunit. Le script vérifie ensuite qu'aucun document ne manque, que les fichiers s'ouvrent, et que numéros et montants sont bien écrits dans les PDF. Il ne lit pas les scans ni les photos : ouvre toi-même un échantillon.

Une ligne « À VOIR » n'est pas toujours une faute : ouvre le document avant de juger. Référence en décembre 2026 : aucune alerte pour `jb-pastor`, aucune pour `siamp-cedap`, 12 documents pour `groupe-giraudi` et 24 pour `besins-healthcare` (relevés qui affichent le mois au lieu d'un numéro).

Vérifie aussi que les autres sociétés n'ont pas changé (`git status`), et mets à jour le tableau de `minervia/README.md`.

**Bilan à donner :** nombre de documents attendus et produits, contrôles faits et résultats, défauts restants, points à faire valider par un professionnel monégasque. Demande ensuite l'accord pour pousser.
