# Comprendre la Revue de Sprint et la Rétrospective

## 1. Contexte & Objectif

À la fin d'un Sprint, deux événements permettent de faire le point et de préparer la suite :

- La **Sprint Review (Revue de Sprint)** permet de présenter le résultat réellement obtenu et de vérifier s'il répond aux attentes.
- La **Sprint Retrospective (Rétrospective)** permet de réfléchir à la façon dont le travail a été réalisé et de choisir une amélioration pour le Sprint suivant.

La Review porte sur le produit ; la Rétrospective porte sur la manière de travailler. Ensemble, elles clôturent le Sprint et aident à préparer le suivant.

## 2. Notions Essentielles

### 2.1 La Sprint Review (Revue de Sprint)

La Sprint Review est une réunion organisée à la fin d'un Sprint avec le **Product Owner** — ici, le formateur. Le développeur y présente une application qui fonctionne réellement, plutôt que de montrer seulement du code ou des diapositives.

Le Product Owner vérifie que le résultat respecte la **Definition of Done (DoD)** et les critères de validation définis pour le travail. Il peut ensuite décider :

- **Go** : le travail livré respecte les exigences attendues.
- **No-Go** : le travail ne respecte pas encore les exigences et nécessite des corrections.

### 2.2 La Sprint Retrospective (Rétrospective)

La Sprint Retrospective est un bilan individuel ou collectif. Son objectif est d'améliorer la manière de travailler pendant le prochain Sprint.

Elle s'appuie sur trois questions :

1. Qu'est-ce qui a bien fonctionné ?
2. Qu'est-ce qui a bloqué ou pris trop de temps ?
3. Quelle action concrète peut améliorer le prochain Sprint ?

L'action retenue doit être claire et réalisable afin de pouvoir être mise en pratique au Sprint suivant.

## 3. Exemple Pratique – Software Project Management

L'application permet de consulter les statuts de tâches existants et d'en ajouter de nouveaux à travers une interface web reliée à une API backend PHP.

### Sprint Review

Pendant la réunion, le développeur fait une démonstration en direct :

1. Il ouvre l'application.
2. Il affiche les statuts de tâches existants.
3. Il ajoute un nouveau statut, par exemple **« In Progress »**.
4. Il vérifie que le statut a bien été enregistré dans la base de données.
5. Il vérifie que le nouveau statut apparaît dans la liste actualisée de l'application.

Le formateur vérifie les exigences attendues et les critères de validation. Il décide ensuite **Go** si le travail est conforme, ou **No-Go** si des corrections sont nécessaires.

### Sprint Retrospective

À la fin du Sprint, le développeur fait le bilan de son travail :

1. **Qu'est-ce qui a bien fonctionné ?** L'implémentation de la fonctionnalité de gestion des statuts de tâches a été réussie.
2. **Qu'est-ce qui a été difficile ?** La connexion entre le frontend et l'API PHP a pris du temps.
3. **Quelle action concrète améliorerait le prochain Sprint ?** Tester chaque endpoint de l'API backend indépendamment avant de l'intégrer au frontend.

Tester les endpoints séparément aide à repérer plus tôt les problèmes côté API. L'intégration avec le frontend est ainsi plus simple à diagnostiquer et à réaliser.

## 4. Glossaire

- **Sprint Review (Revue de Sprint)** : réunion de fin de Sprint durant laquelle le résultat est présenté et vérifié avec le Product Owner.
- **Definition of Done (DoD)** : critères partagés qui définissent quand un travail peut être considéré comme terminé.
- **Go / No-Go** : décision indiquant si le travail respecte les exigences (**Go**) ou s'il doit être corrigé (**No-Go**).
- **Sprint Retrospective (Rétrospective)** : bilan de fin de Sprint qui permet de choisir une amélioration concrète pour la façon de travailler.
