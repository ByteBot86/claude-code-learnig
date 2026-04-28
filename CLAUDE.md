# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev                       # dev server at http://localhost:3000
npm run build                     # production build
npm run lint                      # ESLint (Next core-web-vitals + TS configs)
npm run test                      # Vitest in watch mode
npx vitest run                    # run all tests once (CI-style)
npx vitest run path/to/file       # run a single test file
npx vitest run -t "test name"     # run tests matching a name pattern
```

## Architecture

**Next.js 16 App Router** with React 19 and TypeScript strict mode. The app is called **Pocket Heist** — a gamified micro-task/office-missions management tool.

### Route groups

The app splits unauthenticated and authenticated UI into two route groups that share no layout chrome:

- `app/(public)/` — splash (`/`), `/login`, `/signup`, `/preview`. The splash page is intended as a redirect hub: logged-in → `/heists`, logged-out → `/login` (logic not yet implemented).
- `app/(dashboard)/` — `/heists` (lists active/assigned/expired sections), `/heists/create`, `/heists/[id]`. The group's layout wraps every page with `<Navbar />`.

The root `app/layout.tsx` only sets `<html>`, `<body>`, and global metadata — it does not render navigation, so each group controls its own chrome.

### Components and styling

- Components live under `components/<Name>/` with an `index.ts` barrel export and a co-located `*.module.css` for scoped styles.
- Tailwind v4 is wired through PostCSS. Theme tokens (colors, font) are declared as `@theme` CSS variables in `app/globals.css`, alongside shared layout utility classes (`.page-content`, `.center-content`, `.form-title`, `.btn`).
- Pattern: use Tailwind utilities for layout/spacing and CSS Modules with `@apply` for component-specific style bundles.
- `app/(public)/preview/` is a scratch page for previewing newly built UI components in isolation.

### Path aliases

`@/*` maps to the project root (configured in `tsconfig.json` and honored in tests via `vite-tsconfig-paths`). Use `@/components/...`, `@/app/...` rather than long relative paths.

### Testing

- Vitest + `@testing-library/react` running in jsdom.
- `vitest.setup.ts` registers `@testing-library/jest-dom/vitest` matchers.
- `globals: true` in `vitest.config.mts` plus `"types": ["vitest/globals"]` in `tsconfig.json` means `describe`, `it`, `expect` are ambient — no imports needed.
- Tests live in `tests/components/` (not co-located with source files).

### Git

- Use `git switch -c` to create new branches, not `git checkout -b`.
- Keep project dependencies minimal.
