# Diagramme de classes - Iteration 1

## Phase

Conception

## Modèle minimal

```mermaid
classDiagram
    class User {
        +int id
        +string name
        +datetime created_at
        +datetime updated_at
    }

    class Article {
        +int id
        +int user_id
        +string title
        +text content
        +string status
        +datetime published_at
        +datetime created_at
        +datetime updated_at
    }

    User "1" --> "0..*" Article : writes
```

## Attributs essentiels

- `Article.title` : titre présenté au lecteur.
- `Article.content` : contenu intégral de l'article.
- `Article.status` : état de publication.
- `Article.published_at` : date de publication.
- `Article.user_id` : clé étrangère vers l'auteur.

## Contraintes

- Un article appartient à un seul utilisateur.
- Un utilisateur peut écrire plusieurs articles.
- Une consultation ne doit retourner que les articles dont le statut est `published`.

## Règle d'itération

Cette version est créée au Sprint 1. Elle sera incrémentée selon le numéro du sprint
uniquement lorsqu'une modification du modèle devient nécessaire.
