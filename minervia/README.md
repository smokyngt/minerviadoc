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
    ├── lib/                     catalogue, règles de gestion, gabarits
    └── polices/                 polices libres (licence OFL), utilisées hors ligne
```

Les dossiers et les noms de fichiers reprennent ceux du classeur `Prosperify-Preparation-Demo-complet-v4.xlsx`.

## Utilisation

```bash
cd minervia/generateur && npm install && npx playwright install chromium
node generer.js --echantillon
node generer.js --filtre F003
node generer.js --tout --part 1/4
node generer.js --tout --controle
```

Même commande, mêmes documents : le tirage aléatoire est fixé par le nom de chaque pièce.
`--controle` vérifie la mise en page sans rien écrire. `--part` permet de lancer plusieurs processus à la fois.

## Conventions

- **Noms :** le dossier garde son nom de travail, mais les documents affichent « Groupe Girandole » (`SOCIETE` dans `lib/catalogue.js`).
- **Banques :** les initiales BNP, CFM, SG, CMB et BPCE des noms de fichiers désignent des banques inventées.
- **Sécurité :** chaque page porte la mention « SPÉCIMEN », et les IBAN ont une clé `00` toujours invalide.
