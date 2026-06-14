# Screenplay and Design Rules

## Non-Negotiable Screenplay Rules

1. Actor performs Tasks and Interactions; tests do not call low-level tools directly.
2. Tasks expose static factory methods and readable labels.
3. Interactions are atomic and reusable.
4. Questions read state and are asserted via Ensure.that(...).
5. Do not use expect() or assert() in Task or Interaction files.
6. Keep transport details in abilities, not in tests.
7. **Actor ability setup belongs in a Cast, not inline in beforeEach or it blocks.** Use `Cast.where(actor => actor.whoCan(...))` configured via `configure({ actors: ... })` or `engage(...)` so spec files are free of wiring code.
8. **Spec files describe business intent only.** A non-technical stakeholder should be able to read every `it(...)` block and understand the goal without knowing any Serenity/JS or Playwright API. Use domain vocabulary in task labels and scenario descriptions.
9. **No `Wait.until` in spec files.** Post-action synchronisation waits (e.g. waiting for a button state to change after a click) belong inside the Task that performs the action, not scattered across specs. Specs assert; tasks synchronise.
10. **Task class names reflect business intent, not transport.** User-facing tasks: use the domain goal as the name (`Login`, `Register`, `PublishArticle`). API shortcut tasks used only for test data setup: keep `ViaApi` suffix to signal they are a test-infrastructure shortcut, not a user journey (`RegisterViaApi`, `CreateArticleViaApi`).
11. **Actor names must be human personas, never transport or role labels.** Use names like `Ava`, `Noah`, `Blake`, `Sam`, `Morgan`, `Guest`. Never use `Author API`, `Setup User`, `Follower API`, `Unauthenticated Caller`, or any name that reveals how the actor communicates (REST, UI, etc.). The Serenity report and living documentation should read as a cast of people, not a list of API clients.
12. **When an actor's role is scenario-specific, qualify the persona with that role using `"Name the role"` format.** This keeps the report both human-readable and contextually precise. Examples: `'Ava the author'`, `'Noah the reader'`, `'Blake the intruder'`, `'Morgan the commenter'`, `'Noah the follower'`. Browser (web) actors that span many scenarios keep a plain first name: `Wendy`, `Rita`, `Paula`, `Cara`.
11. **Do not define setup helper functions, interfaces, or actor-wiring mechanics inside spec files.** Move them to `src/support/helpers/**` or dedicated setup tasks and import them into specs.
12. **`beforeEach` and `afterEach` blocks should remain narrative.** They may call one or a few high-level setup/cleanup helpers, but should not contain low-level token extraction, ability wiring, or request payload construction.

## SOLID for Test Code

- Single Responsibility: one concern per file.
- Open/Closed: extend through composition.
- Liskov: every task remains performable by any suitable actor.
- Interface Segregation: api files use rest abstractions; web files use playwright abstractions.
- Dependency Inversion: abilities injected by actors, not created in tasks.

## Practical Design Patterns

- Factory Method: Task.as(...), Task.withData(...)
- Builder: fixtures for complex payload construction
- Strategy: actor/cast decides ability composition
- Composite: task trees for end-to-end scenarios

## Cast Pattern (mandatory for Jasmine)

Because Jasmine has no built-in actor fixture injection, actor wiring must be centralised in a Cast:

```ts
// src/screenplay/actors/Actors.ts
import { Cast, TakeNotes } from '@serenity-js/core';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { CallAnApi } from '@serenity-js/rest';
import { chromium } from '@playwright/test';
import axios from 'axios';

export const conduitCast = Cast.where(async actor => {
  if (actor.name.includes('API')) {
    return actor.whoCan(CallAnApi.using(axios.create({ baseURL: 'http://localhost:3001' })), TakeNotes.usingAnEmptyNotepad());
  }
  const browser = await chromium.launch({ headless: true });
  return actor.whoCan(BrowseTheWebWithPlaywright.using(browser), TakeNotes.usingAnEmptyNotepad());
});
```

Register via `configure({ actors: conduitCast })` in `jasmine-bootstrap.js`. Specs then call `actorCalled('Rita')` with no wiring.

## Spec Readability Standard (BDD without Gherkin)

Every `it(...)` block must read as a plain-English goal statement. Apply this test: if a product owner reads the spec, they must understand the business flow without asking what any function does.

Good:
```ts
it('lets a reader follow then unfollow the author', async () => {
  await reader.attemptsTo(
    BrowseToArticle.at(articleUrl),
    FollowTheAuthor(),
    Ensure.that(AuthorFollowState.current(), equals('Unfollow')),
    UnfollowTheAuthor(),
    Ensure.that(AuthorFollowState.current(), equals('Follow')),
  );
});
```

Bad (exposes implementation detail):
```ts
await reader.attemptsTo(
  Navigate.to(`${frontendUrl}/#/article/${authorSlug}`),
  Wait.until(CssClasses.of(ArticlePage.followButton()), contain('btn-secondary')),
  ...
);
```

## Auth Rule

For this backend, auth header must be exactly:
- Authorization: Token <jwt>

Do not switch to Bearer unless backend middleware changes.
