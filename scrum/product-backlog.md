# Product Backlog : Blog des Lauréats

## 1. Règles du Backlog

Ce Product Backlog s'appuie sur la [Vision
Produit](../docs/produit/vision-produit.md), les
[Personas](../docs/analyse/personas.md) et la note de cadrage du projet.

### 1.1 Format des User Stories

Chaque User Story suit le format :

> En tant que **\[persona\]**, je veux **\[action ou fonctionnalité\]**
> afin de **\[bénéfice attendu\]**.

### 1.2 Critères INVEST

Les User Stories doivent respecter les critères INVEST :

-   **I --- Indépendante :** elle doit pouvoir être réalisée sans
    dépendance inutile envers une autre User Story.
-   **N --- Négociable :** ses détails peuvent être discutés et précisés
    avec le Product Owner.
-   **V --- Valeur :** elle apporte une valeur identifiable à
    l'utilisateur ou au produit.
-   **E --- Estimable :** l'équipe doit pouvoir évaluer l'effort
    nécessaire à sa réalisation.
-   **S --- Small (Petite) :** elle doit être suffisamment limitée pour
    être réalisée dans un Sprint.
-   **T --- Testable :** son résultat doit pouvoir être vérifié à l'aide
    de critères d'acceptation.

### 1.3 Estimation en Story Points

Chaque User Story est estimée relativement à sa complexité, à l'effort
et aux incertitudes qu'elle représente. L'équipe utilise les valeurs de
Fibonacci suivantes : **1, 2, 3, 5 et 8**.

Les Story Points ne représentent pas une durée en heures ou en jours.

### 1.4 Priorisation MoSCoW

-   **Must Have :** fonctionnalité indispensable à la première version
    du produit.
-   **Should Have :** fonctionnalité importante, mais qui peut être
    réalisée après les éléments indispensables.
-   **Could Have :** amélioration souhaitable si la capacité de l'équipe
    le permet.
-   **Won't Have :** fonctionnalité exclue du périmètre de la version
    actuelle.

------------------------------------------------------------------------

## 2. Grands Blocs (Epics)

### Epic 1 --- Lecture & Recherche

Regroupe les fonctionnalités permettant aux visiteurs de découvrir,
consulter et retrouver facilement les articles : accueil, lecture
complète, catégories, tags et recherche.

### Epic 2 --- Auteurs & Profils

Regroupe les fonctionnalités liées aux lauréats : inscription ou accès
au compte, connexion, modification du profil et consultation de
l'annuaire.

### Epic 3 --- Rédaction & Modération

Regroupe les fonctionnalités permettant aux lauréats de rédiger et
modifier leurs articles, puis de les soumettre à un processus de
validation avant publication.

### Epic 4 --- Administration, Rôles & API

Regroupe les fonctionnalités d'administration du blog : gestion des
catégories et des tags, gestion des rôles et permissions avec les
mécanismes Laravel, ainsi que l'accès aux données par une API JSON.

------------------------------------------------------------------------

## 3. Liste des User Stories (priorisation MoSCoW)

### 3.1 Must Have --- Indispensable

Ces fonctionnalités constituent le socle de la première version du Blog
des Lauréats.

#### US-01 --- Lire un article complet

-   **Epic :** Lecture & Recherche
-   **Estimation :** 2 Story Points
-   **User Story :** En tant que lecteur, je veux lire un article publié
    dans son intégralité afin de découvrir les conseils et les
    expériences partagés par un lauréat.

#### US-02 --- Voir les derniers articles sur l'accueil

-   **Epic :** Lecture & Recherche
-   **Estimation :** 3 Story Points
-   **User Story :** En tant que lecteur, je veux voir les derniers
    articles publiés sur la page d'accueil afin de découvrir rapidement
    les nouveautés du blog.

#### US-03 --- Filtrer et gérer les catégories

-   **Epics :** Lecture & Recherche ; Administration, Rôles & API
-   **Estimation :** 5 Story Points
-   **User Story 1 :** En tant que lecteur, je veux filtrer les articles
    par catégorie afin de trouver rapidement les contenus qui
    correspondent à mes centres d'intérêt.
-   **User Story 2 :** En tant qu'administrateur, je veux créer,
    modifier et supprimer des catégories afin d'organiser les articles
    du blog.

#### US-04 --- Se connecter et modifier son profil

-   **Epic :** Auteurs & Profils
-   **Estimation :** 3 Story Points
-   **User Story :** En tant que lauréat, je veux me connecter à mon
    compte et modifier les informations de mon profil afin de présenter
    mon parcours et mon expérience aux lecteurs.

#### US-05 --- Rédiger et modifier un article avec des tags

-   **Epic :** Rédaction & Modération
-   **Estimation :** 5 Story Points
-   **User Story :** En tant que lauréat connecté, je veux créer et
    modifier mes articles en leur associant des tags afin de partager
    mon expérience et de faciliter la découverte de mes contenus.

#### US-06 --- Gérer le cycle de validation d'un article

-   **Epic :** Rédaction & Modération

-   **Estimation :** 5 Story Points

-   **User Story :** En tant que lauréat, je veux enregistrer mon
    article comme brouillon puis le soumettre à la validation afin de
    faire examiner mon contenu avant sa publication.

-   **Cycle de vie concerné :**
    `brouillon → en attente → publié → archivé`.

-   **Remarque :** le passage d'un article d'un statut à un autre doit
    respecter les droits et les actions autorisées.

#### US-07 --- Rechercher et filtrer les articles sans recharger la page

-   **Epics :** Lecture & Recherche ; Administration, Rôles & API
-   **Estimation :** 5 Story Points
-   **User Story :** En tant que lecteur, je veux rechercher des
    articles et affiner les résultats sans recharger la page afin de
    trouver plus rapidement les informations qui m'intéressent.

#### US-08 --- Modérer les articles et gérer les rôles

-   **Epic :** Administration, Rôles & API
-   **Estimation :** 5 Story Points
-   **User Story 1 :** En tant que modérateur, je veux consulter les
    articles en attente et les valider ou les refuser afin de garantir
    la qualité des contenus publiés.
-   **User Story 2 :** En tant qu'administrateur, je veux attribuer et
    gérer les rôles et permissions des utilisateurs afin de contrôler
    l'accès aux fonctionnalités du site.

------------------------------------------------------------------------

### 3.2 Should Have --- Important

Ces fonctionnalités améliorent l'expérience du blog, mais ne bloquent
pas la réalisation de son socle essentiel.

#### US-09 --- Consulter l'annuaire des lauréats

-   **Epic :** Auteurs & Profils
-   **Estimation :** 3 Story Points
-   **User Story :** En tant que lecteur, je veux consulter un annuaire
    des lauréats et accéder à leurs profils afin de découvrir les
    auteurs et leurs parcours.

#### US-10 --- Afficher le temps de lecture

-   **Epic :** Lecture & Recherche
-   **Estimation :** 1 Story Point
-   **User Story :** En tant que lecteur, je veux voir une estimation du
    temps de lecture sur chaque article afin de savoir combien de temps
    prévoir pour le consulter.

#### US-11 --- Accéder aux données via une API JSON

-   **Epic :** Administration, Rôles & API

-   **Estimation :** 3 Story Points

-   **User Story :** En tant que développeur d'une application cliente
    autorisée, je veux accéder aux données du blog à travers une API
    JSON sécurisée avec Laravel Sanctum afin de pouvoir les exploiter
    dans une autre interface.

-   **Périmètre technique :** endpoints versionnés sous `/api/v1/` et
    protégés selon les besoins d'accès.

------------------------------------------------------------------------

### 3.3 Could Have --- Confort

Cette fonctionnalité constitue une amélioration facultative qui pourra
être ajoutée si le temps et la capacité de l'équipe le permettent.

#### US-12 --- Partager un article

-   **Epic :** Lecture & Recherche
-   **Estimation :** 2 Story Points
-   **User Story :** En tant que lecteur, je veux partager un article à
    l'aide de boutons de partage afin de recommander facilement un
    contenu à d'autres personnes.

------------------------------------------------------------------------

### 3.4 Won't Have --- Hors périmètre de la version actuelle

Aucune User Story n'est classée dans cette catégorie pour le moment. Les
fonctionnalités qui ne sont pas retenues pour la version actuelle
pourront être ajoutées à cette section après discussion et validation
avec le Product Owner.

------------------------------------------------------------------------

## 4. Ordre de Priorité du Backlog

L'ordre ci-dessous reprend les priorités définies avec le Product Owner.
Les User Stories Must Have sont à traiter en premier, puis les Should
Have et enfin les Could Have.

  -----------------------------------------------------------------------------
             Ordre User Story   Epic principal    Priorité         Story Points
  ---------------- ------------ ----------------- ------------ ----------------
                 1 US-01 ---    Lecture &         Must Have                   2
                   Lire un      Recherche                      
                   article                                     
                   complet                                     

                 2 US-02 ---    Lecture &         Must Have                   3
                   Voir les     Recherche                      
                   derniers                                    
                   articles sur                                
                   l'accueil                                   

                 3 US-03 ---    Lecture &         Must Have                   5
                   Filtrer et   Recherche /                    
                   gérer les    Administration                 
                   catégories                                  

                 4 US-04 --- Se Auteurs & Profils Must Have                   3
                   connecter et                                
                   modifier son                                
                   profil                                      

                 5 US-05 ---    Rédaction &       Must Have                   5
                   Rédiger et   Modération                     
                   modifier un                                 
                   article avec                                
                   des tags                                    

                 6 US-06 ---    Rédaction &       Must Have                   5
                   Gérer le     Modération                     
                   cycle de                                    
                   validation                                  
                   d'un article                                

                 7 US-07 ---    Lecture &         Must Have                   5
                   Rechercher   Recherche                      
                   et filtrer                                  
                   sans                                        
                   recharger la                                
                   page                                        

                 8 US-08 ---    Administration,   Must Have                   5
                   Modérer les  Rôles & API                    
                   articles et                                 
                   gérer les                                   
                   rôles                                       

                 9 US-09 ---    Auteurs & Profils Should Have                 3
                   Consulter                                   
                   l'annuaire                                  
                   des lauréats                                

                10 US-10 ---    Lecture &         Should Have                 1
                   Afficher le  Recherche                      
                   temps de                                    
                   lecture                                     

                11 US-11 ---    Administration,   Should Have                 3
                   Accéder aux  Rôles & API                    
                   données via                                 
                   l'API JSON                                  

                12 US-12 ---    Lecture &         Could Have                  2
                   Partager un  Recherche                      
                   article                                     
  -----------------------------------------------------------------------------

**Total estimé : 42 Story Points.**

------------------------------------------------------------------------

## 5. Validation avec le Product Owner

Le Product Backlog initial doit être relu et validé avec le formateur,
qui joue le rôle de Product Owner.

La validation doit notamment confirmer :

-   La pertinence des quatre Epics par rapport à la Vision Produit.
-   La compréhension et la valeur de chaque User Story.
-   Le respect des critères INVEST et la possibilité de définir des
    critères d'acceptation.
-   La cohérence des estimations en Story Points avec l'équipe.
-   L'ordre des priorités MoSCoW, en particulier celui des huit User
    Stories Must Have.

**Statut :** Backlog initial préparé à partir de la solution de
référence du formateur. La validation finale des priorités et des
estimations reste à effectuer avec le Product Owner.
