# CPT-18 · Instruire les avoirs clients

| | |
|---|---|
| Déclencheur | Retour ou remise confirmé |
| Résultat attendu | Avoir autorisé à imputer au compte client |
| Qui agit | Responsable facturation |
| Qui décide | Responsable facturation |
| Outils cités | ERP comptable et pièces justificatives |

**En bref :** Rapprocher la demande de la facture → Déduire les avoirs déjà émis → Recalculer les lignes concernées → Faire statuer le responsable habilité → Avoir autorisé à imputer au compte client

## Règle à respecter

Montant disponible ? En cas de réponse négative, bloquer le dépassement et revoir les imputations.

**Si une pièce change en cours de route :** En cas d’écart, consigner le motif et la preuve attendue. Si le dossier est corrigé, revenir au contrôle concerné et renouveler le visa. Un refus définitif clôt le dossier.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Vérifier identité, périmètre et droits de lecture | Gestionnaire métier | à préciser |  |
| 02 | Rapprocher la demande de la facture | Gestionnaire métier | à préciser |  |
| 03 | Déduire les avoirs déjà émis | Gestionnaire métier | à préciser |  |
| 04 | Recalculer les lignes concernées | Gestionnaire métier | à préciser |  |
| 05 | Figer les pièces et numéroter la version | Gestionnaire métier | à préciser |  |
| 06 | Tracer le refus sans ouvrir le dossier | Gestionnaire métier | à préciser |  |
| 07 | Vérifier mandat et délégation à la date du visa | Responsable facturation | à préciser |  |
| 08 | Examiner les preuves et les écarts signalés | Responsable facturation | à préciser |  |
| 09 | Statuer sur la version présentée | Responsable facturation | à préciser |  |
| 10 | Lier la décision au dossier et à sa version | Responsable facturation | à préciser |  |
| 11 | Réaffecter à une personne habilitée | Responsable facturation | à préciser |  |
| 12 | Bloquer le dépassement et revoir les imputations | Responsable facturation | à préciser |  |
| 13 | Motiver le refus et désigner le responsable du retour | Responsable facturation | à préciser |  |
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
| Accès permis ? | Oui : 02 Rapprocher la demande de la facture ; Non : 06 Tracer le refus sans ouvrir le dossier |
| Mandat valide ? | Oui : 08 Examiner les preuves et les écarts signalés ; Non : 11 Réaffecter à une personne habilitée |
| Montant disponible ? | Oui : 09 Statuer sur la version présentée ; Non : 12 Bloquer le dépassement et revoir les imputations |
| Visa accordé ? | Oui : 10 Lier la décision au dossier et à sa version ; Non : 13 Motiver le refus et désigner le responsable du retour |
| Visa à jour ? | Oui : 15 Rechercher une remise de la même version ; Non : 18 Suspendre la remise et invalider le visa |
| Envoi inédit ? | Oui : 16 Remettre le résultat au destinataire autorisé ; Non : 19 Consulter le retour cible sans renvoyer |
| Preuve reçue ? | Oui : 17 Journaliser la version, la date et la preuve ; Non : 20 Interroger la cible avant toute nouvelle tentative |

**Fins possibles :** Déjà traité, Refus, Refus motivé, Remis, Visa attendu, À rapprocher, À revoir, Écart tracé.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-07 Préparer la facturation clients | Facture liée au retour ou à la remise |
| reçoit de | SC-10 Traiter les retours de marchandises | Avoir demandé après acceptation du retour |
| reçoit de | CPT-19 Traiter les rejets et refus de factures électroniques | Motif qualifié, correction et issue liée à l’original |
| envoie à | CPT-08 Suivre les encaissements et relancer | Avoir client autorisé |

## Documents disponibles dans le dépôt

17 fichiers, tous listés dans [`3-documents/CPT-18.csv`](../3-documents/CPT-18.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Client | Avoir client | 6 | 5 | 6 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C03 - Hôtel Eaurive/Document comptable/01-2026-Avoir client C003-Hôtel Eaurive.pdf>) |
