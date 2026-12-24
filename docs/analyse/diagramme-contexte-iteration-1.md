# Diagramme de contexte - Iteration 1

## Phase

Analyse

## Périmètre

Le périmètre du Sprint 1 couvre la consultation publique d'un article publié.

```mermaid
flowchart LR
    VISITEUR["Visiteur / Lecteur"]
    BLOG["Blog des Lauréats"]

    VISITEUR -->|"Demander un article publié"| BLOG
    BLOG -->|"Afficher l'article ou une erreur 404"| VISITEUR
```

## Acteurs externes

- **Visiteur / Lecteur :** personne qui consulte un article sans devoir s'authentifier.

## Système

- **Blog des Lauréats :** application qui retrouve un article publié et affiche son contenu.

## Règle d'itération

Cette version est créée au Sprint 1. Elle est conservée tant que les acteurs externes
et les échanges avec le système ne changent pas. Aucun `Iteration 2` ne sera créé au
Sprint 2 si le diagramme reste identique.
