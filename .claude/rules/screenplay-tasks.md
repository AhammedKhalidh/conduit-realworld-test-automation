---
name: screenplay-tasks
applyTo:
  - "serenity-tests/src/screenplay/tasks/**/*.ts"
  - "serenity-tests/src/screenplay/interactions/**/*.ts"
  - "serenity-tests/src/screenplay/questions/**/*.ts"
  - "**/src/screenplay/tasks/**/*.ts"
  - "**/src/screenplay/interactions/**/*.ts"
  - "**/src/screenplay/questions/**/*.ts"
---

# Screenplay Task Rules

Apply when editing tasks, interactions, or questions.

- One file, one responsibility.
- Task classes expose static factory methods.
- Use Task.where with a readable activity label.
- No expect/assert calls inside task or interaction files.
- Keep interactions atomic.
- Questions should describe observable state only.
- Keep transport/browser setup out of tasks; rely on abilities.
- **Never use `Wait.for` (arbitrary time delays) in tasks or interactions.** Use `Wait.until(element, condition)` or `Wait.until(question, expectation)` to wait for observable state. Arbitrary sleeps hide real timing problems and make suites slow and unreliable.
- **Task class names must reflect business intent, not transport mechanism.** Name user-facing tasks after the goal: `Login`, `Register`, `PublishArticle` — not `LoginViaUI`, `RegisterViaUI`. Exception: API shortcut tasks used only for test data setup may keep the `ViaApi` suffix (e.g. `RegisterViaApi`) to explicitly signal they are a test-infrastructure shortcut, not a user journey.
