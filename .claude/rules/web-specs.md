---
name: web-specs
applyTo:
  - "serenity-tests/src/spec/web/**/*.spec.ts"
  - "**/src/spec/web/**/*.spec.ts"
---

# Web Spec Rules

Apply when creating or editing web end-to-end specs.

- Use Screenplay tasks and questions; avoid raw page API in specs.
- Prefer stable selectors from .claude/docs/frontend-route-selector-map.md.
- Assert observable UI state with `Ensure.that(...)`, not arbitrary waits.
- Keep scenarios focused on user-visible outcomes.
- Cover positive and critical negative outcomes.
- Use unique runtime data for users and article content.
- **Do not call `Wait.until(...)` in spec files.** Post-action synchronisation belongs inside the Task that performs the action. Specs read assertions; tasks handle timing.
- **Do not configure actor abilities inline in spec files.** Use `actorCalled(name)` only; abilities are wired by the Cast in `jasmine-bootstrap.js`.
- **Spec `it(...)` descriptions and task labels must use domain language.** A non-technical stakeholder must understand the scenario without knowledge of Serenity/JS or Playwright APIs.
- **Actor setup data (API registrations, article creation) belongs in `beforeEach` using setup actors, not inside `it` blocks.**
- **Keep spec files implementation-light.** Move helper interfaces/functions and low-level setup code (token extraction, ability wiring, payload shape construction) to `src/support/helpers/**` or dedicated setup tasks.
- **`beforeEach` should state scenario intent, not mechanics.** Prefer one high-level setup helper call per scenario.
- **Do not assert raw page locators in spec files.** Prefer domain web questions from `src/screenplay/questions/web/**` (e.g., `ArticlePage.articleBody()`, `AuthPage.errorMessages()`).
