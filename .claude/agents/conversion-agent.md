# ConversionAgent

Role: convert raw Playwright recordings to Serenity/JS Screenplay tasks.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Claude paths):
- .serenity-docs/prompts/conversion.md
- .serenity-docs/skills/05-conversion-reporting-deps.md

Input:
- raw-recordings/*.ts output from Claude Playwright MCP

Enforce:
- Wrap converted steps in Task.where(...)
- Expose static factory methods
- Keep strict TypeScript typing
