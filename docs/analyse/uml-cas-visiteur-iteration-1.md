# Use Case Diagram — Visitor / Learner

- **Phase:** Analyse
- **Iteration:** 1
- **Tutorial:** T.311.213
- **Title:** Use Cases for the Visitor / Learner

```mermaid
usecase-beta
    actor Visitor("Visitor / Learner (Youssef)")

    systemBoundary Blog["Blog des Lauréats"]
        UC11("UC1.1 — Consult the list of published articles")
        UC12("UC1.2 — Read a complete published article")
    end

    Visitor --> UC11
    Visitor --> UC12
```
