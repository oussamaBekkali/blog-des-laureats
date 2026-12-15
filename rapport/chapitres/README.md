# Chapters Subdirectory (`rapport/chapitres/`)

This subdirectory contains the individual chapters that make up the project report.

## 1. Purpose

- Divide the report into clear, independent modules.
- Allow the learner to focus on one chapter at a time.
- Facilitate collaboration and code/documentation reviews.

## 2. Included Chapters

- `01-introduction.md`: Context, objectives, and methodology.
- `02-conclusion.md`: Summary of learning, technical review, and future directions.

## 3. Naming and Compilation Rules

- Name files with an ordered numeric prefix (`01-...`, `02-...`).
- Start each file with a level-one Markdown heading (`# Chapter N: ...`).
- The `../concat-chapitres.js` script automatically reads these files in alphabetical order to generate the consolidated report `rapport-blog.md`.
