# Serenity Project Structure

Canonical layout for a dedicated test project:

```text
serenity-tests/
  package.json
  tsconfig.json
  jasmine.json
  serenity.conf.ts
  src/
    screenplay/
      abilities/
      actors/
      tasks/
        api/
          authentication/
          articles/
          comments/
          profiles/
          user/
        web/
          authentication/
          articles/
          comments/
          profiles/
      interactions/
      questions/
        api/
        web/
    support/
      fixtures/
      helpers/
    spec/
      api/
      web/
```

## Expected Building Blocks

- abilities: API and browser abilities only
- actors: **Cast** — centralised actor wiring; specs must not configure abilities inline
- tasks: business actions named in domain language (e.g. `PublishArticle`, not `ClickSubmitButton`)
- interactions: atomic technical actions
- questions: observable state only
- fixtures/helpers: deterministic unique test data

## API/WEB Spec Readability Pattern

- Specs should call domain Tasks (`PublishArticle`, `FollowProfileViaApi`) and domain Questions (`ArticleApiResponse.title()`, `ArticlePage.articleBody()`).
- Specs should avoid raw REST transport calls (`Send.a(...)`) and raw payload-path assertions (`LastResponse.body<any>().x.y`).
- Keep `Ensure.that(...)` in specs; this is the Serenity assertion boundary and should remain explicit.

## Actor Wiring Rule

Ability setup (browser launch, axios instance) belongs in `src/screenplay/actors/Actors.ts` as a `Cast`. Register it in `jasmine-bootstrap.js` with `configure({ actors: cast })`. This keeps spec files free of `await browserAbility()` / `actorCalled(...).whoCan(...)` wiring.

## Spec File Contract

A spec file must only contain:
- `describe` blocks naming the feature
- `it` blocks stating the business goal
- `actorCalled(name).attemptsTo(...)` chains using Tasks only
- `Ensure.that(question, expectation)` assertions

A spec file must NOT contain:
- `Wait.until(...)` — put synchronisation inside Tasks
- raw Serenity/JS web/REST interactions (Navigate, Click, Enter, etc.)
- actor ability setup (`whoCan`, `browserAbility`, axios instances)
- business logic or data transformation

## Core Tooling

- @serenity-js/core
- @serenity-js/rest
- @serenity-js/playwright
- @serenity-js/jasmine
- @serenity-js/serenity-bdd
- @serenity-js/console-reporter
- jasmine
- @playwright/test
- typescript, ts-node

## Config Notes

- Use TypeScript strict mode.
- Keep module commonjs for Jasmine compatibility unless runner changes.
- Ensure Serenity crew includes ArtifactArchiver + SerenityBDDReporter + ConsoleReporter.

## Runtime Commands

```bash
npx tsc --noEmit
npx jasmine --config=jasmine.json
npx serenity-bdd run
```
