# Sprints Directory (`sprints/`)

This directory centralizes sprint planning and tracking using the Agile/Scrum methodology.

---

## 1. Purpose

- It contains the schedule and objectives for each project sprint.
- It serves as the single source of truth (SSOT) for identifying the active sprint and its associated Git branch.
- The AI agent checks this directory to determine which working branch to use.

---

## 2. Sprint Governance Rules

- Only the designer (or project manager) may add new sprints to the plan.
- The AI agent must never invent unapproved future sprints.
- Each active sprint must have its own Git branch in the format .

---

## 3. Contents

- [sprints.md](./sprints.md): Sprint planning tracking file.
