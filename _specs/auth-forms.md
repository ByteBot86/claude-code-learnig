# Spec for auth-forms

branch: claude/feature/auth-forms
figma_component (if used): N/A

## Summary

Add functional login and signup forms to the existing `/login` and `/signup` pages. Each form includes an email field, a password field with a show/hide toggle, and a submit button. On submission, form data is logged to the browser console. Users can navigate between the two forms via a link.

## Functional Requirements

- The `/login` page renders a login form with:
  - An email input field
  - A password input field with a show/hide password toggle icon
  - A submit button labelled "Log In"
  - A link to navigate to `/signup`
- The `/signup` page renders a signup form with:
  - An email input field
  - A password input field with a show/hide password toggle icon
  - A submit button labelled "Sign Up"
  - A link to navigate to `/login`
- On form submission, log the submitted email and password values to the browser console (no backend calls)
- The password field defaults to hidden (`type="password"`); the toggle icon switches it to visible (`type="text"`) and back
- Both forms share the same visual structure and should use a shared form component or consistent markup

## Figma Design Reference (only if referenced)

N/A

## Possible Edge Cases

- User submits with empty fields — log should still fire (or form prevents submission via HTML required attributes)
- User toggles password visibility multiple times without losing the entered value
- User navigates between login and signup — form state should reset on page change

## Acceptance Criteria

- Visiting `/login` shows the login form with email, password (hidden by default), toggle icon, submit button, and a link to `/signup`
- Visiting `/signup` shows the signup form with the same fields, a submit button, and a link to `/login`
- Clicking the toggle icon reveals/hides the password field
- Submitting either form logs `{ email, password }` to the browser console
- The link on each form navigates to the other form page without a full page reload

## Open Questions

- Should the forms share a single reusable `AuthForm` component, or remain separate implementations in each page?
- Should empty-field submission be blocked (HTML `required`) or allowed through to the console log?
- Will real authentication (API calls, session handling) be added later — or is this console-only indefinitely?

## Testing Guidelines

Create a test file(s) in the ./tests folder for the new feature, and create meaningful tests cases, without going too heavy:

- Renders email and password fields
- Password field is hidden by default
- Toggle icon switches password visibility
- Submit button triggers console.log with email and password values
- Link on login form points to `/signup` and vice versa
