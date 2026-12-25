# CPT-07 · Préparer la facturation clients

| | |
|---|---|
| Déclencheur | Demande reçue |
| Résultat attendu | Projets de factures et contrôles |
| Qui agit | Administration des ventes, Valideur de facturation |
| Qui décide | Valideur de facturation |
| Outils cités | Evoliz / Odoo / Pennylane |

**En bref :** Vérifier le jalon → Lire les conditions signées → Calculer montants et taxes → Valider le projet → Remettre la facture à émettre

## Règle à respecter

Confirmer les faits générateurs, les mentions par juridiction et les délégations. Seul un projet visé peut être remis au circuit d’émission.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Identifier l’entité émettrice | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Récupérer la fiche du client | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 03 | Vérifier le compte facturé | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 04 | Charger les conditions contractuelles | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Retrouver la preuve de livraison ou de service | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 06 | Déterminer le jalon facturable | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 07 | Décrire l’ambiguïté sur le tiers | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Conserver la demande en attente | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Lire la commande ou le contrat | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Récupérer les factures et avoirs antérieurs | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 11 | Calculer la part déjà facturée | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 12 | Rechercher un doublon de référence et de période | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 13 | Calculer les quantités restant à facturer | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 14 | Vérifier l’unité et la devise | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 15 | Sélectionner le tarif applicable | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 16 | Relier les documents concurrents | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 17 | Calculer le montant brut par ligne | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 18 | Appliquer les remises prévues | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 19 | Déduire les acomptes imputables | Prosperify Tasks | calcul | Rattacher chaque acompte à son justificatif et éviter toute déduction déjà utilisée. Décomposition cible à confirmer avec le métier. |
| 20 | Identifier le traitement de TVA validé | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 21 | Calculer les montants de taxe | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 22 | Calculer le net à payer | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 23 | Rapprocher le total du contrat | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 24 | Transmettre la question fiscale | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 25 | Reporter les références du client | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 26 | Renseigner les coordonnées de facturation | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 27 | Calculer la date d’échéance | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 28 | Contrôler les mentions attendues | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 29 | Vérifier les écarts de prix et de quantité | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 30 | Générer le projet de facture | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 31 | Associer les preuves commerciales | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 32 | Recenser les champs et montants à corriger | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 33 | Examiner l’écart avec le dossier commercial | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Demander une correction à la source | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Vérifier le client et sa commande | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Confirmer le jalon facturable | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Documenter la facture déjà émise | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Préciser le complément attendu | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Suspendre la demande | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Vérifier les lignes avec le contrat | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Comparer les quantités aux livraisons | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Contrôler les acomptes et l’échéance | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Identifier le valideur habilité | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Soumettre la version contrôlée | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Détailler les rectifications | Administration des ventes | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Vérifier la délégation applicable | Valideur de facturation | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Examiner le projet et les justificatifs | Valideur de facturation | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Approuver la facture avant émission | Valideur de facturation | humain | Décomposition cible à confirmer avec le métier. |
| 49 | Réorienter la demande | Valideur de facturation | humain | Décomposition cible à confirmer avec le métier. |
| 50 | Motiver le refus | Valideur de facturation | humain | Décomposition cible à confirmer avec le métier. |
| 51 | Tracer le visa et la version | Prosperify • Suivi des projets | automatique | Décomposition cible à confirmer avec le métier. |
| 52 | Vérifier que le projet est inchangé | Prosperify • Suivi des projets | règle | Décomposition cible à confirmer avec le métier. |
| 53 | Verrouiller le projet approuvé | Prosperify • Suivi des projets | automatique | Décomposition cible à confirmer avec le métier. |
| 54 | Remettre le projet au circuit d’émission | Prosperify • Suivi des projets | automatique | La numérotation définitive, la transmission au client et la comptabilisation restent dans le circuit aval. Décomposition cible à confirmer avec le métier. |
| 55 | Invalider le visa précédent | Prosperify • Suivi des projets | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Client reconnu ? | Oui : 04 Charger les conditions contractuelles ; Non : 07 Décrire l’ambiguïté sur le tiers |
| Jalon atteint ? | Oui : 09 Lire la commande ou le contrat ; Non : 08 Conserver la demande en attente |
| Doublon suspect ? | Oui : 16 Relier les documents concurrents ; Non : 13 Calculer les quantités restant à facturer |
| Demande en double ? | Oui : 37 Documenter la facture déjà émise ; Non : 34 Demander une correction à la source |
| Donnée corrigée ? | Oui : 35 Vérifier le client et sa commande ; Non : 38 Préciser le complément attendu |
| Jalon confirmé ? | Oui : 09 Lire la commande ou le contrat ; Non : 39 Suspendre la demande |
| Règle connue ? | Oui : 21 Calculer les montants de taxe ; Non : 24 Transmettre la question fiscale |
| Projet conforme ? | Oui : 30 Générer le projet de facture ; Non : 32 Recenser les champs et montants à corriger |
| Projet exact ? | Oui : 43 Identifier le valideur habilité ; Non : 45 Détailler les rectifications |
| Visa autorisé ? | Oui : 47 Examiner le projet et les justificatifs ; Non : 49 Réorienter la demande |
| Projet accepté ? | Oui : 48 Approuver la facture avant émission ; Non : 50 Motiver le refus |
| Version intacte ? | Oui : 53 Verrouiller le projet approuvé ; Non : 55 Invalider le visa précédent |

**Fins possibles :** Doublon écarté, Jalon attendu, Jalon à revoir, Projet suspendu, Projet validé, Visa attendu.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | PRJ-06 Repérer les prestations réalisées hors contrat | Accord signé et preuve du service fait |
| reçoit de | JUR-07 Suivre les obligations contractuelles | Montant et date à facturer |
| reçoit de | SC-10 Traiter les retours de marchandises | Référence de vente liée au retour |
| reçoit de | SC-03 Suivre les livraisons | Livraison facturable selon le contrat |
| reçoit de | CPT-21 Gérer les abonnements et la facturation à l’usage | Échéancier et facture justifiable |
| reçoit de | SC-03 Suivre les livraisons | Quantité facturable justifiée |
| reçoit de | SAV-01 Instruire une demande de garantie | Pièces et temps à facturer |
| reçoit de | PRJ-13 Faire accepter le livrable par le client | Relevé accepté |
| reçoit de | CPT-19 Traiter les rejets et refus de factures électroniques | Pièce corrigée et référence initiale |
| envoie à | CPT-08 Suivre les encaissements et relancer | Montant et échéance de la facture |
| envoie à | CPT-01 Préparer la saisie comptable | Facture client émise |
| envoie à | CPT-18 Instruire les avoirs clients | Facture liée au retour ou à la remise |
| envoie à | CPT-19 Traiter les rejets et refus de factures électroniques | Facture identifiée et retour du canal |
| envoie à | CPT-08 Suivre les encaissements et relancer | Numéro définitif, date et statut d’émission |

## Documents disponibles dans le dépôt

770 fichiers, tous listés dans [`3-documents/CPT-07.csv`](../3-documents/CPT-07.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Client | Facture | 120 | 100 | 120 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C01 - SCI Aiguebelle/Document comptable/01-2026-Facture C001-SCI Aiguebelle.pdf>) |
| Client | Bon de livraison | 60 | 100 | 60 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C01 - SCI Aiguebelle/Document comptable/01-2026-Bon de livraison C001-SCI Aiguebelle.pdf>) |
| Client | Bon de service | 60 | 0 | 60 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C02 - Résidence Pinède/Document comptable/01-2026-Bon de service C002-Résidence Pinède.pdf>) |
| Client | Procès-verbal de réception des travaux | 0 | 0 | 60 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C02 - Résidence Pinède/Document juridique/01-2026-Procès-verbal de réception des travaux C002-Résidence Pinède.pdf>) |
| Client | Attestation de taux réduit de TVA | 0 | 0 | 24 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C02 - Résidence Pinède/Document fiscal/01-2026-Attestation de taux réduit de TVA C002-Résidence Pinède.pdf>) |
| Client | Facture corrigée | 2 | 2 | 2 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C04 - Société Immobilière Restanque/Document comptable/06-2026-Facture corrigée C054-Société Immobilière Restanque.pdf>) |
