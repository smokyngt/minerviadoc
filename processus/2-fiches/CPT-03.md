# CPT-03 · Contrôler la balance générale

| | |
|---|---|
| Déclencheur | Balance reçue |
| Résultat attendu | Anomalies débit-crédit et comptes à revoir |
| Qui agit | Comptable, Responsable comptable |
| Qui décide | Responsable comptable |
| Outils cités | Sage 100 / SAP / Odoo |

**En bref :** Importer la balance → Totaliser débits et crédits → Comparer les soldes → Justifier les écarts → Remettre le rapport de clôture

## Règle à respecter

Préciser le sens des colonnes, les comptes sensibles et les seuils de variation. L’équilibre débit-crédit reste un calcul exact. Option — Justifier les comptes et piloter l’arrêté mensuel. Résultat attendu — Compte justifié et liste des suspens.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Identifier la société et la période | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Vérifier le périmètre autorisé | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 03 | Charger le plan de comptes | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Récupérer le grand livre | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Lire les soldes de clôture antérieurs | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 06 | Vérifier les colonnes requises | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 07 | Isoler l’extraction hors périmètre | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Détailler les données manquantes | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Identifier la convention de signe | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Convertir les montants à la même précision | Prosperify Tasks | règle | Distinguer séparateur décimal, devise et unités. Conserver les montants sources. Décomposition cible à confirmer avec le métier. |
| 11 | Distinguer comptes et sous-totaux | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 12 | Repérer les lignes dupliquées | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 13 | Calculer les soldes d’ouverture signés | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 14 | Comparer à la clôture précédente | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 15 | Consigner les écarts de report | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Relever les doublons suspects | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 17 | Additionner les mouvements débiteurs | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 18 | Additionner les mouvements créditeurs | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 19 | Calculer l’écart global | Prosperify Tasks | calcul | Calculer la différence débit moins crédit pour le même périmètre, sans compensation entre devises. Décomposition cible à confirmer avec le métier. |
| 20 | Ventiler l’écart par journal | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 21 | Retrouver les écritures déséquilibrées | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 22 | Relier chaque exception aux lignes sources | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 23 | Conserver la preuve d’équilibre | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 24 | Recalculer le solde final par compte | Prosperify Tasks | calcul | Dans la convention débit positif, ajouter les débits de la période au solde initial signé puis retrancher les crédits. Décomposition cible à confirmer avec le métier. |
| 25 | Comparer les soldes à la balance | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 26 | Rapprocher les mouvements du grand livre | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 27 | Relever les comptes absents du plan | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 28 | Identifier les soldes de sens atypique | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 29 | Mesurer les variations par rapport à N-1 | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 30 | Isoler les comptes d’attente non apurés | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 31 | Regrouper les alertes par compte | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 32 | Consulter les lignes en cause | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Contrôler la période de chaque écriture | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Examiner les justificatifs | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Documenter le motif retenu | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Distinguer erreur et situation justifiée | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Viser les exceptions justifiées | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Attribuer une investigation | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Préparer la demande de correction | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Vérifier les totaux de contrôle | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Relire les motifs d’exception | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Contrôler les comptes sensibles | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Valider la synthèse de contrôle | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Identifier la version contrôlée | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Préciser les réserves | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Créer la liste des points ouverts | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 47 | Associer un responsable à chaque écart | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 48 | Transmettre le rapport de révision | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 49 | Détecter une nouvelle extraction | Prosperify • Suivi des contrôles | règle | Décomposition cible à confirmer avec le métier. |
| 50 | Relier les deux versions de la balance | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 51 | Conserver les comptes à revoir | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 52 | Enregistrer les totaux rapprochés | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 53 | Rattacher la preuve du visa | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 54 | Conserver la liste des écarts justifiés | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 55 | Produire la balance annotée | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 56 | Rendre le rapport disponible à CPT-04 | Prosperify • Suivi des contrôles | automatique | Décomposition cible à confirmer avec le métier. |
| 57 | Recueillir — Balance et justificatifs de période | Comptabilité | à préciser | La clôture annuelle ne précise pas les responsabilités récurrentes par compte |
| 58 | Justifier les comptes et piloter l’arrêté mensuel | Comptabilité | à préciser | La clôture annuelle ne précise pas les responsabilités récurrentes par compte |
| 59 | Vérifier le résultat — Compte justifié et liste des suspens | Comptabilité | à préciser | Un rapprochement reste non signé |
| 60 | Justifier la suspension et demander une correction | Comptabilité | à préciser | Un rapprochement reste non signé |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Périmètre correct ? | Oui : 03 Charger le plan de comptes ; Non : 07 Isoler l’extraction hors périmètre |
| Jeu complet ? | Oui : 09 Identifier la convention de signe ; Non : 08 Détailler les données manquantes |
| Base fiable ? | Oui : 13 Calculer les soldes d’ouverture signés ; Non : 16 Relever les doublons suspects |
| Écart nul ? | Oui : 23 Conserver la preuve d’équilibre ; Non : 20 Ventiler l’écart par journal |
| Écart expliqué ? | Oui : 35 Documenter le motif retenu ; Non : 38 Attribuer une investigation |
| Correction requise ? | Oui : 39 Préparer la demande de correction ; Non : 37 Viser les exceptions justifiées |
| Version reçue ? | Oui : 50 Relier les deux versions de la balance ; Non : 51 Conserver les comptes à revoir |
| Revue acceptée ? | Oui : 43 Valider la synthèse de contrôle ; Non : 45 Préciser les réserves |
| Option applicable ? Justifier les comptes et piloter l’arrêté mensuel | Oui : Recueillir — Balance et justificatifs de période ; Non : 01 Identifier la société et la période |
| Résultat accepté ? | Oui : 01 Identifier la société et la période ; Non : Justifier la suspension et demander une correction |

**Fins possibles :** Base à revoir, Contrôle à relancer, Dossier suspendu, motif conservé, Extrait requis, Lecture bloquée, Revue ouverte, Revue validée.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-16 Vérifier l’intégration des écritures après export | Écritures importées en comptabilité |
| reçoit de | SC-07 Rapprocher l’inventaire physique et le stock | Écarts de stock validés |
| envoie à | CPT-04 Préparer la clôture annuelle | Balance comptable vérifiée |
| envoie à | CPT-14 Suivre les points d'attention de pré-comptabilité | Opérations en compte d’attente |
| envoie à | CPT-05 Préparer les déclarations de TVA | Soldes des comptes de TVA |
| envoie à | FIN-08 Résoudre les écarts entre filiales | Soldes entre filiales |

## Documents disponibles dans le dépôt

36 fichiers, tous listés dans [`3-documents/CPT-03.csv`](../3-documents/CPT-03.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Balance générale | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Balance générale.pdf>) |
