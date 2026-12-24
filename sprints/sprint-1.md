# Sprint 1 — Lecture complète d'un article publié

## 1. Informations générales

- **Projet :** Blog des Lauréats
- **Sprint :** 1
- **Niveau d'encadrement :** Découvrir (Imiter)
- **User Story :** US-01 — Lire un article complet (Epic 1 — Lecture & Recherche, 2 points)
- **Statut :** Planifié — prêt à démarrer

## 2. Sprint Goal

Permettre à un lecteur de consulter intégralement un article publié sur une page responsive, tout en garantissant qu'un article absent ou non publié reste inaccessible et renvoie une erreur 404.

## 3. User Story et critères d'acceptation

> En tant que lecteur, je veux lire un article publié dans son intégralité afin de découvrir les conseils et les expériences partagés par un lauréat.

- Un lecteur peut ouvrir la page publique d'un article publié.
- La page affiche le titre et l'intégralité du contenu de l'article.
- L'article est associé à son auteur lauréat.
- La page est lisible sur mobile et sur ordinateur.
- Un article inexistant ou non publié renvoie une erreur 404.
- Des tests automatisés vérifient les cas de lecture réussie et les deux cas 404.

## 4. Tâches du Sprint et Issues

Chaque commit ci-dessous ferme l'Issue correspondante grâce à `Closes #<numéro>`.

### Conception — UML et ADR-01

- Diagrammes Sprint 1 :
  - [Diagramme de contexte — Itération 1](../docs/analyse/diagramme-contexte-iteration-1.md)
  - [Diagramme de cas d'utilisation — Itération 1](../docs/analyse/diagramme-cas-utilisation-iteration-1.md)
  - [Diagramme de classes — Itération 1](../docs/conception/diagramme-classes-iteration-1.md)
  - [Diagramme de séquence — Lecture d'article — Itération 1](../docs/conception/sequence-lecture-article-iteration-1.md)
- Issue [#5 — Model the article-reading flow](https://github.com/oussamaBekkali/blog-des-laureats/issues/5) : produire les diagrammes de cas d'utilisation, de classes et de séquence du parcours de lecture, y compris le cas d'article indisponible.  
  Commit : `docs(US-01): model article reading flow (Closes #5)`
- Issue [#6 — Record ADR-01](https://github.com/oussamaBekkali/blog-des-laureats/issues/6) : documenter les décisions techniques et les choix restant à valider, en respectant l'architecture Contrôleur → Service.  
  Commit : `docs(US-01): record article reading ADR-01 (Closes #6)`

### Base de données

- Issue [#8 — Define and migrate article storage](https://github.com/oussamaBekkali/blog-des-laureats/issues/8) : définir et migrer le schéma minimal des articles, leur état de publication et leur relation avec les utilisateurs; vérifier l'application et le rollback de la migration.  
  Commit : `feat(US-01): add article storage migration (Closes #8)`
- Issue [#7 — Add the Article model and relationships](https://github.com/oussamaBekkali/blog-des-laureats/issues/7) : créer le modèle Eloquent Article et ses relations nécessaires avec le schéma retenu.  
  Commit : `feat(US-01): add Article model and relationships (Closes #7)`

### Back-end

- Issue [#9 — Implement published-article retrieval](https://github.com/oussamaBekkali/blog-des-laureats/issues/9) : implémenter dans le Service la récupération des seuls articles publiés; traiter les articles absents ou non publiés comme indisponibles.  
  Commit : `feat(US-01): retrieve published articles in service (Closes #9)`
- Issue [#4 — Add the article route and thin controller](https://github.com/oussamaBekkali/blog-des-laureats/issues/4) : ajouter la route publique et une action de contrôleur mince qui délègue au Service et fournit l'article à la vue.  
  Commit : `feat(US-01): add article route and controller (Closes #4)`

### Front-end

- Issue [#2 — Build the article display view](https://github.com/oussamaBekkali/blog-des-laureats/issues/2) : créer la vue Blade responsive affichant le titre et le contenu complet, sans y appliquer les règles de publication.  
  Commit : `feat(US-01): build responsive article view (Closes #2)`

### Tests

- Issue [#1 — Test acceptance criteria](https://github.com/oussamaBekkali/blog-des-laureats/issues/1) : ajouter des tests Feature pour la lecture réussie et les réponses 404 d'un article inexistant ou non publié.  
  Commit : `test(US-01): cover article reading and 404 cases (Closes #1)`

### Clôture — DoD, Review et rétrospective

- Issue [#3 — Complete Sprint 1 closure](https://github.com/oussamaBekkali/blog-des-laureats/issues/3) : vérifier la DoD, présenter US-01 en Sprint Review et consigner le résultat ainsi que les actions de rétrospective.  
  Commit : `docs(US-01): record sprint 1 review and retrospective (Closes #3)`

## 5. Definition of Done du Sprint 1

- Les critères d'acceptation de US-01 sont satisfaits.
- Les diagrammes UML et ADR-01 sont disponibles et cohérents avec l'implémentation.
- La migration peut être appliquée et annulée; le modèle et ses relations correspondent au schéma.
- Le contrôleur ne contient ni requête Eloquent ni règle métier de publication; le Service exclut les articles non publiés.
- La vue présente le contenu complet et reste lisible sur mobile et ordinateur.
- Les tests couvrent la lecture d'un article publié et les erreurs 404 pour un article absent ou non publié.
- `php artisan test` et `npm run build` passent sans erreur.
- La Sprint Review est réalisée et son résultat ainsi que la rétrospective sont consignés.
- Tous les livrables sont relus; les liens documentaires sont valides et les fichiers Markdown restent sous 150 lignes.
- Chaque Issue du Sprint est fermée par le commit correspondant contenant `Closes #<numéro>`.
