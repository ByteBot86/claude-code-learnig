# Footer Smile Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a static "Have a great day!" tagline below the date in the Footer component.

**Architecture:** Edit `components/Footer/Footer.tsx` to render a `<p>` with the tagline inside the existing `<footer>` element. Add one test to `tests/components/Footer.test.tsx` verifying the tagline is present.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Vitest + @testing-library/react

---

### Task 1: Add tagline to Footer (TDD)

**Files:**
- Modify: `components/Footer/Footer.tsx`
- Test: `tests/components/Footer.test.tsx`

**Step 1: Write the failing test**

Add a third test to `tests/components/Footer.test.tsx` (keep the existing two tests unchanged):

```tsx
it("displays the have a great day tagline", () => {
  render(<Footer />)
  expect(screen.getByRole("contentinfo")).toHaveTextContent("Have a great day!")
})
```

Full file after edit:

```tsx
import { render, screen } from "@testing-library/react"
import Footer from "@/components/Footer"

describe("Footer", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2024-03-15"))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders a footer element", () => {
    render(<Footer />)
    expect(screen.getByRole("contentinfo")).toBeInTheDocument()
  })

  it("displays the current date formatted as short weekday, month, day and year", () => {
    render(<Footer />)
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Fri, Mar 15, 2024")
  })

  it("displays the have a great day tagline", () => {
    render(<Footer />)
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Have a great day!")
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npx vitest run tests/components/Footer.test.tsx
```

Expected: FAIL — `"Have a great day!"` not found in footer

**Step 3: Update Footer component**

Edit `components/Footer/Footer.tsx` to add the tagline:

```tsx
"use client"

import { useState } from "react"
import styles from "./Footer.module.css"

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function Footer() {
  const [date] = useState(() => formatDate(new Date()))

  return (
    <footer className={styles.footer}>
      {date}
      <p>Have a great day!</p>
    </footer>
  )
}
```

**Step 4: Run test to verify it passes**

```bash
npx vitest run tests/components/Footer.test.tsx
```

Expected: PASS — 3 tests passing

**Step 5: Run full test suite**

```bash
npx vitest run
```

Expected: all tests pass

**Step 6: Commit**

```bash
git add components/Footer/Footer.tsx tests/components/Footer.test.tsx
git commit -m "feat(components): add have a great day tagline to Footer"
```

---

### Task 2: Push branch

```bash
git push -u origin footer-smile
```
