# CPT-02 · Préparer les rapprochements bancaires

| | |
|---|---|
| Déclencheur | Nouvel élément |
| Résultat attendu | Écarts et rapprochements proposés |
| Qui agit | Comptable |
| Qui décide | Comptable |
| Outils cités | EBICS / relevés PDF / Qonto / Sage 100 / Pennylane |

**En bref :** Charger les relevés → Identifier les contreparties → Rapprocher montants et dates → Arbitrer les écarts → Actualiser les règlements

## Règle à respecter

Définir les tolérances de montant et de date par devise. Tout doute impose une revue. Une pièce tardive relance le contrôle sans rouvrir la période. Option — Affecter un encaissement aux factures. Résultat attendu — Affectation, écarts et reliquat.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Identifier le dossier client | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Vérifier le droit de lecture | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 03 | Charger les relevés de CPT-12 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Lire les pièces ouvertes | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Vérifier les périodes couvertes | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 06 | Indexer les montants et les devises | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 07 | Tracer le refus | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Signaler le compte ou la période absente | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Charger les liens existants | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Écarter les éléments déjà soldés | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 11 | Identifier le type d’élément | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 12 | Rechercher un mouvement de sens inverse | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 13 | Comparer les titulaires des comptes | Prosperify Tasks | règle | Comparer les comptes du même client uniquement. Vérifier la devise, le montant et la proximité des dates. Décomposition cible à confirmer avec le métier. |
| 14 | Conserver le solde à justifier | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 15 | Rechercher un paiement pour la pièce | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Relier les deux opérations | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 17 | Écarter la demande de facture | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 18 | Retrouver les pièces du tiers | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 19 | Comparer les références | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 20 | Comparer les dates de valeur | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 21 | Calculer les montants restant dus | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 22 | Tester les règlements partiels ou groupés | Prosperify Tasks | règle | Rapprocher plusieurs pièces d’un paiement ou plusieurs règlements d’une pièce, sans utiliser deux fois le même montant. Décomposition cible à confirmer avec le métier. |
| 23 | Mesurer l’écart résiduel | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 24 | Justifier chaque correspondance | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 25 | Qualifier le paiement sans pièce | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 26 | Préparer la demande DOC-07 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 27 | Rechercher le tiers payeur | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 28 | Comparer les références de paiement | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 29 | Calculer le solde de la pièce | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 30 | Relier la pièce au mouvement proposé | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 31 | Vérifier la période d’origine | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 32 | Présenter le rapprochement tardif | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 33 | Signaler la pièce non réglée à CPT-14 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 34 | Signaler la clôture au comptable | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 35 | Consulter les preuves et les écarts | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Distinguer manque de pièce et impayé | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Vérifier les virements intercomptes | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Contrôler la ventilation proposée | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Vérifier le traitement de la période | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Confirmer le lien retenu | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Qualifier le motif de l’exception | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Motiver le refus de rapprochement | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Vérifier à nouveau le solde disponible | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 44 | Enregistrer la ventilation retenue | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 45 | Recalculer le reste à justifier | Prosperify • Suivi du dossier | calcul | Décomposition cible à confirmer avec le métier. |
| 46 | Qualifier le règlement partiel ou total | Prosperify • Suivi du dossier | règle | Décomposition cible à confirmer avec le métier. |
| 47 | Actualiser le dossier REL-07 | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 48 | Conserver la preuve de décision | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 49 | Rejeter le lien devenu obsolète | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 50 | Conserver les montants non affectés | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 51 | Distinguer le motif retenu | Prosperify • Suivi du dossier | règle | Décomposition cible à confirmer avec le métier. |
| 52 | Regrouper les demandes par client | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 53 | Soumettre le projet de relance à DOC-07 | Prosperify • Suivi du dossier | automatique | Le message reste soumis à validation. Une nouvelle pièce peut déclencher une nouvelle instance de CPT-02. Décomposition cible à confirmer avec le métier. |
| 54 | Conserver le lien au mouvement | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 55 | Mettre à jour le suivi CPT-14 | Prosperify • Suivi du dossier | automatique | Décomposition cible à confirmer avec le métier. |
| 56 | Recueillir — Paiement et factures ouvertes | Crédit client | à préciser | Les rapprochements et relances supposent un solde expliqué par facture |
| 57 | Affecter un encaissement aux factures | Crédit client | à préciser | Les rapprochements et relances supposent un solde expliqué par facture |
| 58 | Vérifier le résultat — Affectation, écarts et reliquat | Crédit client | à préciser | Un paiement solde plusieurs factures partiellement |
| 59 | Justifier la suspension et demander une correction | Crédit client | à préciser | Un paiement solde plusieurs factures partiellement |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès permis ? | Oui : 03 Charger les relevés de CPT-12 ; Non : 07 Tracer le refus |
| Sources complètes ? | Oui : 06 Indexer les montants et les devises ; Non : 08 Signaler le compte ou la période absente |
| Mouvement bancaire ? | Oui : 12 Rechercher un mouvement de sens inverse ; Non : 15 Rechercher un paiement pour la pièce |
| Virement interne ? | Oui : 16 Relier les deux opérations ; Non : 14 Conserver le solde à justifier |
| Candidat trouvé ? | Oui : 23 Mesurer l’écart résiduel ; Non : 25 Qualifier le paiement sans pièce |
| Lien démontré ? | Oui : 38 Contrôler la ventilation proposée ; Non : 41 Qualifier le motif de l’exception |
| Accord donné ? | Oui : 40 Confirmer le lien retenu ; Non : 42 Motiver le refus de rapprochement |
| Pièce à obtenir ? | Oui : 52 Regrouper les demandes par client ; Non : 55 Mettre à jour le suivi CPT-14 |
| Solde inchangé ? | Oui : 44 Enregistrer la ventilation retenue ; Non : 49 Rejeter le lien devenu obsolète |
| Paiement trouvé ? | Oui : 30 Relier la pièce au mouvement proposé ; Non : 33 Signaler la pièce non réglée à CPT-14 |
| Période ouverte ? | Oui : 32 Présenter le rapprochement tardif ; Non : 34 Signaler la clôture au comptable |
| Option applicable ? Affecter un encaissement aux factures | Oui : Recueillir — Paiement et factures ouvertes ; Non : 01 Identifier le dossier client |
| Résultat accepté ? | Oui : 01 Identifier le dossier client ; Non : Justifier la suspension et demander une correction |

**Fins possibles :** Accès refusé, Dossier suspendu, motif conservé, Flux à compléter, Lien confirmé, Pièce attendue, Écart suivi.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | DOC-02 Contrôler la complétude d'un dossier | Justificatif bancaire retrouvé |
| reçoit de | CPT-12 Collecter les relevés bancaires multi-comptes | Relevés par compte bancaire |
| reçoit de | IMM-03 Préparer les appels de fonds | Versements, dates et montants |
| reçoit de | FIN-11 Rapprocher les retours de paiement | Paiements confirmés par la banque |
| reçoit de | FIN-10 Préparer une campagne de paiements | Référence bancaire et accusé de dépôt |
| envoie à | DOC-07 Relancer les pièces manquantes | Justificatif du paiement à obtenir |
| envoie à | CPT-14 Suivre les points d'attention de pré-comptabilité | Mouvement bancaire sans correspondance |
| envoie à | REL-07 Consolider et suivre un dossier client | Paiement et facture associés |
| envoie à | CPT-04 Préparer la clôture annuelle | Rapprochement bancaire de fin de période |
| envoie à | CPT-08 Suivre les encaissements et relancer | Montant et date du paiement reçu |
| envoie à | FIN-03 Suivre la trésorerie | Soldes bancaires vérifiés |

## Documents disponibles dans le dépôt

945 fichiers, tous listés dans [`3-documents/CPT-02.csv`](../3-documents/CPT-02.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Fournisseur | Avis de paiement | 100 | 120 | 100 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/01-2026-Avis de paiement F001-SARL Térébinthe Bétons Monaco.pdf>) |
| Interne | Relevé bancaire | 36 | 108 | 72 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document bancaire/01-2026-Relevé bancaire BNP 01.pdf>) |
| Interne | État de rapprochement bancaire | 36 | 108 | 72 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-État de rapprochement bancaire BNP 01.pdf>) |
| Client | Relevé d’identité bancaire | 50 | 50 | 50 | [ouvrir](<../../minervia/clients/jb-pastor/Client/C01 - SCI Aiguebelle/Document bancaire/Relevé d’identité bancaire C01-SCI Aiguebelle - BNP.pdf>) |
| Interne | Bordereau de remise de chèques | 25 | 0 | 0 | [ouvrir](<../../minervia/clients/groupe-giraudi/Interne/Document bancaire/01-2026-Bordereau de remise de chèques 4916.pdf>) |
| Interne | Relevé monétique | 12 | 0 | 0 | [ouvrir](<../../minervia/clients/groupe-giraudi/Interne/Document bancaire/01-2026-Relevé monétique.pdf>) |
| Interne | Contrat de prêt | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document bancaire/2026-Contrat de prêt.pdf>) |
| Interne | Échéancier du prêt | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document bancaire/2026-Échéancier du prêt.pdf>) |
