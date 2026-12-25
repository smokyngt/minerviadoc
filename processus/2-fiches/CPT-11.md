# CPT-11 · Suivre les immobilisations

| | |
|---|---|
| Déclencheur | Revue demandée |
| Résultat attendu | Registre et anomalies d'amortissement |
| Qui agit | Gestionnaire des immobilisations, Comptable, Responsable comptable |
| Qui décide | Responsable comptable |
| Outils cités | ERP / Excel / SharePoint |

**En bref :** Charger les fiches → Contrôler les identifiants → Calculer les amortissements → Justifier les mouvements → Actualiser le registre

## Règle à respecter

Confirmer les méthodes, les durées, les dates de départ et les arrondis par catégorie. Les données historiques restent en lecture seule.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Fixer l’entité et la date d’arrêté | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Lire le registre des immobilisations | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 03 | Récupérer les mouvements de la période | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Lire les comptes d’actifs et d’amortissements | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Conserver un état initial horodaté | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 06 | Comparer le nombre de fiches aux totaux sources | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 07 | Détailler les écarts de périmètre | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Contrôler le numéro et le sous-numéro | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 09 | Rechercher les doublons de fiche | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Rattacher la facture d’acquisition | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 11 | Contrôler le compte et la catégorie | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 12 | Vérifier la date de mise en service | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 13 | Identifier les transferts ou sorties | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 14 | Sélectionner le plan applicable | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 15 | Isoler les références à compléter | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Distinguer les actifs amortissables | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 17 | Lire la valeur d’origine | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 18 | Déterminer la base amortissable | Prosperify Tasks | calcul | Utiliser les paramètres validés de la fiche. Conserver la valeur résiduelle retenue et sa justification. Décomposition cible à confirmer avec le métier. |
| 19 | Vérifier la méthode et la durée | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 20 | Déterminer la période d’amortissement | Prosperify Tasks | calcul | Vérifier le début, le terme, les éventuelles suspensions et les dates de sortie. Décomposition cible à confirmer avec le métier. |
| 21 | Recalculer la dotation de la période | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 22 | Reconstituer le cumul attendu | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 23 | Vérifier le motif de non-amortissement | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 24 | Calculer la valeur nette attendue | Prosperify Tasks | calcul | Tenir compte des amortissements et des dépréciations documentés, selon le plan retenu. Décomposition cible à confirmer avec le métier. |
| 25 | Comparer les valeurs par fiche | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 26 | Rapprocher le registre et le grand livre | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 27 | Rechercher les dotations postérieures à la sortie | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 28 | Signaler les montants ou dates incohérents | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 29 | Chiffrer les écarts par compte | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 30 | Rassembler les mouvements en cause | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 31 | Consulter les justificatifs d’acquisition | Gestionnaire des immobilisations | humain | Décomposition cible à confirmer avec le métier. |
| 32 | Vérifier l’emplacement et le numéro de série | Gestionnaire des immobilisations | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Recouper les dates avec les pièces de mouvement | Gestionnaire des immobilisations | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Confirmer le statut physique du bien | Gestionnaire des immobilisations | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Documenter les écarts constatés | Gestionnaire des immobilisations | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Demander une preuve complémentaire | Gestionnaire des immobilisations | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Examiner les paramètres d’amortissement | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Vérifier la justification des sorties | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Analyser les écarts avec le grand livre | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Préparer une correction distincte | Comptable | humain | Conserver la fiche et les écritures initiales. Lier la proposition à la référence historique. Décomposition cible à confirmer avec le métier. |
| 41 | Simuler les effets sur la valeur nette | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Vérifier la cohérence du nouvel échéancier | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Justifier le maintien de la fiche | Comptable | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Examiner la fiche et la piste d’audit | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Vérifier les calculs et les pièces | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Viser les ajustements éventuels | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Confirmer le statut de la revue | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Motiver le retour au comptable | Responsable comptable | humain | Décomposition cible à confirmer avec le métier. |
| 49 | Conserver les versions avant et après simulation | Prosperify • Registre et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 50 | Enregistrer le visa du responsable | Prosperify • Registre et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 51 | Actualiser le registre de contrôle | Prosperify • Registre et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 52 | Produire la liste des corrections proposées | Prosperify • Registre et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 53 | Rendre le dossier disponible à CPT-04 | Prosperify • Registre et suivi | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Extraction fiable ? | Oui : 08 Contrôler le numéro et le sous-numéro ; Non : 07 Détailler les écarts de périmètre |
| Fiche complète ? | Oui : 14 Sélectionner le plan applicable ; Non : 15 Isoler les références à compléter |
| Situation établie ? | Oui : 35 Documenter les écarts constatés ; Non : 36 Demander une preuve complémentaire |
| Ajustement requis ? | Oui : 40 Préparer une correction distincte ; Non : 43 Justifier le maintien de la fiche |
| Analyse validée ? | Oui : 46 Viser les ajustements éventuels ; Non : 48 Motiver le retour au comptable |
| Amortissable ? | Oui : 17 Lire la valeur d’origine ; Non : 23 Vérifier le motif de non-amortissement |
| Écart détecté ? | Oui : 30 Rassembler les mouvements en cause ; Non : 37 Examiner les paramètres d’amortissement |

**Fins possibles :** Extrait à refaire, Fiche à revoir, Revue terminée.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-10 Contrôler les factures fournisseurs | Bien acheté, date et prix |
| reçoit de | DAT-06 Vérifier une reprise d’immobilisations après bascule | Biens et valeurs comptables confirmés |
| reçoit de | SG-03 Contrôler les inventaires d'équipements | Écart entre matériel et registre comptable |
| reçoit de | SG-08 Suivre les baux et échéances locatives | Occupation, indexations et alertes de sortie |
| envoie à | CPT-04 Préparer la clôture annuelle | Montants des amortissements |
| envoie à | SG-10 Céder, réformer ou détruire un bien | Autorisation et fiche d’actif |

## Documents disponibles dans le dépôt

37 fichiers, tous listés dans [`3-documents/CPT-11.csv`](../3-documents/CPT-11.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Facture d’immobilisation | 8 | 11 | 11 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/2016-Facture d’immobilisation IMM-001.pdf>) |
| Interne | Registre des immobilisations | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/2026-Registre des immobilisations.pdf>) |
| Interne | Tableau d’amortissement | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/2026-Tableau d’amortissement.pdf>) |
| Interne | Acte d’achat du fonds de commerce | 1 | 0 | 0 | [ouvrir](<../../minervia/clients/groupe-giraudi/Interne/Document juridique/2012-Acte d’achat du fonds de commerce.pdf>) |
