# Minervia : documents de démonstration

Documents comptables **fictifs** générés pour la démo. Les noms des sociétés, des clients, des fournisseurs, des banques et des salariés viennent du classeur. Une personne ou un prestataire que le classeur ne nomme pas est désigné par sa fonction. Les adresses, identifiants et montants sont fictifs.

## Arborescence

```
minervia/
├── clients/
│   ├── besins-healthcare/       même organisation, 2 109 documents
│   ├── mercure-international/   même organisation, 2 148 documents
│   ├── dietsmann-monte-carlo/   même organisation, 1 592 documents
│   ├── jb-pastor/               même organisation, 2 664 documents
│   ├── siamp-cedap/             même organisation, 2 713 documents
│   └── groupe-giraudi/          2 318 documents
│       ├── index.csv            valeurs attendues de chaque document (vérité terrain)
│       ├── Interne/             documents de la société elle-même
│       │   ├── Document bancaire/
│       │   └── Document comptable/
│       ├── Fournisseur/
│       │   └── F01 - SARL Jasmin Élevages Monaco/
│       │       ├── Document bancaire/
│       │       ├── Document comptable/
│       │       └── Document logistique/
│       └── Client/
│           └── C01 - Boucherie Horizon/
│               ├── Document commerciaux/
│               ├── Document comptable/
│               └── Document logistique/
└── generateur/
    ├── generer.js               point d'entrée
    ├── lib/                     outils et gabarits communs
    ├── societes/                un dossier par société
    │   └── siamp-cedap/
    │       ├── classeur.json    lignes du classeur, et supplement.json pour les pièces ajoutées depuis la v4
    │       ├── catalogue.js     identités, articles, styles
    │       ├── production.js    lots, matières et stocks
    │       ├── compta.js        banque, paie, TVA, journal, balance
    │       ├── gabarits.js      mises en page propres à la société
    │       └── documents/       un fichier par famille de documents
    └── polices/                 polices libres (licence OFL), utilisées hors ligne
```

| Société | Activité | Nom affiché | Documents | Prévus par la v4 | Ajoutés jusqu’à la v7 |
|---|---|---|---|---|---|
| Groupe Giraudi | viande et épicerie fine | Groupe Giraudi SAM | 2 318 | 1 936 | 382 |
| SIAMP-CEDAP | mécanismes de chasse et robinetterie | SIAMP-CEDAP SAM | 2 713 | 2 184 | 529 |
| J.B. Pastor & Fils | bâtiment : travaux, préfabrication, métallerie | J.B. Pastor & Fils SAM | 2 664 | 1 963 | 701 |
| Besins Healthcare | laboratoire pharmaceutique : gels, capsules, comprimés, solutions | Besins Healthcare SAM | 2 109 | 2 109 | 0 |
| Mercure International of Monaco | négoce : alimentaire, gros, sport et mode | Mercure International of Monaco SAM | 2 148 | 2 148 | 0 |
| Dietsmann Monte-Carlo | services : maintenance et exploitation d’installations industrielles | Dietsmann Monte-Carlo SAM | 1 592 | 1 592 | 0 |

Il y a un document pour chaque ligne du classeur `Prosperify-Preparation-Demo-complet-v7.xlsx`. Les pièces ajoutées (bulletins de paie, frais généraux, livres, ordres de fabrication…) ne figuraient pas dans la v4, mais la v7 les prévoit toutes ; les onglets « Changements » du classeur en donnent la liste.

Dans chaque société, tous les chiffres viennent d'une seule comptabilité : le relevé, le rapprochement, la balance, la TVA, la paie et les comptes annuels concordent au centime. Chez SIAMP-CEDAP, les achats de matières, les ordres de fabrication, les lots et les stocks suivent aussi les ventes. Chez J.B. Pastor & Fils, s'y ajoutent les chantiers : équipes, heures, matériaux posés et réception. Chez Besins Healthcare, les lots, les essais internes et les dates de péremption suivent les ordres de fabrication ; les personnes sont désignées par leur fonction, et les tiers portent les noms du classeur. Chez Mercure International of Monaco, chaque article vendu a d'abord été acheté : le stock suit les bons de réception et de livraison. Chez Dietsmann Monte-Carlo, il n’y a pas de stock : les missions commencées et pas encore facturées sont évaluées à chaque fin de mois.

Les noms de fichiers écrivent les types en toutes lettres (« Bon de commande » au lieu de « BDC »). Dans `index.csv`, `valeurs` ne contient que ce qui se lit sur la page. `hors_document` contient les informations internes (compte comptable, code du tiers, listes recomposées), ainsi que `facture_liee`, `date_paiement` ou `montant_paye` quand la page ne les montre pas : elles ne doivent pas compter comme des erreurs de lecture. `emetteur` est le nom imprimé sur la page ; s'il n'y figure pas, la case est vide. La colonne `nom_classeur` de `index.csv` donne le nom d'origine.

Les mentions obligatoires et leurs sources sont dans [MENTIONS.md](MENTIONS.md).

## Utilisation

```bash
cd minervia/generateur && npm install && npx playwright install chromium
node generer.js --societe siamp-cedap --filtre F003
node generer.js --societe siamp-cedap --tout --part 1/4
node generer.js --societe siamp-cedap --tout --controle
```

Même commande, mêmes documents : le tirage aléatoire est fixé par le nom de chaque pièce.
Sans `--societe`, la commande porte sur `groupe-giraudi`. `--controle` vérifie la mise en page et la présence des mentions, sans rien écrire. `--reparer` ne réécrit que les documents où un IBAN, un numéro ou une date était coupé ou ambigu, et refait l'index. `--part` permet de lancer plusieurs processus à la fois.

## Conventions

- **Noms :** les documents affichent le nom de la société donné par le classeur (`SOCIETE` dans `catalogue.js`).
- **Aucun nom inventé :** un tiers absent du classeur est désigné par sa fonction (« Président du conseil », « Fournisseur d’électricité »), et les rues sont « de Démonstration ».
- **Banques :** les documents affichent les banques du classeur (BNP, CFM, SG, CMB et BPCE), sans logo réel. Capital, RCI et IBAN sont fictifs.
- **Sécurité :** chaque page porte la mention « SPÉCIMEN », et les IBAN ont une clé `00` toujours invalide.
