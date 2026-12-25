# CPT-18 · Instruire les avoirs clients

**Entreprise et affaire choisies :** `jb-pastor`, chaîne `C003` (Hôtel Eaurive)
**Pourquoi ce cas :** le client rend une porte sur deux, donc l'avoir ne porte que sur une partie de la facture.

## 1. Documents lus

Tous sont dans `minervia/clients/jb-pastor/`. Les quatre premiers sont dans `Client/C03 - Hôtel Eaurive/`.

| Document | Fichier | Ce qu'on y lit |
|---|---|---|
| Facture | `Document comptable/01-2026-Facture C003-Hôtel Eaurive.pdf` | BF26-0002 du 14/01/2026 ; 2 portes MS-PLE à 597,80 € HT ; total 11 261,74 € TTC |
| Bon de livraison | `Document comptable/01-2026-Bon de livraison C003-Hôtel Eaurive.pdf` | BL26-0003 du 13/01/2026 ; 2 portes, lot LP2511-MSPLE |
| Bon de retour (scan) | `Document logistique/01-2026-Bon de retour C003-Hôtel Eaurive.pdf` | RET26-0003 du 16/01/2026 ; 1 porte rendue, même lot ; cadre voilé ; avoir à établir de 717,36 € TTC |
| Avoir client | `Document comptable/01-2026-Avoir client C003-Hôtel Eaurive.pdf` | BA26-0001 du 21/01/2026 ; 1 porte ; 597,80 € HT, 119,56 € de TVA, 717,36 € TTC |
| Relevé bancaire | `Interne/Document bancaire/03-2026-Relevé bancaire CFM 01.pdf` | 02/03/2026 : 10 544,38 € reçus de l'Hôtel Eaurive |

## 2. Étapes

La fiche ne donne pas le mode des étapes 01 à 13 : il est proposé ici.

| N° | Étape | Document lu | Donnée ou contrôle | Résultat sur ce cas | Mode |
|---|---|---|---|---|---|
| 01 | Vérifier identité, périmètre et droits de lecture | manque | droits de l'utilisateur sur le dossier | non vérifiable : aucun document ne liste les droits | règle (proposé) |
| 02 | Rapprocher la demande de la facture | Bon de retour, facture, bon de livraison | client, article, lot, facture citée | MS-PLE et lot LP2511-MSPLE concordent | automatique (proposé) |
| 03 | Déduire les avoirs déjà émis | `index.csv`, chaîne `C003` | autres avoirs sur BF26-0002 | aucun autre avoir | calcul (proposé) |
| 04 | Recalculer les lignes concernées | Facture, bon de retour | quantité rendue × prix facturé, puis TVA | 1 × 597,80 = 597,80 € HT ; TVA 20 % = 119,56 € ; 717,36 € TTC | calcul (proposé) |
| 05 | Figer les pièces et numéroter la version | manque | numéro de version du dossier | aucune version notée | automatique (proposé) |
| 06 | Tracer le refus sans ouvrir le dossier | – | – | non joué | automatique (proposé) |
| 07 | Vérifier mandat et délégation à la date du visa | manque | liste des personnes habilitées | non vérifiable | règle (proposé) |
| 08 | Examiner les preuves et les écarts signalés | Bon de retour, facture | quantité rendue ≤ quantité facturée | 1 porte sur 2, défaut constaté (cadre voilé de 6 mm), retour accepté au dépôt par Rémy Escorail | humain (proposé) |
| 09 | Statuer sur la version présentée | manque | décision du responsable facturation | l'avoir est émis ; le bon de retour l'annonce, mais aucun visa du responsable facturation n'existe | humain (proposé) |
| 10 | Lier la décision au dossier et à sa version | manque | trace de la décision | aucune trace | automatique (proposé) |
| 11 | Réaffecter à une personne habilitée | – | – | non joué | humain (proposé) |
| 12 | Bloquer le dépassement et revoir les imputations | – | – | non joué : l'avoir est inférieur à la facture | règle (proposé) |
| 13 | Motiver le refus et désigner le responsable du retour | – | – | non joué | humain (proposé) |
| 14 | Revérifier droits et version approuvée | manque | version visée | non vérifiable | automatique |
| 15 | Rechercher une remise de la même version | `index.csv` | doublon du numéro BA26-0001 | numéro unique | automatique |
| 16 | Remettre le résultat au destinataire autorisé | Avoir client | avoir adressé au client | BA26-0001 au nom de l'Hôtel Eaurive SARL ; preuve d'envoi : manque | automatique |
| 17 | Journaliser la version, la date et la preuve | manque | journal des remises | aucun journal | automatique |
| 18 | Suspendre la remise et invalider le visa | – | – | non joué | automatique |
| 19 | Consulter le retour cible sans renvoyer | – | – | non joué | automatique |
| 20 | Interroger la cible avant toute nouvelle tentative | – | – | non joué | automatique |

## 3. Questions

| Question | Réponse sur ce cas | Preuve |
|---|---|---|
| Accès permis ? | supposé oui | manque |
| Mandat valide ? | supposé oui | manque |
| Montant disponible ? | oui | avoir 717,36 € pour une facture de 11 261,74 € |
| Visa accordé ? | oui, car l'avoir est émis | manque : pas de visa écrit |
| Visa à jour ? | non vérifiable | manque |
| Envoi inédit ? | oui | un seul avoir dans la chaîne |
| Preuve reçue ? | en partie | le client a payé 10 544,38 € = 11 261,74 − 717,36 : il a déduit l'avoir |

## 4. Bilan

- **L'outil fait seul :** relier le retour à la facture, recalculer l'avoir, chercher un doublon, vérifier le paiement net.
- **Reste humain :** accepter le retour et autoriser l'avoir.
- **Manque :** droits d'accès, liste des personnes habilitées, visa écrit, journal des envois.
- **Doutes :** les modes 01 à 13 sont des propositions à valider.
