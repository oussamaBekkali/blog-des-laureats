# Synthèse Agile et Scrum - Software Project Management

## 1. Agilité et Scrum

Le développement logiciel a besoin d'une organisation pour définir les priorités, suivre l'avancement, tester tôt et gérer les changements.

**Agile** est une approche qui produit un logiciel par petites étapes utiles, avec des retours fréquents. **Scrum** est un cadre Agile qui organise le travail grâce à des responsabilités, des événements et des règles.

Le projet **Software Project Management** gère des développeurs, des tâches, leurs affectations et leurs statuts. Une démarche Agile pourrait livrer d'abord l'affichage des tâches, puis la création, l'affectation et les changements de statut.

## 2. Cycle en V et Agile

| Critère | Cycle en V | Agile |
|---|---|---|
| Organisation | Phases successives | Itérations courtes |
| Feedback | Souvent tardif | Régulier à chaque revue |
| Tests | Après plusieurs étapes | Pendant chaque Sprint |
| Changements | Plus difficiles après validation | Priorisés pour les prochains Sprints |
| Résultat | Produit complet à la fin | Incrément utilisable à chaque Sprint |

Dans le projet, une approche V pourrait concevoir toute la gestion avant les tests. Agile livrerait d'abord un tableau des tâches, puis l'ajout, l'affectation et les statuts.

Les itérations courtes permettent de détecter les erreurs tôt, de montrer un résultat réel et d'ajuster les priorités avant une trop forte perte de temps.

## 3. Les trois piliers

1. **Transparence** : les informations doivent être visibles et compréhensibles.  
   Exemple : le tableau indique le titre, la priorité, l'échéance, le développeur et le statut.

2. **Inspection** : le travail est régulièrement examiné.  
   Exemple : le Daily Scrum vérifie les tâches passées de **Pending** à **In Progress** ou **Completed**.

3. **Adaptation** : on ajuste le plan après un problème ou un changement.  
   Exemple : si plusieurs tâches sont en retard, une tâche moins prioritaire peut sortir du Sprint.

## 4. Les trois responsabilités

- **Product Owner** : représente les besoins, priorise le travail et maximise la valeur du produit. Dans le projet, le formateur tient ce rôle.
- **Scrum Master** : aide à comprendre Scrum, facilite les événements et retire les obstacles. Cette personne aide aussi moi à respecter les étapes du cadre.
- **Developers** : conçoivent, développent, testent et livrent le produit. Dans le projet individuel, je suis Developer.

## 5. Les cinq événements

Le **Sprint** est un événement contenant les quatre autres événements.

### Sprint

Période fixe dans laquelle l'équipe réalise un objectif. **Objectif** : produire un incrément utilisable et apprendre du résultat.  
**Exemple** : durant une semaine, permettre de créer une tâche, choisir un développeur et afficher son statut.

### Sprint Planning

Réunion de début de Sprint qui définit pourquoi le Sprint est précieux, quoi réaliser et comment.  
**Objectif** : fixer le Sprint Goal, sélectionner le Sprint Backlog et planifier.  
**Exemple** : préparer le formulaire, l'enregistrement, l'affichage et les tests.

### Daily Scrum

Courte réunion quotidienne pour inspecter les progrès vers le Sprint Goal et adapter le plan.  
**Exemple** : « Hier, j'ai affiché les statuts. Aujourd'hui, je relie le formulaire au backend. Je suis bloqué par la connexion PHP/MySQL. »

### Sprint Review

Réunion de fin de Sprint avec les parties prenantes pour examiner le résultat.  
**Objectif** : recueillir des réactions et adapter le Product Backlog.  
**Exemple** : présenter une tâche créée avec son développeur et son statut au formateur.

### Sprint Rétrospective

Réunion de fin de Sprint pour améliorer le travail.  
**Objectif** : retenir une amélioration concrète.  
**Exemple** : décider de tester chaque fonction dès sa réalisation au lieu d'attendre la fin.

## 6. Exemple complet proposé

Ce scénario n'est pas une pratique déjà appliquée dans le dépôt.

Le projet confirme les entités **Developer**, **Task** et **TaskStatus**, les champs titre, description, priorité, date, échéance, développeur et statut, ainsi que les statuts **Pending**, **In Progress** et **Completed**.

**Besoin du Product Owner :** créer une tâche, choisir un développeur et un statut, puis afficher la tâche.

**Sprint Goal :** « Permettre de créer une tâche, lui affecter un développeur et un statut, puis l'afficher dans le tableau. »

**Sprint Backlog :**

1. Compléter le formulaire.
2. Connecter PHP/MySQL ou le JSON.
3. Enregistrer les données.
4. Afficher la tâche.
5. Tester les cas principaux.

**Développement :** je crée les champs, valide les données obligatoires, puis relie l'enregistrement à l'affichage.

**Test :** une tâche sans titre doit être refusée ; un développeur et un statut doivent être visibles ; les données doivent être enregistrées.

**Daily Scrum :** chaque jour, je vérifie ce qui est terminé, mes prochaines actions et mes blocages.

**Sprint Review :** je crée une tâche « High », choisis un développeur, sélectionne « Pending » et la montre dans le tableau. Le formateur peut demander une adaptation pour le Sprint suivant.

**Sprint Rétrospective :** je choisis une amélioration, par exemple tester chaque fonction immédiatement.

**Incrément :** une tâche peut être créée, affectée, enregistrée et consultée avec son statut, même si d'autres fonctions restent à développer.

## 7. Glossaire

- **Agile** : approche basée sur des livraisons courtes, des retours réguliers et l'adaptation.
- **Scrum** : cadre Agile avec responsabilités, événements et piliers.
- **Sprint** : période fixe qui vise un objectif et produit un incrément.
- **Sprint Goal** : raison principale pour laquelle le Sprint a de la valeur.
- **Product Backlog** : liste ordonnée des besoins du produit.
- **Sprint Backlog** : éléments sélectionnés pour le Sprint et plan prévu.
- **Incrément** : résultat utilisable obtenu à la fin du Sprint.
- **Product Owner** : responsabilité chargée des besoins, priorités et valeur.
- **Scrum Master** : responsabilité chargée de faciliter Scrum et retirer les obstacles.
- **Definition of Done (DoD)** : accord indiquant les conditions pour considérer un travail terminé.
