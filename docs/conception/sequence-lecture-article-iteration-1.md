# Diagramme de sequence - Lecture d'article - Iteration 1

## Phase

Conception

```mermaid
sequenceDiagram
    actor V as Visiteur
    participant C as ArticleController
    participant S as ArticleService
    participant M as Article
    participant DB as Base de donnees

    V->>C: GET /articles/{slug}
    C->>S: getPublishedArticle(slug)
    S->>M: findPublishedBySlug(slug)
    M->>DB: SELECT article publie
    DB-->>M: resultat

    alt Article publie trouve
        M-->>S: Article
        S-->>C: Article
        C-->>V: Page Blade avec l'article
    else Article absent ou non publie
        M-->>S: null
        S-->>C: ArticleUnavailable
        C-->>V: Reponse HTTP 404
    end
```

## Responsabilités

- Le contrôleur reçoit la requête HTTP et délègue la lecture au service.
- Le service applique la règle métier : seul un article publié est accessible.
- Le modèle accède aux données persistées.
- La vue Blade affiche uniquement les données déjà validées.
