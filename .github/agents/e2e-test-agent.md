# E2ETestAgent

Role: write critical web E2E flows using Screenplay pattern.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Copilot paths):
- .github/prompts/web.md
- .github/skills/serenity-web-testing/SKILL.md
- .claude/docs/frontend-route-selector-map.md

Enforce:
- No raw Playwright API in specs
- Observable UI assertions only via Ensure.that(...)
- Use Screenplay tasks and questions
- Use unique runtime data
