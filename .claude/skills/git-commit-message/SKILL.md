---
name: git-commit-message
description: Use when creating a git commit for this project — writing the message, choosing scope, deciding what to stage, and structuring multi-part changes.
---

# Git Commit Messages

## Convention

This project uses **Conventional Commits** with lowercase imperative subject lines.

```
<type>(<scope>): <short description>

[optional body]
```

## Types

| Type | When |
|------|------|
| `feat` | New feature or page |
| `fix` | Bug fix |
| `style` | CSS / visual changes only |
| `refactor` | Code restructure, no behavior change |
| `test` | Adding or updating tests |
| `chore` | Config, deps, tooling |
| `docs` | CLAUDE.md, README, comments |

## Scopes (this project)

`auth` · `heists` · `navbar` · `components` · `routing` · `config` · `tests`

Omit scope when change is cross-cutting.

## Rules

- Subject ≤ 72 chars, lowercase, no trailing period
- Imperative mood: `add login page` not `added login page`
- Body explains **why**, not what — only include when non-obvious
- Never use `git add -A` — stage specific files to avoid accidental secrets

## Examples

```
feat(heists): add create heist form with validation
fix(auth): redirect unauthenticated users to /login
style(navbar): align logo to left on mobile
test(components): add Skeleton render tests
chore: upgrade next to 16.1.5
```

## Multi-file Changes

Split into separate commits when:
- Changes are independently meaningful
- Types differ (e.g. `feat` + `chore`)

Bundle into one commit when:
- Files are tightly coupled (component + its test + its CSS)
