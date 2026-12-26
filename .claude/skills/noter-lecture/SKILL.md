---
name: noter-lecture
description: Explique comment noter une lecture automatique (OCR, extraction, workflow, chat) des documents du dépôt avec le corrigé index.csv, sans compter de fausses erreurs. À lire absolument avant de lancer un test, de calculer un score, d'analyser des « valeurs fausses » ou des « cases vides », de comparer des valeurs lues à index.csv, ou de répondre à « c'est quoi index.csv ? », « c'est quoi hors_document ? », « pourquoi l'outil se trompe ? ».
---

# Noter une lecture avec le corrigé

`minervia/clients/<société>/index.csv` est **la feuille de réponses** : une ligne par document, avec les valeurs qu'un lecteur doit retrouver. Séparateur `;`, encodage UTF-8 avec BOM.

## Avant le test

1. Fais `git pull`, puis réimporte **les documents et `index.csv` ensemble**. Un ancien corrigé avec de nouveaux documents (ou l'inverse) crée de fausses erreurs.
2. Relie chaque lecture à sa ligne par la colonne `fichier`.
3. Ne montre jamais `index.csv` à l'outil testé.

## Que noter

| Colonnes | Noter la lecture ? |
|---|---|
| `numero`, `date`, `echeance`, `ht`, `tva`, `ttc`, `solde_final`, `iban`, `emetteur`, `rci_emetteur`, `facture_liee`, `date_paiement`, `montant_paye` | Oui, **si la case est remplie** |
| `valeurs` (JSON) | Oui : ces valeurs se lisent sur la page |
| `hors_document` (JSON) | **Non, jamais** : information vraie, mais pas écrite sur la page |
| `fichier`, `dossier`, `tiers`, `typologie`, `nom_classeur`, `support`, `gabarit`, `pages`, `chaine` | Non : classement interne. `typologie` et `tiers` servent à noter le classement et l'attribution, pas la lecture |

**Case vide dans le corrigé = rien à noter.** Ce n'est ni une réussite ni une erreur. Ne la remplis pas avec `hors_document`.

Exemple : une facture ne dit pas toujours quel jour elle a été payée. Cette date est sur le relevé bancaire, donc `date_paiement` est vide et la date se trouve dans `hors_document`. Un outil qui ne la donne pas a bien lu.

`hors_document` et `chaine` servent à tester **autre chose** : le rapprochement entre une facture, sa commande et son paiement.

## Comparer sans se tromper

Mets les deux valeurs au même format avant de comparer :

- **Dates** : le corrigé écrit `2026-03-05` ; la page peut écrire `05/03/26`, `5 mars 2026` ou `05-03-2026`.
- **Montants** : le corrigé écrit `1782.12` ; la page peut écrire `1 782,12`, `1.782,12` ou `1'782,12`. Les factures d'exportateur sont à l'anglaise : `7,359.00`.
- **IBAN et RCI** : ignore les espaces. Les IBAN commencent par `MC00` (deux zéros) : `MCOO` est une erreur de lecture.
- **Noms** : ignore les majuscules et les espaces, mais `SA` au lieu de `SAM` est une erreur.

## Expliquer une erreur

Ouvre toujours le document avant de conclure, puis classe l'erreur :

1. **Lecture** : la valeur est lisible sur la page et l'outil a lu autre chose, ou rien.
2. **Corrigé** : la valeur attendue n'est pas sur la page. Corrige `generer.js` ou le modèle, pas seulement le CSV.
3. **Document** : la page est fausse, coupée ou illisible. Corrige le modèle, puis recrée le document.
4. **Comparaison** : même valeur, écrite autrement.

Donne le score par famille de documents et par support (PDF texte, scan, photo), avec le nombre de valeurs notées. Sépare les cases vides des valeurs fausses.
