---
name: english-branch-translation
description: Detect non-English human-readable project content, create a dedicated eng- branch, and translate the project into English while preserving filenames, folders, identifiers, architecture, and application behavior.
---

# English Branch Translation

## Purpose

Ensure that project content is written in English.

Whenever this skill is invoked, inspect the project to determine whether its human-readable content is already in English.

If non-English content is found, create a dedicated English branch and translate the content into English without changing the project's structure or behavior.

## 1. Language Detection

Before making changes:

1. Inspect the repository and identify its main documentation, source code, comments, templates, and user-facing content.
2. Detect the languages used in human-readable content.
3. Distinguish human-readable text from programmatic identifiers and machine-readable values.
4. Determine whether translation is necessary.

### Decision

- If all relevant human-readable content is already in English, do not create a branch or modify files. Report that the project is already in English.
- If non-English human-readable content exists, continue with the Git workflow.

## 2. Git Branch Management

Before translating:

1. Identify the current branch.
2. Check the Git working tree.
3. Never overwrite or discard uncommitted changes.
4. If the working tree contains uncommitted changes, stop and explain that the user must commit or safely preserve them before proceeding.
5. Create a dedicated branch using this naming convention:

`eng-<current-branch>`

Examples:

- `main` → `eng-main`
- `sprint0` → `eng-sprint0`
- `feature/authentication` → `eng-feature-authentication`

6. If the target branch already exists, do not overwrite it. Check its state and ask before reusing it.
7. Verify that the new branch is active before modifying files.

**Important:** Never translate directly on the original branch.

## 3. Translation Scope

Scan the entire project recursively, including hidden project documentation directories.

Translate all non-English human-readable content, including:

- README files and Markdown documentation.
- Technical documentation and reports.
- Source-code comments.
- PHPDoc and DocBlocks.
- HTML and Blade templates.
- PHP user-facing strings.
- JavaScript and TypeScript messages.
- CSS comments.
- Form labels and placeholders.
- Buttons and navigation text.
- Validation and error messages.
- Notifications and flash messages.
- Seeder and sample data descriptions.
- Test descriptions and assertion messages.
- AI instructions and project documentation.
- Other text-based files containing human-readable content.

Do not overlook nested directories.

## 4. Strict Preservation Rules

This skill performs translation only, not refactoring.

### Preserve filenames and folders

- Never translate filenames.
- Never translate directory names.
- Never rename or move files.
- Never change file paths.
- Preserve the original project structure.

### Preserve programmatic identifiers

Never translate or rename:

- Classes.
- Methods and functions.
- Variables and properties.
- Constants.
- Interfaces and traits.
- Namespaces.
- Enums.
- Database tables and columns.
- API endpoints.
- Route names.
- Configuration keys.
- JSON keys and machine-readable identifiers.

### Preserve application behavior

- Do not modify business logic.
- Do not refactor code.
- Do not change dependencies or package versions.
- Do not modify database schemas.
- Do not change configuration values.
- Do not modify environment variables or secrets.
- Do not change API contracts.
- Do not introduce unnecessary files.

## 5. Translation Quality

All translations must:

- Use natural, professional English.
- Preserve the original meaning.
- Maintain technical accuracy.
- Use consistent terminology.
- Preserve the original level of detail.
- Keep Markdown formatting and document structure.
- Preserve links, references, code blocks, tables, and examples.

Translate only human-readable text.

When translating strings inside source code, preserve interpolation, escaping, quotation marks, and syntax.

## 6. Exclusions

Do not modify:

- Binary files.
- Images, icons, fonts, or media.
- Vendor and third-party dependencies.
- Node modules.
- Generated build artifacts.
- Cache files.
- Minified files.
- Lock files.
- Environment files and secrets.
- Machine-generated data that must retain its original format.

Do not translate content that must remain in another language for technical or business reasons. Report such exceptions.

## 7. Verification

After translation:

1. Scan the project again for non-English human-readable content.
2. Review every modified file.
3. Verify that filenames and folder names remain unchanged.
4. Verify that no files were accidentally added, deleted, or renamed.
5. Inspect the Git diff.
6. Run available syntax checks.
7. Run the project's existing tests when possible.
8. Run the build process if available.
9. Fix translation-related errors.

Never claim a check passed unless it was actually executed.

## 8. Final Report

Provide a concise report containing:

- Original branch.
- New English branch.
- Languages detected.
- Number of translated files.
- Categories of modified files.
- Excluded files and reasons.
- Remaining non-English content, if any.
- Verification commands and their results.
- Git status.
- Any unresolved issues.

Do not commit or push automatically unless explicitly requested.

## Core Principle

**English is the default language for all human-readable project content.**

Whenever non-English content is detected, create a dedicated `eng-` branch and translate it.

Always preserve filenames, folder names, programmatic identifiers, project architecture, and application behavior.

If the project is already in English, leave it untouched.
