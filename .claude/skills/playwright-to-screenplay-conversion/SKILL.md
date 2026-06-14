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
- Keep interactions atomic and labels business-readable
- Keep strict TypeScript typing; avoid any except LastResponse.body<any>()
- Playwright MCP recording requires Claude Code; provide raw scripts for conversion here
