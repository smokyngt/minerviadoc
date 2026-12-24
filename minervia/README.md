# Minervia : documents de démonstration

Documents comptables **fictifs** générés pour la démo. Tout est inventé : sociétés, banques, personnes et montants.

## Arborescence

```
minervia/
├── clients/
│   └── groupe-giraudi/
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
    ├── donnees/                 liste des documents du classeur, échantillon retenu
    ├── lib/                     catalogue, comptabilité, gabarits
    │   └── documents/           un fichier par famille de documents
    └── polices/                 polices libres (licence OFL), utilisées hors ligne
```

Le dossier Groupe Giraudi est **complet : 2 318 documents**, un pour chaque ligne du classeur v5. La v4 en prévoyait 1 936 ; l'audit de complétude en a ajouté 382 (bulletins de paie, factures de frais généraux, livres, pièces de la société, atelier). L'onglet « Changements v5 » du classeur donne la liste.

Tous les chiffres viennent d'une seule comptabilité (`generateur/lib/compta.js`) : le relevé, le rapprochement, la balance, la TVA, la paie et les comptes annuels concordent au centime.

Les documents sont ceux du classeur `Prosperify-Preparation-Demo-complet-v5.xlsx`. Les noms de fichiers écrivent les types en toutes lettres (« Bon de commande » au lieu de « BDC »). La colonne `nom_classeur` de `index.csv` donne le nom d'origine.

Les mentions obligatoires et leurs sources sont dans [MENTIONS.md](MENTIONS.md).

## Utilisation

```bash
cd minervia/generateur && npm install && npx playwright install chromium
node generer.js --echantillon
node generer.js --filtre F003
node generer.js --tout --part 1/4
node generer.js --tout --controle
```

Même commande, mêmes documents : le tirage aléatoire est fixé par le nom de chaque pièce.
`--controle` vérifie la mise en page et la présence des mentions, sans rien écrire. `--part` permet de lancer plusieurs processus à la fois.

## Conventions

- **Noms :** le dossier garde son nom de travail, mais les documents affichent « Groupe Girandole » (`SOCIETE` dans `lib/catalogue.js`).
- **Banques :** les initiales BNP, CFM, SG, CMB et BPCE des noms de fichiers désignent des banques inventées.
- **Sécurité :** chaque page porte la mention « SPÉCIMEN », et les IBAN ont une clé `00` toujours invalide.
