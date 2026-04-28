# Authentication Forms Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add functional login and signup forms to the existing `/login` and `/signup` pages, with email/password fields, a password show/hide toggle, console-log on submit, and a link to switch between forms.

**Architecture:** A single shared `AuthForm` client component accepts a `type` prop (`"login" | "signup"`) and renders the correct heading, button label, switch link, and console.log message. Both page files become thin wrappers that pass the type prop. State for password visibility lives inside `AuthForm` via `useState`.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4 + CSS Modules, lucide-react (Eye/EyeOff icons), Vitest + React Testing Library

---

## Context

The `/login` and `/signup` pages are currently empty shells with only an `<h2>` heading. This task wires them up with real forms. Authentication will be added later — for now, submit just logs to the console.

---

## Task 1: Write failing tests for AuthForm

**Files:**
- Create: `tests/components/AuthForm.test.tsx`

**Step 1: Create the test file**

```tsx
import { render, screen, fireEvent } from "@testing-library/react"
import AuthForm from "@/components/AuthForm"

describe("AuthForm - login", () => {
  it("renders email and password fields", () => {
    render(<AuthForm type="login" />)
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
  })

  it("password field is hidden by default", () => {
    render(<AuthForm type="login" />)
    expect(screen.getByLabelText(/password/i)).toHaveAttribute("type", "password")
  })

  it("toggle button reveals the password", () => {
    render(<AuthForm type="login" />)
    const toggle = screen.getByRole("button", { name: /show password/i })
    fireEvent.click(toggle)
    expect(screen.getByLabelText(/password/i)).toHaveAttribute("type", "text")
  })

  it("renders a Log In submit button", () => {
    render(<AuthForm type="login" />)
    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument()
  })

  it("renders a link to the signup page", () => {
    render(<AuthForm type="login" />)
    const link = screen.getByRole("link", { name: /sign up/i })
    expect(link).toHaveAttribute("href", "/signup")
  })

  it("logs email and password to console on submit", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {})
    render(<AuthForm type="login" />)
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "secret" } })
    fireEvent.submit(screen.getByRole("form"))
    expect(spy).toHaveBeenCalledWith("Login submitted", { email: "test@example.com", password: "secret" })
    spy.mockRestore()
  })
})

describe("AuthForm - signup", () => {
  it("renders a Sign Up submit button", () => {
    render(<AuthForm type="signup" />)
    expect(screen.getByRole("button", { name: /sign up/i })).toBeInTheDocument()
  })

  it("renders a link to the login page", () => {
    render(<AuthForm type="signup" />)
    const link = screen.getByRole("link", { name: /log in/i })
    expect(link).toHaveAttribute("href", "/login")
  })

  it("logs email and password to console on submit", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {})
    render(<AuthForm type="signup" />)
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "new@example.com" } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "pass123" } })
    fireEvent.submit(screen.getByRole("form"))
    expect(spy).toHaveBeenCalledWith("Signup submitted", { email: "new@example.com", password: "pass123" })
    spy.mockRestore()
  })
})
```

**Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/components/AuthForm.test.tsx`
Expected: FAIL — "Cannot find module '@/components/AuthForm'"

---

## Task 2: Implement the AuthForm component

**Files:**
- Create: `components/AuthForm/AuthForm.tsx`
- Create: `components/AuthForm/AuthForm.module.css`
- Create: `components/AuthForm/index.ts`

**Step 1: Create `components/AuthForm/index.ts`**

```ts
export { default } from "./AuthForm"
```

**Step 2: Create `components/AuthForm/AuthForm.module.css`**

```css
.form {
  @apply flex flex-col gap-4 mt-6;
}

.field {
  @apply flex flex-col gap-1;
}

.field label {
  @apply text-sm font-medium text-body;
}

.field input {
  @apply w-full px-3 py-2 rounded-md bg-lighter text-heading border border-transparent focus:outline-none focus:border-primary;
}

.passwordWrapper {
  @apply relative;
}

.passwordWrapper input {
  @apply pr-10;
}

.toggleBtn {
  @apply absolute right-3 top-1/2 -translate-y-1/2 text-body hover:text-heading transition-colors;
}

.switchText {
  @apply text-sm text-center text-body mt-2;
}

.switchText a {
  @apply text-primary hover:text-secondary underline;
}
```

**Step 3: Create `components/AuthForm/AuthForm.tsx`**

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import styles from "./AuthForm.module.css"

type AuthFormProps = {
  type: "login" | "signup"
}

export default function AuthForm({ type }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const isLogin = type === "login"
  const label = isLogin ? "Log In" : "Sign Up"

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log(`${isLogin ? "Login" : "Signup"} submitted`, { email, password })
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      aria-label={label}
    >
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="password">Password</label>
        <div className={styles.passwordWrapper}>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isLogin ? "current-password" : "new-password"}
          />
          <button
            type="button"
            className={styles.toggleBtn}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((v) => !v)}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <button type="submit" className="btn">
        {label}
      </button>

      <p className={styles.switchText}>
        {isLogin ? (
          <>Don&apos;t have an account? <Link href="/signup">Sign up</Link></>
        ) : (
          <>Already have an account? <Link href="/login">Log in</Link></>
        )}
      </p>
    </form>
  )
}
```

**Step 4: Run tests to verify they pass**

Run: `npx vitest run tests/components/AuthForm.test.tsx`
Expected: All tests PASS

**Step 5: Commit**

```bash
git add components/AuthForm/ tests/components/AuthForm.test.tsx
git commit -m "feat(auth): add AuthForm component with password toggle and console logging"
```

---

## Task 3: Wire AuthForm into the login and signup pages

**Files:**
- Modify: `app/(public)/login/page.tsx`
- Modify: `app/(public)/signup/page.tsx`

**Step 1: Update `app/(public)/login/page.tsx`**

```tsx
import AuthForm from "@/components/AuthForm"

export default function LoginPage() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h2 className="form-title">Log in to Your Account</h2>
        <AuthForm type="login" />
      </div>
    </div>
  )
}
```

**Step 2: Update `app/(public)/signup/page.tsx`**

```tsx
import AuthForm from "@/components/AuthForm"

export default function SignupPage() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h2 className="form-title">Sign up for an Account</h2>
        <AuthForm type="signup" />
      </div>
    </div>
  )
}
```

**Step 3: Commit**

```bash
git add app/(public)/login/page.tsx app/(public)/signup/page.tsx
git commit -m "feat(auth): wire AuthForm into login and signup pages"
```

---

## Verification

1. Run all tests: `npx vitest run`
2. Start dev server: `npm run dev`
3. Visit `http://localhost:3000/login` — verify form renders with email, password, toggle, submit button, and link to `/signup`
4. Visit `http://localhost:3000/signup` — verify same with link to `/login`
5. Enter values and submit — open browser console and confirm log output: `Login submitted { email: '...', password: '...' }`
6. Click password toggle — verify field switches between `password` and `text` type
7. Click the switch link — verify navigation between the two pages
