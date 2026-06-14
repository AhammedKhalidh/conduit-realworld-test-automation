# Copilot Instructions - Conduit Serenity/JS Project

Last updated: 2026-06-13

This file is the Copilot source of truth for always-on behavior.
Keep it concise and push details into skill docs.

## Mission

Build and maintain a Serenity/JS + Jasmine test suite for Conduit RealWorld with:
- reliable and readable tests
- strict Screenplay pattern
- focused coverage over broad shallow coverage
- low token usage via progressive disclosure

## Core Runtime Facts

- Backend base URL: http://localhost:3001
- Frontend base URL: http://localhost:3000
- Auth header format: Authorization: Token <jwt>
- Stack: Serenity/JS 3.43.3 + Jasmine

## Always-On Rules

1. Use Screenplay Pattern for test implementation.
2. Keep tasks atomic and business-readable.
3. Put assertions in specs using Ensure.that(...).
4. Do not use expect/assert in screenplay task/interaction files.
5. Use unique runtime data for users and articles.
6. Store runtime values in notes() and do not hardcode JWTs.
7. Cover positive, negative, and authorization boundaries in focused slices.
8. Follow the 3-layer workflow: Intent -> Execution -> Verification.
9. Never use `Wait.for` (fixed time delay) in tasks or interactions. Use `Wait.until(element, condition)` to assert observable state change.
10. Keep spec files implementation-light: move setup factories/helpers/interfaces out of `*.spec.ts` into support helpers or screenplay tasks.
11. In `beforeEach`, call one domain setup helper/task (e.g. prepare scenario) instead of wiring tokens, abilities, and raw payload shaping inline.
12. In API specs, avoid raw `Send.a(...)` and direct `LastResponse.body<any>()` field-path assertions; prefer domain tasks/questions under `src/screenplay/tasks/api/**` and `src/screenplay/questions/api/**`.
13. Keep `Ensure.that(...)` in spec files, but target business/domain questions rather than low-level selectors or transport fields.
14. For web UI conversion and task authoring, do not inline `PageElement.located(...)` in Tasks when locator is reusable; define named elements/questions under `src/screenplay/questions/web/**` and reference those from Tasks.
15. Keep runtime state plumbing out of spec files: avoid `notes().set/get` in specs when direct domain questions or typed support helpers can provide the required values.
16. Actor names must be human personas — never transport or role labels. Use names like `Ava`, `Noah`, `Blake`, `Sam`, `Morgan`, `Guest`. Never use names like `Author API`, `Setup User`, `Follower API`, or `Unauthenticated Caller`. The Serenity report must read as a cast of people.
17. When an actor plays a specific role in a scenario, qualify the name: `'Ava the author'`, `'Noah the reader'`, `'Blake the non-owner'`, `'Morgan the commenter'`, `'Noah the follower'`. Web actors that span scenarios keep a plain first name (`Wendy`, `Rita`). Role labels must reflect backend concepts — the backend has no "intruder" role; it enforces **authentication** (401) and **ownership** (403), so use `the non-owner` not `the intruder`.
18. For API assertions, prefer named domain questions implemented with `Question.about('fieldLabel', ...)` (for example: `articleSlug`, `articleTitle`, `profileFollowing`) so Serenity reports display field labels instead of generic primitive-value comparisons.

## Progressive Disclosure

Load only what is needed per task:

1. .claude/docs/api-route-map.md
2. .claude/docs/frontend-route-selector-map.md
3. .claude/docs/ai-workflow-3-layers.md
4. .serenity-docs/skills/00-index.md and one target skill shard
5. .serenity-docs/prompts/00-index.md and one prompt pack
6. .serenity-docs/agents/roles-and-handoffs.md when using multi-agent workflow

## Verification Commands

```bash
npx tsc --noEmit
npx jasmine --config=jasmine.json
npx serenity-bdd run
```

## Hook Commands

```bash
npm run hooks:install
npm run qa:precommit
npm run qa:prepush
```
