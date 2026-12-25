# CPT-05 · Préparer les déclarations de TVA

| | |
|---|---|
| Déclencheur | Échéance TVA |
| Résultat attendu | Calculs justifiés et projet de déclaration |
| Qui agit | Comptable fiscaliste, Responsable fiscal |
| Qui décide | Responsable fiscal |
| Outils cités | Sage 100 / Pennylane / Odoo |

**En bref :** Délimiter la période → Réunir achats et ventes → Rapprocher bases et TVA → Justifier les régularisations → Présenter le projet de déclaration

## Règle à respecter

Confirmer la juridiction, le régime, l’exigibilité et la version du formulaire. Aucun taux ni droit à déduction n’est présumé. Le dépôt reste distinct.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Sélectionner l’entité et l’immatriculation | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Délimiter la période à déclarer | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 03 | Identifier le régime applicable | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 04 | Lire les règles d’exigibilité | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 05 | Vérifier la version du formulaire | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 06 | Conserver la version des règles | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 07 | Signaler le paramètre absent ou périmé | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Importer les écritures de vente | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Lire les achats et les avoirs | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Lire les encaissements et décaissements utiles | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 11 | Récupérer la dernière déclaration validée | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 12 | Repérer les références en double | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 13 | Vérifier la présence des pièces requises | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 14 | Relier chaque ligne à sa source | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 15 | Lister les pièces et doublons à revoir | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Déterminer la date d’exigibilité par ligne | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 17 | Séparer les opérations hors période | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 18 | Qualifier la nature de chaque opération | Prosperify Tasks | règle | Traiter les cas particuliers selon les règles validées de la juridiction. Soumettre toute qualification incertaine au fiscaliste. Décomposition cible à confirmer avec le métier. |
| 19 | Isoler les cas d’autoliquidation à examiner | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 20 | Identifier la part déductible documentée | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 21 | Ventiler les bases par taux et rubrique | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 22 | Isoler les lignes sans règle fiable | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 23 | Recalculer la TVA collectée | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 24 | Calculer la TVA déductible admise | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 25 | Appliquer les régularisations justifiées | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 26 | Intégrer le crédit antérieur confirmé | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 27 | Calculer le solde de la déclaration | Prosperify Tasks | calcul | Conserver les montants avant et après arrondi ainsi que les reports retenus. Décomposition cible à confirmer avec le métier. |
| 28 | Rapprocher chaque rubrique des comptes de TVA | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 29 | Produire le projet de déclaration | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 30 | Quantifier les différences par compte | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 31 | Contrôler le périmètre et les dates | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 32 | Vérifier les exceptions fiscales | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Revoir les justificatifs de déduction | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Contrôler le crédit reporté | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Rapprocher le projet des feuilles de calcul | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Viser le projet chiffré | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Décrire les changements demandés | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Identifier l’origine de l’exception | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Demander les pièces ou corrections utiles | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Documenter le traitement retenu | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Faire régulariser les données en amont | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Demander un nouveau calcul intégral | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Maintenir le point en suspens | Comptable fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Relire les choix fiscaux sensibles | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Examiner le solde à payer ou à reporter | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Valider la version à transmettre | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Motiver le retour au fiscaliste | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Figer la version approuvée | Prosperify • Dossier fiscal | automatique | Décomposition cible à confirmer avec le métier. |
| 49 | Associer les bases et les preuves | Prosperify • Dossier fiscal | automatique | Décomposition cible à confirmer avec le métier. |
| 50 | Horodater le visa du responsable | Prosperify • Dossier fiscal | automatique | Décomposition cible à confirmer avec le métier. |
| 51 | Classer le dossier de déclaration | Prosperify • Dossier fiscal | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Cadre validé ? | Oui : 06 Conserver la version des règles ; Non : 07 Signaler le paramètre absent ou périmé |
| Sources fiables ? | Oui : 14 Relier chaque ligne à sa source ; Non : 15 Lister les pièces et doublons à revoir |
| Réponse suffisante ? | Oui : 40 Documenter le traitement retenu ; Non : 43 Maintenir le point en suspens |
| Traitement établi ? | Oui : 21 Ventiler les bases par taux et rubrique ; Non : 22 Isoler les lignes sans règle fiable |
| Écarts expliqués ? | Oui : 29 Produire le projet de déclaration ; Non : 30 Quantifier les différences par compte |
| Revue concluante ? | Oui : 36 Viser le projet chiffré ; Non : 37 Décrire les changements demandés |
| Projet approuvé ? | Oui : 46 Valider la version à transmettre ; Non : 47 Motiver le retour au fiscaliste |

**Fins possibles :** Cadrage requis, Projet bloqué, Projet validé.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-03 Contrôler la balance générale | Soldes des comptes de TVA |
| envoie à | CPT-04 Préparer la clôture annuelle | TVA déclarée et écarts éventuels |
| envoie à | CPT-20 Rapprocher les données de transactions transmises | Opérations du périmètre retenu et accusés |
| envoie à | FIN-11 Rapprocher les retours de paiement | Accusé, échéance et règlement rapproché |

## Documents disponibles dans le dépôt

101 fichiers, tous listés dans [`3-documents/CPT-05.csv`](../3-documents/CPT-05.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Accusé de dépôt TVA | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document fiscal/01-2026-Accusé de dépôt TVA.pdf>) |
| Interne | Déclaration de TVA | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document fiscal/01-2026-Déclaration de TVA.pdf>) |
| Client | Attestation de taux réduit de TVA | 0 | 0 | 24 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C02 - Résidence Pinède/Document fiscal/01-2026-Attestation de taux réduit de TVA C002-Résidence Pinède.pdf>) |
| Interne | Déclaration de TVA de l’exercice précédent | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document fiscal/12-2025-Déclaration de TVA.pdf>) |
| Interne | Option pour la TVA d’après les débits | 1 | 0 | 0 | [ouvrir](<../../minervia/clients/groupe-giraudi/Interne/Document fiscal/2026-Option pour la TVA d’après les débits.pdf>) |
| Interne | Registre des travaux à façon | 1 | 0 | 0 | [ouvrir](<../../minervia/clients/groupe-giraudi/Interne/Document fiscal/2026-Registre des travaux à façon.pdf>) |
