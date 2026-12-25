# CPT-09 · Contrôler les notes de frais

| | |
|---|---|
| Déclencheur | Note soumise |
| Résultat attendu | Écarts par rapport à la politique interne |
| Qui agit | Salarié, Responsable hiérarchique, Comptable |
| Qui décide | Comptable |
| Outils cités | ERP / SharePoint / Outlook |

**En bref :** Lire les notes → Contrôler les justificatifs → Déduire les frais déjà payés → Faire approuver les montants → Remettre l’état à rembourser

## Règle à respecter

Confirmer les plafonds, les barèmes, les justificatifs admis et les personnes habilitées. Le versement relève du circuit de remboursement. Option — Clôturer le remboursement des frais. Résultat attendu — Remboursement rapproché et solde salarié.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Identifier le salarié et son entité | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Contrôler les droits de consultation | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 03 | Charger la politique en vigueur | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Identifier la période de dépense | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Vérifier la version applicable | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 06 | Consigner le refus sans ouvrir la note | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 07 | Signaler la politique manquante | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Lire les lignes soumises | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Associer les reçus à chaque dépense | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Extraire la date et le fournisseur | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 11 | Relever le montant et la devise | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 12 | Contrôler la lisibilité des reçus | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 13 | Vérifier le motif professionnel | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 14 | Limiter les données visibles aux besoins de revue | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 15 | Lister les justificatifs à compléter | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Classer les dépenses par catégorie | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 17 | Repérer les reçus déjà remboursés | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 18 | Rapprocher les paiements par carte société | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 19 | Convertir les montants selon le taux retenu | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 20 | Calculer les indemnités kilométriques applicables | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 21 | Comparer les montants aux plafonds | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 22 | Détecter les dérogations nécessaires | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 23 | Rassembler les écarts par ligne | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 24 | Totaliser les frais admissibles | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 25 | Isoler les dépenses payées par la société | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 26 | Déduire les avances déjà reçues | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 27 | Calculer le solde proposé | Prosperify Tasks | calcul | Éviter toute double déduction. Signaler un solde créditeur pour l’entreprise au comptable. Décomposition cible à confirmer avec le métier. |
| 28 | Associer la règle invoquée à chaque écart | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 29 | Présenter le détail au responsable habilité | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 30 | Consulter les motifs de retour | Salarié | humain | Décomposition cible à confirmer avec le métier. |
| 31 | Corriger les lignes concernées | Salarié | humain | Décomposition cible à confirmer avec le métier. |
| 32 | Joindre les justificatifs demandés | Salarié | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Argumenter les dérogations sollicitées | Salarié | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Soumettre une nouvelle version | Salarié | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Retirer la demande | Salarié | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Vérifier le lien avec la mission | Responsable hiérarchique | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Examiner les dépassements signalés | Responsable hiérarchique | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Contrôler la délégation applicable | Responsable hiérarchique | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Motiver les éventuelles dérogations | Responsable hiérarchique | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Viser les lignes éligibles | Responsable hiérarchique | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Transmettre au valideur habilité | Responsable hiérarchique | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Expliquer les lignes à reprendre | Responsable hiérarchique | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Vérifier les justificatifs financiers | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Examiner les alertes de doublon | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Contrôler les avances et les paiements directs | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Confirmer le montant net retenu | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Valider la proposition de remboursement | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Motiver le blocage de la note | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 49 | Tracer les décisions par ligne | Prosperify • Suivi des frais | automatique | Décomposition cible à confirmer avec le métier. |
| 50 | Conserver les versions des justificatifs | Prosperify • Suivi des frais | automatique | Décomposition cible à confirmer avec le métier. |
| 51 | Restreindre le rapport aux destinataires admis | Prosperify • Suivi des frais | règle | Décomposition cible à confirmer avec le métier. |
| 52 | Produire la synthèse des écarts | Prosperify • Suivi des frais | automatique | Décomposition cible à confirmer avec le métier. |
| 53 | Transmettre le montant validé au circuit aval | Prosperify • Suivi des frais | automatique | Décomposition cible à confirmer avec le métier. |
| 54 | Recueillir — Note acceptée et avance éventuelle | Comptabilité | à préciser | Le contrôle de la note ne garantit pas son règlement |
| 55 | Clôturer le remboursement des frais | Comptabilité | à préciser | Le contrôle de la note ne garantit pas son règlement |
| 56 | Vérifier le résultat — Remboursement rapproché et solde salarié | Comptabilité | à préciser | Une dépense a déjà été payée par carte société |
| 57 | Justifier la suspension et demander une correction | Comptabilité | à préciser | Une dépense a déjà été payée par carte société |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès permis ? | Oui : 03 Charger la politique en vigueur ; Non : 06 Consigner le refus sans ouvrir la note |
| Règles disponibles ? | Oui : 08 Lire les lignes soumises ; Non : 07 Signaler la politique manquante |
| Note complète ? | Oui : 14 Limiter les données visibles aux besoins de revue ; Non : 15 Lister les justificatifs à compléter |
| Note maintenue ? | Oui : 31 Corriger les lignes concernées ; Non : 35 Retirer la demande |
| Délégation valide ? | Oui : 39 Motiver les éventuelles dérogations ; Non : 41 Transmettre au valideur habilité |
| Dépenses approuvées ? | Oui : 40 Viser les lignes éligibles ; Non : 42 Expliquer les lignes à reprendre |
| Note recevable ? | Oui : 47 Valider la proposition de remboursement ; Non : 48 Motiver le blocage de la note |
| Option applicable ? Clôturer le remboursement des frais | Oui : Recueillir — Note acceptée et avance éventuelle ; Non : 01 Identifier le salarié et son entité |
| Résultat accepté ? | Oui : 01 Identifier le salarié et son entité ; Non : Justifier la suspension et demander une correction |

**Fins possibles :** Accès refusé, Avis requis, Dossier suspendu, motif conservé, Note contrôlée, Note retirée, Visa attendu.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| envoie à | CPT-01 Préparer la saisie comptable | Note de frais approuvée |

## Documents disponibles dans le dépôt

36 fichiers, tous listés dans [`3-documents/CPT-09.csv`](../3-documents/CPT-09.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Note de frais et justificatifs | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Note de frais et justificatifs.pdf>) |
