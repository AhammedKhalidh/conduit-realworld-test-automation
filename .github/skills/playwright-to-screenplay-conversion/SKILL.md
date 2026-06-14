# playwright-to-screenplay-conversion

Purpose: Convert raw Playwright recordings into Serenity/JS Screenplay tasks.

Load in this order:
1. .serenity-docs/skills/05-conversion-reporting-deps.md
2. .serenity-docs/prompts/conversion.md

Conversion contract:
- page.goto -> Navigate.to
- page.click -> Click.on(PageElement.located(By.css(...)))
- page.fill -> Enter.theValue(...).into(...)
- response.status -> LastResponse.status
- response.json -> LastResponse.body<T>()

Enforce:
- Wrap converted steps in Task.where(...)
- Group reusable sequences into Task classes with static factory methods
- Keep interactions atomic and labels business-readable in domain language (e.g. `#actor publishes an article`, not `#actor clicks submit`)
- Keep strict TypeScript typing; avoid any except LastResponse.body<any>()
- Playwright MCP recording requires Claude Code; provide raw scripts for conversion here
- Output actors wired via Cast, not inline in spec beforeEach/it blocks
- Post-action state checks (Wait.until) go inside the Task that performs the action, never in the spec file
- Every converted spec `it(...)` block must be readable by a non-technical stakeholder as a plain-English goal statement
- Name converted task classes after the business goal, not the transport: `Login` not `LoginViaUI`, `Register` not `RegisterViaUI`. Keep `ViaApi` only on API shortcut tasks that are explicitly test-setup utilities, not user journeys.
- During conversion, extract reusable locators into `src/screenplay/questions/web/**` as named elements/questions (e.g., `NavbarElements.logoutMenuItem()`) and reference them from Tasks; avoid repeated inline `PageElement.located(...)` in task files.
- During conversion, avoid generating `notes().set/get` plumbing in spec files for runtime values. Prefer domain questions and typed support helpers that return scenario context directly.
