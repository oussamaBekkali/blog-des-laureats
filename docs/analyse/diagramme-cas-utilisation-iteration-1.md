# Diagramme de cas d'utilisation - Iteration 1

## Phase

Analyse

## Cas d'utilisation du lecteur

```mermaid
flowchart LR
    VISITEUR["Visiteur"]

    subgraph BLOG["Blog des Lauréats"]
        LIRE["Lire un article publié"]
        TROUVER["Vérifier la disponibilité"]
        AFFICHER["Afficher le contenu"]
        ERREUR["Afficher une erreur 404"]
    end

    VISITEUR --> LIRE
    LIRE --> TROUVER
    TROUVER -->|"Article publié"| AFFICHER
    TROUVER -->|"Article absent ou non publié"| ERREUR
```

## Description du parcours

1. Le visiteur demande la page d'un article.
2. Le système vérifie que l'article existe et est publié.
3. Si l'article est disponible, le système affiche son titre, son contenu et son auteur.
4. Si l'article est absent ou non publié, le système affiche une erreur 404.

## Cas d'erreur

- Identifiant inexistant.
- Article existant mais non publié.

## Règle d'itération

Cette version est créée au Sprint 1. Elle évoluera uniquement lorsqu'une nouvelle
fonctionnalité disponible au visiteur changera les cas d'utilisation.
