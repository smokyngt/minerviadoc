# CPT-14 · Suivre les points d'attention de pré-comptabilité

| | |
|---|---|
| Déclencheur | Dossier actualisé |
| Résultat attendu | Alertes priorisées : créances échues, attente, impayés, imputations nouvelles |
| Qui agit | Comptable, Responsable de dossier |
| Qui décide | Responsable de dossier |
| Outils cités | Logiciel de production / relevés / pièces |

**En bref :** Rassembler les alertes → Mesurer leur ancienneté → Éliminer les doublons → Attribuer les arbitrages → Suivre les actions ouvertes

## Règle à respecter

Fixer les seuils de montant, d’ancienneté et d’escalade par type d’alerte. Le signalement ne modifie ni les comptes ni les imputations.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Identifier le client et la date d’arrêté | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Vérifier le périmètre de lecture | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 03 | Lire les seuils propres au dossier | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Vérifier leur date d’effet | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 05 | Charger les alertes déjà ouvertes | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 06 | Signaler le refus sans ouvrir les pièces | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 07 | Suspendre la priorisation automatique | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Lire la balance âgée de CPT-08 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Lire les comptes d’attente de CPT-03 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Lire les mouvements rapprochés par CPT-02 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 11 | Charger les factures restant à régler | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 12 | Lire les imputations proposées par CPT-01 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 13 | Vérifier la date des extractions | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 14 | Conserver les références des extractions | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 15 | Signaler les données périmées | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Calculer les jours de retard par créance | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 17 | Repérer les créances échues non soldées | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 18 | Mesurer l’âge des écritures en attente | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 19 | Isoler les comptes d’attente à justifier | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 20 | Repérer les factures sans règlement | Prosperify Tasks | règle | Ne pas assimiler une facture non échue à un impayé ni un règlement sans pièce à une créance échue. Décomposition cible à confirmer avec le métier. |
| 21 | Identifier les nouvelles imputations | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 22 | Relier chaque signal à sa pièce source | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 23 | Regrouper les alertes redondantes | Prosperify Tasks | automatique | Conserver les différents motifs d’une même facture sans cumuler deux fois le montant restant dû. Décomposition cible à confirmer avec le métier. |
| 24 | Rapprocher les signaux des alertes ouvertes | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 25 | Identifier les alertes sans signal récent | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 26 | Évaluer les montants exposés | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 27 | Appliquer les seuils d’ancienneté et de montant | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 28 | Justifier la priorité par les critères déclenchés | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 29 | Classer les points par urgence | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 30 | Présenter la file de revue | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 31 | Consigner le contrôle sans anomalie | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 32 | Ouvrir le point prioritaire | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Consulter les preuves et les échanges | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Vérifier la réalité du risque | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Confirmer ou réviser la priorité | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Choisir le responsable et l’échéance | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Justifier le classement sans suite | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Préparer la demande d’arbitrage | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Sélectionner le processus de traitement | Comptable | humain | Orienter une nouvelle imputation vers CPT-01 pour une revue individuelle, un écart de paiement vers CPT-02, un compte d’attente vers CPT-03 ou une créance échue vers CPT-08. Décomposition cible à confirmer avec le métier. |
| 40 | Transmettre le point au responsable désigné | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Consulter le retour du processus concerné | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Comparer la situation actualisée au signal | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Valider la clôture du point | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Maintenir le point ouvert | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Fixer une nouvelle date de revue | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Examiner le montant et l’ancienneté | Responsable de dossier | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Vérifier les actions déjà engagées | Responsable de dossier | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Confirmer le plan d’action | Responsable de dossier | humain | Décomposition cible à confirmer avec le métier. |
| 49 | Désigner le responsable de résolution | Responsable de dossier | humain | Décomposition cible à confirmer avec le métier. |
| 50 | Documenter l’arbitrage en suspens | Responsable de dossier | humain | Décomposition cible à confirmer avec le métier. |
| 51 | Enregistrer la décision du réviseur | Prosperify • Suivi des alertes | automatique | Décomposition cible à confirmer avec le métier. |
| 52 | Actualiser le statut de la seule alerte | Prosperify • Suivi des alertes | automatique | Décomposition cible à confirmer avec le métier. |
| 53 | Conserver la preuve et la date de revue | Prosperify • Suivi des alertes | automatique | Décomposition cible à confirmer avec le métier. |
| 54 | Repérer les points restant à examiner | Prosperify • Suivi des alertes | règle | Décomposition cible à confirmer avec le métier. |
| 55 | Planifier le réexamen des alertes ouvertes | Prosperify • Suivi des alertes | automatique | Décomposition cible à confirmer avec le métier. |
| 56 | Produire la liste des points priorisés | Prosperify • Suivi des alertes | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès permis ? | Oui : 03 Lire les seuils propres au dossier ; Non : 06 Signaler le refus sans ouvrir les pièces |
| Seuils validés ? | Oui : 05 Charger les alertes déjà ouvertes ; Non : 07 Suspendre la priorisation automatique |
| Sources à jour ? | Oui : 14 Conserver les références des extractions ; Non : 15 Signaler les données périmées |
| Revue nécessaire ? | Oui : 26 Évaluer les montants exposés ; Non : 31 Consigner le contrôle sans anomalie |
| Point confirmé ? | Oui : 35 Confirmer ou réviser la priorité ; Non : 37 Justifier le classement sans suite |
| Escalade requise ? | Oui : 38 Préparer la demande d’arbitrage ; Non : 39 Sélectionner le processus de traitement |
| Preuve disponible ? | Oui : 42 Comparer la situation actualisée au signal ; Non : 44 Maintenir le point ouvert |
| Autre point ? | Oui : 32 Ouvrir le point prioritaire ; Non : 55 Planifier le réexamen des alertes ouvertes |
| Risque résolu ? | Oui : 43 Valider la clôture du point ; Non : 45 Fixer une nouvelle date de revue |
| Action autorisée ? | Oui : 48 Confirmer le plan d’action ; Non : 50 Documenter l’arbitrage en suspens |

**Fins possibles :** Accès refusé, Aucun point, Revue différée, Revue terminée, Règles requises.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-01 Préparer la saisie comptable | Compte comptable à vérifier |
| reçoit de | CPT-02 Préparer les rapprochements bancaires | Mouvement bancaire sans correspondance |
| reçoit de | CPT-08 Suivre les encaissements et relancer | Factures impayées par ancienneté |
| reçoit de | CPT-03 Contrôler la balance générale | Opérations en compte d’attente |
| envoie à | REL-07 Consolider et suivre un dossier client | Anomalie comptable à suivre |

## Documents disponibles dans le dépôt

36 fichiers, tous listés dans [`3-documents/CPT-14.csv`](../3-documents/CPT-14.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Points d’attention de pré-comptabilité | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Points d’attention de pré-comptabilité.pdf>) |
