# CPT-13 · Exporter les écritures comptables validées

| | |
|---|---|
| Déclencheur | Export demandé |
| Résultat attendu | Fichier d'import des seules écritures approuvées |
| Qui agit | Comptable habilité |
| Qui décide | Comptable habilité |
| Outils cités | Logiciel de production / format dit FEC à qualifier |

**En bref :** Sélectionner les accords → Figer le lot → Convertir les écritures → Vérifier les exclusions → Remettre le fichier et le manifeste

## Règle à respecter

Qualifier le format réel avec l’éditeur et les règles de réexport. La mention « FEC » de la maquette ne garantit pas la conformité à un FEC réglementaire.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Identifier le dossier et la période | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Contrôler l’habilitation d’export | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 03 | Identifier le logiciel de production | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Lire le profil d’import validé | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 05 | Vérifier la version du profil | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 06 | Enregistrer la tentative refusée | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 07 | Signaler le paramétrage manquant | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 08 | Lister les propositions de CPT-01 | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Exclure les écritures en attente ou refusées | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 10 | Vérifier l’identité du valideur | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 11 | Comparer la version courante à la version visée | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 12 | Écarter les écritures modifiées après le visa | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 13 | Consigner les références exclues et leur motif | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 14 | Rechercher les versions déjà exportées | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 15 | Retirer les doublons du lot | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 16 | Compter les écritures éligibles | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 17 | Attribuer un identifiant unique au lot | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 18 | Figer la liste des versions candidates | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 19 | Contrôler les codes journaux et comptes | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 20 | Vérifier les dates, devises et références | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 21 | Comparer les débits et crédits par écriture | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 22 | Produire le relevé des exclusions | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 23 | Isoler les lignes en anomalie | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 24 | Appliquer la correspondance des champs | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 25 | Convertir les dates et les décimales | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 26 | Contrôler les longueurs et champs obligatoires | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 27 | Générer le fichier provisoire | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 28 | Relire le fichier dans le format cible | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 29 | Comparer le nombre d’écritures et de lignes | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 30 | Rapprocher les totaux relus du lot validé | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 31 | Détailler les écarts de format | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 32 | Examiner le rapport des rejets | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Distinguer erreur de donnée et erreur de format | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Renvoyer les écritures concernées à CPT-01 | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Vérifier la nouvelle approbation | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Demander une nouvelle sélection | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Faire requalifier le profil d’import | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Maintenir les lignes hors export | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Vérifier la société et la destination | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Consulter les écritures retenues et exclues | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Comparer les totaux au dossier approuvé | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Autoriser la mise à disposition du fichier | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Consigner le motif du refus | Comptable habilité | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Réserver les versions pour cet export | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 45 | Contrôler une dernière fois les visas | Prosperify • Production du fichier | règle | Décomposition cible à confirmer avec le métier. |
| 46 | Rechercher un export simultané | Prosperify • Production du fichier | règle | Décomposition cible à confirmer avec le métier. |
| 47 | Calculer l’empreinte du fichier | Prosperify • Production du fichier | calcul | Décomposition cible à confirmer avec le métier. |
| 48 | Déposer le fichier dans l’espace autorisé | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 49 | Vérifier le résultat du dépôt | Prosperify • Production du fichier | règle | Décomposition cible à confirmer avec le métier. |
| 50 | Libérer la réservation et invalider le fichier | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 51 | Geler la reprise pour éviter un doublon | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 52 | Conserver la référence de dépôt | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 53 | Vérifier la présence du fichier à destination | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 54 | Comparer l’empreinte à celle du lot | Prosperify • Production du fichier | calcul | Décomposition cible à confirmer avec le métier. |
| 55 | Signaler la remise incertaine sans réémettre | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 56 | Tracer les versions remises et le destinataire | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 57 | Enregistrer le profil, l’empreinte et les totaux | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 58 | Associer les visas et le rapport d’exclusion | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 59 | Marquer les seules écritures remises comme exportées | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |
| 60 | Conserver le compte rendu du lot | Prosperify • Production du fichier | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Accès permis ? | Oui : 03 Identifier le logiciel de production ; Non : 06 Enregistrer la tentative refusée |
| Profil confirmé ? | Oui : 08 Lister les propositions de CPT-01 ; Non : 07 Signaler le paramétrage manquant |
| Lot non vide ? | Oui : 17 Attribuer un identifiant unique au lot ; Non : 22 Produire le relevé des exclusions |
| Lot conforme ? | Oui : 24 Appliquer la correspondance des champs ; Non : 23 Isoler les lignes en anomalie |
| Profil en cause ? | Oui : 37 Faire requalifier le profil d’import ; Non : 34 Renvoyer les écritures concernées à CPT-01 |
| Nouveau visa ? | Oui : 36 Demander une nouvelle sélection ; Non : 38 Maintenir les lignes hors export |
| Lecture conforme ? | Oui : 39 Vérifier la société et la destination ; Non : 31 Détailler les écarts de format |
| Publication permise ? | Oui : 42 Autoriser la mise à disposition du fichier ; Non : 43 Consigner le motif du refus |
| Lot inchangé ? | Oui : 47 Calculer l’empreinte du fichier ; Non : 50 Libérer la réservation et invalider le fichier |
| Dépôt confirmé ? | Oui : 56 Tracer les versions remises et le destinataire ; Non : 51 Geler la reprise pour éviter un doublon |
| Identité confirmée ? | Oui : 56 Tracer les versions remises et le destinataire ; Non : 55 Signaler la remise incertaine sans réémettre |

**Fins possibles :** Aucun export, Export refusé, Fichier remis, Format à définir, Lot refusé, Profil suspendu, Remise à vérifier, Visa attendu.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | CPT-01 Préparer la saisie comptable | Écritures comptables validées |
| envoie à | CPT-01 Préparer la saisie comptable | Écritures rejetées avant import |
| envoie à | CPT-16 Vérifier l’intégration des écritures après export | Fichier d’écritures et liste de contrôle |

## Documents disponibles dans le dépôt

36 fichiers, tous listés dans [`3-documents/CPT-13.csv`](../3-documents/CPT-13.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Interne | Fichier d’écritures et liste de contrôle | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Fichier d’écritures et liste de contrôle.pdf>) |
