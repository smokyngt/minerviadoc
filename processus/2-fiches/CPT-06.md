# CPT-06 · Préparer les autres déclarations fiscales

| | |
|---|---|
| Déclencheur | Revue fiscale |
| Résultat attendu | Échéances et dossiers de déclaration |
| Qui agit | Fiscaliste, Responsable fiscal |
| Qui décide | Responsable fiscal |
| Outils cités | Sage 100 / Loop / API fiscale à qualifier |

**En bref :** Identifier l’obligation → Réunir les états → Calculer les bases → Vérifier et faire viser → Remettre le dossier déclaratif

## Règle à respecter

Renseigner les obligations locales, les échéances et les formulaires applicables. Le dossier s’arrête au visa préalable au dépôt. Aucune API fiscale n’est présumée.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Lire le portefeuille d’entités | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Sélectionner la juridiction | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 03 | Recenser les obligations hors TVA | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Vérifier la validité du calendrier fiscal | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 05 | Identifier la période de référence | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 06 | Appliquer les critères d’assujettissement validés | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 07 | Signaler le calendrier à actualiser | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Établir la fiche de l’obligation | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Identifier les obligations applicables | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 10 | Déterminer la date limite paramétrée | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 11 | Comparer l’échéance à la date du jour | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 12 | Planifier les jalons internes | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 13 | Documenter les critères incertains | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 14 | Soumettre l’exclusion au fiscaliste | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 15 | Alerter le responsable fiscal | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Identifier le formulaire en vigueur | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 17 | Rassembler les états de CPT-04 si requis | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 18 | Extraire les écritures de la période | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 19 | Lire les déclarations antérieures | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 20 | Rassembler les justificatifs spécifiques | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 21 | Contrôler la conformité du périmètre | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 22 | Indexer les éléments de calcul | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 23 | Établir la liste des éléments absents | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 24 | Rattacher les comptes aux rubriques | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 25 | Constituer les bases déclaratives | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 26 | Appliquer les retraitements documentés | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 27 | Calculer les montants selon les règles validées | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 28 | Rapprocher le projet des comptes | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 29 | Mesurer les variations par rapport à N-1 | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 30 | Isoler les variations à expliquer | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 31 | Constituer le projet de déclaration | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 32 | Examiner les critères d’assujettissement | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Vérifier les sources réglementaires applicables | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Justifier la décision d’assujettissement | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Confirmer la date limite et les jalons | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Demander une expertise complémentaire | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Archiver le motif d’exclusion | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Qualifier le point bloquant | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Solliciter le détenteur des justificatifs | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Vérifier les corrections obtenues | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Demander une nouvelle préparation | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Suivre l’échéance en attente | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Vérifier les bases et les retraitements | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Justifier les écarts significatifs | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Contrôler les mentions du formulaire | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Signer la feuille de revue | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Consigner les anomalies | Fiscaliste | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Relire les choix et les hypothèses | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 49 | Examiner les pièces probantes | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 50 | Approuver la version avant dépôt | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 51 | Motiver les réserves | Responsable fiscal | humain | Décomposition cible à confirmer avec le métier. |
| 52 | Figer la version approuvée | Prosperify • Suivi des échéances | automatique | Décomposition cible à confirmer avec le métier. |
| 53 | Associer le visa au dossier | Prosperify • Suivi des échéances | automatique | Décomposition cible à confirmer avec le métier. |
| 54 | Actualiser le calendrier de dépôt | Prosperify • Suivi des échéances | automatique | Décomposition cible à confirmer avec le métier. |
| 55 | Transmettre au déposant habilité | Prosperify • Suivi des échéances | automatique | Le statut prêt au dépôt ne vaut ni dépôt réalisé ni réception d’un accusé. Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Calendrier fiable ? | Oui : 05 Identifier la période de référence ; Non : 07 Signaler le calendrier à actualiser |
| Cas certain ? | Oui : 09 Identifier les obligations applicables ; Non : 13 Documenter les critères incertains |
| Conclusion établie ? | Oui : 34 Justifier la décision d’assujettissement ; Non : 36 Demander une expertise complémentaire |
| Obligation retenue ? | Oui : 35 Confirmer la date limite et les jalons ; Non : 37 Archiver le motif d’exclusion |
| Dossier complet ? | Oui : 22 Indexer les éléments de calcul ; Non : 23 Établir la liste des éléments absents |
| Compléments reçus ? | Oui : 40 Vérifier les corrections obtenues ; Non : 42 Suivre l’échéance en attente |
| Dossier défendable ? | Oui : 46 Signer la feuille de revue ; Non : 47 Consigner les anomalies |
| Accord formel ? | Oui : 50 Approuver la version avant dépôt ; Non : 51 Motiver les réserves |
| Applicable ? | Oui : 10 Déterminer la date limite paramétrée ; Non : 14 Soumettre l’exclusion au fiscaliste |
| Délai suffisant ? | Oui : 12 Planifier les jalons internes ; Non : 15 Alerter le responsable fiscal |

**Fins possibles :** Avis attendu, Dates à valider, Dossier incomplet, Non applicable, Prêt au dépôt.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-04 Préparer la clôture annuelle | Comptes annuels pour les déclarations |

## Documents disponibles dans le dépôt

6 fichiers, tous listés dans [`3-documents/CPT-06.csv`](../3-documents/CPT-06.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Autres déclarations fiscales | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document fiscal/2026-Autres déclarations fiscales.pdf>) |
| Interne | Déclaration annuelle des rémunérations | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document fiscal/2026-Déclaration annuelle des rémunérations.pdf>) |
