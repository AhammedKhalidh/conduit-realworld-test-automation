---
name: support-fixtures-and-data
applyTo:
  - "serenity-tests/src/support/**/*.ts"
  - "**/src/support/**/*.ts"
---

# Support, Fixtures, and Data Rules

Apply when editing fixtures, test data helpers, or support utilities.

- Generate unique values per run for user and article identities.
- Keep fixture builders deterministic and fluent.
- Avoid shared mutable globals.
- Document default values in builder classes.
- Keep helper APIs small and composable.
