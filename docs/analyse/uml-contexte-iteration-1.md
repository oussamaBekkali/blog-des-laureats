# Context Diagram — Blog des Lauréats

- **Phase:** Analyse
- **Iteration:** 1
- **Tutorial:** T.311.212
- **Title:** Context Diagram — Blog des Lauréats

```mermaid
usecase-beta
    Blog[Blog des Lauréats]
    actor Visitor("Visitor / Learner (Youssef)")
    actor Author("Laureate Author (Sara)")
    actor Moderator("Moderator / Admin (Karim)")
    Visitor -- "Reads articles" --> Blog
    Author -- "Writes and manages articles" --> Blog
    Moderator -- "Moderates articles and categories" --> Blog
```
