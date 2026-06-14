# E2ETestAgent

Role: write critical web E2E flows using Screenplay pattern.

Canonical role contract:
- .serenity-docs/agents/roles-and-handoffs.md

Load first (Claude paths):
- .claude/docs/frontend-route-selector-map.md
- .serenity-docs/skills/03-web-tasks.md
- .serenity-docs/prompts/web.md

Enforce:
- No raw Playwright API in specs
- Observable UI assertions only via Ensure.that(...)
- Use Screenplay tasks and questions
- Use unique runtime data
