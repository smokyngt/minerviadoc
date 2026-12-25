# CPT-10 · Contrôler les factures fournisseurs

| | |
|---|---|
| Déclencheur | Facture reçue |
| Résultat attendu | Écarts commande-réception-facture |
| Qui agit | Achats et réception, Comptable fournisseurs, Approbateur du paiement |
| Qui décide | Approbateur du paiement |
| Outils cités | SAP / Sage 100 / Odoo |

**En bref :** Identifier la facture → Écarter les doublons → Vérifier commande et réception → Arbitrer les écarts → Tracer le statut de la facture

## Règle à respecter

Confirmer les tolérances, les catégories sans commande et les délégations. Le visa comptable ne déclenche aucun virement.

**Si une pièce change en cours de route :** Les sources sont-elles identiques à celles validées ? Si non, nommer la pièce modifiée, suspendre la remise et faire reprendre la revue par le responsable de décision.

## Étapes à mapper

Une ligne ici = une ligne dans le résultat. Le numéro sert de repère dans le résultat.

| N° | Étape | Acteur | Mode | Précision |
|---|---|---|---|---|
| 01 | Conserver la référence de la pièce | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 02 | Identifier l’entité facturée | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 03 | Rechercher le fournisseur dans le référentiel | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 04 | Contrôler la référence et la devise | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 05 | Détecter facture ou avoir | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 06 | Rechercher un doublon de pièce | Prosperify Tasks | règle | Comparer tiers, numéro normalisé, date, devise et montant. Contrôler également les références de paiement antérieures. Décomposition cible à confirmer avec le métier. |
| 07 | Vérifier le calcul HT, TVA et TTC | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 08 | Rassembler les indices de doublon | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 09 | Rechercher la commande citée | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 10 | Comparer l’entité et le fournisseur | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 11 | Lire les lignes de commande | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 12 | Récupérer les réceptions et retours | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 13 | Déduire les quantités déjà facturées | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 14 | Rattacher la facture aux lignes ouvertes | Prosperify Tasks | règle | Décomposition cible à confirmer avec le métier. |
| 15 | Identifier la catégorie hors commande | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 16 | Recenser les lignes ambiguës | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 17 | Calculer la quantité nette réceptionnée | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 18 | Déterminer le reliquat facturable | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 19 | Comparer les quantités facturées au reliquat | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 20 | Comparer les prix unitaires nets | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 21 | Vérifier remises et frais annexes | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 22 | Chiffrer les écarts par ligne | Prosperify Tasks | calcul | Décomposition cible à confirmer avec le métier. |
| 23 | Appliquer les tolérances validées | Prosperify Tasks | règle | Distinguer seuil en valeur, seuil en pourcentage et nature de l’écart. Une absence de réception exige une analyse. Décomposition cible à confirmer avec le métier. |
| 24 | Produire le détail des écarts | Prosperify Tasks | automatique | Décomposition cible à confirmer avec le métier. |
| 25 | Vérifier si la catégorie dispense de commande | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 26 | Rapprocher la pièce du contrat | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 27 | Confirmer le service fait | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 28 | Obtenir le visa sur la dépense hors commande | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 29 | Conserver la justification de l’exception | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 30 | Demander la référence manquante | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 31 | Bloquer la facture hors commande | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 32 | Examiner les lignes en écart | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 33 | Vérifier le bon de livraison ou le service fait | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 34 | Identifier l’origine de la différence | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 35 | Vérifier la délégation de l’approbateur | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 36 | Documenter le montant et le motif acceptés | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 37 | Demander une correction ou un avoir | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 38 | Maintenir le blocage de la facture | Achats et réception | humain | Décomposition cible à confirmer avec le métier. |
| 39 | Comparer la facture aux pièces déjà traitées | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 40 | Vérifier les paiements antérieurs | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 41 | Confirmer l’identité du fournisseur | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 42 | Recalculer les montants de la pièce | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 43 | Tracer la levée de l’alerte | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 44 | Relier la pièce déjà traitée | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 45 | Demander une facture corrigée | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 46 | Vérifier l’identité du tiers et les totaux | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 47 | Examiner la commande ou la dispense | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 48 | Contrôler les visas d’écart | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 49 | Vérifier les coordonnées de règlement | Comptable fournisseurs | humain | Toute modification de coordonnées fait l’objet du circuit de vérification indépendant prévu par l’entreprise. Décomposition cible à confirmer avec le métier. |
| 50 | Valider la facture et son échéance | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 51 | Décrire les contrôles à reprendre | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 52 | Demander une vérification indépendante | Comptable fournisseurs | humain | Décomposition cible à confirmer avec le métier. |
| 53 | Contrôler sa délégation de paiement | Approbateur du paiement | humain | Décomposition cible à confirmer avec le métier. |
| 54 | Vérifier le bénéficiaire et le montant net | Approbateur du paiement | humain | Décomposition cible à confirmer avec le métier. |
| 55 | Examiner les blocages encore actifs | Approbateur du paiement | humain | Décomposition cible à confirmer avec le métier. |
| 56 | Signer le bon à payer | Approbateur du paiement | humain | Décomposition cible à confirmer avec le métier. |
| 57 | Motiver le refus de paiement | Approbateur du paiement | humain | Décomposition cible à confirmer avec le métier. |
| 58 | Rattacher les deux visas à la même version | Prosperify • Suivi fournisseurs | automatique | Décomposition cible à confirmer avec le métier. |
| 59 | Contrôler l’absence de règlement concurrent | Prosperify • Suivi fournisseurs | règle | Décomposition cible à confirmer avec le métier. |
| 60 | Archiver le dossier de rapprochement | Prosperify • Suivi fournisseurs | automatique | Décomposition cible à confirmer avec le métier. |
| 61 | Transmettre le bon à payer à la trésorerie | Prosperify • Suivi fournisseurs | automatique | Décomposition cible à confirmer avec le métier. |
| 62 | Bloquer la transmission | Prosperify • Suivi fournisseurs | automatique | Décomposition cible à confirmer avec le métier. |

## Questions qui changent la suite

| Question | Suite |
|---|---|
| Alerte détectée ? | Oui : 08 Rassembler les indices de doublon ; Non : 07 Vérifier le calcul HT, TVA et TTC |
| Doublon confirmé ? | Oui : 44 Relier la pièce déjà traitée ; Non : 41 Confirmer l’identité du fournisseur |
| Pièce régulière ? | Oui : 43 Tracer la levée de l’alerte ; Non : 45 Demander une facture corrigée |
| Commande trouvée ? | Oui : 10 Comparer l’entité et le fournisseur ; Non : 15 Identifier la catégorie hors commande |
| Liens certains ? | Oui : 17 Calculer la quantité nette réceptionnée ; Non : 16 Recenser les lignes ambiguës |
| Écart bloquant ? | Oui : 24 Produire le détail des écarts ; Non : 46 Vérifier l’identité du tiers et les totaux |
| Écart acceptable ? | Oui : 35 Vérifier la délégation de l’approbateur ; Non : 37 Demander une correction ou un avoir |
| Accord habilité ? | Oui : 36 Documenter le montant et le motif acceptés ; Non : 38 Maintenir le blocage de la facture |
| Dossier conforme ? | Oui : 49 Vérifier les coordonnées de règlement ; Non : 51 Décrire les contrôles à reprendre |
| Coordonnées sûres ? | Oui : 50 Valider la facture et son échéance ; Non : 52 Demander une vérification indépendante |
| Accord donné ? | Oui : 56 Signer le bon à payer ; Non : 57 Motiver le refus de paiement |
| Toujours payable ? | Oui : 60 Archiver le dossier de rapprochement ; Non : 62 Bloquer la transmission |
| Dispense prévue ? | Oui : 26 Rapprocher la pièce du contrat ; Non : 30 Demander la référence manquante |
| Visa obtenu ? | Oui : 29 Conserver la justification de l’exception ; Non : 31 Bloquer la facture hors commande |

**Fins possibles :** Accord refusé, Bon à payer, Commande requise, Doublon bloqué, Litige ouvert, Paiement bloqué, Pièce bloquée, Visa attendu, À contrôler, Écart à valider.

## Liens avec les autres processus

| Sens | Processus | Ce qui passe |
|---|---|---|
| reçoit de | DOC-03 Extraire les données des documents | Facture fournisseur · commande, lignes, quantités, prix HT et TVA |
| reçoit de | ACH-04 Préparer une commande | N° de commande et montant prévu |
| reçoit de | ACH-07 Instruire un changement de coordonnées bancaires | Résultat du contrôle du compte bancaire |
| reçoit de | SC-03 Suivre les livraisons | Bon de réception de la livraison |
| reçoit de | SC-06 Enregistrer une réception de marchandises | Quantité reçue par article |
| reçoit de | ACH-13 Attester le service fait pour un achat de prestation | Visa du demandeur sur le montant accepté |
| reçoit de | SC-14 Rapprocher les factures de fret | Frais acceptés et litiges transporteur |
| envoie à | CPT-01 Préparer la saisie comptable | Facture fournisseur vérifiée |
| envoie à | CPT-15 Suivre les avoirs fournisseurs jusqu’au règlement | Écart de facture et avoir à réclamer |
| envoie à | CPT-11 Suivre les immobilisations | Bien acheté, date et prix |
| envoie à | ACH-08 Contrôler les remises de fin d’année | Achats facturés après déductions |
| envoie à | RSE-01 Consolider les consommations d’énergie | Factures et relevés d’énergie |
| envoie à | FIN-10 Préparer une campagne de paiements | Factures à payer et dates limites |
| envoie à | ACH-10 Analyser les dépenses par catégorie | Montants facturés par fournisseur |

## Documents disponibles dans le dépôt

1201 fichiers, tous listés dans [`3-documents/CPT-10.csv`](../3-documents/CPT-10.csv).

| Dossier | Type | Giraudi | SIAMP-CEDAP | J.B. Pastor | Exemple |
|---|---|---|---|---|---|
| Fournisseur | Facture | 100 | 120 | 100 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/01-2026-Facture F001-SARL Térébinthe Bétons Monaco.pdf>) |
| Fournisseur | Bon de livraison | 85 | 108 | 100 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/01-2026-Bon de livraison F001-SARL Térébinthe Bétons Monaco.pdf>) |
| Fournisseur | Bon de réception | 85 | 108 | 100 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document logistique/01-2026-Bon de réception F001-SARL Térébinthe Bétons Monaco.pdf>) |
| Interne | Facture d’énergie | 13 | 13 | 13 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture d’énergie.pdf>) |
| Interne | Facture de loyer | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture de loyer LOY-26-01.pdf>) |
| Interne | Facture de péage | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture de péage.pdf>) |
| Interne | Facture de télécommunications | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture de télécommunications.pdf>) |
| Interne | Relevé de carte carburant | 12 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Relevé de carte carburant.pdf>) |
| Fournisseur | Bon de service | 15 | 12 | 0 | [ouvrir](<../../minervia/clients/siamp-cedap/Fournisseur/F14 - SARL Lauzière Logistique Monaco/Document comptable/02-2026-Bon de service F014-SARL Lauzière Logistique Monaco.pdf>) |
| Interne | Facture de fournitures de bureau | 0 | 12 | 12 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture de fournitures de bureau.jpg>) |
| Fournisseur | Demande d’avoir | 5 | 6 | 5 | [ouvrir](<../../minervia/clients/jb-pastor/Fournisseur/F01 - SARL Térébinthe Bétons Monaco/Document comptable/03-2026-Demande d’avoir F021-SARL Térébinthe Bétons Monaco.pdf>) |
| Interne | Facture de location d’engins | 0 | 0 | 13 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture de location d’engins.pdf>) |
| Interne | Facture d’honoraires | 0 | 5 | 5 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/01-2026-Facture d’honoraires T4-2025.pdf>) |
| Interne | Avis d’échéance d’assurance | 2 | 2 | 2 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/2026-Avis d’échéance d’assurance accidents du travail.pdf>) |
| Interne | Facture de collecte des déchets | 0 | 4 | 0 | [ouvrir](<../../minervia/clients/siamp-cedap/Interne/Document comptable/03-2026-Facture de collecte des déchets.pdf>) |
| Interne | Facture d’évacuation des déchets | 0 | 0 | 4 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/03-2026-Facture d’évacuation des déchets.pdf>) |
| Interne | Documentation des contrôles de facturation | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document fiscal/2026-Documentation des contrôles de facturation.pdf>) |
| Interne | Facture de logiciel | 1 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/2026-Facture de logiciel.pdf>) |
| Interne | Facture de vérification périodique | 0 | 1 | 1 | [ouvrir](<../../minervia/clients/jb-pastor/Interne/Document comptable/05-2026-Facture de vérification périodique.pdf>) |
