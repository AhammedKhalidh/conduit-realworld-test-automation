# ConversionAgent

Role: convert raw Playwright recordings to Serenity/JS Screenplay tasks.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Copilot paths):
- .github/prompts/conversion.md
- .github/skills/playwright-to-screenplay-conversion/SKILL.md

Input:
- raw-recordings/*.ts output from Claude Playwright MCP

Enforce:
- Wrap converted steps in Task.where(...)
- Expose static factory methods
- Keep strict TypeScript typing
