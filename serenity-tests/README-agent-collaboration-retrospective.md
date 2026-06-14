# Agent Collaboration Retrospective

This note summarizes how I used AI agents/tools in this project, where they helped, where outputs were wrong or low-quality, and one clear example where I overrode an agent decision.

## 1) Agents and Tools Used, and How

I used multiple agents/tools together:

- GitHub Copilot Agent
- Claude CLI
- Playwright MCP
- Filesystem MCP

How I used them:

- I fed the project with Serenity and Screenplay guidance docs so generated code followed project conventions.
- I used project-specific instruction files and governance docs such as CLAUDE.md, copilot-instructions.md, agents.md, skills.md, prompt packs, rules, and handoff docs.
- I used Playwright MCP to understand actual runtime app behavior before finalizing test/task code.
- I used the agents to generate and maintain project .md guidance files and then used those same files to enforce quality rules in later code generation.

## 2) Where the Agent Helped

- Helped create and evolve project guidance .md files for consistent standards.
- Helped implement project code while referring to those guidance files.
- Helped add GitHub Actions CI workflow.
- Helped keep code quality stable by running TypeScript checks after meaningful edits (`npx tsc --noEmit`) and fixing issues quickly.
- Helped follow Serenity Screenplay style, SOLID principles, and cleaner structure when instructions were explicit.
- Helped refactor API specs from transport-heavy assertions toward business/domain language.
  - Earlier style used raw `Send.a(...)` and `LastResponse.body<any>().x.y` in specs.
  - Improved style used domain tasks/questions and labeled `Question.about('fieldLabel', ...)` so reports read better (e.g., `articleSlug`, `profileFollowing`).
- Helped debug a hard issue in comment deletion:
  - Found `window.confirm(...)` in `CommentList.jsx`.
  - Identified Serenity default behavior dismissing native dialogs.
  - Applied fix with `ModalDialog.acceptNext()` before delete action.

## 3) Where the Agent Was Wrong or Low-Quality (and I Corrected)

- Documentation bloat:
  - Generated oversized CLAUDE.md / copilot-instructions.md at times, increasing token usage.
  - I corrected by enforcing concise index-style docs.

- Too much implementation detail in spec files:
  - Specs included low-level mechanics instead of business intent.
  - I added/strengthened rules to keep specs domain-driven and human-readable.

- Wrong frontend port in some generated steps:
  - Used `http://localhost:5437` instead of `http://localhost:3000`.
  - I corrected to the right runtime URL.

- Incorrect role wording:
  - Agent used intruder naming even though backend has no intruder role.
  - I corrected to non-owner semantics aligned with backend ownership checks.

- Readability improvements were incomplete in first pass:
  - Some helper/setup paths still had generic status assertions.
  - I requested a full second pass for consistency.

- Technical report phrasing in web assertions:
  - Example: CSS-class-centric text in Serenity output.
  - I required business-readable phrasing (for example, favorite button active state as business meaning).

- Task naming violated project rule:
  - Agent used `ViaUI` names for business-facing tasks.
  - I renamed to business names (`Login`, `PublishArticle`, `AddComment`, `DeleteComment`).

- Setup boilerplate inlined inside specs:
  - API registration/article creation was embedded directly in `comments.spec.ts` and `publish-article.spec.ts`.
  - I moved this into support helpers (`prepareCommentingScenario()`, `prepareRegisteredWebUser()`).

- Fragile social-button selectors:
  - Agent used brittle long CSS paths.
  - I replaced with more resilient selectors scoped to stable containers.

- Inline locator definitions inside tasks/specs:
  - Too many direct `PageElement.located(...)` calls in action code.
  - I moved reusable locators/questions into question modules to improve readability and maintainability.

## 4) One Override Decision I Made, and Why

Decision: remove `ViaUI` from business-facing web task names.

- Agent suggestion/output:
  - Used `LoginViaUI`, `PublishArticleViaUI`, `AddCommentViaUI`, `DeleteCommentViaUI`.

- My override:
  - Renamed to `Login`, `PublishArticle`, `AddComment`, `DeleteComment`.

- Why this override was correct:
  - Project rule says task names must reflect business intent, not transport mechanism.
  - `ViaUI` is acceptable for test-infrastructure shortcuts, not user-journey task names.
  - Serenity reports should read in business language (what the user does), not implementation language (how it was done).

## Final Reflection

Agents were highly effective for acceleration, investigation, and bulk refactoring when guided by strong project rules. Most corrections I made were not syntax fixes, but design-intent corrections: naming, abstraction boundaries, readability, and domain accuracy.
