# Mapper les 22 processus comptables

**But :** dire, pour chaque étape de chaque processus, quel document on lit, quelle donnée on en tire et qui agit. Le résultat sert à dessiner la démo de lecture de documents pour un cabinet comptable à Monaco.

Claude fait le premier jet, vous relisez et vous corrigez.

## Ce que contient le dossier

```
processus/
├── LISEZMOI.md              ce mode d'emploi
├── consigne-claude.md       le texte à donner à Claude
├── 1-carte/                 la carte complète Prosperify 6.1 (319 processus)
│   ├── 6.1-Prosperify.zip       à décompresser, puis ouvrir dans un navigateur
│   └── processus-couverts.csv   les 319 processus, et ceux qui ont des documents ici
├── 2-fiches/                une fiche par processus : CPT-01.md à CPT-22.md
├── 3-documents/             pour chaque processus, la liste de ses fichiers
└── 4-resultats/             où déposer le travail
    ├── MODELE.md                le tableau à remplir
    └── CPT-18.md                un exemple rempli
```

## Comment faire, processus par processus

1. Ouvrez ce dépôt dans Claude Code.
2. Copiez le texte de [`consigne-claude.md`](consigne-claude.md), et remplacez `CPT-XX` par le code voulu.
3. Claude écrit `4-resultats/CPT-XX.md`.
4. Relisez avec la liste de contrôle ci-dessous, corrigez, puis enregistrez dans Git.
5. Cochez le processus dans le tableau de suivi.

Faites **un processus par conversation** : Claude reste précis et la relecture est courte.

## Ce qu'il faut vérifier

- [ ] Chaque étape de la fiche a sa ligne, avec le même numéro.
- [ ] Les fichiers cités existent. Ouvrez-en au moins deux.
- [ ] Les montants cités sont bien ceux des documents.
- [ ] Une étape de décision ou de visa reste à une personne, jamais à l'outil.
- [ ] Ce qui manque est écrit « manque », pas inventé.

## Ordre conseillé et suivi

Commencez par les six premiers : ils correspondent à la demande du cabinet (collecte, lecture, rapprochement, relances, export).

| Fait | Ordre | Processus | Documents |
|---|---|---|---|
| [ ] | 1 | [CPT-12](2-fiches/CPT-12.md) Collecter les relevés bancaires multi-comptes | 234 |
| [ ] | 2 | [CPT-10](2-fiches/CPT-10.md) Contrôler les factures fournisseurs | 1 201 |
| [ ] | 3 | [CPT-01](2-fiches/CPT-01.md) Préparer la saisie comptable | 915 |
| [ ] | 4 | [CPT-02](2-fiches/CPT-02.md) Préparer les rapprochements bancaires | 945 |
| [ ] | 5 | [CPT-08](2-fiches/CPT-08.md) Suivre les encaissements et relancer | 247 |
| [ ] | 6 | [CPT-13](2-fiches/CPT-13.md) Exporter les écritures comptables validées | 36 |
| [ ] | 7 | [CPT-03](2-fiches/CPT-03.md) Contrôler la balance générale | 36 |
| [ ] | 8 | [CPT-04](2-fiches/CPT-04.md) Préparer la clôture annuelle | 18 |
| [ ] | 9 | [CPT-05](2-fiches/CPT-05.md) Préparer les déclarations de TVA | 101 |
| [ ] | 10 | [CPT-06](2-fiches/CPT-06.md) Préparer les autres déclarations fiscales | 6 |
| [ ] | 11 | [CPT-07](2-fiches/CPT-07.md) Préparer la facturation clients | 770 |
| [ ] | 12 | [CPT-09](2-fiches/CPT-09.md) Contrôler les notes de frais | 36 |
| [ ] | 13 | [CPT-11](2-fiches/CPT-11.md) Suivre les immobilisations | 37 |
| [ ] | 14 | [CPT-14](2-fiches/CPT-14.md) Suivre les points d'attention de pré-comptabilité | 36 |
| [ ] | 15 | [CPT-15](2-fiches/CPT-15.md) Suivre les avoirs fournisseurs jusqu’au règlement | 68 |
| [ ] | 16 | [CPT-16](2-fiches/CPT-16.md) Vérifier l’intégration des écritures après export | 36 |
| [ ] | 17 | [CPT-17](2-fiches/CPT-17.md) Préparer les factures non parvenues | 104 |
| [x] | 18 | [CPT-18](2-fiches/CPT-18.md) Instruire les avoirs clients | 17 |
| [ ] | 19 | [CPT-19](2-fiches/CPT-19.md) Traiter les rejets et refus de factures électroniques | 15 |
| [ ] | 20 | [CPT-20](2-fiches/CPT-20.md) Rapprocher les données de transactions transmises | 36 |
| [ ] | 21 | [CPT-21](2-fiches/CPT-21.md) Gérer les abonnements et la facturation à l’usage | 343 |
| [ ] | 22 | [CPT-22](2-fiches/CPT-22.md) Rattacher les produits et charges à la bonne période | 13 |

« Documents » : nombre de fichiers liés, dans les trois entreprises. Un même fichier peut servir à plusieurs processus.

## Les documents

Trois entreprises **fictives**, 7 695 fichiers, dans [`minervia/clients/`](../minervia/README.md) : `groupe-giraudi` (alimentaire), `siamp-cedap` (équipement sanitaire), `jb-pastor` (bâtiment).

- Dans chaque dossier, `index.csv` donne les bonnes réponses : numéro, date, montants. Les informations absentes de la page (souvent la facture liée ou le paiement) sont dans `hors_document` : ne les comptez pas comme des erreurs de lecture. Il sert à vérifier une lecture, pas à la remplacer.
- La colonne `chaine` relie les pièces d'une même affaire. Exemple : `C003` réunit le devis, la commande, la livraison, la facture et l'avoir. `C` = client, `F` = fournisseur. Le même code existe dans chaque entreprise : filtrez toujours aussi par entreprise.
- Une fiche ne liste que les documents rattachés directement au processus. Les autres pièces de l'affaire se trouvent avec `chaine`.

## Mots utilisés dans les fiches

| Mode | Sens |
|---|---|
| automatique | l'outil le fait seul |
| règle | l'outil applique une règle fixée d'avance |
| calcul | un calcul exact, jamais une estimation |
| humain | une personne agit ou décide |
| à préciser | la carte ne le dit pas : à proposer dans le résultat |

## Points d'attention

- **CPT-19 à CPT-22** n'ont que six étapes dans la carte : ils sont moins détaillés que les autres.
- **CPT-19 et CPT-20** suivent les règles françaises de facturation électronique. Leur utilité à Monaco est à confirmer.
- **CPT-06, CPT-18, CPT-19, CPT-22 et CPT-04** ont moins de 20 documents : peu de cas pour tester.
