# Footer Design

**Date:** 2026-04-28

## Summary

Add a Footer component to every page of the Pocket Heist app that displays the current date in `Mon, Apr 28 2026` format.

## Approach

Place `<Footer />` in the root `app/layout.tsx` so it renders on all pages without duplication.

## Component

- `components/Footer/Footer.tsx` — server component, renders a `<footer>` with current date via `new Date()` formatted with `toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })`
- `components/Footer/Footer.module.css` — scoped styles using `@apply`
- `components/Footer/index.ts` — barrel export

## Placement

Root `app/layout.tsx` renders `<Footer />` below `{children}`.

## Testing

`tests/components/Footer.test.tsx` — verifies footer renders and contains a date string.
