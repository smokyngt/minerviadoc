# CPT-17 · Préparer les factures non parvenues

| | |
|---|---|
| Déclencheur | Arrêté de période |
| Résultat attendu | État des factures non parvenues |
| Qui agit | Responsable clôture |
| Qui décide | Responsable clôture |
| Outils cités | ERP comptable et pièces justificatives |

**En bref :** Recenser les réceptions non facturées → Déduire les factures déjà enregistrées → Estimer les montants restant à rattacher → Faire statuer le responsable habilité → État des factures non parvenues

## Règle à respecter

Rattachement justifié ? En cas de réponse négative, faire confirmer la réception par le métier.

**Si une pièce change en cours de route :** En cas d’écart, consigner le motif et la preuve attendue. Si le dossier est corrigé, revenir au contrôle concerné et renouveler le visa. Un refus définitif clôt le dossier.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Vérifier identité, périmètre et droits de lecture | Gestionnaire métier | à préciser |  |
| 02 | Recenser les réceptions non facturées | Gestionnaire métier | à préciser |  |
| 03 | Déduire les factures déjà enregistrées | Gestionnaire métier | à préciser |  |
| 04 | Estimer les montants restant à rattacher | Gestionnaire métier | à préciser |  |
| 05 | Figer les pièces et numéroter la version | Gestionnaire métier | à préciser |  |
| 06 | Tracer le refus sans ouvrir le dossier | Gestionnaire métier | à préciser |  |
| 07 | Vérifier mandat et délégation à la date du visa | Responsable clôture | à préciser |  |
| 08 | Examiner les preuves et les écarts signalés | Responsable clôture | à préciser |  |
| 09 | Statuer sur la version présentée | Responsable clôture | à préciser |  |
| 10 | Lier la décision au dossier et à sa version | Responsable clôture | à préciser |  |
| 11 | Réaffecter à une personne habilitée | Responsable clôture | à préciser |  |
| 12 | Faire confirmer la réception par le métier | Responsable clôture | à préciser |  |
| 13 | Motiver le refus et désigner le responsable du retour | Responsable clôture | à préciser |  |
| 14 | Revérifier droits et version approuvée | Prosperify / remise contrôlée | automatique |  |
| 15 | Rechercher une remise de la même version | Prosperify / remise contrôlée | automatique |  |
| 16 | Remettre le résultat au destinataire autorisé | Prosperify / remise contrôlée | automatique |  |
| 17 | Journaliser la version, la date et la preuve | Prosperify / remise contrôlée | automatique |  |
| 18 | Suspendre la remise et invalider le visa | Prosperify / remise contrôlée | automatique |  |
| 19 | Consulter le retour cible sans renvoyer | Prosperify / remise contrôlée | automatique |  |
| 20 | Interroger la cible avant toute nouvelle tentative | Prosperify / remise contrôlée | automatique |  |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès permis ? | Oui : 02 Recenser les réceptions non facturées ; Non : 06 Tracer le refus sans ouvrir le dossier |
| Mandat valide ? | Oui : 08 Examiner les preuves et les écarts signalés ; Non : 11 Réaffecter à une personne habilitée |
| Rattachement justifié ? | Oui : 09 Statuer sur la version présentée ; Non : 12 Faire confirmer la réception par le métier |
| Visa accordé ? | Oui : 10 Lier la décision au dossier et à sa version ; Non : 13 Motiver le refus et désigner le responsable du retour |
| Visa à jour ? | Oui : 15 Rechercher une remise de la même version ; Non : 18 Suspendre la remise et invalider le visa |
| Envoi inédit ? | Oui : 16 Remettre le résultat au destinataire autorisé ; Non : 19 Consulter le retour cible sans renvoyer |
| Preuve reçue ? | Oui : 17 Journaliser la version, la date et la preuve ; Non : 20 Interroger la cible avant toute nouvelle tentative |

**Fins possibles :** Déjà traité, Refus, Refus motivé, Remis, Visa attendu, À rapprocher, À revoir, Écart tracé.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | SC-06 Enregistrer une réception de marchandises | Livraisons reçues sans facture |
| envoie à | CPT-04 Préparer la clôture annuelle | Liste des factures non reçues |
| envoie à | CPT-22 Rattacher les produits et charges à la bonne période | Contrat, prestations et échéances |

## Documents disponibles dans le dépôt

104 fichiers, tous listés dans [`3-documents/CPT-17.csv`](../3-documents/CPT-17.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Facture d’énergie | 13 | 13 | 13 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture d’énergie.pdf>) |
| Interne | État des factures non parvenues | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-État des factures non parvenues.pdf>) |
| Interne | Facture de location d’engins | 0 | 0 | 13 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture de location d’engins.pdf>) |
| Interne | Facture d’honoraires | 0 | 5 | 5 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture d’honoraires T4-2025.pdf>) |
| Interne | Lettre de mission | 2 | 2 | 2 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document juridique/2026-Lettre de mission des commissaires aux comptes.pdf>) |
