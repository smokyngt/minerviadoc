# CPT-15 · Suivre les avoirs fournisseurs jusqu’au règlement

| | |
|---|---|
| Déclencheur | Avoir demandé |
| Résultat attendu | État des avoirs ouverts et relance du solde |
| Qui agit | Comptabilité fournisseurs |
| Qui décide | Comptabilité fournisseurs |
| Outils cités | ERP, GED et messagerie |

**En bref :** Charger les litiges de CPT-10 → Collecter les avoirs par fournisseur → Calculer le solde après chaque imputation → Approuver le montant de la relance → Préparer la relance du solde non couvert

## Règle à respecter

Afficher 500 € en attente. Un second dépôt du même avoir ne réduit pas le solde.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Vérifier les droits sur le dossier | Préparation et contrôles | à préciser |  |
| 02 | Charger les litiges de CPT-10 | Préparation et contrôles | à préciser |  |
| 03 | Lire la facture et le montant réclamé | Préparation et contrôles | à préciser |  |
| 04 | Collecter les avoirs par fournisseur | Préparation et contrôles | à préciser |  |
| 05 | Éliminer les dépôts en double | Préparation et contrôles | à préciser |  |
| 06 | Rapprocher les avoirs des lignes contestées | Préparation et contrôles | à préciser |  |
| 07 | Calculer le solde après chaque imputation | Préparation et contrôles | à préciser |  |
| 08 | Tracer le refus sans ouvrir les pièces | Préparation et contrôles | à préciser |  |
| 09 | Clore si soldé, sinon signaler le trop-perçu | Préparation et contrôles | à préciser |  |
| 10 | Figer le dossier et numéroter sa version | Comptabilité fournisseurs | à préciser |  |
| 11 | Vérifier le mandat et sa date de validité | Comptabilité fournisseurs | à préciser |  |
| 12 | Vérifier les imputations déjà réalisées | Comptabilité fournisseurs | à préciser |  |
| 13 | Approuver le montant de la relance | Comptabilité fournisseurs | à préciser |  |
| 14 | Associer le visa et sa date à la version | Comptabilité fournisseurs | à préciser |  |
| 15 | Réaffecter à un valideur habilité | Comptabilité fournisseurs | à préciser |  |
| 16 | Motiver le retour et affecter la correction | Comptabilité fournisseurs | à préciser |  |
| 17 | Recontrôler les accès et la version visée | Remise et traçabilité | à préciser |  |
| 18 | Chercher une remise du même objet et de la même version | Remise et traçabilité | à préciser |  |
| 19 | Préparer la relance du solde non couvert | Remise et traçabilité | à préciser |  |
| 20 | Vérifier la preuve de remise ou d’enregistrement | Remise et traçabilité | à préciser |  |
| 21 | Journaliser le résultat et la version remise | Remise et traçabilité | à préciser |  |
| 22 | Suspendre la remise et invalider le visa | Remise et traçabilité | à préciser |  |
| 23 | Vérifier la remise précédente sans réémettre | Remise et traçabilité | à préciser |  |
| 24 | Interroger la cible avant toute nouvelle tentative | Remise et traçabilité | à préciser |  |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès permis ? | Oui : 02 Charger les litiges de CPT-10 ; Non : 08 Tracer le refus sans ouvrir les pièces |
| Solde positif ? | Oui : 10 Figer le dossier et numéroter sa version ; Non : 09 Clore si soldé, sinon signaler le trop-perçu |
| Mandat valide ? | Oui : 12 Vérifier les imputations déjà réalisées ; Non : 15 Réaffecter à un valideur habilité |
| Visa obtenu ? | Oui : 14 Associer le visa et sa date à la version ; Non : 16 Motiver le retour et affecter la correction |
| Toujours valide ? | Oui : 18 Chercher une remise du même objet et de la même version ; Non : 22 Suspendre la remise et invalider le visa |
| Envoi inédit ? | Oui : 19 Préparer la relance du solde non couvert ; Non : 23 Vérifier la remise précédente sans réémettre |
| Preuve reçue ? | Oui : 21 Journaliser le résultat et la version remise ; Non : 24 Interroger la cible avant toute nouvelle tentative |

**Fins possibles :** Refus, Relance prête, Revue requise, Sans relance, Suivi existant, Visa attendu, À rapprocher, À réviser.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-10 Contrôler les factures fournisseurs | Écart de facture et avoir à réclamer |
| reçoit de | ACH-08 Contrôler les remises de fin d’année | Remise à recevoir |
| envoie à | ACH-06 Évaluer la performance fournisseur | Motif et durée du litige |
| envoie à | CPT-01 Préparer la saisie comptable | Avoir fournisseur validé |
| envoie à | FIN-10 Préparer une campagne de paiements | Avoir à déduire du paiement |

## Documents disponibles dans le dépôt

68 fichiers, tous listés dans [`3-documents/CPT-15.csv`](../3-documents/CPT-15.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | État des avoirs fournisseurs ouverts | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-État des avoirs fournisseurs ouverts.pdf>) |
| Fournisseur | Avoir fournisseur | 5 | 6 | 5 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/03-2026-Avoir fournisseur F021-SARL Térébinthe Bétons Monaco.pdf>) |
| Fournisseur | Demande d’avoir | 5 | 6 | 5 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/03-2026-Demande d’avoir F021-SARL Térébinthe Bétons Monaco.pdf>) |
