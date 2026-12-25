# CPT-08 · Suivre les encaissements et relancer

| | |
|---|---|
| Déclencheur | Revue prévue |
| Résultat attendu | Balance âgée et projets de relances |
| Qui agit | Comptable clients, Responsable du recouvrement |
| Qui décide | Responsable du recouvrement |
| Outils cités | Qonto / Sage 100 / Outlook |

**En bref :** Charger les encaissements → Calculer les soldes → Écarter les litiges → Valider les relances → Planifier le suivi

## Règle à respecter

Définir les tranches d’ancienneté, les délais de grâce, les niveaux de relance et les cas sensibles. L’envoi appartient à l’utilisateur.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Fixer la date d’arrêté | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Lire les factures effectivement émises | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 03 | Récupérer les avoirs disponibles | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Lire les encaissements rapprochés par CPT-02 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Contrôler la fraîcheur des données | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 06 | Associer les paiements aux factures | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 07 | Suspendre les relances concernées | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Calculer le solde de chaque facture | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 09 | Isoler les règlements non affectés | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 10 | Calculer le retard depuis l’échéance | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 11 | Classer les créances par ancienneté | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 12 | Rapprocher le total du compte collectif | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 13 | Produire la balance âgée | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 14 | Sélectionner la créance à traiter | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 15 | Documenter l’écart de balance | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Vérifier le montant restant exigible | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 17 | Vérifier l’échéance et le délai de grâce | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 18 | Rechercher une promesse de paiement | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 19 | Lire les litiges et les suspensions | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 20 | Rechercher un règlement non rapproché | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 21 | Écarter les soldes nuls ou créditeurs | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 22 | Planifier la prochaine revue | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 23 | Détecter un motif de suspension | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 24 | Identifier le niveau de relance prévu | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 25 | Regrouper les factures éligibles par client | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 26 | Recalculer le total réclamé | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 27 | Proposer le contact de facturation | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 28 | Préparer le projet de message | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 29 | Joindre les indices au dossier | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 30 | Vérifier le litige ou le paiement en cours | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 31 | Distinguer impayé et encaissement non affecté | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 32 | Faire actualiser le statut de la créance | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Demander un nouveau contrôle de la balance | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Fixer le motif et la date de réexamen | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Contrôler le destinataire | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Relire les montants et les échéances | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Vérifier les dernières communications | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Adapter le message au contexte | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Qualifier la sensibilité du dossier | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Valider la relance courante | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Signaler le motif de suspension | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Soumettre le projet au responsable | Comptable clients | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Examiner les échanges récents | Responsable du recouvrement | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Évaluer le risque commercial | Responsable du recouvrement | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Vérifier le montant et la formulation | Responsable du recouvrement | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Approuver la version sensible | Responsable du recouvrement | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Documenter le refus ou le report | Responsable du recouvrement | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Relire le solde juste avant création | Prosperify • Suivi clients | automatique | Décomposition cible à confirmer avec le métier. |
| 49 | Contrôler le dernier règlement reçu | Prosperify • Suivi clients | règle | Décomposition cible à confirmer avec le métier. |
| 50 | Rechercher un brouillon identique | Prosperify • Suivi clients | règle | Décomposition cible à confirmer avec le métier. |
| 51 | Créer le brouillon pour l’utilisateur | Prosperify • Suivi clients | automatique | Décomposition cible à confirmer avec le métier. |
| 52 | Enregistrer le visa et le niveau de relance | Prosperify • Suivi clients | automatique | Conserver le statut brouillon. Une preuve d’envoi distincte est nécessaire pour passer au statut envoyé. Décomposition cible à confirmer avec le métier. |
| 53 | Planifier le prochain suivi | Prosperify • Suivi clients | automatique | Décomposition cible à confirmer avec le métier. |
| 54 | Annuler le projet périmé | Prosperify • Suivi clients | automatique | Décomposition cible à confirmer avec le métier. |
| 55 | Conserver la référence existante | Prosperify • Suivi clients | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Sources à jour ? | Oui : 06 Associer les paiements aux factures ; Non : 07 Suspendre les relances concernées |
| Total cohérent ? | Oui : 13 Produire la balance âgée ; Non : 15 Documenter l’écart de balance |
| Solde positif ? | Oui : 17 Vérifier l’échéance et le délai de grâce ; Non : 21 Écarter les soldes nuls ou créditeurs |
| Retard avéré ? | Oui : 18 Rechercher une promesse de paiement ; Non : 22 Planifier la prochaine revue |
| Suspension ? | Oui : 29 Joindre les indices au dossier ; Non : 24 Identifier le niveau de relance prévu |
| Projet justifié ? | Oui : 38 Adapter le message au contexte ; Non : 41 Signaler le motif de suspension |
| Relance permise ? | Oui : 32 Faire actualiser le statut de la créance ; Non : 34 Fixer le motif et la date de réexamen |
| Cas sensible ? | Oui : 42 Soumettre le projet au responsable ; Non : 40 Valider la relance courante |
| Solde inchangé ? | Oui : 50 Rechercher un brouillon identique ; Non : 54 Annuler le projet périmé |
| Déjà préparé ? | Oui : 55 Conserver la référence existante ; Non : 51 Créer le brouillon pour l’utilisateur |
| Relance autorisée ? | Oui : 46 Approuver la version sensible ; Non : 47 Documenter le refus ou le report |

**Fins possibles :** Déjà prêt, En suspens, Flux à revoir, Non échue, Relance gelée, Revue requise, Sans relance, À envoyer.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-02 Préparer les rapprochements bancaires | Montant et date du paiement reçu |
| reçoit de | CPT-07 Préparer la facturation clients | Montant et échéance de la facture |
| reçoit de | CPT-18 Instruire les avoirs clients | Avoir client autorisé |
| reçoit de | CPT-20 Rapprocher les données de transactions transmises | Écarts de transmission et corrections validées |
| reçoit de | REL-03 Traiter les réclamations | Avoir imputé ou remboursement confirmé |
| reçoit de | CPT-07 Préparer la facturation clients | Numéro définitif, date et statut d’émission |
| envoie à | CPT-14 Suivre les points d'attention de pré-comptabilité | Factures impayées par ancienneté |
| envoie à | COM-12 Calculer les commissions commerciales | Encaissements de la période de commission |
| envoie à | FIN-15 Négocier un échéancier et traiter les créances à risque | Impayés, litiges et promesses |
| envoie à | FIN-14 Analyser la marge par activité | Montant encaissé |

## Documents disponibles dans le dépôt

247 fichiers, tous listés dans [`3-documents/CPT-08.csv`](../3-documents/CPT-08.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Client | Relevé d’identité bancaire | 50 | 50 | 50 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C01 - SCI Aiguebelle/Document bancaire/Relevé d’identité bancaire C01-SCI Aiguebelle - BNP.pdf>) |
| Interne | Balance âgée clients | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Balance âgée clients.pdf>) |
| Client | Relance de paiement | 12 | 10 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C01 - SCI Aiguebelle/Document comptable/11-2026-Relance de paiement C101-SCI Aiguebelle.pdf>) |
| Client | Avoir client | 6 | 5 | 6 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C03 - Hôtel Eaurive/Document comptable/01-2026-Avoir client C003-Hôtel Eaurive.pdf>) |
| Client | Facture de l’exercice précédent | 0 | 0 | 10 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C41 - SCI Ilex/Document comptable/12-2025-Facture BF25-0114-SCI Ilex.pdf>) |
