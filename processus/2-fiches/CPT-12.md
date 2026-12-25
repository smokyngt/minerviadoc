# CPT-12 · Collecter les relevés bancaires multi-comptes

| | |
|---|---|
| Déclencheur | Collecte nocturne |
| Résultat attendu | Relevés et opérations importés par client, banque, compte et période |
| Qui agit | Gestionnaire des flux bancaires |
| Qui décide | Gestionnaire des flux bancaires |
| Outils cités | EBICS / camt.053 / CFONB 120 / PDF |

**En bref :** Cibler les comptes → Collecter les relevés → Normaliser les opérations → Vérifier la couverture → Alimenter CPT-02

## Règle à respecter

Définir l’horaire de collecte, les banques attendues, les autorisations et les règles de reprise. Un flux en erreur ne doit pas bloquer les autres comptes.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Lire le calendrier et les comptes attendus | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Ouvrir le journal de collecte | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 03 | Constituer la liste des flux à traiter | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Consigner l’absence de collecte prévue | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Sélectionner le prochain compte | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 06 | Identifier le client et la banque | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 07 | Vérifier le mandat de lecture actif | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 08 | Retrouver la dernière collecte réussie | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Déduire la période à couvrir | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 10 | Identifier le canal autorisé | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 11 | Récupérer le relevé via EBICS | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 12 | Journaliser le défaut de mandat | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 13 | Récupérer le PDF du canal autorisé | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 14 | Vérifier la réception du fichier | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 15 | Conserver le relevé original | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Calculer l’empreinte du fichier | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 17 | Reconnaître le format du relevé | Prosperify Tasks | règle | Sélectionner le lecteur camt.053, CFONB 120 ou PDF en fonction du fichier reçu et du profil bancaire. Décomposition cible à confirmer avec le métier. |
| 18 | Extraire le compte et les dates du relevé | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 19 | Comparer le compte au mandat du client | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 20 | Noter l’absence ou l’erreur de lecture | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 21 | Isoler le fichier non pris en charge | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 22 | Contrôler la continuité des périodes | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 23 | Comparer l’empreinte aux imports antérieurs | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 24 | Extraire les mouvements et les soldes | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 25 | Normaliser les dates, devises et montants | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 26 | Repérer les lignes ambiguës du PDF | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 27 | Isoler le fichier hors périmètre | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 28 | Tracer le doublon sans nouvel import | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 29 | Additionner les débits et les crédits | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 30 | Rapprocher le solde initial du solde précédent | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 31 | Contrôler le solde final | Prosperify Tasks | calcul | Comparer le solde annoncé au solde d’ouverture augmenté des crédits et diminué des débits selon le sens du relevé. Décomposition cible à confirmer avec le métier. |
| 32 | Repérer les opérations déjà importées | Prosperify Tasks | règle | Comparer les références bancaires disponibles. Ne pas supprimer deux opérations distinctes sur le seul critère du montant. Décomposition cible à confirmer avec le métier. |
| 33 | Examiner les ruptures et les doublons douteux | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 34 | Préparer les seules opérations nouvelles | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 35 | Conserver le détail des écarts | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 36 | Consulter le journal du compte | Gestionnaire des flux bancaires | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Qualifier la cause du blocage | Gestionnaire des flux bancaires | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Solliciter la correction du flux ou du mandat | Gestionnaire des flux bancaires | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Vérifier la preuve de régularisation | Gestionnaire des flux bancaires | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Remettre le compte dans la file de collecte | Gestionnaire des flux bancaires | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Laisser le flux en anomalie | Gestionnaire des flux bancaires | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Réserver la référence du lot | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 43 | Recontrôler l’unicité avant écriture | Prosperify • Import et suivi | règle | Décomposition cible à confirmer avec le métier. |
| 44 | Importer les opérations du compte | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 45 | Comparer les lignes préparées et importées | Prosperify • Import et suivi | calcul | Décomposition cible à confirmer avec le métier. |
| 46 | Enregistrer la dernière période réussie | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 47 | Mettre les opérations à disposition de CPT-02 | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 48 | Documenter le conflit de lot | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 49 | Isoler le lot incomplet sans le republier | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 50 | Enregistrer le statut du flux courant | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 51 | Associer les volumes et les motifs d’erreur | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 52 | Vérifier les comptes restant à traiter | Prosperify • Import et suivi | règle | Décomposition cible à confirmer avec le métier. |
| 53 | Comparer les comptes attendus aux flux reçus | Prosperify • Import et suivi | calcul | Décomposition cible à confirmer avec le métier. |
| 54 | Produire le bilan par client et banque | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |
| 55 | Alerter sur les comptes non couverts | Prosperify • Import et suivi | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Flux attendu ? | Oui : 05 Sélectionner le prochain compte ; Non : 04 Consigner l’absence de collecte prévue |
| Lecture autorisée ? | Oui : 08 Retrouver la dernière collecte réussie ; Non : 12 Journaliser le défaut de mandat |
| Flux bancaire ? | Oui : 11 Récupérer le relevé via EBICS ; PDF : 13 Récupérer le PDF du canal autorisé |
| Fichier lisible ? | Oui : 15 Conserver le relevé original ; Non : 20 Noter l’absence ou l’erreur de lecture |
| Anomalie levée ? | Oui : 39 Vérifier la preuve de régularisation ; Non : 41 Laisser le flux en anomalie |
| Autre compte ? | Oui : 05 Sélectionner le prochain compte ; Non : 53 Comparer les comptes attendus aux flux reçus |
| Collecte complète ? | Oui : Flux intégrés ; Non : 55 Alerter sur les comptes non couverts |
| Format reconnu ? | Oui : 18 Extraire le compte et les dates du relevé ; Non : 21 Isoler le fichier non pris en charge |
| Compte conforme ? | Oui : 22 Contrôler la continuité des périodes ; Non : 27 Isoler le fichier hors périmètre |
| Déjà importé ? | Oui : 28 Tracer le doublon sans nouvel import ; Non : 24 Extraire les mouvements et les soldes |
| Flux fiable ? | Oui : 34 Préparer les seules opérations nouvelles ; Non : 35 Conserver le détail des écarts |
| Import permis ? | Oui : 44 Importer les opérations du compte ; Non : 48 Documenter le conflit de lot |
| Import complet ? | Oui : 46 Enregistrer la dernière période réussie ; Non : 49 Isoler le lot incomplet sans le republier |

**Fins possibles :** Aucun flux, Bilan partiel, Flux intégrés.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| envoie à | CPT-02 Préparer les rapprochements bancaires | Relevés par compte bancaire |
| envoie à | CPT-04 Préparer la clôture annuelle | Dernier relevé bancaire |

## Documents disponibles dans le dépôt

234 fichiers, tous listés dans [`3-documents/CPT-12.csv`](../3-documents/CPT-12.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Relevé bancaire | 36 | 108 | 72 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document bancaire/01-2026-Relevé bancaire BNP 01.pdf>) |
| Interne | Relevé d’identité bancaire | 3 | 9 | 6 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document bancaire/Relevé d’identité bancaire BNP 01.pdf>) |
