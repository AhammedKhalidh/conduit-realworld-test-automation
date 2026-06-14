# CLAUDE.md - Conduit RealWorld Serenity/JS Working Guide

Last updated: 2026-06-13

This file is intentionally short. Keep it under 200 lines.
Use it for always-on rules only.
Move heavy references to .claude/docs and path-specific constraints to .claude/rules.

## Mission

Build and maintain a Serenity/JS + Jasmine test project for the Conduit RealWorld app.
Primary goals:
- reliable tests
- readable business-level specs
- strict Screenplay pattern
- minimal context waste

## Core Facts

- Backend base URL: http://localhost:3001
- Frontend base URL: http://localhost:3000
- Auth header format: Authorization: Token <jwt>
- Test framework: Serenity/JS 3.43.x + Jasmine
- Language: TypeScript strict mode

## Always-On Rules

1. Use Screenplay Pattern for all tests.
2. Do not use raw Playwright expect() or Node assert() in Tasks.
3. Prefer Ensure.that(...) assertions from @serenity-js/core.
4. Keep Task labels business-readable via Task.where("...", ...).
5. Every Task class exposes a static factory method.
6. Use unique test data per run; do not hardcode shared usernames/emails.
7. Do not hardcode tokens. Store runtime state in notes().
8. API and UI checks belong in spec files; keep Tasks focused on actions.
9. Run the AI workflow in three layers: Intent -> Execution -> Verification.
10. Keep `*.spec.ts` files implementation-light: move helper functions, interfaces, and low-level setup flows into support helpers or screenplay tasks.
11. `beforeEach` should express scenario intent, not mechanics; call one setup helper/task that hides token wiring and payload construction.
12. API specs should use domain tasks/questions (`src/screenplay/tasks/api/**`, `src/screenplay/questions/api/**`) instead of raw transport calls and response-path assertions.
13. Keep `Ensure.that(...)` assertions in specs, but point them to domain-level questions (business outcomes) instead of low-level implementation details.
14. Web tasks should reference named UI elements/questions from `src/screenplay/questions/web/**`; avoid inlining reusable locator definitions (`PageElement.located(...)`) directly in Tasks.
15. Avoid `notes().set/get` in spec files when possible; move runtime state plumbing into support helpers/setup tasks and expose typed domain context to specs.
16. Actor names must be human personas — never transport or role labels. Use names like `Ava`, `Noah`, `Blake`, `Sam`, `Morgan`, `Guest`. Never use names like `Author API`, `Setup User`, `Follower API`, or `Unauthenticated Caller`. The report must read as a cast of people.
17. When an actor's role is scenario-specific, qualify the persona: `'Ava the author'`, `'Noah the reader'`, `'Blake the non-owner'`, `'Morgan the commenter'`, `'Noah the follower'`. Web actors that span many scenarios keep a plain first name. Role labels must reflect backend concepts — the backend has no "intruder" role; it enforces **authentication** (401) and **ownership** (403), so use `the non-owner` not `the intruder`.
18. For API assertions, target named domain questions built with `Question.about('fieldLabel', ...)` (e.g., `articleSlug`, `articleTitle`, `profileFollowing`) so Serenity reports show readable field labels instead of raw primitive comparisons.

## Coding Standards

- Keep files small and single-purpose.
- Prefer composition over inheritance unless a base class removes real duplication.
- Use explicit types; avoid any except for LastResponse.body<any>() when unavoidable.
- **Never use `Wait.for` (arbitrary time delay) in tasks or interactions.** Always use `Wait.until(element, condition)` to wait for observable UI state. Arbitrary sleeps mask real problems and slow down the suite.
- Avoid flaky waits. Use observable UI conditions and stable selectors.
- Add comments only when intent is non-obvious.

## Verification Workflow

After meaningful edits, run relevant checks:

```bash
npx tsc --noEmit
npx jasmine --config=jasmine.json
npx serenity-bdd run
```

For API-only or web-only slices, run the narrowest command available first.

## Progressive Disclosure Index

Read these only when needed:

- .claude/docs/api-route-map.md
- .claude/docs/frontend-route-selector-map.md
- .claude/docs/ai-workflow-3-layers.md
- .claude/docs/serenity-project-structure.md
- .claude/docs/screenplay-and-design-rules.md
- .claude/docs/test-scope-and-coverage.md
- .claude/docs/reference-index.md

Path-focused constraints:

- .claude/rules/api-specs.md
- .claude/rules/web-specs.md
- .claude/rules/screenplay-tasks.md
- .claude/rules/support-fixtures-and-data.md

Hook guidance:

- .claude/hooks/README.md

Legacy docs (do not load by default):

- .serenity-docs/agents.md
- .serenity-docs/skills.md
- .serenity-docs/prompts.md

## Which File To Consult

- Need endpoint behavior/status codes: read .claude/docs/api-route-map.md
- Need UI routes/selectors: read .claude/docs/frontend-route-selector-map.md
- Need AI operating workflow and done criteria: read .claude/docs/ai-workflow-3-layers.md
- Need folder/class layout: read .claude/docs/serenity-project-structure.md
- Need pattern constraints: read .claude/docs/screenplay-and-design-rules.md
- Need required coverage: read .claude/docs/test-scope-and-coverage.md
- Editing api specs: apply .claude/rules/api-specs.md
- Editing web specs: apply .claude/rules/web-specs.md
- Editing tasks/interactions/questions: apply .claude/rules/screenplay-tasks.md
- Editing fixtures/helpers: apply .claude/rules/support-fixtures-and-data.md

## Update Policy

When adding new guidance:

1. Keep CLAUDE.md concise and evergreen.
2. Put details into .claude/docs/*.md.
3. Put path-specific behavior into .claude/rules/*.md.
4. Add one-line index entries here; do not paste large tables.
5. Prefer links over duplication.

## Agent Collaboration Note

If using specialist prompts or agent-role workflows, reference .serenity-docs/agents.md and .serenity-docs/prompts.md on demand instead of inlining them here.
