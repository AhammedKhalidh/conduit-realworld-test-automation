---
name: api-specs
applyTo:
  - "serenity-tests/src/spec/api/**/*.spec.ts"
  - "**/src/spec/api/**/*.spec.ts"
---

# API Spec Rules

Apply when creating or editing API spec files.

- Use describe/it with business-readable titles.
- Use Ensure.that(...) and LastResponse questions for assertions.
- Cover happy + negative + authorization cases.
- Prefer UniqueData for users/articles to avoid collisions.
- Keep runtime-state mechanics (notes/set/get, temporary variable wiring) out of spec files when possible; place them in support helpers or setup tasks and expose business-level helpers/questions to specs.
- Do not hardcode JWTs.
- Honor backend status code behavior defined in .claude/docs/api-route-map.md.
- Include cleanup for created entities when practical.
- Keep `*.spec.ts` focused on business scenarios and assertions; extract reusable setup helpers/interfaces into support helpers or screenplay tasks.
- In `src/spec/api/**/*.spec.ts`, do not use raw `Send.a(...)` or direct `LastResponse.body<any>().x.y` assertions. Use API domain tasks/questions from `src/screenplay/tasks/api/**` and `src/screenplay/questions/api/**`.
- Keep `Ensure.that(...)` in specs, but assert against business-level questions (e.g., article title, follow state, favorites count).
- In `src/spec/api/**/*.spec.ts`, avoid `notes().set/get` unless there is no viable abstraction. Prefer direct answers from domain questions or helper functions that return typed scenario context.
- API domain questions used by specs should expose readable labels via `Question.about('fieldLabel', ...)` so Serenity reports show business field names (for example `articleSlug`, `articleTitle`, `profileFollowing`) instead of only raw primitive comparisons.
