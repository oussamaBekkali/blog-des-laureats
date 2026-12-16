# User Flow — Software Project Management

## 1. Scénario principal

Un développeur ouvre l'application Software Project Management et accède au tableau de bord. Il filtre la liste des tâches en utilisant son nom pour afficher uniquement les tâches qui lui sont assignées. Si des tâches sont trouvées, il peut sélectionner une tâche et consulter ses détails : description, priorité, date limite et statut. Sinon, l'application affiche un message indiquant qu'aucune tâche ne lui est assignée.

## 2. Diagramme Mermaid

```mermaid
flowchart TD
    A[Page d'accueil / Tableau de bord] --> B[Consulter la liste des tâches]
    B --> C[Filtrer les tâches par nom du développeur]
    C --> D{Tâches trouvées ?}

    D -->|Oui| E[Afficher les tâches assignées]
    E --> F[Sélectionner une tâche]
    F --> G[Afficher les détails de la tâche]
    G --> H[Consulter la description, la priorité, la date limite et le statut]

    D -->|Non| I[Afficher Aucun résultat]
    I --> J[Vérifier le nom du développeur ou modifier le filtre]
    J --> C
```

## 3. Explication du parcours

- **Point d'entrée :** Le développeur ouvre le tableau de bord.
- **Action :** Il filtre les tâches en utilisant son nom.
- **Décision :** L'application vérifie si des tâches sont assignées à ce développeur.
- **Si oui :** Les tâches correspondantes s'affichent et le développeur peut consulter leurs détails.
- **Si non :** L'application affiche un message indiquant qu'aucune tâche n'a été trouvée.

## 4. Exemple concret

Si le développeur s'appelle Youssef, il utilise le filtre avec son nom. L'application affiche uniquement les tâches assignées à Youssef.
