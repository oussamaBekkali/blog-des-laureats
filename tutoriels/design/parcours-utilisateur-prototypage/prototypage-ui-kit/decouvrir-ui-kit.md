# Découvrir le UI Kit avec Tailwind CSS et Preline UI

**Tutoriel :** T.311.122 — **UA :** UA.311.12  
**Domaine :** Cadrage des besoins avec le Design Thinking  
**Projet :** Software Project Management

Ce mini-kit définit les règles visuelles d’une application de gestion de projet. Le but est de rendre les tâches faciles à parcourir pour les chefs de projet comme pour les développeurs, sans surcharger l’écran.

## 1. UI Kit et identité visuelle

### Palette de couleurs

La maquette utilise des tons chauds de papier et d’encre pour garder l’écran calme. Le turquoise sert d’accent pour l’action principale et la navigation active ; les couleurs de statut restent réservées au sens des tâches. Chaque statut est aussi écrit en toutes lettres, afin que la couleur ne porte pas seule l’information.

| Rôle | Couleur | Classes Tailwind personnalisées |
|---|---|---|
| Accent principal — marque et action | Turquoise profond `#0F766E` | `bg-brand text-white`, `border-brand`, `text-brand` |
| Fond général — papier | Ivoire `#F7F4EE` | `bg-paper` |
| Surface — carte et panneau | Blanc chaud `#FDFBF7` | `bg-paper-surface` |
| Surface élevée — sélection et champ | Beige clair `#EFE9DF` | `bg-paper-raised` |
| Texte principal — encre | Brun très sombre `#1F1B16` | `text-ink` |
| Texte secondaire | Brun-gris `#5E554A` | `text-ink-secondary` |
| Métadonnées et icônes discrètes | Brun-gris doux `#7B7266` | `text-ink-muted` |
| Bordures fines | Beige-gris `#E5E0D6` | `border-line` |
| En attente | Fond beige et texte brun-gris | `bg-status-pending text-status-pending-ink` |
| En cours | Fond bleu-gris et texte bleu profond | `bg-status-progress text-status-progress-ink` |
| Terminée | Fond vert doux et texte vert profond | `bg-status-complete text-status-complete-ink` |
| Priorité élevée | Fond terre doux et texte brun | `bg-priority text-priority-ink` |

Ces noms de classes sont des couleurs personnalisées du thème Tailwind. Ajouter la configuration suivante avant d’utiliser les classes dans les composants :

```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          paper: { DEFAULT: "#f7f4ee", surface: "#fdfbf7", raised: "#efe9df" },
          ink: { DEFAULT: "#1f1b16", secondary: "#5e554a", muted: "#7b7266" },
          line: "#e5e0d6",
          brand: "#0f766e",
          "status-pending": { DEFAULT: "#efe9df", ink: "#5e554a" },
          "status-progress": { DEFAULT: "#eaf0f6", ink: "#37556f" },
          "status-complete": { DEFAULT: "#e7f2eb", ink: "#2c6548" },
          priority: { DEFAULT: "#f4ece4", ink: "#7b4b28" }
        },
        fontFamily: {
          sans: ["Instrument Sans", "sans-serif"],
          mono: ["IBM Plex Mono", "monospace"]
        }
      }
    }
  };
</script>
```

Le bouton principal utilise `bg-brand text-white`. Une priorité élevée est indiquée sobrement avec `text-priority-ink`, tandis que les couleurs de statut sont réservées aux statuts.

### Typographie et hiérarchie

La maquette utilise **Instrument Sans** pour l’interface et **IBM Plex Mono** pour les chiffres de suivi. Les deux polices sont chargées, puis reliées aux classes Tailwind `font-sans` et `font-mono`.

```css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&display=swap');
```

| Niveau | Usage | Classes Tailwind |
|---|---|---|
| Titre principal | Titre de la page | `font-sans text-3xl sm:text-4xl font-medium leading-tight text-ink` |
| Titre de section | « Tâches de l’équipe » | `font-sans text-2xl font-medium text-ink` |
| Titre de carte | Nom de la tâche | `font-sans text-base font-medium text-ink` |
| Texte courant | Description et contenu | `font-sans text-sm leading-5 text-ink-secondary` |
| Petit texte | Date et métadonnées | `font-sans text-xs text-ink-muted` |
| Chiffre de suivi | Compteurs et échéances | `font-mono tabular-nums text-3xl font-medium text-ink` |

Limiter les graisses à `font-normal`, `font-medium` et `font-semibold`. Utiliser `tabular-nums` pour aligner les nombres ; éviter les zéros de remplissage, comme « 08 ».

### Espacements, arrondis et ombres

- Suivre une grille de 4 px : `gap-4`, `p-4`, `space-y-3`. Pour les cartes, `p-4 sm:p-5`.
- Cartes : `rounded-xl` ; panneaux : `rounded-2xl` ; boutons et champs : `rounded-lg`. Réserver `rounded-full` aux avatars et petits points d’état.
- Les cartes gardent une bordure discrète et pas d’ombre : `border border-line bg-paper-surface shadow-none`. Réserver une ombre neutre légère aux fenêtres flottantes, par exemple `shadow-[0_8px_24px_rgba(31,27,22,0.06)]`.
- Conserver un focus clavier visible : `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`.
- Les boutons principaux et le menu mobile ont une hauteur tactile d’au moins 44 px (`min-h-11`). Les liens de navigation peuvent être plus compacts (`min-h-9`).

## 2. Composants principaux

### En-tête / barre de navigation

- **Rôle :** identifier l’application et ouvrir les vues Tableau de bord, Tâches et Développeurs.
- **Structure visuelle :** navigation latérale avec logo « SP » sur grand écran ; en-tête compact avec nom du produit et bouton de menu sur mobile.
- **Classes :** navigation de bureau `fixed inset-y-0 w-64 border-r border-line bg-paper-surface`; lien actif `rounded-md border-l-2 border-brand bg-paper-raised`; en-tête mobile `border-b border-line bg-paper-surface`; liens `min-h-9 rounded-md px-3 text-sm text-ink-secondary`.
- **Mobile :** le menu est replié sous l’en-tête ; le bouton d’au moins 44 px porte un nom accessible et `aria-expanded`.
- **Tablette :** conserver l’en-tête repliable jusqu’au point de rupture choisi ; garder les liens assez espacés pour le toucher.
- **Bureau :** afficher la barre latérale de 256 px et réserver l’espace restant au contenu.
- **Patron Preline vérifié :** utiliser **Navbar** pour la navigation et **Collapse** pour le menu mobile. Le bouton porte `data-hs-collapse="#menu-mobile"` et `aria-controls="#menu-mobile"` ; la cible porte `id="menu-mobile"` et `hs-collapse hidden`. Le greffon Collapse doit être chargé pour rendre le menu interactif.

### Section d’accueil (Hero)

- **Rôle :** montrer d’emblée l’avancement des tâches et donner accès à leur création.
- **Structure visuelle :** titre « Tâches et avancement », résumé « 24 tâches à suivre sur 3 projets actifs » et bouton « Nouvelle tâche ».
- **Classes :** zone `flex flex-col gap-5 pt-8 md:flex-row md:items-end md:justify-between`; titre `text-3xl font-medium leading-tight text-ink sm:text-4xl`; résumé `text-base leading-6 text-ink-secondary`; action `inline-flex min-h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-medium text-white hover:bg-teal-800`.
- **Mobile :** titre, résumé et bouton sont empilés ; le bouton reste facile à toucher.
- **Tablette et bureau :** titre et action se placent sur une ligne à partir de `md:`, dans une zone de contenu fluide.
- **Patron Preline :** composition classique de section d’accueil avec titre, texte et bouton. Aucun composant Preline spécialisé n’est nécessaire.

### Carte de tâche

- **Rôle :** résumer une tâche, son développeur responsable, son échéance et son état.
- **Structure visuelle :** cartes en liste verticale, reliées par un fin rail de jalons ; chaque ligne contient le titre, la description, le développeur, la date, la priorité et le statut.
- **Classes :** ligne `relative pl-8`; carte `grid gap-4 rounded-xl border border-line bg-paper-surface p-4 sm:grid-cols-[minmax(0,1.55fr)_minmax(150px,0.8fr)_100px_128px] sm:items-center sm:px-5`; point d’état `size-[10px] rounded-full`; libellé de statut `text-sm font-medium text-status-progress-ink`. Employer la variante de texte correspondante à chaque statut.
- **Mobile :** les informations s’empilent dans la carte ; le rail et son point restent dans la marge à gauche.
- **Tablette et bureau :** titre, développeur, échéance et statut s’alignent en colonnes ; garder la carte sur toute la largeur disponible au lieu de réduire les tâches en petites vignettes.
- **Patron Preline vérifié :** composant **Cards**, en particulier une carte simple ou avec en-tête et pied de carte. L’affichage des informations de tâche reste une composition Tailwind adaptée au besoin.

### Pied de page

- **Rôle :** rappeler le nom de l’application et ses informations de copyright.
- **Structure visuelle :** nom de l’application et copyright ; liens utiles vers le tableau de bord, les tâches et les développeurs.
- **Classes :** `border-t border-line bg-paper-surface`, conteneur `mx-auto flex max-w-[1480px] flex-col gap-3 px-4 py-5 text-xs text-ink-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8`, liens `text-brand hover:text-teal-800`.
- **Mobile :** nom, liens et copyright s’empilent avec `flex-col`.
- **Tablette et bureau :** nom/copyright et liens sont distribués sur une ligne avec `md:flex-row md:justify-between`.
- **Patron Preline :** pied de page sémantique réalisé en HTML et Tailwind ; aucun composant Preline particulier n’est requis.

## 3. Design responsive

Les classes Tailwind sont mobiles par défaut : les préfixes `sm:`, `md:` et `lg:` appliquent des ajustements à partir de ces seuils. Les contenus doivent pouvoir se réorganiser sans défilement horizontal.

| Composant | Mobile (par défaut) | Tablette (`sm:` / `md:`) | Bureau (`lg:`) |
|---|---|---|---|
| Barre de navigation | en-tête compact et menu repliable via `hs-collapse` | en-tête conservé, liens espacés pour le toucher | barre latérale `lg:flex lg:w-64` |
| Section d’accueil | titre et action empilés, `px-4 pt-8` | titre/action sur une ligne à partir de `md:flex-row` | contenu fluide avec marge latérale `lg:pl-64` |
| Carte de tâche | détails empilés, rail d’état visible | colonnes d’informations avec `sm:grid-cols-[...]` | carte en pleine largeur ; les colonnes gardent une largeur lisible |
| Pied de page | nom et copyright empilés | `md:flex-row md:justify-between` | contenu aligné dans le conteneur principal |

Les seuils sont des points de départ, à ajuster selon le contenu. Vérifier l’interface autour de 375 px, 768 px, 1024 px et 1440 px, avec le zoom du navigateur conservé et sans défilement horizontal.

## 4. Exemples visuels en HTML et Tailwind CSS

Les extraits ci-dessous montrent les classes clés. Les liens `href` sont des exemples de destinations dans l’application.

### En-tête avec menu mobile Preline

Le nom et les attributs du Collapse ci-dessous suivent la documentation Preline. Le grand écran utilise une barre latérale ; le petit écran affiche son propre en-tête et menu repliable.

```html
<aside class="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-line bg-paper-surface lg:flex">
  <a href="#accueil" class="flex items-center gap-3 border-b border-line px-6 py-5 text-ink">
    <span aria-hidden="true" class="grid size-9 place-items-center rounded-lg bg-brand text-xs font-medium text-white">SP</span>
    <span class="text-sm font-semibold">Software Project Management</span>
  </a>
  <nav aria-label="Navigation principale" class="space-y-1 px-4 py-6">
    <a href="#accueil" aria-current="page" class="flex min-h-9 items-center rounded-md border-l-2 border-brand bg-paper-raised px-3 text-sm font-medium text-ink">Tableau de bord</a>
    <a href="#taches" class="flex min-h-9 items-center rounded-md px-3 text-sm text-ink-secondary hover:bg-paper-raised">Tâches</a>
    <a href="#developpeurs" class="flex min-h-9 items-center rounded-md px-3 text-sm text-ink-secondary hover:bg-paper-raised">Développeurs</a>
  </nav>
</aside>

<header class="border-b border-line bg-paper-surface lg:hidden">
  <div class="flex min-h-14 items-center justify-between px-4">
    <a href="#accueil" class="flex items-center gap-2.5 text-sm font-medium text-ink">Software Project Management</a>
    <button type="button" class="hs-collapse-toggle min-h-11 rounded-lg border border-line px-3 text-sm text-ink-secondary focus-visible:ring-2 focus-visible:ring-brand"
      id="menu-mobile-toggle" aria-expanded="false" aria-controls="#menu-mobile" data-hs-collapse="#menu-mobile">
      <span class="sr-only">Ouvrir le menu</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-4" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/>
      </svg>
    </button>
  </div>
  <nav id="menu-mobile" aria-labelledby="menu-mobile-toggle" class="hs-collapse hidden border-t border-line px-4 py-2">
    <a href="#accueil" class="block rounded-md bg-paper-raised px-3 py-2.5 text-sm text-ink">Tableau de bord</a>
    <a href="#taches" class="block rounded-md px-3 py-2.5 text-sm text-ink-secondary hover:bg-paper-raised">Tâches</a>
    <a href="#developpeurs" class="block rounded-md px-3 py-2.5 text-sm text-ink-secondary hover:bg-paper-raised">Développeurs</a>
  </nav>
</header>
```

### Section d’accueil

```html
<section id="accueil" class="flex flex-col gap-5 pt-8 md:flex-row md:items-end md:justify-between">
  <div>
    <p class="text-sm text-ink-muted">Mercredi 16 décembre 2026</p>
    <h1 class="mt-2 font-sans text-3xl font-medium leading-tight text-ink sm:text-4xl">
      Tâches et avancement
    </h1>
    <p class="mt-2 text-base leading-6 text-ink-secondary">
      24 tâches à suivre sur 3 projets actifs
    </p>
  </div>
  <button type="button" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-medium text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
    Nouvelle tâche
  </button>
</section>
```

### Carte de tâche

```html
<ol class="relative space-y-3">
  <li class="relative pl-8">
    <span aria-hidden="true" class="absolute left-[3px] top-1/2 size-[10px] -translate-y-1/2 rounded-full border-2 border-paper bg-status-progress-ink"></span>
    <article class="grid gap-4 rounded-xl border border-line bg-paper-surface p-4 sm:grid-cols-[minmax(0,1.55fr)_minmax(150px,0.8fr)_100px_128px] sm:items-center sm:px-5">
      <div>
        <h3 class="text-base font-medium text-ink">Créer la page de connexion</h3>
        <p class="mt-1 text-sm leading-5 text-ink-secondary">Vérifier le formulaire sur mobile</p>
      </div>
      <div>
        <p class="text-xs text-ink-muted">Développeuse</p>
        <p class="mt-1 text-sm text-ink">Lina Martin</p>
      </div>
      <div>
        <p class="text-xs text-ink-muted">Échéance</p>
        <time datetime="2026-12-18" class="mt-1 block text-sm tabular-nums text-ink">18 déc.</time>
      </div>
      <div>
        <p class="text-xs text-ink-muted">Statut</p>
        <p class="mt-1 text-sm font-medium text-status-progress-ink">En cours</p>
        <p class="mt-2 text-xs text-priority-ink">Priorité élevée</p>
      </div>
    </article>
  </li>
</ol>
```

Pour une tâche en attente, utiliser `text-status-pending-ink` et le libellé « En attente ». Pour une tâche terminée, utiliser `text-status-complete-ink` et « Terminée ». Garder ces libellés, car la couleur seule ne suffit pas à identifier l’état.

### Pied de page

```html
<footer class="border-t border-line bg-paper-surface">
  <div class="mx-auto flex max-w-[1480px] flex-col gap-3 px-4 py-5 text-xs text-ink-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
    <div>
      <p class="font-medium text-ink">Software Project Management</p>
      <p class="mt-1">© 2026 Tous droits réservés</p>
    </div>
    <nav aria-label="Navigation de pied de page" class="flex flex-wrap gap-x-4 gap-y-2">
      <a href="#accueil" class="text-brand hover:text-teal-800">Tableau de bord</a>
      <a href="#taches" class="text-brand hover:text-teal-800">Tâches</a>
      <a href="#developpeurs" class="text-brand hover:text-teal-800">Développeurs</a>
    </nav>
  </div>
</footer>
```

**Références Preline vérifiées :** [Navbar et navigation repliable](https://preline.co/docs/components/navbar.html), [greffon Collapse et attributs de déclenchement](https://preline.co/plugins/collapse.html), [Cards](https://preline.co/docs/components/card.html). Le menu interactif nécessite le greffon Collapse de Preline, par exemple avec `import "@preline/collapse";` lorsqu’il est installé via un bundler.
