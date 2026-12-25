# CPT-01 · Préparer la saisie comptable

| | |
|---|---|
| Déclencheur | Pièce classée |
| Résultat attendu | Écriture validée, en attente ou refusée |
| Qui agit | Comptable |
| Qui décide | Comptable |
| Outils cités | Sage 100 / Pennylane / Odoo / logiciel de production |

**En bref :** Recevoir la pièce → Proposer les comptes → Équilibrer débit et crédit → Statuer sur la pièce → Réserver les accords à CPT-13

## Règle à respecter

Une correction déclenche un nouveau contrôle et une revue individuelle. En cas de blocage, seule la pièce concernée reste en attente. Le connecteur et les critères de validation en lot restent à préciser.

**Si une pièce change en cours de route :** Accord → CPT-13. Refus → exclure et motiver. Attente → demander la pièce et revenir au comptable.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Vérifier les droits sur le dossier | Prosperify Tasks | automatique | Contrôler que le compte utilisé peut lire la pièce et le dossier concerné. Ne charger aucune pièce si la lecture est refusée. |
| 02 | Ouvrir la pièce d’origine | Prosperify Tasks | automatique | Retrouver l’original à partir de son identifiant de classement sans le modifier. Conserver le lien vers la source. |
| 03 | Vérifier les champs extraits | Prosperify Tasks | automatique | Contrôler le tiers, la référence, la date, la devise et les montants requis selon le type de pièce. Ne pas compléter un champ incertain par supposition. |
| 04 | Charger les règles du dossier | Prosperify Tasks | automatique | Retenir les règles applicables au client, à la juridiction et à la période. Conserver la version utilisée. |
| 05 | Déterminer la période initiale | Prosperify Tasks | automatique | Rapprocher la date du justificatif du calendrier comptable du dossier. Conserver la date d’origine. |
| 06 | Lire le statut de la période | Prosperify Tasks | automatique | Consulter les périodes ouvertes et clôturées du dossier avant toute proposition de rattachement. |
| 07 | Retenir la période d’origine | Prosperify Tasks | automatique | Conserver le rattachement initial si la période est ouverte. |
| 08 | Tracer le refus d’accès | Prosperify Tasks | automatique | Consigner le dossier concerné et la cause du refus. Aucun contenu de la pièce n’est lu. |
| 09 | Transmettre le motif à DOC-10 | Prosperify Tasks | automatique | Suspendre la préparation. Signaler les données absentes ou douteuses et la référence de la pièce. Reprendre sur pièce régularisée. |
| 10 | Proposer une période ouverte | Prosperify Tasks | automatique | Respecter les règles du dossier. Si aucune période ne convient, soumettre le blocage au comptable sans modifier la date de la pièce. |
| 11 | Lire le plan de comptes du client | Prosperify Tasks | automatique | Charger les comptes en vigueur et les journaux disponibles pour le dossier et la période retenue. L’outil de production reste à qualifier. |
| 12 | Rechercher les imputations validées | Prosperify Tasks | automatique | Limiter la recherche au dossier. Comparer les pièces de même nature et du même tiers. Conserver les références des précédents utilisés. |
| 13 | Proposer le journal comptable | Prosperify Tasks | automatique | Sélectionner le journal autorisé d’après le type de pièce et le paramétrage du client. |
| 14 | Proposer les comptes à utiliser | Prosperify Tasks | automatique | Associer les postes de la pièce aux comptes du dossier. Utiliser uniquement des comptes existants et expliquer chaque choix. |
| 15 | Identifier le régime de TVA | Prosperify Tasks | automatique | Appliquer le paramétrage fiscal du dossier et distinguer les lignes taxées des autres lignes. Un régime indéterminé interdit la validation en lot. |
| 16 | Calculer la TVA par taux | Prosperify Tasks | calcul | Calcul déterministe sur les bases ventilées par taux selon le paramétrage du dossier. Respecter les règles d’arrondi. |
| 17 | Générer les lignes au débit | Prosperify Tasks | automatique | Ventiler les montants à débiter selon la nature du justificatif. Conserver le montant et le compte de chaque ligne. |
| 18 | Générer les lignes au crédit | Prosperify Tasks | automatique | Construire les contreparties selon la pièce et son sens. Ne pas créer de ligne d’ajustement automatique pour forcer l’équilibre. |
| 19 | Relier l’écriture au justificatif | Prosperify Tasks | automatique | Associer à la proposition la référence et le lien d’accès à la pièce d’origine afin que le comptable puisse la consulter. |
| 20 | Justifier chaque imputation | Prosperify Tasks | automatique | Préciser le précédent validé ou la règle ayant motivé le compte et le journal. Signaler l’absence d’historique comparable. |
| 21 | Contrôler le journal et les comptes | Prosperify Tasks | automatique | Vérifier le journal, les comptes autorisés et la période du dossier. En reprise, contrôler la dernière version de la proposition. |
| 22 | Rapprocher HT, TVA et TTC | Prosperify Tasks | automatique | Recalculer les montants selon le régime retenu. Comparer les bases, taxes et totaux de l’écriture aux montants portés sur la pièce. |
| 23 | Totaliser les débits | Prosperify Tasks | automatique | Additionner les lignes au débit dans la devise de l’écriture et à la précision paramétrée. |
| 24 | Totaliser les crédits | Prosperify Tasks | automatique | Additionner les lignes au crédit sur le même périmètre et avec la même précision. |
| 25 | Calculer l’écart débit − crédit | Prosperify Tasks | automatique | Soustraire le total des crédits du total des débits. L’écart doit être nul. Aucun écart ne peut être compensé automatiquement. |
| 26 | Comparer aux précédents validés | Prosperify Tasks | automatique | Rechercher une imputation habituelle justifiée. Une pièce nouvelle, incertaine ou corrigée passe en revue individuelle. Les critères précis sont à confirmer. |
| 27 | Regrouper les cas habituels | Prosperify Tasks | automatique | Constituer un lot cohérent du même dossier et de la même période. Conserver l’identité de chaque pièce. |
| 28 | Afficher le détail du lot | Prosperify Tasks | automatique | Présenter les écritures, leur justification et un accès aux pièces. Permettre le retrait d’une ligne avant décision. |
| 29 | Détailler les écarts détectés | Prosperify Tasks | automatique | Présenter au comptable les lignes en cause, l’écart calculé et les éléments attendus avant reprise. |
| 30 | Signaler le cas à CPT-14 | Prosperify Tasks | automatique | Faire apparaître les imputations nouvelles et les cas à confirmer dans les points d’attention. Ne rien valider automatiquement. |
| 31 | Vérifier la date du justificatif | Comptable | à préciser | Comparer la date d’origine à la période clôturée. Ne pas modifier le justificatif ni les écritures historiques. |
| 32 | Examiner le rattachement proposé | Comptable | à préciser | Vérifier la période ouverte proposée au regard du dossier. En l’absence de solution acceptable, mettre le traitement en attente. |
| 33 | Confirmer la période ouverte | Comptable | à préciser | Consigner le rattachement retenu et son motif en préservant la date d’origine. Cette décision ne valide pas l’écriture. |
| 34 | Motiver la mise en attente | Comptable | à préciser | Indiquer la raison du blocage ou la décision complémentaire nécessaire. Ne pas rouvrir de période. |
| 35 | Localiser l’erreur signalée | Comptable | à préciser | Vérifier les écarts ou le motif relevé en revue individuelle. Distinguer une mauvaise imputation d’une information manquante. |
| 36 | Corriger les lignes du projet | Comptable | à préciser | Corriger le compte, le journal, la ventilation ou la TVA selon les justificatifs. Conserver la version précédente. |
| 37 | Justifier la correction | Comptable | à préciser | Enregistrer le motif de la correction et sa source. Toute règle réutilisable reste explicite, limitée au dossier, versionnée et révocable. Retour aux contrôles puis revue individuelle. |
| 38 | Préciser l’élément manquant | Comptable | à préciser | Indiquer la donnée, la pièce ou l’arbitrage à obtenir. Conserver le projet en attente et hors export. |
| 39 | Examiner les écritures du lot | Comptable | à préciser | Consulter les imputations habituelles et leurs justificatifs. Repérer toute pièce à extraire avant validation. |
| 40 | Valider le lot retenu | Comptable | à préciser | Approuver explicitement les seules écritures sélectionnées. Conserver le détail de chaque décision et la référence du lot. |
| 41 | Retirer l’écriture du lot | Comptable | à préciser | Traiter cette écriture individuellement. La validation du lot ne s’y applique pas. |
| 42 | Comparer la proposition à la pièce | Comptable | à préciser | Ouvrir l’original, relire la référence, les montants et la date. Examiner le précédent invoqué ou le motif de nouveauté. |
| 43 | Vérifier le journal, les comptes et la TVA | Comptable | à préciser | Apprécier chaque imputation et la justification. Contrôler le rattachement et tenir compte des corrections apportées. |
| 44 | Valider l’écriture individuellement | Comptable | à préciser | Approuver la version contrôlée de cette seule écriture en conservant la référence du justificatif. |
| 45 | Motiver le refus de l’écriture | Comptable | à préciser | Préciser le motif de rejet et conserver la pièce. L’écriture reste exclue de la sélection pour export. |
| 46 | Identifier chaque écriture approuvée | Prosperify • Suivi des écritures | automatique | Relier chaque écriture à sa version validée et au mode de validation, en lot ou à l’unité. Garder la référence du lot le cas échéant. |
| 47 | Marquer l’écriture comme validée | Prosperify • Suivi des écritures | automatique | Réserver le statut validé aux seules écritures explicitement approuvées par le comptable. |
| 48 | Horodater la décision du comptable | Prosperify • Suivi des écritures | automatique | Rattacher la décision à son auteur et à son horodatage. Identifier le dossier et la version de l’écriture ou de la pièce concernée. |
| 49 | Enregistrer la décision et son motif | Prosperify • Suivi des écritures | automatique | Conserver le statut, le motif éventuel, la référence de la pièce et le détail des éventuelles corrections dans la piste d’audit. |
| 50 | Relier la preuve au dossier | Prosperify • Suivi des écritures | automatique | Conserver le lien entre justificatif, historique de la proposition et décision du comptable. Respecter les droits d’accès du dossier. |
| 51 | Autoriser la sélection dans CPT-13 | Prosperify • Suivi des écritures | automatique | Rendre uniquement la version approuvée éligible à l’export. La constitution du fichier et le contrôle de doublon à l’export appartiennent à CPT-13. |
| 52 | Associer le motif à la pièce | Prosperify • Suivi des écritures | automatique | Enregistrer le point restant à résoudre pour le dossier et la pièce concernés. |
| 53 | Mettre la pièce en attente | Prosperify • Suivi des écritures | automatique | Le statut vise la pièce concernée sans bloquer les autres écritures du dossier. |
| 54 | Conserver la pièce à régulariser | Prosperify • Suivi des écritures | automatique | Maintenir la pièce hors export. Après régularisation, reprendre la préparation sur les nouvelles informations. |
| 55 | Associer le motif de refus au projet | Prosperify • Suivi des écritures | automatique | Conserver la raison indiquée par le comptable sans supprimer la proposition ni la pièce. |
| 56 | Marquer l’écriture comme refusée | Prosperify • Suivi des écritures | automatique | Ne pas retenir la version refusée pour l’export. |
| 57 | Exclure le projet de l’export | Prosperify • Suivi des écritures | automatique | Aucune écriture refusée ne peut être retenue par CPT-13. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès autorisé ? | Oui : 02 Ouvrir la pièce d’origine ; Non : 08 Tracer le refus d’accès |
| Pièce exploitable ? | Oui : 04 Charger les règles du dossier ; Non : 09 Transmettre le motif à DOC-10 |
| Période ouverte ? | Oui : 07 Retenir la période d’origine ; Non : 10 Proposer une période ouverte |
| Contrôles réussis ? | Oui : 26 Comparer aux précédents validés ; Non : 29 Détailler les écarts détectés |
| Lot autorisé ? | Oui : 27 Regrouper les cas habituels ; Non : 30 Signaler le cas à CPT-14 |
| Pièce retenue ? | Oui : 40 Valider le lot retenu ; Non : 41 Retirer l’écriture du lot |
| Jonction | 48 Horodater la décision du comptable |
| Quel statut ? | Refusée : 57 Exclure le projet de l’export ; Validée : 51 Autoriser la sélection dans CPT-13 ; En attente : 54 Conserver la pièce à régulariser |
| À corriger ? | Oui : 35 Localiser l’erreur signalée ; Non : À valider ? |
| À valider ? | Accord : 44 Valider l’écriture individuellement ; Refus : 45 Motiver le refus de l’écriture |
| Correction possible ? | Oui : 36 Corriger les lignes du projet ; Non : 38 Préciser l’élément manquant |
| Report accepté ? | Oui : 33 Confirmer la période ouverte ; Non : 34 Motiver la mise en attente |

**Fins possibles :** Accès refusé, En attente, Pièce à revoir, Projet refusé, Prête à exporter.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-13 Exporter les écritures comptables validées | Écritures rejetées avant import |
| reçoit de | DOC-04 Classer et archiver les documents | Justificatif comptable archivé |
| reçoit de | CPT-10 Contrôler les factures fournisseurs | Facture fournisseur vérifiée |
| reçoit de | CPT-15 Suivre les avoirs fournisseurs jusqu’au règlement | Avoir fournisseur validé |
| reçoit de | CPT-16 Vérifier l’intégration des écritures après export | Écritures rejetées à corriger |
| reçoit de | CPT-07 Préparer la facturation clients | Facture client émise |
| reçoit de | CPT-09 Contrôler les notes de frais | Note de frais approuvée |
| reçoit de | RH-03 Préparer les variables de paie | Journal de paie approuvé |
| reçoit de | RH-14 Contrôler la paie avant clôture | Journal de paie à accès restreint |
| reçoit de | RH-24 Suivre la DSN et les retours des organismes | Accusé, comptes rendus et corrections suivis |
| envoie à | DOC-10 Traiter les exceptions documentaires | Pièce comptable illisible |
| envoie à | CPT-14 Suivre les points d'attention de pré-comptabilité | Compte comptable à vérifier |
| envoie à | CPT-13 Exporter les écritures comptables validées | Écritures comptables validées |
| envoie à | FIN-14 Analyser la marge par activité | Produits et charges par activité |

## Documents disponibles dans le dépôt

915 fichiers, tous listés dans [`3-documents/CPT-01.csv`](../3-documents/CPT-01.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Bulletin de paie | 108 | 144 | 192 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document social/01-2026-Bulletin de paie S01-Corentin Valsières.pdf>) |
| Fournisseur | Facture | 100 | 120 | 100 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/01-2026-Facture F001-SARL Térébinthe Bétons Monaco.pdf>) |
| Interne | Déclaration aux Caisses Sociales | 13 | 13 | 13 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document social/01-2026-Déclaration aux Caisses Sociales.pdf>) |
| Interne | Fichier d’écritures et liste de contrôle | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Fichier d’écritures et liste de contrôle.pdf>) |
| Interne | Journal de paie | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document social/01-2026-Journal de paie.pdf>) |
| Fournisseur | Avoir fournisseur | 5 | 6 | 5 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/03-2026-Avoir fournisseur F021-SARL Térébinthe Bétons Monaco.pdf>) |
| Interne | Feuille d’heures des chantiers | 0 | 0 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document social/01-2026-Feuille d’heures des chantiers.pdf>) |
| Interne | Journal de recettes du comptoir | 12 | 0 | 0 | [ouvrir](<../../minervia/clients/groupe-giraudi/Interne/Document comptable/01-2026-Journal de recettes du comptoir.pdf>) |
