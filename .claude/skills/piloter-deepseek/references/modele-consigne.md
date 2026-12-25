# Lot <nom> · société <société>

## But
Une phrase : quels documents, combien.

## À lire d'abord
- `minervia/generateur/lib/LISEZMOI-documents.md`
- `minervia/generateur/societes/<société>/catalogue.js`, `compta.js`, `modele.js`
- Exemple à suivre pour la méthode, pas pour l'apparence : `minervia/generateur/societes/jb-pastor/documents/<famille>.js`

## Fichiers autorisés
- `minervia/generateur/societes/<société>/documents/<famille>.js`
Aucun autre.

## Types à produire
| Type exact du classeur | Nombre | Particularités |
|---|---|---|

## Faits à respecter
Activité, noms du classeur (aucun nom inventé), comptes bancaires et leur usage, taux de TVA, personnes et congés. Écris où les lire dans le code au lieu de les recopier.

## Apparence
Univers visuel de la société. Au moins trois structures différentes dès 12 documents d'un type.

## Vérifications à lancer
Depuis `minervia/generateur` :
`node generer.js --societe <société> --typologie "<types>" --controle`
Attendu : le bon nombre de documents, aucune mention manquante, aucun débordement, aucune page réduite.

## Compte rendu
Dans `.travail/<lot>-rendu.md` : fichiers changés, résultat des commandes copié tel quel, doutes.
