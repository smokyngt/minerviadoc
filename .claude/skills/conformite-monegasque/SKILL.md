---
name: conformite-monegasque
description: Contrôle et rédaction de documents d'entreprise conformes au droit de la Principauté de Monaco (factures, avoirs, devis, bons de commande et de livraison, TVA, bulletins de paie, contrats de travail, comptes annuels, assemblées, statuts, transport, douane, données personnelles). À utiliser dès qu'un document, un modèle, un jeu de données ou une question touche Monaco, le RCI, une SAM ou une SARL monégasque, la TVA monégasque, les Caisses Sociales de Monaco ou un cabinet comptable monégasque, même si la personne dit seulement « vérifie cette facture », « c'est conforme ? », « quels champs sont obligatoires ? » ou « génère les documents du client ». À utiliser aussi pour repérer les règles françaises (SIRET, URSSAF, CNIL, indemnité de 40 €) glissées par erreur dans un document monégasque. Pas pour un document purement français.
---

# Conformité monégasque

Aide à vérifier ou à rédiger un document d'entreprise monégasque, en disant pour chaque règle d'où elle vient et si elle est sûre.

Deux erreurs dominent, et tout le reste en découle :

1. **Appliquer le droit français par réflexe.** Monaco a la même langue, la même monnaie et une TVA très proche, donc le document a l'air juste. Mais la paie, les sociétés, les organismes et les données personnelles suivent d'autres textes.
2. **Affirmer une règle qu'on n'a pas lue.** Un comptable peut agir sur cette réponse. Une règle incertaine présentée comme sûre fait plus de tort qu'un « je ne sais pas ».

## Degrés de certitude

Chaque règle des fiches porte une de ces étiquettes. Les reprendre dans la réponse.

| Étiquette | Sens | Comment la présenter |
|---|---|---|
| **Texte lu** | article officiel recopié dans `references/textes-officiels.md` | citer l'article |
| **Extrait** | extrait d'un site officiel vu par une recherche, texte complet non lu | citer, et dire « à confirmer sur le texte » |
| **Usage** | pratique courante, aucun texte trouvé | dire que ce n'est pas une obligation trouvée |
| **À valider** | point ouvert | le remettre à un professionnel monégasque |

Ne jamais promettre une conformité « absolue » ou « à 100 % ». Si la personne la demande, dire ce qui est vérifié, et ce qu'un expert-comptable ou un avocat monégasque doit encore valider.

## Quelle fiche lire

| Sujet | Fiche |
|---|---|
| Facture, avoir, devis, bon de commande, de livraison ou de service, taux et déclaration de TVA, conservation | `references/factures-tva.md` |
| Bulletin de paie, cotisations, contrat, permis de travail, registres du personnel | `references/paie-social.md` |
| SAM, SARL, comptes annuels, livres, commissaires, assemblées, impôt sur les bénéfices | `references/societes-comptes.md` |
| Transport, douane, contrats commerciaux, données personnelles, denrées, production | `references/commerce-divers.md` |
| Citer un article mot pour mot | `references/textes-officiels.md` (long : chercher « ### Article 71 », puis lire ce passage) |

Lire seulement les fiches utiles. Les règles datent de **décembre 2026**. Taux de cotisation, plafonds, salaire minimum et intérêt légal changent souvent : pour une autre période, chercher la valeur du moment et le dire si elle n'a pas pu être trouvée.

## Contrôler un document

1. **Situer.** Qui émet, qui reçoit, quel type de pièce, quelle date ? Si l'émetteur n'est pas monégasque, ses mentions relèvent de son propre droit : le dire, au lieu de réclamer un RCI à une société française ou une TVA monégasque à un exportateur suisse.
2. **Lancer le script** sur les PDF et les textes :
   ```bash
   python3 scripts/verifier.py facture.pdf            # type deviné
   python3 scripts/verifier.py dossier/ --type facture --json
   ```
   Il cherche les mentions de la facture, les termes français, les totaux faux, l'alcool au taux réduit et une facture datée avant la livraison. Il sert à dégrossir : une mention « absente » peut être écrite autrement, et une mention « présente » peut être fausse. Vérifier chaque alerte dans le document.
3. **Regarder la page elle-même.** Le script ne lit ni les scans ni les photos, et ne voit pas un texte coupé ou illisible. Pour ces documents, ouvrir l'image.
4. **Contrôler le fond.** Les erreurs qui comptent sont rarement des mentions oubliées. Vérifier surtout :
   - les calculs : quantité × prix, total par taux, TVA, net à payer ;
   - le taux de TVA de chaque ligne, selon la nature de l'opération ;
   - l'ordre des dates : commande, livraison, facture, paiement ;
   - la pièce adaptée : un bon de livraison pour un bien, un bon de service pour une prestation ;
   - la cohérence entre pièces : mêmes montants, mêmes références, mêmes IBAN.
5. **Rendre le verdict** au format ci-dessous.

Pour un dossier entier, chercher aussi ce qui **manque** : chaque écriture comptable doit avoir sa pièce, et une TVA ne se déduit que si la facture est détenue.

### Format du rapport

```markdown
**Verdict : [conforme aux points contrôlés | à corriger | non conforme].** [une phrase]

| Point | Règle et source | Certitude | Constat | Correction |
|---|---|---|---|---|

**À faire valider par un professionnel monégasque :** [points ouverts qui touchent ce document]
**Non contrôlé :** [ce qui n'a pas pu l'être, et pourquoi]
```

Mettre les défauts d'abord, du plus grave au moins grave, puis résumer en une ligne ce qui est bon. Séparer ce qui est **obligatoire** de ce qui est **d'usage** : réclamer une mention facultative fait perdre du temps au client.

### Répondre à une simple question

Pas de rapport : la réponse d'abord, puis une courte liste avec l'article et sa certitude, puis les points à valider. S'arrêter là.

## Rédiger ou générer un document

1. Lire la fiche du sujet et partir de sa liste de mentions.
2. Demander ou signaler ce qui manque (RCI, n° de TVA, capital) ; ne jamais inventer un identifiant dans un document réel.
3. Écrire le nom complet des pièces (« Bon de commande », pas « BDC »), dans le titre comme dans le nom du fichier.
4. Ne pas imiter un formulaire officiel, un blason, un visa ou un paraphe. Préparer un « état préparatoire » et laisser vides les cases réservées à l'autorité.
5. Contrôler le résultat avec la méthode ci-dessus avant de le rendre.

**Reçu marqué « SPÉCIMEN ».** Le contrôler comme une vraie pièce, mais dire qu'il ne peut pas justifier une écriture.

**Documents de démonstration.** Ils doivent rester reconnaissables comme faux : noms du classeur sans logo réel, aucun nom inventé (une personne absente du classeur est désignée par sa fonction), mention « SPÉCIMEN » sur chaque page, RCI et TVA commençant par `00`, IBAN à clé `00` (toujours invalide). Signaler les valeurs inventées, comme un taux d'accident du travail.

## Pièges fréquents

| Réflexe français | À Monaco |
|---|---|
| SIREN, SIRET, RCS, code APE | n° RCI, en tête des factures, lettres et commandes ; NIS facultatif |
| SAS, SA, EURL | SAM, SARL, SNC, SCS. La SARL n'existe que depuis 2007 : aucune SARL ne peut être plus ancienne |
| Indemnité forfaitaire de 40 € | aucune règle monégasque trouvée : à retirer |
| Code de commerce ou CGI français | Code des taxes sur le chiffre d'affaires et Code de commerce monégasques |
| URSSAF, CSG, CRDS, prélèvement à la source, DSN | CCSS, CAR, CMRC, chômage ; ni CSG ni retenue d'impôt trouvées |
| 35 h, 151,67 h | 39 h par semaine, 169 h par mois, indemnité monégasque de 5 % |
| Accidents du travail compris dans les cotisations | assurance privée obligatoire |
| CNIL, « RGPD » | APDP, loi n° 1.565 du 3/12/2024 |
| Compte de résultat, liasse fiscale | bilan et « compte de pertes et profits » selon formules types |
| Impôt sur les sociétés pour tous | impôt sur les bénéfices si au moins 25 % du chiffre d'affaires vient de l'extérieur de Monaco |
| Facturation électronique obligatoire | aucune obligation monégasque trouvée ; l'accord du destinataire est requis |

Ce qui est **commun** et ne doit pas être signalé comme une erreur : n° de TVA commençant par `FR`, taux de 20 %, 10 % et 5,5 %, euro, territoire douanier de l'Union européenne.

## Chercher une règle absente des fiches

Commencer par `legimonaco.mc` (lois et codes), `journaldemonaco.gouv.mc`, `monentreprise.gouv.mc`, `caisses-sociales.mc` et `apdp.mc`. Ces sites sont parfois bloqués par le réseau : une recherche web limitée à ces domaines donne alors des extraits, à étiqueter « Extrait ». Demander à la personne de coller le texte officiel est souvent plus rapide et plus sûr. Une source française ou un cabinet privé ne prouve pas une règle monégasque : le préciser.
