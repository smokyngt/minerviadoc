# CPT-16 · Vérifier l’intégration des écritures après export

| | |
|---|---|
| Déclencheur | Lot CPT-13 remis |
| Résultat attendu | Compte rendu rapproché et rejets à corriger |
| Qui agit | Responsable comptable et SI |
| Qui décide | Responsable comptable et SI |
| Outils cités | ERP et journal d’import |

**En bref :** Charger le manifeste du lot CPT-13 → Rapprocher le numéro du lot et l’entité → Isoler les rejets corrigibles sans les réémettre → Autoriser uniquement les lignes corrigées → Remettre les seuls rejets à CPT-01 si nécessaire

## Règle à respecter

Ne reprendre que les trois rejets, jamais les 97 écritures intégrées. Conserver le lien entre les deux lots.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Vérifier les droits sur le dossier | Préparation et contrôles | à préciser |  |
| 02 | Charger le manifeste du lot CPT-13 | Préparation et contrôles | à préciser |  |
| 03 | Lire le compte rendu de l’ERP | Préparation et contrôles | à préciser |  |
| 04 | Rapprocher le numéro du lot et l’entité | Préparation et contrôles | à préciser |  |
| 05 | Comparer les volumes et les totaux | Préparation et contrôles | à préciser |  |
| 06 | Distinguer lignes acceptées, rejetées et inconnues | Préparation et contrôles | à préciser |  |
| 07 | Isoler les rejets corrigibles sans les réémettre | Préparation et contrôles | à préciser |  |
| 08 | Tracer le refus sans ouvrir les pièces | Préparation et contrôles | à préciser |  |
| 09 | Suspendre la reprise et réclamer le retour ERP | Préparation et contrôles | à préciser |  |
| 10 | Figer le dossier et numéroter sa version | Responsable comptable et SI | à préciser |  |
| 11 | Vérifier le mandat et sa date de validité | Responsable comptable et SI | à préciser |  |
| 12 | Vérifier le motif de chaque rejet | Responsable comptable et SI | à préciser |  |
| 13 | Autoriser uniquement les lignes corrigées | Responsable comptable et SI | à préciser |  |
| 14 | Associer le visa et sa date à la version | Responsable comptable et SI | à préciser |  |
| 15 | Réaffecter à un valideur habilité | Responsable comptable et SI | à préciser |  |
| 16 | Motiver le retour et affecter la correction | Responsable comptable et SI | à préciser |  |
| 17 | Recontrôler les accès et la version visée | Remise et traçabilité | à préciser |  |
| 18 | Chercher une remise du même objet et de la même version | Remise et traçabilité | à préciser |  |
| 19 | Remettre les seuls rejets à CPT-01 si nécessaire | Remise et traçabilité | à préciser |  |
| 20 | Vérifier la preuve de remise ou d’enregistrement | Remise et traçabilité | à préciser |  |
| 21 | Journaliser le résultat et la version remise | Remise et traçabilité | à préciser |  |
| 22 | Suspendre la remise et invalider le visa | Remise et traçabilité | à préciser |  |
| 23 | Vérifier la remise précédente sans réémettre | Remise et traçabilité | à préciser |  |
| 24 | Interroger la cible avant toute nouvelle tentative | Remise et traçabilité | à préciser |  |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès permis ? | Oui : 02 Charger le manifeste du lot CPT-13 ; Non : 08 Tracer le refus sans ouvrir les pièces |
| Tout le lot expliqué ? | Oui : 10 Figer le dossier et numéroter sa version ; Non : 09 Suspendre la reprise et réclamer le retour ERP |
| Mandat valide ? | Oui : 12 Vérifier le motif de chaque rejet ; Non : 15 Réaffecter à un valideur habilité |
| Visa obtenu ? | Oui : 14 Associer le visa et sa date à la version ; Non : 16 Motiver le retour et affecter la correction |
| Toujours valide ? | Oui : 18 Chercher une remise du même objet et de la même version ; Non : 22 Suspendre la remise et invalider le visa |
| Envoi inédit ? | Oui : 19 Remettre les seuls rejets à CPT-01 si nécessaire ; Non : 23 Vérifier la remise précédente sans réémettre |
| Preuve reçue ? | Oui : 21 Journaliser le résultat et la version remise ; Non : 24 Interroger la cible avant toute nouvelle tentative |

**Fins possibles :** Lot réconcilié, Refus, Revue requise, Suivi existant, Visa attendu, À rapprocher, À réviser, À traiter.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-13 Exporter les écritures comptables validées | Fichier d’écritures et liste de contrôle |
| envoie à | CPT-01 Préparer la saisie comptable | Écritures rejetées à corriger |
| envoie à | CPT-03 Contrôler la balance générale | Écritures importées en comptabilité |

## Documents disponibles dans le dépôt

36 fichiers, tous listés dans [`3-documents/CPT-16.csv`](../3-documents/CPT-16.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Compte rendu d’intégration des écritures | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Compte rendu d’intégration des écritures.pdf>) |
