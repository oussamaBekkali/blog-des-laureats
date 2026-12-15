# Product Backlog: Blog des Lauréats

## 1. Backlog Rules

This Product Backlog is based on the [Product
Vision](../docs/produit/vision-produit.md), [Personas](../docs/analyse/personas.md),
and the project framing note.

### 1.1 User Story Format

Each User Story follows this format:

> As a **[persona]**, I want **[action or feature]** so that
> **[expected benefit]**.

### 1.2 INVEST Criteria

User Stories must meet the INVEST criteria:

- **I — Independent:** It can be completed without an unnecessary
  dependency on another User Story.
- **N — Negotiable:** Its details can be discussed and clarified with
  the Product Owner.
- **V — Value:** It provides identifiable value to the user or product.
- **E — Estimable:** The team must be able to assess the effort required
  to complete it.
- **S — Small:** It must be limited enough to complete within a Sprint.
- **T — Testable:** Its result can be verified using acceptance criteria.

### 1.3 Story Point Estimation

Each User Story is estimated relatively based on its complexity, effort,
and uncertainties. The team uses the following Fibonacci values:
**1, 2, 3, 5, and 8**.

Story Points do not represent a duration in hours or days.

### 1.4 MoSCoW Prioritization

- **Must Have:** Essential functionality for the first version of the
  product.
- **Should Have:** Important functionality that can be implemented after
  the essential elements.
- **Could Have:** A desirable improvement if the team's capacity allows.
- **Won't Have:** Functionality excluded from the current version's
  scope.

------------------------------------------------------------------------

## 2. Major Blocks (Epics)

### Epic 1 — Reading & Search

Groups the features that allow visitors to discover, browse, and easily
find articles: homepage, full article view, categories, tags, and search.

### Epic 2 — Authors & Profiles

Groups the features related to laureates: registration or account access,
login, profile editing, and directory browsing.

### Epic 3 — Writing & Moderation

Groups the features that allow laureates to write and edit their articles
and then submit them through a validation process before publication.

### Epic 4 — Administration, Roles & API

Groups the blog administration features: category and tag management,
role and permission management using Laravel mechanisms, and access to
data through a JSON API.

------------------------------------------------------------------------

## 3. User Story List (MoSCoW prioritization)

### 3.1 Must Have — Essential

These features form the foundation of the first version of the Blog des
Lauréats.

#### US-01 — Read a full article

- **Epic:** Reading & Search
- **Estimate:** 2 Story Points
- **User Story:** As a reader, I want to read a complete published
  article so that I can discover advice and experiences shared by a
  laureate.

#### US-02 — View the latest articles on the homepage

- **Epic:** Reading & Search
- **Estimate:** 3 Story Points
- **User Story:** As a reader, I want to see the latest published articles
  on the homepage so that I can quickly discover new blog content.

#### US-03 — Filter and manage categories

- **Epics:** Reading & Search; Administration, Roles & API
- **Estimate:** 5 Story Points
- **User Story 1:** As a reader, I want to filter articles by category
  so that I can quickly find content that matches my interests.
- **User Story 2:** As an administrator, I want to create, edit, and
  delete categories so that I can organize the blog articles.

#### US-04 — Log in and edit a profile

- **Epic:** Authors & Profiles
- **Estimate:** 3 Story Points
- **User Story:** As a laureate, I want to log in to my account and edit
  my profile information so that I can present my journey and experience
  to readers.

#### US-05 — Write and edit an article with tags

- **Epic:** Writing & Moderation
- **Estimate:** 5 Story Points
- **User Story:** As a logged-in laureate, I want to create and edit my
  articles and associate tags with them so that I can share my experience
  and make my content easier to discover.

#### US-06 — Manage an article's validation lifecycle

- **Epic:** Writing & Moderation

- **Estimate:** 5 Story Points

- **User Story:** As a laureate, I want to save my article as a draft and
  then submit it for validation so that my content can be reviewed before
  publication.

- **Lifecycle:** `draft → pending → published → archived`.

- **Note:** Moving an article from one status to another must comply with
  the user's rights and authorized actions.

#### US-07 — Search and filter articles without reloading the page

- **Epics:** Reading & Search; Administration, Roles & API
- **Estimate:** 5 Story Points
- **User Story:** As a reader, I want to search for articles and refine
  the results without reloading the page so that I can find the
  information I need more quickly.

#### US-08 — Moderate articles and manage roles

- **Epic:** Administration, Roles & API
- **Estimate:** 5 Story Points
- **User Story 1:** As a moderator, I want to review pending articles
  and approve or reject them so that I can guarantee the quality of
  published content.
- **User Story 2:** As an administrator, I want to assign and manage
  user roles and permissions so that I can control access to the site's
  features.

------------------------------------------------------------------------

### 3.2 Should Have — Important

These features improve the blog experience but do not prevent the
essential foundation from being delivered.

#### US-09 — Browse the laureate directory

- **Epic:** Authors & Profiles
- **Estimate:** 3 Story Points
- **User Story:** As a reader, I want to browse the laureate directory
  and access their profiles so that I can discover the authors and their
  career paths.

#### US-10 — Display reading time

- **Epic:** Reading & Search
- **Estimate:** 1 Story Point
- **User Story:** As a reader, I want to see an estimated reading time
  for each article so that I can determine how much time to set aside to
  read it.

#### US-11 — Access data through a JSON API

- **Epic:** Administration, Roles & API

- **Estimate:** 3 Story Points

- **User Story:** As a developer of an authorized client application, I
  want to access blog data through a JSON API secured with Laravel
  Sanctum so that I can use it in another interface.

- **Technical scope:** Versioned endpoints under `/api/v1/` and protected
  according to access requirements.

------------------------------------------------------------------------

### 3.3 Could Have — Optional

This feature is an optional improvement that can be added if the team's
time and capacity allow.

#### US-12 — Share an article

- **Epic:** Reading & Search
- **Estimate:** 2 Story Points
- **User Story:** As a reader, I want to share an article using sharing
  buttons so that I can easily recommend content to other people.

------------------------------------------------------------------------

### 3.4 Won't Have — Out of scope for the current version

No User Story is currently classified in this category. Features that
are not selected for the current version can be added to this section
after discussion and validation with the Product Owner.

------------------------------------------------------------------------

## 4. Backlog Priority Order

The order below reflects the priorities established with the Product
Owner. Must Have User Stories should be addressed first, followed by
Should Have and then Could Have.

  -----------------------------------------------------------------------------
             Backlog order  Main epic         Priority         Story Points
  ---------------- ------- ----------------- ------------ ----------------
                 1 US-01  Reading & Search  Must Have                   2
                   Read a full article

                 2 US-02  Reading & Search  Must Have                   3
                   View the latest
                   articles on the
                   homepage

                 3 US-03  Reading & Search / Must Have                   5
                   Filter and manage Administration
                   categories

                 4 US-04  Authors & Profiles Must Have                   3
                   Log in and edit
                   your profile

                 5 US-05  Writing &          Must Have                   5
                   Edit an article   Moderation
                   with tags

                 6 US-06  Writing &          Must Have                   5
                   Manage an article Moderation
                   validation lifecycle

                 7 US-07  Reading & Search  Must Have                   5
                   Search and filter
                   without reloading
                   the page

                 8 US-08  Administration,   Must Have                   5
                   Moderate articles Roles & API
                   and manage roles

                 9 US-09  Authors & Profiles Should Have                 3
                   Browse the
                   laureate directory

                10 US-10  Reading & Search  Should Have                 1
                   Display reading
                   time

                11 US-11  Administration,   Should Have                 3
                   Access data via   Roles & API
                   the JSON API

                12 US-12  Reading & Search  Could Have                  2
                   Share an article
  -----------------------------------------------------------------------------

**Estimated total: 42 Story Points.**

------------------------------------------------------------------------

## 5. Validation with the Product Owner

The initial Product Backlog must be reviewed and validated with the
trainer, who serves as the Product Owner.

Validation must confirm:

- The relevance of the four Epics in relation to the Product Vision.
- The understanding and value of each User Story.
- Compliance with the INVEST criteria and the ability to define
  acceptance criteria.
- The consistency of Story Point estimates with the team.
- The MoSCoW priority order, particularly the eight Must Have User
  Stories.

**Status:** Initial backlog prepared from the trainer's reference
solution. Final validation of priorities and estimates remains to be
completed with the Product Owner.
