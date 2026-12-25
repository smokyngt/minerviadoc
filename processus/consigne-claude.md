# Consigne à donner à Claude

Copiez le texte ci-dessous dans Claude Code, ouvert sur ce dépôt. Remplacez `CPT-XX` par le code du processus, aux deux endroits.

```text
Mappe le processus CPT-XX.

Lis d'abord, dans cet ordre :
1. processus/2-fiches/CPT-XX.md : les étapes, les questions et les règles du processus.
2. processus/4-resultats/MODELE.md : le format attendu.
3. processus/4-resultats/CPT-18.md : un exemple rempli.

Choisis ensuite un cas réel :
- Prends une affaire dans processus/3-documents/, de préférence avec une difficulté (avoir, retard, écart).
- Trouve les autres pièces de la même affaire avec la colonne « chaine » du fichier index.csv de l'entreprise.
- Ouvre vraiment les documents. Les scans et les photos se lisent comme des images.
- Compare ce que tu lis avec index.csv, et signale tout écart.

Écris le résultat dans processus/4-resultats/ (un fichier au nom du processus), avec une ligne pour chaque étape de la fiche, même numéro et même ordre.

Règles :
- N'invente rien. Si un document ou une information n'existe pas, écris « manque » et dis quoi.
- Ne cite que des fichiers que tu as ouverts.
- Une décision, un visa ou un paiement reste toujours à une personne.
- Si la fiche dit « à préciser », propose un mode et ajoute « (proposé) ».
- Phrases courtes, en français simple.
- Ne modifie aucun autre fichier.

À la fin, donne-moi en cinq lignes au plus : le cas choisi, ce que l'outil peut faire seul, ce qui reste humain, ce qui manque, et tes doutes.
```

## Quand les 22 sont faits

```text
Lis tous les fichiers processus/4-resultats/CPT-*.md et écris processus/4-resultats/SYNTHESE.md :
1. un tableau des 22 processus : ce que l'outil fait seul, ce qui reste humain, ce qui manque ;
2. les données à lire, regroupées par type de document, avec les processus qui les utilisent ;
3. les trois processus les plus prêts pour une démo, et pourquoi.
N'invente rien : appuie chaque ligne sur un fichier de résultat.
```
