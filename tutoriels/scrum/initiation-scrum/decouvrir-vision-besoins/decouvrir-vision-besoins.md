# Découvrir la Vision Produit et les User Stories : Software Project Management

## 1. Contexte & Objectif

Cette fiche présente le Point de Vue (POV), la Vision Produit et les User Stories du projet **Software Project Management**. L'application permet de créer et consulter des statuts de tâches à partir d'une interface web reliée à une API PHP.

## 2. Notions Essentielles

### 2.1 Point de Vue (POV) et Vision Produit (Product Goal)

- **Point de Vue (POV) :** décrit **pour qui** l'application est créée, **quel besoin** elle répond et **quel problème** elle résout.
- **Vision Produit (Product Goal) :** résume en quelques phrases l'objectif final du produit et la valeur qu'il apporte à ses utilisateurs.

### 2.2 User Story et critères INVEST

Une **User Story** décrit un besoin simple du point de vue de l'utilisateur :

> « En tant que **[rôle]**, je veux **[action]** afin de **[bénéfice]**. »

Elle respecte les critères **INVEST** :

- **I**ndépendante : peut être développée sans dépendre directement d'une autre User Story.
- **N**égociable : les détails peuvent être discutés et adaptés.
- **V**aleur : apporte un bénéfice identifiable à l'utilisateur.
- **E**stimable : son effort peut être évalué.
- **S**uffisamment petite (*Small*) : peut être réalisée dans un Sprint.
- **T**estable (*Testable*) : possède des critères d'acceptation vérifiables.

## 3. Application au projet Software Project Management

### POV

Pour les administrateurs et les développeurs qui veulent suivre l'avancement d'un projet, Software Project Management offre un espace simple pour créer et consulter les statuts des tâches.

### Product Goal

Permettre à chaque administrateur de centraliser les statuts de tâches dans une interface claire, puis de les rendre disponibles rapidement grâce à une API PHP.

### User Stories

#### US1 - Consulter les statuts des tâches

**User Story :** « En tant qu'administrateur, je veux consulter la liste des statuts de tâches afin de connaître les étapes disponibles dans le projet. »

- **Critères d'acceptation :**
  - La liste affiche l'identifiant, le nom et la description de chaque statut.
  - Lors du chargement de la page, les statuts sont récupérés depuis l'API PHP.
  - Si l'API ne répond pas, un message d'erreur est affiché.

#### US2 - Ajouter un statut de tâche

**User Story :** « En tant qu'administrateur, je veux ajouter un nouveau statut avec son nom et sa description afin d'organiser les tâches du projet. »

- **Critères d'acceptation :**
  - Le formulaire contient les champs **name** et **description**.
  - Les deux champs sont obligatoires dans l'interface.
  - Après l'enregistrement, le nouveau statut est ajouté au fichier JSON.
  - La liste est actualisée automatiquement après l'ajout.
  - Un message de confirmation est affiché si l'opération réussit.
  - Un message d'erreur est affiché si l'opération échoue.

#### US3 - Masquer ou afficher le formulaire

**User Story :** « En tant qu'administrateur, je veux ouvrir ou fermer le formulaire d'ajout afin d'utiliser l'interface sans difficulté. »

- **Critères d'acceptation :**
  - Le bouton **Nouvelle taskStatus** affiche le formulaire.
  - Le bouton **Annuler** masque le formulaire.
  - Quand l'utilisateur annule, les valeurs saisies sont effacées.

## 4. Synthèse

- **POV (Point of View) :** synthèse du public cible, de son besoin et du problème rencontré.
- **Product Goal :** objectif principal et à long terme du produit.
- **User Story :** besoin utilisateur formulé selon le modèle rôle, action et bénéfice.
- **Critères d'acceptation :** conditions observables qui permettent de valider qu'une User Story est terminée.
