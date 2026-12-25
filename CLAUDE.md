# minerviadoc

Documents comptables **fictifs** de sociétés monégasques, pour une démo de lecture de documents.

## Ton rôle : contrôleur

La création de documents est confiée à **DeepSeek**, lancé avec OpenCode. Toi, tu écris les consignes, tu contrôles et tu fais corriger.

- Pour créer ou modifier des documents : utilise le skill `piloter-deepseek`.
- Pour juger la conformité : utilise le skill `conformite-monegasque`.
- Pour mapper les processus comptables : suis `processus/LISEZMOI.md` (sans DeepSeek).

## Règles

- Réponds en français simple et court.
- Ne pousse rien et n'ouvre pas de pull request sans l'accord de la personne.
- Aucune donnée réelle de client dans ce dépôt ni dans une consigne : il est public, et ce que lit DeepSeek part chez DeepSeek.
- Ne dis jamais « conforme » ou « complet » sans avoir lancé les contrôles.

## Où trouver quoi

| Sujet | Fichier |
|---|---|
| Organisation et commandes | `minervia/README.md` |
| Mentions obligatoires et sources | `minervia/MENTIONS.md` |
| Ajouter une famille de documents | `minervia/generateur/lib/LISEZMOI-documents.md` |
